# 길눈 Android 앱

React Native/Expo 기반 Android 앱 프로젝트다. 기존 루트 `index.html`은 웹 프로토타입으로 유지한다.

## 현재 범위

Phase 01~03 기반 위에 Phase 04의 학습·복습·언어 저장과 Undo를 연결했다. 학습 탭에서 알아요/복습을 선택하고, 되돌리거나 복습 필터로 모아 볼 수 있다. Phase 05에서 카드 양면·300ms 플립을 연결했다. Phase 06에서 좌우 스와이프·스탬프·방향별 Undo·햅틱을 연결했다. Phase 07에서 4개 여행 미션과 복습 목록 전용 탭을 연결했다. Phase 08에서 150개 간판의 도감 그리드를 연결했다. Phase 09에서 상세 시트·수집률·배지를 연결했다. 실제 퀴즈는 Phase 10 범위다.

## 도감 상세·수집률·배지 (Phase 09)

- 도감의 수집/미수집/복습 항목 모두 상세 버튼이다. SignDetailBottomSheet는 native Modal과 300ms native driver 진입/닫기를 사용하며 모션 감소 시 즉시 전환한다. 안전 영역과 스크롤 본문에 사진·주제/난이도·한글/로마자·요약·설명·방문 팁·발음/중지를 표시한다.
- 배경 탭·뒤로가기·닫기 버튼은 같은 경로로 재생을 중지하고 닫는다. 진입 시 제목, 닫은 뒤 선택 항목(가상화로 없으면 도감 제목)에 접근성 포커스를 요청한다. 시트 중 배경 도감의 접근성을 숨기고 그리드 스크롤은 유지한다.
- 상세에서 언어 선택 시 잠시 시트를 제거하고 같은 ID를 새 언어로 다시 연다. 탭/배경 이탈은 선택을 지우고 재생/애니메이션을 정리한다. 자동 재생은 없다. 기존 MP3/TTS 오류/보이스 없음 안내를 재사용한다.
- 수집률은 현재 완료 비율이며 배지는 기본 입문·음식 전체 완료·안전 전체 완료·150개 전체 완료다. 기존 도메인의 파생 조건을 사용하고 완료 해제/Undo/복원 때 재계산해 잠금도 갱신한다. 별도 배지/수집률 저장이나 학습 판정 변경은 없다.
- 실제 기기 열람·닫기·음성·배지 재잠금·큰 글자·TalkBack 수용 테스트는 이번 단계에서 추가 실행하지 않았다. 드래그 닫기와 폭죽 모달은 후속 범위다.

## 간판 도감 그리드 (Phase 08)

- PokedexScreen/SignGridList가 도감 준비 화면을 대체한다. 원본 순서의 간판 150개를 3열 FlatList로 표시한다. 학습 완료는 컬러·체크·수집 완료, 복습/미학습은 마스크·물음표와 해당 상태다.
- Store의 완료/복습 ID를 구독하므로 학습·Undo·복원 결과를 같은 기준으로 표시한다. 별도 수집 저장 데이터는 없으며 도감 열람은 판정·출처·활동 날짜를 바꾸지 않는다.
- 실제 콘텐츠 폭과 안전 영역을 사용해 3열 셀 너비를 계산한다. 가변 텍스트/셀 높이, memo 셀·가상화 배치, 로컬 이미지 축소 표시와 사진 실패 안내를 연결했다.
- 네 언어로 수집 수·상태·간판 이름/주제/위치의 접근성 라벨을 제공한다. Phase 08의 읽기 전용 셀은 Phase 09에서 상세 보기 버튼으로 확장했고 상세 시트·수집률 막대·배지를 연결했다.
- TypeScript와 APK 빌드는 기기 수용 결과와 구분한다. 이번 단계의 추가 오류/기기 테스트는 실행하지 않았다.

## 미션과 복습 목록 (Phase 07)

