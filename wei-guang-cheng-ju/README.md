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
- `assets/toy.js` — 把 Blender 做的人物和餐廳接進遊戲（走路、坐下等動作仍由 `game.js` 控制）
- `assets/models/` — Blender 匯出的模型（.glb）和烤好光影的貼圖（.webp）
- `assets/wg.woff` — Noto Sans CJK TC Black 子集（SIL OFL 1.1）；新台詞若有新字會改用系統字型
- `blender/` — 產生模型的 Blender 程式，遊戲執行時用不到

## 說服玩法

每位同事頭上標著「說服後能得到什麼」。流程：聽出 3 句真心話（場面話點掉、會發抖的按住聽完）→ 從三句回應挑一句 → 專屬最後一關（小安：趁主管沒看時說悄悄話；志豪：陪他填委託書）。
成功後加入隊伍，能力在之後每一場都有效。目前小安、志豪是新玩法，其他四位暫時沿用原本的對話選擇。
首頁紅色按鈕是試玩入口，不會動到存檔。

## 重做模型

需要 Python 3.13：`pip install bpy pillow`，再用 `npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions` 裝壓縮工具。

1. 人物：`python blender/characters.py 輸出資料夾 [角色...]`
2. 餐廳：`python blender/cafeteria.py 輸出資料夾 blender/img mesh`，再把 `mesh` 換成 `out`、`shell`、`props` 各跑一次（最後加取樣數，正式版用 40）
3. `node blender/compress.mjs assets/models 輸出資料夾/*.glb`，貼圖直接複製

## 已知限制

內嵌的音檔標成 `application/octet-stream`，瀏覽器會拒播；`game.js` 開頭會改標成 `audio/mpeg`，不要拿掉。

匯出的單檔版有 35 句語音以 `assets/voice/story-*.mp3` 路徑引用、未內嵌進檔案，
這包也一樣缺那 35 個語音檔，那幾句在 GitHub 版會是字幕無聲。
要補齊需從遊戲原始專案匯出 `assets/voice/` 資料夾放進來。

## 給其他 AI 修改時

把整個資料夾給它，告訴它主要改 `assets/game.js` 和 `index.html`，
不要動 `assets/audio-*.js` 與 `assets/three.js`。改完保持相同結構即可重新上架。
