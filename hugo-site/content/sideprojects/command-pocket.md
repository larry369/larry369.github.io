---
title: Command Pocket
date: 2026-12-18T22:26:00
description: 內建於 VS Code 檔案總管側邊欄的階層式指令口袋，支援巢狀分組、工作目錄繼承與拖曳排序，一鍵複製或執行常用指令。
impact: 支援無限層級巢狀分組與工作目錄（cwd）自動繼承，直接在 VS Code 側邊欄拖曳管理、一鍵執行或停止常用終端機指令，完全不污染專案的 package.json。
tech:
  - VS Code Extension
  - TypeScript
  - Node.js
  - Developer Tools CLI
link: https://marketplace.visualstudio.com/items?itemName=larry369.command-pocket
repo: https://github.com/larry369/command-pocket-vscode
image: /images/uploads/demo.png
featured: true
draft: false
---

開發動機：為什麼要做 Command Pocket？

在日常開發中，我們經常面臨一個兩難：`package.json` 的 `scripts` 雖然可以放指令，但實務上大家往往懶得維護，指令一多不僅難讀、不能寫註解，還容易把個人私房指令污染到團隊的專案設定檔裡。

但本地開發時，我們每天還是需要反覆執行啟動服務、切換目錄、打包測試等指令。每次都要按 `Ctrl + R` 苦翻終端機歷史紀錄，或是頻繁 `cd` 切換資料夾，實在太沒效率了。為了解決這個每天都會遇到的困擾，我開發了 **Command Pocket**——一個直接整合在 VS Code 檔案總管（Explorer）側邊欄的階層式指令口袋。
[![Command Pocket Demo](/images/uploads/demo.png)](https://raw.githubusercontent.com/larry369/assets/main/extensions/command-pocket/readme/demo.gif)

核心功能與特色

- **無限層級巢狀分組（Nested Groups & Sub-groups）**：可依專案結構或功能自由建立多層級群組與子群組，指令再多也能保持井然有序。
- **工作目錄自動繼承（Working Directory Inheritance）**：可在父群組設定預設的執行路徑（`cwd`），底下的子群組與指令會自動繼承該路徑（也可針對單一指令獨立覆寫），特別適合 Monorepo 或前後端分離專案，省去反覆 `cd` 的麻煩。
- **直覺拖曳排序（Drag & Drop）**：支援直接透過滑鼠拖曳調整指令順序、跨群組移動，或重新編排子群組架構。
- **一鍵複製與獨立終端機執行**：
    - 點擊指令即可快速複製到剪貼簿。
    - 點擊右側執行按鈕，可直接在專屬的 VS Code 終端機中啟動或停止指令，並支援切換「常駐執行（Long-running）」與「單次執行（Short-lived）」模式。
- **流暢的右鍵選單操作**：透過右鍵即可快速完成新增、編輯、設定工作目錄、切換執行模式與刪除。

開發心得

這是一個從自己日常開發痛點出發的 Side Project。在實作過程中，特別針對「多資料夾專案切換路徑繁瑣」以及「常駐服務需要隨時啟動/停止」的場景做了體驗優化。透過完成這個 VS Code 擴充套件並正式上架 Marketplace，讓我對 VS Code TreeView API、拖曳互動實作以及終端機生命週期管理有了更深入的掌握。