- MissionsScreen: 4개 미션 설명·완료율·새 간판/복습 수·시작/이어서 학습을 표시한다. 지정 덱의 새 간판이 없으면 복습 대기와 전체 완료를 구분한다. 미션 퀴즈는 해금 상태와 준비 안내만 표시하고 실제 시작은 Phase 10에서 연결한다.
- ReviewScreen: 저장 큐 순서의 FlatList에 사진·한글·로마자·주제·선택 언어 요약과 항목 학습 버튼을 표시한다. 전체 시작/선택 간판 시작은 동일한 Study 덱을 사용한다. 항목을 열어도 큐 순서는 바뀌지 않으며 복습 재판정은 뒤로, 알아요는 목록에서 제거한다.
- Store.selectSource의 선택 ID는 해당 덱에서 확인한다. 세션 deckVersion과 위치를 묶어 같은 ID 재진입·미션/주제/복습/전체 이동·Undo 때도 올바른 카드와 앞면에서 시작한다. 버전·출처·위치는 영속 저장하지 않는다. navigation params에 별도 덱을 복제하지 않는다.
- 목록을 열람하는 것만으로 판정/활동 날짜를 기록하지 않는다. 명시적 시작 동작에서 출처를 바꾼다. 미션에서 주제/복습/전체로 바꾸면 미션 출처를 해제한다. 공통 저장/입력 차단·음성·Undo·제스처를 재사용한다.
- 네 언어의 완료·복습 대기·빈 목록을 연결했다. 기기 수용/오류 테스트는 이번 단계에서 추가 실행하지 않았다.

## 스와이프와 Undo (Phase 06)

- TinderCardDeck은 Reanimated 4.5.1 / Worklets 0.10.1 / RNGH 2.32.x를 사용한다. GestureHandlerRootView를 앱 루트에 둔다. Expo SDK 57의 기본 Babel preset이 Worklets 플러그인을 자동 적용하므로 중복 설정하지 않는다.
- 드래그 X ±15pt / Y 실패 ±20pt, 탭 250ms·8pt, 판정은 손을 뗀 위치 ±100pt 초과다. 속도만으로 넘기지 않는다. Exclusive pan/tap, Native 스크롤 동시 처리와 버튼 영역 차단을 사용한다.
- X 이동·±15도 회전·스탬프는 UI thread에서 계산한다. 다음 카드 정적 미리보기를 아래에 두며 미달/취소는 spring으로 돌아간다. 알아요/복습 버튼도 같은 경로로 240ms 퇴장 후 Store.decide를 한 번 호출한다. 이전/다음 단순 탐색 버튼은 제거했다.
- 복습: 부저·가벼운 진동 → 왼쪽 퇴장 → 복습 저장/일반 덱 제외 → 다음 카드. 알아요는 차임·성공 진동과 오른쪽 퇴장이다. 플립은 선택 진동, Undo는 가벼운 진동과 직전 방향에서의 spring 복귀다.
- 전환/저장 중 입력을 막고, 미완료 전환은 뒤로가기·비활성화·언어창·화면 크기 변경 시 취소한다. 완료 전 취소는 학습/복습에 기록하지 않는다. 모션 감소는 자동 이동/회전을 즉시 마친다. Undo 방향은 Store의 최대 150개 Undo 항목과 함께 세션 메모리에서 관리한다.
- 추가 오류·기기 수용 테스트는 실행하지 않았다. 실제 프레임 성능·스크롤/탭/팬 충돌·진동·TalkBack은 검증 전이다.

## 카드 앞·뒷면 (Phase 05)

