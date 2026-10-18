# 길눈 Android 앱

React Native/Expo 기반 Android 앱 프로젝트다. 기존 루트 `index.html`은 웹 프로토타입으로 유지한다.

## 현재 범위

Phase 01: 학습·미션·도감·퀴즈·복습 목록의 준비 중 화면, 하단 탭, 안전 영역, 기본 Android 뒤로가기, 화면 포커스와 AppState 기반을 구성한다. 간판 데이터·언어 선택·학습 저장·실제 퀴즈는 다음 페이즈에서 구현한다.

## 실행

Node·JDK·Android SDK를 준비하고 이 디렉터리에서 실행한다.

```powershell
npm ci
npm run typecheck
npm run check:versions
npm run android
```

첫 빌드 이후 TypeScript 화면 변경만 있으면 원본 디렉터리에서 `npm start -- --localhost`로 개발 서버를 실행해 설치한 앱에 연결한다. 네이티브 패키지/앱 설정을 바꿨으면 `npm run android`로 다시 빌드한다. 스크립트가 소스 동기화·잠금 파일 변경 시 의존성 설치·prebuild를 수행한다. 앱 ID는 `com.gilnun.app`, 표시 이름은 `길눈`이다.

에뮬레이터에서 localhost 서버에 연결할 때는 별도 터미널에서 다음 명령을 사용한다. Metro는 `npm start -- --localhost --port 8081`로 실행한 상태여야 한다. start 명령은 Windows의 IPv6 주소 충돌을 피하도록 IPv4를 우선한다.

```powershell
$adb = "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe"
& $adb -s emulator-5554 reverse tcp:8081 tcp:8081
& $adb -s emulator-5554 shell am start -a android.intent.action.VIEW -d 'exp+gilnun://expo-development-client/?url=http%3A%2F%2F127.0.0.1%3A8081' com.gilnun.app
```

첫 실행의 개발 메뉴 안내는 Continue 후 Close로 닫는다. 개발용 APK는 Metro가 필요하며, 서버 없이 실행되는 배포용 APK는 Phase 11에서 검증한다.

Windows의 한글 경로 문제를 피하기 위해 실행 스크립트는 `C:\003\gilnun-native-build`에 네이티브 빌드용 복사본을 만든다. 원본 `mobile/`에서 수정하고 실행해야 하며, 빌드 복사본을 직접 수정하지 않는다. 스크립트는 소유권 표식을 검증한 전용 폴더만 동기화하고, 관계없는 기존 폴더나 연결 폴더는 덮어쓰지 않는다. 의존성·생성 Android 파일은 해당 빌드 폴더에 별도로 유지한다. 다른 컴퓨터에서는 프로젝트 상위 작업 공간 경로에 같은 이름의 빌드 폴더를 만든다. `npm run android -- -Device AVD이름`으로 대상 기기를 지정할 수 있다.

Android Studio에서 네이티브 빌드 로그를 확인할 때는 생성된 `C:\003\gilnun-native-build\android`를 연다. TypeScript 코드는 원본 `mobile/src`에서 수정한다. 개발용 APK는 빌드 폴더의 `android/app/build/outputs/apk/debug/app-debug.apk`에 생성된다.

## 구조

- `src/app`: 앱 조립, 타입이 지정된 5탭 내비게이션
- `src/core/ui`: 공통 색상
- `src/core/lifecycle`: AppState/화면 포커스에 따른 활성 상태 훅
- `src/core/navigation`: 오버레이→학습 탭→종료 순서의 뒤로가기 기반
- `src/features/shared`: 초기 기능 준비 중 화면

`useScreenActivity`를 사용해 향후 타이머·음성을 포커스/배경 상태와 연결한다. 오버레이는 `useBackActions().registerOverlay`로 닫기 처리를 등록하고, 닫힘/언마운트 시 등록을 해제한다. 네이티브 Modal은 자체 `onRequestClose`도 연결해야 한다.

내비게이션과 생명주기의 개발 로그는 `[Gilnun screen]`, `[Gilnun lifecycle]` 접두사로 표시되며 제품 화면에는 노출하지 않는다. 로그는 개발 모드에서만 출력한다.

## 버전 선택

Expo SDK 58의 React Native 0.88은 Android compile SDK 37을 요구했지만, 작업 환경의 Google SDK 저장소에서 해당 플랫폼을 설치할 수 없었다. 실제 설치 가능한 API 36과 호환되는 Expo SDK 57/React Native 0.86을 채택한다. 해석된 정확한 패키지 버전은 `package-lock.json`으로 고정한다. 무조건 최신 버전으로 올리거나 peer dependency 충돌을 무시하지 않는다.

설치된 Android 가상 기기 `SignKo_Galaxy_Device`는 Pixel 기반 Android 14/API 34다. 앱의 compile SDK와 실행 기기의 API는 서로 다른 설정이며, Galaxy One UI 검증은 별도 실기기에서 수행한다.

실제 빌드·설치 검증 결과와 환경 값은 상위 프로젝트의 Phase 01 실행 기록에 남긴다. 이 문서의 명령만으로 검증 완료를 뜻하지 않는다.
