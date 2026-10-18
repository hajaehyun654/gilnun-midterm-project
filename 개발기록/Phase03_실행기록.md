# Phase 03 실행 기록 — 오프라인 발음과 4개 언어

- 작업일: 2026-10-18 (Asia/Seoul)
- 기준: 구현 계획서 v1.13 / Phase 03
- 상태: 코드 구현·APK 빌드·에뮬레이터 설치 완료. 기기 오디오 수용 검증은 미실행이므로 전체 DoD 충족 판정은 보류.
- 범위: 현재 5개 화면의 다국어, 간판 번역, 언어 설정 포트/메모리 어댑터, MP3/TTS/효과음 서비스. 진도와 설정의 영속 저장은 Phase 04의 범위다.

## 구현 내용

### 언어

- `core/i18n/messages.ts`: ko/en/zh/ja의 동일한 키 집합을 TypeScript로 강제한다. 현재 화면·탭·카테고리·안내·오류·뒤로가기 토스트·접근성 문구를 제공한다.
- `I18nProvider`: `expo-localization`의 기기 언어를 제안하며 미지원 언어는 en으로 시작한다. 최초 선택창과 각 화면 상단의 언어 선택창을 제공한다. 선택 즉시 텍스트만 바꾸므로 현재 탭·카테고리·간판 위치를 재생성하지 않는다.
- 간판 summary/description/visitTips는 Phase 02에서 검증한 해당 언어의 데이터를 사용한다. 간판 한글·로마자와 길눈/Gilnun 브랜드 표기는 유지한다.
- `LanguageSettingsPort` + `MemoryLanguageSettings`: 현재 JS 프로세스에서만 언어를 유지한다. 프로세스 재시작 복원과 최초 선택 완료 여부의 영속화는 아직 구현하지 않았다.

### 음성

- SDK 57 호환 `expo-audio ~57.0.5`, `expo-speech ~57.0.3`, `expo-localization ~57.0.2`, `expo-asset ~57.0.20`을 잠금 파일에 고정했다.
- `AudioService`: 간판 ID의 정적 MP3를 우선 재생한다. 동기 예외·재생 오류 이벤트·8초 로딩 제한 시 한국어 TTS로 전환한다. 보이스 조회는 5초, TTS 작업은 15초로 제한한다.
- 한국어 보이스만 선택하며 없으면 번역된 설치 안내를 표시한다. 보이스 조회/합성 엔진 오류는 일반 재생 실패로 표시한다. TTS의 오프라인 지원은 설치된 엔진과 한국어 데이터에 달려 있다.
- 하나의 재생 자원과 요청 세대 번호를 사용한다. 신규 요청은 기존 player/listener/타이머를 해제하고 TTS stop을 직렬화한 뒤 재생한다. 오래된 로딩·보이스 조회·완료 콜백은 새로운 요청을 변경하지 못한다.
- `AudioLifecycle`은 앱이 active가 아니면 중지하고 재생 요청을 차단한다. 학습 탭의 포커스 상실, 간판/언어 변경, 언어창 열기, 언마운트도 기존 재생을 중지한다. 전경 복귀 시 자동 재생하지 않는다.
- 발음 듣기·명시적 중지 버튼과 로딩/재생/TTS/설치 안내를 현재 언어로 표시한다.
- `generate-sfx.cjs`는 원본 프로토타입과 같은 주파수의 차임(1046.5/1568 Hz)과 부저(145/153 Hz) WAV를 직접 생성한다. 서비스의 `playQuizSuccessDing`/`playQuizWrongBuzzer`가 재사용하며 실제 퀴즈·복습 액션 연결은 후속 단계다.
- 녹음·배경 재생 플러그인 기능을 끄고 녹음 권한을 요청하지 않는다.

## 발견한 의존성 문제

첫 네이티브 빌드에서 `expo-audio`의 폭넓은 expo-asset peer 범위 때문에 expo-asset 58.0.16이 루트에 설치됐다. 이 패키지는 SDK 57에 없는 `expo/internal/bundle-origin`을 참조해 Metro가 실패했다. `expo install expo-asset`로 57.0.20을 직접 고정하고 잠금 파일을 갱신했다. SDK 자체를 올리거나 peer 검사를 무시하지 않았다.

## 빌드 기록

```powershell
cd mobile
npx expo install expo-audio expo-speech expo-localization expo-asset
npm run content:prepare
npm run typecheck
npm run android -- -Variant release
```

