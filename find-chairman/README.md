# 理事長去哪了？

3D 找人小遊戲，手機直式優先，直接開 `index.html`（需經 http 伺服器或 GitHub Pages）。
線上：https://micronmonkey.github.io/Game/find-chairman/

本資料夾完全獨立，不讀寫其他遊戲的檔案或存檔。人物與公司皆為虛構。

## 玩法
- 90 秒內抓到他 6 次。單指滑動換角度，雙指縮放／平移，點人或物件。
- 點同事會指出大概方向，每一關限問 3 位。
- 抓到後進入「追問」：限時內把他的藉口一句句點掉，最後連點三下點破「大絕招」金句，加 12 秒；沒點完只加 5 秒。第一題等玩家點下第一句才倒數。
- 認錯人扣 5 秒（同一個人每關只扣一次）。太久沒抓到，他會打噴嚏露餡。
- 六關：報紙 → 紙箱 → 分身大會 → 盆栽 → 布偶熊 → 混在分身裡狂奔（點三下）。
- 真的他有三個特徵：金框墨鏡、紅領帶、尖頭皮鞋。

## 檔案
- `js/models.js` 人物、偽裝、道具的 3D 造型（程式建模，沒有外部模型檔）
- `js/world.js` 中庭場景
- `js/audio.js` 音樂與音效（WebAudio 即時合成，沒有音檔）
- `js/game.js` 關卡、台詞、鏡頭、操作。要改台詞改 `SAY`、`ROUNDS`（追問的題目 `q`、大絕招金句 `gold`）、`DODGE`（閃躲的話），改難度改最上面的 `START_TIME`、`BONUS`、`PENALTY`、`ASKS`
- `lib/three.js` Three.js（MIT），不用改
- `fonts/chair.woff` Noto Sans CJK TC Black 的子集（SIL OFL 1.1），只含目前用到的字；新增台詞若出現新字，會改用系統字型顯示

存檔鍵：`findChairman.best2`、`findChairman.mute`。網址加 `?test=1` 為自動測試模式（畫面不會自己動）。