- `StudyScreen`이 기존 `ContentPreview`를 대체한다. 카드 앞면은 4:5 원본 사진·한글·로마자·발음 버튼, 뒷면은 주제·난이도·선택 언어의 업종/설명/팁을 표시한다. 뒷면은 내부 스크롤을 제공하고 큰 글자의 줄수/텍스트 높이를 제한하지 않는다.
- `FlipCardItem`은 native driver의 Animated.timing으로 300ms Y축 회전을 수행하며 90도에서 opacity를 교차한다. 숨긴 면의 터치와 접근성을 차단하고 회전 중 필터·판정·Undo를 막는다.
- 250ms/8pt 이하의 본문 터치와 별도의 뜻 확인/사진 복귀 버튼으로 뒤집는다. 발음·중지는 뒤집기를 실행하지 않고 공통 서비스를 사용한다. 모션 감소 설정에서는 즉시 전환한다.
- 카드 교체·Undo·탭/배경 이탈 시 앞면으로 초기화하고, Android 뒤로가기는 카드 앞면 복귀를 종료보다 우선한다. 플립은 학습 완료/복습을 기록하지 않는다. Phase 06에서 탭/팬 독점 결합·햅틱을 연결했다.
- 기기별 GPU·네 언어 가독성·큰 글자·TalkBack·스크롤/터치 수용 테스트는 실행하지 않았다.

## 학습 상태와 저장 (Phase 04)

- `core/progress/LearningDomain.ts`: 순수 상태 전이·덱·날짜·파생 계산. 완료/복습은 배타적이며 복습에서 다시 모르면 큐 뒤로 보내고, 알아요는 복습에서 제거한다. 전체·주제 덱은 완료/복습을 제외하고 핵심→보조→선택 순서, 미션은 지정 순서, 복습은 저장 큐 순서다.
- `LearningStore`: 복원 전 입력 차단, 단일 덱 출처, 최대 150개의 세션 Undo, 순차 저장·저장 실패 안내·재시도. Undo는 완료/복습/출처를 되돌리고 활동 날짜·선택 언어를 유지한다. 전체 다시보기는 완료와 Undo만 비우고 전체 출처로 전환한다.
- `LearningRepository`: AsyncStorage 2.2.0의 `@gilnun_user_progress_v1`과 `@gilnun_user_settings_v1`에 schemaVersion=1을 저장한다. 진도에는 learnedSignIds/reviewSignIds/learningDates, 설정에는 language를 저장한다. 배지·미션 해금·진도율·연속일은 저장하지 않고 계산한다.
- 복원 중 미등록/중복 ID·불가능한 날짜·잘못된 필드를 걸러내며 겹친 상태는 복습을 우선한다. 정상 항목은 유지하고 손상 원본은 `@gilnun_recovery_last_v1`에 마지막 1건만 보관한 뒤 정규화한다. 미래 스키마 버전은 덮어쓰지 않고 복원을 중단한다. 저장 오류 시 메모리의 최신 상태를 재시도하며 추가 학습은 차단한다.
- 활동 날짜는 기기의 로컬 날짜로 하루 한 번 기록한다. 오늘 또는 어제부터 연속일을 계산하며 Undo는 날짜를 지우지 않는다. 자정과 전경 복귀 시 화면의 파생 값을 갱신한다.
- 기기 안에서만 저장하며 웹 브라우저의 signko_* 데이터는 자동 이관하지 않는다. Undo/선택 출처/현재 카드 위치는 세션 상태이고 재시작하면 초기화한다. 저장·재시작·손상 복구 수용 테스트는 이번 작업에서 추가 실행하지 않았다.

## 언어와 음성 (Phase 03)