| 항목 | 결과 |
| --- | --- |
| TypeScript | 통과 |
| 콘텐츠 생성 | 간판 150종·미션 4개·이미지/음원 300개 및 효과음 2개 생성 |
| 직접 의존성 | expo-asset 57.0.20 / expo-audio 57.0.5 / expo-speech 57.0.3 / expo-localization 57.0.2 |
| 첫 APK 빌드 | SDK 58 expo-asset 자동 선택으로 번들 실패. 위 조치로 버전 고정 |
| 수정 후 APK 빌드·설치 | 통과: BUILD SUCCESSFUL in 7m 5s, 기존 SignKo_Galaxy_Device AVD에 설치 성공 |
| 최신 코드 포함 | 최종 소스맵의 AudioService.ts 원문과 현재 소스 일치 확인 |
| APK 포함 에셋 | JPEG 150개·MP3 150개·WAV 2개·실행 번들 1개 확인 |
| 병합 AndroidManifest | TTS_SERVICE 조회 선언 포함, RECORD_AUDIO 및 FOREGROUND_SERVICE 선언 없음 |
| 자동 테스트 | 추가·실행하지 않음 |
| 실제 기기의 4언어·오프라인 MP3 청취·TTS 폴백·보이스 없음·배경 전환 | 미실행. 빌드 성공으로 대체 판정하지 않음 |

## 남은 수용 검증과 범위

내부 APK: `C:\003\gilnun-native-build\android\app\build\outputs\apk\release\app-release.apk`, 111,035,421바이트. SHA-256: `9613169933d949067959fc29e1fe9104145a1b11a3c59e69b616292787ac58fc`.

Phase 03의 수용 판정에는 기기에서 네 언어 변경 시 현재 간판 유지, 로컬 MP3 재생·반복 터치, 재생 오류 시 한국어 TTS 폴백, 보이스 없음 안내, 간판/탭/배경 이동 시 중지 확인이 필요하다. 한국어 보이스가 설치된 기기와 미설치 기기를 구분하고 실제 청취 결과도 별도로 기록해야 한다. 이 기록에서는 해당 동작을 검증 완료로 표기하지 않는다.

Phase 04에서 설정 어댑터를 영속 저장으로 교체한다. 이미지 150장의 사용 허가 미확인과 의존성 보안 경고 22건(높음 15·중간 7)은 기존 단계와 동일하게 남아 있다. 현재 APK는 개발 서명으로 로컬 설치하는 내부 빌드이며 공개 배포용이 아니다.

## 구현에 사용한 API 문서

## 2026-10-19 추가 오디오 검증

사용자 요청으로 개발 전용 검증 화면과 런타임 주입 경계를 추가했다. 배포 모드에서는 검증 화면이 활성화되지 않는다. 정상 음원 파일을 교체하지 않고 실제 누락 파일 경로와 모의 TTS 응답을 사용했다.

- 자동 테스트 12개 통과: MP3 완료·오류 폴백·한국어 보이스 없음·합성/보이스 조회 오류·3가지 제한 시간·연속 요청·지연 콜백 취소·배경 상태·TTS stop 실패.
- 기존 내부 release 앱의 실제 발음 버튼을 눌러 에뮬레이터 출력 오디오를 녹음했다. 로컬 Whisper base가 해당 출력에서 “김밥천국”을 인식했다. 사람의 청취 판정과 구분한다.
- 개발용 에뮬레이터에서 실제 누락 파일을 재생하자 loading → tts → idle 전환을 확인했다. Google TTS의 한국어 보이스 조회와 실제 TTS 출력 녹음을 확보했다. 짧고 낮은 음량의 TTS 녹음은 로컬 인식 결과가 불명확해 발음 명료도 통과로 판정하지 않는다.
- 기기의 실제 파일 로딩 실패와 주입된 보이스/합성 응답을 조합한 no-voice → unavailable, tts-error → error, voice-error → error를 확인했다. 실제 엔진을 제거하거나 손상시킨 검증은 아니다.
- 요청 취소 후 합성 호출 0회와 idle 복귀를 확인했다. 배경 전환은 단위 테스트만 수행했으며 실제 기기 전환 검증은 미실행이다.
- 추가 볼륨 변경/녹음 명령은 실행되지 않았으며, 사용자의 오류 테스트 중단 요청에 따라 추가 검증을 멈췄다. 기기 미디어 볼륨은 기존 값 5를 유지한다.

증빙: `증빙/Phase03_2026-10-19/`의 MP3/TTS WAV, 로컬 인식 결과 JSON, native-events.json. 재실행은 `mobile/`의 `npm run test:audio`를 사용한다. 검증 도구는 `.tmp/`에 설치했으며 앱 의존성에 추가하지 않았다. 전체 Phase 03 수용 검증 완료를 뜻하지 않는다.

- [Expo SDK 57 Audio](https://docs.expo.dev/versions/v57.0.0/sdk/audio/): player 생성·상태 이벤트·해제·오디오 모드·플러그인 설정
- [Expo SDK 57 Speech](https://docs.expo.dev/versions/v57.0.0/sdk/speech/): 한국어 보이스 조회·합성·stop 및 완료/실패 콜백
