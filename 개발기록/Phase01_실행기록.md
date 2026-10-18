# Phase 01 실행 기록 — 길눈 Android 앱

- 실행일: 2026-10-18 (Asia/Seoul)
- 판정: Phase 01 완료. 아래 검증은 개발용 빌드와 Pixel 기반 AVD에 한정한다.
- 대상: 구현 계획서 v1.11의 프로젝트·에뮬레이터 첫 실행 및 5탭 기반
- 앱 경로: `mobile/`
- 앱 표시 이름 / 패키지: 길눈 / `com.gilnun.app`
- 범위: 학습·미션·도감·퀴즈·복습 목록의 준비 중 화면과 공통 기반. 실제 간판 학습 기능의 완료를 뜻하지 않는다.

## 환경과 버전

| 항목 | 실제 사용 값 |
| --- | --- |
| Node / npm | 24.20.0 / 11.19.0 |
| JDK | Temurin 17.0.20.1 |
| Expo / React Native / React | 57.0.30 / 0.86.3 / 19.2.3 |
| React Navigation | native 7.5.1 / bottom-tabs 7.21.0 |
| Android compile / target / min SDK | 36 / 36 / 24 (React Native 버전 카탈로그 기준) |
| Android Build Tools | 36.0.0 |
| NDK / CMake | 27.1.12297006 / 3.22.1 |
| Gradle wrapper | 9.3.1 (Expo 생성 프로젝트) |
| 에뮬레이터 | SignKo_Galaxy_Device / emulator-5554 / Android 14 API 34 / x86_64 |

가상 기기는 Pixel 기반이며 Samsung One UI 실기기 검증과 구분한다. 정확한 JS 패키지 버전과 무결성은 `mobile/package-lock.json`에 고정한다.

## 구현한 기반

- `src/app`: 타입이 지정된 5개 하단 탭과 앱 조립
- `src/core/ui`: 기존 HTML의 코랄 계열 브랜드 및 텍스트 색상
- `src/core/lifecycle`: AppState와 화면 포커스에 따른 활성 상태 훅
- `src/core/navigation`: 등록한 최상단 오버레이 닫기 → 학습 탭 복귀 → 2초 내 두 번 뒤로가기 종료
- `src/features/shared`: 각 기능의 준비 중 화면. 데이터 수집이나 학습 결과를 가짜로 표시하지 않음

안전 영역을 반영하고 화면을 스크롤 가능하게 구성했다. 오버레이는 이후 상세 시트/이미지 확대 구현 단계에서 실제 화면과 연결한다. 학습·저장·언어 선택·퀴즈 타이머는 각 후속 페이즈에서 이 기반을 사용한다.

## 실행 명령

```powershell
cd mobile
npm ci
npm run typecheck
npm run check:versions
npm run android
npm start -- --localhost --port 8081
```

`npm run android`는 Windows 실행 스크립트로 개발용 빌드를 생성·설치한다. 한글 경로일 때 `C:\003\gilnun-native-build`에 소유권 표식을 둔 빌드용 복사본을 만들고 Java UTF-8 설정을 사용한다. 원본 `mobile/`에서 수정하고 실행해야 하며, 빌드 복사본은 소스/잠금 파일에서 동기화한다. 생성 Android·의존성·개인 환경 파일은 복사 동기화 대상에서 제외하고 의존성은 잠금 파일 해시가 바뀔 때 설치한다. 다른 용도의 기존 폴더는 덮어쓰지 않는다. Metro 서버는 원본에서 별도 명령으로 실행한다.

## 확인한 문제와 처리

