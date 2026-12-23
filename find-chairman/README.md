# 理事長去哪了？

3D 找人小遊戲，手機直式優先，直接開 `index.html`（需經 http 伺服器或 GitHub Pages）。
線上：https://micronmonkey.github.io/Game/find-chairman/

本資料夾完全獨立，不讀寫其他遊戲的檔案或存檔。人物與公司皆為虛構。

## 玩法
- 90 秒內抓到他 5 次，每抓到一次加 12 秒。
- 單指滑動換角度，雙指縮放／平移，點人或物件。
- 點同事會指出他的方向；每一關每位同事只指一次。
- 太久沒抓到，他會打噴嚏露餡。
- 五關：報紙 → 紙箱 → 盆栽 → 布偶熊 → 狂奔（點三下）。

## 檔案
- `js/models.js` 人物、偽裝、道具的 3D 造型（程式建模，沒有外部模型檔）
- `js/world.js` 中庭場景
- `js/audio.js` 音樂與音效（WebAudio 即時合成，沒有音檔）
- `js/game.js` 關卡、台詞、鏡頭、操作。要改台詞改 `SAY`、`ROUNDS`，改時間改 `START_TIME`、`BONUS`
- `lib/three.js` Three.js（MIT），不用改
- `fonts/chair.woff` Noto Sans CJK TC Black 的子集（SIL OFL 1.1），只含目前用到的字；新增台詞若出現新字，會改用系統字型顯示

存檔鍵：`findChairman.best`、`findChairman.mute`。網址加 `?test=1` 為自動測試模式（畫面不會自己動）。
