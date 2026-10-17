@echo off
chcp 65001 > nul
echo ========================================================
echo  🚀 길눈 (Gilnun) 안드로이드 에뮬레이터 실행기
echo ========================================================
echo  • 대상 기기: SignKo_Galaxy_Device (FHD+ 1080x2400 / 20:9)
echo  • 시스템 버전: Android 14.0 (API 34 / UpsideDownCake)
echo  • 그래픽 가속: Host GPU 사용 (실제 프레임률은 기기와 앱에 따라 달라짐)
echo ========================================================
echo.
echo 기존 이름의 AVD를 실행합니다. Pixel 기반이며 삼성 One UI 환경은 아닙니다.
echo 설치된 길눈 앱이 있는지 확인하지는 않습니다.

start "" "%LOCALAPPDATA%\Android\Sdk\emulator\emulator.exe" -avd SignKo_Galaxy_Device -no-boot-anim -gpu host

echo [완료] 에뮬레이터 창이 실행되었습니다. 이 창은 닫으셔도 됩니다.
timeout /t 5 > nul
