@echo off
REM GA4測定ID設定スクリプト（Windows版）
REM 使い方: setup-ga4.bat G-YOUR_MEASUREMENT_ID

if "%1"=="" (
    echo ❌ エラー: 測定IDを指定してください
    echo 使い方: setup-ga4.bat G-YOUR_MEASUREMENT_ID
    echo 例: setup-ga4.bat G-ABC123DEF4
    exit /b 1
)

set MEASUREMENT_ID=%1

echo 🚀 GA4測定ID設定を開始します...
echo 測定ID: %MEASUREMENT_ID%
echo.

REM HTMLファイルで置換
echo 📝 更新中: index.html
powershell -Command "(Get-Content index.html) -replace 'G-XXXXXXXXXX', '%MEASUREMENT_ID%' | Set-Content index.html"
echo    ✅ 完了

echo 📝 更新中: contact.html
powershell -Command "(Get-Content contact.html) -replace 'G-XXXXXXXXXX', '%MEASUREMENT_ID%' | Set-Content contact.html"
echo    ✅ 完了

echo 📝 更新中: privacy.html
powershell -Command "(Get-Content privacy.html) -replace 'G-XXXXXXXXXX', '%MEASUREMENT_ID%' | Set-Content privacy.html"
echo    ✅ 完了

echo 📝 更新中: thank-you.html
powershell -Command "(Get-Content thank-you.html) -replace 'G-XXXXXXXXXX', '%MEASUREMENT_ID%' | Set-Content thank-you.html"
echo    ✅ 完了

echo 📝 更新中: contact-thank-you.html
powershell -Command "(Get-Content contact-thank-you.html) -replace 'G-XXXXXXXXXX', '%MEASUREMENT_ID%' | Set-Content contact-thank-you.html"
echo    ✅ 完了

echo 📝 更新中: diagnosis-thank-you.html
powershell -Command "(Get-Content diagnosis-thank-you.html) -replace 'G-XXXXXXXXXX', '%MEASUREMENT_ID%' | Set-Content diagnosis-thank-you.html"
echo    ✅ 完了

echo.
echo 🎉 設定完了！
echo.
echo 次のステップ:
echo 1. git add .
echo 2. git commit -m "Add GA4 measurement ID: %MEASUREMENT_ID%"
echo 3. git push origin main
echo.
echo 📊 動作確認:
echo 1. GitHub Pagesが更新されるまで数分待つ
echo 2. GA4のリアルタイムレポートを開く
echo 3. LPにアクセスしてデータが表示されることを確認
pause
