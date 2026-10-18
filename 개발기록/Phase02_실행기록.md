# Phase 02 실행 기록 — 간판 데이터와 에셋 번들

- 작업일: 2026-10-18 (Asia/Seoul)
- 기준: 구현 계획서 v1.12 / Phase 02
- 상태: Phase 02 완료. 아래 결과는 Pixel 기반 AVD에서 확인한 로컬 APK 기준이다.
- 범위: 데이터 모델·카탈로그·미션 참조·정적 이미지/음원·임시 데이터 화면. 실제 학습·저장·재생 기능은 후속 단계다.

## 구현

1. `데이터/sample_signs.json`을 원본으로 150종을 앱에 생성한다. 카테고리는 restaurant 50, emergency 30, shopping 35, leisure 35이며 learningTier는 core 97, supplemental 44, optional 9다.
2. `src/core/model/SignItem.ts`에 SignId·Category·SignItem·MissionDefinition을 정의했다. 다국어·태그·방문 팁·미션 참조 배열은 읽기 전용이고 카탈로그가 중첩 데이터도 런타임 동결한다.
3. `데이터/missions.json`에 HTML과 동일한 미션 4개를 정의했다. ID 존재·중복·지정 순서·번역 키를 생성 단계에서 확인하며 카탈로그는 미션의 지정 순서로 항목을 반환한다. 미션 UI·진행률은 Phase 07에서 연결한다.
4. 이미지 150장과 음원 150개를 `mobile/assets/`로 복사하고 리터럴 require 매핑을 생성했다. `content-manifest.json`에 각 파일 크기와 SHA-256을 남긴다. 동적 경로나 외부 URL에 의존하지 않는다.
5. 학습 탭을 임시 미리보기로 교체했다. 전체/카테고리 선택, 사진, 한글·로마자, 영어 뜻·설명·방문 팁, 이전/다음 이동을 제공한다. 데이터 확인을 위해 원본 순서를 유지하고 학습 완료·복습 상태는 기록하지 않는다. 우선순위별 실제 학습 덱·언어 선택과 카드 앞/뒤 전환은 후속 단계다.
6. `image_rights.json`에 이미지 150장별 현재 해시와 출처·허가 필드를 추가했다. 실제 근거가 없어 모두 pending이다. 생성기는 해시가 바뀐 항목을 거부하고 공개 배포 모드에서는 미확인 허가를 거부한다.

## 재현 명령

`mobile/`에서 다음을 실행한다.

```powershell
npm run content:prepare
npm run android -- -Variant release
```

이 release 변형은 Metro 없이 로컬 데이터·사진을 확인하기 위한 내부 APK다. 현재 개발 서명과 미확인 사진을 포함하므로 공개 배포 준비 완료를 뜻하지 않는다. 개발 클라이언트로 돌아가려면 기본 `npm run android`를 실행한다. 원본과 영문 네이티브 빌드 폴더의 분리는 Phase 01과 같다.

## 확인 결과

| 항목 | 결과 |
| --- | --- |
| 콘텐츠 생성 | 150개 데이터·4개 미션·300개 에셋 생성 성공 |
| 필수 필드·4개 언어·카테고리·우선순위·경로·파일 형식 | 생성기의 입력 검증 통과 |
| 미션 참조와 HTML 일치 | 생성 단계 통과 |
| TypeScript | 타입 검사 통과 |
| 이미지 출처·허가 | 대장 150건 등록, 승인 0건·미확인 150건 |
| APK 빌드·설치 | 통과: 첫 release 네이티브 빌드 8분 2초, UI 보완 후 증분 빌드 21초. 최종 APK 설치 성공 |
| APK 내 포함 파일 | JPEG 150개·MP3 150개·index.android.bundle 1개 확인 |
| 오프라인 콜드 실행 | 비행기 모드 ON·Wi-Fi OFF·모바일 데이터 OFF·ADB reverse 제거 후 force-stop/MainActivity 재실행. 1/150 김밥천국 사진·뜻 표시 확인 |
| 오프라인 카테고리·간판 이동 | 안전·의료·공공서비스 1/30 약국 사진 표시, 다음 버튼 후 2/30 내과 사진 노드 확인 |

기기: `SignKo_Galaxy_Device` / `emulator-5554` / Android 14 API 34 / x86_64. 오프라인 확인 후 기존 네트워크 상태를 복원했다. 사진은 아래 캡처를 직접 열어 확인했으며 150장 전체의 육안 검수 완료를 뜻하지 않는다.

- [비행기 모드 전체 목록 첫 간판](../mobile/docs/phase02-offline-all.png)
- [비행기 모드 안전·의료 카테고리](../mobile/docs/phase02-offline-category.png)

최종 APK: `C:\003\gilnun-native-build\android\app\build\outputs\apk\release\app-release.apk`, 107,583,074바이트. SHA-256: `3e2e92b442ef03084508e1f17b74c62c652a4caac7fdbac1c09e7405574dd79f`. ABI별 네이티브 코드를 포함한 내부 확인 빌드이며 스토어 업로드용 AAB나 최종 배포 서명은 아니다.

## 후속 범위

Phase 03에서 4개 언어 전환과 음원 재생·TTS 폴백·중첩/배경 재생 중지를 연결한다. Phase 04에서 영속 저장과 학습 상태를 연결한다. 공개 배포 전 사진별 출처·허가 증거 확보 또는 교체가 필요하며 Phase 01에서 기록한 의존성 보안 경고도 계속 추적한다. Galaxy One UI 실기기·전체 이미지 육안 검수·음원 청취·성능 확인은 완료로 처리하지 않는다.
