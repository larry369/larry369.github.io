---
name: maintain-hugo-site
description: 當要修改這個 Hugo 個人網站 repo（larrylai2）時使用。適用於新增/編輯部落格文章、Side Project、首頁/關於我/專案作品頁面、Hugo 版型與樣式、選單設定，或 GitHub Pages 部署設定。
---

# 維護 Hugo 個人網站

## 專案結構
- Hugo 原始碼：`hugo-site/`
- 站台設定：`hugo-site/hugo.toml`
- 內容：`hugo-site/content/`（`blog/`、`sideprojects/`、`projects/`、`about.md`、`_index.md`）
- 版型：`hugo-site/layouts/`（覆蓋預設版型；含 `index.html`、`_default/`、`partials/`、`sideprojects/`）
- 靜態資源：`hugo-site/static/`（`css/style.css`、`js/main.js`、`images/`）
- 建置輸出（產生物）：repo 根目錄的 `public/`（不要手動編輯）
- 部署：`.github/workflows/deploy.yml`，在 push 到 `master` 時執行 `hugo --source hugo-site --destination ../public --minify`

## 常用操作
- 新增部落格文章：`hugo new --kind blog content/blog/<slug>.md --source hugo-site`
- 新增 Side Project：`hugo new --kind sideprojects content/sideprojects/<slug>.md --source hugo-site`
- 本機預覽：`hugo server --source hugo-site`（含草稿加 `-D`）
- 正式建置：`hugo --source hugo-site --destination ../public --minify`

## 維護慣例
- 保持現有視覺風格（深色工程風、CSS 變數定義在 `static/css/style.css`）。
- 優先修改既有 layout/partial，不要另起一套模板系統。
- 保留中文內容的 UTF-8 編碼與既有 front matter 欄位。
- 若要新增區塊：在 `hugo-site/content/<section>/` 建內容、需要時在 `hugo-site/layouts/<section>/` 建版型，並在 `hugo-site/hugo.toml` 加選單。
- 除非使用者明確要求，不要 commit 或部署。
