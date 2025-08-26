#!/bin/bash
# GA4測定ID設定スクリプト
# 使い方: ./setup-ga4.sh G-YOUR_MEASUREMENT_ID

if [ $# -eq 0 ]; then
    echo "❌ エラー: 測定IDを指定してください"
    echo "使い方: ./setup-ga4.sh G-YOUR_MEASUREMENT_ID"
    echo "例: ./setup-ga4.sh G-ABC123DEF4"
    exit 1
fi

MEASUREMENT_ID=$1

# 測定IDの形式チェック
if [[ ! $MEASUREMENT_ID =~ ^G-[A-Z0-9]{10}$ ]]; then
    echo "⚠️  警告: 測定IDの形式が正しくない可能性があります"
    echo "通常の形式: G-XXXXXXXXXX (Xは英数字)"
    read -p "続けますか？ (y/n): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

echo "🚀 GA4測定ID設定を開始します..."
echo "測定ID: $MEASUREMENT_ID"
echo ""

# HTMLファイルのリスト
HTML_FILES=(
    "index.html"
    "contact.html"
    "privacy.html"
    "thank-you.html"
    "contact-thank-you.html"
    "diagnosis-thank-you.html"
)

# 各ファイルで置換
for file in "${HTML_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "📝 更新中: $file"
        # macOSとLinuxの両方で動作するsedコマンド
        if [[ "$OSTYPE" == "darwin"* ]]; then
            # macOS
            sed -i '' "s/G-XXXXXXXXXX/$MEASUREMENT_ID/g" "$file"
        else
            # Linux
            sed -i "s/G-XXXXXXXXXX/$MEASUREMENT_ID/g" "$file"
        fi
        echo "   ✅ 完了"
    else
        echo "   ⚠️  ファイルが見つかりません: $file"
    fi
done

echo ""
echo "🎉 設定完了！"
echo ""
echo "次のステップ:"
echo "1. git add ."
echo "2. git commit -m 'Add GA4 measurement ID: $MEASUREMENT_ID'"
echo "3. git push origin main"
echo ""
echo "📊 動作確認:"
echo "1. GitHub Pagesが更新されるまで数分待つ"
echo "2. GA4のリアルタイムレポートを開く"
echo "3. LPにアクセスしてデータが表示されることを確認"