- 최초 실행은 기기 언어를 제안하고 미지원 언어는 영어로 시작한다. 언어 선택창에서 4개 언어를 선택하고 확인한다. 각 화면의 상단 언어 버튼으로 다시 선택할 수 있다. 탭·안내·오류·접근성 라벨과 간판 설명이 함께 변경되고, 현재 간판과 카테고리는 유지한다. 브랜드명·간판 한글·로마자는 고유 표기로 유지한다.
- `LanguageSettingsPort`의 기본 어댑터는 Phase 04의 영속 저장소다. 앱 시작 시 저장 언어를 복원하고, 저장 언어가 없으면 기기 언어 제안과 최초 선택창을 표시한다. 메모리 어댑터는 독립 미리보기용으로만 남겨 둔다.
- 발음은 `expo-audio`로 로컬 MP3를 우선 재생한다. 로딩 실패/8초 로딩 지연 시 `expo-speech`의 한국어 보이스로 전환한다. 한국어 보이스가 없으면 설치 안내를 표시하고 다른 언어로 임의 발음하지 않는다. TTS의 오프라인 사용 가능 여부는 기기에 설치된 음성 엔진/한국어 데이터에 달려 있다.
- 공통 AudioService는 요청 세대 번호로 오래된 로딩·TTS 콜백을 무시한다. 연속 발음 터치·간판/언어/탭 이동·배경 전환 시 이전 재생을 취소한다. 배경에서 돌아와도 자동 재생하지 않는다. 명시 중지 버튼도 제공한다.
- `playQuizSuccessDing`/`playQuizWrongBuzzer`는 직접 생성한 WAV를 같은 단일 재생 서비스에서 사용한다. Phase 04 상태 버튼에서 사용하며, 카드 변경 시 발음만 중지해 동작 효과음이 잘리지 않도록 분리했다. 탭 이탈·배경 전환은 효과음도 중지한다. WAV는 `generate-sfx.cjs`에서 재생성하며 1046.5/1568 Hz 차임과 145/153 Hz 부저를 사용한다.
- `expo-asset`도 SDK 57 호환 버전으로 직접 고정했다. `expo-audio`의 자동 peer 선택으로 SDK 58이 설치되면 Metro 내부 모듈 경로가 맞지 않는다. 녹음 권한·녹음·배경 재생 플러그인 설정은 비활성화했다.

## 데이터와 에셋

원본은 상위 저장소의 `데이터/sample_signs.json`, `데이터/missions.json`, `images/`, `audio/`다. `npm run content:prepare`는 필수 필드·번역·ID·카테고리 50/30/35/35건·우선순위 97/44/9건·미션 참조·에셋 형식·이미지 권리 대장 해시를 검증한 뒤 `src/core/data/generated/`와 `assets/images/`, `assets/audio/`를 갱신한다. HTML 미션과 참조 순서도 일치해야 한다. 생성 파일과 앱 내부 복사본을 직접 수정하지 않는다.

이미지·음원은 Metro가 해석할 수 있는 리터럴 `require` 300개로 연결된다. 원본의 상대 경로 문자열을 네트워크 주소로 사용하지 않는다. 모델·카탈로그의 중첩 배열/번역은 읽기 전용이며 런타임에서도 동결한다. 콘텐츠 생성 명령은 공통 효과음 WAV 2개도 생성한다.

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

설치 없이 APK만 만들려면 `npm run android -- -Variant release -BuildOnly`를 사용한다. 이 경로는 ADB를 호출하지 않으며 동일한 동기화/의존성/prebuild 과정을 거친다.

Phase 02의 오프라인 확인용으로 `npm run android -- -Variant release`를 사용할 수 있다. 이 변형은 JS와 에셋을 APK에 포함하므로 Metro 없이 실행된다. 현재 Expo 생성 설정의 개발 서명으로 로컬에 설치하는 확인용이며 공개 배포용 서명·사용 허가·보안·전체 기능 검증은 Phase 11에서 마무리한다. `app-release.apk`는 빌드 폴더의 `android/app/build/outputs/apk/release/`에 생성된다. 설치된 변형을 개발 클라이언트로 되돌릴 때는 기본 `npm run android`로 다시 설치한다.

Windows의 한글 경로 문제를 피하기 위해 실행 스크립트는 `C:\003\gilnun-native-build`에 네이티브 빌드용 복사본을 만든다. 원본 `mobile/`에서 수정하고 실행해야 하며, 빌드 복사본을 직접 수정하지 않는다. 스크립트는 소유권 표식을 검증한 전용 폴더만 동기화하고, 관계없는 기존 폴더나 연결 폴더는 덮어쓰지 않는다. 의존성·생성 Android 파일은 해당 빌드 폴더에 별도로 유지한다. 다른 컴퓨터에서는 프로젝트 상위 작업 공간 경로에 같은 이름의 빌드 폴더를 만든다. `npm run android -- -Device AVD이름`으로 대상 기기를 지정할 수 있다.

