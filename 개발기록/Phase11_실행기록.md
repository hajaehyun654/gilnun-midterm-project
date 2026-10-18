# Phase 11 실행 기록 — 최종 내부 빌드·배포 인수인계

- 작업일: 2026-10-19 (Asia/Seoul)
- 기준: 구현 계획서 v1.21 / Phase 11
- 범위: Phase 01~10 기능을 포함한 내부 APK 패키징과 인수인계. 공개 배포 승인은 별도다.
- 사용자 요청에 따라 추가 오류·기기 회귀/수용 테스트와 설치를 추가하거나 실행하지 않았다. 이 항목들을 통과로 판정하지 않는다.

## 정리한 내용

1. 기본 Expo 아이콘을 길눈 전용 간판·눈 심벌로 교체했다. 직접 작성한 SVG 원본과 런처/적응형/단색/스플래시/파비콘 PNG를 보관한다. `generate-brand.cjs`는 설치된 sharp로 원본 벡터를 래스터화하는 개발 도구이며 앱 의존성을 추가하지 않는다. 생성 PNG를 육안으로 확인했다.
2. 이름 길눈·패키지 `com.gilnun.app`·버전 `0.1.0`·versionCode 1·min API 24·compile/target API 36을 첫 내부 개발 기준선으로 유지한다. 새 저장 스키마와 앱 기능 변경은 없다.
3. `npm run artifact:internal`은 기존 release APK를 읽고 빌드 소유권·설정/아이콘·소스맵과 원본 일치, 실제 앱 이름/패키지/버전·release 플래그·마이크 권한 부재 및 APK 서명을 확인한 뒤 전달 묶음을 생성한다. APK·artifact.json·SHA256SUMS·설치 안내를 Git 제외 `mobile/dist/internal/`에 보관한다. 서명 키 생성·설치·업로드는 수행하지 않는다.
4. 전달 보고서는 실제 APK 크기/해시·권한·인증서·소스 커밋/미커밋 상태와 공개 배포 잔여 조건을 기록하며 publicReleaseReady=false를 유지한다. 오래된 빌드 사본이나 설정/소스가 다른 APK를 무조건 배포 가능으로 표시하지 않는다.
5. ASCII 빌드 동기화에서 dist를 제외하고 keystore 파일을 Git에서 제외했다. 원본에 APK나 비밀 키를 커밋하지 않는다.
6. `mobile/배포_인수인계.md`에 생성/내보내기·설치/업데이트·전체 데이터 삭제·저장 스키마/진도 보존 범위와 공개 배포 잔여 조건을 정리했다. 운영체제 설정에서 전체 데이터를 지우는 경로를 안내하며 앱의 전체 다시보기와 구분한다. 실제 삭제/업데이트 시나리오는 실행하지 않았다.
7. 명세서 5개와 README를 실제 내부 빌드 단계에 맞춰 갱신했다. Phase 11의 기기 수용 DoD를 삭제하거나 통과로 바꾸지 않았다. 기존 HTML 프로토타입을 유지한다.

## 빌드와 산출물

```powershell
# 원본 mobile/
npm run typecheck

# 소유권 표식을 확인한 ASCII 빌드 사본에 아이콘 동기화
npx expo prebuild --platform android --no-install
# 빌드 사본 android/
$env:NODE_ENV='production'
gradlew.bat app:assembleRelease -x test -x lint --build-cache --quiet

# 원본 mobile/에서 전달 묶음 생성
npm run artifact:internal
```

| 항목 | 최종 결과 |
| --- | --- |
| TypeScript | 통과 |
| prebuild·Android APK | 성공, Gradle 종료 코드 0 |
| 번들 | 1658개 모듈·322개 에셋 |
| 실제 APK 식별자 | 길눈 / com.gilnun.app / 0.1.0 / versionCode 1 |
| 실제 SDK·ABI | min 24 / target 36 / arm64-v8a·armeabi-v7a·x86·x86_64 |
| release 플래그 | debuggable=false |
| 서명 | apksigner 검증 성공, CN=Android Debug (공개 배포용 아님) |
| 인증서 SHA-256 | fac61745dc0903786fb9ede62a962b399f7348f0bb6f899b8332667591033b9c |
| 원본 반영 | 번들 소스맵의 앱 소스 38개와 원본 일치, 설정/아이콘 사본 일치 |
| 마이크 권한 | RECORD_AUDIO 없음 |
| 내부 전달 묶음 | artifact:internal 성공, APK·artifact.json·SHA256SUMS·INSTALL 생성 |

- 최종 APK 크기: 122,577,002 bytes (약 116.9 MiB)
- APK SHA-256: `6735f41247abd4bab0d31ae87a6525a13fadc2cda252be126bc67a1eba452234`
- 빌드 경로: `C:/003/gilnun-native-build/android/app/build/outputs/apk/release/app-release.apk`
- 전달 경로: `mobile/dist/internal/<버전-시각-해시>/gilnun-0.1.0-internal.apk`. 최종 커밋 뒤 다시 내보낸 보고서가 해당 커밋/clean 상태를 기록한다.
- APK 메타데이터에 INTERNET·MODIFY_AUDIO_SETTINGS·READ_EXTERNAL_STORAGE·WRITE_EXTERNAL_STORAGE·SYSTEM_ALERT_WINDOW·VIBRATE·ACCESS_NETWORK_STATE·WAKE_LOCK 및 패키지 전용 동적 리시버 권한이 있다. 런타임 권한 요청을 실행한 것은 아니다. 외부 저장소/오버레이 등 개발 템플릿의 잔여 권한은 공개 배포 전 최소 권한 검토 대상으로 남긴다.

패키지/서명/소스 검사는 산출물 무결성 확인이며 앱의 실제 설치·실행·기기 수용 검증을 대신하지 않는다.

## 수용 및 공개 배포 잔여 조건

| 항목 | 현재 상태 |
| --- | --- |
| TypeScript·APK | 아래 최종 산출물 결과 참조 |
| 기기 설치·추가 오류/회귀 테스트 | 사용자 요청에 따라 미실행 |
| Galaxy One UI·네 언어/큰 글자·TalkBack·모션 감소 | 미검증 |
| 첫 오프라인 실행·학습/복습/미션/퀴즈 완주·타이머/음성·업데이트 복원·60fps | 미검증 |
| 이미지 사용 허가 | 원본 대장 150건 pending, 공개 배포 전 근거 확보 또는 교체 필요 |
| MP3 배포 조건 | Typecast 이용/재배포 근거 확인 필요 |
| 의존성 보안 | Phase01의 과거 audit 보고 22건을 잔여 항목으로 유지. 이번 단계 재조회/수정하지 않음 |
| 공개 서명·스토어 AAB·제출 | 미진행. 개발 인증서의 내부 APK만 준비 |

추가 기능 구현 페이즈는 남아 있지 않다. 이 기록은 기능 구현·내부 APK 준비의 인수인계이며 공개 배포와 생략된 실제 수용 검증까지 완료했다는 뜻이 아니다.