1. 최신 Expo SDK 58/React Native 0.88은 compile SDK 37을 요구했으나 Google SDK 저장소에서 해당 플랫폼을 설치할 수 없었다. 실제 패키지 카탈로그로 API 36 사용을 확인한 SDK 57/React Native 0.86을 선택했다.
2. SDK 변경 시 기존 optional peer 의존성이 충돌했다. 새로 생성한 앱의 의존성 디렉터리와 잠금 파일만 경로 확인 후 재생성했고, `--force`/`--legacy-peer-deps`로 충돌을 무시하지 않았다.
3. Expo의 `--device` 인수는 이 버전에서 AVD 이름으로 지정해야 했다. 실제 ADB 기기 연결을 확인하고 `SignKo_Galaxy_Device` 이름을 사용했다.
4. Windows 한글 경로가 Gradle/Node 연동에서 잘못 디코딩됐다. 임시 G: 드라이브는 루트 폴더 탐색과 C:/G: 간 상대경로 계산에서 추가 충돌이 발생했다. 같은 C:의 연결 폴더는 코드 생성까지 통과했지만 C++ 컴파일러가 원본 한글 경로를 다시 해석해 실패했다. 두 방식은 최종 방식으로 사용하지 않는다. 원본을 이동하지 않고 별도 영문 빌드 복사본과 Java UTF-8 설정을 사용한다.
5. 아이콘의 자동 peer 의존성으로 SDK 58의 expo-font가 설치되어 네이티브 publication 설정이 맞지 않았다. SDK 57의 expo-font를 직접 의존성으로 지정하고 실제 자동 연결 목록이 모두 57 계열인지 확인했다.
6. localhost가 IPv6 `::1`로 바인딩돼 ADB reverse 연결이 끊어졌다. Metro 시작 명령에 Node의 IPv4 우선 설정을 적용하고, `adb reverse`와 `127.0.0.1` 개발 클라이언트 링크로 연결했다. 작업 도구의 격리 환경에서는 Metro와 ADB를 같은 호스트 환경에서 실행해야 했다.

## 검증 결과

| 검증 | 결과 |
| --- | --- |
| TypeScript 검사 | 통과 |
| Expo 의존성 호환 목록 검사 | 온라인 `expo install --check` 통과 (Dependencies are up to date) |
| Android 네이티브 프로젝트 생성 | 통과 |
| ADB 연결 / AVD 등록 | 확인 |
| Android 개발용 빌드·설치 | 통과: BUILD SUCCESSFUL, APK 설치 성공 |
| 콜드 실행 | 통과: force-stop 후 개발 링크로 재실행, 새 프로세스에서 Study active 및 학습 화면 확인 |
| 5탭·뒤로가기·전경/배경 복귀 | 통과: 각 탭 selected 상태, Review→Study, background→active 로그 확인 |

개발용 x86_64 APK는 `C:\003\gilnun-native-build\android\app\build\outputs\apk\debug\app-debug.apk`에 생성됐다(71,108,803바이트). 마지막 네이티브 빌드는 3분 28초에 성공했다. 학습 탭에서 2초 내 뒤로가기를 두 번 누른 후 Android 런처가 전경으로 전환되는 것도 확인했다. 실제 오버레이 UI는 후속 단계에서 검증한다.

첫 화면 캡처: [에뮬레이터 학습 탭](../mobile/docs/phase01-study.png). 우측 상단 파란 버튼은 개발 클라이언트의 Tools 메뉴이며 제품 기능이 아니다. 개발 APK는 Metro 연결이 필요하며 오프라인 배포용 APK·Galaxy One UI 실기기 검증은 Phase 11에서 수행한다.

## 남은 보안·배포 확인

2026-10-18 `npm audit`에서 22개 항목(높음 15, 중간 7, 치명적 0)이 보고됐다. 실제 하위 원인은 braces, node-forge, uuid이며 나머지는 관련 의존 경로에 대한 보고다. 조회한 braces/node-forge 최신 버전도 보고 범위에 포함되어 있었다. 감사 도구가 제안한 Expo 44/React Native 0.72로의 변경은 SDK 호환성을 깨므로 적용하지 않았다.

공개 배포 전 SDK/하위 의존성의 패치 여부와 영향 경로를 다시 확인해야 한다. 개발 서버는 localhost로 사용한다. 이 항목과 템플릿 아이콘의 최종 교체, 이미지/음원 사용 권한 확인은 공개 릴리즈 준비에서 추적한다.
