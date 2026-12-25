# 微光成炬第一章

第三人稱勞權 RPG 網頁版。直接開 `index.html`（需經 http 伺服器或 GitHub Pages）即可玩。

## 檔案結構

- `index.html` — 畫面結構與樣式
- `assets/game.js` — 遊戲主程式：劇情、對話、任務、場景、玩法都在這裡，改遊戲主要改這個檔
- `assets/three.js` — Three.js 函式庫，不要改
- `assets/audio-01.js` ～ `audio-11.js` — 音樂、環境音、音效與語音（base64 內嵌，每檔小於 900KB，方便分批上傳 GitHub）
- `assets/manifest.json` — 音檔清單與雜湊值，驗證用
- `assets/play.js` — 說服玩法、隊友能力、道具、精簡介面。**改台詞和難度改最上面的 `TUNE`、`ABILITY`、`ITEMS`、`LEVELS`**
- `assets/play.css` — 上面這些的樣式
- `assets/open.js` — 開場演出與首頁背景。**改字幕、節奏、站位改最上面的 `SHOTS`、`CROWD`**
- `og.jpg` — 分享連結時的預覽圖
- `assets/toy.js` — 把 Blender 做的人物和餐廳接進遊戲（走路、坐下等動作仍由 `game.js` 控制）
- `assets/models/` — Blender 匯出的模型（.glb）和烤好光影的貼圖（.webp）
- `assets/voice-new.js` — 新配音
- `assets/wg.woff` — Noto Sans CJK TC Black 子集（SIL OFL 1.1）；新台詞若有新字，重跑 `blender/font.py`
- `blender/` — 產生模型的 Blender 程式，遊戲執行時用不到

## 說服玩法

主線是探索整個世界；說服是走到同事面前才會觸發的支線玩法，首頁「同場加映」也能單獨玩（不動到主線存檔，成績記在 `wg-persuade`）。

流程：聽出 3 句真心話 → 從三句回應挑一句 → 專屬最後一關：

| 同事 | 最後一關 | 加入後的能力 |
|---|---|---|
| 林小安 | 趁主管沒看時說悄悄話 | 真心話發金光 |
| 陳志豪 | 陪他填委託書 | 每場第一次失誤不算 |
| 小林 | 翻資料夾，留下會員證明 | 真心話更常出現 |
| 阿美姊 | 照單子出餐 | 時間多 10 秒 |
| 阿哲 | 擋通知讓他睡著 | 先刪掉一個錯的回應 |
| 老吳 | 跟著步調散步 | 泡泡停留較久 |

## 配音

- `assets/voice-new.js` 的錄音會取代 `audio-*.js` 裡同檔名的原錄音；原錄音都還在。
- **角色聲音的性別要對**：小安、小芸、阿美姊是女聲；主角、志豪、小林、阿哲、老吳是男聲。加新配音後請量音高確認（女聲約 180Hz 以上、男聲約 150Hz 以下）。
- 小安原本 13 句是男聲，目前用 `voice/convert.py` 轉成女聲暫代，待換成 `voice/lines.md` 的新錄音。

## 重做模型

需要 Python 3.13：`pip install bpy pillow`，再用 `npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions` 裝壓縮工具。

1. 人物：`python blender/characters.py 輸出資料夾 [角色...]`
2. 餐廳：`python blender/cafeteria.py 輸出資料夾 blender/img mesh`，再把 `mesh` 換成 `out`、`shell`、`props` 各跑一次（最後加取樣數，正式版用 40）
3. 說服用的小場景：`python blender/sets.py 輸出資料夾 blender/img office|studio|plaza mesh`，再把 `mesh` 換成 `far`、`near`（取樣 24）
4. 立體標題字：`python blender/title.py 輸出資料夾 NotoSansCJK-Black.ttc`
5. `node blender/compress.mjs assets/models 輸出資料夾/*.glb`，貼圖直接複製

## 已知限制

內嵌的音檔標成 `application/octet-stream`，瀏覽器會拒播；`game.js` 開頭會改標成 `audio/mpeg`，不要拿掉。

匯出的單檔版有 35 句語音以 `assets/voice/story-*.mp3` 路徑引用、未內嵌進檔案，
這包也一樣缺那 35 個語音檔，那幾句在 GitHub 版會是字幕無聲。
要補齊需從遊戲原始專案匯出 `assets/voice/` 資料夾放進來。

## 給其他 AI 修改時

把整個資料夾給它，告訴它主要改 `assets/game.js` 和 `index.html`，
不要動 `assets/audio-*.js` 與 `assets/three.js`。改完保持相同結構即可重新上架。
