# Phase 06 실행 기록 — 좌우 스와이프·Undo·햅틱

- 작업일: 2026-10-19 (Asia/Seoul)
- 기준: 구현 계획서 v1.16 / Phase 06
- 상태: 코드 구현, TypeScript 검사와 새 네이티브 모듈을 포함한 최종 APK 빌드 완료. 기기 수용 검증은 미실행이다.
- 사용자 요청에 따라 추가 오류/기기 수용 테스트를 추가하거나 실행하지 않았다.

## 구현한 내용

1. `TinderCardDeck`에서 Reanimated UI thread의 X 이동·±15도 회전·방향별 스탬프 투명도를 계산한다. 다음 카드 정적 미리보기를 아래에 두고 해당 미리보기의 터치/접근성을 숨긴다.
2. RNGH `Gesture.Exclusive(pan, tap)`을 연결한다. pan은 X ±15pt에서 활성화하고 Y ±20pt 이탈 시 실패한다. 탭은 250ms/8pt 이하, 판정은 손을 뗀 X 절댓값이 100pt를 초과할 때다. 속도만으로 넘기지 않는다. 임계값 미달/취소는 spring 복귀만 하고 저장·효과음·햅틱을 실행하지 않는다.
3. 외부/뒷면 ScrollView의 Native gesture와 동시 인식을 연결하고 음성·뒤집기 버튼은 Native gesture로 덱 tap/pan을 차단한다. 기존 본문 Pressable의 수동 탭 감지는 제거하고 하나의 제스처 판정 경로를 사용한다.
4. 복습 버튼과 왼쪽 스와이프는 같은 경로다. 부저·가벼운 햅틱을 시작하고 240ms 왼쪽 퇴장이 완료되면 현재 ID/활성/저장 상태를 다시 확인해 Phase 04 `Store.decide`를 한 번 호출한다. 복습 큐 등록·일반 덱 제외·다음 카드는 기존 도메인이 처리한다. 알아요는 차임·성공 햅틱과 오른쪽 퇴장이다.
5. 전환 중 필터·판정·Undo 입력을 막고 UI phase·JS ref·요청 세대 번호로 중복/오래된 완료 콜백을 차단한다. 뒤로가기·탭 이탈·배경·언어창·화면 크기 변경은 미완료 전환을 취소한다. 효과음이 이미 시작됐더라도 취소한 판정은 저장하지 않는다.
6. Undo는 Store에서 상태·출처·현재 카드 위치를 먼저 복원하고 넘겼던 방향에서 spring으로 돌아온다. 복원과 저장은 이미 확정된 작업이므로 저장 진행 중에도 진입 애니메이션을 허용하되 새 판정은 막는다. Store의 최대 150개 Undo 항목에 판정 방향을 함께 기록하고 getUndoDecision으로 조회한다. UI에서 별도 이력을 중복 관리하지 않으며 방향은 영속 저장하지 않는다. 언어·활동 날짜 보존/저장 재시도는 Phase 04 규칙을 따른다.
7. 자동 전환은 모션 감소 설정에서 즉시 마치고 드래그는 손가락을 따른다. `useMotionPreference`가 시작 시 네이티브 설정과 이후 변경을 반영한다. 카드 플립에 selection 햅틱, Undo에 light 햅틱을 연결했다. 진동 실패는 학습을 중단하지 않는다.
8. 단순 이전/다음 탐색 버튼을 제거하고 분류와 Undo 중심으로 학습한다. 양면 발음과 기존 저장/언어 UI를 유지한다. 루트에 `GestureHandlerRootView`를 연결했다.
9. `run-android.ps1 -BuildOnly`로 원본 동기화·의존성 설치·prebuild·Gradle assemble을 거쳐 설치 없이 APK만 생성할 수 있다. 이전 ADB 응답 대기를 피하고 별도 기기 테스트를 시작하지 않는다.
10. 명세서 5개와 README를 갱신했다. HTML은 기존 스와이프 프로토타입을 유지한다.

## 의존성과 빌드

Expo 57.0.30의 로컬 `bundledNativeModules.json` 호환 목록에 따라 설치했다.

| 패키지 | 설치 버전 |
| --- | --- |
| react-native-reanimated | 4.5.1 |
| react-native-worklets | 0.10.1 |
| react-native-gesture-handler | 2.32.0 |
| expo-haptics | 57.0.3 |

Expo 기본 Babel preset의 Worklets 자동 플러그인 적용 코드를 확인했으며 별도 중복 Babel 설정은 추가하지 않았다. 기존 SDK/RN/React 버전은 유지한다. npm 설치에서 25건(중간 7, 높음 18)의 보안 경고가 보고됐으며 호환성을 깨뜨리는 강제 일괄 업데이트는 수행하지 않았다.

```powershell
cd mobile
npx expo install react-native-reanimated react-native-worklets react-native-gesture-handler expo-haptics
npm run typecheck
npm run android -- -Variant release -BuildOnly
```

| 항목 | 결과 |
| --- | --- |
| TypeScript | 통과 |
| 콘텐츠 생성 | 150개 간판·4개 미션·300개 정적 에셋 준비 |
| 네이티브 APK | 성공. 새 모듈 포함 전체 빌드 14분 41초, 이후 최종 코드 반영 증분 빌드 완료(종료 코드 0) |
| 최종 번들 | 1644개 모듈·322개 에셋. 덱·플립 카드·학습 화면·Store·모션 훅·앱 루트·번역의 소스맵 내용과 원본 일치 |
| 추가 오류/수용 테스트 | 추가·실행하지 않음 |
| 기기 설치/실행 | 이번 단계 미실행 |
| 미검증 DoD | 실제 드래그/탭/스크롤 충돌, 연타, 복습 후 다음 카드·Undo·재시작 복원, 모션 감소·햅틱·TalkBack·Galaxy 프레임 성능 |

UI thread 계산과 빌드 성공은 60fps 측정이나 전체 DoD 충족을 의미하지 않는다. 이미지 권리 확인·의존성 보안 경고·배포 서명 등 기존 배포 준비 항목은 남아 있다.

- APK: `C:/003/gilnun-native-build/android/app/build/outputs/apk/release/app-release.apk`
- 크기: 122,800,262 bytes
- SHA-256: `cd996c3d3b6face97ebb2e43c7fdcbffb5ba1fabe8775a5a9f072c3be5538b6d`
- 개발 서명으로 패키징한 로컬 APK이며 공개 배포용 서명 완료를 의미하지 않는다.

## 다음 단계

Phase 07은 카테고리·4개 여행 미션과 복습 목록의 전용 탭 화면이다. 미션 지정 덱·진도·복습만 남은 상태·완료 안내를 연결하며 실제 미션 퀴즈 시작은 Phase 10 범위다.
