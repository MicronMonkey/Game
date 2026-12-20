# 微光成炬第一章

第三人稱勞權 RPG 網頁版。直接開 `index.html`（需經 http 伺服器或 GitHub Pages）即可玩。

## 檔案結構

- `index.html` — 畫面結構與樣式（約 264KB）
- `assets/game.js` — 遊戲主程式：劇情、對話、任務、場景、玩法都在這裡，改遊戲主要改這個檔
- `assets/three.js` — Three.js 函式庫，不要改
- `assets/audio-01.js` ～ `audio-10.js` — 音樂、環境音、音效與部分語音（base64 內嵌，每檔小於 900KB，方便分批上傳 GitHub）
- `assets/manifest.json` — 音檔清單與雜湊值，驗證用

## 已知限制

匯出的單檔版有 45 句語音以 `assets/voice/*.mp3` 路徑引用、未內嵌進檔案，
這包也一樣缺那 45 個語音檔，那幾句在 GitHub 版會是字幕無聲。
要補齊需從遊戲原始專案匯出 `assets/voice/` 資料夾放進來。

## 給其他 AI 修改時

把整個資料夾給它，告訴它主要改 `assets/game.js` 和 `index.html`，
不要動 `assets/audio-*.js` 與 `assets/three.js`。改完保持相同結構即可重新上架。
