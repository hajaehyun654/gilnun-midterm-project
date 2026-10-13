@echo off
chcp 65001 > nul
echo ========================================================
echo  🚀 SignKo (간판콕) 삼성 갤럭시 안드로이드 에뮬레이터 실행기
echo ========================================================
echo  • 대상 기기: SignKo_Galaxy_Device (FHD+ 1080x2400 / 20:9)
echo  • 시스템 버전: Android 14.0 (API 34 / UpsideDownCake)
echo  • 그래픽 가속: Host GPU 하드웨어 가속 활성화 (60fps)
echo ========================================================
echo.
echo 에뮬레이터를 화면에 띄우는 중입니다... 잠시만 기다려주세요!

start "" "%LOCALAPPDATA%\Android\Sdk\emulator\emulator.exe" -avd SignKo_Galaxy_Device -no-boot-anim -gpu host

echo [완료] 에뮬레이터 창이 실행되었습니다. 이 창은 닫으셔도 됩니다.
timeout /t 5 > nul
