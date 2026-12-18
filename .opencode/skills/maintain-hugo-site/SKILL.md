---
name: maintain-hugo-site
description: 當要修改這個 Hugo 個人網站 repo（larrylai2）時使用。適用於新增/編輯部落格文章、Side Project、首頁/關於我/專案作品頁面、Sveltia CMS 單頁設定、Hugo 版型與樣式、選單設定，或 GitHub Pages 部署設定。
---

# 維護 Hugo 個人網站

## 專案結構
- Hugo 原始碼：`hugo-site/`
- 站台設定：`hugo-site/hugo.toml`
- 內容：`hugo-site/content/`（`blog/`、`sideprojects/`、`projects/`、`about.md`、`about.en.md`、`_index.md`、`_index.en.md`）
- 版型：`hugo-site/layouts/`（覆蓋預設版型；含 `index.html`、`_default/`、`partials/`、`sideprojects/`）
- 靜態資源：`hugo-site/static/`（`css/style.css`、`js/main.js`、`images/`、`admin/config.yml`）
- 建置輸出（產生物）：repo 根目錄的 `public/`（不要手動編輯）
- 部署：`.github/workflows/deploy.yml`，在 push 到 `master` 時執行 `hugo --source hugo-site --destination ../public --minify`
- 注意：`.gitignore` 的 `index.html` 規則會忽略 `hugo-site/layouts/index.html`；修改後若要進版控需 `git add -f hugo-site/layouts/index.html`

## 常用操作
- 新增部落格文章：`hugo new --kind blog content/blog/<slug>.md --source hugo-site`
- 新增 Side Project：`hugo new --kind sideprojects content/sideprojects/<slug>.md --source hugo-site`
- 本機預覽：`hugo server --source hugo-site`（含草稿加 `-D`）
- 正式建置：`hugo --source hugo-site --destination ../public --minify`

## Sveltia CMS 單頁內容（/admin/）
- 設定檔：`hugo-site/static/admin/config.yml`，集合 `pages`（`label: 頁面設定 (Pages)`）為 `files` 類型，管理兩個固定檔：`hugo-site/content/_index.md`（首頁）與 `hugo-site/content/about.md`（關於我）。
- 首頁欄位：`title`、`eyebrow`、`hero_title`、`hero_subtitle`、`hero_button_label`、`hero_button_url`、`feature_read_label`、`feature_explore_label`、`archive_kicker`、`archive_title`、`archive_buttons`（list：label、url）。
- 關於我欄位：`title`、`layout`（hidden，固定 `profile`）、`profile_kicker`、`profile_title`、`profile_lead`、`stack_eyebrow`、`stack_title`、`specs`（list：label、value）、`experience_eyebrow`、`experience_title`、`experience`（list：label、value、description）、`contact_eyebrow`、`contact_title`、`contact_copy`、`contact_buttons`（list：label、url、external）。
- `specs`、`experience`、`archive_buttons`、`contact_buttons` 用 Sveltia `list` widget，可在後台新增、拖曳排序、刪除項目。
- 模板只讀 `.Params`，不要在 `layouts/index.html` 或 `layouts/_default/profile.html` 寫死首頁/關於我的可變文字。英文版 `_index.en.md`、`about.en.md` 同步鏡像相同 frontmatter 結構，但不納入 `pages` 集合；更改英文文案需直接改檔。

## 維護慣例
- 保持現有視覺風格（深色工程風、CSS 變數定義在 `static/css/style.css`）。
- 優先修改既有 layout/partial，不要另起一套模板系統。
- 保留中文內容的 UTF-8 編碼與既有 front matter 欄位。
- 首頁/關於我的文案與規格表優先在 `/admin/` 或上述 frontmatter 修改；若新增欄位，需同步更新模板、內容檔與 `config.yml` 的 `pages` 欄位定義。
- 若要新增區塊：在 `hugo-site/content/<section>/` 建內容、需要時在 `hugo-site/layouts/<section>/` 建版型，並在 `hugo-site/hugo.toml` 加選單。
- 除非使用者明確要求，不要 commit 或部署。