Android Studio에서 네이티브 빌드 로그를 확인할 때는 생성된 `C:\003\gilnun-native-build\android`를 연다. TypeScript 코드는 원본 `mobile/src`에서 수정한다. 개발용 APK는 빌드 폴더의 `android/app/build/outputs/apk/debug/app-debug.apk`에 생성된다.

## 구조

- `src/app`: 앱 조립, 타입이 지정된 5탭 내비게이션
- `src/core/ui`: 공통 색상
- `src/core/model`: 읽기 전용 간판·카테고리·미션 모델
- `src/core/data`: 로컬 카탈로그와 생성된 데이터·정적 에셋 매핑
- `src/core/i18n`: 4개 언어팩·언어 컨텍스트·선택창
- `src/core/settings`: 언어 설정 포트와 메모리 어댑터
- `src/core/progress`: 학습 도메인·직렬 저장·영속 언어 어댑터·초기 복원 화면
- `src/core/audio`: 발음/TTS/효과음과 재생 중지·생명주기 연결
- `src/core/lifecycle`: AppState/화면 포커스에 따른 활성 상태 훅
- `src/core/navigation`: 오버레이→학습 탭→종료 순서의 뒤로가기 기반
- `src/features/shared`: 준비 화면과 학습 액션·진행률 공통 UI
- `src/features/study`: 학습 화면·양면 플립 카드·UI thread 스와이프 덱
- `src/features/missions`: 미션 목록·진행률·지정 덱 시작
- `src/features/review`: 저장 순서 복습 목록과 선택 간판 시작
- `src/features/pokedex`: 150개 간판 그리드·상세 모달·수집률·배지

`useScreenActivity`를 사용해 향후 타이머·음성을 포커스/배경 상태와 연결한다. 오버레이는 `useBackActions().registerOverlay`로 닫기 처리를 등록하고, 닫힘/언마운트 시 등록을 해제한다. 네이티브 Modal은 자체 `onRequestClose`도 연결해야 한다.

내비게이션과 생명주기의 개발 로그는 `[Gilnun screen]`, `[Gilnun lifecycle]` 접두사로 표시되며 제품 화면에는 노출하지 않는다. 로그는 개발 모드에서만 출력한다.

## 버전 선택

Expo SDK 58의 React Native 0.88은 Android compile SDK 37을 요구했지만, 작업 환경의 Google SDK 저장소에서 해당 플랫폼을 설치할 수 없었다. 실제 설치 가능한 API 36과 호환되는 Expo SDK 57/React Native 0.86을 채택한다. 해석된 정확한 패키지 버전은 `package-lock.json`으로 고정한다. 무조건 최신 버전으로 올리거나 peer dependency 충돌을 무시하지 않는다.

설치된 Android 가상 기기 `SignKo_Galaxy_Device`는 Pixel 기반 Android 14/API 34다. 앱의 compile SDK와 실행 기기의 API는 서로 다른 설정이며, Galaxy One UI 검증은 별도 실기기에서 수행한다.

실제 확인 범위는 [Phase 01 실행 기록](../개발기록/Phase01_실행기록.md), [Phase 02 실행 기록](../개발기록/Phase02_실행기록.md), [Phase 03 실행 기록](../개발기록/Phase03_실행기록.md), [Phase 04 실행 기록](../개발기록/Phase04_실행기록.md), [Phase 05 실행 기록](../개발기록/Phase05_실행기록.md), [Phase 06 실행 기록](../개발기록/Phase06_실행기록.md), [Phase 07 실행 기록](../개발기록/Phase07_실행기록.md), [Phase 08 실행 기록](../개발기록/Phase08_실행기록.md), [Phase 09 실행 기록](../개발기록/Phase09_실행기록.md)을 따른다. 빌드 성공과 기기 수용 검증은 구분한다.
