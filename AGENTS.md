## 技能文件自動維護規範 (Self-Updating Skills)

本專案在 `.opencode/skills/` 下維護了多個專屬技能（如 `maintain-hugo-site` 與 `spacex-ui-design`）。

**強制執行規則**：
1. 執行任何任務前，先判斷是否符合 `.opencode/skills/` 中既有技能的適用範圍，優先讀取對應的 `SKILL.md` 以減少全庫掃描的 Token 消耗。
2. **自動同步更新**：當你修改了任何網站版型結構、CSS 變數、目錄檔案位置或部署流程，導致既有 `SKILL.md` 的內容過時，**無需等待使用者提醒，請在任務結束前主動將最新狀態同步更新回對應的 `SKILL.md` 中**，並在回覆最後簡短註明『已同步更新 SKILL.md』。
```」