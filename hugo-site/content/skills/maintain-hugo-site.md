---
title: "maintain-hugo-site"
date: 2026-03-10
description: "維護這個 Hugo 個人網站：新增文章/Side Project、調整版面樣式、更新選單與部署設定。"
impact: "讓代理快速掌握站台結構與慣例，減少重複說明。"
tech: ["Hugo", "OpenCode", "GitHub Pages"]
scope: "repo"
featured: true
draft: false
---

這個 skill 用於維護 `larrylai2` 這個 Hugo 個人網站專案。

## 適用情境

- 新增或修改部落格文章、Side Project
- 調整首頁 / About / Projects 版面與樣式
- 修改 `hugo.toml` 選單、站台設定
- 檢查 GitHub Pages 部署流程

## 代理會遵循的重點

- 先讀 `hugo-site/` 的結構與既有版型，再動手修改
- 內容與樣式沿用現有 dark engineering 風格與 CSS 變數
- 產出檔 `public/` 不手改，部署由 GitHub Actions 處理
- 除非明確要求，不自動 commit / 部署

## 檔案位置

- `.opencode/skills/maintain-hugo-site/SKILL.md`
