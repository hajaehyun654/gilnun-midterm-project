# 길눈 Android 앱

React Native/Expo 기반 Android 앱 프로젝트다. 기존 루트 `index.html`은 웹 프로토타입으로 유지한다.

## 현재 범위

Phase 01의 하단 5탭·안전 영역·뒤로가기·AppState 기반에 Phase 02의 간판 150종과 로컬 이미지·음원, 미션 참조 데이터를 연결했다. 학습 탭에서 카테고리를 골라 사진과 뜻을 넘겨볼 수 있다. 현재는 데이터 미리보기이며 학습 저장·퀴즈·음원 재생·언어 전환은 후속 페이즈다.

## 데이터와 에셋

원본은 상위 저장소의 `데이터/sample_signs.json`, `데이터/missions.json`, `images/`, `audio/`다. `npm run content:prepare`는 필수 필드·번역·ID·카테고리 50/30/35/35건·우선순위 97/44/9건·미션 참조·에셋 형식·이미지 권리 대장 해시를 검증한 뒤 `src/core/data/generated/`와 `assets/images/`, `assets/audio/`를 갱신한다. HTML 미션과 참조 순서도 일치해야 한다. 생성 파일과 앱 내부 복사본을 직접 수정하지 않는다.

이미지·음원은 Metro가 해석할 수 있는 리터럴 `require` 300개로 연결된다. 원본의 상대 경로 문자열을 네트워크 주소로 사용하지 않는다. 모델·카탈로그의 중첩 배열/번역은 읽기 전용이며 런타임에서도 동결한다. 음원의 정적 연결만 포함하며 재생은 Phase 03에서 구현한다.

`prestart`와 Android 실행 스크립트는 콘텐츠 생성을 먼저 수행한다. 원본 파일을 바꿨으면 생성 명령을 다시 실행한다. 개발 앱에서 에셋 변경은 Metro가 반영하고, 서버 없는 APK에는 다시 빌드해야 반영된다.

이미지별 출처·사용 허가는 `../데이터/image_rights.json`에서 관리하며 현재 150장 모두 미확인이다. 공개 배포 전 `npm run content:release`로 근거 누락을 차단한다. 상세 정책은 [출처 관리 문서](../데이터/에셋_출처_관리.md)를 따른다.

## 실행

Node·JDK·Android SDK를 준비하고 이 디렉터리에서 실행한다.

```powershell
npm ci
npm run content:prepare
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

debug 변형의 첫 실행 개발 메뉴 안내는 Continue 후 Close로 닫는다. 기본 개발용 APK는 Metro가 필요하다. 공개 배포용 빌드의 서명과 전체 기능은 Phase 11에서 검증한다.

Phase 02의 오프라인 확인용으로 `npm run android -- -Variant release`를 사용할 수 있다. 이 변형은 JS와 에셋을 APK에 포함하므로 Metro 없이 실행된다. 현재 Expo 생성 설정의 개발 서명으로 로컬에 설치하는 확인용이며 공개 배포용 서명·사용 허가·보안·전체 기능 검증은 Phase 11에서 마무리한다. `app-release.apk`는 빌드 폴더의 `android/app/build/outputs/apk/release/`에 생성된다. 설치된 변형을 개발 클라이언트로 되돌릴 때는 기본 `npm run android`로 다시 설치한다.

Windows의 한글 경로 문제를 피하기 위해 실행 스크립트는 `C:\003\gilnun-native-build`에 네이티브 빌드용 복사본을 만든다. 원본 `mobile/`에서 수정하고 실행해야 하며, 빌드 복사본을 직접 수정하지 않는다. 스크립트는 소유권 표식을 검증한 전용 폴더만 동기화하고, 관계없는 기존 폴더나 연결 폴더는 덮어쓰지 않는다. 의존성·생성 Android 파일은 해당 빌드 폴더에 별도로 유지한다. 다른 컴퓨터에서는 프로젝트 상위 작업 공간 경로에 같은 이름의 빌드 폴더를 만든다. `npm run android -- -Device AVD이름`으로 대상 기기를 지정할 수 있다.

Android Studio에서 네이티브 빌드 로그를 확인할 때는 생성된 `C:\003\gilnun-native-build\android`를 연다. TypeScript 코드는 원본 `mobile/src`에서 수정한다. 개발용 APK는 빌드 폴더의 `android/app/build/outputs/apk/debug/app-debug.apk`에 생성된다.

## 구조

- `src/app`: 앱 조립, 타입이 지정된 5탭 내비게이션
- `src/core/ui`: 공통 색상
- `src/core/model`: 읽기 전용 간판·카테고리·미션 모델
- `src/core/data`: 로컬 카탈로그와 생성된 데이터·정적 에셋 매핑
- `src/core/lifecycle`: AppState/화면 포커스에 따른 활성 상태 훅
- `src/core/navigation`: 오버레이→학습 탭→종료 순서의 뒤로가기 기반
- `src/features/shared`: 초기 기능 준비 중 화면
- `src/features/study`: Phase 02 간판 데이터 미리보기

`useScreenActivity`를 사용해 향후 타이머·음성을 포커스/배경 상태와 연결한다. 오버레이는 `useBackActions().registerOverlay`로 닫기 처리를 등록하고, 닫힘/언마운트 시 등록을 해제한다. 네이티브 Modal은 자체 `onRequestClose`도 연결해야 한다.

내비게이션과 생명주기의 개발 로그는 `[Gilnun screen]`, `[Gilnun lifecycle]` 접두사로 표시되며 제품 화면에는 노출하지 않는다. 로그는 개발 모드에서만 출력한다.

## 버전 선택

Expo SDK 58의 React Native 0.88은 Android compile SDK 37을 요구했지만, 작업 환경의 Google SDK 저장소에서 해당 플랫폼을 설치할 수 없었다. 실제 설치 가능한 API 36과 호환되는 Expo SDK 57/React Native 0.86을 채택한다. 해석된 정확한 패키지 버전은 `package-lock.json`으로 고정한다. 무조건 최신 버전으로 올리거나 peer dependency 충돌을 무시하지 않는다.

설치된 Android 가상 기기 `SignKo_Galaxy_Device`는 Pixel 기반 Android 14/API 34다. 앱의 compile SDK와 실행 기기의 API는 서로 다른 설정이며, Galaxy One UI 검증은 별도 실기기에서 수행한다.

실제 빌드·설치·오프라인 화면 확인 결과는 [Phase 01 실행 기록](../개발기록/Phase01_실행기록.md)과 [Phase 02 실행 기록](../개발기록/Phase02_실행기록.md)을 따른다. 이 문서의 명령만으로 검증 완료를 뜻하지 않는다.
