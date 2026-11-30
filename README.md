# 賴彥廷 · 個人網站

Hugo 靜態網站，部署於 GitHub Pages。

## 專案結構

```
larrylai/
├── hugo-site/     # Hugo 站點（內容與佈景主題）
│   ├── content/   # 頁面內容（首頁、關於、專案作品）
│   ├── layouts/   # 版型模板
│   ├── static/    # CSS / JS / 圖片
│   └── hugo.toml  # 站點設定
└── public/        # 建置輸出的靜態檔案（會重新產生，勿手動編輯）
```

## 本地預覽

需要先安裝 [Hugo（extended 版）](https://gohugo.io/installation/)。

```powershell
# 開發模式：即時預覽 http://localhost:1313
hugo server --source hugo-site

# 連草稿一起預覽（draft: true 的文章）
hugo server -D --source hugo-site
```

按 `Ctrl+C` 停止伺服器。

## 產出靜態檔案

```powershell
hugo --source hugo-site --destination ../public --minify
```

## 部署

推送到 `master` 分支後，GitHub Actions（`.github/workflows/deploy.yml`）會自動建置並部署到 GitHub Pages。無需手動處理。

## 內容管理後台

網址：`https://larry369.github.io/admin/`

後台用 Sveltia CMS 直接把文章與 Side Project 寫成 `hugo-site/content/` 裡的 Markdown 檔，存檔後會自動推送到 `master` 並觸發部署。也可以用指令新增：

```powershell
hugo new --kind blog content/blog/我的文章.md --source hugo-site
hugo new --kind sideprojects content/sideprojects/我的專案.md --source hugo-site
```

### 第一次登入（只需做一次）

1. 開啟 https://larry369.github.io/admin/
2. 點 **Sign In with Token**，畫面上會有 GitHub 連結，點進去產生 token。
3. Token 設定：只選 `larry369/larry369.github.io` 這個 repo，權限勾 **Contents: Read and write**，然後按 Generate token。
4. 複製產生的 token，貼回後台的輸入框，就完成了。

token 只存在你這台瀏覽器，換電腦或過期後重複步驟 2-4 即可。不需要架設任何額外服務。

## 留言功能

留言使用 Utterances，會存成 `larry369/larry369.github.io` 的 GitHub Issues。只需到 https://github.com/apps/utterances/installations/new 安裝並勾選這個 repo（repo 必須是 public、Issues 要開啟，目前都符合）。文章與 Side Project 頁面下方都會出現留言區，訪客需有 GitHub 帳號。

若要關閉留言，把 `hugo-site/hugo.toml` 的 `utterancesRepo` 清空即可。
