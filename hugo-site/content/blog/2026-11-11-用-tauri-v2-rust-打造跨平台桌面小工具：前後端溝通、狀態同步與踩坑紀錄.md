---
title: 用 Tauri v2 + Rust 打造跨平台桌面小工具：前後端溝通、狀態同步與踩坑紀錄
date: 2026-11-11T18:06:00
description: 想寫一個常駐在系統列、啟動快又不吃記憶體的桌面小工具，最終選擇了 Tauri v2 搭配 Rust 與前端框架。這篇記錄開發過程中的架構設計、前後端指令溝通，以及實際遇到的幾個關鍵踩坑與解法。
categories:
  - 桌面應用開發
tags:
  - Tauri", "Rust", "桌面工具", "實戰筆記
image: ''
draft: false
---

平常工作時常需要一個隨手可用的桌面小工具（例如快速剪貼簿整理、常用指令或文字片段收納）。一開始考慮過直接用 Electron，但想到只是個常駐背景的小工具，動輒吃掉幾百 MB 記憶體實在太重了，最後決定改用 **Tauri v2 + Rust** 來實作。

實際寫完一輪後，體感確實輕快很多，但 Tauri v2 在設定與前後端溝通上也有不少跟網頁開發完全不同的眉角。這篇整理幾個開發時最常卡關的重點。

## 一、為什麼選 Tauri v2？

- **打包體積與記憶體占用極低**：直接呼叫作業系統原生的 WebView，不會把整包 Chromium 塞進執行檔裡，最終產出的安裝檔只有幾 MB。
- **系統原生能力完整**：系統列常駐（System Tray）、全域快捷鍵（Global Shortcut）、本地檔案讀寫都能直接在 Rust 端乾淨處理。
- **前後端職責分離明確**：UI 互動交給熟悉的前端框架處理，檔案 I/O、系統監聽與耗時運算交給 Rust，結構很清爽。

## 二、前後端溝通：`invoke` 與事件推送

在 Tauri 裡，前端要呼叫後端功能主要是透過 `invoke`，而後端有狀態更新（例如監聽到新的剪貼簿內容）要主動通知前端時，則是用 Event 機制。

Rust 端定義指令非常直覺，只要加上 `#[tauri::command]` 並註冊到 `invoke_handler` 即可：

```plain
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Clone)]
pub struct ClipItem {
    pub id: String,
    pub content: String,
    pub pinned: bool,
}

#[tauri::command]
fn save_clip_item(item: ClipItem) -> Result<String, String> {
    // 寫入本地 JSON 或 SQLite 的邏輯
    if item.content.trim().is_empty() {
        return Err("內容不可為空".into());
    }
    Ok(item.id)
}

```

前端呼叫時只要對應參數名稱（注意 Rust 的 `snake_case` 預設會轉成前端的 `camelCase`）：

```plain
import { invoke } from '@tauri-apps/api/core';

async function handleSave(content: string) {
  try {
    const savedId = await invoke<string>('save_clip_item', {
      item: {
        id: crypto.randomUUID(),
        content,
        pinned: false,
      },
    });
    console.log('儲存成功:', savedId);
  } catch (err) {
    console.error('儲存失敗:', err);
  }
}

```

## 三、開發過程實際踩到的三個坑

### 1. Tauri v2 的權限設定（Capabilities）預設全鎖

剛從 v1 轉過來或照著舊文章寫時，最常遇到明明程式碼沒錯，一呼叫系統 API（例如讀寫檔案、註冊全域快捷鍵）就被擋掉。Tauri v2 把安全模型改得很嚴格，所有插件權限都必須明確寫進 `src-tauri/capabilities/default.json`：

```plain
{
  "$schema": "../gen/schemas/desktop-schema.json",
  "identifier": "default",
  "description": "預設視窗權限",
  "windows": ["main"],
  "permissions": [
    "core:default",
    "global-shortcut:allow-register",
    "fs:allow-read-text-file",
    "fs:allow-write-text-file"
  ]
}

```

### 2. 跨執行緒共享狀態要記得包 `Mutex`

桌面工具常會在背景執行緒監聽系統事件，同時前端又會透過 `invoke` 讀寫同一份設定或清單。在 Rust 裡如果沒有用 `std::sync::Mutex`（或非同步情境用 `tokio::sync::Mutex`）搭配 `tauri::State` 管理，編譯器會直接教你做人；建議一開始就把狀態更新封裝成獨立的 State Manager，避免到處鎖來鎖去造成死鎖。

### 3. 視窗隱藏與喚醒的焦點問題

做「按下快捷鍵就跳出、失焦就自動隱藏」的工具列視窗時，不同作業系統（Windows 與 macOS）對視窗焦點的行為不太一樣。實務上建議在監聽 `tauri::WindowEvent::Focused(false)` 時加上一小段防抖延遲（例如 `100ms`），避免使用者剛點擊視窗內的按鈕或系統選單就被誤判為失焦而瞬間閃退。

## 結語

用 Tauri v2 開發桌面小工具的門檻比想像中低很多，前端畫面可以完全沿用平常熟悉的寫法，只有在需要碰到系統底層時才寫 Rust。如果你手邊也有一些重複性的日常小需求，很推薦試著自己包一個專屬的桌面工具來用。
