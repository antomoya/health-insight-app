# 健康仮説アプリ

ビジネスパーソンのための健康仮説アプリです。血液検査の画像をアップロードすると、その数値を解析し、仕事のパフォーマンスやストレスにどう影響しているかの「仮説」を表示します。

## 機能

- 📸 **画像アップロード**: 血液検査結果の画像をドラッグ&ドロップまたはクリックでアップロード
- 🔍 **OCR解析**: Google Gemini 1.5 Pro Vision APIを使用して画像から検査項目と数値を自動抽出
- 🧠 **AI仮説生成**: 医学知識と分子栄養学の知見に基づいた健康仮説を生成
- 💼 **仕事への影響分析**: 各検査値が仕事のパフォーマンスやストレスにどう影響するかを分析
- 💡 **改善提案**: 具体的で実践的な改善提案を提示

## 技術スタック

- **フレームワーク**: Next.js 16 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **AI**: Google Gemini 1.5 Pro Vision API

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env.local.example`をコピーして`.env.local`を作成し、Gemini APIキーを設定してください。

```bash
cp .env.local.example .env.local
```

`.env.local`ファイルを編集：

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Gemini APIキーは [Google AI Studio](https://aistudio.google.com/app/apikey) で取得できます。

### 3. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## 使い方

1. トップページで血液検査結果の画像（JPG/PNG）をアップロード
2. 「解析を開始する」ボタンをクリック
3. OCRで検査項目と数値が抽出されます
4. AIが各項目について仕事への影響、科学的根拠、改善提案を生成します
5. 結果を確認し、必要に応じて医療専門家に相談してください

## 注意事項

⚠️ **免責事項**: このアプリは医療診断を提供するものではありません。表示される内容は一般的な医学知識と分子栄養学の知見に基づいた仮説であり、実際の診断や治療の代わりにはなりません。健康に関する懸念がある場合は、必ず医療専門家にご相談ください。

## プロジェクト構造

```
health-hypothesis-app/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts          # 画像解析API
│   ├── page.tsx                  # トップページ
│   ├── layout.tsx                # レイアウト
│   └── globals.css               # グローバルスタイル
├── components/
│   ├── ImageUpload.tsx           # 画像アップロードコンポーネント
│   └── AnalysisResult.tsx        # 解析結果表示コンポーネント
└── .env.local                    # 環境変数（要作成）
```

## ライセンス

MIT
