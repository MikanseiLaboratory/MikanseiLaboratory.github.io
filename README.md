# Mikansei Laboratory（未完成成果物研究所）Webサイト

Mikansei Laboratory（未完成成果物研究所）の公式サイトです。

- GitHub 組織: [https://github.com/MikanseiLaboratory](https://github.com/MikanseiLaboratory)
- 公式 X: [https://x.com/MikanseiDev](https://x.com/MikanseiDev)
- 公開 URL: [https://mikansei.dev/](https://mikansei.dev/)

## ページ構成

| URL | 内容 |
| --- | --- |
| `/` | ホーム。ヒーロー、採用プロダクション、プロダクト、技術スタック、ニュース、メンバー、FAQ、お問い合わせ |
| `/products/` | プロダクト一覧 |
| `/products/iryx.html` | Iryx（vMix向けハードウェアコントロールパネル） |
| `/products/eiviz.html` | eiviz（ソフトウェアスイッチャー） |
| `/products/streamdeck.html` | Stream Deck プラグイン |
| `/products/omt-tools.html` | OMT Community Tools |
| `/products/vmix-utility.html` | vmix-utility |
| `/products/srt-uri-generator.html` | SRT URI Generator |
| `/products/stagetimer.html` | ステージタイマー |
| `/partners/` | パートナー・採用実績（採用プロダクションのロゴ一覧） |
| `/members/` | メンバー |
| `/contact/` | お問い合わせ |
| `/news/` | ニュース一覧 |

旧 `/projects/*.html` は `/products/*.html` へリダイレクトします。転送用のHTMLは `public/projects/` にあります。

## 技術スタック

- [Vite](https://vitejs.dev/) 6
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4（`@tailwindcss/vite`）

ヘッダー・フッター・ナビゲーションは `src/main.ts` のカスタム要素（`site-header`・`site-footer`・`social-links`）で生成しています。共通の見た目は `src/style.css`、サイト全体のライトテーマは `src/home.css` にまとめています。

## デザイン

- サイト全体を明るい「フレッシュ」テーマに統一しています。共通スタイルは `src/home.css` にあり、`<html data-theme="fresh">` のときに適用されます。
- ヘッダーはライト、フッターはダークです。プロダクト・ニュース・メンバーなどの内部ページも同じ配色にしています。
- パートナーページ（`partners/index.html`）には、各社の公式サイト・Wikimedia Commons・公式Xアイコンから取得した企業ロゴと、採用大会・イベントのロゴを掲載しています（一部は社名をもとにしたワードマーク）。`public/images/partners/` に WebP で保存しています。ロゴは既定でグレースケール、ホバーでカラーになります。
- パートナーロゴを差し替える場合は、`public/images/partners/` の該当ファイルを置き換えるか、`partners/index.html` にある `.partner-card__logo` 内の `<img>` タグで `src` を変更してください。公式ロゴの提供があった場合は、その画像に差し替えるのが確実です。
- サイトのロゴ画像は `public/logo-128.png`（白、ヘッダー・フッター用）と `public/logo-dark.png`（黒、構造化データ用）です。
- ホームの画像は WebP の軽量版（`*-700.webp`・`*-1200.webp` など）を `srcset` で出し分けています。元の JPG・PNG は内部ページと OGP 用に残しています。

## Lighthouse

主要ページはモバイル・デスクトップともに Lighthouse 100 を目標にしています。2026-11-29 時点で、ホームは Performance・Accessibility・Best Practices・SEO の4項目すべて 100 です。

```bash
npm run build
npm run preview -- --port 4173
npx lighthouse http://localhost:4173/ --only-categories=performance,accessibility,best-practices,seo
```

外部フォントは読み込まず、OS のシステムフォントを使います。WebGL の背景は使用していません。

## 開発

```bash
npm install
npm run dev
```

ブラウザで表示されるローカル URL（通常は `http://localhost:5173`）を開きます。

## 本番ビルド

```bash
npm run build
```

成果物は `dist/` に出力されます。

```bash
npm run preview
```

このコマンドで `dist/` の内容をローカルで確認できます。

## ニュースを追加するとき

ニュースは `data/news.json` が唯一の情報源です。配列の先頭に 1 件追加するだけで、次の 3 か所に自動で反映されます（`news-plugin.ts`）。

- ホームのニュース欄（最新3件をカードで表示）
- `/news/` の一覧と `ItemList` の構造化データ
- `/news/feed.xml`（RSS）

```json
{
  "date": "2026-11-23",
  "title": "記事タイトル",
  "summary": "一覧とホームに出す要約",
  "url": "https://note.com/...",
  "category": "試験運用",
  "tags": ["篝火#16"]
}
```

`date` の降順で並びます。`npm run dev` 中に保存すると自動でリロードされます。

## ページを追加するとき

1. プロダクトは `products/<slug>.html`、ニュースは `news/<date>-<slug>.html` に追加します。
2. `vite.config.ts` の `build.rollupOptions.input` にファイルを登録します。
3. ヘッダーのナビゲーションや一覧に載せる場合は `src/main.ts` と各一覧ページを更新します。
4. `public/sitemap.xml` に URL を追加し、ニュースの場合は `public/news/feed.xml` と `news/index.html`、ホームのニュース欄も更新します。
5. 各ページに次のSEO要素を入れます。
   - 固有の `<title>` と `meta description`
   - `link rel="canonical"`
   - OGP・Twitter Card
   - 構造化データ（`application/ld+json`）
   - パンくずリスト

## GitHub Pages へのデプロイ

1. リポジトリの **Settings → Pages** で **Build and deployment** の **Source** を **GitHub Actions** に設定します。
2. `main` ブランチへプッシュすると、[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) がビルドを実行し、Pages に `dist` をデプロイします。

`user.github.io`・`org.github.io` 形式のリポジトリでは、ドメインルート（`base: '/'`）で公開されます。
