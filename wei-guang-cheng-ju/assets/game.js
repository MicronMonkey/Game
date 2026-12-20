
    // Defer the heavy 3D build until after first paint: the opening /
    // loading screen (black-box clock + tips) shows immediately instead
    // of a blank page while the scene constructs.
    window.__bootGame = function () { if (window.__gameBooted || window.__booting) return; window.__booting = true;
(function(three) {
	// \0rolldown/runtime.js
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
				desc = __getOwnPropDesc(from, key);
				__defProp(to, key, {
					get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
					enumerable: !desc || desc.enumerable
				});
			}
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	three = __toESM(three);
	// ../../tmp/game-src/content.ts
	const STAT_LABELS = {
		fairShare: "合理分潤",
		unionAutonomy: "工會自主",
		laborRights: "勞權保障",
		solidarity: "會員團結",
		career: "個人職涯",
		wellbeing: "身心與生活"
	};
	const ZONE_LABELS = {
		home: "員工宿舍",
		office: "沒光科技辦公室",
		cafeteria: "餐廳／休憩區",
		studio: "虛構行動工作室",
		plaza: "公共廣場"
	};
	const NPCS = [
		{
			id: "an",
			name: "林小安",
			role: "同組工程師",
			faction: "一般員工",
			zone: "cafeteria",
			color: 8368857,
			initialTrust: 55,
			concern: "怕表態影響考績，也怕資訊不完整就被推著走。",
			ambient: ["先把事情弄清楚，再決定也不遲。", "我不是不在乎，只是想知道依據是什麼。"]
		},
		{
			id: "hao",
			name: "陳志豪",
			role: "資深工程師",
			faction: "一般員工",
			zone: "cafeteria",
			color: 0xd9a05b,
			initialTrust: 50,
			concern: "覺得獎金公式不透明，但對任何陣營的說法都保留。",
			ambient: ["公式攤開來講，大家才有辦法判斷。", "喊口號之前，先給我看文件。"]
		},
		{
			id: "zhou",
			name: "周主任",
			role: "部門主管（虛構）",
			faction: "沒光科技管理層",
			zone: "office",
			color: 9080728,
			initialTrust: 45,
			concern: "在意產線穩定與專案時程。",
			ambient: ["專案節點還是要顧，辛苦大家了。", "有問題可以循正式管道反映。"]
		},
		{
			id: "zhe",
			name: "阿哲",
			role: "資訊整理夥伴（虛構）",
			faction: "自救會",
			zone: "studio",
			color: 8833418,
			initialTrust: 65,
			concern: "連續熬夜整理文件，擔心資訊錯誤反而傷了信任。",
			ambient: ["每一份文件，我都想標清楚來源。", "累的時候就休息，錯誤比慢更可怕。"]
		},
		{
			id: "yun",
			name: "小芸",
			role: "聯絡夥伴（虛構）",
			faction: "自救會",
			zone: "studio",
			color: 0xd98ab5,
			initialTrust: 62,
			concern: "希望不同立場的人也能好好說話。",
			ambient: ["先聽完，再回應。很多誤會是這樣來的。", "我們要爭的是程序與權利，不是把人推開。"]
		},
		{
			id: "wu",
			name: "老吳",
			role: "大樓管理員（虛構）",
			faction: "一般員工",
			zone: "plaza",
			color: 0xb0a58a,
			initialTrust: 58,
			concern: "看過很多風波，只希望大家平安。",
			ambient: ["天氣變了，記得加件外套。", "年輕人有想法是好事，安全第一。"]
		},
		{
			id: "mei",
			name: "阿美姊",
			role: "餐廳工作人員（虛構）",
			faction: "一般員工",
			zone: "cafeteria",
			color: 0xc97b6a,
			initialTrust: 60,
			concern: "最懂大家加班時的胃。",
			ambient: ["先吃飽，腦袋才轉得動。", "今天的湯不錯，多喝一碗。"]
		},
		{
			id: "chair",
			name: "理事長",
			role: "工會理事長（虛構造型）",
			faction: "工會",
			zone: "plaza",
			color: 0x9fc4e8,
			initialTrust: 50,
			concern: "協議公開與程序，是大家一直追問的焦點。",
			ambient: ["協議會在會員大會前公開，大家先看內容。", "程序有瑕疵的地方，我們會面對。"]
		},
		{
			id: "tychair",
			name: "桃園工會理事長",
			role: "桃園工會理事長（虛構造型）",
			faction: "工會",
			zone: "studio",
			color: 0x3c5a78,
			initialTrust: 55,
			concern: "跨廠區的經驗交流與程序查核。",
			ambient: ["程序先查清楚，話才說得穩。", "會員的疑問，要一題一題回答。"]
		},
		{
			id: "lin",
			name: "小林",
			role: "新進工程師（虛構）",
			faction: "一般員工",
			zone: "office",
			color: 0x9a86d9,
			initialTrust: 52,
			concern: "剛入職，很多制度還不熟。",
			ambient: ["學長姊說的制度，我還在慢慢搞懂。", "關係企業工會申請繳費都做了，證書還沒下來，我有點慌。"]
		}
	];
	const sim = "以下人物與對話皆為虛構，事件背景僅作教學索引。";
	const QUESTS = {
		A: [
			{
				id: "A01",
				title: "平凡早晨",
				summary: "在住家操作手機與鬧鐘、出門，理解移動、互動與時間。",
				steps: [{
					id: "A01-1",
					zone: "home",
					target: "alarm",
					objective: "走到床邊的鬧鐘，按 E／互動鍵關掉鬧鐘",
					title: "鬧鐘響了",
					body: [
						sim,
						"清晨的光從窗簾縫隙漏進來。手機螢幕亮著：今天又是專案節點日。",
						"操作提示：搖桿或輕點地面走路，拖曳只轉鏡頭，輕點人物對話，E 互動，P 開手機。金色是主線正事、灰色是支線自由，跟著金色路徑走。"
					],
					choices: [{
						label: "立刻起床，沖杯咖啡",
						response: "咖啡的香氣把睡意趕走一半。今天，照常出發。",
						effects: { wellbeing: 2 },
						energy: 5,
						timeMin: 20
					}, {
						label: "賴床十分鐘，再起床",
						response: "十分鐘很珍貴。休息不是失敗，只是要留意時間。",
						effects: { wellbeing: 3 },
						energy: 8,
						timeMin: 30
					}]
				}, {
					id: "A01-2",
					zone: "home",
					target: "homeDoor",
					objective: "走到玄關大門，準備出門上班",
					title: "出門前",
					body: ["鑰匙、識別證、手機。門外是還沒完全醒來的街道。"],
					choices: [{
						label: "出門上班",
						response: "你走向辦公室。平凡的一天，正在開始變得不平凡。",
						timeMin: 35
					}]
				}]
			},
			{
				id: "A02",
				title: "上班",
				summary: "進入虛構辦公室、打卡、完成簡化工作。",
				steps: [{
					id: "A02-1",
					zone: "office",
					target: "clockIn",
					objective: "走到辦公室入口的打卡機打卡",
					title: "打卡",
					body: ["虛構辦公室，不對應任何真實廠區布局。", "打卡機嗶了一聲。周主任點點頭：「早，今天節點要顧一下。」"],
					choices: [{
						label: "「早，我先確認今天的清單。」",
						response: "你把今天的工作排好順序，職涯與節奏都穩了一點。",
						effects: { career: 2 },
						relation: {
							npc: "zhou",
							delta: 3
						},
						timeMin: 10
					}, {
						label: "默默點頭，走向座位",
						response: "有些早晨，安靜也是一種回答。",
						timeMin: 5
					}]
				}, {
					id: "A02-2",
					zone: "office",
					target: "desk",
					objective: "回到你的座位，完成上午的簡化工作",
					title: "座位上的工作",
					body: ["螢幕上是待處理的清單。工作被簡化成幾個步驟：確認、修正、回報。"],
					choices: [{
						label: "專心完成，準時回報",
						response: "清單一項項打勾。收入與職涯往前一步，精力也消耗了一些。",
						effects: {
							career: 4,
							wellbeing: -2
						},
						energy: -18,
						money: 1200,
						timeMin: 300
					}, {
						label: "先幫新進的小林看問題，再做自己的",
						response: "小林鬆了口氣：「原來是這樣，謝謝！」互助也是團結的一種形狀。",
						effects: {
							career: 2,
							solidarity: 3
						},
						relation: {
							npc: "lin",
							delta: 8
						},
						energy: -20,
						money: 1200,
						timeMin: 320
					}]
				}]
			},
			{
				id: "A03",
				title: "午餐閒聊",
				summary: "與兩位立場不同的同事對話，記錄信任變化。",
				steps: [{
					id: "A03-1",
					zone: "cafeteria",
					target: "npc-an",
					objective: "到餐廳找林小安聊聊",
					title: "林小安的顧慮",
					speaker: "林小安",
					body: ["小安壓低聲音：「你有看到獎金那件事的討論嗎？我不是不在乎，我是怕……資訊還沒弄清楚，就被貼標籤。」"],
					choices: [
						{
							label: "「先弄清楚再決定，我陪你一起看資料。」",
							response: "小安點點頭：「這樣我比較安心。」信任，是一點一點累積的。",
							effects: {
								solidarity: 3,
								laborRights: 2
							},
							relation: {
								npc: "an",
								delta: 8
							},
							timeMin: 25
						},
						{
							label: "「這種事，表態要快才有用吧。」",
							response: "小安低下頭扒飯。催促，有時會把人推遠。",
							effects: { solidarity: -2 },
							relation: {
								npc: "an",
								delta: -6
							},
							timeMin: 25
						},
						{
							label: "先聽她說完，不急著下結論",
							response: "她說了很多。被聽完，本身就是一種支持。",
							effects: {
								solidarity: 2,
								wellbeing: 1
							},
							relation: {
								npc: "an",
								delta: 5
							},
							timeMin: 30
						}
					]
				}, {
					id: "A03-2",
					zone: "cafeteria",
					target: "npc-hao",
					objective: "再找陳志豪聊聊他的看法",
					title: "陳志豪的保留",
					speaker: "陳志豪",
					body: ["志豪把手機轉過來：「你看，兩邊說法差這麼多。獎金公式到底怎麼算，沒人攤開講。我誰都不全信，我信文件。」"],
					choices: [
						{
							label: "「同意。我們一起找原始公告對照。」",
							response: "「這就對了。」志豪把湯喝完，「查證，比轉傳重要。」",
							effects: {
								laborRights: 3,
								fairShare: 2
							},
							relation: {
								npc: "hao",
								delta: 8
							},
							timeMin: 25
						},
						{
							label: "「反正公司一定是錯的啦。」",
							response: "志豪皺眉：「你這樣跟只看一邊有什麼兩樣？」",
							relation: {
								npc: "hao",
								delta: -5
							},
							timeMin: 20
						},
						{
							label: "「我還在了解，先吃飯吧。」",
							response: "「也好。」他笑笑，「飯還是要吃。」",
							effects: { wellbeing: 2 },
							relation: {
								npc: "hao",
								delta: 2
							},
							timeMin: 25
						}
					]
				}]
			},
			{
				id: "A04",
				title: "消息出現",
				summary: "手機收到劇情通知；閱讀事件資料與法規卡，完成勞權辨識。",
				steps: [{
					id: "A04-1",
					zone: "cafeteria",
					target: "phoneTable",
					objective: "在餐桌旁拿起手機，查看新訊息",
					title: "手機震動了一下",
					body: ["一則劇情通知跳出來：關於獎金／分潤爭議的討論正在擴大。", "先分辨：哪些是事實、哪些是主張、哪些還待證。手機「事件庫」與「勞權手冊」已解鎖，可隨時按 P 查看。"],
					unlockLaw: [
						"L01",
						"L02",
						"L03",
						"L06"
					],
					quiz: [{
						q: "看到一則「聽說協議已經違法」的轉傳訊息，最恰當的第一步是？",
						options: [
							"立刻轉傳給所有同事",
							"查協議全文、章程與授權文件，區分事實／主張／待證",
							"直接認定違法並採取行動"
						],
						answer: 1,
						explain: "沒有文件與程序資料前，只能標為「主張／待證」。查證是勞權行動的地基。"
					}, {
						q: "「意向調查」與「法定決議」的差別是？",
						options: [
							"完全相同",
							"意向調查表達傾向，不等同依法定程序作成的決議",
							"意向調查效力更強"
						],
						answer: 1,
						explain: "意向表達不能取代會議成會、決議門檻等法定程序（見勞權手冊 L01、L02）。"
					}],
					choices: [{
						label: "把事件庫與法規卡存進手機，慢慢看",
						response: "知識先進口袋。下一步怎麼走，由你決定。",
						effects: { laborRights: 4 },
						timeMin: 20
					}]
				}]
			},
			{
				id: "A05",
				title: "選擇",
				summary: "查閱資料、向同事了解、暫不參與或回歸工作；不因立場直接懲罰。",
				steps: [{
					id: "A05-1",
					zone: "plaza",
					target: "plazaBoard",
					objective: "到公共廣場的公告欄前，想一想下一步",
					title: "站在公告欄前",
					body: ["公告欄上貼著各種公開資訊。風把紙角吹得輕輕作響。", "你不需要現在就成為誰。你只需要決定：今天，先往哪個方向走一步。"],
					choices: [
						{
							label: "查閱更多公開資料與法規",
							response: "你把幾份公開文件加入收藏。理解，正在變成力量。",
							effects: {
								laborRights: 4,
								unionAutonomy: 2
							},
							energy: -8,
							timeMin: 60
						},
						{
							label: "找同事多聊聊，聽不同聲音",
							response: "不同的聲音拼在一起，圖像慢慢完整。",
							effects: { solidarity: 4 },
							energy: -6,
							timeMin: 60
						},
						{
							label: "暫不參與，先把生活與工作顧好",
							response: "觀望不等同失敗。把自己顧好，也是長路的一部分。",
							effects: {
								wellbeing: 4,
								career: 2
							},
							energy: 6,
							timeMin: 60
						},
						{
							label: "回辦公室把工作收尾",
							response: "你把今天的清單收尾。平凡的堅持，也有它的重量。",
							effects: {
								career: 3,
								wellbeing: -1
							},
							energy: -10,
							money: 600,
							timeMin: 90
						}
					]
				}]
			},
			{
				id: "A06",
				title: "回到生活",
				summary: "返回住家，查看日結與個人狀態；儲存並解鎖自由探索。",
				steps: [{
					id: "A06-1",
					zone: "home",
					target: "bed",
					objective: "回到住家，在床邊結束今天",
					title: "一天的結尾",
					body: ["夜色落下來。手機裡多了幾張法規卡、幾段對話，和一個還沒完全成形的問題。", "日結會顯示你的六維狀態與已解鎖知識。之後可自由探索各場景，或重新開始另一條路線。"],
					unlockLaw: [
						"L04",
						"L05",
						"L07",
						"L08",
						"L09",
						"L10"
					],
					choices: [{
						label: "存檔，休息。明天再想",
						response: "有些聲音很小。但當人們開始傾聽彼此，一道微光，也能照亮未來。",
						effects: { wellbeing: 5 },
						energy: 30,
						timeMin: 90
					}]
				}]
			}
		],
		C: [
			{
				id: "C01",
				title: "深夜的通知",
				summary: "在員工宿舍打開手機，查看協議爭議通知，分辨事實、意見、未知。",
				steps: [{
					id: "C01-1",
					zone: "home",
					target: "deskHome",
					objective: "深夜了。走到書桌前打開手機",
					title: "深夜的通知",
					body: [
						sim,
						"凌晨一點，手機亮起：一份協議的程序與公開方式引發爭議，訊息一則接一則。",
						"你的工作不是喊得最大聲，而是把事實、意見、未知事項分開。"
					],
					unlockLaw: [
						"L03",
						"L04",
						"L10"
					],
					quiz: [{
						q: "判斷一份書面協議是否需要依團體協約法第 9 條辦理追認前，必須先確認什麼？",
						options: [
							"協議的標題好不好聽",
							"文件性質是否為團體協約、章程程序與授權文件",
							"網路聲量大小"
						],
						answer: 1,
						explain: "一般性協議與團體協約的適用前提不同；未見全文與章程前，不能直接斷言第 9 條適用或不適用（L03、L10）。"
					}, {
						q: "「協議已送主管機關備查」代表什麼？",
						options: [
							"備查自動取代有效的簽署程序",
							"備查與公開揭示是不同義務，不能自動取代第 9 條程序",
							"代表協議必然無效"
						],
						answer: 1,
						explain: "團體協約法第 10、11 條的備查／公開，與第 9 條的締約程序是不同義務（L04）。"
					}],
					choices: [{
						label: "把未知事項逐條列出來，明天查",
						response: "清單寫好，心也定了一點。未知，就誠實標未知。",
						effects: {
							laborRights: 4,
							unionAutonomy: 2
						},
						energy: -10,
						timeMin: 60
					}, {
						label: "先睡，明早再處理",
						response: "你把手機放下。休息，是為了明天判斷得更準。",
						effects: { wellbeing: 4 },
						energy: 20,
						timeMin: 360
					}]
				}]
			},
			{
				id: "C02",
				title: "文件整理",
				summary: "在工作室將模擬公開資料分類、補來源、標不確定性，做協約授權判定練習。",
				steps: [{
					id: "C02-1",
					zone: "studio",
					target: "studioPc",
					objective: "到虛構行動工作室的電腦前整理文件",
					title: "文件分類",
					body: ["桌上是模擬公開資料：公告、章程節錄、授權文件包。每一份都要標來源與查核狀態。"],
					quiz: [
						{
							q: "假設情境：一份團體協約，章程無締約程序規定，締約前未經大會 2/3 同意，也未取得 3/4 會員書面同意。依第 9 條，結論是？",
							options: [
								"符合程序",
								"需補正／追認，補正前不生效",
								"資料不足，無法判斷"
							],
							answer: 1,
							explain: "假設條件齊全時可判定：未依法辦理者，在補正追認前不生效（L03）。真實個案仍須查全文與章程。"
						},
						{
							q: "假設情境：只看到協議標題，沒看到全文、章程與授權文件。結論應該是？",
							options: [
								"必然合法",
								"必然不合法",
								"資料不足"
							],
							answer: 2,
							explain: "關鍵資料缺失時，誠實回答「資料不足」，不把推測寫成結論。"
						},
						{
							q: "選票上有票號，就一定違反無記名投票嗎？",
							options: [
								"一定違反",
								"不一定；關鍵在選票內容能否與投票人身分相連",
								"票號越多越民主"
							],
							answer: 1,
							explain: "「票號存在」與「可追溯投票人及選擇」是不同事實（L07）。"
						}
					],
					choices: [{
						label: "完成分類，附上來源與不確定性標記",
						response: "文件變得可查、可核、可討論。這就是資訊工作的價值。",
						effects: {
							laborRights: 4,
							unionAutonomy: 3
						},
						energy: -14,
						timeMin: 150
					}]
				}]
			},
			{
				id: "C03",
				title: "夥伴",
				summary: "在虛構工作室與 NPC 交談，了解時間及工作壓力。",
				steps: [{
					id: "C03-1",
					zone: "studio",
					target: "npc-zhe",
					objective: "找阿哲聊聊",
					title: "阿哲的疲憊",
					speaker: "阿哲",
					body: ["阿哲揉著眼睛：「我昨晚又整理到三點。我最怕的不是累，是整理錯一份，信任就少一分。」"],
					choices: [{
						label: "「今晚換我接手，你先休息。」",
						response: "阿哲愣了一下，笑了：「好。那我真的去睡了。」互相接住，才能走遠。",
						effects: {
							solidarity: 4,
							wellbeing: -2
						},
						relation: {
							npc: "zhe",
							delta: 9
						},
						energy: -10,
						timeMin: 40
					}, {
						label: "「我們把查核流程寫下來，減少重工。」",
						response: "流程上牆後，每個人都知道下一步。效率也是照顧。",
						effects: {
							unionAutonomy: 3,
							solidarity: 2
						},
						relation: {
							npc: "zhe",
							delta: 6
						},
						timeMin: 50
					}]
				}, {
					id: "C03-2",
					zone: "studio",
					target: "npc-yun",
					objective: "再找小芸聊聊",
					title: "小芸的提醒",
					speaker: "小芸",
					body: ["小芸說：「今天又有同事來問，語氣很衝。我先聽完，他最後說，其實他只是怕被丟下。」"],
					choices: [{
						label: "「先聽完，再回應。這句話貼在牆上吧。」",
						response: "小芸把這句話寫上白板。工作室的空氣，柔軟了一點。",
						effects: { solidarity: 4 },
						relation: {
							npc: "yun",
							delta: 8
						},
						timeMin: 35
					}, {
						label: "「立場不同的人，不用花時間。」",
						response: "小芸搖搖頭：「把人推開很容易，拉回來很難。」",
						effects: { solidarity: -3 },
						relation: {
							npc: "yun",
							delta: -6
						},
						timeMin: 20
					}]
				}]
			},
			{
				id: "C04",
				title: "行動抉擇",
				summary: "選擇承擔資訊整理、一般協作或先休息。",
				steps: [{
					id: "C04-1",
					zone: "studio",
					target: "whiteboard",
					objective: "站在工作室白板前，決定今天的承擔",
					title: "白板上的分工",
					body: ["白板上列著待辦：資訊整理、聯絡協作、文件查核。你的精力不是無限的，選擇本身就是一種誠實。"],
					choices: [
						{
							label: "承擔資訊整理（較耗精力）",
							response: "你接下最吃重的一塊，也把休息時間先寫進行事曆。",
							effects: {
								laborRights: 3,
								unionAutonomy: 3,
								wellbeing: -3
							},
							energy: -22,
							timeMin: 240
						},
						{
							label: "做一般協作，支援夥伴",
							response: "你把零碎但重要的事一件件接好。團隊因此順暢。",
							effects: {
								solidarity: 4,
								wellbeing: -1
							},
							energy: -14,
							timeMin: 180
						},
						{
							label: "先休息，恢復後再投入",
							response: "你把狀態說清楚，夥伴點頭。休息不等同退出。",
							effects: { wellbeing: 6 },
							energy: 25,
							timeMin: 180
						}
					]
				}]
			},
			{
				id: "C05",
				title: "階段發表",
				summary: "查看模擬資訊頁、完成資訊查核與連署／會議門檻計算練習。",
				steps: [{
					id: "C05-1",
					zone: "studio",
					target: "studioPc2",
					objective: "回到電腦前，完成查核與門檻計算練習",
					title: "查核與計算",
					body: ["資訊頁只放已標來源的內容，不公開真實個資、不做現實動員。", "接著打開手機的「1/10 行動清單」，一步一步來。"],
					unlockLaw: [
						"L01",
						"L02",
						"L05",
						"L07",
						"L08"
					],
					quiz: [
						{
							q: "假設會員 11,150 人，1/5 會員請求召開臨時會的門檻是？",
							options: [
								"2,230 人",
								"5,576 人",
								"1,115 人"
							],
							answer: 0,
							explain: "ceil(11150/5)=2,230。請求門檻不等於成會門檻（L01）。"
						},
						{
							q: "假設會員 11,150 人，會議成會需要有效出席？",
							options: [
								"5,575 人即可",
								"5,576 人（超過半數）",
								"2,230 人即可"
							],
							answer: 1,
							explain: "floor(11150/2)+1=5,576；恰好一半不成會（L02）。"
						},
						{
							q: "假設有效出席 5,576 人，適用 2/3 規則的議案至少需要同意？",
							options: [
								"2,789 人",
								"3,718 人",
								"5,576 人全數"
							],
							answer: 1,
							explain: "ceil(5576×2/3)=3,718。個別解任案仍須另核章程與解任規則（L02）。"
						},
						{
							q: "意向投票結果，可以直接當作法定罷工投票結果嗎？",
							options: [
								"可以",
								"不可以；罷工需會員直接無記名投票且全體過半數同意，另有先決條件",
								"看聲量決定"
							],
							answer: 1,
							explain: "勞資爭議處理法第 54 條與意向表達是不同制度（L08）。"
						}
					],
					choices: [{
						label: "完成查核，發布模擬資訊頁",
						response: "每一句話都有來源，每一個未知都標明未知。這是你們的標準。",
						effects: {
							unionAutonomy: 4,
							laborRights: 3,
							solidarity: 2
						},
						energy: -12,
						timeMin: 120
					}]
				}]
			},
			{
				id: "C06",
				title: "回到生活",
				summary: "檢視任務、關係與精力；可繼續探索、儲存進度。",
				steps: [{
					id: "C06-1",
					zone: "home",
					target: "bed",
					objective: "回到住家，在床邊結束今天",
					title: "微光的一天",
					body: ["文件歸檔，訊息安靜下來。你檢視今天的任務、關係與精力。", "日結後解鎖自由探索；勞權手冊 L01–L10 與事件庫 H01–H22 都在手機裡。"],
					unlockLaw: ["L06", "L09"],
					choices: [{
						label: "存檔，休息",
						response: "有些聲音很小。但當人們開始傾聽彼此，一道微光，也能照亮未來。",
						effects: { wellbeing: 5 },
						energy: 30,
						timeMin: 60
					}]
				}]
			}
		]
	};
	const LAW_CARDS = [
		{
			id: "L01",
			title: "會議召集與臨時會請求",
			source: "工會法第 23 條",
			plain: "定期會原則上每年至少一次；臨時會可以由理事會、1/5 會員、1/3 會員代表或監事請求召集。",
			rule: "定期會提前 15 日送達通知；臨時會通常提前 3 日，緊急情況可縮短至 1 日，由理事長召集。",
			exceptions: "請求門檻不等於法定成會，也不會自動取代理事長。",
			url: "https://laws.mol.gov.tw/FLAW/FLAWDOC01.aspx?flno=23&id=FL014918",
			checked: "2026-12-19"
		},
		{
			id: "L02",
			title: "成會與決議門檻",
			source: "工會法第 26、27 條",
			plain: "會議要有會員或代表超過半數出席才成會；一般議案要出席者超過半數同意。",
			rule: "第 26 條第 1 項第 1–5 款事項需出席者至少 2/3 同意，包括選任、解任及停權「規定」之議決。",
			exceptions: "個別理監事解任須另外核對章程、已訂解任規則、選任機關、議程及程序，不能一律直接套用第 27 條。委託出席須核對章程與委託辦法。",
			url: "https://laws.mol.gov.tw/FLAW/FLAWDOC01.aspx?flno=26&id=FL014918",
			checked: "2026-12-19"
		},
		{
			id: "L03",
			title: "團體協約的締約程序",
			source: "團體協約法第 2、8、9 條",
			plain: "先判別書面協議是不是團體協約，再看協商代表產生與締約權限。",
			rule: "依章程規定辦理者屬第 9 條例外；若無適用章程程序，締約前須有效出席且 2/3 出席者同意，或通知全體後至少 3/4 會員書面同意。未依法辦理者在補正追認前不生效。",
			exceptions: "具體協議是否須追認，須查完整文件、性質、章程與授權；一般性協議不自動適用第 9 條。",
			url: "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=N0020006",
			checked: "2026-12-19"
		},
		{
			id: "L04",
			title: "備查與公開揭示",
			source: "團體協約法第 10、11 條",
			plain: "簽約後送主管機關備查，和公開揭示／備置供關係人查閱，是兩件不同的事。",
			rule: "兩項義務分別履行，缺一不可。",
			exceptions: "備查不能自動取代第 9 條的有效簽署程序。",
			url: "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=N0020006",
			checked: "2026-12-19"
		},
		{
			id: "L05",
			title: "決議爭議與救濟期限",
			source: "工會法第 26、27、33、34 條",
			plain: "章程、召集程序、決議方法、決議內容的爭議，各有不同處理方式。",
			rule: "程序或方法違規時，第 33 條有決議後 30 日的撤銷之訴期限，且出席者須當場異議；決議內容違法或違章程涉及第 34 條無效。",
			exceptions: "先區分爭議類型，再談救濟途徑與期限；個案適用須核對。",
			url: "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=N0020001",
			checked: "2026-12-19"
		},
		{
			id: "L06",
			title: "禁止不利待遇與裁決申請",
			source: "工會法第 35 條、勞資爭議處理法第 39 條",
			plain: "雇主不得因法定工會活動等事由對勞工施以不利待遇。",
			rule: "就工會法第 35 條第 2 項爭議的裁決申請，勞資爭議處理法第 39 條設 90 日期限，自知悉事由或事實發生之次日起算。",
			exceptions: "不同救濟途徑與個案適用須分別核對；申請裁決不等於已認定違法。",
			url: "https://laws.mol.gov.tw/FLAW/FLAWDOC01.aspx?flno=39&id=FL014924",
			checked: "2026-12-19"
		},
		{
			id: "L07",
			title: "無記名投票",
			source: "工會法施行細則（章程選、解任規定）",
			plain: "選任及解任應採無記名投票，重點是選票不能連回投票的人。",
			rule: "檢查選票內容與個人身分能否相連；提名資格、公告與通知另行核對章程。",
			exceptions: "不能只憑票號存在就認定違法；「票號」與「可追溯投票人及選擇」是不同事實。",
			url: "https://laws.mol.gov.tw/Eng/ChiContent.aspx?msgid=459",
			checked: "2026-12-19"
		},
		{
			id: "L08",
			title: "罷工投票",
			source: "勞資爭議處理法第 54 條",
			plain: "宣告罷工要經過會員直接、無記名投票，而且全體會員過半數同意。",
			rule: "另有其他法定先決條件及適用限制，須逐項核對。",
			exceptions: "不可等同於意向票或普通會議投票；本卡只解釋法律條件，不擬定現實行動方案。",
			url: "https://laws.mol.gov.tw/FLAW/FLAWDOC01.aspx?flno=54&id=FL014924",
			checked: "2026-12-19"
		},
		{
			id: "L09",
			title: "企業工會成立與控制從屬",
			source: "工會法第 6、11 條；公司法第 369-1 至 369-3 條",
			plain: "辨別企業工會類型、30 人以上發起連署、籌備與申請的區別。",
			rule: "控制從屬可涉及股份持有、實質控制及法定推定條件，須依登記與事實逐項判斷。",
			exceptions: "董事重疊不是唯一條件，不自動判定個案；動機推測與登記的事實要分開。",
			url: "https://laws.mol.gov.tw/FLAW/FLAWDOC01.aspx?flno=6&id=FL014918",
			checked: "2026-12-19"
		},
		{
			id: "L10",
			title: "誠信協商與協議性質",
			source: "團體協約法第 6 條及第 2、3、8、9 條",
			plain: "協商應本於誠信、無正當理由不得拒絕；先分清一般契約與團體協約。",
			rule: "辨別協商程序與條款效力；和平義務與冷卻期的具體效力須核文本及相關法律。",
			exceptions: "未見協議全文前，不預判特定條款效力。",
			url: "https://laws.mol.gov.tw/FLAW/FLAWDOC01.aspx?flno=6&id=FL014923",
			checked: "2026-12-19"
		}
	];
	const HISTORY_EVENTS = [
		{
			id: "H01",
			date: "2023–2025",
			title: "景氣與獎酬變化",
			status: "待原件",
			sources: "S03",
			chapter: "第一章",
			note: "閱讀財報時間線時，區分固定薪、獎金、股票；財務比較須查原始文件與口徑。"
		},
		{
			id: "H02",
			date: "2026-08",
			title: "桃園會員意向調查",
			status: "待原件",
			sources: "S02",
			chapter: "分潤之爭",
			note: "判斷意向調查與法定決議之差異。"
		},
		{
			id: "H03",
			date: "2026-09-01",
			title: "桃園工會提出訴求",
			status: "待原件",
			sources: "S02",
			chapter: "分潤之爭",
			note: "比對公開訴求與公司回應，兩方說法並列。"
		},
		{
			id: "H04",
			date: "2026-09-11",
			title: "公司感謝金方案",
			status: "待原件",
			sources: "S02",
			chapter: "第一章",
			note: "區分一次給付與長期公式。"
		},
		{
			id: "H05",
			date: "2026-09-21–10-07",
			title: "調解與桃園罷工投票",
			status: "待原件",
			sources: "S02",
			chapter: "分潤之爭",
			note: "模擬直接無記名表決及法定門檻；數據須查公告與基準會員數。"
		},
		{
			id: "H06",
			date: "2026-10-21",
			title: "台中簽署協議引發程序及公開爭議；桃園協商未果",
			status: "主張／待原件",
			sources: "S01、S02",
			chapter: "第一章 C 線",
			note: "比對公開紀錄與授權文件，未知資訊留空；不預判協議合法或不合法。"
		},
		{
			id: "H07",
			date: "2026-10-22",
			title: "桃園警告性罷工",
			status: "待原件",
			sources: "S02",
			chapter: "第一聲吶喊（節點）",
			note: "公共活動紀錄與爭議權知識卡。"
		},
		{
			id: "H08",
			date: "2026-10-27",
			title: "跨廠工會申請",
			status: "待原件",
			sources: "S02、S03",
			chapter: "微光初現",
			note: "匿名化模擬成立流程與控制關係判斷（L09）。"
		},
		{
			id: "H09",
			date: "2026-11-05–06",
			title: "投資與資料外流爭議",
			status: "主張／待原件",
			sources: "S01、S04",
			chapter: "輿論（節點）",
			note: "資訊來源分類、公開與保密界線；不模擬可辨識真人刑案。"
		},
		{
			id: "H10",
			date: "2026-11-17",
			title: "陳情及重新調解",
			status: "待原件",
			sources: "S02",
			chapter: "和平的代價（節點）",
			note: "模擬協商議題表及誠信協商（L10）。"
		},
		{
			id: "H11",
			date: "2026-11 下旬",
			title: "桃園對草案表態",
			status: "待原件",
			sources: "S02",
			chapter: "和平的代價（節點）",
			note: "分析和平義務及冷卻期不同寫法，不預判效力。"
		},
		{
			id: "H12",
			date: "2026-11-26",
			title: "關廠傳聞及公開回應",
			status: "多方主張",
			sources: "S01、S04",
			chapter: "輿論（節點）",
			note: "區分風險預測、公司聲明、實際營運證據。"
		},
		{
			id: "H13",
			date: "2026-12-02–04",
			title: "工會提出修正版、再度調解",
			status: "待原件",
			sources: "S02",
			chapter: "再次談判（節點）",
			note: "比較模擬舊／新條款取捨。"
		},
		{
			id: "H14",
			date: "2026-12-07–14",
			title: "公開抗議及關工審查爭議",
			status: "待原件",
			sources: "S01、S02",
			chapter: "紀錄場景",
			note: "絕食僅作歷史背景與身心照護敘事，不設挑戰、排行或收益。"
		},
		{
			id: "H15",
			date: "2026-12-07–13",
			title: "台中員工意向投票",
			status: "待原件",
			sources: "S01、S02",
			chapter: "沉默的多數",
			note: "網站報告 4,907 人、4,822 不同意（98.2%）；票種、資格與分母須核原始開票公告，不當作法定決議。"
		},
		{
			id: "H16",
			date: "2026-12-09–11",
			title: "公司組織變更與主管機關回應、員工分歧",
			status: "多方主張",
			sources: "S01、S02",
			chapter: "跨廠微光（節點）",
			note: "比較登記事實與動機推測，兩者分開。"
		},
		{
			id: "H17",
			date: "2026-12-14",
			title: "公開記者會與後續訴求",
			status: "待原件",
			sources: "S02、S04",
			chapter: "沉默的多數",
			note: "區分公開說法與法律認定。"
		},
		{
			id: "H18",
			date: "2026-12-15–16",
			title: "台中代表選舉程序爭議",
			status: "待原件",
			sources: "S02（待選務原件）",
			chapter: "關鍵一票",
			note: "匿名票與程序文件模擬，不裁定真實選舉無效。"
		},
		{
			id: "H19",
			date: "2026-12-16",
			title: "工會公布舊裁決及其他工會聲援",
			status: "待原件",
			sources: "S01、S04",
			chapter: "跨廠微光（節點）",
			note: "區分裁決書記載的當事人主張、機關認定及現在的證據。"
		},
		{
			id: "H20",
			date: "2026-12-17",
			title: "會前會、另一員工群體與公司調解、工會申請裁決之說明",
			status: "主張／待原件",
			sources: "S01、S04",
			chapter: "再次談判（節點）",
			note: "申請裁決不等於已認定違法。"
		},
		{
			id: "H21",
			date: "2026-12-18",
			title: "第四次調解未達協議",
			status: "新聞交叉",
			sources: "S05–S07",
			chapter: "再次談判（節點）",
			note: "新聞交叉確認調解未達協議；公司表示願意對話。其他角色說法依來源載明。"
		},
		{
			id: "H22",
			date: "2027-01（預定）",
			title: "會員大會及後續程序",
			status: "尚未發生",
			sources: "S02、使用者敘述",
			chapter: "會員的聲音",
			note: "日期地點待正式公告；未來結果未知，只能以模擬呈現。"
		}
	];
	const SOURCES = [
		{
			id: "S01",
			name: "指定網站 QA（勞方觀點彙整）",
			url: "https://save-micron-worker.github.io/micron_is_fighting/index.html"
		},
		{
			id: "S02",
			name: "指定網站事件大事記",
			url: "https://save-micron-worker.github.io/micron_is_fighting/timeline.html"
		},
		{
			id: "S03",
			name: "指定網站爭議起因與訴求",
			url: "https://save-micron-worker.github.io/micron_is_fighting/petitions.html"
		},
		{
			id: "S04",
			name: "指定網站財經輿論",
			url: "https://save-micron-worker.github.io/micron_is_fighting/media.html"
		},
		{
			id: "S05",
			name: "中央社 2026/12/18 調解報導",
			url: "https://www.cna.com.tw/news/afe/202612180167.aspx"
		},
		{
			id: "S06",
			name: "自由財經 2026/12/18 調解報導",
			url: "https://ec.ltn.com.tw/article/breakingnews/5676991"
		},
		{
			id: "S07",
			name: "經濟日報 2026/12/18 調解報導",
			url: "https://money.udn.com/money/story/5612/9948980"
		}
	];
	const OPENING_LINES = [
		"✨ 有些聲音很小。",
		"但聚在一起，就是光。"
	];
	// ../../tmp/game-src/rules.ts
	const validCount = (n) => Number.isFinite(n) && Number.isInteger(n) && n > 0;
	/** 會員請求召開臨時會：1/5 以上 */
	const memberPetitionThreshold = (members) => validCount(members) ? Math.ceil(members / 5) : null;
	/** 會員代表請求召開臨時會：1/3 以上 */
	const representativePetitionThreshold = (representatives) => validCount(representatives) ? Math.ceil(representatives / 3) : null;
	/** 成會：會員或代表超過半數出席 */
	const quorumThreshold = (total) => validCount(total) ? Math.floor(total / 2) + 1 : null;
	/** 普通決議：出席者超過半數同意 */
	const ordinaryResolutionThreshold = (present) => validCount(present) ? Math.floor(present / 2) + 1 : null;
	/** 特別決議（工會法第 26 條第 1 項第 1–5 款等）：出席者至少 2/3 同意 */
	const specialResolutionThreshold = (present) => validCount(present) ? Math.ceil(present * 2 / 3) : null;
	/** 團體協約法第 9 條書面同意路徑：全體會員至少 3/4 書面同意 */
	const writtenConsentThreshold = (members) => validCount(members) ? Math.ceil(members * 3 / 4) : null;
	/** 罷工投票：全體會員過半數同意（另有其他法定先決條件） */
	const strikeVoteThreshold = (members) => quorumThreshold(members);
	function evaluateMeeting(input) {
		const { total, presentInPerson, validProxy } = input;
		const invalidProxy = input.invalidProxy ?? 0;
		if (!validCount(total)) return null;
		for (const v of [
			presentInPerson,
			validProxy,
			invalidProxy
		]) if (!Number.isInteger(v) || v < 0) return null;
		const effectivePresent = presentInPerson + validProxy;
		if (effectivePresent > total) return null;
		const quorumNeeded = quorumThreshold(total);
		const quorumMet = effectivePresent >= quorumNeeded;
		return {
			effectivePresent,
			quorumNeeded,
			quorumMet,
			ordinaryNeeded: quorumMet ? ordinaryResolutionThreshold(effectivePresent) : null,
			specialNeeded: quorumMet ? specialResolutionThreshold(effectivePresent) : null,
			excludedInvalidProxy: invalidProxy
		};
	}
	/**
	* 協約文件判斷（假設情境教學）。任一關鍵資料未知 → 資料不足，
	* 不對真實協議下合法/不合法結論。
	*/
	function assessAgreement(input) {
		if (input.isCollectiveAgreement === null) return "資料不足";
		if (!input.isCollectiveAgreement) return "資料不足";
		if (input.charterProcedure === null) return "資料不足";
		if (input.charterProcedure) {
			if (input.followedCharter === null) return "資料不足";
			return input.followedCharter ? "符合假設程序" : "需補正／追認";
		}
		if (input.assemblyApproved === null && input.writtenConsent === null) return "資料不足";
		if (input.assemblyApproved || input.writtenConsent) return "符合假設程序";
		return "需補正／追認";
	}
	/** 匿名投票辨識：票號存在 ≠ 可追溯投票人；關鍵在選票與身分能否相連。 */
	function assessBallotAnonymity(input) {
		if (input.serialLinkedToVoterIdentity === null || input.choiceRecordedWithIdentity === null) return "資料不足";
		if (input.serialLinkedToVoterIdentity || input.choiceRecordedWithIdentity) return "可追溯風險";
		return "未見可連結性";
	}
	const clampStat = (v) => Math.max(0, Math.min(100, Math.round(v)));
	// ../../tmp/game-src/main.ts
	const $ = (sel) => document.querySelector(sel);
	const SAVE_VERSION = 1;
	const safeStore = (() => {
		const mem = {};
		let ok = false;
		try {
			localStorage.setItem("__spark_probe__", "1");
			localStorage.removeItem("__spark_probe__");
			ok = true;
		} catch {
			ok = false;
		}
		return {
			getItem(k) {
				try {
					return ok ? localStorage.getItem(k) : k in mem ? mem[k] : null;
				} catch {
					return k in mem ? mem[k] : null;
				}
			},
			setItem(k, v) {
				mem[k] = String(v);
				try {
					if (ok) localStorage.setItem(k, v);
				} catch {}
			},
			removeItem(k) {
				delete mem[k];
				try {
					if (ok) localStorage.removeItem(k);
				} catch {}
			}
		};
	})();
	const settings = Object.assign({
		sound: true,
		volume: .9,
		musicVolume: .75,
		ambVolume: .22,
		sfxVolume: .8,
		voiceVolume: .95,
		subtitleSpeed: 1,
		reduceMotion: false,
		sensitivity: 1,
		fontScale: 1,
		statsOptIn: false,
		innerVoice: true
	}, JSON.parse(safeStore.getItem("spark-settings") || "{}"));
	const saveSettings = () => safeStore.setItem("spark-settings", JSON.stringify(settings));
	// Audio fix migration: earlier builds could persist sound:false / volume:0
	// (the old title button toggled sound OFF when tapped to enable it), which
	// made the game permanently silent. Reset to audible defaults once; a mute
	// chosen after this version is respected.
	if (settings.audioFixV !== 3) {
		settings.audioFixV = 3;
		settings.sound = true;
		if (!(settings.volume >= .5)) settings.volume = .9;
		// Mix v12 migration: background ambience was still too noisy, so an
		// old saved high ambience level must not override the new quiet
		// default. Cap it once; raising the slider afterwards is respected.
		if (!(settings.ambVolume <= .22)) settings.ambVolume = .22;
		saveSettings();
	}

	// ===== Story beats: one explicit timeline. News, ledger, debate,
	// relay and the checklist all unlock BY BEAT, so nothing
	// spoils early and nothing appears after its moment has passed.
	// questIdx 0-3 = prologue chapters, 4-9 = route chapters.
	const BEATS = [
		{ id: "B01", date: "2023 → 2025/9", title: "序章・共體時艱", cause: "忍了三年，9 月四大訴求說明會擠滿人；100 萬感謝金公布，大家問：一次性，還是分潤制度？",
		  unlocks: ["新聞：9 月訴求與感謝金", "聽同事心聲、看顧慮泡泡"], climax: "重點：我們忍的，到底換來什麼？", breath: "餐廳喝湯、便利商店就在餐廳對面" },
		{ id: "B02", date: "10/19–10/22", title: "第一章・黑箱", cause: "三天閉門協商後，10/21 中午新聞先說簽好了——9 名理監事私下簽約，台中上萬員工與桃園廠都不知道；10/22 說明會數字漂亮，條文還是看不到。",
		  unlocks: ["新聞：協議未公開、近日說明", "黑箱協議鐘", "檢舉洗版留言"], climax: "重點：餐廳沒人歡呼——到底簽了什麼？", breath: "窗邊座位休息、早餐店蛋餅" },
		{ id: "B03", date: "10/27 → 11 月", title: "第二章・集結", cause: "被繞過的人自己動手：跨廠連署、繳費排隊、籌組自救會；風向也開始了，陌生帳號半夜私訊。",
		  unlocks: ["辯論對峙", "新聞留言檢舉洗版", "新聞：連署與和平義務曝光"], climax: "重點：辯論回擊洗版長文", breath: "手搖店珍奶、后里彩蛋散步" },
		{ id: "B04", date: "11 月 → 12 月初", title: "第二章・打壓，你不是一個人", cause: "刪文、厚信封、約談交保——憤怒也有代價。低谷裡，群組背景音是加油、團結、辛苦了。",
		  unlocks: ["新聞：留言區一面倒", "梗圖：已讀不回"], climax: "重點：你不是一個人", breath: "回家休息、摩天輪觀景點" },
		{ id: "R1", date: "12 月・清晨／凌晨", title: "第三章・風向（上）", cause: "留言洗版先炸，群組跟著炸。先學會分辨：誰是真同事，誰是新帳號同文洗版。",
		  unlocks: ["新聞標籤判讀", "檢舉證據卡累積"], climax: "重點：在新聞留言裡檢舉洗版、累積證據卡", breath: "便利商店咖啡、公告欄" },
		{ id: "R2", date: "12 月・上班日", title: "第三章・風向（下）", cause: "查核、截圖、存證。問條文不是搞分裂，是會員的權利。",
		  unlocks: ["辯論證據卡全開", "行動清單第 1–2 步"], climax: "重點：六回合辯論對峙", breath: "午餐閒聊、請同事喝飲料" },
		{ id: "R3", date: "12/7–12/13", title: "第四章・動員（上）", cause: "意向投票催票中；12/7–12/8 兩家公司董事改組至零重疊、併購謠傳四起（未證實）。說服同事出席或委託：先讀懂他真正怕什麼，再選對說法，連續成功有連擊。",
		  unlocks: ["🌙 夜班委託書接龍", "說服連擊與里程碑", "新聞：董事名單突變"], climax: "重點：連擊說服、委託書蓋章儀式", breath: "陪同事把手邊的事做完（降防備）" },
		{ id: "R4", date: "12/13 後・開票夜", title: "第四章・動員（下）", cause: "意向投票不到會員一半，投者 98.2% 不同意。心灰意冷之後，把沒出來的人一個一個找回來；查帳簿還要開鏡頭的荒謬也來了。",
		  unlocks: ["📒 工會帳簿場景", "新聞：投票低谷、帳簿門檻"], climax: "重點：不同意的人這麼多，站出來的人為什麼這麼少？", breath: "夜班小公園、糖廠煙囪觀景點" },
		{ id: "R5", date: "12/17–12/18", title: "第四章・突襲與剪開漁網", cause: "調解前新增限制、另一組先達成調解，風向再亂；桃園工會呼籲剪開漁網，讓大家自己選。還沒追認，就是還沒定案。",
		  unlocks: ["新聞：12/17 突襲", "梗圖：剪開漁網"], climax: "重點：動搖的人穩住了", breath: "馬場紅磚牆、窗邊座位" },
		{ id: "R6", date: "1/9 → 1/10 前夕", title: "結尾・1/10 前夕", cause: "委託書一疊，手機燈一支一支亮起。地點以正式公告為準——故事停在出發前，明天大家一起去。",
		  unlocks: ["結局與稱號結算", "舉燈加演（碎片 8 片或梗圖 6 張）"], climax: "重點：微光成炬", breath: "自由探索后里、收集彩蛋與梗圖" }
	];
	function currentBeatIdx() {
		if (state.completed) return BEATS.length - 1;
		return Math.max(0, Math.min(BEATS.length - 1, state.questIdx));
	}
	function currentBeat() { return BEATS[currentBeatIdx()]; }
	function beatUnlocked(feature) {
		const b = currentBeatIdx();
		if (state.completed) return true;
		switch (feature) {
			case "newsAgreement": return b >= 1;
			case "report": return b >= 1;
			case "debate": return b >= 2;
			case "relay": return b >= 6;
			case "ledger": return b >= 7 || !!(state.ledger && (state.ledger.tried || state.ledger.saved));
			case "ending": return b >= 9;
			default: return true;
		}
	}
	function beatLockText(feature) {
		const need = { debate: 2, relay: 6, ledger: 7, report: 1 }[feature];
		if (need === undefined) return "";
		return `🔒 還沒走到那一段（「${BEATS[need].title}」才會出現）——先走現在這一段，不提前劇透。`;
	}
	function beatTimelineHtml() {
		const cur = currentBeatIdx();
		const rows = BEATS.map((b, i) => {
			const st = state.completed || i < cur ? "done" : i === cur ? "active" : "";
			const mark = st === "done" ? "✓" : i === cur ? "●" : "○";
			// No spoilers: past/current beats show cause+unlocks; the NEXT
			// beat shows date+title only; later beats are just a date range.
			const detail = i <= cur
				? `<br/><small>${esc(b.cause)}<br/>新功能：${b.unlocks.map(esc).join("、")}<br/>${esc(b.climax)}｜累了可以：${esc(b.breath)}</small>`
				: i === cur + 1
					? `<br/><small>下一段：${esc(b.date)}——走到那裡就知道了。</small>`
					: `<br/><small>（還沒走到的段落，不劇透）</small>`;
			return `<div class="mission-row ${st}"><span class="m-check">${mark}</span><span><b>第 ${i + 1} 段・${esc(b.date)}｜${esc(b.title)}</b>${i === cur && !state.completed ? "（現在在這裡）" : ""}${detail}</span></div>`;
		}).join("");
		const next = BEATS[cur + 1];
		return `<h4>🗓️ 故事進度（現在：第 ${cur + 1} 段${next && !state.completed ? `，下一段：${esc(next.date)} ${esc(next.title)}` : "，已走完"}）</h4>${rows}`;
	}

	function freshState(route) {
		return {
			version: SAVE_VERSION,
			route,
			questIdx: 0,
			stepIdx: 0,
			stats: {
				fairShare: 45,
				unionAutonomy: 40,
				laborRights: 35,
				solidarity: 42,
				career: 55,
				wellbeing: 60
			},
			relations: Object.fromEntries(NPCS.map((n) => [n.id, n.initialTrust])),
			energy: route === "A" ? 80 : 55,
			money: 32e3,
			clockMin: 720,
			unlockedLaw: [],
			log: [],
			mobilize: { persuaded: {}, heard: {}, attempts: {}, hearts: {} },
			fragments: [],
			evidence: [],
			debate: { done: false, wins: 0, tries: 0 },
			items: { coffee: 0, onigiri: 0, tea: 0, egg: 0, stickers: 0 },
			phoneRead: { messages: [], news: [], voice: false },
			phoneUnread: [],
			reports: {},
			tutorials: {},
			notified: {},
			ledger: { tried: false, denied: false, witnessed: false, saved: false },
			fun: { combo: 0, bestCombo: 0, cleanRun: true, comboBonus: 0, guard: {}, tried: {}, readDone: {}, readCount: 0, ach: {}, memes: [], eggs: [], milestones: [], relay: { active: false, order: [], done: [], planned: 0, rating: "", plays: 0, bonus: 0 } },
			cgSeen: {},
			phoneLight: false,
			ending: null,
			completed: false,
			blackboxDone: false,
			orderV: 2,
			legacyOrder: false,
			pos: {
				x: 0,
				z: 5.9,
				yaw: Math.PI,
				heading: Math.PI
			}
		};
	}
	const saveKey = (r) => `spark-save-${r}-v${SAVE_VERSION}`;
	function loadSave(r) {
		try {
			const raw = safeStore.getItem(saveKey(r));
			if (!raw) return null;
			const s = JSON.parse(raw);
			if (s.version !== SAVE_VERSION || s.route !== r) return null;
			const merged = Object.assign(freshState(r), s);
			if (s.orderV !== 2) {
				// Old order: route quests first, black-box chapter last. Now the
				// black-box chapter is the prologue. Remap the position and keep
				// legacyOrder so remaining content still plays in the old sequence
				// (nobody replays finished quests or loses the black-box chapter).
				merged.orderV = 2;
				const untouched = !merged.completed && merged.questIdx === 0 && merged.stepIdx === 0 && !(merged.log && merged.log.length);
				if (untouched) {
					merged.legacyOrder = false;
					merged.clockMin = 720;
					merged.pos = freshState(r).pos;
				} else if (merged.completed && merged.blackboxDone) {
					merged.legacyOrder = false;
					merged.questIdx = 9;
					merged.stepIdx = 0;
				} else if (merged.completed && !merged.blackboxDone) {
					// Finished before the black-box chapter existed: play it now.
					merged.legacyOrder = true;
					merged.completed = false;
					merged.questIdx = 0;
					merged.stepIdx = 0;
				} else if (merged.questIdx >= 6) {
					merged.legacyOrder = true;
					merged.questIdx -= 6;
				} else {
					merged.legacyOrder = true;
					merged.questIdx += 4;
				}
			}
			return ensureSystems(merged);
		} catch {
			return null;
		}
	}
	function ensureSystems(st) {
		st.mobilize = Object.assign({ persuaded: {}, heard: {}, attempts: {}, hearts: {} }, st.mobilize || {});
		st.fragments = Array.isArray(st.fragments) ? st.fragments : [];
		st.evidence = Array.isArray(st.evidence) ? st.evidence : [];
		st.debate = Object.assign({ done: false, wins: 0, tries: 0 }, st.debate || {});
		st.items = Object.assign({ coffee: 0, onigiri: 0, tea: 0, egg: 0, stickers: 0 }, st.items || {});
		// Read state / reports / one-time tutorials persist in the save, so a
		// red dot the player already cleared never comes back on reload.
		st.phoneRead = Object.assign({ messages: [], news: [], voice: false }, st.phoneRead || {});
		if (!Array.isArray(st.phoneRead.messages)) st.phoneRead.messages = [];
		if (!Array.isArray(st.phoneRead.news)) st.phoneRead.news = [];
		st.phoneUnread = Array.isArray(st.phoneUnread) ? st.phoneUnread : [];
		st.reports = st.reports && typeof st.reports === "object" ? st.reports : {};
		st.tutorials = st.tutorials && typeof st.tutorials === "object" ? st.tutorials : {};
		st.notified = st.notified && typeof st.notified === "object" ? st.notified : {};
		st.ledger = Object.assign({ tried: false, denied: false, witnessed: false, saved: false }, st.ledger || {});
		st.dinner = Object.assign({ reviews: {}, eaten: {} }, st.dinner || {});
		if (!st.dinner.reviews || typeof st.dinner.reviews !== "object") st.dinner.reviews = {};
		if (!st.dinner.eaten || typeof st.dinner.eaten !== "object") st.dinner.eaten = {};
		st.support = typeof st.support === "number" ? Math.max(0, Math.min(100, st.support)) : 50;
		 st.msgReply = Object.assign({ done: {}, last: "", lastSent: "" }, st.msgReply || {});
st.socialLikes = st.socialLikes && typeof st.socialLikes === "object"? st.socialLikes: {};
		if (!st.msgReply.done || typeof st.msgReply.done !== "object") st.msgReply.done = {};
		st.cgSeen = st.cgSeen && typeof st.cgSeen === "object" ? st.cgSeen : {};
		st.fun = Object.assign({ combo: 0, bestCombo: 0, cleanRun: true, comboBonus: 0, guard: {}, tried: {}, readDone: {}, readCount: 0, ach: {}, memes: [], eggs: [], milestones: [], relay: { active: false, order: [], done: [], planned: 0, rating: "", plays: 0, bonus: 0 }, decor: {}, donateBonus: 0, donated: 0 }, st.fun || {});
		delete st.fun.rush; // 網軍快打已移除：清掉舊存檔欄位與成就
		if (st.fun.ach) { delete st.fun.ach.rushFirst; delete st.fun.ach.rush800; }
		st.fun.relay = Object.assign({ active: false, order: [], done: [], planned: 0, rating: "", plays: 0, bonus: 0 }, st.fun.relay || {});
		for (const k of ["guard", "tried", "readDone", "ach"]) if (!st.fun[k] || typeof st.fun[k] !== "object") st.fun[k] = {};
		if (!st.fun.decor || typeof st.fun.decor !== "object") st.fun.decor = {};
		for (const k of ["memes", "eggs", "milestones"]) if (!Array.isArray(st.fun[k])) st.fun[k] = [];
		// Keep unread queues bounded and free of already-read duplicates.
		st.phoneUnread = st.phoneUnread.filter((u, i, a) => u && u.id && a.findIndex((x) => x.id === u.id) === i).slice(-24);
		return st;
	}
	let state = freshState("A");
	let playing = false;
	let modalOpen = false;
	const save = () => {
		if (playing) safeStore.setItem(saveKey(state.route), JSON.stringify(state));
	};
	let audioCtx = null;
	let masterGain = null;
	let musicGain = null;
	let sfxGain = null;
	let ambGain = null;
	let ambientNodes = null;
	let ambientTimer = 0;
	let musicTimer = 0;
	let musicStep = 0;
	let nextChordAt = 0;
	let audioUnlocked = false;
	let voicePrimed = false;
	let lastAmbZone = "";
	// Verifiable playback log: every unlock / music chord / ambience change /
	// sfx / voice event is recorded so "is sound actually triggering" can be
	// checked from the console or a probe, not just by reading code.
	const audioLog = [];
	function logAudio(ev) {
		audioLog.push({ ev, at: Date.now(), ctx: audioCtx ? audioCtx.state : "none" });
		if (audioLog.length > 240) audioLog.shift();
	}
	// Primary audible path on iOS: real audio FILES played through
	// HTMLAudioElements. WebAudio synthesis is muted by the iPhone ring/silent
	// switch in Safari/WKWebView, while <audio> media playback is not, so
	// music / ambience / sfx / voice all go through files first and WebAudio
	// synthesis is only a fallback.
	const AUDIO_FILES = {
		musicPrologue: window.__WG_ASSET_001,
		musicChapter: window.__WG_ASSET_002,
		amb: {
			cafeteria: window.__WG_ASSET_003,
			office: window.__WG_ASSET_004,
			studio: window.__WG_ASSET_005,
			home: window.__WG_ASSET_006,
			plaza: window.__WG_ASSET_007
		},
		sfx: {
			click: window.__WG_ASSET_008,
			notify: window.__WG_ASSET_009,
			tick: window.__WG_ASSET_010,
			glitch: window.__WG_ASSET_011,
			thud: window.__WG_ASSET_012,
			paper: window.__WG_ASSET_013,
			quest: window.__WG_ASSET_014,
			sent: window.__WG_ASSET_015,
			cloth: window.__WG_ASSET_016,
			phoneOpen: window.__WG_ASSET_017,
			phoneClose: window.__WG_ASSET_018,
			alarm: window.__WG_ASSET_019,
			door: window.__WG_ASSET_020,
			footstep: window.__WG_ASSET_021,
			test: window.__WG_ASSET_022
		}
	};
	function makeAudioEl(src, loop, vol) {
		const el = new Audio();
		el.preload = "auto";
		el.loop = !!loop;
		el.volume = vol;
		el.muted = false;
		try { el.playsInline = true; el.setAttribute("playsinline", ""); } catch {}
		if (src) el.src = src;
		return el;
	}
	const musicAudio = makeAudioEl("", true, .8);
	const musicAudioB = makeAudioEl("", true, 0);
	const ambAudio = makeAudioEl("", true, .65);
	// Layer 2 of the room: fluorescent / air-conditioning hum under the
	// zone ambience, so interiors never sound like a single flat loop.
	const humAudio = makeAudioEl(window.__WG_ASSET_023, true, 0);
	let musicActive = musicAudio, musicIdle = musicAudioB, musicFade = null;
	let musicDuck = 1, ambDuck = 1, musicBeat = 1, musicBeatUntil = 0;
	const volOf = (k, d) => Math.max(0, Math.min(1, settings[k] ?? d));
	const ONESHOT_FILES = {
		ding: window.__WG_ASSET_024,
		copier: window.__WG_ASSET_025,
		buzz: window.__WG_ASSET_026,
		clink: window.__WG_ASSET_027,
		keys: window.__WG_ASSET_028,
		pa: window.__WG_ASSET_029,
		murmur: window.__WG_ASSET_030,
		chair: window.__WG_ASSET_031,
		shuttle: window.__WG_ASSET_032,
		scooter: window.__WG_ASSET_033,
		train: window.__WG_ASSET_034,
		store: window.__WG_ASSET_035,
		griddle: window.__WG_ASSET_036,
		sax: window.__WG_ASSET_037
	};
	const oneshotEls = {};
	Object.keys(ONESHOT_FILES).forEach((k) => { oneshotEls[k] = makeAudioEl(ONESHOT_FILES[k], false, .5); });
	// Footstep pool: rotating elements so steps can overlap naturally and
	// each one gets its own material variant / pitch / volume.
	const stepPool = [0, 1, 2, 3, 4, 5].map(() => makeAudioEl("", false, .8));
	let stepPoolIdx = 0;
	const footstepLog = [];
	const sfxEls = {};
	Object.keys(AUDIO_FILES.sfx).forEach((k) => { sfxEls[k] = makeAudioEl(AUDIO_FILES.sfx[k], false, 1); });
	let htmlLoopsWanted = false;
	let loopWatchTimer = 0;
	let currentMusicSrc = "";
	let currentAmbSrc = "";
	// Mix v12 (player feedback again: background still too noisy). Music
	// and voice lead; ambience is only a faint atmosphere. At defaults
	// master .9 / music .75 / ambience .22 / sfx .8:
	//   music   .62*.9*.75 = .42        (dialogue duck x.3)
	//   amb     cafeteria .13*.9*.22 = .026, store .018, street .024
	//   amb in dialogue: duck x.12 -> cafeteria .003 (almost removed)
	//   hum     store .025*.9*.22 = .005, indoor .003, home .0016
	//   oneshot .02-.045 x .9 x .22 = .004-.009, every 35-80s, max 1
	// Ambience files are baked lowpassed (1.4-1.9kHz) so crowd/traffic
	// broadband noise never turns harsh on a phone speaker.
	// Central mix table: one place governs scene ambience/hum so the
	// quiet default cannot drift between HTMLAudio and fallback paths.
	const MIX_TABLE = {
		music: .62,
		amb: { store: .09, street: .12, breakfast: .11, cafeteria: .13, office: .13, studio: .13, home: .13, plaza: .12 },
		hum: { store: .025, street: .004, plaza: .004, home: .008, indoor: .015 },
		dialogueAmbDuck: .12,
		oneshot: [.02, .045]
	};
	function mixGains(place) {
		const master = Math.max(0, Math.min(1, settings.volume ?? .9));
		const ambMul = master * volOf("ambVolume", .22);
		const p = place || placeAtPlayer();
		const ambCoef = MIX_TABLE.amb[p] ?? MIX_TABLE.amb.cafeteria;
		const humCoef = MIX_TABLE.hum[p] ?? MIX_TABLE.hum.indoor;
		return {
			place: p, master,
			music: MIX_TABLE.music * master * volOf("musicVolume", .75),
			ambience: ambCoef * ambMul,
			ambienceDialogue: ambCoef * ambMul * MIX_TABLE.dialogueAmbDuck,
			hum: humCoef * ambMul,
			oneshot: MIX_TABLE.oneshot.map((x) => x * ambMul)
		};
	}
	function applyHtmlVolumes() {
		const v = Math.max(0, Math.min(1, settings.volume ?? .9));
		// Dialogue ducking + story-beat dip are folded in here; the loop
		// watcher eases musicDuck/ambDuck/musicBeat so changes never jump.
		const target = .62 * v * volOf("musicVolume", .75) * musicDuck * musicBeat;
		if (!musicFade) { musicActive.volume = target; musicIdle.volume = 0; }
		const place = placeAtPlayer();
		const ambV = v * volOf("ambVolume", .22) * ambDuck;
		// fridge + fluorescent hum is loudest inside the store, still faint
		humAudio.volume = (MIX_TABLE.hum[place] ?? MIX_TABLE.hum.indoor) * ambV;
		ambAudio.volume = (MIX_TABLE.amb[place] ?? MIX_TABLE.amb.cafeteria) * ambV;
		Object.values(sfxEls).forEach((el) => { el.volume = .62 * v * volOf("sfxVolume", .8); });
	}
	function desiredMusicSrc() {
		return musicMood() === "prologue" ? AUDIO_FILES.musicPrologue : AUDIO_FILES.musicChapter;
	}
	function placeAtPlayer() {
		try {
			if (!playing) return "cafeteria";
			const { x, z } = player.pos;
			if (z > 13.55 && x > -3.25 && x < 3.25) return "store"; // 餐廳正對面那間，真的走得進去
			if (z > 13.4 && x > -41.6 && x < -34.9) return "breakfast";
			if (z > 8.8) return "street";
			return currentZone();
		} catch { return "cafeteria"; }
	}
	function desiredAmbSrc() {
		const place = placeAtPlayer();
		if (place === "store") return AUDIO_FILES.amb.office;
		if (place === "breakfast" || place === "street") return AUDIO_FILES.amb.plaza;
		return AUDIO_FILES.amb[place] || AUDIO_FILES.amb.cafeteria;
	}
	function playEl(el, tag) {
		try {
			el.muted = false;
			const pr = el.play();
			if (pr && pr.then) pr.then(() => logAudio(tag + "-playing")).catch((e) => {
				logAudio(tag + "-blocked:" + (e && e.name || "err"));
				// File playback refused (autoplay policy / missing file):
				// fall back to WebAudio synthesis so something is audible.
				if (tag === "music" || tag === "amb") { startMusic(); startAmbience(); }
			});
		} catch (e) { logAudio(tag + "-error"); }
	}
	function startHtmlLoops() {
		if (!settings.sound) return;
		htmlLoopsWanted = true;
		applyHtmlVolumes();
		const ms = desiredMusicSrc();
		if (currentMusicSrc !== ms) crossfadeMusic(ms);
		if (musicActive.paused) playEl(musicActive, "music");
		if (humAudio.paused) playEl(humAudio, "hum");
		const as = desiredAmbSrc();
		if (currentAmbSrc !== as) { currentAmbSrc = as; ambAudio.src = as; }
		if (ambAudio.paused) playEl(ambAudio, "amb");
		if (!loopWatchTimer) {
			// Follow mood/zone changes and recover loops iOS interrupted.
			loopWatchTimer = window.setInterval(() => {
				if (!settings.sound || !htmlLoopsWanted || !audioUnlocked) return;
				const m2 = desiredMusicSrc();
				if (currentMusicSrc !== m2) crossfadeMusic(m2);
				else if (musicActive.paused && !document.hidden) playEl(musicActive, "music");
				if (humAudio.paused && !document.hidden) playEl(humAudio, "hum");
				// ease ducking (dialogue/voice) and story-beat dips
				const inDialogue = voiceSpeakingId || !document.getElementById("dialogue")?.classList.contains("hidden");
				musicDuck += ((inDialogue ? .3 : 1) - musicDuck) * .18;
				ambDuck += ((inDialogue ? .12 : 1) - ambDuck) * .18;
				if (Date.now() > musicBeatUntil) musicBeat += (1 - musicBeat) * .06;
				if (musicFade) {
					musicFade.t += .3;
					const f = Math.min(1, musicFade.t / musicFade.dur);
					const base = .62 * Math.max(0, Math.min(1, settings.volume ?? .9)) * volOf("musicVolume", .75) * musicDuck * musicBeat;
					musicFade.from.volume = base * (1 - f);
					musicFade.to.volume = base * f;
					if (f >= 1) { try { musicFade.from.pause(); } catch {} musicFade = null; }
				} else applyHtmlVolumes();
				const a2 = desiredAmbSrc();
				if (currentAmbSrc !== a2) {
					currentAmbSrc = a2; ambAudio.src = a2; playEl(ambAudio, "amb");
					logAudio("amb-switch:" + a2);
				} else if (ambAudio.paused && !document.hidden) playEl(ambAudio, "amb");
			}, 300);
		}
	}
	// Adaptive music: mood changes crossfade between two elements over
	// ~2.6s instead of hard-cutting the loop.
	function crossfadeMusic(src) {
		currentMusicSrc = src;
		const from = musicActive, to = musicIdle;
		to.src = src;
		to.volume = 0;
		playEl(to, "music");
		musicActive = to; musicIdle = from;
		musicFade = { from, to, t: 0, dur: 2.6 };
		logAudio("music-crossfade:" + src);
	}
	// Story beats reshape the music bed: censorship / the thick envelope
	// pull it down to almost nothing; "you are not alone" lets it swell.
	function musicBeatDip(level, ms) {
		musicBeat = level;
		musicBeatUntil = Date.now() + ms;
		logAudio("music-beat:" + level);
	}
	// Ambient one-shots: sparse, random-interval life sounds per zone so
	// the room tone never reads as an obvious loop.
	let oneshotTimer = 0;
	function scheduleOneshot() {
		clearTimeout(oneshotTimer);
		oneshotTimer = window.setTimeout(() => {
			const anyOneshot = Object.values(oneshotEls).some((el) => !el.paused && !el.ended);
			const inDialogue = !document.getElementById("dialogue")?.classList.contains("hidden");
			if (settings.sound && audioUnlocked && playing && !document.hidden && !anyOneshot
				&& (!inDialogue || Math.random() < .08)) {
				const zone = placeAtPlayer();
				const table = {
					cafeteria: ["clink", "murmur", "buzz", "chair", "clink", "shuttle"],
					office: ["keys", "copier", "ding", "buzz", "keys", "shuttle", "scooter"],
					studio: ["keys", "buzz", "chair", "murmur", "train"],
					home: ["buzz", "chair", "train", "sax", "griddle"],
					plaza: ["pa", "murmur", "ding", "scooter", "train", "store"],
					store: ["store", "ding", "murmur", "buzz"],
					breakfast: ["griddle", "clink", "murmur", "scooter"],
					street: ["scooter", "shuttle", "train", "store", "sax"]
				};
				const pick = (table[zone] || table.cafeteria)[Math.floor(Math.random() * (table[zone] || table.cafeteria).length)];
				const el = oneshotEls[pick];
				if (el) {
					el.volume = (.02 + Math.random() * .025) * (settings.volume ?? .9) * volOf("ambVolume", .22) * (inDialogue ? .25 : 1);
					el.playbackRate = .94 + Math.random() * .12;
					try { el.currentTime = 0; } catch {}
					const pr = el.play();
					if (pr && pr.catch) pr.catch(() => {});
					logAudio("oneshot:" + pick + "@" + zone);
				}
			}
			scheduleOneshot();
		}, 35000 + Math.random() * 45000);
	}
	function playSfxFile(name, opts) {
		const el = sfxEls[name];
		if (!el) return false;
		try {
			el.muted = false;
			el.volume = Math.max(.01, Math.min(1, (opts?.vol ?? .62) * (settings.volume ?? .9) * volOf("sfxVolume", .8)));
			el.playbackRate = opts?.rate ?? (name === "click" ? .96 + Math.random() * .09 : 1);
			try { el.currentTime = 0; } catch {}
			const pr = el.play();
			if (pr && pr.catch) pr.catch(() => { logAudio("sfxfile-blocked:" + name); synthSfx(name); });
			logAudio("sfxfile:" + name);
			return true;
		} catch { return false; }
	}
	window.__sparkAudio = {
		log: audioLog,
		state: () => audioCtx ? audioCtx.state : "none",
		unlocked: () => audioUnlocked,
		voicePrimed: () => voicePrimed,
		settings: () => ({ sound: settings.sound, volume: settings.volume, musicVolume: settings.musicVolume, ambVolume: settings.ambVolume, sfxVolume: settings.sfxVolume, audioFixV: settings.audioFixV }),
		mix: (place) => mixGains(place),
		gains: () => ({
			master: masterGain ? masterGain.gain.value : null,
			music: musicGain ? musicGain.gain.value : null,
			sfx: sfxGain ? sfxGain.gain.value : null,
			amb: ambGain ? ambGain.gain.value : null,
			htmlMusicVol: musicActive.volume, htmlAmbVol: ambAudio.volume, humVol: humAudio.volume, duck: musicDuck, ambDuck, beat: musicBeat, oneshotsPlaying: Object.values(oneshotEls).filter((el) => !el.paused && !el.ended).length
		}),
		html: () => ({
			musicSrc: currentMusicSrc, musicPaused: musicActive.paused, musicTime: musicActive.currentTime,
			ambSrc: currentAmbSrc, ambPaused: ambAudio.paused, ambTime: ambAudio.currentTime,
			voiceSrc: voiceAudio.getAttribute("src"), voicePaused: voiceAudio.paused
		}),
		sfx: (name) => sfx(name),
		footsteps: footstepLog,
		surface: () => surfaceAtPlayer(),
		footstep: () => playFootstep(.9),
		test: () => testSound(),
		chatVoice: () => ({ src: chatVoiceAudio.getAttribute("src"), paused: chatVoiceAudio.paused, currentTime: chatVoiceAudio.currentTime, duration: chatVoiceAudio.duration, volume: chatVoiceAudio.volume }),
		unlock: () => unlockAudio()
	};
	function noiseBuffer(ctx, seconds = 2) {
		const buf = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
		const data = buf.getChannelData(0);
		let last = 0;
		for (let i = 0; i < data.length; i++) {
			const white = Math.random() * 2 - 1;
			last = last * .72 + white * .28;
			data[i] = last * 1.6;
		}
		return buf;
	}
	function buildAudioGraph() {
		const ctx = audioCtx;
		masterGain = ctx.createGain();
		masterGain.gain.value = settings.sound ? (settings.volume ?? .9) : 0;
		// Gentle limiter so layered sfx + music + ambience never clip harshly.
		const comp = ctx.createDynamicsCompressor();
		comp.threshold.value = -18;
		comp.ratio.value = 6;
		masterGain.connect(comp);
		comp.connect(ctx.destination);
		musicGain = ctx.createGain();
		musicGain.gain.value = .45 * volOf("musicVolume", .75);
		musicGain.connect(masterGain);
		sfxGain = ctx.createGain();
		sfxGain.gain.value = .8 * volOf("sfxVolume", .8);
		sfxGain.connect(masterGain);
		ambGain = ctx.createGain();
		ambGain.gain.value = .22 * volOf("ambVolume", .22);
		ambGain.connect(masterGain);
	}
	function syncSynthGains() {
		if (!audioCtx) return;
		const t = audioCtx.currentTime;
		musicGain?.gain.setTargetAtTime(.45 * volOf("musicVolume", .75) * musicDuck, t, .1);
		sfxGain?.gain.setTargetAtTime(.8 * volOf("sfxVolume", .8), t, .1);
		ambGain?.gain.setTargetAtTime(.22 * volOf("ambVolume", .22) * ambDuck, t, .1);
	}
	function ensureAudio() {
		if (!settings.sound) return;
		if (!audioCtx) {
			const AC = window.AudioContext || window.webkitAudioContext;
			if (!AC) return;
			audioCtx = new AC();
			buildAudioGraph();
			logAudio("ctx-created");
		}
		if (audioCtx.state !== "running") audioCtx.resume().then(() => logAudio("ctx-resumed")).catch(() => {});
		if (masterGain) masterGain.gain.setTargetAtTime(settings.volume ?? .9, audioCtx.currentTime, .1);
		startHtmlLoops();
	}
	// iOS only lets audio start inside a user gesture. The first tap anywhere
	// (route card, sound button, dialogue) unlocks the AudioContext AND primes
	// the voice <audio> element, so later timer-driven voice lines are not
	// rejected with NotAllowedError. This was why the game seemed silent:
	// the prologue had no voice files, ambience gains were near-inaudible,
	// and the voice element had never been played inside a gesture.
	function unlockAudio() {
		if (!settings.sound) return;
		// Called synchronously inside tap/click/key handlers: creating and
		// resuming the context here, and starting the HTMLAudio music/ambience
		// loops here, is what iOS requires. Runs on EVERY gesture so a context
		// iOS moved to "interrupted"/"suspended" (call, lock, app switch) and
		// loops it paused get restarted by the next tap.
		ensureAudio();
		if (audioCtx && audioCtx.state !== "running") {
			audioCtx.resume().then(() => logAudio("ctx-resumed:" + audioCtx.state)).catch(() => logAudio("ctx-resume-failed"));
		}
		if (!audioUnlocked) {
			audioUnlocked = true;
			logAudio("unlocked");
		}
		startHtmlLoops();
		scheduleOneshot();
		primeVoice();
	}
	// Explicit, unmistakable confirmation: forces sound on and plays a bright
	// chime file (plus the music loop) inside the tap.
	function testSound() {
		settings.sound = true;
		if (!(settings.volume >= .5)) settings.volume = .9;
		settings.audioFixV = 2;
		saveSettings();
		unlockAudio();
		playSfxFile("test");
		logAudio("test-sound");
		if (typeof syncSoundButtons === "function") syncSoundButtons();
		const hint = document.getElementById("sound-hint");
		if (hint) hint.textContent = "已播放測試音（一段鐘聲）。若還是聽不到：請關閉 iPhone 側邊靜音開關、調高音量，並留意專注模式可能讓網頁聲音變靜音。";
		if (typeof toast === "function" && playing) toast("🔊 已播放測試音。若聽不到，請關閉 iPhone 側邊靜音開關並調高音量。", 4200);
	}
	let voicePrimeToken = 0;
	function primeVoice() {
		if (voicePrimed || voiceSpeakingId) return;
		// Guarded prime: the async completion must never pause/clear a real
		// voice line that started in the meantime (that race could silence
		// dialogue). playVoiceFile/stopVoice bump the token.
		const token = ++voicePrimeToken;
		try {
			voiceAudio.muted = true;
			voiceAudio.src = window.__WG_ASSET_038;
			const p = voiceAudio.play();
			if (p && p.then) p.then(() => {
				if (token !== voicePrimeToken || voiceSpeakingId) return;
				voiceAudio.pause();
				try { voiceAudio.currentTime = 0; } catch {}
				voiceAudio.muted = false;
				voiceAudio.removeAttribute("src");
				voiceAudio.load();
				voicePrimed = true;
				logAudio("voice-primed");
			}).catch(() => {
				if (token === voicePrimeToken) voiceAudio.muted = false;
				logAudio("voice-prime-failed");
			});
		} catch {
			voiceAudio.muted = false;
		}
	}
	function stopAudio() {
		htmlLoopsWanted = false;
		try { musicAudio.pause(); musicAudioB.pause(); ambAudio.pause(); humAudio.pause(); } catch {}
		clearTimeout(oneshotTimer); musicFade = null;
		clearTimeout(ambientTimer);
		clearInterval(musicTimer);
		musicTimer = 0;
		ambientNodes?.stop();
		ambientNodes = null;
		if (masterGain && audioCtx) masterGain.gain.setTargetAtTime(0, audioCtx.currentTime, .05);
		stopVoice();
		logAudio("muted");
	}
	function toneAt(freq, at, dur, gainPeak, type = "sine", slideTo, dest) {
		if (!audioCtx) return;
		const ctx = audioCtx;
		const o = ctx.createOscillator();
		const g = ctx.createGain();
		o.type = type;
		o.frequency.setValueAtTime(freq, at);
		if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), at + dur);
		g.gain.setValueAtTime(0, at);
		g.gain.linearRampToValueAtTime(gainPeak, at + .012);
		g.gain.exponentialRampToValueAtTime(.001, at + dur);
		o.connect(g);
		g.connect(dest || sfxGain || ctx.destination);
		o.start(at);
		o.stop(at + dur + .05);
	}
	function tone(freq, dur, gainPeak, type = "sine", slideTo) {
		if (!settings.sound) return;
		ensureAudio();
		if (!audioCtx) return;
		toneAt(freq, audioCtx.currentTime, dur, gainPeak, type, slideTo);
	}
	function noiseBurst(at, dur, filterType, freq, gainPeak, slideTo) {
		if (!audioCtx) return;
		const ctx = audioCtx;
		const src = ctx.createBufferSource();
		src.buffer = noiseBuffer(ctx, Math.max(.15, dur + .1));
		const f = ctx.createBiquadFilter();
		f.type = filterType;
		f.frequency.setValueAtTime(freq, at);
		if (slideTo) f.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), at + dur);
		const g = ctx.createGain();
		g.gain.setValueAtTime(0, at);
		g.gain.linearRampToValueAtTime(gainPeak, at + .015);
		g.gain.exponentialRampToValueAtTime(.001, at + dur);
		src.connect(f);
		f.connect(g);
		g.connect(sfxGain || ctx.destination);
		src.start(at);
		src.stop(at + dur + .05);
	}
	function clink() {
		tone(1900 + Math.random() * 600, .14, .016, "sine");
	}
	function cricket() {
		for (let i = 0; i < 3; i++) setTimeout(() => tone(3600, .07, .009, "sine"), i * 150);
	}
	function distantCar() {
		tone(90, 1.6, .016, "triangle", 65);
	}
	function keyboardClicks() {
		const n = 3 + Math.floor(Math.random() * 4);
		for (let i = 0; i < n; i++) setTimeout(() => {
			if (audioCtx) noiseBurst(audioCtx.currentTime, .04, "bandpass", 1400, .013);
		}, i * (70 + Math.random() * 90));
	}
	function blip(freq = 660) {
		tone(freq, .18, .09, "triangle");
	}
	// Named sound effects for the moments that matter. File playback first
	// (audible on iOS even with the silent switch on); synthesis is fallback.
	function sfx(name) {
		if (!settings.sound) return;
		ensureAudio();
		logAudio("sfx:" + name);
		if (playSfxFile(name)) {
			if (name === "notify" || name === "glitch") { try { navigator.vibrate?.([45, 35, 45]); } catch {} }
			return;
		}
		synthSfx(name);
	}
	function synthSfx(name) {
		if (!settings.sound) return;
		ensureAudio();
		if (!audioCtx) return;
		const t = audioCtx.currentTime;
		logAudio("sfx:" + name);
		switch (name) {
			case "click":
				toneAt(740, t, .07, .14, "triangle", 620);
				break;
			case "notify":
				toneAt(880, t, .16, .2, "sine");
				toneAt(1174.7, t + .14, .24, .2, "sine");
				try { navigator.vibrate?.([45, 35, 45]); } catch {}
				break;
			case "tick":
				for (let i = 0; i < 4; i++) toneAt(1900, t + i * .34, .045, .16, "square");
				break;
			case "glitch":
				for (let i = 0; i < 5; i++) {
					noiseBurst(t + i * .09, .07, "bandpass", 900 + Math.random() * 2200, .14);
					toneAt(320 - i * 42, t + i * .09, .08, .06, "square", 70);
				}
				noiseBurst(t + .5, .3, "lowpass", 500, .12, 120);
				try { navigator.vibrate?.([70]); } catch {}
				break;
			case "thud":
				toneAt(96, t, .4, .3, "sine", 44);
				noiseBurst(t, .28, "lowpass", 420, .16, 140);
				noiseBurst(t + .1, .35, "highpass", 1800, .045);
				break;
			case "paper":
				noiseBurst(t, .3, "highpass", 1600, .08, 3200);
				noiseBurst(t + .22, .26, "highpass", 2000, .07, 1200);
				toneAt(659.3, t + .3, .3, .05, "sine");
				break;
			case "quest":
				[523.3, 659.3, 784, 1046.5].forEach((f, i) => toneAt(f, t + i * .13, .42, .18, "triangle"));
				break;
			case "phoneOpen":
				noiseBurst(t, .32, "bandpass", 500, .07, 2400);
				toneAt(520, t + .05, .22, .05, "sine", 840);
				break;
			case "phoneClose":
				noiseBurst(t, .26, "bandpass", 2200, .06, 480);
				toneAt(760, t, .2, .045, "sine", 460);
				break;
			case "alarm":
				for (let i = 0; i < 3; i++) toneAt(1568, t + i * .22, .14, .08, "square");
				break;
			case "door":
				noiseBurst(t, .2, "lowpass", 700, .1, 240);
				toneAt(180, t, .25, .08, "triangle", 110);
				break;
		}
	}
	// Story-beat sfx keyed off the dialogue line being shown.
	function lineSfx(text) {
		if (!text) return;
		if (/█|已移除|警告視窗/.test(text)) { sfx("glitch"); musicBeatDip(.12, 5200); }
		else if (/厚厚的信封|法律文件/.test(text)) { sfx("thud"); musicBeatDip(.25, 4200); }
		else if (/你不是一個人/.test(text)) { sfx("notify"); musicBeatDip(1.25, 6000); }
		else if (/委託書.*(放到|放上|放進)|放到桌上|放上桌/.test(text)) sfx("paper");
		else if (/手機震|手機先震|私訊進來|群組瞬間炸開|群組已經跳|手機亮了又亮/.test(text)) sfx("notify");
		else if (/黑箱協議鐘/.test(text)) sfx("tick");
		else if (/嗶——嗶/.test(text)) sfx("alarm");
	}
	// Generative background music: slow pads + sparse plucks. The prologue
	// sits in a minor key; Chapter 1 warms up. Quiet, looped, no files.
	const MUSIC = {
		prologue: [
			[110, 130.8, 164.8], [87.3, 110, 130.8],
			[98, 123.5, 146.8], [82.4, 98, 123.5]
		],
		chapter: [
			[130.8, 164.8, 196], [98, 123.5, 146.8],
			[110, 130.8, 164.8], [87.3, 110, 130.8]
		]
	};
	function musicMood() {
		try {
			const q = currentQuest();
			return q && q.id.startsWith("B") && !state.completed ? "prologue" : "chapter";
		} catch { return "prologue"; }
	}
	function scheduleChord(at) {
		const mood = musicMood();
		const chord = MUSIC[mood][musicStep % MUSIC[mood].length];
		musicStep++;
		const dur = 4.4;
		chord.forEach((freq, i) => {
			const o = audioCtx.createOscillator();
			o.type = i === 0 ? "sine" : "triangle";
			o.frequency.value = freq;
			o.detune.value = (Math.random() - .5) * 6;
			const g = audioCtx.createGain();
			g.gain.setValueAtTime(0, at);
			g.gain.linearRampToValueAtTime(mood === "prologue" ? .055 : .065, at + 1.3);
			g.gain.setValueAtTime(mood === "prologue" ? .055 : .065, at + dur - 1.2);
			g.gain.linearRampToValueAtTime(0, at + dur + .4);
			const f = audioCtx.createBiquadFilter();
			f.type = "lowpass";
			f.frequency.value = mood === "prologue" ? 750 : 1150;
			o.connect(f);
			f.connect(g);
			g.connect(musicGain);
			o.start(at);
			o.stop(at + dur + .6);
		});
		// Sparse plucked notes above the pad, like a distant piano.
		const plucks = mood === "prologue" ? 1 : 2;
		for (let i = 0; i < plucks; i++) {
			const note = chord[Math.floor(Math.random() * chord.length)] * 4;
			toneAt(note, at + .7 + i * 1.7 + Math.random() * .5, 1.1, .05, "sine", undefined, musicGain);
		}
		logAudio("music:" + mood);
	}
	function startMusic() {
		if (musicTimer || !audioCtx) return;
		nextChordAt = audioCtx.currentTime + .1;
		musicTimer = window.setInterval(() => {
			if (!audioCtx || audioCtx.state !== "running" || !settings.sound) return;
			while (nextChordAt < audioCtx.currentTime + .6) {
				scheduleChord(Math.max(nextChordAt, audioCtx.currentTime));
				nextChordAt += 4.4;
			}
		}, 400);
		logAudio("music-started");
	}
	// Scene ambience: filtered room tone whose brightness/level and detail
	// sounds follow the zone (cafeteria murmur + clinks, office keyboards,
	// night crickets at home, wind and distant cars on the plaza).
	function startAmbience() {
		if (ambientNodes || !audioCtx) return;
		const ctx = audioCtx;
		const nodes = [];
		const src = ctx.createBufferSource();
		src.buffer = noiseBuffer(ctx, 3);
		src.loop = true;
		const filter = ctx.createBiquadFilter();
		filter.type = "lowpass";
		filter.frequency.value = 420;
		const noiseGain = ctx.createGain();
		noiseGain.gain.value = .02;
		src.connect(filter);
		filter.connect(noiseGain);
		noiseGain.connect(ambGain);
		src.start();
		nodes.push(src, filter, noiseGain);
		// Murmur/breathing LFO so the room tone feels alive, not static hiss.
		const lfo = ctx.createOscillator();
		lfo.frequency.value = .13;
		const lfoG = ctx.createGain();
		lfoG.gain.value = .003;
		lfo.connect(lfoG);
		lfoG.connect(noiseGain.gain);
		lfo.start();
		nodes.push(lfo, lfoG);
		const zoneTone = {
			cafeteria: { freq: 520, gain: .028 },
			office: { freq: 340, gain: .018 },
			home: { freq: 240, gain: .014 },
			studio: { freq: 380, gain: .018 },
			plaza: { freq: 420, gain: .024 }
		};
		const tick = () => {
			if (!ambientNodes || !audioCtx) return;
			for (let i = pulseObjs.length - 1; i >= 0; i--) {
			const p = pulseObjs[i];
			const el = performance.now() / 1000 - p.t0;
			if (el > .8) { p.mesh.scale.copy(p.base); pulseObjs.splice(i, 1); }
			else {
				const k = 1 + Math.sin(el / .8 * Math.PI) * .14;
				p.mesh.scale.set(p.base.x * k, p.base.y * (2 - k) * .5 + p.base.y * .5, p.base.z * k);
			}
		}
		const hour = (state.clockMin / 60 % 24 + 24) % 24;
			const night = hour < 6 || hour >= 19;
			const zone = typeof currentZone === "function" ? currentZone() : "home";
			if (zone !== lastAmbZone) {
				lastAmbZone = zone;
				logAudio("ambience:" + zone);
			}
			const zt = zoneTone[zone] || zoneTone.home;
			filter.frequency.setTargetAtTime(night && zone === "home" ? 300 : zt.freq, ctx.currentTime, 1.1);
			noiseGain.gain.setTargetAtTime(zt.gain, ctx.currentTime, 1.1);
			lfo.frequency.setTargetAtTime(zone === "cafeteria" ? .32 : .13, ctx.currentTime, 1);
			const r = Math.random();
			const dlg = !document.getElementById("dialogue")?.classList.contains("hidden");
			if (!dlg) {
				if (zone === "cafeteria") { if (r < .12) clink(); }
				else if (zone === "office" || zone === "studio") { if (r < .12) keyboardClicks(); }
				else if (night && zone === "home") { if (r < .15) cricket(); }
				else if (zone === "plaza") { if (r < .1) distantCar(); }
				else if (r < .06) distantCar();
			}
			ambientTimer = window.setTimeout(tick, 9000 + Math.random() * 9000);
		};
		ambientTimer = window.setTimeout(tick, 700);
		ambientNodes = { stop: () => {
			clearTimeout(ambientTimer);
			nodes.forEach((n) => {
				try { n.stop?.(); } catch {}
				try { n.disconnect(); } catch {}
			});
		} };
		logAudio("ambience-started");
	}
	let lastFootCycle = 0;
	let footAlt = false;
	let wasMoving = false;
	// Surface follows where the hero actually is: rugs at home/studio,
	// office carpet tiles, cafeteria vinyl, plaza paving, street concrete.
	function surfaceAtPlayer() {
		const place = placeAtPlayer();
		if (place === "store") return "tile";
		if (place === "breakfast" || place === "street") return "concrete";
		if (player.pos.z > 8.6) return "concrete";
		let zone = "cafeteria";
		try { zone = currentZone(); } catch {}
		if (zone === "home") return Math.abs(player.pos.x + 33) < 2.6 && Math.abs(player.pos.z) < 2.2 ? "carpet" : "wood";
		if (zone === "office") return "carpet";
		if (zone === "studio") return Math.abs(player.pos.x - 16) < 3.2 && Math.abs(player.pos.z - 2.4) < 2.2 ? "carpet" : "wood";
		if (zone === "cafeteria") return "cafeteria";
		return "concrete";
	}
	// Footsteps v10: each file is three layers baked offline (heel thump =
	// lowpassed pink noise, sole scuff = bandpassed noise as the sole
	// rolls, faint clothing/toe-off), per surface: tile clear but not
	// sharp, cafeteria vinyl soft, concrete gritty, wood hollow, carpet
	// almost silent (file peak -22dB vs -13dB). No sine knock, almost no
	// energy above 4kHz (old tile/concrete files were 41-55% >4kHz, which
	// is why they read as ticks). Playback is quieter too: strength*(.3-.44)
	// *master*sfx slider, so a step peaks around -21dBFS under the voice.
	function playFootstep(strength, opts) {
		if (!settings.sound) return;
		const npc = !!(opts && opts.npc);
		if (!npc) footAlt = !footAlt;
		const left = npc ? Math.random() < .5 : footAlt;
		const surface = (opts && opts.surface) || surfaceAtPlayer();
		const variant = Math.floor(Math.random() * 3);
		const el = stepPool[stepPoolIdx++ % stepPool.length];
		// left/right feet differ slightly; pitch stays near 1 so the thump
		// never turns into a pitched knock.
		const rate = (left ? .97 : 1.02) * (.97 + Math.random() * .06);
		const distGain = npc ? Math.pow(Math.max(0, 1 - (opts.dist || 0) / 9.5), 1.6) : 1;
		const vol = strength * (.3 + Math.random() * .14) * (settings.volume ?? .9)
			* volOf("sfxVolume", .8) * distGain * (left ? .94 : 1);
		if (vol < .004) return;
		el.src = `assets/audio/sfx-step-${surface}-${variant}.mp3`;
		el.volume = Math.min(1, vol);
		el.playbackRate = rate;
		try { el.currentTime = 0; } catch {}
		const pr = el.play();
		if (pr && pr.catch) pr.catch(() => { if (audioCtx) noiseBurst(audioCtx.currentTime, .12, "lowpass", left ? 210 : 260, .06); });
		const place = placeAtPlayer();
		// room reflection: a much quieter, duller repeat indoors only
		if (!npc && audioCtx && (place === "store" || place === "cafeteria" || place === "office")) {
			noiseBurst(audioCtx.currentTime + .09, .07, "lowpass", place === "store" ? 620 : 460, .014);
		}
		footstepLog.push({ surface, place, variant, foot: left ? "L" : "R", npc, rate: +rate.toFixed(3), vol: +vol.toFixed(3), at: Date.now() });
		if (footstepLog.length > 60) footstepLog.shift();
		logAudio(`footstep:${surface}-${variant}:${left ? "L" : "R"}${npc ? ":npc" : ""}`);
		// clothing rustle under about a third of the hero's steps, faint
		if (!npc && Math.random() < .32) playSfxFile("cloth", { vol: .035 + Math.random() * .025, rate: .92 + Math.random() * .18 });
	}
	function maybeFootstep() {
		// player.bob advances with stride frequency, so a step lands each
		// half-cycle exactly when the walk animation plants a foot.
		const cycle = Math.floor((player.bob + Math.PI / 2) / Math.PI);
		if (cycle === lastFootCycle) return;
		lastFootCycle = cycle;
		// faster walk = faster cadence (bob phase), barely louder
		playFootstep(.82 + Math.min(.18, player.speedNow * .035));
	}
	// soft final step when the hero comes to a stop

	function npcStepSound(fig, t) {
		if (!settings.sound || !playing || modalOpen) return;
		const cycle = Math.floor((fig.walkPhase + Math.PI / 2) / Math.PI);
		if (fig.lastStepCycle === cycle) return;
		fig.lastStepCycle = cycle;
		const d = Math.hypot(fig.group.position.x - player.pos.x, fig.group.position.z - player.pos.z);
		if (d > 9.5) return;
		// same surface files as the hero, quieter, steep distance falloff
		playFootstep(.55, { npc: true, dist: d });
	}
	function footstepStop() {
		if (!wasMoving) return;
		wasMoving = false;
		// settling step: softer and a touch slower than a walking step
		playFootstep(.5);
	}
	// Pre-recorded character voices: ttsMP3 AI voices (Umbriel/Zubenelgenubi/Iapetus/Schedar
	// + Aoede/Zephyr) with a young Taiwan Mandarin instruction; one fixed voice per character.
	// Lines without a file yet are subtitle-only (free daily quota); narration is never voiced.
	// Only character dialogue speaks; narration / UI / answer list stay text-only.
	const SPEAKER_NAMES = {
		hero: "你", an: "林小安", hao: "陳志豪", zhe: "阿哲", yun: "小芸",
		lin: "小林", zhou: "周主任", mei: "阿美姊", wu: "老吳", cf: "同事", cm: "同事", chair: "工會幹部（虛構）"
	};
	const voiceAudio = new Audio();
	voiceAudio.preload = "auto";
	voiceAudio.volume = 1;
	voiceAudio.muted = false;
	try { voiceAudio.playsInline = true; voiceAudio.setAttribute("playsinline", ""); } catch {}
	let voiceSpeakingId = null;
	let voiceOnEnd = null;
	let voicePaused = false;
	voiceAudio.addEventListener("playing", () => logAudio("voice-playing:" + (voiceAudio.getAttribute("src") || "")));
	voiceAudio.addEventListener("ended", () => {
		logAudio("voice-ended");
		const cb = voiceOnEnd;
		voiceOnEnd = null;
		voiceSpeakingId = null;
		voicePaused = false;
		if (cb) cb();
	});
	voiceAudio.addEventListener("error", () => {
		logAudio("voice-error:" + (voiceAudio.getAttribute("src") || ""));
		const cb = voiceOnEnd;
		voiceOnEnd = null;
		voiceSpeakingId = null;
		voicePaused = false;
		if (cb) cb();
	});
	function playVoiceFile(file, speakerId, onEnd) {
		voicePrimeToken++;
		stopVoice();
		voicePrimed = true;
		voiceSpeakingId = speakerId;
		voiceOnEnd = onEnd || null;
		voiceAudio.muted = false;
		voiceAudio.volume = Math.max(.05, Math.min(1, (settings.volume ?? .9) * volOf("voiceVolume", .95) * 1.12));
		voiceAudio.src = "assets/voice/" + file;
		logAudio("voice-play:" + file);
		const p = voiceAudio.play();
		if (p && p.catch) p.catch(() => {
			const cb = voiceOnEnd;
			voiceOnEnd = null;
			voiceSpeakingId = null;
			logAudio("voice-blocked");
			if (cb) setTimeout(cb, 600);
		});
	}
	function stopVoice() {
		voicePrimeToken++;
		voiceOnEnd = null;
		voiceSpeakingId = null;
		voicePaused = false;
		try {
			voiceAudio.pause();
			voiceAudio.removeAttribute("src");
			voiceAudio.load();
		} catch {}
	}
	// Pause keeps src/currentTime/onEnd so the line can resume where it stopped
	// (used while a law-tag popover or the handbook is open).
	function pauseVoice() {
		if (voiceAudio.paused || !voiceAudio.getAttribute("src")) return false;
		voiceAudio.pause();
		voicePaused = true;
		return true;
	}
	function resumeVoice() {
		if (!voicePaused) return false;
		voicePaused = false;
		const p = voiceAudio.play();
		if (p && p.catch) p.catch(() => {
			const cb = voiceOnEnd;
			voiceOnEnd = null;
			voiceSpeakingId = null;
			logAudio("voice-blocked");
			if (cb) setTimeout(cb, 600);
		});
		return true;
	}
	// First tap/keypress anywhere unlocks audio (iOS); every button gets a
	// soft UI click once sound is on.
	document.addEventListener("pointerdown", () => unlockAudio(), { capture: true });
	document.addEventListener("touchend", () => unlockAudio(), { capture: true, passive: true });
	document.addEventListener("keydown", () => unlockAudio(), { capture: true });
	document.addEventListener("visibilitychange", () => { if (!document.hidden && settings.sound && audioUnlocked) unlockAudio(); });
	window.addEventListener("pageshow", () => { if (settings.sound && audioUnlocked) unlockAudio(); });
	document.addEventListener("click", (e) => {
		const btn = e.target && e.target.closest && e.target.closest("button");
		// Route start plays the black-box tick and the test button its chime;
		// don't stack the generic click on top of those.
		if (btn && !["route-a", "route-c", "btn-title-sound", "btn-test-sound"].includes(btn.id)) sfx("click");
	}, { capture: true });
	const container = $("#scene");
	const renderer = new three.WebGLRenderer({
		antialias: true,
		preserveDrawingBuffer: true
	});
	renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
	renderer.shadowMap.enabled = true;
	renderer.shadowMap.type = three.PCFSoftShadowMap;
	renderer.shadowMap.autoUpdate = false;
	renderer.shadowMap.needsUpdate = true;
	container.appendChild(renderer.domElement);
	const scene = new three.Scene();
	scene.background = new three.Color(1712691);
	scene.fog = new three.Fog(1712691, 30, 95);
	const camera = new three.PerspectiveCamera(68, 1, .1, 200);
	const hemi = new three.HemisphereLight(0xcfe4ff, 3813926, .9);
	scene.add(hemi);
	const sun = new three.DirectionalLight(0xffe3b3, 1.6);
	sun.castShadow = true;
	sun.shadow.mapSize.set(1024, 1024);
	sun.shadow.bias = -0.0006;
	sun.shadow.normalBias = .03;
	sun.shadow.camera.left = -55;
	sun.shadow.camera.right = 55;
	sun.shadow.camera.top = 35;
	sun.shadow.camera.bottom = -35;
	scene.add(sun);
	scene.add(sun.target);
	const mat = (color, rough = .85, metal = 0) => new three.MeshStandardMaterial({
		color,
		roughness: rough,
		metalness: metal
	});
	const colliders = [];
	const occluders = [];
	function addCollider(x, z, w, d, owner = null) {
		const c = { minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, owner };
		colliders.push(c);
		return c;
	}
	const SHOP_SPOTS = []; // {id,label,x,z,r} filled by enhanceScene
	const envDoors = [];
	const envSway = [];
	const envClouds = [];
	const envSignMats = [];
	const envRoofs = [];
	const envSpotRings = [];
	let envScooterRide = null, envPedestrian = null, envTvTicker = null, envBusCollider = null, envScooterCollider = null;
	const cutawayWalls = [];
	function box(x, y, z, w, h, d, color, collide = false, parent = scene) {
		const m = new three.Mesh(new three.BoxGeometry(w, h, d), mat(color));
		m.position.set(x, y, z);
		m.castShadow = true;
		m.receiveShadow = true;
		parent.add(m);
		if (collide && h > 1.15) occluders.push(m);
		// Only things a person can bump into collide: a sign band / lintel
		// floating above head height must never seal a doorway shut.
		if (collide && y - h / 2 < 1.9) colliders.push({
			minX: x - w / 2,
			maxX: x + w / 2,
			minZ: z - d / 2,
			maxZ: z + d / 2
		});
		return m;
	}
	function cyl(x, y, z, r, h, color, parent = scene) {
		const m = new three.Mesh(new three.CylinderGeometry(r, r, h, 20), mat(color));
		m.position.set(x, y, z);
		m.castShadow = true;
		m.receiveShadow = true;
		parent.add(m);
		return m;
	}
	function textSprite(text, scale = 1, color = "#f5d78a") {
		const c = document.createElement("canvas");
		c.width = 512;
		c.height = 128;
		const g = c.getContext("2d");
		g.fillStyle = "rgba(43,34,22,0.8)";
		g.beginPath();
		g.roundRect(6, 18, 500, 92, 46);
		g.fill();
		g.strokeStyle = "rgba(232,182,76,0.8)";
		g.lineWidth = 4;
		g.stroke();
		g.fillStyle = color;
		g.font = "bold 52px \"Noto Sans TC\",sans-serif";
		g.textAlign = "center";
		g.textBaseline = "middle";
		g.fillText(text, 256, 66);
		const sp = new three.Sprite(new three.SpriteMaterial({
			map: new three.CanvasTexture(c),
			transparent: true,
			depthWrite: false
		}));
		sp.scale.set(3.4 * scale, .85 * scale, 1);
		return sp;
	}
	// Quest marker: a glowing gold disc with a bold glyph and a pointer
	// tip, bobbing above the nameplate. The old marker was a small grey
	// "?" lost inside a wide dark pill -- cheap and invisible.
	function markSprite(glyph, main) {
		const c = document.createElement("canvas");
		c.width = c.height = 256;
		const g = c.getContext("2d");
		const glow = g.createRadialGradient(128, 112, 10, 128, 112, 126);
		glow.addColorStop(0, main ? "rgba(255,205,90,.85)" : "rgba(170,195,235,.55)");
		glow.addColorStop(.55, main ? "rgba(245,180,60,.32)" : "rgba(140,170,220,.2)");
		glow.addColorStop(1, "rgba(245,180,60,0)");
		g.fillStyle = glow;
		g.fillRect(0, 0, 256, 256);
		// pointer tip under the disc
		g.beginPath();
		g.moveTo(106, 176); g.lineTo(150, 176); g.lineTo(128, 226); g.closePath();
		g.fillStyle = main ? "#e8a83c" : "#8fa8c8";
		g.fill();
		g.strokeStyle = "rgba(42,29,4,.9)"; g.lineWidth = 7; g.stroke();
		// disc
		const disc = g.createRadialGradient(104, 84, 12, 128, 112, 82);
		if (main) { disc.addColorStop(0, "#ffeeb8"); disc.addColorStop(.55, "#f5c95c"); disc.addColorStop(1, "#d99426"); }
		else { disc.addColorStop(0, "#eef3fb"); disc.addColorStop(.55, "#b9c9e2"); disc.addColorStop(1, "#7e97ba"); }
		g.beginPath(); g.arc(128, 112, 78, 0, 7);
		g.fillStyle = disc; g.fill();
		g.strokeStyle = main ? "#5a3d08" : "#33415e"; g.lineWidth = 9; g.stroke();
		g.beginPath(); g.arc(128, 112, 64, 0, 7);
		g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 4; g.stroke();
		g.fillStyle = main ? "#4a2f04" : "#24304a";
		g.font = "900 118px \"Noto Sans TC\",sans-serif";
		g.textAlign = "center"; g.textBaseline = "middle";
		g.fillText(glyph, 128, 118);
		const sp = new three.Sprite(new three.SpriteMaterial({
			map: new three.CanvasTexture(c), transparent: true, depthWrite: false
		}));
		const sc = main ? .56 : .44;
		sp.scale.set(sc, sc, 1);
		sp.renderOrder = 12;
		sp.userData.baseScale = sc;
		sp.userData.baseScaleX = sc; sp.userData.baseScaleY = sc;
		return sp;
	}
	// Emotion bubble: a small cream thought bubble with an emoji at the
	// side of the head -- how this neighbour feels right now, readable
	// before you talk. (AC standard B: NPCs are living neighbours.)
	const NPC_EMOTION = { an: "😟", hao: "🥱", mei: "🍲", wu: "🚶", zhe: "💻", yun: "🌱",
		lin: "📱", chair: "🙂", tychair: "🤔", zhou: "📊", cf: "💬", cm: "💬" };
	function emotionSprite(emoji) {
		const c = document.createElement("canvas");
		c.width = c.height = 192;
		const g = c.getContext("2d");
		g.fillStyle = "rgba(255,248,234,.96)";
		g.strokeStyle = "rgba(180,140,70,.85)"; g.lineWidth = 6;
		g.beginPath(); g.arc(96, 84, 66, 0, 7); g.fill(); g.stroke();
		g.beginPath(); g.arc(58, 146, 15, 0, 7); g.fill(); g.stroke();
		g.beginPath(); g.arc(38, 168, 9, 0, 7); g.fill(); g.stroke();
		g.font = "72px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
		g.fillText(emoji, 96, 90);
		const sp = new three.Sprite(new three.SpriteMaterial({
			map: new three.CanvasTexture(c), transparent: true, depthWrite: false
		}));
		sp.scale.set(.44, .44, 1);
		sp.renderOrder = 11;
		sp.userData.baseScale = .44;
		sp.userData.baseScaleX = .44; sp.userData.baseScaleY = .44;
		return sp;
	}
	// Concern bubble: the worry itself, in words, above the head --
	// no expression-reading step; you see what he fears, then talk.
	const NPC_CONCERN_BUBBLE = { an: "😟 怕被貼標籤", hao: "🥱 夜班去不了", lin: "🤔 證書還沒下？",
		mei: "🍲 餐廳走不開", wu: "🚶 只想平安", zhe: "💻 累到撐不住" };
	function concernSprite(text) {
		const c = document.createElement("canvas");
		c.width = 512; c.height = 160;
		const g = c.getContext("2d");
		g.fillStyle = "rgba(255,248,234,.97)";
		g.strokeStyle = "rgba(180,140,70,.9)"; g.lineWidth = 7;
		g.beginPath(); g.roundRect(14, 14, 484, 104, 52); g.fill(); g.stroke();
		g.beginPath(); g.arc(150, 138, 13, 0, 7); g.fill(); g.stroke();
		g.fillStyle = "#3a2c14"; g.font = "bold 52px 'Noto Sans TC',sans-serif";
		g.textAlign = "center"; g.textBaseline = "middle";
		g.fillText(text, 256, 68);
		const sp = new three.Sprite(new three.SpriteMaterial({
			map: new three.CanvasTexture(c), transparent: true, depthWrite: false
		}));
		// fixed wide-short ratio; the pulse loop must scale X and Y
		// separately or this becomes a giant square (owner screenshot)
		sp.scale.set(1.24, .39, 1);
		sp.renderOrder = 11;
		sp.userData.baseScale = 1.24;
		sp.userData.baseScaleX = 1.24; sp.userData.baseScaleY = .39;
		return sp;
	}
	function poster(x, y, z, text, bg = "#1d2740", fg = "#f5d78a", w = 2.4, h = 1.5) {
		const c = document.createElement("canvas");
		c.width = 512;
		c.height = 320;
		const g = c.getContext("2d");
		g.fillStyle = bg;
		g.fillRect(0, 0, 512, 320);
		g.strokeStyle = fg;
		g.lineWidth = 10;
		g.strokeRect(18, 18, 476, 284);
		g.fillStyle = fg;
		g.textAlign = "center";
		const lines = text.split("\n");
		g.font = "bold 72px \"Noto Sans TC\",sans-serif";
		lines.forEach((ln, i) => g.fillText(ln, 256, 130 + i * 92));
		const m = new three.Mesh(new three.PlaneGeometry(w, h), new three.MeshStandardMaterial({
			map: new three.CanvasTexture(c),
			roughness: .9
		}));
		m.position.set(x, y, z);
		scene.add(m);
		return m;
	}
	const ZONE_X = {
		home: -34,
		office: -17,
		cafeteria: 0,
		studio: 17,
		plaza: 34
	};
	const ZONE_FLOOR = {
		home: 9072466,
		office: 6122106,
		cafeteria: 0x9a7d5f,
		studio: 6255203,
		plaza: 7174762
	};
	let _windowViewTex = null;
	function windowViewTex() {
		if (_windowViewTex) return _windowViewTex;
		const c = document.createElement("canvas");
		c.width = 512; c.height = 340;
		const g = c.getContext("2d");
		const sky = g.createLinearGradient(0, 0, 0, 340);
		sky.addColorStop(0, "#7fb2dd"); sky.addColorStop(.62, "#cfe4f2"); sky.addColorStop(1, "#f2dfba");
		g.fillStyle = sky; g.fillRect(0, 0, 512, 340);
		// Huoyan Mountain red ridge
		g.fillStyle = "#9a5a3c";
		g.beginPath(); g.moveTo(0, 268);
		[[60, 218], [120, 244], [185, 196], [250, 238], [320, 210], [400, 248], [512, 226]].forEach(([x, y]) => g.lineTo(x, y));
		g.lineTo(512, 340); g.lineTo(0, 340); g.closePath(); g.fill();
		g.fillStyle = "#5a7a4a"; g.fillRect(0, 292, 512, 48);
		// green-wall factory strip
		g.fillStyle = "#9aa0a8"; g.fillRect(18, 238, 210, 58);
		g.fillStyle = "#4c8a4a"; g.fillRect(18, 256, 210, 40);
		g.fillStyle = "#1450a0"; g.font = "bold 21px 'Noto Sans TC',sans-serif"; g.textAlign = "center";
		g.fillText("沒光科技 Monkey Tech", 123, 252);
		// ferris wheel
		g.strokeStyle = "#eef4fa"; g.lineWidth = 5;
		g.beginPath(); g.arc(408, 150, 88, 0, Math.PI * 2); g.stroke();
		g.lineWidth = 3;
		for (let i = 0; i < 8; i++) {
			const a = i / 8 * Math.PI * 2;
			g.beginPath(); g.moveTo(408, 150);
			g.lineTo(408 + Math.cos(a) * 88, 150 + Math.sin(a) * 88); g.stroke();
			g.fillStyle = ["#e8b64c", "#7ed491", "#64b5f6", "#f28a7a"][i % 4];
			g.fillRect(408 + Math.cos(a) * 88 - 9, 150 + Math.sin(a) * 88 - 4, 18, 20);
		}
		g.strokeStyle = "#dfe8f2"; g.lineWidth = 6;
		g.beginPath(); g.moveTo(408, 150); g.lineTo(368, 300); g.moveTo(408, 150); g.lineTo(448, 300); g.stroke();
		_windowViewTex = new three.CanvasTexture(c);
		_windowViewTex.colorSpace = three.SRGBColorSpace;
		return _windowViewTex;
	}
	function buildWorld() {
		const ground = new three.Mesh(new three.PlaneGeometry(110, 46), mat(3752527, 1));
		ground.rotation.x = -Math.PI / 2;
		ground.position.set(0, -.02, 2);
		ground.receiveShadow = true;
		scene.add(ground);
		box(0, .02, 11.5, 92, .05, 5, 8221798);
		Object.keys(ZONE_X).forEach((zone) => {
			const cx = ZONE_X[zone];
			box(cx, .03, 0, 15.4, .07, 16.4, ZONE_FLOOR[zone]);
			if (zone !== "plaza") {
				box(cx, 2.1, -8, 15.4, 4.2, .35, 0xd8cfbc, true);
				const wallL = box(cx - 7.7, 2.1, -2, .35, 4.2, 12, 0xcabfa8, true);
				const wallR = box(cx + 7.7, 2.1, -2, .35, 4.2, 12, 0xcabfa8, true);
				const wallF1 = box(cx - 5.2, 2.1, 8, 5, 4.2, .35, 0xd8cfbc, true);
				const wallF2 = box(cx + 5.2, 2.1, 8, 5, 4.2, .35, 0xd8cfbc, true);
				const wallF3 = box(cx, 3.8, 8, 5.4, .8, .35, 0xd8cfbc);
				for (const [mesh, side] of [[wallL, "left"], [wallR, "right"], [wallF1, "front"], [wallF2, "front"], [wallF3, "front"]]) {
					mesh.material.transparent = true;
					cutawayWalls.push({ mesh, cx, side });
				}
				for (const dx of [
					-4.5,
					0,
					4.5
				]) {
					const win = new three.Mesh(new three.PlaneGeometry(2.6, 1.7), new three.MeshStandardMaterial({
						map: windowViewTex(),
						emissive: 0xffffff,
						emissiveMap: windowViewTex(),
						emissiveIntensity: .5,
						roughness: .35
					}));
					win.position.set(cx + dx, 2.6, -7.8);
					scene.add(win);
				}
				const ceiling = box(cx, 4.35, 0, 15.4, .25, 16.4, 0xe8e0cc);
				ceiling.castShadow = false;
				ceiling.receiveShadow = false;
				ceiling.visible = false; // cutaway: never block the follow camera
				const lamp = new three.PointLight(0xffd9a0, 26, 19, 1.7);
				lamp.position.set(cx, 3.6, 0);
				scene.add(lamp);
				cyl(cx, 4.05, 0, .55, .12, 0xf5d78a);
			}
			const sign = textSprite(ZONE_LABELS[zone], 1.15);
			sign.position.set(cx, 4.7, zone === "plaza" ? -6 : 8.4);
			scene.add(sign);
		});
		const hx = ZONE_X.home;
		box(hx - 4.5, .35, -5.5, 3.4, .7, 5.4, 8032176, true);
		box(hx - 4.5, .78, -7.6, 2.6, .25, 1.1, 0xf2ead8);
		box(hx - 4.5, .72, -4.2, 3.2, .18, 2.6, 0xe8b64c);
		box(hx - 1.6, .45, -7.2, 1, .9, .9, 7033144, true);
		const alarm = box(hx - 1.6, 1.08, -7.2, .55, .32, .2, 2238522);
		alarm.material.emissive = new three.Color(0xe8b64c);
		alarm.material.emissiveIntensity = .7;
		box(hx + 4.6, .75, -6.4, 3.6, .12, 1.5, 7033144, true);
		box(hx + 4.6, 1.25, -6.9, 1.5, .95, .08, 1844278);
		box(hx + 4.6, .4, -4.9, .9, .8, .9, 4477035, true);
		box(hx + 5.8, 1.15, 7.6, 1.7, 2.3, .18, 8149558, true);
		box(hx + 1, .06, 0, 5, .04, 4, 0xa35d4e);
		cyl(hx - 6.4, .5, 5.5, .45, 1, 0x9a5b43);
		const plant = new three.Mesh(new three.SphereGeometry(.85, 14, 12), mat(5143882));
		plant.position.set(hx - 6.4, 1.7, 5.5);
		plant.castShadow = true;
		scene.add(plant);
		poster(hx, 2.5, -7.78, "微光\n成炬");
		const ox = ZONE_X.office;
		box(ox - 6.2, 1.05, 6.6, .7, 2.1, .5, 2898514, true);
		const clockLight = box(ox - 6.2, 1.75, 6.32, .4, .3, .05, 6936972);
		clockLight.material.emissive = new three.Color(3055191);
		for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) {
			const dx = ox - 4.6 + i * 4.6, dz = -4.6 + r * 5.4;
			box(dx, .75, dz, 3.4, .12, 1.6, 0xd9dde2, true);
			box(dx - .8, 1.3, dz - .45, 1.35, .85, .07, 1317932);
			box(dx + .9, 1.3, dz - .45, 1.35, .85, .07, 1845828);
			box(dx, .4, dz + 1.35, .85, .8, .85, 3359070, true);
		}
		poster(ox + 4.8, 2.6, -7.78, "專案\n節點", "#24304a", "#cfe0f5", 2, 1.3);
		poster(ox - 4.8, 3.1, -7.78, "沒光科技", "#20304a", "#f5d78a", 3.2, .9);
		const cx2 = ZONE_X.cafeteria;
		box(cx2, .95, -6.6, 11, 1.1, 1.6, 0xb08a5e, true);
		for (const [dx, dz] of [
			[-4.4, -1.5],
			[0, -1.5],
			[4.4, -1.5],
			[-2.2, 3.4],
			[2.2, 3.4]
		]) {
			cyl(cx2 + dx, .75, dz, 1.15, .1, 0xe6dcc4);
			cyl(cx2 + dx, .37, dz, .12, .74, 7033144);
			colliders.push({
				minX: cx2 + dx - .88,
				maxX: cx2 + dx + .88,
				minZ: dz - .88,
				maxZ: dz + .88
			});
			cyl(cx2 + dx - .4, .88, dz + .3, .22, .12, 0xf2ead8);
		}
		poster(cx2 - 4.8, 2.6, -7.78, "先吃飽\n再想", "#4a2f24", "#f5d7a0", 2, 1.3);
		const sx = ZONE_X.studio;
		box(sx - 3.4, .75, -5.6, 5.4, .12, 1.8, 9072466, true);
		box(sx - 4.6, 1.35, -6.1, 1.6, 1, .08, 1056812);
		box(sx - 1.9, 1.35, -6.1, 1.6, 1, .08, 1321018);
		box(sx + 3.8, .75, -5.6, 3.6, .12, 1.8, 9072466, true);
		box(sx + 3.8, 1.35, -6.1, 1.6, 1, .08, 1056812);
		for (let i = 0; i < 5; i++) box(sx - 5.6 + i * .75, .95, -4.9, .55, .28, .4, [
			0xd9d2c0,
			0xc9d6e8,
			0xe8d9b0
		][i % 3]);
		const board = box(sx, 2.1, -7.75, 6.4, 2.4, .1, 0xf4f1e6);
		board.castShadow = false;
		poster(sx, 2.1, -7.68, "事實・主張・待證\n先聽完，再回應", "#f4f1e6", "#24304a", 5.6, 2);
		box(sx - 4.8, .55, 3.6, 3.6, 1.1, 1.5, 6126184, true);
		box(sx + 4.75, .9, 3.5, 2.5, 1.8, .5, 7033144, true);
		const px = ZONE_X.plaza;
		box(px, 1.5, -5.5, 5.4, 3, .25, 6113843, true);
		poster(px, 1.7, -5.34, "公開資訊\n查證優先", "#20304a", "#f5d78a", 4.6, 2.4);
		poster(px - 5.6, 2.2, -5.34, "協議公開了嗎？\n會員都在問", "#f4efe4", "#24304a", 1.9, 1.2);
		for (const [dx, dz, ry, txt] of [[-3.4, -3.2, .3, "公開協議"], [3.6, -3.4, -.25, "還沒追認"], [4.6, -.6, -.6, "把話說清楚"]]) {
			const stick = cyl(px + dx, .55, dz, .03, 1.1, 0x8a6a44);
			stick.rotation.z = ry * .3;
			const board = poster(px + dx, 1.45, dz, txt, "#f4efe4", "#24304a", 1.35, .62);
			board.rotation.y = ry;
			board.rotation.z = ry * .18;
		}
		for (const [dx, dz] of [
			[-5.6, -3],
			[5.6, -3],
			[-5.6, 4.5],
			[5.6, 4.5]
		]) {
			cyl(px + dx, 1.1, dz, .22, 2.2, 7031342);
			const crown = new three.Mesh(new three.SphereGeometry(1.5, 16, 12), mat(5143882));
			crown.position.set(px + dx, 3.1, dz);
			crown.castShadow = true;
			scene.add(crown);
			colliders.push({
				minX: px + dx - .28,
				maxX: px + dx + .28,
				minZ: dz - .28,
				maxZ: dz + .28
			});
		}
		for (const dx of [-3, 3]) {
			box(px + dx, .55, 1.8, 2.8, .18, .8, 9072466, true);
			cyl(px + dx * 1.9, 1.7, 6.8, .09, 3.4, 3752527);
			const bulb = new three.Mesh(new three.SphereGeometry(.28, 14, 12), new three.MeshStandardMaterial({
				color: 0xffe3b3,
				emissive: 0xffc46b,
				emissiveIntensity: 1.6
			}));
			bulb.position.set(px + dx * 1.9, 3.55, 6.8);
			scene.add(bulb);
			const pl = new three.PointLight(0xffd9a0, 10, 13, 1.9);
			pl.position.copy(bulb.position);
			scene.add(pl);
		}
		for (let i = 0; i < 14; i++) {
			const bx = -52 + i * 8 + i % 3, bh = 7 + i * 37 % 11;
			if (bx > 2 && bx < 44) continue; // keep the ferris-wheel skyline open
			const b = box(bx, bh / 2, -24 - i % 4 * 3, 5.5, bh, 5, 2305086);
			b.castShadow = false;
		}
	}
	buildWorld();
	const motes = (() => {
		const n = 260;
		const pos = new Float32Array(n * 3);
		for (let i = 0; i < n; i++) {
			pos[i * 3] = -44 + Math.random() * 88;
			pos[i * 3 + 1] = .4 + Math.random() * 4.2;
			pos[i * 3 + 2] = -8 + Math.random() * 20;
		}
		const geo = new three.BufferGeometry();
		geo.setAttribute("position", new three.BufferAttribute(pos, 3));
		const pts = new three.Points(geo, new three.PointsMaterial({
			color: 0xf5d78a,
			size: .055,
			transparent: true,
			opacity: .65,
			depthWrite: false
		}));
		scene.add(pts);
		return pts;
	})();
	const npcFigures = /* @__PURE__ */ new Map();
	const allFigures = /* @__PURE__ */ new Map();
	// Placements audited against the Blender + base scenery: an/hao sit
	// on the north chairs of the south round tables, zhe/yun sit at
	// their studio desks, chair stands beside (not inside) the relay
	// desk, cf clear of the proxy table, mei/wu patrol clear lanes.
	const NPC_POS = {
		an: [-2.2, 1.78],
		hao: [2.2, 1.78],
		zhou: [-20.6, 3.4],
		zhe: [13.6, -3.9],
		yun: [20.8, -3.9],
		wu: [30.5, 1.2],
		mei: [0, -5.15],
		lin: [-13.6, 3.3],
		chair: [39.6, -1.2],
		tychair: [19.2, 1.8],
		cf: [30.2, -1.1],
		cm: [-15.4, -0.6]
	};
	// Clear standing spots for auto-walk / quest navigation (the NPC
	// centre itself is often a chair or behind a counter).
	const NPC_APPROACH = {
		an: [-2.2, 0.55], hao: [2.2, 0.55], mei: [0, -3.05],
		lin: [-13.6, 4.55], zhe: [13.6, -2.55], yun: [20.8, -2.55],
		wu: [30.9, 2.75], chair: [39.6, 0.15]
	};
	const FIGURE_STYLE = {
		hero: { skin: 0xf2c9a4, hair: 0x2b2118, hairStyle: "short", top: 0x2e5a8a, inner: 0xf4efe4, pants: 0x33415e, height: 1.0, build: 1.0, lanyard: true, backpack: 0x2f3e57, heroDetail: true },
		an: { skin: 0xf6d7b8, hair: 0x3a2a1c, hairStyle: "bun", top: 0x8fb8d9, pants: 0x4a4a5e, height: .96, build: .92 },
		hao: { skin: 0xe0ac82, hair: 0x1e1a16, hairStyle: "short", top: 0xe0b06a, pants: 0x3c4658, height: 1.02, build: 1.08, glasses: true },
		zhou: { skin: 0xe8b98f, hair: 0x4a4038, hairStyle: "side", top: 0x8a94a8, inner: 0xe8ecf2, pants: 0x2e3444, height: 1.0, build: 1.05, tie: true },
		zhe: { skin: 0xf2c9a4, hair: 0x241c14, hairStyle: "messy", top: 0x7fae8a, pants: 0x3a3f4a, height: .99, build: .95, glasses: true, phone: true, vest: 0xf4f1e6 },
		yun: { skin: 0xf6d7b8, hair: 0x4a2c1c, hairStyle: "ponytail", top: 0xe3a3c2, pants: 0x5e4a6a, height: .97, build: .9, scarf: 0xf5d78a },
		wu: { skin: 0xc98d64, hair: 0x8a8578, hairStyle: "cap", top: 0xb0a58a, pants: 0x4c4a42, height: .95, build: 1.02, capColor: 0x44553c },
		mei: { skin: 0xe8b98f, hair: 0x33241a, hairStyle: "cap", top: 0xd98a76, pants: 0x5e4638, height: .94, build: 1.06, capColor: 0xf4efe4, apron: true },
		lin: { skin: 0xf2c9a4, hair: 0x1e1a16, hairStyle: "short", top: 0xaa98dd, pants: 0x3c4658, height: .98, build: .9, phone: true, backpack: 0x44557a },
		cf: { skin: 0xf6d7b8, hair: 0x2b2118, hairStyle: "bob", top: 0x8fc7ae, pants: 0x46525e, height: .96, build: .92, glasses: true },
		cm: { skin: 0xe0ac82, hair: 0x241c14, hairStyle: "side", top: 0xbc7a68, pants: 0x3a3f4a, height: 1.01, build: 1.04 },
		chair: { skin: 0xe8b98f, hair: 0xf2f2ee, hairStyle: "side", top: 0x9fc4e8, inner: 0xdcecf8, pants: 0x2e3444, height: 1.0, build: 1.22, belly: true, vest: 0x24304a },
		tychair: { skin: 0x9a6a44, hair: 0x1e1a16, hairStyle: "short", top: 0x3c5a78, pants: 0x2e3444, height: 1.02, build: .86, glasses: true, silverGlasses: true }
	};
	function buildFigure(id, label) {
		const st = FIGURE_STYLE[id];
		const g = new three.Group();
		const skinM = mat(st.skin, .6);
		const topM = mat(st.top, .85);
		const pantsM = mat(st.pants, .9);
		const hairM = mat(st.hair, .95);
		const mk = (geo, m, x, y, z, parent) => {
			const mesh = new three.Mesh(geo, m);
			mesh.position.set(x, y, z);
			mesh.castShadow = true;
			(parent || g).add(mesh);
			return mesh;
		};
		// legs with hip + knee pivots: thigh, shin and shoe are separate
		// segments, so a seated figure bends at the knee and the shoe
		// rests flat on the floor instead of the whole leg spearing
		// forward into the table (the old "no feet / sitting on the
		// floor" look).
		const legs = {}, knees = {};
		for (const side of [-1, 1]) {
			const hip = new three.Group();
			hip.position.set(side * .155, .96, 0);
			g.add(hip);
			mk(new three.CapsuleGeometry(.118, .22, 4, 10), pantsM, 0, -.22, 0, hip);
			const knee = new three.Group();
			knee.position.set(0, -.44, 0);
			hip.add(knee);
			mk(new three.CapsuleGeometry(.094, .26, 4, 10), pantsM, 0, -.23, 0, knee);
			// shoe with a pale sole so the foot reads against the floor
			mk(new three.BoxGeometry(.165, .085, .31), mat(0x23262e, .65), 0, -.455, .055, knee);
			mk(new three.BoxGeometry(.175, .032, .325), mat(0xe8e2d4, .8), 0, -.5, .055, knee);
			legs[side < 0 ? "L" : "R"] = hip;
			knees[side < 0 ? "L" : "R"] = knee;
		}
		// torso
		const torso = new three.Group();
		torso.position.y = .96;
		g.add(torso);
		const chest = mk(new three.CapsuleGeometry(.3, .48, 6, 16), topM, 0, .34, 0, torso);
		chest.scale.set(1.2 * st.build, 1, .88);
		if (st.inner) {
			const inner = mk(new three.BoxGeometry(.3, .52, .05), mat(st.inner, .9), 0, .36, .235, torso);
			inner.rotation.x = .06;
		}
		if (st.belly) {
			const belly = mk(new three.SphereGeometry(.34, 18, 14), topM, 0, .16, .14, torso);
			belly.scale.set(1.05, .95, .95);
		}
		if (st.vest) {
			for (const side of [-1, 1]) {
				const panel = mk(new three.BoxGeometry(.24, .62, .05), mat(st.vest, .85), side * .2, .34, .27, torso);
				panel.rotation.y = side * -.18;
			}
			mk(new three.BoxGeometry(.16, .12, .02), mat(0xe8b64c, .7), -.2, .52, .31, torso);
		}
		if (st.apron) mk(new three.BoxGeometry(.52, .8, .05), mat(0xf4efe4, .95), 0, .12, .26, torso);
		if (st.tie) mk(new three.BoxGeometry(.09, .42, .03), mat(0x7a2e3a, .8), 0, .4, .27, torso);
		if (st.lanyard) {
			const loop = mk(new three.TorusGeometry(.13, .016, 8, 22), mat(0xe8b64c, .65), 0, .68, .03, torso);
			loop.rotation.x = Math.PI / 2.35;
			mk(new three.BoxGeometry(.04, .36, .02), mat(0xe8b64c, .65), -.075, .44, .275, torso).rotation.z = .17;
			mk(new three.BoxGeometry(.04, .36, .02), mat(0xe8b64c, .65), .075, .44, .275, torso).rotation.z = -.17;
			mk(new three.BoxGeometry(.17, .24, .018), mat(0xf7f3e8, .55), 0, .17, .285, torso);   // ID card
			mk(new three.BoxGeometry(.17, .05, .02), mat(0xe8b64c, .55), 0, .265, .288, torso);  // card header
			mk(new three.BoxGeometry(.07, .09, .02), mat(0x9fc4e8, .5), -.035, .17, .29, torso);  // photo
			mk(new three.BoxGeometry(.06, .018, .02), mat(0x5a6474, .6), .04, .2, .29, torso);
			mk(new three.BoxGeometry(.06, .018, .02), mat(0x5a6474, .6), .04, .16, .29, torso);
		}
		if (st.backpack) {
			const bpM = mat(st.backpack, .92), bpDark = mat(0x222d40, .92);
			const pack = mk(new three.BoxGeometry(.46, .6, .24), bpM, 0, .34, -.35, torso);
			pack.rotation.x = .05;
			mk(new three.BoxGeometry(.48, .16, .26), bpDark, 0, .6, -.35, torso);          // top flap
			mk(new three.BoxGeometry(.32, .3, .07), bpDark, 0, .24, -.49, torso);           // front pocket
			mk(new three.BoxGeometry(.34, .035, .02), mat(0xe8b64c, .6), 0, .42, -.5, torso); // zipper line
			mk(new three.BoxGeometry(.05, .2, .02), mat(0xf5d78a, .7), 0, .3, -.535, torso);  // reflective strip
			const bottle = mk(new three.CylinderGeometry(.055, .055, .24, 12), mat(0x7ab8d9, .35), .29, .3, -.38, torso);
			bottle.rotation.z = .06;
			mk(new three.CylinderGeometry(.03, .03, .05, 10), mat(0x2e5a8a, .6), .285, .44, -.38, torso);
			// shoulder straps: over the shoulders and down the chest, so
			// the pack reads from the front and the back alike
			for (const side of [-1, 1]) {
				const strapTop = mk(new three.BoxGeometry(.11, .05, .42), bpDark, side * .21, .68, -.08, torso);
				strapTop.rotation.x = .18;
				const strapFront = mk(new three.BoxGeometry(.11, .44, .035), bpDark, side * .21, .42, .265, torso);
				strapFront.rotation.x = .05;
				mk(new three.BoxGeometry(.12, .07, .04), mat(0xe8b64c, .55), side * .21, .2, .28, torso); // buckle
			}
		}
		if (st.heroDetail) {
			// shirt collar, placket buttons, belt: the back view is no
			// longer a plain blue capsule
			const collar = mk(new three.TorusGeometry(.145, .045, 8, 20), mat(0x24466a, .85), 0, .72, 0, torso);
			collar.rotation.x = Math.PI / 2.1;
			mk(new three.BoxGeometry(.05, .5, .02), mat(0x24466a, .85), 0, .36, .262, torso);
			for (let i = 0; i < 3; i++) mk(new three.SphereGeometry(.018, 8, 8), mat(0xf4efe4, .5), 0, .52 - i * .16, .278, torso);
			mk(new three.BoxGeometry(.56, .09, .44), mat(0x2a2d34, .8), 0, -.02, 0, torso);   // belt
			mk(new three.BoxGeometry(.11, .06, .02), mat(0xe8b64c, .45), 0, -.02, .23, torso); // buckle
		}
		if (st.scarf) {
			const sc = mk(new three.TorusGeometry(.19, .07, 10, 20), mat(st.scarf, .95), 0, .68, 0, torso);
			sc.rotation.x = Math.PI / 2.15;
		}
		// arms with shoulder pivots
		const arms = {};
		for (const side of [-1, 1]) {
			const sh = new three.Group();
			sh.position.set(side * .4 * st.build, .58, 0);
			sh.rotation.z = side * .13;
			torso.add(sh);
			mk(new three.CapsuleGeometry(.105, .24, 4, 10), topM, 0, -.17, 0, sh);
			if (st.heroDetail) mk(new three.CylinderGeometry(.112, .118, .09, 14), mat(0x24466a, .85), 0, -.33, 0, sh);
			mk(new three.CapsuleGeometry(.08, .26, 4, 10), skinM, 0, -.46, 0, sh);
			mk(new three.SphereGeometry(.085, 12, 10), skinM, 0, -.66, 0, sh);
			arms[side < 0 ? "L" : "R"] = sh;
		}
		if (st.phone) {
			const ph = mk(new three.BoxGeometry(.15, .27, .03), mat(0x14181f, .35, .4), 0, -.7, .1, arms.R);
			ph.rotation.x = -.5;
			const scr = mk(new three.BoxGeometry(.125, .23, .012), new three.MeshStandardMaterial({ color: 0xbfe0f5, emissive: 0x8fc4e8, emissiveIntensity: .9 }), 0, -.7, .12, arms.R);
			scr.rotation.x = -.5;
		}
		// head with face
		const head = new three.Group();
		head.position.y = 1.66;
		g.add(head);
		mk(new three.CylinderGeometry(.09, .1, .16, 12), skinM, 0, -.04, 0, head);
		const skull = mk(new three.SphereGeometry(.285, 24, 18), skinM, 0, .2, 0, head);
		skull.scale.set(1.0, 1.02, 1.0);
		for (const side of [-1, 1]) mk(new three.SphereGeometry(.055, 10, 8), skinM, side * .25, .2, 0, head);
		const eyes = {};
		const brows = {};
		for (const side of [-1, 1]) {
			const white = mk(new three.SphereGeometry(.047, 12, 10), mat(0xffffff, .35), side * .093, .245, .225, head);
			white.scale.set(1, 1.15, .55);
			const pupil = mk(new three.SphereGeometry(.023, 10, 8), mat(0x1c1410, .3), side * .093, .25, .258, head);
			pupil.scale.z = .5;
			const brow = mk(new three.BoxGeometry(.095, .02, .02), hairM, side * .095, .345, .24, head);
			brow.rotation.z = side * -.1;
			brows[side < 0 ? "L" : "R"] = brow;
			const cheek = mk(new three.SphereGeometry(.06, 10, 8), new three.MeshStandardMaterial({ color: 0xf0a184, roughness: .9, transparent: true, opacity: .55 }), side * .165, .125, .21, head);
			cheek.scale.set(1, .7, .4);
			cheek.castShadow = false;
			eyes[side < 0 ? "L" : "R"] = white;
			eyes[side < 0 ? "pL" : "pR"] = pupil;
		}
		const nose = mk(new three.SphereGeometry(.034, 10, 8), skinM, 0, .175, .262, head);
		nose.scale.set(.8, 1.1, .8);
		const mouth = mk(new three.SphereGeometry(.052, 12, 10), mat(0x8a4438, .6), 0, .085, .238, head);
		mouth.scale.set(1.05, .42, .45);
		if (st.glasses) {
			for (const side of [-1, 1]) {
				const lens = mk(new three.TorusGeometry(.078, .013, 8, 22), mat(st.silverGlasses ? 0xc8ccd4 : 0x22262e, .3, .7), side * .093, .245, .255, head);
				lens.castShadow = false;
				mk(new three.BoxGeometry(.02, .02, .2), mat(0x22262e, .4, .4), side * .175, .27, .15, head);
			}
			mk(new three.BoxGeometry(.05, .018, .018), mat(0x22262e, .4, .4), 0, .265, .26, head);
		}
		// hair styles
		const hairCap = (r, tilt, y) => {
			const h = mk(new three.SphereGeometry(r, 22, 14, 0, Math.PI * 2, 0, Math.PI * .58), hairM, 0, y, -.015, head);
			h.rotation.x = tilt;
			h.scale.set(.97, 1.02, 1);
			return h;
		};
		if (st.hairStyle === "short") hairCap(.288, -.32, .235);
		else if (st.hairStyle === "messy") {
			hairCap(.295, -.2, .25);
			for (let i = 0; i < 5; i++) {
				const spike = mk(new three.ConeGeometry(.055, .16, 8), hairM, -.14 + i * .07, .5, -.02 + (i % 2) * .05, head);
				spike.rotation.z = -.35 + i * .17;
			}
		} else if (st.hairStyle === "side") {
			hairCap(.288, -.45, .25);
			mk(new three.BoxGeometry(.3, .07, .1), hairM, .05, .44, .16, head).rotation.z = -.12;
		} else if (st.hairStyle === "bun") {
			hairCap(.29, -.3, .24);
			mk(new three.SphereGeometry(.13, 14, 12), hairM, 0, .5, -.17, head);
			mk(new three.BoxGeometry(.4, .42, .12), hairM, 0, .08, -.24, head);
		} else if (st.hairStyle === "ponytail") {
			hairCap(.29, -.3, .24);
			const tail = mk(new three.CapsuleGeometry(.085, .42, 4, 10), hairM, 0, .12, -.3, head);
			tail.rotation.x = .22;
		} else if (st.hairStyle === "bob") {
			hairCap(.3, -.18, .23);
			for (const side of [-1, 1]) mk(new three.BoxGeometry(.1, .44, .34), hairM, side * .26, .08, -.02, head);
			mk(new three.BoxGeometry(.46, .4, .1), hairM, 0, .1, -.25, head);
		} else if (st.hairStyle === "cap") {
			hairCap(.29, -.35, .23);
			const capM = mat(st.capColor || 0x44553c, .9);
			mk(new three.CylinderGeometry(.285, .3, .15, 20), capM, 0, .44, 0, head);
			mk(new three.BoxGeometry(.36, .035, .26), capM, 0, .385, .36, head);
		}
		// soft contact shadow so feet sit on the ground, not float
		const contact = new three.Mesh(new three.CircleGeometry(.42, 24),
			new three.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .28, depthWrite: false }));
		contact.rotation.x = -Math.PI / 2;
		contact.position.y = .025;
		contact.renderOrder = 1;
		g.add(contact);
		g.scale.setScalar(st.height);
		if (label) {
			const sp = textSprite(label, .34, "#ffffff");
			sp.position.y = 2.26;
			g.add(sp);
		}
		scene.add(g);
		const fig = {
			id, group: g, head, torso, mouth, eyes, brows,
			armL: arms.L, armR: arms.R, legL: legs.L, legR: legs.R, kneeL: knees.L, kneeR: knees.R,
			phase: Math.random() * 6.28, heading: 0, targetHeading: 0, walkPhase: 0
		};
		allFigures.set(id, fig);
		return fig;
	}
	NPCS.forEach((npc) => {
		const [x, z] = NPC_POS[npc.id];
		const fig = buildFigure(npc.id, npc.name);
		fig.group.position.set(x, 0, z);
		fig.baseX = x;
		fig.baseZ = z;
		npcFigures.set(npc.id, fig);
		// patrolling NPCs (mei/wu) get no static collider: it would
		// linger as an invisible obstacle at their start point
		if (npc.id !== "mei" && npc.id !== "wu") addCollider(x, z, .84, .84, npc.id);
	});
	// seated NPCs: on their chairs, facing the table / desk
	for (const [id, heading] of [["an", 0], ["hao", 0], ["zhe", Math.PI], ["yun", Math.PI]]) {
		const fig = npcFigures.get(id);
		fig.seated = true;
		fig.heading = heading;
		fig.targetHeading = heading;
		// Hips centred ON the chair seat: NPC_POS is the Blender chair
		// centre (cafeteria seat z 1.49-2.02 around z=1.78; studio seat
		// around z=-3.9). The old "ease back .36" put the sitter behind
		// the chair entirely -- butt in mid-air, chair not under them.
		// Thighs near level, shins vertical, shoe soles on the floor
		// (group y=-.40 with a 1.50 knee bend lands soles at y~0 for
		// every sitter's height scale; -.44/1.38 buried them).
		fig.seatX = fig.group.position.x;
		fig.seatZ = fig.group.position.z;
		fig.group.position.y = -.40;
		fig.legL.rotation.x = -1.50;
		fig.legR.rotation.x = -1.50;
		fig.kneeL.rotation.x = 1.50;
		fig.kneeR.rotation.x = 1.50;
	}
	for (const extra of ["cf", "cm"]) {
		const [x, z] = NPC_POS[extra];
		const fig = buildFigure(extra, "同事");
		fig.group.position.set(x, 0, z);
		fig.baseX = x;
		fig.baseZ = z;
		fig.heading = extra === "cf" ? .5 : -.4;
		addCollider(x, z, .7, .7, extra);
	}
	// background passersby: coworkers crossing the front lanes, so the
	// workplace keeps moving even when nobody is talking to you
	// Lanes audited clear of planters / benches / chairs / machines:
	// cafeteria south aisle, plaza centre, office south aisle.
	const WALKERS = [
		{ id: "walker1", style: "cf", x0: 0.5, x1: 6.0, z: 7.35, speed: .052, off: .15 },
		{ id: "walker2", style: "cm", x0: 34.5, x1: 39.5, z: 0.6, speed: .041, off: .62 },
		{ id: "walker3", style: "an", x0: -23, x1: -11, z: 4.4, speed: .047, off: .85 }
	];
	WALKERS.forEach((w) => {
		FIGURE_STYLE[w.id] = { ...FIGURE_STYLE[w.style] };
		const fig = buildFigure(w.id, null);
		fig.walker = w;
		fig.group.position.set(w.x0, 0, w.z);
	});
	const heroFigure = buildFigure("hero", null);
	const phoneLightObj = new three.PointLight(0xffd98a, 0, 9, 1.6);
	scene.add(phoneLightObj);
	heroFigure.group.position.set(0, 0, 5.9);
	heroFigure.heading = .35;
	heroFigure.targetHeading = .35;
	function canvasTexture(draw, w = 512, h = 512, rx = 1, ry = 1) {
		const c = document.createElement("canvas");
		c.width = w;
		c.height = h;
		draw(c.getContext("2d"), w, h);
		const t = new three.CanvasTexture(c);
		t.wrapS = t.wrapT = three.RepeatWrapping;
		t.repeat.set(rx, ry);
		t.anisotropy = 8;
		t.colorSpace = three.SRGBColorSpace;
		return t;
	}
	const grain = (g, w, h, n, alpha) => {
		for (let i = 0; i < n; i++) {
			g.fillStyle = Math.random() > .5 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
			g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
		}
	};
	const woodTex = (base, dark, rx, ry) => canvasTexture((g, w, h) => {
		g.fillStyle = base;
		g.fillRect(0, 0, w, h);
		const rows = 6;
		for (let r = 0; r < rows; r++) {
			const y = h / rows * r;
			g.fillStyle = r % 2 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)";
			g.fillRect(0, y, w, h / rows);
			g.strokeStyle = dark;
			g.lineWidth = 3;
			g.beginPath();
			g.moveTo(0, y);
			g.lineTo(w, y);
			g.stroke();
			g.beginPath();
			const seam = r * 197 % w;
			g.moveTo(seam, y);
			g.lineTo(seam, y + h / rows);
			g.stroke();
			g.strokeStyle = "rgba(60,35,15,0.18)";
			g.lineWidth = 1;
			for (let i = 0; i < 7; i++) {
				g.beginPath();
				const yy = y + 8 + Math.random() * (h / rows - 16);
				g.moveTo(0, yy);
				g.bezierCurveTo(w * .3, yy + 4, w * .7, yy - 4, w, yy + 2);
				g.stroke();
			}
		}
		grain(g, w, h, 500, .04);
	}, 512, 512, rx, ry);
	const tileTex = (a, b, rx, ry) => canvasTexture((g, w, h) => {
		const n = 4, s = w / n;
		for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
			g.fillStyle = (i + j) % 2 ? a : b;
			g.fillRect(i * s, j * s, s, s);
			g.strokeStyle = "rgba(70,60,45,0.55)";
			g.lineWidth = 4;
			g.strokeRect(i * s + 2, j * s + 2, s - 4, s - 4);
			g.fillStyle = "rgba(255,255,255,0.10)";
			g.fillRect(i * s + 6, j * s + 6, s - 12, 10);
		}
		grain(g, w, h, 700, .05);
	}, 512, 512, rx, ry);
	const wallTex = (base, rx, ry) => canvasTexture((g, w, h) => {
		g.fillStyle = base;
		g.fillRect(0, 0, w, h);
		for (let i = 0; i < 2600; i++) {
			g.fillStyle = Math.random() > .5 ? "rgba(255,255,255,0.05)" : "rgba(90,75,55,0.05)";
			g.fillRect(Math.random() * w, Math.random() * h, 3, 3);
		}
		const stain = g.createLinearGradient(0, h * .55, 0, h);
		stain.addColorStop(0, "rgba(90,75,55,0)");
		stain.addColorStop(1, "rgba(90,75,55,0.28)");
		g.fillStyle = stain; g.fillRect(0, h * .55, w, h * .45);
		for (let i = 0; i < 9; i++) {
			g.fillStyle = "rgba(90,75,55,0.10)";
			const sx2 = (i * 173) % w;
			g.fillRect(sx2, 0, 5 + i % 3 * 4, h * (.25 + (i % 4) * .14));
		}
		g.strokeStyle = "rgba(100,85,60,0.16)";
		g.lineWidth = 2;
		for (let x = 0; x <= w; x += 128) {
			g.beginPath();
			g.moveTo(x, 0);
			g.lineTo(x, h);
			g.stroke();
		}
	}, 512, 512, rx, ry);
	const pavingTex = (rx, ry) => canvasTexture((g, w, h) => {
		g.fillStyle = "#5d6468";
		g.fillRect(0, 0, w, h);
		const n = 4, s = w / n;
		for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
			g.fillStyle = `rgba(${140 + (i * 31 + j * 17) % 30},${145 + (i * 13 + j * 29) % 26},${140 + (i * 7 + j * 11) % 22},0.5)`;
			g.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
		}
		grain(g, w, h, 1600, .07);
	}, 512, 512, rx, ry);
	const buildingTex = (seed) => canvasTexture((g, w, h) => {
		g.fillStyle = "#1d2636";
		g.fillRect(0, 0, w, h);
		const cols = 6, rows = 12;
		for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
			g.fillStyle = (i * 37 + j * 61 + seed * 91) % 10 < 4 ? (i + j + seed) % 3 ? "rgba(255,205,130,0.95)" : "rgba(190,220,255,0.9)" : "rgba(90,110,140,0.35)";
			g.fillRect(18 + i * ((w - 36) / cols), 16 + j * ((h - 32) / rows), (w - 36) / cols - 14, (h - 32) / rows - 12);
		}
	}, 256, 512, 1, 1);
	const screenTex = (title, accent) => canvasTexture((g, w, h) => {
		g.fillStyle = "#101826";
		g.fillRect(0, 0, w, h);
		g.fillStyle = accent;
		g.fillRect(0, 0, w, 44);
		g.fillStyle = "#fff";
		g.font = "bold 26px \"Noto Sans TC\",sans-serif";
		g.fillText(title, 22, 31);
		for (let i = 0; i < 11; i++) {
			g.fillStyle = i % 4 === 0 ? "rgba(245,215,138,0.85)" : "rgba(205,220,240,0.55)";
			g.fillRect(24, 72 + i * 34, (w - 80) * (.45 + i * 53 % 50 / 100), 13);
		}
	}, 512, 448, 1, 1);
	const menuTex = () => canvasTexture((g, w, h) => {
		g.fillStyle = "#2c2118";
		g.fillRect(0, 0, w, h);
		g.strokeStyle = "#e8b64c";
		g.lineWidth = 6;
		g.strokeRect(14, 14, w - 28, h - 28);
		g.fillStyle = "#f5d78a";
		g.textAlign = "center";
		g.font = "bold 54px \"Noto Sans TC\",sans-serif";
		g.fillText("今日午餐", w / 2, 82);
		g.font = "38px \"Noto Sans TC\",sans-serif";
		g.fillStyle = "#f4efe4";
		[
			"滷雞腿飯　85",
			"番茄牛肉麵　95",
			"蔬食便當　75",
			"熱湯／冰紅茶　自取"
		].forEach((s, i) => g.fillText(s, w / 2, 160 + i * 62));
	}, 640, 420, 1, 1);
	const rugTex = () => canvasTexture((g, w, h) => {
		g.fillStyle = "#8a4a3d";
		g.fillRect(0, 0, w, h);
		g.strokeStyle = "rgba(245,215,138,0.7)";
		g.lineWidth = 8;
		g.strokeRect(26, 26, w - 52, h - 52);
		g.lineWidth = 3;
		g.strokeRect(58, 58, w - 116, h - 116);
		g.fillStyle = "rgba(245,215,138,0.35)";
		for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
			g.save();
			g.translate(110 + i * 74, 100 + j * 82);
			g.rotate(Math.PI / 4);
			g.fillRect(-17, -17, 34, 34);
			g.restore();
		}
		grain(g, w, h, 1200, .06);
	}, 512, 512, 1, 1);
	function texPlane(x, y, z, w, h, tex, rough = .9) {
		const m = new three.Mesh(new three.PlaneGeometry(w, h), new three.MeshStandardMaterial({
			map: tex,
			roughness: rough,
			metalness: .02
		}));
		m.rotation.x = -Math.PI / 2;
		m.position.set(x, y, z);
		m.receiveShadow = true;
		scene.add(m);
		return m;
	}
	function glowSprite(x, y, z, scale, color = "rgba(255,205,130,") {
		const c = document.createElement("canvas");
		c.width = c.height = 128;
		const g = c.getContext("2d");
		const grad = g.createRadialGradient(64, 64, 2, 64, 64, 64);
		grad.addColorStop(0, color + "0.85)");
		grad.addColorStop(.35, color + "0.32)");
		grad.addColorStop(1, color + "0)");
		g.fillStyle = grad;
		g.fillRect(0, 0, 128, 128);
		const sp = new three.Sprite(new three.SpriteMaterial({
			map: new three.CanvasTexture(c),
			transparent: true,
			depthWrite: false,
			blending: three.AdditiveBlending
		}));
		sp.position.set(x, y, z);
		sp.scale.set(scale, scale, 1);
		scene.add(sp);
		return sp;
	}
	function smallBox(x, y, z, w, h, d, color, rough = .8, metal = 0) {
		const m = new three.Mesh(new three.BoxGeometry(w, h, d), mat(color, rough, metal));
		m.position.set(x, y, z);
		m.castShadow = false;
		m.receiveShadow = true;
		scene.add(m);
		return m;
	}
	function mug(x, y, z, color) {
		const cup = cyl(x, y + .07, z, .055, .14, color);
		cyl(x, y + .145, z, .048, .012, 3810325);
		return cup;
	}
	function bookRow(x, y, z, n, alongX = true) {
		const colors = [
			0xb5533c,
			4090762,
			0xd9a441,
			6126184,
			8018570,
			0xc9c2ae,
			4477035
		];
		for (let i = 0; i < n; i++) {
			const hgt = .34 + i * 37 % 10 / 60;
			smallBox(x + (alongX ? i * .09 : 0), y + hgt / 2, z + (alongX ? 0 : i * .09), .07, hgt, .24, colors[i % colors.length], .95);
		}
	}
	function pendant(x, z, warm = 0xffd9a0, intensity = 9, withLight = true) {
		// slim bronze shade hung higher, with a visible warm halo --
		// the old wide black cone loomed over the tables
		cyl(x, 4.08, z, .014, .72, 0x4a3a28);
		const shade = new three.Mesh(new three.CylinderGeometry(.065, .225, .24, 20, 1, true), new three.MeshStandardMaterial({
			color: 0x6a5138,
			roughness: .42,
			metalness: .6,
			side: three.DoubleSide,
			emissive: 0xffb36b,
			emissiveIntensity: .18
		}));
		shade.position.set(x, 3.62, z);
		scene.add(shade);
		const rim = new three.Mesh(new three.TorusGeometry(.225, .014, 8, 24), mat(0xe8b64c, .4, .7));
		rim.rotation.x = Math.PI / 2;
		rim.position.set(x, 3.5, z);
		scene.add(rim);
		const bulb = new three.Mesh(new three.SphereGeometry(.072, 14, 12), new three.MeshStandardMaterial({
			color: 0xffe9c4,
			emissive: 0xffc46b,
			emissiveIntensity: 2.6
		}));
		bulb.position.set(x, 3.5, z);
		scene.add(bulb);
		glowSprite(x, 3.48, z, 2.1).material.opacity = .8;
		if (withLight) {
			const pl = new three.PointLight(warm, intensity, 9, 1.9);
			pl.position.set(x, 3.38, z);
			scene.add(pl);
		}
	}
	let starPoints = null;
	const envClockHands = {};
	let envFlickerTube = null;
	const envSteam = [];
	let envFerris = null, envFerrisLights = null, envBus = null;
	const envTraffic = { lights: [], countTex: null, countCtx: null, lastSec: -1 };
	let moonSprite = null;
	function enhanceScene() {
		renderer.toneMapping = three.ACESFilmicToneMapping;
		renderer.toneMappingExposure = 1.18;
		texPlane(ZONE_X.home, .075, 0, 15.4, 16.4, woodTex("#9a7350", "rgba(70,45,25,0.8)", 3, 3), .72);
		texPlane(ZONE_X.office, .075, 0, 15.4, 16.4, tileTex("#5d6a78", "#667584", 6, 6), .96);
		texPlane(ZONE_X.cafeteria, .075, 0, 15.4, 16.4, tileTex("#e3d5ba", "#b98a5e", 5, 5), .3);
		texPlane(ZONE_X.studio, .075, 0, 15.4, 16.4, woodTex("#6f5a44", "rgba(40,28,16,0.85)", 3, 3), .8);
		texPlane(ZONE_X.plaza, .075, 0, 15.4, 16.4, pavingTex(4, 4), .95);
		const walk = texPlane(0, .055, 11.5, 92, 5, pavingTex(18, 1), .95);
		walk.material = new three.MeshStandardMaterial({
			map: pavingTex(18, 1),
			roughness: .95,
			color: 0xb8b2a4
		});
		smallBox(0, .045, 9.15, 92, .09, .28, 0xd9a441, .7);
		texPlane(ZONE_X.home + 1, .1, 0, 5.2, 4.2, rugTex(), 1);
		texPlane(ZONE_X.studio - 1, .1, 2.4, 6.4, 4.4, rugTex(), 1);
		Object.keys(ZONE_X).forEach((zone) => {
			if (zone === "plaza") return;
			const cx = ZONE_X[zone];
			const wallMat = new three.MeshStandardMaterial({
				map: wallTex(zone === "cafeteria" ? "#e8dcc4" : zone === "studio" ? "#d8d2c2" : "#e2dac8", 4, 1.4),
				roughness: .96
			});
			const back = new three.Mesh(new three.PlaneGeometry(15.4, 4.2), wallMat);
			back.position.set(cx, 2.1, -7.8);
			back.receiveShadow = true;
			scene.add(back);
			smallBox(cx, .32, -7.72, 15.4, .64, .06, zone === "cafeteria" ? 9068349 : 7043698, .7);
			for (const dx of [
				-4.5,
				0,
				4.5
			]) {
				smallBox(cx + dx, 2.6, -7.74, 2.8, .1, .08, 4866616, .5, .3);
				smallBox(cx + dx, 1.72, -7.74, 2.8, .1, .08, 4866616, .5, .3);
				smallBox(cx + dx - 1.36, 2.16, -7.74, .1, 1.8, .08, 4866616, .5, .3);
				smallBox(cx + dx + 1.36, 2.16, -7.74, .1, 1.8, .08, 4866616, .5, .3);
				smallBox(cx + dx, 2.16, -7.74, .07, 1.7, .06, 4866616, .5, .3);
				const glass = new three.Mesh(new three.PlaneGeometry(2.6, 1.7), new three.MeshStandardMaterial({
					map: windowViewTex(),
					emissive: 0xffffff,
					emissiveMap: windowViewTex(),
					emissiveIntensity: zone === "home" ? .62 : .5,
					roughness: .15,
					metalness: .1,
					transparent: true,
					opacity: .92
				}));
				glass.position.set(cx + dx, 2.16, -7.77);
				scene.add(glass);
			}
			for (const dx of [
				-4,
				0,
				4
			]) {
				const panel = smallBox(cx + dx, 4.18, 0, 2.6, .06, 1.1, 0xfff3da, .4);
				panel.material.emissive = new three.Color(0xffe9c4);
				panel.material.emissiveIntensity = zone === "cafeteria" ? .55 : .9;
			}
		});
		const hx = ZONE_X.home;
		cyl(hx - 6.7, .85, -1.5, .05, 1.7, 3752527, scene);
		const lampShade = new three.Mesh(new three.CylinderGeometry(.3, .42, .55, 18, 1, true), new three.MeshStandardMaterial({
			color: 0xf2dfba,
			emissive: 0xffc46b,
			emissiveIntensity: .85,
			side: three.DoubleSide,
			roughness: .9
		}));
		lampShade.position.set(hx - 6.7, 1.85, -1.5);
		scene.add(lampShade);
		glowSprite(hx - 6.7, 1.85, -1.5, 2.6);
		const homeLight = new three.PointLight(0xffc98a, 12, 11, 1.9);
		homeLight.position.set(hx - 6.4, 1.9, -1.5);
		scene.add(homeLight);
		smallBox(hx + 6.9, 1.15, -3.4, .5, 2.3, 3.2, 7033144, .8);
		for (let s = 0; s < 3; s++) bookRow(hx + 6.62, .45 + s * .72, -4.7, 13, false);
		smallBox(hx - 6.6, .55, 3.2, 1.8, 1.1, 2.6, 0xd9d2c0, .6);
		cyl(hx - 6.6, 1.32, 2.6, .22, .42, 0xb8c0c8);
		mug(hx - 6.5, 1.1, 3.7, 0xb5533c);
		poster(hx - 6.2, 2.5, -7.72, "記得\n吃早餐", "#f4efe4", "#8a5f3d", 1.3, .95);
		for (const s of [-1, 1]) {
			const slip = smallBox(hx - 3.1 + s * .35, .12, -2.4, .3, .1, .72, 8368857, .95);
			slip.rotation.y = s * .18;
			const curtain = smallBox(hx + s * 1.55, 2.2, -7.55, .65, 2.5, .12, 0xc9a86a, 1);
			curtain.scale.z = 1;
		}
		poster(hx + 2.25, 2.45, -7.7, "微光\n成炬", "#1d2740", "#f5d78a", 1.5, 1.15);
		smallBox(hx - 5.9, .5, 1.2, 1.5, 1, 3.4, 8032176, .95);
		smallBox(hx - 6.55, .95, 1.2, .35, 1.5, 3.4, 7045027, .95);
		smallBox(hx - 5.9, .95, .1, .9, .25, .9, 0xd9a441, .95);
		smallBox(hx - 4.1, .42, 1.2, 1.5, .12, 2.2, 7033144, .7);
		mug(hx - 4.1, .48, .7, 0xb5533c);
		bookRow(hx - 4.45, .48, 1.55, 4, true);
		const homeScreen = new three.Mesh(new three.PlaneGeometry(1.42, .88), new three.MeshBasicMaterial({ map: screenTex("晚安，明天見", "#33415e") }));
		homeScreen.position.set(hx + 4.6, 1.25, -6.84);
		scene.add(homeScreen);
		mug(hx + 3.8, .82, -6.1, 4090762);
		smallBox(hx + 5.3, .85, -6, .55, .05, .4, 0xf4efe4, .95);
		const cx2 = ZONE_X.cafeteria;
		const menuTexture = menuTex();
		const menu = new three.Mesh(new three.PlaneGeometry(3.6, 2.35), new three.MeshStandardMaterial({
			map: menuTexture,
			roughness: .85,
			emissive: 0xffffff,
			emissiveMap: menuTexture,
			emissiveIntensity: .22
		}));
		menu.position.set(cx2 - 3.7, 2.75, -7.7);
		scene.add(menu);
		pendant(cx2 - 3.6, .4, 0xffd9a0, 9, false);
		pendant(cx2, .4);
		pendant(cx2 + 3.6, .4, 0xffd9a0, 9, false);
		pendant(cx2 - 2.2, 4.6, 0xffd9a0, 7, false);
		pendant(cx2 + 2.2, 4.6, 0xffd9a0, 7, false);
		// halos for the Blender pendants so every shade glows warmly
		for (const gx of [-5.2, 0, 5.2]) for (const gz of [-4.2, .2, 4.6])
			glowSprite(cx2 + gx, 3.52, gz, 1.65).material.opacity = .55;
		for (const [dx, dz] of [
			[-4.4, -1.5],
			[0, -1.5],
			[4.4, -1.5],
			[-2.2, 3.4],
			[2.2, 3.4]
		]) {
			mug(cx2 + dx + .45, .8, dz - .35, [
				0xb5533c,
				4090762,
				0xd9a441
			][Math.abs(dx * 10 | 0) % 3]);
			cyl(cx2 + dx + .15, .9, dz + .55, .05, .22, 0xc0392b);
			cyl(cx2 + dx - .65, .86, dz - .2, .16, .12, 0xf2ead8);
			// side chairs come from the Blender model (four steel
			// legs, grounded); the old JS duplicates on a single
			// thin centre post read as floating chairs
		}
		for (let i = 0; i < 4; i++) cyl(cx2 - 4.5 + i * 3, .5, -4.4, .05, 1, 0x9aa4ae);
		smallBox(cx2, .98, -4.4, 9.4, .06, .06, 0x9aa4ae, .35, .8);
		poster(cx2 + 6.3, 2.4, -7.72, "熱湯\n自取", "#7a3b2e", "#ffe3b3", 1.4, 1);
		const cafeSign = poster(cx2 + .6, 3.55, -7.72, "沒光科技員工餐廳", "#20304a", "#f5d78a", 3.4, .85);
		cafeSign.material.emissive = new three.Color(9071146);
		cafeSign.material.emissiveIntensity = .35;
		const guard = new three.Mesh(new three.PlaneGeometry(9.5, .85), new three.MeshStandardMaterial({
			color: 0xcfe4f5,
			transparent: true,
			opacity: .28,
			roughness: .1,
			metalness: .2,
			side: three.DoubleSide
		}));
		guard.position.set(cx2, 1.95, -6.05);
		scene.add(guard);
		for (let i = 0; i < 5; i++) cyl(cx2 - 4.4 + i * 2.2, 1.75, -6.05, .035, 1.1, 0x9aa4ae);
		for (let i = 0; i < 6; i++) {
			smallBox(cx2 - 4.2 + i * 1.65, 1.56, -6.55, 1.15, .09, .8, [
				0xc96a4a,
				0xd9a441,
				8034909
			][i % 3], .6);
			cyl(cx2 - 4.2 + i * 1.65, 1.68, -6.55, .3, .16, 0xf2ead8);
		}
		cyl(cx2 + 6.6, 2.9, -7.68, .42, .07, 0xf4efe4);
		smallBox(cx2 + 6.6, 3.02, -7.62, .05, .3, .03, 2238522);
		const clockHand = smallBox(cx2 + 6.72, 2.9, -7.62, .26, .05, .03, 2238522);
		clockHand.rotation.z = -.5;
		const sx = ZONE_X.studio;
		[
			[sx - 4.6, "事實／主張／待證"],
			[sx - 1.9, "來源清單"],
			[sx + 3.8, "成會試算"]
		].forEach(([x, title], i) => {
			const scr = new three.Mesh(new three.PlaneGeometry(1.5, .92), new three.MeshBasicMaterial({ map: screenTex(title, [
				"#2e5a44",
				"#33415e",
				"#7a4a21"
			][i]) }));
			scr.position.set(x, 1.35, -6.04);
			scene.add(scr);
			smallBox(x, .84, -5.55, 1.15, .05, .42, 2238522, .6);
			mug(x + .85, .82, -5.4, [
				0xd9a441,
				0xb5533c,
				4090762
			][i]);
		});
		const stickyColors = [
			0xf5d78a,
			0xf2a7bb,
			0xa8d8a8,
			0xa8cdea,
			0xf4efe4
		];
		for (let i = 0; i < 18; i++) {
			const note = smallBox(sx - 2.7 + i % 6 * .52, 1.35 + Math.floor(i / 6) * .5, -7.6, .42, .42, .02, stickyColors[i % 5], .95);
			note.rotation.z = (i * 37 % 10 - 5) / 60;
		}
		for (let i = 0; i <= 16; i++) {
			const t = i / 16, x = sx - 6.4 + t * 12.8, y = 3.75 - Math.sin(t * Math.PI) * .45;
			const bulb = new three.Mesh(new three.SphereGeometry(.055, 10, 8), new three.MeshStandardMaterial({
				color: 0xffe9c4,
				emissive: 0xffc46b,
				emissiveIntensity: 2.2
			}));
			bulb.position.set(x, y, 5.9);
			scene.add(bulb);
			if (i % 4 === 0) glowSprite(x, y, 5.9, .85);
		}
		pendant(sx - 3.4, 1.6, 0xffd9a0, 8);
		pendant(sx + 3.4, 1.6, 0xcfe0ff, 6, false);
		for (let s = 0; s < 3; s++) bookRow(sx + 3.9, .25 + s * .58, 3.45, 9, true);
		smallBox(sx - 4.8, 1.18, 3.6, 1.1, .22, .7, 0xd9a441, .95);
		smallBox(sx - 3.9, 1.18, 3.6, 1.1, .22, .7, 0xb5533c, .95);
		const ox = ZONE_X.office;
		for (let i = 0; i < 3; i++) {
			cyl(ox - 6.6 + i * 6.6, .4, 5.6, .34, .8, 0x9a5b43);
			const leaf = new three.Mesh(new three.SphereGeometry(.62, 14, 10), mat(5143882, .95));
			leaf.position.set(ox - 6.6 + i * 6.6, 1.25, 5.6);
			leaf.scale.y = 1.25;
			leaf.castShadow = true;
			scene.add(leaf);
		}
		smallBox(ox + 6.8, .75, 5.8, .8, 1.5, .8, 0xd9dde2, .4, .2);
		cyl(ox + 6.8, 1.72, 5.8, .3, .45, 0x9fc4e8);
		const px = ZONE_X.plaza;
		for (let i = 0; i < 10; i++) {
			const paper = smallBox(px - 2.1 + i % 5 * 1.05, .85 + Math.floor(i / 5) * .75, -5.28, .72, .58, .02, [
				0xf4efe4,
				0xf5d78a,
				0xdce8f5
			][i % 3], .95);
			paper.rotation.z = (i * 41 % 10 - 5) / 70;
		}
		for (const dx of [-3, 3]) for (let s = 0; s < 3; s++) smallBox(px + dx, .68 + s * .02, 1.55 + s * .24, 2.8, .07, .18, 0xa5764e, .85);
		for (const [dx, dz] of [
			[-5.6, -3],
			[5.6, -3],
			[-5.6, 4.5],
			[5.6, 4.5]
		]) for (let i = 0; i < 4; i++) {
			const puff = new three.Mesh(new three.SphereGeometry(.95 - i * .13, 14, 10), mat([
				4156222,
				5143882,
				6130258,
				4616002
			][i], .95));
			puff.position.set(px + dx + Math.sin(i * 2.2) * .75, 3.5 + i * .42, dz + Math.cos(i * 2.2) * .6);
			puff.castShadow = true;
			scene.add(puff);
		}
		glowSprite(px - 5.7, 3.55, 6.8, 3.2);
		glowSprite(px + 5.7, 3.55, 6.8, 3.2);
		const buildingTextures = [
			0,
			1,
			2,
			3
		].map((seed) => buildingTex(seed));
		for (let i = 0; i < 16; i++) {
			const bx = -56 + i * 7.4 + i % 3, bh = 8 + i * 43 % 13;
			const bt = buildingTextures[i % 4];
			const b = new three.Mesh(new three.BoxGeometry(5.6, bh, 5), new three.MeshStandardMaterial({
				map: bt,
				roughness: .9,
				emissive: 0xffffff,
				emissiveMap: bt,
				emissiveIntensity: .55
			}));
			b.position.set(bx, bh / 2, -27 - i % 4 * 3.5);
			scene.add(b);
		}
		// Cafeteria life details: guide line, queue line, glowing lightbox, floor sheen
		const cx3 = ZONE_X.cafeteria;
		smallBox(cx3 - 1.5, .085, 6.4, 13, .012, .28, 0xd9b23c, .6);
		for (let i = 0; i < 9; i++) smallBox(cx3 - 7 + i * 1.55, .09, 6.4, .18, .014, .3, 0xb8912e, .6);
		for (let i = 0; i < 5; i++) {
			const ring = new three.Mesh(new three.RingGeometry(.34, .42, 28), new three.MeshBasicMaterial({ color: 0xf4efe4, transparent: true, opacity: .55, side: three.DoubleSide }));
			ring.rotation.x = -Math.PI / 2;
			ring.position.set(cx3 - 4.4 + i * 2.2, .09, -3.6);
			scene.add(ring);
		}
		const lightboxTex = canvasTexture((g, w, h) => {
			g.fillStyle = "#f7f3e8"; g.fillRect(0, 0, w, h);
			g.fillStyle = "#b5533c"; g.fillRect(0, 0, w, 86);
			g.fillStyle = "#fff"; g.textAlign = "center";
			g.font = "bold 52px \"Noto Sans TC\",sans-serif";
			g.fillText("沒光科技員工餐廳", w / 2, 62);
			g.fillStyle = "#24304a"; g.font = "bold 44px \"Noto Sans TC\",sans-serif";
			g.fillText("先吃飽，再想", w / 2, 168);
			g.font = "34px \"Noto Sans TC\",sans-serif"; g.fillStyle = "#6a5a44";
			g.fillText("熱湯自取 · 午餐 11:30–13:30", w / 2, 232);
			g.fillStyle = "#e8b64c"; g.beginPath(); g.arc(w / 2, 330, 52, 0, 7); g.fill();
			g.fillStyle = "#fff8e8"; g.beginPath(); g.arc(w / 2, 322, 38, 0, 7); g.fill();
		}, 640, 420, 1, 1);
		const lightbox = new three.Mesh(new three.BoxGeometry(2.5, 1.65, .14), new three.MeshStandardMaterial({
			map: lightboxTex, emissive: 0xffffff, emissiveMap: lightboxTex, emissiveIntensity: .55, roughness: .5
		}));
		lightbox.position.set(cx3 + 5.9, 2.5, -7.68);
		scene.add(lightbox);
		glowSprite(cx3 + 5.9, 2.5, -7.2, 3.4);
		// polished-floor sheen streaks under the pendant lights
		for (const dx of [-3.6, 0, 3.6]) {
			const sheen = new three.Mesh(new three.PlaneGeometry(1.5, 6.5), new three.MeshBasicMaterial({
				color: 0xffd9a0, transparent: true, opacity: .1, blending: three.AdditiveBlending, depthWrite: false
			}));
			sheen.rotation.x = -Math.PI / 2;
			sheen.position.set(cx3 + dx, .095, 1.6);
			scene.add(sheen);
		}
		// background diners at the far tables: properly seated on the
		// north chairs -- hips on the seat, thighs level, shins down,
		// shoes on the floor, arms resting toward the table. (The old
		// torso-only silhouettes looked like people sitting on the
		// floor with no legs.)
		const dinerStyles = [
			{ top: 0x7a8a5a, pants: 0x3c4658, skin: 0xe0ac82, hair: 0x241c14 },
			{ top: 0xb57a8a, pants: 0x4a4a5e, skin: 0xf6d7b8, hair: 0x3a2a1c },
			{ top: 0x5a7a9a, pants: 0x33415e, skin: 0xc98d64, hair: 0x14100c }
		];
		[[-6.02, -1.5, Math.PI / 2], [6.02, -1.5, -Math.PI / 2], [-1.62, -1.5, Math.PI / 2]].forEach(([dx, dz, ry], di) => {
			const st2 = dinerStyles[di % dinerStyles.length];
			const sil = new three.Group();
			const add = (geo, m, x, y, z, rx = 0) => {
				const mesh = new three.Mesh(geo, m);
				mesh.position.set(x, y, z); mesh.rotation.x = rx;
				mesh.castShadow = true; sil.add(mesh); return mesh;
			};
			const topM = mat(st2.top, .9), pantsM = mat(st2.pants, .92), skinM = mat(st2.skin, .65);
			for (const side of [-1, 1]) {
				// thigh level from hip (y.54) to knee, shin down to shoe
				add(new three.CapsuleGeometry(.11, .24, 4, 10), pantsM, side * .15, .53, .22, Math.PI / 2);
				add(new three.CapsuleGeometry(.09, .26, 4, 10), pantsM, side * .15, .28, .44);
				add(new three.BoxGeometry(.16, .085, .3), mat(0x23262e, .65), side * .15, .05, .5);
				add(new three.BoxGeometry(.17, .03, .315), mat(0xe8e2d4, .8), side * .15, .018, .5);
				// upper arm down, forearm forward onto the table edge
				add(new three.CapsuleGeometry(.095, .2, 4, 10), topM, side * .38, .92, .06, -.35);
				add(new three.CapsuleGeometry(.075, .22, 4, 10), skinM, side * .36, .78, .3, Math.PI / 2.25);
			}
			const torso2 = add(new three.CapsuleGeometry(.29, .46, 6, 14), topM, 0, .92, 0);
			torso2.scale.set(1.12, 1, .84);
			add(new three.SphereGeometry(.255, 18, 14), skinM, 0, 1.44, .02);
			const hr = add(new three.SphereGeometry(.27, 18, 12, 0, Math.PI * 2, 0, Math.PI * .58), mat(st2.hair, .95), 0, 1.48, -.01, -.32);
			hr.scale.set(.97, 1.02, 1);
			sil.position.set(cx3 + dx, 0, dz);
			sil.rotation.y = ry;
			scene.add(sil);
		});
		// home warmth: floor lamp glow + window light patch
		const hx2 = ZONE_X.home;
		glowSprite(hx2 + 5.6, 1.7, -5.4, 2.6);
		const winPatch = new three.Mesh(new three.PlaneGeometry(3.4, 5), new three.MeshBasicMaterial({
			color: 0xffe3b3, transparent: true, opacity: .13, blending: three.AdditiveBlending, depthWrite: false
		}));
		winPatch.rotation.x = -Math.PI / 2;
		winPatch.rotation.z = .35;
		winPatch.position.set(hx2 - 2.5, .09, -2.5);
		scene.add(winPatch);
		scene.traverse((obj) => {
			if (obj instanceof three.PointLight) {
				const { x, y, z } = obj.position;
				if (Math.abs(y - 3.6) < .01 && Math.abs(z) < .01 && (Math.abs(x - ZONE_X.office) < .1 || Math.abs(x - ZONE_X.studio) < .1)) obj.intensity = 0;
				if (Math.abs(z - 6.8) < .1 && x < ZONE_X.plaza) obj.intensity = 0;
			}
		});
		// Black-box chapter props: locked black box in the cafeteria, campaign
		// poster on the plaza, envelope stack + shift calendar at home.
		const bbBox = smallBox(cx3 - 5.7, 1.95, -6.55, .95, .85, .8, 0x11131c, .55, .25);
		bbBox.rotation.y = .28;
		smallBox(cx3 - 5.7, 2.42, -6.55, 1.02, .1, .86, 0x1d2130, .5, .3).rotation.y = .28;
		const shackle = new three.Mesh(new three.TorusGeometry(.17, .045, 10, 22, Math.PI), mat(0xe8b64c, .35, .8));
		shackle.position.set(cx3 - 5.55, 2.06, -6.12);
		shackle.rotation.y = .28;
		scene.add(shackle);
		smallBox(cx3 - 5.55, 1.9, -6.1, .3, .36, .09, 0xe8b64c, .35, .8).rotation.y = .28;
		poster(cx3 - 5.7, 3.35, -7.72, "條文呢？", "#11131c", "#f5d78a", 1.7, .8);
		poster(cx3 + 3.4, 3.3, -7.72, "班表\n夜班連三", "#f4efe4", "#24304a", 1.35, 1.0);
		for (let i = 0; i < 4; i++) {
			const tray = smallBox(cx3 + 6.3, 1.58 + i * .09, -6.4, .85, .05, .6, [0x9fc4e8, 0xe8b64c, 0xc97b6a, 0x8fc49a][i], .6);
			tray.rotation.y = (i - 1.5) * .07;
		}
		const campPoster = poster(px + 5.5, 1.75, -3.4, "讓我們拿回\n工會主控權\n1/10 拚成會", "#11131c", "#f5d78a", 2.1, 1.7);
		campPoster.rotation.y = -.42;
		cyl(px + 5.5, .5, -3.55, .04, 1.0, 0x8a6a44);
		poster(px - 5.5, 1.7, -3.2, "近日說明\n第 59 天", "#f4efe4", "#8a2f24", 1.6, 1.15).rotation.y = .4;
		// thick legal envelope + stacked papers over a family photo, on the home desk
		for (let i = 0; i < 5; i++) {
			const env = smallBox(hx2 + 5.35, .86 + i * .055, -6.05, .95 - i * .05, .045, .66, i === 4 ? 0xd9c9a3 : 0xf0e9d8, .95);
			env.rotation.y = (i - 2) * .09;
		}
		smallBox(hx2 + 4.35, .98, -6.75, .5, .62, .04, 0x6a4a2e, .7).rotation.x = -.16;
		smallBox(hx2 + 4.35, .99, -6.72, .4, .5, .02, 0xf5d7a0, .9).rotation.x = -.16;
		poster(hx2 - 6.2, 2.5, -7.72, "行事曆\n請假去說明", "#f4efe4", "#24304a", 1.35, 1.0);
		// scooter parked outside the home door (commute life detail)
		const scooter = new three.Group();
		const sBody = new three.Mesh(new three.BoxGeometry(1.5, .42, .42), mat(0x3c5a78, .5, .3));
		sBody.position.y = .62;
		scooter.add(sBody);
		const sSeat = new three.Mesh(new three.BoxGeometry(.72, .14, .4), mat(0x1d2130, .8));
		sSeat.position.set(-.32, .92, 0);
		scooter.add(sSeat);
		for (const wx of [-.62, .62]) {
			const wheel = new three.Mesh(new three.TorusGeometry(.27, .09, 10, 22), mat(0x14181f, .9));
			wheel.position.set(wx, .3, 0);
			scooter.add(wheel);
		}
		const sStem = new three.Mesh(new three.CylinderGeometry(.045, .045, .85, 10), mat(0x8a93ad, .4, .7));
		sStem.position.set(.72, .95, 0);
		sStem.rotation.z = -.35;
		scooter.add(sStem);
		scooter.position.set(hx2 + 6.4, 0, 10.6);
		scooter.rotation.y = .5;
		scooter.traverse((o) => { o.castShadow = true; });
		scene.add(scooter);
		// lived-in details: taped notices slightly crooked, a wall clock
		// whose second hand actually moves, a flickering fluorescent tube,
		// a glowing vending machine, steam over a coffee cup
		const tapeNote = (x, y, z, txt, tilt) => {
			const n = poster(x, y, z, txt, "#f7f2e2", "#333a47", .95, .72);
			n.rotation.z = tilt;
			for (const dx of [-.34, .34]) {
				const tape = smallBox(x + dx, y + .38, z + .02, .2, .09, .015, 0xe8d9a0, .55);
				tape.rotation.z = tilt + (dx < 0 ? -.5 : .5);
				tape.material.transparent = true; tape.material.opacity = .75;
			}
			return n;
		};
		tapeNote(31.9, 2.15, -5.3, "近日\n說明", -.045);
		tapeNote(36.3, 2.3, -5.3, "班表\n換班找阿哲", .06);
		tapeNote(-4.9, 2.2, -7.7, "熱湯\n小心燙", .05);
		tapeNote(14.2, 2.35, -7.6, "來源\n標好再傳", -.07);
		{
			const face = cyl(6.6, 3.05, -7.72, .42, .07, 0xf4efe4);
			face.rotation.x = Math.PI / 2;
			envClockHands.hour = smallBox(6.6, 3.14, -7.66, .045, .2, .02, 0x22262e);
			envClockHands.min = smallBox(6.72, 3.05, -7.66, .26, .035, .02, 0x22262e);
			envClockHands.sec = smallBox(6.6, 3.05, -7.64, .018, .36, .012, 0xc0392b);
			envClockHands.sec.geometry.translate(0, .13, 0);
		}
		{
			const tube = smallBox(-17, 4.18, -3.4, 2.6, .06, .34, 0xfff6e0, .35);
			tube.material.emissive = new three.Color(0xfff1cf);
			tube.material.emissiveIntensity = 1.1;
			envFlickerTube = tube;
			glowSprite(-17, 4.05, -3.4, 2.4);
		}
		{
			const vm = smallBox(7.6, 1.05, -6.9, 1.15, 2.1, .8, 0x8a2f3a, .45, .25);
			const glass = smallBox(7.42, 1.25, -6.46, .72, 1.25, .04, 0xbfe0f5, .2, .1);
			glass.material.emissive = new three.Color(0x9fd4f2);
			glass.material.emissiveIntensity = .85;
			for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++)
				smallBox(7.18 + c * .17, .82 + r * .42, -6.43, .11, .26, .03, [0xe8b64c, 0x7ed491, 0x64b5f6, 0xf28a7a][(r + c) % 4], .5);
			glowSprite(7.45, 1.3, -6.2, 1.9, "rgba(160,215,245,");
		}
		{
			cyl(-.55, .86, .95, .11, .16, 0xf4efe4);
			for (let i = 0; i < 5; i++) {
				const sp = glowSprite(-.55, 1.02 + i * .13, .95, .34, "rgba(255,255,255,");
				sp.material.opacity = .16;
				envSteam.push({ sp, off: i / 5 });
			}
		}
		const starGeo = new three.BufferGeometry();
		const starPos = /* @__PURE__ */ new Float32Array(1500);
		for (let i = 0; i < 500; i++) {
			starPos[i * 3] = -70 + Math.random() * 140;
			starPos[i * 3 + 1] = 14 + Math.random() * 34;
			starPos[i * 3 + 2] = -46 + Math.random() * 30;
		}
		starGeo.setAttribute("position", new three.BufferAttribute(starPos, 3));
		starPoints = new three.Points(starGeo, new three.PointsMaterial({
			color: 0xeaf2ff,
			size: .14,
			transparent: true,
			opacity: 0,
			depthWrite: false
		}));
		scene.add(starPoints);

		// ===== Houli, built as a walkable 3D district =====
		// Fictionalised from the real place: green-wall factory, shuttle
		// buses, scooter rows, Houli Station, the Lihpao ferris wheel and
		// Huoyan Mountain on the horizon. No real logos; the company is
		// 沒光科技 / Monkey Tech, played completely straight.
		const signBoard = (x, y, z, w, h, bg, lines, ry = 0) => {
			const c = document.createElement("canvas");
			c.width = 768; c.height = Math.max(96, Math.round(768 * h / w));
			const g = c.getContext("2d");
			g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
			g.textAlign = "center"; g.textBaseline = "middle";
			const total = lines.reduce((a, l) => a + l.size, 0) + (lines.length - 1) * 18;
			let cy = (c.height - total) / 2;
			for (const l of lines) {
				g.fillStyle = l.color || "#fff";
				g.font = `${l.weight || 800} ${l.size}px ${l.en ? "Helvetica, Arial, sans-serif" : '"Noto Sans TC", sans-serif'}`;
				if (l.spacing) { try { g.letterSpacing = l.spacing + "px"; } catch {} }
				g.fillText(l.text, c.width / 2, cy + l.size / 2);
				try { g.letterSpacing = "0px"; } catch {}
				cy += l.size + 18;
			}
			const tex = new three.CanvasTexture(c);
			tex.colorSpace = three.SRGBColorSpace; tex.anisotropy = 4;
			const signMat = new three.MeshStandardMaterial({ map: tex, roughness: .55, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .3 });
			envSignMats.push(signMat);
			const m = new three.Mesh(new three.PlaneGeometry(w, h), signMat);
			m.position.set(x, y, z); m.rotation.y = ry;
			scene.add(m);
			return m;
		};
		const monkeySign = (x, y, z, w, ry = 0) => signBoard(x, y, z, w, w * .34, "#1450a0", [
			{ text: "沒光科技", size: 150, color: "#ffffff", spacing: 26 },
			{ text: "Monkey Tech", size: 74, color: "#cfe4ff", weight: 600, en: true, spacing: 6 }
		], ry);
		// --- factory backdrop: grey plant, full green wall, window bands ---
		{
			const fx = -8, fz = -17;
			smallBox(fx, 5.2, fz, 58, 10.4, 3.2, 0x9aa0a8, .85);
			smallBox(fx, 10.7, fz, 58.6, .7, 3.8, 0x7c838d, .8);
			for (let i = 0; i < 7; i++) smallBox(fx - 24 + i * 8, 11.5, fz, 3.4, 1.1, 2.2, 0xb9bfc7, .7, .3); // roof plant
			// vertical green wall: one canvas-textured plane (planting
			// panels with tonal variation) instead of a hundred meshes
			{
				const c = document.createElement("canvas");
				c.width = 1024; c.height = 256;
				const g = c.getContext("2d");
				const greens = ["#3f7a44", "#4c8a4a", "#356b3e", "#5a9a52", "#47854e"];
				for (let i = 0; i < 26; i++) for (let j = 0; j < 4; j++) {
					g.fillStyle = greens[(i * 7 + j * 3) % greens.length];
					g.fillRect(i * 40 + 2, j * 64 + 2, 36, 60);
					for (let k = 0; k < 46; k++) {
						g.fillStyle = `rgba(${20 + Math.random() * 60},${90 + Math.random() * 80},40,.55)`;
						g.beginPath();
						g.arc(i * 40 + 4 + Math.random() * 32, j * 64 + 4 + Math.random() * 56, 2.5 + Math.random() * 4, 0, 7);
						g.fill();
					}
				}
				const tex = new three.CanvasTexture(c);
				tex.colorSpace = three.SRGBColorSpace; tex.anisotropy = 4;
				const wall = new three.Mesh(new three.PlaneGeometry(56, 7.2),
					new three.MeshStandardMaterial({ map: tex, roughness: 1 }));
				wall.position.set(fx, 4.0, fz + 1.72);
				scene.add(wall);
			}
			// horizontal window bands above the green wall
			for (const wy of [8.6, 9.7]) {
				const band = smallBox(fx, wy, fz + 1.66, 56, .72, .1, 0x2c4258, .25, .5);
				band.material.emissive = new three.Color(0x8fc4e8); band.material.emissiveIntensity = .35;
			}
			monkeySign(fx + 18, 11.9, fz + 1.2, 14);
			smallBox(fx + 14, 11.15, fz + .6, .35, 1.6, .35, 0x565e68, .6, .4);
			smallBox(fx + 8, 11.15, fz + .6, .35, 1.6, .35, 0x565e68, .6, .4);
		}
		// --- landmarks on the horizon ---
		{
			// Huoyan Mountain: red-earth ridge silhouette
			const ridge = new three.BufferGeometry();
			const pts = [[-78, 0], [-62, 7], [-50, 4.5], [-40, 10.5], [-29, 6], [-18, 12], [-6, 7.5], [6, 10], [18, 5.5], [30, 8], [44, 4], [58, 6.5], [74, 0]];
			const verts = [];
			for (let i = 0; i < pts.length - 1; i++) {
				verts.push(pts[i][0], 0, 0, pts[i + 1][0], 0, 0, pts[i][0], pts[i][1], 0);
				verts.push(pts[i + 1][0], 0, 0, pts[i + 1][0], pts[i + 1][1], 0, pts[i][0], pts[i][1], 0);
			}
			ridge.setAttribute("position", new three.BufferAttribute(new Float32Array(verts), 3));
			ridge.computeVertexNormals();
			const mt = new three.Mesh(ridge, new three.MeshStandardMaterial({ color: 0x9a5a3c, roughness: 1, side: three.DoubleSide }));
			mt.position.set(-6, 0, -54);
			scene.add(mt);
			const mt2 = mt.clone();
			mt2.material = new three.MeshStandardMaterial({ color: 0x7a4a34, roughness: 1, side: three.DoubleSide });
			mt2.position.set(10, 0, -62); mt2.scale.set(1.25, 1.35, 1);
			scene.add(mt2);
			// Lihpao "Sky Dream" ferris wheel, slowly turning, lit at night
			const wheel = new three.Group();
			const rimMat = new three.MeshStandardMaterial({ color: 0xdfe8f2, roughness: .4, metalness: .6, emissive: 0xffd9a0, emissiveIntensity: .12 });
			const rim = new three.Mesh(new three.TorusGeometry(12.5, .16, 8, 64), rimMat);
			wheel.add(rim);
			const rim2 = new three.Mesh(new three.TorusGeometry(9.5, .1, 8, 56), rimMat);
			wheel.add(rim2);
			for (let i = 0; i < 12; i++) {
				const a = i / 12 * Math.PI * 2;
				const spoke = new three.Mesh(new three.CylinderGeometry(.07, .07, 12.5, 6), rimMat);
				spoke.position.set(Math.cos(a) * 6.25, Math.sin(a) * 6.25, 0);
				spoke.rotation.z = a + Math.PI / 2;
				wheel.add(spoke);
				const cabin = new three.Mesh(new three.BoxGeometry(1.5, 1.7, 1.4),
					new three.MeshStandardMaterial({ color: [0xe8b64c, 0x7ed491, 0x64b5f6, 0xf28a7a][i % 4], roughness: .5, emissive: 0xffc46b, emissiveIntensity: .1 }));
				cabin.position.set(Math.cos(a) * 12.5, Math.sin(a) * 12.5 - .9, 0);
				cabin.userData.angle = a;
				wheel.add(cabin);
			}
			wheel.position.set(28, 17.5, -52);
			scene.add(wheel);
			envFerris = wheel; envFerrisLights = rimMat;
			for (const sx of [-1, 1]) {
				const leg = cyl(28 + sx * 5.5, 8, -52, .32, 17.5, 0x8a94a4);
				leg.rotation.z = sx * .36;
			}
			glowSprite(28, 17.5, -51, 32, "rgba(255,205,140,").material.opacity = .35;
			// Yue-mei sugar factory chimney + red-brick stable + steel bridge + tunnel mouth
			cyl(-56, 9, -42, 1.5, 18, 0xa89888);
			cyl(-56, 18.4, -42, 1.7, .8, 0x8a7a68);
			smallBox(60, 2.2, -34, 10, 4.4, 4, 0x9a4a38, .95);
			for (let i = 0; i < 5; i++) smallBox(56.4 + i * 1.8, 1.7, -31.9, 1.15, 2.6, .15, 0x4a2c22, .9);
			smallBox(60, 4.9, -34, 10.6, 1, 4.6, 0x6a3a2c, .95);
			for (let i = 0; i < 8; i++) {
				const beam = smallBox(50 + i * 2.6, 5.6 + Math.sin(i / 7 * Math.PI) * 2.4, -40, 2.9, .32, .32, 0x7a4a30, .6, .5);
				beam.rotation.z = Math.cos(i / 7 * Math.PI) * .5;
				smallBox(50 + i * 2.6, 3.4, -40, .3, 4.4, .3, 0x7a4a30, .6, .5);
			}
			smallBox(59, 2.6, -40, 20, .5, 3.4, 0x8a94a4, .7);
			{
				const arch = new three.Mesh(new three.TorusGeometry(3.4, .8, 8, 20, Math.PI), mat(0x8a7a68, .95));
				arch.position.set(-64, 0, -32);
				scene.add(arch);
				smallBox(-64, 1.6, -32.4, 6.4, 3.2, .4, 0x14181f, 1);
			}
		}
		// --- factory entrance: gate, guard booth, barrier, turnstiles ---
		{
			const gx = -17, gz = 9.4;
			monkeySign(gx, 4.6, gz, 8.6);
			for (const dx of [-4.6, 4.6]) cyl(gx + dx, 2.1, gz, .16, 4.2, 0x3c4658);
			const booth = cyl(gx + 5.6, 1.25, gz + .6, 1.05, 2.5, 0xe8e2d2);
			booth.material = mat(0xe8e2d2, .7);
			const boothGlass = cyl(gx + 5.6, 1.75, gz + .6, 1.07, .85, 0x9fd4f2);
			boothGlass.material.emissive = new three.Color(0x8fc4e8); boothGlass.material.emissiveIntensity = .5;
			cyl(gx + 5.6, 2.72, gz + .6, 1.3, .22, 0x1450a0);
			signBoard(gx + 5.6, 3.25, gz + .6, 2.2, .62, "#1450a0", [{ text: "警衛室", size: 120 }]);
			const arm = smallBox(gx + 2.6, 1.12, gz + .9, 5.2, .13, .13, 0xf4efe4, .5);
			arm.rotation.z = .1;
			for (let i = 0; i < 5; i++) smallBox(gx + .4 + i * 1.1, 1.13 + i * .11, gz + .9, .55, .14, .14, 0xd63a2e, .5);
			smallBox(gx + 5.15, .55, gz + .9, .5, 1.1, .5, 0xd8dde2, .5, .3);
			for (let i = 0; i < 4; i++) {
				smallBox(gx - 3.4 + i * 1.05, .5, gz + .8, .62, 1, .9, 0xb9c2cc, .35, .7);
				const lampDot = smallBox(gx - 3.4 + i * 1.05, 1.06, gz + .8, .2, .07, .2, 0x2fe07a, .4);
				lampDot.material.emissive = new three.Color(0x2fe07a); lampDot.material.emissiveIntensity = 1.4;
			}
			for (let i = 0; i < 6; i++) {
				const cone = new three.Mesh(new three.ConeGeometry(.21, .58, 14), mat(0xe86a2e, .7));
				cone.position.set(gx - 5.4 + i * 2.15, .29, gz + 1.9);
				scene.add(cone);
				smallBox(gx - 5.4 + i * 2.15, .32, gz + 1.9, .3, .1, .3, 0xf4efe4, .6);
			}
			addCollider(gx + 5.6, gz + .6, 2.2, 2.2);
			addCollider(gx + 2.6, gz + .9, 5.4, .45);
			for (let i = 0; i < 4; i++) addCollider(gx - 3.4 + i * 1.05, gz + .8, .68, .95);
			for (const dx of [-4.6, 4.6]) addCollider(gx + dx, gz, .4, .4);
			// landscaped green belt + street trees along the front
			for (let x = -41; x <= 41; x += 4.1) {
				if (Math.abs(x - gx) < 6 || Math.abs(x) < 7.5 || Math.abs(x - 17) < 6 || Math.abs(x - 34) < 5 || x > 36) continue; // keep every door lane clear, studio (17) included
				smallBox(x, .28, 8.85, 3.6, .42, .8, 0x4c7a4a, 1);
				addCollider(x, 8.85, 3.6, .85);
				const trunk = cyl(x + 1.2, 1.15, 8.85, .09, 1.7, 0x6a4a30);
				trunk.rotation.z = ((x * 37) % 10 - 5) / 90;
				const crownG = new three.Group();
				[[0, 2.85, 0, .68], [.42, 2.45, .18, .46], [-.4, 2.55, -.15, .5], [.08, 3.3, -.2, .44]].forEach(([ox, oy, oz, r], ci) => {
					const puff = new three.Mesh(new three.SphereGeometry(r, 12, 9), mat([0x4e7d46, 0x5d8f52, 0x40663c, 0x6a9a58][ci], 1));
					puff.position.set(ox, oy, oz);
					puff.scale.y = 1.12;
					puff.castShadow = true;
					crownG.add(puff);
				});
				crownG.position.set(x + 1.2, 0, 8.85);
				scene.add(crownG);
				envSway.push({ g: crownG, off: x * .7 });
			}
			// zebra crossing
			for (let i = 0; i < 7; i++) smallBox(gx - 2.4 + i * .8, .1, 11.9, .48, .03, 3.4, 0xf4f4f0, .8);
		}
		// --- shuttle bus (parked, branded) + one cruising the road ---
		const buildBus = (x, z, ry) => {
			const bus = new three.Group();
			const body = new three.Mesh(new three.BoxGeometry(8.6, 2.5, 2.5), mat(0xf2f4f6, .4, .25));
			body.position.y = 1.75; bus.add(body);
			const stripe = new three.Mesh(new three.BoxGeometry(8.65, .55, 2.55), mat(0x1450a0, .45));
			stripe.position.y = 1.05; bus.add(stripe);
			const winBand = new three.Mesh(new three.BoxGeometry(8.2, .85, 2.56),
				new three.MeshStandardMaterial({ color: 0x24384e, roughness: .2, metalness: .5, emissive: 0xffd9a0, emissiveIntensity: .18 }));
			winBand.position.y = 2.35; bus.add(winBand);
			for (const wx of [-3, 3]) for (const wz of [-1.15, 1.15]) {
				const wheelM = new three.Mesh(new three.CylinderGeometry(.52, .52, .3, 18), mat(0x1c1f26, .9));
				wheelM.rotation.x = Math.PI / 2;
				wheelM.position.set(wx, .52, wz);
				bus.add(wheelM);
			}
			bus.position.set(x, 0, z); bus.rotation.y = ry;
			scene.add(bus);
			return bus;
		};
		buildBus(9, 12.3, 0); // 停靠區在東側路邊，不擋餐廳→便利商店與手搖店門口
		addCollider(9, 12.3, 8.8, 2.7);
		signBoard(9, 1.62, 10.98, 6.4, 1.05, "#f2f4f6", [
			{ text: "沒光科技員工交通車", size: 108, color: "#1450a0" },
			{ text: "Monkey Tech Shuttle", size: 62, color: "#3c5a78", weight: 600, en: true }
		], Math.PI);
		envBus = buildBus(18, 13.1, 0);
		envBusCollider = addCollider(18, 13.1, 8.8, 2.7);
		// --- scooter parking rows + bike shelter ---
		const scooterAt = (x, z, ry, color) => {
			const g = new three.Group();
			const bd = new three.Mesh(new three.BoxGeometry(1.45, .4, .42), mat(color, .5, .3));
			bd.position.y = .58; g.add(bd);
			const seat = new three.Mesh(new three.BoxGeometry(.7, .13, .4), mat(0x1d2130, .85));
			seat.position.set(-.3, .88, 0); g.add(seat);
			const shield = new three.Mesh(new three.BoxGeometry(.14, .72, .5), mat(color, .5, .3));
			shield.position.set(.68, .82, 0); shield.rotation.z = -.28; g.add(shield);
			for (const wx of [-.58, .58]) {
				const wh = new three.Mesh(new three.TorusGeometry(.25, .085, 9, 20), mat(0x14181f, .9));
				wh.position.set(wx, .27, 0); g.add(wh);
			}
			g.position.set(x, 0, z); g.rotation.y = ry;
			scene.add(g);
			const alongZ = Math.abs(Math.sin(ry)) > .6;
			addCollider(x, z, alongZ ? .62 : 1.65, alongZ ? 1.65 : .62);
			return g;
		};
		{
			const cols = [0x3c5a78, 0xd8dde2, 0x8a2f3a, 0x2e4a3a, 0x22262e, 0xc9a45c];
			for (let i = 0; i < 11; i++) {
				smallBox(-11.5 + i * 1.02, .09, 10.15, .07, .03, 1.9, 0xf4f4f0, .8);
				scooterAt(-11 + i * 1.02, 10.15, Math.PI / 2 + (i % 3 - 1) * .05, cols[i % 6]);
			}
			for (let i = 0; i < 8; i++) scooterAt(24.5 + i * 1.02, 10.15, Math.PI / 2, cols[(i + 2) % 6]);
			// bike shelter
			for (const dx of [-2.6, 2.6]) cyl(13.5 + dx, 1.3, 9.9, .07, 2.6, 0x8a94a4);
			const roof = smallBox(13.5, 2.68, 9.9, 6.2, .1, 2.1, 0x9fd4f2, .3, .2);
			roof.material.transparent = true; roof.material.opacity = .55; roof.rotation.x = .1;
			for (let i = 0; i < 6; i++) {
				const bx = 11.2 + i * .92;
				for (const wx of [-.34, .34]) {
					const wh = new three.Mesh(new three.TorusGeometry(.33, .028, 7, 22), mat(0x333a47, .5, .6));
					wh.position.set(bx + wx, .34, 9.9); scene.add(wh);
				}
				smallBox(bx, .68, 9.9, .78, .06, .06, cols[i % 6], .5, .4);
			}
		}
			addCollider(13.5, 9.9, 4.6, 1.1); // bikes only; roof overhang must not block the studio lane
		// --- Houli street segment: signs, traffic light, shops, poles ---
		{
			signBoard(-26.5, 3.5, 9.7, 4.6, 1.25, "#1450a0", [
				{ text: "中科后里園區", size: 128 },
				{ text: "Central Taiwan Science Park · Houli", size: 44, weight: 600, en: true }
			]);
			cyl(-28.4, 1.6, 9.7, .08, 3.2, 0x8a94a4); addCollider(-28.4, 9.7, .35, .35);
			cyl(-24.6, 1.6, 9.7, .08, 3.2, 0x8a94a4); addCollider(-24.6, 9.7, .35, .35);
			signBoard(-21.5, 3.1, 9.7, 2.5, .78, "#1d7a4a", [
				{ text: "后科路", size: 120 },
				{ text: "Houke Rd.", size: 52, weight: 600, en: true }
			]);
			cyl(-21.5, 1.5, 9.7, .07, 3, 0x8a94a4); addCollider(-21.5, 9.7, .35, .35);
			// traffic light with live countdown
			cyl(-23.6, 2.3, 10.1, .09, 4.6, 0x3c4658); addCollider(-23.6, 10.1, .4, .4);
			smallBox(-22.7, 4.55, 10.1, 1.9, .12, .12, 0x3c4658, .6, .4);
			smallBox(-21.95, 4.05, 10.1, .52, 1.25, .3, 0x1c1f26, .6);
			[0xd63a2e, 0xf2b02e, 0x2fe07a].forEach((c, i) => {
				const lampM = new three.Mesh(new three.CircleGeometry(.15, 20),
					new three.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .15 }));
				lampM.position.set(-21.95, 4.42 - i * .38, 9.94);
				lampM.rotation.y = Math.PI;
				scene.add(lampM);
				envTraffic.lights.push(lampM);
			});
			{
				const c = document.createElement("canvas"); c.width = c.height = 128;
				envTraffic.countCtx = c.getContext("2d");
				envTraffic.countTex = new three.CanvasTexture(c);
				const plate = new three.Mesh(new three.PlaneGeometry(.52, .52),
					new three.MeshBasicMaterial({ map: envTraffic.countTex, transparent: true }));
				plate.position.set(-21.95, 3.28, 9.94); plate.rotation.y = Math.PI;
				scene.add(plate);
				smallBox(-21.95, 3.28, 10.08, .56, .56, .24, 0x1c1f26, .6);
			}
			// waiting scooters at the light (gentle idle bob in animateLife)
			for (let i = 0; i < 4; i++) {
				const sc = scooterAt(-20.6 + (i % 2) * 1.15, 11.3 + Math.floor(i / 2) * 1.5, -Math.PI / 2, [0x3c5a78, 0xd8dde2, 0x8a2f3a, 0x22262e][i]);
				sc.userData.waiting = i;
				envSteam.push({ sp: null, scooter: sc, off: i * .23 });
			}
			smallBox(-20.05, .09, 12.05, 2.6, .03, 3.6, 0x3c5a78, .8); // two-stage left-turn box
			// ===== convenience store you can actually walk into =====
			const glassMat = () => new three.MeshStandardMaterial({
				color: 0xbfe0f5, transparent: true, opacity: .22, roughness: .08, metalness: .25,
				emissive: 0xffe9c4, emissiveIntensity: .12, side: three.DoubleSide
			});
			const shelfTex = (seed) => canvasTexture((g, w, h) => {
				g.fillStyle = "#e8e2d2"; g.fillRect(0, 0, w, h);
				const cols = ["#d63a2e", "#f2b02e", "#2e9e4f", "#2e7ab8", "#e8b64c", "#c96a9a", "#7ed491", "#f28a7a"];
				for (let row = 0; row < 4; row++) {
					g.fillStyle = "#9aa4ae"; g.fillRect(0, 58 + row * 62, w, 7);
					for (let i = 0; i < 11; i++) {
						g.fillStyle = cols[(i * 3 + row * 5 + seed) % cols.length];
						const pw = 26 + ((i * 37 + row * 13) % 18);
						g.fillRect(10 + i * 46, 14 + row * 62, pw, 44);
						g.fillStyle = "rgba(255,255,255,0.75)";
						g.fillRect(14 + i * 46, 22 + row * 62, pw - 8, 9);
					}
				}
			}, 512, 320, 1, 1);
			const spotRing = (x, z) => {
				const ring = new three.Mesh(new three.RingGeometry(.42, .55, 32),
					new three.MeshBasicMaterial({ color: 0xf5d78a, transparent: true, opacity: 0, side: three.DoubleSide, depthWrite: false }));
				ring.rotation.x = -Math.PI / 2;
				ring.position.set(x, .12, z);
				ring.renderOrder = 3;
				scene.add(ring);
				envSpotRings.push({ ring, x, z });
			};
			{
				const sx = 0, front = 13.7, back = 18.4, left = sx - 3.2, right = sx + 3.2; // 廠外便利商店：就在員工餐廳正對面，過斑馬線就到
				// floor, walls, roof (roof fades when you step inside)
				texPlane(sx, .085, (front + back) / 2, 6.4, back - front, tileTex("#eef0ea", "#cfd8ce", 4, 3), .28);
				box(sx, 1.9, back, 6.4, 3.8, .3, 0xe8e2d2, true);
				box(left, 1.9, (front + back) / 2, .3, 3.8, back - front, 0xe2dac8, true);
				box(right, 1.9, (front + back) / 2, .3, 3.8, back - front, 0xe2dac8, true);
				box(sx, 3.35, front, 6.4, .95, .3, 0x1d7a4a, true); // sign band wall
				const roof = smallBox(sx, 3.92, (front + back) / 2, 6.7, .18, back - front + .5, 0x7c838d, .8);
				roof.material.transparent = true;
				envRoofs.push({ mesh: roof, x0: left, x1: right, z0: front - .4, z1: back });
				signBoard(sx, 4.35, front + .1, 6.2, 1.15, "#1d7a4a", [
					{ text: "微光便利商店", size: 132, color: "#ffffff" },
					{ text: "24H · 咖啡 · 影印 · 御飯糰", size: 50, color: "#d8f2e2", weight: 600 }
				], Math.PI);
				glowSprite(sx, 4.3, front - .5, 5.5, "rgba(140,240,180,").material.opacity = .35;
				// glass front with a real door opening in the middle
				for (const [gx, gw] of [[left + .95, 1.9], [right - .95, 1.9]]) { // door opening -1.3..1.3, wide and obvious
					const glass = smallBox(gx, 1.42, front, gw, 2.85, .07, 0xbfe0f5, .1, .2);
					glass.material = glassMat();
					addCollider(gx, front, gw, .3);
					// diagonal reflection streak
					const streak = new three.Mesh(new three.PlaneGeometry(.5, 2.6),
						new three.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .14, depthWrite: false, side: three.DoubleSide }));
					streak.position.set(gx - .4, 1.5, front - .06);
					streak.rotation.z = .35;
					scene.add(streak);
				}
				for (const mx of [left + .05, left + 1.92, right - 1.92, right - .05])
					smallBox(mx, 1.42, front, .1, 2.9, .12, 0x3c4658, .45, .5);
				smallBox(sx, 2.92, front, 2.7, .14, .14, 0x3c4658, .45, .5);
				// automatic sliding doors
				const doorL = smallBox(sx - .63, 1.42, front, 1.24, 2.8, .06, 0xbfe0f5, .1, .2);
				doorL.material = glassMat();
				const doorR = smallBox(sx + .63, 1.42, front, 1.24, 2.8, .06, 0xbfe0f5, .1, .2);
				doorR.material = glassMat();
				signBoard(sx, 3.12, front - .12, 1.7, .42, "#f4efe4", [{ text: "自動門 · 歡迎光臨", size: 92, color: "#1d7a4a" }], Math.PI);
				envDoors.push({ doorL, doorR, cx: sx, cz: front, open: 0, wasOpen: false });
				// interior: shelf rows with product faces, fridge wall, counter
				for (const [shx, seed] of [[sx - 2.3, 1], [sx - 1.15, 4]]) { // shelves west, centre aisle stays walkable
					const shelf = box(shx, .95, 16.3, .85, 1.9, 3.1, 0xd8dde2, true);
					shelf.castShadow = false;
					for (const side of [-1, 1]) {
						const face = new three.Mesh(new three.PlaneGeometry(3.0, 1.75),
							new three.MeshStandardMaterial({ map: shelfTex(seed + side), roughness: .7 }));
						face.position.set(shx + side * .44, .98, 16.3);
						face.rotation.y = side * Math.PI / 2;
						scene.add(face);
					}
				}
				// fridge along the back wall, drinks behind glass
				box(sx - 1.5, 1.25, 17.95, 3.4, 2.5, .7, 0xd8dde2, true);
				const fridgeFace = new three.Mesh(new three.PlaneGeometry(3.2, 2.2),
					new three.MeshStandardMaterial({ map: shelfTex(7), roughness: .25, emissive: 0xbfe0f5, emissiveIntensity: .18 }));
				fridgeFace.position.set(sx - 1.5, 1.3, 17.58);
				fridgeFace.rotation.y = Math.PI;
				scene.add(fridgeFace);
				// counter + register + coffee machine (aligned with the
				// Blender model); the clerk stands clear at its north end
				box(sx + 2.35, .55, 17.0, 1.1, 1.1, 1.8, 0x2e7a4f, true);
				smallBox(sx + 2.35, 1.16, 17.0, 1.2, .1, 1.9, 0xf4efe4, .5);
				smallBox(sx + 2.35, 1.45, 16.55, .55, .5, .45, 0x22262e, .4, .3);
				const regScr = smallBox(sx + 2.35, 1.62, 16.28, .45, .34, .04, 0xbfe0f5, .2);
				regScr.material.emissive = new three.Color(0x8fc4e8); regScr.material.emissiveIntensity = .9;
				smallBox(sx + 2.45, 1.5, 17.55, .6, .72, .55, 0x8a2f3a, .4, .3);
				poster(sx + 2.35, 2.35, 18.22, "咖啡\n第二杯半價", "#f4efe4", "#8a2f24", 1.15, .85).rotation.y = Math.PI;
				FIGURE_STYLE.clerk = { skin: 0xf6d7b8, hair: 0x33241a, hairStyle: "ponytail", top: 0x1d7a4a, inner: 0xffffff, pants: 0x2e3444, height: .96, build: .92, capColor: 0x1d7a4a };
				const clerk = buildFigure("clerk", "店員小琪");
				clerk.group.position.set(sx + 2.35, 0, 15.5);
				clerk.heading = -.8; clerk.targetHeading = -.8;
				clerk.baseX = sx + 2.35; clerk.baseZ = 15.5;
				addCollider(sx + 2.35, 15.5, .84, .84, "clerk");
				// window seating + stools
				box(left + .85, .52, 14.35, 1.5, .08, .55, 0xd9c9a3, true); // window table hugs the wall, door lane clear
				for (const dx of [-.55, .55]) {
					cyl(left + .85 + dx, .32, 14.95, .24, .64, 0x8a94a4);
					addCollider(left + .85 + dx, 14.95, .5, .5);
				}
				// newspaper rack + notice board with the 1/10 poster
				box(right - .45, .75, 14.5, .55, 1.5, .9, 0x3c4658, true);
				poster(right - .45, 1.15, 14.02, "爭議延燒\n條文呢？", "#f4efe4", "#24304a", .5, .72).rotation.y = Math.PI;
				poster(left + .18, 1.85, 15.6, "1/10 台中工會\n臨時會員大會\n讓我們拿回工會主控權", "#11131c", "#f5d78a", 1.35, 1.5).rotation.y = Math.PI / 2;
				poster(left + .18, 1.7, 17.3, "近日說明\n第 59 天", "#f7f2e2", "#8a2f24", 1.0, .85).rotation.y = Math.PI / 2;
				// ceiling lights + interior glow
				for (const dz of [15.2, 16.8]) {
					const panel = smallBox(sx, 3.72, dz, 3.6, .07, .7, 0xfff6e0, .35);
					panel.material.emissive = new three.Color(0xfff1cf);
					panel.material.emissiveIntensity = 1.15;
					panel.material.transparent = true;
					envRoofs.push({ mesh: panel, x0: left, x1: right, z0: front - .4, z1: back, keep: .25 });
				}
				const storeLight = new three.PointLight(0xfff1d8, 20, 11, 1.8);
				storeLight.position.set(sx, 3.2, 16.2);
				scene.add(storeLight);
				glowSprite(sx, 2.2, front - .8, 6, "rgba(255,233,196,").material.opacity = .3;
				// potted plants flanking the door
				for (const dx of [-2.75, 2.75]) {
					cyl(sx + dx, .32, front - .55, .3, .64, 0x9a5b43);
					const leaf = new three.Mesh(new three.SphereGeometry(.42, 12, 9), mat(0x4e7d46, 1));
					leaf.position.set(sx + dx, .95, front - .55);
					leaf.scale.y = 1.2;
					scene.add(leaf);
					addCollider(sx + dx, front - .55, .65, .65);
				}
				SHOP_SPOTS.push(
					{ id: "clerk", label: "店員小琪（買東西）", x: sx + .72, z: 16.9, r: 2.1 },
					{ id: "storeBoard", label: "公告欄", x: left + 1.85, z: 14.3, r: 2.1 },
					{ id: "storeSeat", label: "窗邊座位", x: left + .85, z: 14.15, r: 1.7 }
				);
				spotRing(sx + .72, 16.9); spotRing(left + 1.85, 14.3);
			}
			// ===== breakfast shop: counter you cannot walk through =====
			{
				const bx = -38.2, front = 13.7, back = 17.6, left = bx - 3.2, right = bx + 3.2;
				texPlane(bx, .085, (front + back) / 2, 6.4, back - front, tileTex("#e8dcc4", "#b98a5e", 4, 3), .5);
				box(bx, 1.9, back, 6.4, 3.8, .3, 0xe8d2ae, true);
				box(left, 1.9, (front + back) / 2, .3, 3.8, back - front, 0xe2cfae, true);
				box(right, 1.9, (front + back) / 2, .3, 3.8, back - front, 0xe2cfae, true);
				box(bx, 3.35, front, 6.4, .95, .3, 0xf2b02e, true);
				const roof = smallBox(bx, 3.92, (front + back) / 2, 6.7, .18, back - front + .5, 0x8a6a44, .85);
				roof.material.transparent = true;
				envRoofs.push({ mesh: roof, x0: left, x1: right, z0: front - .4, z1: back });
				signBoard(bx, 4.35, front + .1, 6.2, 1.15, "#f2b02e", [
					{ text: "阿姨早餐", size: 140, color: "#5a3410" },
					{ text: "蛋餅 · 蘿蔔糕 · 豆漿 · 飯糰", size: 52, color: "#7a4a16", weight: 600 }
				], Math.PI);
				// serving counter across the front, with a gap only for staff
				box(bx - .7, .62, 14.15, 4.9, 1.24, .85, 0xb08a5e, true);
				smallBox(bx - .7, 1.3, 14.15, 5.0, .1, .95, 0xd9dde2, .35, .5);
				box(right - .55, 1.4, front, .9, 2.8, .25, 0xe8d2ae, true);
				// handwritten menu, slightly crooked
				const menu = poster(bx - 1.9, 2.45, front - .08, "蛋餅 35\n蘿蔔糕 40\n豆漿 20", "#f7f2e2", "#5a3410", 1.5, 1.35);
				menu.rotation.y = Math.PI; menu.rotation.z = -.035;
				poster(bx + 1.6, 2.4, front - .08, "夜班下班\n先吃飽", "#f7f2e2", "#8a2f24", 1.25, 1.05).rotation.y = Math.PI;
				// griddle, steamers, soy-milk vat behind the counter
				smallBox(bx - 1.6, 1.42, 14.15, 1.7, .12, .8, 0x3c4046, .35, .7);
				for (let i = 0; i < 3; i++) cyl(bx + .55, 1.45 + i * .17, 14.2, .34, .16, 0xd9c9a3);
				cyl(bx - 2.9, 1.55, 14.15, .3, .5, 0xb8c0c8);
				for (let i = 0; i < 4; i++) {
					const sp = glowSprite(bx - 1.9 + i * .35, 1.7 + i * .1, 14.15, .5, "rgba(255,255,255,");
					sp.material.opacity = .18;
					envSteam.push({ sp, off: i / 4, x: bx - 1.9 + i * .35, y0: 1.65, z: 14.15 });
				}
				FIGURE_STYLE.auntie = { skin: 0xe8b98f, hair: 0x4a4038, hairStyle: "bun", top: 0xd98a4a, pants: 0x5e4638, height: .95, build: 1.08, apron: true };
				const auntie = buildFigure("auntie", "早餐店阿姨");
				auntie.group.position.set(bx - .6, 0, 15.35);
				auntie.heading = Math.PI; auntie.targetHeading = Math.PI;
				auntie.baseX = bx - .6; auntie.baseZ = 15.35;
				addCollider(bx - .6, 15.35, .84, .84, "auntie");
				const bfLight = new three.PointLight(0xffd9a0, 14, 9, 1.8);
				bfLight.position.set(bx, 3.1, 15.6);
				scene.add(bfLight);
				// plastic chairs + small tables out front (solid, sit-able spot)
				for (let i = 0; i < 4; i++) {
					const cxp = bx - 1.9 + i * 1.25;
					smallBox(cxp, .46, 12.55, .52, .08, .52, [0xd63a2e, 0x2e7ab8, 0x2e9e4f, 0xf2b02e][i], .7);
					smallBox(cxp, .74, 12.3, .52, .52, .07, [0xd63a2e, 0x2e7ab8, 0x2e9e4f, 0xf2b02e][i], .7);
					addCollider(cxp, 12.5, .58, .58);
				}
				for (const dx of [-1.3, 1.1]) {
					cyl(bx + dx, .72, 13.05, .55, .07, 0xe6dcc4);
					cyl(bx + dx, .36, 13.05, .07, .72, 0x8a94a4);
					addCollider(bx + dx, 13.05, 1.05, 1.05);
				}
				SHOP_SPOTS.push({ id: "auntie", label: "早餐店阿姨（點餐）", x: bx - .7, z: 13.15, r: 2.2 });
				spotRing(bx - .7, 13.15);
			}
			// drink kiosk between the shops: solid, lit, someone inside
			{
				const kx = -27.1, kz = 14.6;
				box(kx, 1.45, kz, 2.0, 2.9, 1.7, 0x7a3a6a, true);
				const kglass = smallBox(kx, 1.55, kz - .88, 1.7, 1.7, .07, 0xbfe0f5, .12, .2);
				kglass.material = glassMat();
				signBoard(kx, 3.35, kz - .8, 2.3, 1.0, "#7a3a6a", [
					{ text: "后里手搖", size: 118 },
					{ text: "珍珠奶茶 · 半糖少冰", size: 56, color: "#ffd9ec", weight: 600 }
				], Math.PI);
				box(kx, .55, kz - 1.05, 1.9, 1.1, .4, 0x5e2c52, true);
				SHOP_SPOTS.push({ id: "drink", label: "后里手搖", x: kx, z: kz - 1.75, r: 1.9 });
				spotRing(kx, kz - 1.75);
			}
			// zebra crossing: cafeteria door -> convenience store door, straight across
			for (let i = 0; i < 5; i++) smallBox(-1.6 + i * .8, .1, 11.55, .48, .03, 3.9, 0xf4f4f0, .8);
			signBoard(4.15, 2.5, 13.35, 2.5, .78, "#1d7a4a", [{ text: "餐廳對面 · 便利商店", size: 92 }], Math.PI);
			cyl(4.15, 1.1, 13.35, .06, 2.2, 0x8a94a4); addCollider(4.15, 13.35, .32, .32);
			// old store lot (west street): night-shift pocket park, not a hole
			{
				texPlane(-31.5, .085, 16.05, 6.4, 4.7, tileTex("#cfd8ce", "#9db89a", 4, 3), .6);
				poster(-34.55, 1.85, 15.6, "微光便利商店\n遷至員工餐廳對面\n過斑馬線就到", "#1d7a4a", "#ffffff", 1.5, 1.5).rotation.y = Math.PI / 2;
				box(-34.7, 1.5, 15.6, .18, 3, 2.2, 0xe2dac8, true);
				for (const dx of [-1.7, 1.7]) {
					box(-31.5 + dx, .52, 16.4, 1.9, .1, .55, 0x8a6a44, true);
					box(-31.5 + dx, .85, 16.72, 1.9, .55, .09, 0x8a6a44, true);
				}
				for (const dx of [-2.7, 0, 2.7]) {
					cyl(-31.5 + dx, .32, 17.7, .34, .64, 0x9a5b43);
					const leaf = new three.Mesh(new three.SphereGeometry(.48, 12, 9), mat(0x4e7d46, 1));
					leaf.position.set(-31.5 + dx, 1.0, 17.7); leaf.scale.y = 1.15; scene.add(leaf);
					addCollider(-31.5 + dx, 17.7, .7, .7);
				}
				SHOP_SPOTS.push({ id: "oldLot", label: "夜班小公園（原便利商店）", x: -31.5, z: 15.4, r: 2.2 });
			}
			// ===== Houli eggs: three viewpoints with small stories =====
			{
				// ferris-wheel viewpoint, plaza NE corner
				cyl(40.4, .55, -5.2, .09, 1.1, 0x3c4658); addCollider(40.4, -5.2, .45, .45);
				const scope = smallBox(40.4, 1.28, -5.2, .22, .22, .85, 0x24304a, .4, .5); scope.rotation.x = -.5;
				signBoard(40.4, 2.15, -5.2, 2.4, .72, "#24304a", [{ text: "摩天輪觀景點", size: 104 }]);
				// red-brick stable corner, by the plaza poster
				box(27.4, .42, -4.6, 1.5, .84, .8, 0xd9b96a, true); // hay bale
				cyl(27.4, .42, -4.6, .42, .84, 0xc9a45c).rotation.z = Math.PI / 2;
				signBoard(29.2, 3.15, -5.35, 2.6, .72, "#7a3a2c", [{ text: "馬場紅磚牆", size: 110 }]);
				// sugar-factory chimney viewpoint, west end of the street
				for (let i = 0; i < 6; i++) smallBox(-41.6 + i * .62, .09, 12.2, .4, .04, 1.15, 0x6a4a30, .9);
				for (const dz of [-.36, .36]) smallBox(-40.05, .13, 12.2 + dz, 3.9, .05, .09, 0x8a94a4, .35, .7);
				signBoard(-40.1, 2.3, 13.5, 2.7, .8, "#5a4632", [{ text: "糖廠煙囪觀景點", size: 100 }], Math.PI);
				cyl(-40.1, 1.05, 13.5, .06, 2.1, 0x8a94a4); addCollider(-40.1, 13.5, .32, .32);
				SHOP_SPOTS.push(
					{ id: "eggFerris", label: "🎡 摩天輪觀景點", x: 40.4, z: -3.9, r: 2.1 },
					{ id: "eggStable", label: "🐴 馬場紅磚牆", x: 29.2, z: -3.8, r: 2.1 },
					{ id: "eggChimney", label: "🏭 糖廠煙囪觀景點", x: -40.1, z: 11.2, r: 2.1 },
					{ id: "relayDesk", label: "委託書桌（接龍終點）", x: 31.6, z: -1.15, r: 2.3 }
				);
				spotRing(40.4, -3.9); spotRing(29.2, -3.8); spotRing(-40.1, 11.2);
			}
			scooterAt(-29.2, 12.9, .4, 0xd8dde2);
			scooterAt(-33.9, 12.75, -.3, 0x3c5a78);
			// bus stop
			cyl(-14.5, 1.5, 9.8, .06, 3, 0x8a94a4); addCollider(-14.5, 9.8, .35, .35);
			signBoard(-14.5, 2.9, 9.8, 1.5, 1.9, "#f4efe4", [
				{ text: "公車站", size: 128, color: "#1450a0" },
				{ text: "沒光科技", size: 84, color: "#333a47" },
				{ text: "交通車停靠", size: 64, color: "#7a5a24" }
			]);
			// utility poles + sagging wires
			const poleTops = [];
			for (let x = -42; x <= 42; x += 10.5) {
				if (Math.abs(x) < 2.2 || Math.abs(x + 38.2) < 3.4) { poleTops.push(x); continue; } // 電線桿不擋便利商店自動門
				cyl(x, 3.4, 13.55, .11, 6.8, 0x6a6258);
				addCollider(x, 13.55, .42, .42);
				smallBox(x, 6.35, 13.55, 1.7, .1, .1, 0x6a6258, .8);
				poleTops.push(x);
			}
			const wireMat = new three.LineBasicMaterial({ color: 0x22262e, transparent: true, opacity: .75 });
			for (let i = 0; i < poleTops.length - 1; i++) for (const dy of [0, -.45]) {
				const pts = [];
				for (let k = 0; k <= 12; k++) {
					const f = k / 12;
					pts.push(new three.Vector3(poleTops[i] + (poleTops[i + 1] - poleTops[i]) * f,
						6.35 + dy - Math.sin(f * Math.PI) * .55, 13.55));
				}
				scene.add(new three.Line(new three.BufferGeometry().setFromPoints(pts), wireMat));
			}
		}
		// --- Houli Station across from the plaza ---
		{
			const sx2 = 38, sz2 = 15.2;
			const facade = new three.Mesh(new three.CylinderGeometry(9.5, 9.5, 5.6, 28, 1, true, Math.PI * 1.18, Math.PI * .64),
				new three.MeshStandardMaterial({ color: 0xe8e2d2, roughness: .8, side: three.DoubleSide }));
			facade.position.set(sx2, 2.8, sz2 + 6.4);
			scene.add(facade);
			smallBox(sx2, 5.85, sz2 + .4, 13.5, .5, 2.6, 0x8a94a4, .7);
			signBoard(sx2, 4.7, sz2 - .55, 9.5, 1.7, "#f4efe4", [
				{ text: "后里車站", size: 168, color: "#1450a0", spacing: 30 },
				{ text: "Houli Station", size: 76, color: "#3c5a78", weight: 600, en: true, spacing: 4 }
			], Math.PI);
			const glass = smallBox(sx2, 1.6, sz2 - .3, 10.5, 3, .12, 0xbfe0f5, .18, .2);
			glass.material.emissive = new three.Color(0xffe9c4); glass.material.emissiveIntensity = .65;
			for (let i = 0; i < 6; i++) smallBox(sx2 - 4.4 + i * 1.76, 1.6, sz2 - .42, .1, 3, .1, 0x8a94a4, .5, .5);
			addCollider(sx2, sz2 + 1.6, 13.2, 4.6);
			// yellow grid (no-parking) + taxi queue + pickup scooters
			for (let i = 0; i < 6; i++) {
				const line = smallBox(sx2 - 5 + i * 2, .1, 12.6, .14, .03, 3.2, 0xf2c02e, .8);
				line.rotation.y = .6;
				const line2 = smallBox(sx2 - 5 + i * 2, .1, 12.6, .14, .03, 3.2, 0xf2c02e, .8);
				line2.rotation.y = -.6;
			}
			for (let i = 0; i < 2; i++) {
				const tx = sx2 - 7.5 + i * 5.4;
				smallBox(tx, .78, 12.7, 4.3, .85, 1.85, 0xf2c02e, .4, .3);
				smallBox(tx - .15, 1.5, 12.7, 2.3, .72, 1.7, 0x24384e, .25, .4);
				signBoard(tx, 2.05, 12.7, 1.15, .42, "#1c1f26", [{ text: "TAXI", size: 110, color: "#ffd94a", en: true }], Math.PI);
				addCollider(tx, 12.7, 4.4, 2.0);
				for (const wx of [-1.45, 1.45]) for (const wz of [-.85, .85]) {
					const wh = new three.Mesh(new three.CylinderGeometry(.36, .36, .24, 16), mat(0x1c1f26, .9));
					wh.rotation.x = Math.PI / 2; wh.position.set(tx + wx, .36, 12.7 + wz);
					scene.add(wh);
				}
			}
			scooterAt(sx2 + 6.8, 12.6, .5, 0x8a2f3a);
			scooterAt(sx2 + 8, 12.7, -.4, 0xd8dde2);
			signBoard(sx2 + 7.4, 2.6, 13.4, 2.3, 1.5, "#24304a", [
				{ text: "機車接送區", size: 104 },
				{ text: "往后豐鐵馬道 →", size: 66, color: "#f5d78a" }
			], Math.PI);
			cyl(sx2 + 7.4, 1.1, 13.4, .07, 2.2, 0x8a94a4); addCollider(sx2 + 7.4, 13.4, .35, .35);
		}
		// --- plaza: banner, proxy table, saxophone landmark, tour posters ---
		{
			for (const dx of [-4.6, 4.6]) { cyl(34 + dx, 2.6, -4.9, .09, 5.2, 0x6a4a30); addCollider(34 + dx, -4.9, .4, .4); }
			addCollider(31.6, -2.6, 3.5, 1.4);
			addCollider(27.2, 9.6, 1.24, 1.24);
			signBoard(34, 4.55, -4.9, 9.6, 1.5, "#11131c", [
				{ text: "讓我們拿回工會主控權", size: 132, color: "#f5d78a", spacing: 10 },
				{ text: "1/10 台中工會臨時會員大會", size: 72, color: "#ffffff" },
				{ text: "拚成會、改選理監事", size: 62, color: "#ffffff" }
			]);
			smallBox(31.6, .78, -2.6, 3.4, .1, 1.3, 0xe8e2d2, .7);
			for (const dx of [-1.5, 1.5]) smallBox(31.6 + dx, .38, -2.6, .1, .76, 1.1, 0x8a6a44, .8);
			for (let i = 0; i < 7; i++) {
				const paper = smallBox(30.5 + i * .38, .86 + (i % 3) * .015, -2.6 + (i % 2 ? .22 : -.2), .34, .02, .48, 0xf7f2e2, .95);
				paper.rotation.y = (i % 5 - 2) * .22;
			}
			signBoard(31.6, 1.5, -3.35, 2.6, .72, "#f4efe4", [{ text: "委託書放這裡", size: 104, color: "#8a2f24" }]);
			// saxophone sculpture: Houli is Taiwan's saxophone hometown
			const sax = new three.Group();
			const gold = new three.MeshStandardMaterial({ color: 0xd9a441, roughness: .3, metalness: .85 });
			const bodyS = new three.Mesh(new three.CylinderGeometry(.13, .16, 1.9, 14), gold);
			bodyS.position.y = 1.35; sax.add(bodyS);
			const bend = new three.Mesh(new three.TorusGeometry(.42, .13, 10, 20, Math.PI), gold);
			bend.position.set(.42, .42, 0); bend.rotation.z = Math.PI; sax.add(bend);
			const bell = new three.Mesh(new three.ConeGeometry(.42, .62, 18, 1, true), gold);
			bell.position.set(.84, .95, 0); bell.rotation.z = -.5; sax.add(bell);
			const neck = new three.Mesh(new three.TorusGeometry(.3, .07, 8, 16, Math.PI * .8), gold);
			neck.position.set(-.24, 2.32, 0); neck.rotation.z = 2.4; sax.add(neck);
			sax.position.set(27.2, 0, 9.6); sax.rotation.y = -.5;
			scene.add(sax);
			cyl(27.2, .22, 9.6, .62, .44, 0x8a94a4);
			signBoard(27.2, 3.15, 9.6, 2.7, .8, "#24304a", [
				{ text: "薩克斯風故鄉", size: 104, color: "#f5d78a" },
				{ text: "后里 · Houli", size: 56, weight: 600 }
			]);
			poster(29.2, 2.1, -5.3, "后里馬場\n紅磚馬廄", "#7a3a2c", "#ffe3b3", 1.5, 1.05);
			poster(38.9, 2.1, -5.3, "中社花市\n花海正開", "#2e5a3a", "#eaffea", 1.5, 1.05);
			poster(4.9, 2.35, -7.7, "后豐鐵馬道\n九號隧道", "#24304a", "#cfe4ff", 1.5, 1.05);
			poster(-13.2, 2.35, -7.7, "泰安舊車站\n月台", "#4a3a2c", "#ffe3b3", 1.5, 1.05);
		}

		// ===== collision audit: furniture & props the hero used to clip =====
		{
			const hx3 = ZONE_X.home, ox3 = ZONE_X.office, sx3 = ZONE_X.studio, px3 = ZONE_X.plaza;
			addCollider(hx3 + 6.9, -3.4, .7, 3.3);            // bookshelf
			addCollider(hx3 - 6.6, 3.2, 1.9, 2.7);            // sofa
			addCollider(hx3 - 4.1, 1.2, 1.6, 2.3);            // coffee table
			addCollider(hx3 - 6.7, -1.5, .55, .55);           // floor lamp
			addCollider(hx3 - 6.4, 5.5, .95, .95);            // plant
			addCollider(hx3 + 6.4, 10.6, 1.7, .8);            // home scooter
			for (let i = 0; i < 3; i++) addCollider(ox3 - 6.6 + i * 6.6, 5.6, .72, .72); // office plants
			addCollider(ox3 + 6.8, 5.8, .9, .9);              // water dispenser
			addCollider(7.6, -6.9, 1.25, .9);                 // vending machine
			addCollider(sx3 + 4.75, 3.5, 2.5, .55);           // studio shelf, visual size
			for (const dx of [-3, 3]) addCollider(px3 + dx * 1.9, 6.8, .45, .45); // plaza lamp poles
			addCollider(px3 + 5.5, -3.5, .5, .5);
			addCollider(px3 - 5.5, -3.3, .5, .5);
			// south boundary behind the shops / station so the extended
			// walk area never leaks behind the facades
			addCollider(0, 19.1, 92, .8);
			addCollider(-43.2, 15, .8, 9);
			addCollider(43.2, 15, .8, 9);
		}
		// ===== lived-in factory detail (specific, not generic) =====
		{
			const ox4 = ZONE_X.office;
			// handover whiteboard + machine plates + cleanroom suits rack
			poster(ox4 - 6.9, 2.5, -2, "交接班\n機台 A-12 待確認\non-call：小林", "#f4f1e6", "#24304a", 1.7, 1.25).rotation.y = Math.PI / 2;
			for (let i = 0; i < 3; i++) poster(ox4 - 4.6 + i * 4.6, 2.15, -5.62, "機台 A-" + (12 + i * 7), "#24304a", "#f5d78a", 1.15, .42);
			smallBox(ox4 + 7.1, 1.5, 1.8, .18, 3, 2.6, 0x8a94a4, .5, .5);
			for (let i = 0; i < 4; i++) {
				const suit = new three.Mesh(new three.CapsuleGeometry(.21, .85, 5, 12), mat(0xf2f4f6, .9));
				suit.position.set(ox4 + 6.85, 1.25, .85 + i * .62);
				suit.castShadow = true;
				scene.add(suit);
			}
			addCollider(ox4 + 6.95, 1.8, .65, 2.7);
			// shuttle timetable at the bus stop
			poster(-14.5, 1.75, 9.72, "交通車\n07:10 17:40\n廠門口", "#f4efe4", "#1450a0", .95, 1.15).rotation.y = Math.PI;
			// cafeteria TV with a scrolling news ticker (fictional)
			const tvC = document.createElement("canvas"); tvC.width = 640; tvC.height = 360;
			const tvTex = new three.CanvasTexture(tvC); tvTex.colorSpace = three.SRGBColorSpace;
			const tv = new three.Mesh(new three.PlaneGeometry(2.7, 1.52),
				new three.MeshStandardMaterial({ map: tvTex, emissive: 0xffffff, emissiveMap: tvTex, emissiveIntensity: .75, roughness: .35 }));
			tv.position.set(6.7, 3.05, -7.7);
			scene.add(tv);
			smallBox(6.7, 3.05, -7.78, 2.85, 1.66, .08, 0x14181f, .5, .3);
			envTvTicker = { ctx: tvC.getContext("2d"), tex: tvTex, last: -1 };
			// reporter + camera far outside the gate (distant, restrained)
			FIGURE_STYLE.reporter = { skin: 0xf2c9a4, hair: 0x241c14, hairStyle: "ponytail", top: 0x8a2f3a, pants: 0x2e3444, height: .97, build: .92 };
			FIGURE_STYLE.cameraman = { skin: 0xe0ac82, hair: 0x1e1a16, hairStyle: "cap", top: 0x333a47, pants: 0x2e3444, height: 1.0, build: 1.05, capColor: 0x14181f };
			const rep1 = buildFigure("reporter", null);
			rep1.group.position.set(-9.2, 0, 9.3); rep1.heading = Math.PI; rep1.targetHeading = Math.PI; rep1.baseX = -9.2; rep1.baseZ = 9.3;
			const cam1 = buildFigure("cameraman", null);
			cam1.group.position.set(-7.9, 0, 9.3); cam1.heading = Math.PI + .5; cam1.targetHeading = Math.PI + .5; cam1.baseX = -7.9; cam1.baseZ = 9.3;
			smallBox(-8.15, 1.55, 9.65, .55, .34, .8, 0x14181f, .45, .4).rotation.y = .5;
			addCollider(-9.2, 9.3, .7, .7, "reporter"); addCollider(-7.9, 9.3, .7, .7, "cameraman");
			// road surface: asphalt, worn lane paint, tactile paving, drains
			const roadTex = canvasTexture((g, w, h) => {
				g.fillStyle = "#3c4046"; g.fillRect(0, 0, w, h);
				grain(g, w, h, 2600, .09);
				g.fillStyle = "rgba(244,244,240,0.75)";
				for (let x = 0; x < w; x += 128) g.fillRect(x, h / 2 - 4, 72, 8);
				g.fillStyle = "rgba(60,64,70,0.55)";
				for (let i = 0; i < 260; i++) g.fillRect(Math.random() * w, h / 2 - 6 + Math.random() * 12, 7, 3);
			}, 512, 256, 14, 1);
			texPlane(0, .068, 12.55, 92, 2.5, roadTex, .94);
			const tactileTex = canvasTexture((g, w, h) => {
				g.fillStyle = "#c9a441"; g.fillRect(0, 0, w, h);
				g.fillStyle = "rgba(90,64,20,0.55)";
				for (let x = 16; x < w; x += 42) for (let y = 16; y < h; y += 42) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
			}, 512, 128, 22, 1);
			texPlane(0, .072, 9.62, 92, .42, tactileTex, .9);
			for (let x = -40; x <= 40; x += 11.5) {
				const drain = smallBox(x, .075, 11.15, 1.15, .02, .34, 0x2c3038, .6, .5);
				drain.castShadow = false;
				const stain = new three.Mesh(new three.CircleGeometry(.85, 20),
					new three.MeshBasicMaterial({ color: 0x14181f, transparent: true, opacity: .16, depthWrite: false }));
				stain.rotation.x = -Math.PI / 2;
				stain.position.set(x + 3.4, .074, 10.6);
				stain.scale.set(1.5, .7, 1);
				scene.add(stain);
			}

			// a scooter actually riding the road, rider and all
			{
				const ride = new three.Group();
				const bd = new three.Mesh(new three.BoxGeometry(1.5, .42, .44), mat(0x8a2f3a, .45, .3));
				bd.position.y = .58; ride.add(bd);
				const seat = new three.Mesh(new three.BoxGeometry(.72, .14, .42), mat(0x1d2130, .85));
				seat.position.set(-.32, .9, 0); ride.add(seat);
				const shield = new three.Mesh(new three.BoxGeometry(.14, .74, .52), mat(0x8a2f3a, .45, .3));
				shield.position.set(.7, .84, 0); shield.rotation.z = -.28; ride.add(shield);
				for (const wx of [-.6, .6]) {
					const wh = new three.Mesh(new three.TorusGeometry(.26, .09, 9, 20), mat(0x14181f, .9));
					wh.position.set(wx, .28, 0); ride.add(wh);
				}
				const riderBody = new three.Mesh(new three.CapsuleGeometry(.27, .48, 5, 12), mat(0x2e5a8a, .85));
				riderBody.position.set(-.18, 1.42, 0); riderBody.rotation.z = -.16; ride.add(riderBody);
				const riderHead = new three.Mesh(new three.SphereGeometry(.25, 16, 12), mat(0xf2c9a4, .6));
				riderHead.position.set(-.05, 2.02, 0); ride.add(riderHead);
				const helmet = new three.Mesh(new three.SphereGeometry(.275, 16, 10, 0, Math.PI * 2, 0, Math.PI * .55), mat(0xf4efe4, .35));
				helmet.position.set(-.05, 2.06, 0); ride.add(helmet);
				ride.traverse((o) => { o.castShadow = true; });
				ride.position.set(-40, 0, 11.75);
				scene.add(ride);
				envScooterRide = ride;
				envScooterCollider = addCollider(-40, 11.75, 1.8, .8);
			}
			// a coworker crossing at the gate zebra, back and forth
			{
				FIGURE_STYLE.crossing = { ...FIGURE_STYLE.cf, top: 0xc9a45c };
				const fig = buildFigure("crossing", null);
				fig.group.position.set(-17, 0, 11);
				fig.baseX = -17; fig.baseZ = 11;
				envPedestrian = fig;
			}
			// sky gradient backdrop + drifting clouds
			const skyC = document.createElement("canvas"); skyC.width = 64; skyC.height = 512;
			const sg = skyC.getContext("2d");
			const grad = sg.createLinearGradient(0, 0, 0, 512);
			grad.addColorStop(0, "#5d8fc4"); grad.addColorStop(.55, "#a8c8e4"); grad.addColorStop(1, "#f2dfba");
			sg.fillStyle = grad; sg.fillRect(0, 0, 64, 512);
			const skyTex = new three.CanvasTexture(skyC); skyTex.colorSpace = three.SRGBColorSpace;
			const skyPlane = new three.Mesh(new three.PlaneGeometry(240, 72),
				new three.MeshBasicMaterial({ map: skyTex, fog: false, transparent: true, opacity: .9 }));
			skyPlane.position.set(0, 24, -78);
			scene.add(skyPlane);
			envClouds.push({ sky: skyPlane });
			const cloudC = document.createElement("canvas"); cloudC.width = 256; cloudC.height = 128;
			const cg = cloudC.getContext("2d");
			for (const [cx, cy, r] of [[70, 80, 42], [125, 62, 54], [182, 80, 44], [125, 88, 58]]) {
				const rg = cg.createRadialGradient(cx, cy, 4, cx, cy, r);
				rg.addColorStop(0, "rgba(255,255,255,0.85)"); rg.addColorStop(1, "rgba(255,255,255,0)");
				cg.fillStyle = rg; cg.beginPath(); cg.arc(cx, cy, r, 0, 7); cg.fill();
			}
			const cloudTex = new three.CanvasTexture(cloudC);
			for (let i = 0; i < 8; i++) {
				const sp = new three.Sprite(new three.SpriteMaterial({ map: cloudTex, transparent: true, opacity: .75, depthWrite: false, fog: false }));
				sp.position.set(-70 + i * 19 + (i % 3) * 4, 20 + (i % 4) * 3.2, -62 - (i % 3) * 6);
				sp.scale.set(17 + (i % 3) * 5, 6.5, 1);
				scene.add(sp);
				envClouds.push({ sp, speed: .14 + (i % 4) * .05 });
			}
		}
		// Life-detail pass v11: banner, whiteboard, handwritten menu,
		// stickers, overhead cables, puddles, irregular potted plants.
		{
			const banner = poster(34, 3.1, 7.6, "讓我們拿回\n工會主控權", "#14182c", "#f5d78a", 6.4, 2.4);
			banner.rotation.y = .12;
			smallBox(31.1, 1.6, 7.45, .14, 3.2, .14, 0x4a4238, .8);
			smallBox(36.9, 1.6, 7.75, .14, 3.2, .14, 0x4a4238, .8);
			addCollider(34, 7.6, 6.2, .5);
			poster(20.6, 1.75, -6.35, "交接班\n夜班 on-call · 未結事項", "#f4f6f2", "#24304a", 3.1, 1.7);
			const menu = poster(-38.2, 1.8, 17.9, "阿姨早餐\n蛋餅 豆漿 蘿蔔糕", "#f7ecd2", "#6a3a1e", 2.8, 1.7);
			menu.rotation.y = Math.PI;
			poster(-24.5, 1.9, 8.9, "1/10 台中工會\n臨時會員大會\n拚成會 · 改選理監事", "#1d2740", "#ffffff", 2.6, 1.6);
			// stickers on the storefront glass
			[[-29.6, 1.5, 0xe8b64c], [-29.25, 1.25, 0x7ed491], [-28.9, 1.55, 0xf28a7a], [-33.4, 1.4, 0x64b5f6]]
				.forEach(([x, y, c]) => {
					const st = smallBox(x, y, 13.28, .3, .22, .02, c, .55);
					st.rotation.z = (x * 7 % 1) * .3 - .15;
				});
			// overhead cables sagging across the street
			const cableMat = new three.LineBasicMaterial({ color: 0x22262e, transparent: true, opacity: .8 });
			for (const [x0, x1, y, z] of [[-34, -12, 6.4, 10.4], [-12, 12, 6.8, 10.8], [12, 36, 6.3, 10.4], [-24, 2, 7.2, 13.9]]) {
				const pts = [];
				for (let i = 0; i <= 24; i++) {
					const k = i / 24;
					pts.push(new three.Vector3(x0 + (x1 - x0) * k, y - Math.sin(k * Math.PI) * .85, z));
				}
				scene.add(new three.Line(new three.BufferGeometry().setFromPoints(pts), cableMat));
			}
			// puddles: sky-reflecting discs on asphalt and sidewalk
			[[-20, 11.6, 1.5], [-4, 10.3, 1.1], [14, 12.2, 1.7], [28, 10.5, 1.2], [-31, 12.6, .9]].forEach(([x, z, r]) => {
				const pud = new three.Mesh(new three.CircleGeometry(r, 26),
					new three.MeshStandardMaterial({ color: 0x9fc4e8, roughness: .12, metalness: .55, transparent: true, opacity: .5 }));
				pud.rotation.x = -Math.PI / 2;
				pud.position.set(x, .082, z);
				pud.scale.set(1.5, .75, 1);
				pud.receiveShadow = true;
				scene.add(pud);
			});
			// irregular potted plants by the shops and plaza
			[[-27.6, 13.1], [-35.2, 13.2], [-41.2, 13.4], [30.8, 8.6], [37.4, 8.8], [5.8, 8.7]].forEach(([x, z], pi) => {
				cyl(x, .28, z, .34, .56, pi % 2 ? 0x9a5a44 : 0x6a7a5e);
				const crown = new three.Group();
				crown.position.set(x, .62, z);
				scene.add(crown);
				for (let i = 0; i < 5; i++) {
					const leaf = new three.Mesh(new three.SphereGeometry(.3 + (i % 3) * .09, 10, 8),
						mat(i % 2 ? 0x4c8a4a : 0x3d7a44, .95));
					leaf.position.set(Math.sin(i * 2.4 + pi) * .3, .32 + (i % 3) * .18, Math.cos(i * 2.1 + pi) * .3);
					leaf.scale.set(1, .78, 1);
					leaf.castShadow = true;
					crown.add(leaf);
				}
				envSway.push({ g: crown, off: pi * 1.3 });
				addCollider(x, z, .8, .8);
			});
			// cleanroom-suit rack + badge board near the office door
			smallBox(-20.6, 1.05, 7.9, 2.2, .1, .5, 0x8a94a8, .5, .4);
			[-21.5, -20.9, -20.3, -19.7].forEach((x, i) => {
				const suit = smallBox(x, .62, 7.9, .42, .95, .3, i % 2 ? 0xeef2f6 : 0xdfe8f2, .9);
				suit.rotation.z = (i - 1.5) * .03;
			});
			addCollider(-20.6, 7.9, 2.3, .7);
		}

		// ===== Scene polish pass (long-term, per-scene; scope kept) =====
		// Order: cafeteria + factory street first (where players linger),
		// then office / studio / home / plaza in later passes. Each pass:
		// material detail, floor/glass reflection, shadow+light layers,
		// prop density, atmosphere. Screenshot-compared before/after.
		{
			const cxp = ZONE_X.cafeteria;
			// --- cafeteria: polished floor sheen over the tile ---
			const sheenFloor = texPlane(cxp, .084, 0, 15.4, 16.4, tileTex("#efe3c8", "#c9a06a", 7, 7), .16);
			sheenFloor.material.transparent = true;
			sheenFloor.material.opacity = .5;
			sheenFloor.material.metalness = .1;
			// window light patches raking across the floor
			for (const dx of [-4.5, 0, 4.5]) {
				const patch = new three.Mesh(new three.PlaneGeometry(2.7, 6.8), new three.MeshBasicMaterial({
					color: 0xffe9c4, transparent: true, opacity: .12, blending: three.AdditiveBlending, depthWrite: false }));
				patch.rotation.x = -Math.PI / 2; patch.rotation.z = .32;
				patch.position.set(cxp + dx + 1.1, .098, -3.4);
				scene.add(patch);
			}
			// pendant light cones (visible light volume, very faint)
			for (const [dx, dz] of [[-3.6, .4], [0, .4], [3.6, .4], [-2.2, 4.6], [2.2, 4.6]]) {
				const cone = new three.Mesh(new three.ConeGeometry(1.25, 2.5, 24, 1, true), new three.MeshBasicMaterial({
					color: 0xffd9a0, transparent: true, opacity: .055, blending: three.AdditiveBlending,
					depthWrite: false, side: three.DoubleSide }));
				cone.position.set(cxp + dx, 2.05, dz);
				scene.add(cone);
				const pool = new three.Mesh(new three.CircleGeometry(1.3, 26), new three.MeshBasicMaterial({
					color: 0xffd9a0, transparent: true, opacity: .1, blending: three.AdditiveBlending, depthWrite: false }));
				pool.rotation.x = -Math.PI / 2;
				pool.position.set(cxp + dx, .1, dz);
				scene.add(pool);
			}
			// ceiling beams + wood slat wall trim
			for (const dz of [-4.5, 0, 4.5]) smallBox(cxp, 4.28, dz, 15.4, .18, .3, 0x6a4a30, .8);
			for (let i = 0; i < 22; i++) smallBox(cxp - 7.3 + i * .7, 1.05, -7.68, .34, 2.1, .05, i % 2 ? 0x9a7350 : 0x8a6544, .85);
			// tabletop life: trays, soup bowls, chopsticks, tissue, phones
			for (const [dx, dz] of [[-4.4, -1.5], [0, -1.5], [4.4, -1.5], [-2.2, 3.4], [2.2, 3.4]]) {
				for (const sgn of [-1, 1]) {
					const tray = smallBox(cxp + dx + sgn * .42, .815, dz + (sgn > 0 ? .3 : -.3), .72, .03, .5,
						[0x9fc4e8, 0xe8b64c, 0xc97b6a][Math.abs(dx * 3 + sgn) % 3], .55);
					tray.rotation.y = sgn * .12;
					cyl(cxp + dx + sgn * .3, .87, dz + (sgn > 0 ? .3 : -.3), .15, .09, 0xf2ead8);
					cyl(cxp + dx + sgn * .3, .915, dz + (sgn > 0 ? .3 : -.3), .125, .015, 0xd9a441);
					const stick = smallBox(cxp + dx + sgn * .58, .845, dz + (sgn > 0 ? .18 : -.42), .03, .015, .34, 0x8a5a34, .8);
					stick.rotation.y = .5;
				}
				smallBox(cxp + dx, .86, dz, .3, .12, .18, 0x7ab8d9, .7); // tissue box
				const phone = smallBox(cxp + dx - .62, .825, dz + .42, .17, .025, .34, 0x14181f, .35, .4);
				phone.rotation.y = .4;
				const scr = smallBox(cxp + dx - .62, .84, dz + .42, .14, .01, .3, 0x9fd4f2, .2);
				scr.rotation.y = .4;
				scr.material.emissive = new three.Color(0x8fc4e8); scr.material.emissiveIntensity = .8;
			}
			// serving-counter steam + heat-lamp glow strip
			for (let i = 0; i < 6; i++) {
				const sp = glowSprite(cxp - 4.2 + i * 1.65, 1.95, -6.55, .55, "rgba(255,255,255,");
				sp.material.opacity = .16;
				envSteam.push({ sp, off: i / 6, x: cxp - 4.2 + i * 1.65, y0: 1.9, z: -6.55 });
			}
			const heatStrip = smallBox(cxp, 2.42, -6.05, 9.5, .07, .12, 0xffb36b, .4);
			heatStrip.material.emissive = new three.Color(0xff9a4d); heatStrip.material.emissiveIntensity = 1.6;
			glowSprite(cxp, 2.3, -5.8, 5.5, "rgba(255,170,90,").material.opacity = .22;
			// corner plants (out of walk lanes)
			for (const [dx, dz] of [[-7, 6.6], [7, 6.6], [-7, -6.9]]) {
				cyl(cxp + dx, .3, dz, .36, .6, 0x9a5a44);
				for (let i = 0; i < 5; i++) {
					const leaf = new three.Mesh(new three.SphereGeometry(.34 + (i % 3) * .1, 11, 9),
						mat(i % 2 ? 0x4c8a4a : 0x3d7a44, .95));
					leaf.position.set(cxp + dx + Math.sin(i * 2.4) * .3, .85 + (i % 3) * .22, dz + Math.cos(i * 2.1) * .3);
					leaf.scale.y = .82; leaf.castShadow = true;
					scene.add(leaf);
				}
				addCollider(cxp + dx, dz, .85, .85);
			}
			// queue guidance on the floor (the old floating red belt
			// read as a stray red line across the room): gold chevrons
			// point to the counter, a small sign names the queue
			for (let i = 0; i < 5; i++) {
				for (const sgn of [-1, 1]) {
					const chev = smallBox(cxp - 3.2 + i * 1.6 + sgn * .17, .1, -3.6, .42, .016, .13, 0xd9a441, .55);
					chev.rotation.y = sgn * .72;
					chev.material.emissive = new three.Color(0x8a5f14);
					chev.material.emissiveIntensity = .35;
				}
			}
			cyl(cxp + 4.7, .62, -3.6, .035, 1.24, 0x9aa4ae);
			cyl(cxp + 4.7, .035, -3.6, .24, .07, 0x6a7280);
			smallBox(cxp + 4.7, 1.42, -3.6, 1.15, .52, .05, 0x20304a, .7);
			const queueSign = textSprite("排隊取餐 →", .4, "#ffe9a8");
			queueSign.position.set(cxp + 4.7, 1.42, -3.52);
			scene.add(queueSign);
			addCollider(cxp + 4.7, -3.6, .55, .55);
			// --- daily-life warmth layer (AC standard A/C): string
			// lights over the cafeteria entrance and plaza benches,
			// cushions, a picnic mat, flower boxes on the counter ---
			const stringLights = (x0, z0, x1, z1, y0) => {
				for (let i = 0; i <= 14; i++) {
					const t2 = i / 14;
					const bx = x0 + (x1 - x0) * t2, bz = z0 + (z1 - z0) * t2;
					const by = y0 - Math.sin(t2 * Math.PI) * .38;
					const bulb = new three.Mesh(new three.SphereGeometry(.05, 10, 8),
						new three.MeshStandardMaterial({ color: 0xffe9c4, emissive: 0xffc46b, emissiveIntensity: 2.2 }));
					bulb.position.set(bx, by, bz); scene.add(bulb);
					if (i % 3 === 0) glowSprite(bx, by, bz, .8).material.opacity = .5;
				}
			};
			stringLights(cxp - 6.4, 6.9, cxp + 6.4, 6.9, 3.6);
			stringLights(30.2, 4.6, 37.8, 4.6, 3.9);
			stringLights(-38.6, 5.9, -29.4, 5.9, 3.3);
			// flower boxes along the serving counter front
			for (const fx of [-5.4, -2.2, 1.0]) {
				smallBox(cxp + fx, 1.06, -5.92, 1.5, .18, .3, 0x8a6544, .85);
				for (let i = 0; i < 6; i++) {
					const fl = new three.Mesh(new three.SphereGeometry(.075, 9, 8),
						mat([0xe86a8a, 0xf2b02e, 0xf4efe4, 0x7ab86a][i % 4], .9));
					fl.position.set(cxp + fx - .6 + i * .24, 1.22 + (i % 2) * .05, -5.92);
					scene.add(fl);
				}
			}
			// plaza picnic mat + basket beside the benches
			const mat2 = smallBox(34, .1, 3.1, 2.6, .035, 1.9, 0xc97b6a, .95);
			smallBox(34, .12, 3.1, 2.6, .04, .32, 0xf4efe4, .95);
			smallBox(34.9, .28, 2.6, .55, .34, .4, 0xa5764e, .9);
			cyl(33.4, .2, 3.5, .07, .18, 0x7ab8d9);
			// studio sofa cushions + dorm floor cushions
			for (const [px3, pz3, col] of [[11.7, 3.95, 0xe3a3c2], [12.7, 3.95, 0xf5d78a], [-35.6, 1.6, 0x8fc7ae], [-34.4, 1.6, 0xe3a3c2], [-33.2, 1.6, 0xf5d78a]]) {
				const cu = smallBox(px3, pz3 === 3.95 ? 1.18 : .22, pz3, .52, .34, .16, col, .95);
				cu.rotation.x = pz3 === 3.95 ? -.25 : 0;
				if (pz3 !== 3.95) { cu.scale.set(1.15, .55, 2.6); }
			}
			addCollider(-34.4, 1.6, 3.1, .65);   // dorm floor cushions
			addCollider(34.9, 2.6, .65, .55);    // picnic basket

			// --- factory street: wet-look asphalt, markings, lamps ---
			const asphaltTex = canvasTexture((g, w, h) => {
				g.fillStyle = "#3c4148"; g.fillRect(0, 0, w, h);
				for (let i = 0; i < 5200; i++) {
					g.fillStyle = Math.random() > .5 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.16)";
					g.fillRect(Math.random() * w, Math.random() * h, 2.4, 2.4);
				}
				for (let i = 0; i < 7; i++) { // patched seams + oil stains
					g.fillStyle = "rgba(0,0,0,0.18)";
					g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 30 + Math.random() * 70, 12 + Math.random() * 22, Math.random(), 0, 7); g.fill();
				}
			}, 512, 256, 14, 1);
			const road = texPlane(0, .062, 12.55, 92, 3.5, asphaltTex, .34);
			road.material.metalness = .12;
			for (let x = -44; x <= 44; x += 3.2) { // lane dashes
				if (Math.abs(x) < 3.4 || Math.abs(x + 17) < 4) continue;
				smallBox(x, .075, 12.55, 1.5, .012, .14, 0xf4e9c8, .55);
			}
			for (const mx of [-30, -8, 16, 33]) { // manholes + drains
				const mh = cyl(mx, .07, 11.7, .42, .025, 0x2c3038);
				mh.material.metalness = .5; mh.material.roughness = .45;
				smallBox(mx + 2.2, .07, 13.95, 1.1, .02, .3, 0x2c3038, .6, .4);
				for (let i = 0; i < 5; i++) smallBox(mx + 1.82 + i * .19, .085, 13.95, .07, .012, .26, 0x14181f, .7);
			}
			// tactile paving guiding to the crossing
			for (let i = 0; i < 26; i++) for (const dz of [0, .22]) {
				if (Math.abs(-4.4 + i * .36) < 1.7) continue;
				cyl(-4.4 + i * .36, .085, 10.62 + dz, .055, .03, 0xe8b64c);
			}
			// street lamps with warm pools (3 real lights near centre)
			for (let x = -30; x <= 30; x += 12) { // offset: never on a door axis
				if (Math.abs(x + 17) < 5) continue;
				cyl(x, 2.3, 9.55, .07, 4.6, 0x3c4658);
				const arm = smallBox(x, 4.62, 10.15, .09, .09, 1.3, 0x3c4658, .5, .5);
				const head = smallBox(x, 4.55, 10.75, .34, .12, .62, 0x2c3242, .45, .5);
				const bulbM = smallBox(x, 4.47, 10.75, .26, .05, .5, 0xffe9c4, .3);
				bulbM.material.emissive = new three.Color(0xffc46b); bulbM.material.emissiveIntensity = 2.2;
				glowSprite(x, 4.45, 10.75, 2.4).material.opacity = .5;
				const pool = new three.Mesh(new three.CircleGeometry(2.1, 26), new three.MeshBasicMaterial({
					color: 0xffd9a0, transparent: true, opacity: .09, blending: three.AdditiveBlending, depthWrite: false }));
				pool.rotation.x = -Math.PI / 2;
				pool.position.set(x, .09, 10.9);
				scene.add(pool);
				if (Math.abs(x) <= 12) {
					const pl = new three.PointLight(0xffd9a0, 7, 11, 1.9);
					pl.position.set(x, 4.3, 10.75);
					scene.add(pl);
				}
				addCollider(x, 9.55, .36, .36);
			}
			// striped shop awnings + under-glow (store / breakfast / drink)
			const awning = (ax, az, wdt, c1, c2) => {
				const tex = canvasTexture((g, w, h) => {
					for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? c1 : c2; g.fillRect(i * w / 10, 0, w / 10, h); }
					g.fillStyle = "rgba(0,0,0,0.14)"; g.fillRect(0, h - 26, w, 26);
				}, 512, 128, 1, 1);
				const m = new three.Mesh(new three.BoxGeometry(wdt, .07, 1.25),
					new three.MeshStandardMaterial({ map: tex, roughness: .85 }));
				m.position.set(ax, 3.02, az);
				m.rotation.x = .42;
				m.castShadow = true;
				scene.add(m);
				const strip = smallBox(ax, 2.78, az - .42, wdt * .96, .05, .06, 0xffe9c4, .4);
				strip.material.emissive = new three.Color(0xffc46b); strip.material.emissiveIntensity = 1.5;
			};
			awning(0, 13.15, 6.6, "#1d7a4a", "#f4efe4");
			awning(-38.2, 13.15, 6.6, "#f2b02e", "#f7ecd2");
			awning(-27.1, 13.35, 2.5, "#7a3a6a", "#f4efe4");
			// bollards with reflective bands flanking the crossing
			for (const bx of [-2.6, 2.6]) for (const bz of [10.35, 13.3]) {
				cyl(bx, .42, bz, .11, .84, 0x3c4658);
				const band = cyl(bx, .68, bz, .115, .14, 0xf5d78a);
				band.material.emissive = new three.Color(0xe8b64c); band.material.emissiveIntensity = .7;
				addCollider(bx, bz, .3, .3);
			}
			// flower planters along the sidewalk (clear of crossing/gate)
			for (const px2 of [-33, -24, -13, 7, 30]) { // no planter at 19: that is the studio door lane
				smallBox(px2, .3, 9.35, 2.2, .6, .62, 0x8a6a4e, .9);
				for (let i = 0; i < 9; i++) {
					const fl = new three.Mesh(new three.SphereGeometry(.13, 9, 8),
						mat([0x4c8a4a, 0xe86a8a, 0xf2b02e, 0x5d8f52][i % 4], .9));
					fl.position.set(px2 - .9 + i * .23, .68 + (i % 3) * .09, 9.35 + ((i * 37) % 3 - 1) * .14);
					scene.add(fl);
				}
				addCollider(px2, 9.35, 2.25, .7);
			}
			// sign-colour reflections streaking on the wet road by the shops
			for (const [rx, rz, col] of [[0, 12.6, 0x2fe07a], [-38.2, 12.6, 0xf2b02e], [-27.1, 12.5, 0xe86ab8]]) {
				const streak = new three.Mesh(new three.PlaneGeometry(2.6, 2.2), new three.MeshBasicMaterial({
					color: col, transparent: true, opacity: .1, blending: three.AdditiveBlending, depthWrite: false }));
				streak.rotation.x = -Math.PI / 2;
				streak.position.set(rx, .085, rz);
				scene.add(streak);
			}
			// vertical Houli banners on lamp poles
			for (const [bx, txt, bg] of [[-30, "摩天輪", "#24304a"], [6, "后里馬場", "#7a3a2c"], [18, "糖廠煙囪", "#5a4632"]]) {
				const b = poster(bx + .42, 3.1, 9.55, txt.split("").join("\n"), bg, "#f5d78a", .62, 1.9);
				b.rotation.y = .06;
			}
		}

		// ===== Factory facade / dorm separation / tech-cafeteria (photo refs) =====
		// Reference vibe only: grey fab panels, green living walls, guard
		// booth, flagpoles, landscaped road; fictional Monkey Tech signage.
		{
			const leafTex = canvasTexture((g, w, h) => {
				g.fillStyle = "#3d6b34"; g.fillRect(0, 0, w, h);
				for (let i = 0; i < 2600; i++) {
					g.fillStyle = ["#4c8a4a", "#5d9a52", "#2f5a2c", "#74b364", "#87a83c"][i % 5];
					g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 4 + Math.random() * 7, 2.5 + Math.random() * 4, Math.random() * 3, 0, 7); g.fill();
				}
			}, 256, 512, 1, 2);
			const signPlane = (x, y, z, w, h, draw) => {
				const tex = canvasTexture(draw, 1024, 160, 1, 1);
				const m = new three.Mesh(new three.PlaneGeometry(w, h),
					new three.MeshStandardMaterial({ map: tex, roughness: .55 }));
				m.position.set(x, y, z); scene.add(m); return m;
			};
			const fadeFront = (mesh, cx) => { // facade joins the cutaway fade
				mesh.material.transparent = true;
				cutawayWalls.push({ mesh, cx, side: "front", base: mesh.material.opacity });
				return mesh;
			};
			// --- fab facade across office / cafeteria / studio ---
			for (const cx of [ZONE_X.office, ZONE_X.cafeteria, ZONE_X.studio]) {
				fadeFront(smallBox(cx, 5.35, 8, 15.4, 2.3, .42, 0xb9bec6, .55, .18), cx); // grey panel band
				fadeFront(smallBox(cx, 6.55, 8, 15.4, .18, .5, 0x8a9098, .5, .3), cx); // parapet cap
				for (const wy of [5.85, 4.95]) for (let i = 0; i < 5; i++) // slit windows
					fadeFront(smallBox(cx - 5.6 + i * 2.8, wy, 8.23, 1.9, .3, .05, 0x2c3a4a, .25, .5), cx);
				for (let i = 0; i < 6; i++) fadeFront(smallBox(cx - 6.4 + i * 2.56, 5.35, 8.22, .05, 2.3, .04, 0x9aa0a8, .6), cx); // panel seams
				for (const sgn of [-1, 1]) { // green living-wall columns
					const gw = new three.Mesh(new three.BoxGeometry(1.7, 6.5, .34),
						new three.MeshStandardMaterial({ map: leafTex, roughness: .95 }));
					gw.position.set(cx + sgn * 6.75, 3.25, 8.14); gw.castShadow = true; scene.add(gw); fadeFront(gw, cx);
					smallBox(cx + sgn * 6.75, .28, 8.3, 2, .56, .7, 0x6a7078, .7); // planter base
				}
				for (const sgn of [-1, 1]) { // glass curtain flanking the door
					const glass = new three.Mesh(new three.PlaneGeometry(3.3, 3.5),
						new three.MeshStandardMaterial({ map: windowViewTex(), transparent: true, opacity: .34, roughness: .12, metalness: .25, emissive: 0xbfd8ea, emissiveIntensity: .18 }));
					glass.position.set(cx + sgn * 4.55, 1.95, 8.2); scene.add(glass); fadeFront(glass, cx);
					for (let i = 0; i < 4; i++) smallBox(cx + sgn * 4.55 - 1.65 + i * 1.1, 1.95, 8.24, .07, 3.5, .05, 0x4a525e, .4, .6);
					smallBox(cx + sgn * 4.55, 3.72, 8.24, 3.4, .09, .05, 0x4a525e, .4, .6);
					smallBox(cx + sgn * 4.55, .18, 8.24, 3.4, .36, .05, 0x8a9098, .5, .4);
				}
				fadeFront(smallBox(cx, 3.18, 8.85, 6.4, .16, 1.7, 0x9aa0a8, .45, .35), cx); // entrance canopy
				const canLight = smallBox(cx, 3.08, 9.55, 6.2, .05, .08, 0xffe9c4, .35);
				canLight.material.emissive = new three.Color(0xffc46b); canLight.material.emissiveIntensity = 1.5;
				// rooftop plant: AC units, ducts, rail — fab silhouette
				for (const [dx, dz, w2] of [[-4.5, 5.5, 2.6], [1.5, 6, 3.2], [5.8, 5.2, 2]]) {
					smallBox(cx + dx, 6.95, dz, w2, .85, 1.7, 0xa8adb4, .6, .3);
					cyl(cx + dx, 7.5, dz, .32, .3, 0x7a8088);
				}
				smallBox(cx, 6.62, 3.2, 15.4, .07, .07, 0x6a7078, .5, .5);
				// hedge + flower bed along the frontage, clear of the door
				for (const sgn of [-1, 1]) {
					smallBox(cx + sgn * 5.1, .34, 8.42, 3.6, .68, .44, 0x3d6b34, .95);
					for (let i = 0; i < 8; i++) {
						const fl = new three.Mesh(new three.SphereGeometry(.11, 8, 7),
							mat([0xe86a8a, 0xf2b02e, 0xf4efe4, 0x5d9a52][i % 4], .9));
						fl.position.set(cx + sgn * 5.1 - 1.55 + i * .44, .74 + (i % 3) * .06, 8.55);
						scene.add(fl);
					}
					addCollider(cx + sgn * 5.1, 8.42, 3.65, .5);
				}
			}
			fadeFront(signPlane(0, 5.42, 8.26, 8.6, 1.25, (g, w, h) => {
				g.fillStyle = "#b9bec6"; g.fillRect(0, 0, w, h);
				g.fillStyle = "#1450a0"; g.textAlign = "center";
				g.font = "900 92px 'Noto Sans TC',sans-serif";
				g.fillText("沒光科技  Monkey Tech", w / 2, h / 2 + 34);
			}), 0);
			// flagpoles on the landscaped frontage
			[[-21.5, 0x1d7a8a], [-10.5, 0xe8b64c], [10.5, 0xf4efe4], [21.5, 0x4c8a4a]].forEach(([fx, col]) => {
				cyl(fx, 3.6, 9.3, .045, 7.2, 0xc8ccd4);
				const fin = new three.Mesh(new three.SphereGeometry(.11, 12, 10), mat(0xe8b64c, .35, .7));
				fin.position.set(fx, 7.32, 9.3); scene.add(fin);
				const flag = smallBox(fx + .78, 6.72, 9.3, 1.5, .92, .03, col, .9);
				flag.rotation.y = .18; flag.rotation.z = .03;
				cyl(fx, .22, 9.3, .34, .44, 0x8a9098);
				addCollider(fx, 9.3, .4, .4);
			});
			// guard booth + barrier at the factory lane
			{
				const gx = 8.5, gz = 10.7;
				smallBox(gx, .55, gz, 1.7, 1.1, 1.7, 0xd8dce2, .6);
				const boothGlass = smallBox(gx, 1.72, gz, 1.56, 1.15, 1.56, 0x9fd4f2, .15, .3);
				boothGlass.material.transparent = true; boothGlass.material.opacity = .55;
				smallBox(gx, 2.42, gz, 2.05, .16, 2.05, 0x4a525e, .5, .4);
				poster(gx, 1.05, gz + .87, "警衛室", "#24304a", "#f5d78a", 1.15, .55);
				const arm = smallBox(gx + 1.55, 1.02, gz - 1.15, 2.6, .09, .09, 0xf4efe4, .6);
				arm.rotation.z = .1;
				for (let i = 0; i < 4; i++) smallBox(gx + .62 + i * .62, 1.06 + i * .062, gz - 1.15, .3, .1, .1, 0xc03a30, .6);
				cyl(gx + .32, .5, gz - 1.15, .14, 1, 0x8a3a30);
				addCollider(gx, gz, 1.8, 1.8);
			}
			// --- dorm: its own building, road + open space from the fab ---
			{
				const hx = ZONE_X.home;
				// the road between dorm and factory
				smallBox(-25.5, .05, 1.5, 2.5, .04, 23, 0x3c4148, .42);
				for (let z = -7; z <= 9; z += 2.2) smallBox(-25.5, .085, z, .14, .015, 1.1, 0xf4e9c8, .55);
				for (let i = 0; i < 4; i++) smallBox(-25.5, .085, 10.6 + i * .62, 2.1, .015, .34, 0xf4efe4, .6); // crossing
				// signpost where the road meets the street
				cyl(-25.5, 1.25, 9.7, .05, 2.5, 0x4a525e);
				const sp1 = poster(-26.35, 2.25, 9.7, "← 員工宿舍", "#4a2f24", "#f5d7a0", 1.7, .5);
				const sp2 = poster(-24.65, 1.72, 9.7, "沒光科技 →", "#24304a", "#cfe0f5", 1.7, .5);
				addCollider(-25.5, 9.7, .35, .35);
				// warm brick band + lit windows (residential, not fab-grey)
				fadeFront(smallBox(hx, 4.78, 8, 15.4, 1.16, .42, 0xa35d4e, .85), hx);
				for (let i = 0; i < 7; i++) {
					const win = smallBox(hx - 6 + i * 2, 4.82, 8.23, 1.05, .72, .05, i % 3 ? 0xffd9a0 : 0x8fb8d8, .3);
					win.material.emissive = new three.Color(i % 3 ? 0xffbe6b : 0x6b9ec4);
					win.material.emissiveIntensity = .85;
					smallBox(hx - 6 + i * 2, 4.82, 8.27, .05, .72, .03, 0x5a4632, .7);
				}
				// pitched roof: back slope + front eave + gable ends (cutaway-safe)
				const roofBack = smallBox(hx, 5.85, -3.9, 15.9, .14, 8.9, 0x8a4a3a, .9);
				roofBack.rotation.x = .3;
				const eave = fadeFront(smallBox(hx, 5.42, 8.35, 15.9, .13, 1.5, 0x8a4a3a, .9), hx);
				eave.rotation.x = -.34;
				smallBox(hx, 6.62, -0.1, 15.9, .2, .34, 0x6e3a2e, .9); // ridge
				for (const sgn of [-1, 1]) {
					const shape = new three.Shape();
					shape.moveTo(-8.2, 4.2); shape.lineTo(8.2, 4.2); shape.lineTo(0, 6.62); shape.closePath();
					const gable = new three.Mesh(new three.ShapeGeometry(shape),
						new three.MeshStandardMaterial({ color: 0xc9a184, roughness: .9, side: three.DoubleSide }));
					gable.rotation.y = Math.PI / 2;
					gable.position.set(hx + sgn * 7.72, 0, 0);
					scene.add(gable);
				}
				// balcony with laundry + plants over the dorm frontage
				fadeFront(smallBox(hx, 3.32, 8.62, 10.4, .13, 1.25, 0xb08a6a, .8), hx);
				for (let i = 0; i < 18; i++) cyl(hx - 5 + i * .59, 3.78, 9.2, .022, .82, 0x5a4632);
				smallBox(hx, 4.2, 9.2, 10.4, .06, .06, 0x5a4632, .7);
				[[-3.6, 0x7fa8c9], [-2.4, 0xf4efe4], [-1.2, 0xd98ab5], [2.6, 0xf5d78a], [3.8, 0x7ab8a0]].forEach(([dx, col]) => {
					const cloth = smallBox(hx + dx, 3.82, 9.14, .85, .72, .03, col, .95);
					cloth.rotation.x = .06;
				});
				for (const dx of [-4.8, 4.8]) {
					cyl(hx + dx, 3.55, 8.75, .24, .34, 0x9a5a44);
					const leaf = new three.Mesh(new three.SphereGeometry(.34, 11, 9), mat(0x4c8a4a, .95));
					leaf.position.set(hx + dx, 3.95, 8.75); leaf.castShadow = true; scene.add(leaf);
				}
				fadeFront(poster(hx - 5.6, 2.75, 8.24, "員工宿舍", "#4a2f24", "#f5d7a0", 2.1, .95), hx);
				for (let i = 0; i < 4; i++) smallBox(hx + 4.4 + i * .62, 1.25, 8.3, .5, .62, .22, [0x7a8a9a, 0x9a7a5a, 0x6a8a7a, 0x8a6a8a][i], .6, .3); // mailboxes
				// low fence + hedge, gate open at the door
				for (const sgn of [-1, 1]) {
					smallBox(hx + sgn * 5.15, .4, 8.5, 4.7, .8, .36, 0x4c7a44, .95);
					addCollider(hx + sgn * 5.15, 8.5, 4.75, .42);
				}
			}
			// --- cafeteria: tech-factory staff canteen ---
			{
				const cx = ZONE_X.cafeteria;
				// long communal tables with benches along both sides
				for (const sgn of [-1, 1]) {
					smallBox(cx + sgn * 6.3, .76, 1.8, 1.35, .09, 5.8, 0xd9c8a8, .5);
					for (const dz of [-.6, 1.8, 4.2]) smallBox(cx + sgn * 6.3, .37, dz, 1.1, .74, .12, 0x8a9098, .5, .4);
					smallBox(cx + sgn * 5.42, .46, 1.8, .34, .08, 5.8, 0xb08a5e, .7);
					smallBox(cx + sgn * 7.18, .46, 1.8, .34, .08, 5.8, 0xb08a5e, .7);
					for (let i = 0; i < 4; i++) {
						const tray = smallBox(cx + sgn * 6.3 + (i % 2 ? .3 : -.3), .825, -.2 + i * 1.35, .68, .03, .46,
							[0x9fc4e8, 0xe8b64c, 0x7ab8a0, 0xc97b6a][i], .55);
						tray.rotation.y = (i - 1.5) * .07;
						cyl(cx + sgn * 6.3 + (i % 2 ? .3 : -.3), .885, -.2 + i * 1.35, .14, .09, 0xf2ead8);
					}
					addCollider(cx + sgn * 6.3, 1.8, 2.1, 5.9);
				}
				// buffet line: sneeze guard, tray rail, station signs, menu board
				const guard = smallBox(cx, 1.92, -6.02, 9.6, .78, .04, 0xbfe0f2, .1, .2);
				guard.material.transparent = true; guard.material.opacity = .3;
				const rail = cyl(cx, 1.02, -5.62, .035, 9.6, 0xc8ccd4);
				rail.rotation.z = Math.PI / 2;
				[["主食", -3.6], ["熱炒", -1.2], ["湯品", 1.2], ["水果", 3.6]].forEach(([txt, dx]) =>
					poster(cx + dx, 2.62, -6.35, txt, "#f4efe4", "#8a4a2c", 1.05, .52));
				signPlane(cx, 3.55, -7.62, 8.8, 1.05, (g, w, h) => {
					g.fillStyle = "#22304a"; g.fillRect(0, 0, w, h);
					g.textAlign = "center"; g.fillStyle = "#f5d78a";
					g.font = "900 64px 'Noto Sans TC',sans-serif";
					g.fillText("今日菜單　滷雞腿飯 85　番茄牛肉麵 95　蔬食便當 75", w / 2, h / 2 + 8);
					g.fillStyle = "#9fd4f2"; g.font = "700 34px 'Noto Sans TC',sans-serif";
					g.fillText("湯品免費續　・　餐盤請回收至門口右側", w / 2, h / 2 + 58);
				});
				// drink fridge + tray-return station
				smallBox(cx + 6.85, 1.05, -5.6, 1.15, 2.1, .8, 0xd8dce2, .4, .3);
				const fridgeGlass = smallBox(cx + 6.85, 1.15, -5.18, .92, 1.6, .04, 0x9fd4f2, .15);
				fridgeGlass.material.emissive = new three.Color(0x6bb8e8); fridgeGlass.material.emissiveIntensity = .55;
				for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++)
					cyl(cx + 6.55 + i * .2, .68 + r * .48, -5.14, .055, .3, [0xc03a30, 0x2e8a5a, 0xe8b64c, 0x3a6ab0][(i + r) % 4]);
				addCollider(cx + 6.85, -5.6, 1.25, .9);
				smallBox(cx - 4.9, .55, 7.05, 2.3, 1.1, .85, 0xa8adb4, .35, .55);
				smallBox(cx - 4.9, 1.14, 7.05, 2.4, .07, .95, 0xc8ccd4, .3, .6);
				for (let i = 0; i < 5; i++) smallBox(cx - 5.55, 1.22 + i * .045, 7.05, .72, .03, .5, 0x9fc4e8, .55);
				for (let i = 0; i < 3; i++) cyl(cx - 4.35 + i * .34, 1.24, 7.05, .13, .1, 0xf2ead8);
				poster(cx - 4.9, 2.05, 7.52, "餐盤回收", "#24304a", "#f5d78a", 1.7, .72);
				cyl(cx - 3.45, .42, 7.05, .3, .84, 0x5a6a5e);
				addCollider(cx - 4.9, 7.05, 2.45, 1);
				// TV wall: news nobody can switch off
				signPlane(cx + 4.7, 2.95, -7.58, 3.9, 2.05, (g, w, h) => {
					g.fillStyle = "#101c30"; g.fillRect(0, 0, w, h);
					g.fillStyle = "#c03a30"; g.fillRect(0, 0, 210, 64);
					g.fillStyle = "#fff"; g.font = "900 44px 'Noto Sans TC',sans-serif"; g.textAlign = "center";
					g.fillText("快訊", 105, 48);
					g.textAlign = "left"; g.fillStyle = "#eef4ff";
					g.font = "900 58px 'Noto Sans TC',sans-serif";
					g.fillText("勞資達成協議，完整條文近日公布", 36, 148);
					g.fillStyle = "#f5d78a"; g.font = "700 40px 'Noto Sans TC',sans-serif";
					g.fillText("「近日是哪一日？」員工群組洗版中", 36, 216);
					g.fillStyle = "#24304a"; g.fillRect(0, h - 56, w, 56);
					g.fillStyle = "#9fd4f2"; g.font = "700 34px 'Noto Sans TC',sans-serif";
					g.fillText("跑馬燈：還沒追認，就是還沒定案　・　1/10 台中工會臨時會員大會", 24, h - 18);
				});
				smallBox(cx + 4.7, 2.95, -7.66, 4.05, 2.2, .07, 0x14181f, .4, .4);
				// high-ceiling linear lights
				for (const dz of [-2.6, 1.6]) {
					const bar = smallBox(cx, 4.02, dz, 11.5, .07, .22, 0xfff2d8, .3);
					bar.material.emissive = new three.Color(0xffd9a0); bar.material.emissiveIntensity = 1.35;
					for (const dx of [-5, 0, 5]) cyl(cx + dx, 4.2, dz, .02, .36, 0x6a7078);
				}
			}
		}

		// ===== Interactive details: every prop below is usable =====
		{
			const hx = ZONE_X.home, ox = ZONE_X.office;
			// cafeteria chairs you can actually sit on: on the south side of
			// each round table, backrest behind the sitter (south), facing
			// north across the table. Heading PI = forward (sin,cos)=(0,-1).
			// Seat centre is 1.62 from the table centre, clear of the 1.15
			// tabletop radius, so neither chair nor sitter clips the table.
			for (const [chx, chz, ry] of [[2.2, 5.02, Math.PI], [-2.2, 5.02, Math.PI], [0, .18, Math.PI]]) {
				const seat = smallBox(chx, .47, chz, .54, .08, .54, 0x9a6a44, .7);
				const back = smallBox(chx - Math.sin(ry) * .26, .82, chz - Math.cos(ry) * .26, .54, .62, .07, 0x8a5a34, .7);
				back.rotation.y = ry;
				for (const [lx, lz] of [[-.22, -.22], [.22, -.22], [-.22, .22], [.22, .22]])
					cyl(chx + lx, .23, chz + lz, .03, .46, 0x5a4632);
			}
			// the hero's tray waiting at the south edge of the east table,
			// right where the seated eating pose reaches for it
			smallBox(2.2, .815, 4.22, .62, .03, .44, 0x9fc4e8, .55);
			cyl(2.05, .875, 4.22, .15, .09, 0xf2ead8);
			cyl(2.44, .89, 4.16, .06, .14, 0xc0392b);
			// office water dispenser
			smallBox(ox - 6.6, .55, -6.9, .62, 1.1, .62, 0xe8ecf2, .45);
			const bottle = cyl(ox - 6.6, 1.42, -6.9, .24, .62, 0x9fd4f2);
			bottle.material.transparent = true; bottle.material.opacity = .75;
			smallBox(ox - 6.6, .92, -6.55, .4, .18, .08, 0x3a6ab0, .4);
			addCollider(ox - 6.6, -6.9, .75, .75);
			// vending machine on the factory street
			const vend = smallBox(12.9, 1.05, 8.95, 1.15, 2.1, .8, 0xc03a30, .4, .3);
			const vendGlass = smallBox(12.72, 1.35, 9.37, .72, 1.25, .04, 0xbfe0f5, .12);
			vendGlass.material.emissive = new three.Color(0x8fc4e8); vendGlass.material.emissiveIntensity = .5;
			for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++)
				cyl(12.52 + i * .2, .95 + r * .42, 9.4, .05, .26, [0xc03a30, 0x2e8a5a, 0xe8b64c][(i + r) % 3]);
			smallBox(13.28, .42, 9.37, .3, .34, .04, 0x2c3242, .5);
			addCollider(12.9, 8.95, 1.25, .9);
			decorProps._vend = vend;
			// elevator by the office frontage
			smallBox(ox + 6.3, 1.6, 7.72, 1.9, 3.2, .3, 0x8a9098, .4, .5);
			const elevL = smallBox(ox + 5.88, 1.35, 7.9, .8, 2.7, .07, 0xb9bec6, .3, .6);
			const elevR = smallBox(ox + 6.72, 1.35, 7.9, .8, 2.7, .07, 0xb9bec6, .3, .6);
			const elevBtn = cyl(ox + 7.42, 1.25, 7.9, .07, .06, 0xe8b64c);
			elevBtn.rotation.x = Math.PI / 2;
			elevBtn.material.emissive = new three.Color(0xe8b64c); elevBtn.material.emissiveIntensity = .8;
			decorProps._elevL = elevL; decorProps._elevR = elevR; decorProps._elevBtn = elevBtn;
			// dorm sink
			smallBox(hx + 6.55, .5, 2.6, .9, 1, 1.3, 0xe8ecf2, .4);
			smallBox(hx + 6.55, 1.04, 2.6, .78, .1, 1.1, 0xc8ccd4, .3, .5);
			cyl(hx + 6.85, 1.28, 2.6, .035, .4, 0x8a94a4);
			const faucet = smallBox(hx + 6.68, 1.46, 2.6, .36, .06, .06, 0x8a94a4, .35, .6);
			addCollider(hx + 6.55, 2.6, 1, 1.4);
			decorProps._faucet = faucet;
			// night-market snack stall, plaza east end of the street
			const nmx = 40.2, nmz = 10.6;
			smallBox(nmx, .62, nmz, 2.6, 1.24, 1.1, 0x8a5a34, .8);
			smallBox(nmx, 1.3, nmz, 2.7, .1, 1.25, 0xd9dde2, .35, .5);
			for (const dx of [-1.2, 1.2]) cyl(nmx + dx, 1.6, nmz - .45, .045, 3.2, 0x6a4a30);
			const nmRoof = smallBox(nmx, 3.28, nmz, 3.1, .09, 1.9, 0xc03a30, .85);
			nmRoof.rotation.x = .16;
			poster(nmx, 2.72, nmz - .72, "夜市小吃\n鹽酥雞 · 地瓜球", "#7a2e1e", "#ffe9a8", 2.3, 1).rotation.y = Math.PI;
			for (let i = 0; i < 6; i++) {
				const bulb = new three.Mesh(new three.SphereGeometry(.07, 10, 8),
					new three.MeshStandardMaterial({ color: 0xffe3b3, emissive: 0xffc46b, emissiveIntensity: 1.8 }));
				bulb.position.set(nmx - 1.25 + i * .5, 3.02 - Math.abs(i - 2.5) * .05, nmz - .8);
				scene.add(bulb);
			}
			for (let i = 0; i < 5; i++) cyl(nmx - .9 + i * .45, 1.48, nmz - .2, .16, .22, [0xd9a441, 0xc97b4a, 0xe8b64c][i % 3]);
			addCollider(nmx, nmz, 2.75, 1.3);
			// self-help donation box by the relay desk
			const donBox = smallBox(32.9, .62, -1.15, .72, 1.24, .72, 0x24304a, .55);
			smallBox(32.9, 1.28, -1.15, .5, .06, .12, 0x14181f, .5);
			poster(32.9, .78, -.77, "自救會\n印文宣", "#f4efe4", "#24304a", .62, .62);
			addCollider(32.9, -1.15, .85, .85);
			decorProps._donBox = donBox;
			// dorm decor collectibles (bought at the store, appear at home)
			const decorPoster = poster(hx - 2.6, 2.55, -7.7, "條文呢？\n我們自己印", "#1d2740", "#f5d78a", 1.7, 1.25);
			const decorLamp = new three.Group();
			const dlPole = new three.Mesh(new three.CylinderGeometry(.035, .035, .62, 10), mat(0x4a525e, .5, .5));
			dlPole.position.y = .31; decorLamp.add(dlPole);
			const dlShade = new three.Mesh(new three.CylinderGeometry(.17, .26, .3, 16, 1, true),
				new three.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffbe6b, emissiveIntensity: .9, side: three.DoubleSide }));
			dlShade.position.y = .72; decorLamp.add(dlShade);
			decorLamp.position.set(hx + 5.9, .82, -6.4); scene.add(decorLamp);
			const decorPlant = new three.Group();
			const dpPot = new three.Mesh(new three.CylinderGeometry(.3, .24, .5, 14), mat(0xb5533c, .85));
			dpPot.position.y = .25; decorPlant.add(dpPot);
			for (let i = 0; i < 6; i++) {
				const leaf = new three.Mesh(new three.SphereGeometry(.3, 11, 9), mat(i % 2 ? 0x4c8a4a : 0x5d9a52, .95));
				leaf.position.set(Math.sin(i * 2.2) * .26, .72 + (i % 3) * .18, Math.cos(i * 1.9) * .26);
				leaf.castShadow = true; decorPlant.add(leaf);
			}
			decorPlant.position.set(hx + 6.3, 0, 6.3); scene.add(decorPlant);
			decorProps.poster = decorPoster; decorProps.lamp = decorLamp; decorProps.plant = decorPlant;
			applyDecorVisibility();
			SHOP_SPOTS.push(
				{ id: "cafeChair", label: "餐廳椅子（坐下吃飯）", x: 2.2, z: 5.02, r: 1.9 },
				{ id: "waterDispenser", label: "飲水機（裝水）", x: ox - 6.6, z: -5.9, r: 1.9 },
				{ id: "vending", label: "販賣機（投幣 NT$25）", x: 12.9, z: 10.15, r: 1.9 },
				{ id: "boardDetail", label: "公告欄（細看）", x: 34, z: -3.5, r: 2.1 },
				{ id: "windowFerris", label: "窗邊（看摩天輪）", x: 4.55, z: 6.9, r: 2 },
				{ id: "dormBed", label: "宿舍床（躺下休息）", x: hx - 4.5, z: -3.4, r: 2.2 },
				{ id: "elevator", label: "電梯按鈕", x: ox + 6.3, z: 6.7, r: 2 },
				{ id: "dormSink", label: "洗手台（洗把臉）", x: hx + 5.7, z: 2.6, r: 1.9 },
				{ id: "nightMarket", label: "🌙 夜市小吃攤", x: nmx, z: nmz - 1.7, r: 2.2 },
				{ id: "donateBox", label: "💛 自救會捐款箱（印文宣）", x: 32.9, z: -.1, r: 2.1 }
			);
			spotRing(2.2, 5.02); spotRing(12.9, 10.15); spotRing(nmx, nmz - 1.7); spotRing(32.9, -.1);
		}
		moonSprite = glowSprite(38, 24, -44, 7, "rgba(230,240,255,");
		moonSprite.material.opacity = 0;
	}
	function lerpAngle(a, b, k) {
		let d = (b - a) % (Math.PI * 2);
		if (d > Math.PI) d -= Math.PI * 2;
		if (d < -Math.PI) d += Math.PI * 2;
		return a + d * k;
	}
	let lifeDt = .016;
	// ===== Action poses + instant reactions =====
	// Every interaction plays a matching body pose (sit / lie / reach /
	// bend / press / wash / eat); NPCs react (nod / shake / surprise /
	// bow / wave); objects bounce-glow when touched. Nothing teleports.
	let heroAction = null; // {kind, t0, dur} dur=Infinity for sit/lie
	const pulseObjs = [];
	function playHeroAction(kind, dur = 1.6) {
		heroAction = { kind, t0: performance.now() / 1000, dur };
	}
	function reactNpc(id, kind) {
		const fig = allFigures.get(id);
		if (fig) fig.react = { kind, t0: performance.now() / 1000 };
	}
	function pulseObject(mesh) {
		if (mesh) pulseObjs.push({ mesh, t0: performance.now() / 1000, base: mesh.scale.clone() });
	}
	const decorProps = {};
	function applyDecorVisibility() {
		try {
			const decor = funState().decor || {};
			for (const [k, mesh] of Object.entries(decorProps)) mesh.visible = !!decor[k];
		} catch {}
	}
	function animateLife(t) {
		const dt = lifeDt;
		allFigures.forEach((fig, id) => {
			const g = fig.group;
			// quest markers bob + pulse above the nameplate
			for (const [mk2, baseY, amp, spd] of [[fig.markMain, 3.04, .09, 3.4], [fig.markSide, 3.0, .06, 2.6], [fig.markHeart, 3.0, .07, 3.0], [fig.emoBubble, 2.6, .04, 2.2], [fig.emoHappy, 2.56, .05, 2.8]]) {
				if (!mk2 || !mk2.visible) continue;
				if (settings.reduceMotion) { mk2.position.y = baseY; continue; }
				mk2.position.y = baseY + Math.abs(Math.sin(t * spd + fig.phase)) * amp;
				const pf = 1 + Math.sin(t * spd * 2 + fig.phase) * .05;
				mk2.scale.set((mk2.userData.baseScaleX || mk2.userData.baseScale || 1) * pf,
					(mk2.userData.baseScaleY || mk2.userData.baseScale || 1) * pf, 1);
			}
			if (fig.glowRing && fig.glowRing.visible && !settings.reduceMotion) {
				const pulse = 1 + Math.sin(t * 2.6 + fig.phase) * .09;
				fig.glowRing.scale.set(pulse, pulse, 1);
				fig.glowRing.material.opacity = .68 + Math.sin(t * 2.6 + fig.phase) * .2;
			}
			const speaking = voiceSpeakingId === id || lineSpeakingId === id;
			// breathing + blink
			if (!settings.reduceMotion) {
				fig.torso.scale.y = 1 + Math.sin(t * 1.7 + fig.phase) * .012;
				const blink = (t + fig.phase) % 3.7 > 3.58 ? .12 : 1;
				fig.eyes.L.scale.y = 1.15 * blink;
				fig.eyes.R.scale.y = 1.15 * blink;
			}
			// mouth + head nod while speaking
			if (speaking && !settings.reduceMotion) {
				fig.mouth.scale.y = .45 + Math.abs(Math.sin(t * 10.5 + fig.phase)) * .95;
				fig.head.rotation.x = Math.sin(t * 2.6 + fig.phase) * .045;
				fig.head.rotation.z = Math.sin(t * 1.8 + fig.phase) * .03;
				if (fig.brows) { fig.brows.L.position.y = .36; fig.brows.R.position.y = .36; }
				if (id !== "hero" && !fig.walker && id !== "an" && id !== "hao" && id !== "lin" && id !== "zhe") {
					fig.armR.rotation.x += (-.68 + Math.sin(t * 4.8 + fig.phase) * .3 - fig.armR.rotation.x) * .35;
					fig.armL.rotation.x += (-.5 + Math.cos(t * 4.2 + fig.phase) * .22 - fig.armL.rotation.x) * .35;
				}
			} else {
				if (fig.brows) { fig.brows.L.position.y += (.345 - fig.brows.L.position.y) * .1; fig.brows.R.position.y = fig.brows.L.position.y; }
				fig.mouth.scale.y += (.42 - fig.mouth.scale.y) * Math.min(1, dt * 10);
				if (id !== "lin" && id !== "zhe") {
					fig.head.rotation.x *= .92;
					fig.head.rotation.z *= .92;
				}
			}
			if (settings.reduceMotion) return;
			const swing = (amp, freq) => Math.sin(t * freq + fig.phase) * amp;
			if (id === "hero") {
				if (playing) {
					g.position.set(player.pos.x, 0, player.pos.z);
					fig.heading = player.heading;
				}
				g.rotation.y = fig.heading;
				if (player.moving && playing) {
					fig.walkPhase = player.bob; // feet and footstep sound share one phase
					const w = Math.sin(fig.walkPhase);
					fig.legL.rotation.x = w * .62;
					fig.legR.rotation.x = -w * .62;
					fig.kneeL.rotation.x = Math.max(0, Math.sin(fig.walkPhase - .7)) * .7;
					fig.kneeR.rotation.x = Math.max(0, Math.sin(fig.walkPhase + Math.PI - .7)) * .7;
					fig.armL.rotation.x = -w * .5;
					fig.armR.rotation.x = w * .5;
					g.position.y = Math.abs(Math.cos(fig.walkPhase)) * .045;
				} else {
					fig.legL.rotation.x *= .85;
					fig.legR.rotation.x *= .85;
					fig.kneeL.rotation.x *= .8;
					fig.kneeR.rotation.x *= .8;
					fig.armL.rotation.x = swing(.07, 1.7);
					fig.armR.rotation.x = -swing(.07, 1.7);
					g.position.y = 0;
				}
				if (!heroAction) {
					// arms settle back to their resting splay after any pose
					fig.armL.rotation.z += (-.13 - fig.armL.rotation.z) * .18;
					fig.armR.rotation.z += (.13 - fig.armR.rotation.z) * .18;
				}
				if (heroAction) {
					const el = performance.now() / 1000 - heroAction.t0;
					const kind = heroAction.kind;
					if ((kind === "sit" || kind === "lie" || kind === "sitEat") && player.moving && el > .6) {
						heroAction = null; g.rotation.x = 0;
						if (typeof toast === "function") toast(kind === "lie" ? "起床了。睡飽一點，腦袋清楚一點。" : "站起來，繼續走。", 1800);
					} else if (el > heroAction.dur) { heroAction = null; g.rotation.x = 0; }
					else {
						const k = Math.min(1, el / .45, Math.max(0, (heroAction.dur - el) / .4) || 1);
						const e = k * k * (3 - 2 * k);
						if (kind === "sit" || kind === "sitEat") {
							// hips drop onto the seat (top y=.51); legs point
							// forward under the table, slightly toe-down
							fig.legL.rotation.x = -1.50 * e; fig.legR.rotation.x = -1.50 * e;
						fig.kneeL.rotation.x = 1.50 * e; fig.kneeR.rotation.x = 1.50 * e;
							g.position.y = -.40 * e;
							fig.torso.rotation.x = .14 * e;
							if (kind === "sitEat") {
								// left hand steadies the bowl on the tray, right
								// hand travels tray -> mouth -> tray
								const eat = Math.max(0, Math.sin(t * 2.2));
								fig.armR.rotation.x = (-.95 - eat * .95) * e;
								fig.armR.rotation.z = (.13 - eat * .28) * e;
								fig.armL.rotation.x = -1.1 * e;
								fig.armL.rotation.z = -.02 * e;
								fig.head.rotation.x = (.18 + eat * .08) * e;
							} else { fig.armL.rotation.x = -.5 * e; fig.armR.rotation.x = -.5 * e; }
						} else if (kind === "lie") {
							g.rotation.x = -1.42 * e; g.position.y = .58 * e;
							fig.legL.rotation.x = 0; fig.legR.rotation.x = 0; fig.kneeL.rotation.x = 0; fig.kneeR.rotation.x = 0;
							fig.armL.rotation.x = -.25 * e; fig.armR.rotation.x = -.25 * e;
							fig.head.rotation.x = .1 * e;
						} else if (kind === "reach" || kind === "press") {
							fig.armR.rotation.x = -(kind === "press" ? 1.08 : 1.25) * e;
							fig.armL.rotation.x = -.2 * e; fig.torso.rotation.x = .14 * e;
							fig.head.rotation.x = -.08 * e;
						} else if (kind === "bend") {
							fig.torso.rotation.x = .72 * e;
							fig.armR.rotation.x = -.55 * e; fig.armL.rotation.x = -.35 * e;
							fig.head.rotation.x = .3 * e;
						} else if (kind === "coinBend") {
							const ph = Math.min(1, el / heroAction.dur);
							const bendK = ph < .45 ? 0 : Math.sin((ph - .45) / .55 * Math.PI);
							fig.armR.rotation.x = -1.05 * e * (ph < .45 ? 1 : .4);
							fig.torso.rotation.x = .68 * bendK;
							fig.head.rotation.x = .28 * bendK;
						} else if (kind === "wash") {
							fig.armL.rotation.x = (-.85 + Math.sin(t * 7) * .16) * e;
							fig.armR.rotation.x = (-.85 + Math.cos(t * 7.6) * .16) * e;
							fig.torso.rotation.x = .22 * e; fig.head.rotation.x = .3 * e;
						} else if (kind === "eat" || kind === "drink") {
							const cyc = Math.max(0, Math.sin(t * 2.4));
							fig.armR.rotation.x = (-.45 - cyc * (kind === "drink" ? 1.35 : 1.05)) * e;
							fig.head.rotation.x = (kind === "drink" ? -.14 * cyc : .14) * e;
							fig.armL.rotation.x = -.3 * e;
						} else if (kind === "wave") {
							fig.armR.rotation.x = -2.75 * e;
							fig.armR.rotation.z = (-.25 + Math.sin(t * 7) * .3) * e;
						}
					}
				}
				// weight shift into turns, small settle when stopping
				const turnRate = fig.prevHeading === undefined ? 0 : Math.atan2(Math.sin(fig.heading - fig.prevHeading), Math.cos(fig.heading - fig.prevHeading)) / Math.max(dt, .001);
				fig.prevHeading = fig.heading;
				fig.lean = (fig.lean || 0) + (Math.max(-.14, Math.min(.14, -turnRate * .05)) - (fig.lean || 0)) * Math.min(1, dt * 6);
				fig.torso.rotation.z = fig.lean;
				fig.torso.rotation.x = player.moving ? .05 + player.speedNow * .012 : fig.torso.rotation.x * .9;
				phoneLightObj.intensity = state.phoneLight ? 14 : 0;
				phoneLightObj.position.set(player.pos.x + Math.sin(player.heading) * .5, 1.7, player.pos.z + Math.cos(player.heading) * .5);
				return;
			}
			// NPC idle life
			if (id === "an" || id === "hao") {
				// eating: right arm lifts to mouth, head dips
				const eat = Math.max(0, Math.sin(t * 1.5 + fig.phase));
				fig.armR.rotation.x = -.35 - eat * .95;
				fig.armL.rotation.x = -.3 + swing(.05, .9);
				if (!speaking) fig.head.rotation.x = .14 + eat * .12;
			} else if (id === "mei") {
				const px2 = Math.sin(t * .4) * 2.6;
				g.position.x = px2;
				g.position.z = -5.15;
				fig.targetHeading = Math.cos(t * .4) > 0 ? Math.PI / 2 : -Math.PI / 2;
				fig.walkPhase += dt * 7;
				npcStepSound(fig, t);
				const w = Math.sin(fig.walkPhase);
				fig.legL.rotation.x = w * .5;
				fig.legR.rotation.x = -w * .5;
				fig.kneeL.rotation.x = Math.max(0, Math.sin(fig.walkPhase - .7)) * .6;
				fig.kneeR.rotation.x = Math.max(0, Math.sin(fig.walkPhase + Math.PI - .7)) * .6;
				fig.armL.rotation.x = -w * .45;
				fig.armR.rotation.x = w * .45;
				g.position.y = Math.abs(Math.cos(fig.walkPhase)) * .04;
			} else if (id === "wu") {
				g.position.x = 30.5 + Math.sin(t * .2) * 2.2;
				g.position.z = 1.2 + Math.cos(t * .2) * .35;
				fig.targetHeading = Math.cos(t * .2) > 0 ? Math.PI / 2 : -Math.PI / 2;
				fig.walkPhase += dt * 6;
				npcStepSound(fig, t);
				const w = Math.sin(fig.walkPhase);
				fig.legL.rotation.x = w * .48;
				fig.legR.rotation.x = -w * .48;
				fig.kneeL.rotation.x = Math.max(0, Math.sin(fig.walkPhase - .7)) * .6;
				fig.kneeR.rotation.x = Math.max(0, Math.sin(fig.walkPhase + Math.PI - .7)) * .6;
				fig.armL.rotation.x = -w * .4;
				fig.armR.rotation.x = w * .4;
				g.position.y = Math.abs(Math.cos(fig.walkPhase)) * .035;
			} else if (id === "lin" || id === "zhe") {
				// looking at phone, thumbs typing
				fig.armL.rotation.x = -.95 + swing(.05, 6.5);
				fig.armR.rotation.x = -.95 + Math.cos(t * 7.1 + fig.phase) * .05;
				if (!speaking) fig.head.rotation.x = .34;
			} else if (id === "yun") {
				fig.armL.rotation.x = -.75;
				fig.armR.rotation.x = -.8 + swing(.06, 2.1);
				if (!speaking) fig.head.rotation.x = Math.sin(t * .35 + fig.phase) > .4 ? .02 : .26;
			} else if (id === "chair") {
				fig.armL.rotation.x = -.18 + swing(.04, 1.1);
				fig.armR.rotation.x = -.18 - swing(.04, 1.1);
			} else if (id === "tychair") {
				fig.armL.rotation.x = -.45;
				fig.armR.rotation.x = -.45;
				fig.armL.rotation.z = .5;
				fig.armR.rotation.z = -.5;
			} else if (id === "zhou" || id === "cm") {
				fig.armL.rotation.x = -.5;
				fig.armR.rotation.x = -.5;
				fig.armL.rotation.z = .62;
				fig.armR.rotation.z = -.62;
			} else if (id === "cf") {
				fig.armL.rotation.x = -.55 + swing(.05, 1.3);
				fig.armR.rotation.x = -.55 - swing(.05, 1.3);
			}
			// idle variety: every so often someone checks their phone,
			// stretches, takes a drink, or gestures mid-conversation
			if (!speaking && id !== "mei" && id !== "wu" && !fig.walker && !fig.seated) {
				if (!fig.nextIdle) fig.nextIdle = t + 2 + Math.random() * 7;
				if (t > fig.nextIdle && !fig.idleKind) {
					fig.idleKind = ["phone", "stretch", "drink", "gesture", "shift"][Math.floor(Math.random() * 5)];
					fig.idleUntil = t + 2.2 + Math.random() * 2.4;
				}
				if (fig.idleKind) {
					const k = Math.min(1, (fig.idleUntil - t) / .6, .999);
					const ease = Math.max(0, k);
					if (fig.idleKind === "phone") {
						fig.armR.rotation.x += (-1.05 - fig.armR.rotation.x) * ease * .8;
						fig.armL.rotation.x += (-.9 - fig.armL.rotation.x) * ease * .8;
						fig.head.rotation.x += (.36 - fig.head.rotation.x) * ease * .8;
					} else if (fig.idleKind === "stretch") {
						fig.armL.rotation.x += (-2.9 - fig.armL.rotation.x) * ease * .7;
						fig.armR.rotation.x += (-2.9 - fig.armR.rotation.x) * ease * .7;
						fig.head.rotation.x += (-.18 - fig.head.rotation.x) * ease * .7;
					} else if (fig.idleKind === "drink") {
						fig.armR.rotation.x += (-1.85 - fig.armR.rotation.x) * ease * .8;
						fig.head.rotation.x += (-.12 - fig.head.rotation.x) * ease * .8;
					} else if (fig.idleKind === "gesture") {
						fig.armR.rotation.x += (-.75 + Math.sin(t * 5.2 + fig.phase) * .28 - fig.armR.rotation.x) * ease * .8;
						fig.armL.rotation.x += (-.55 + Math.cos(t * 4.6 + fig.phase) * .22 - fig.armL.rotation.x) * ease * .8;
					} else if (fig.idleKind === "shift") {
						g.position.x = (fig.baseX ?? g.position.x) + Math.sin(t * .9 + fig.phase) * .07;
						fig.torso.rotation.z = Math.sin(t * .9 + fig.phase) * .045;
					}
					if (t > fig.idleUntil) {
						fig.idleKind = null;
						fig.nextIdle = t + 4 + Math.random() * 9;
						fig.torso.rotation.z = 0;
						if (fig.baseX !== undefined) g.position.x = fig.baseX;
					}
				}
			}
			// passersby walk their lane, turn at the ends, pause sometimes
			if (fig.walker) {
				const w = fig.walker;
				const cyc = (t * w.speed + w.off) % 1;
				const tri = cyc < .5 ? cyc * 2 : 2 - cyc * 2;
				const dir = cyc < .5 ? 1 : -1;
				g.position.x = w.x0 + (w.x1 - w.x0) * tri;
				g.position.z = w.z + Math.sin(t * .7 + fig.phase) * .12;
				fig.targetHeading = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
				fig.walkPhase += dt * 7.6;
				npcStepSound(fig, t);
				const ww = Math.sin(fig.walkPhase);
				fig.legL.rotation.x = ww * .55;
				fig.legR.rotation.x = -ww * .55;
				fig.kneeL.rotation.x = Math.max(0, Math.sin(fig.walkPhase - .7)) * .65;
				fig.kneeR.rotation.x = Math.max(0, Math.sin(fig.walkPhase + Math.PI - .7)) * .65;
				fig.armL.rotation.x = -ww * .45;
				fig.armR.rotation.x = ww * .45;
				g.position.y = Math.abs(Math.cos(fig.walkPhase)) * .04;
			}
			if (fig.react) {
				const el = performance.now() / 1000 - fig.react.t0;
				if (el > 1.5) { fig.react = null; fig.torso.rotation.x = 0; }
				else {
					const e = Math.sin(Math.min(1, el / 1.5) * Math.PI);
					if (fig.react.kind === "nod") fig.head.rotation.x = Math.sin(el * 9) * .17 * e + .08;
					else if (fig.react.kind === "shake") fig.head.rotation.y = Math.sin(el * 11) * .34 * e;
					else if (fig.react.kind === "surprise") {
						fig.armL.rotation.z = .85 * e; fig.armR.rotation.z = -.85 * e;
						fig.armL.rotation.x = -.5 * e; fig.armR.rotation.x = -.5 * e;
						fig.head.rotation.x = -.16 * e; g.position.y = Math.abs(Math.sin(el * 6)) * .07 * e;
						if (fig.brows) { fig.brows.L.position.y = .39; fig.brows.R.position.y = .39; }
					} else if (fig.react.kind === "bow") fig.torso.rotation.x = .42 * e;
					else if (fig.react.kind === "wave") {
						fig.armR.rotation.x = -2.75 * e;
						fig.armR.rotation.z = (-.25 + Math.sin(el * 10) * .32) * e;
					}
				}
			}
			// gaze: eyes/head track the player when they come close
			if (playing && !fig.walker && id !== "mei" && id !== "wu") {
				const gdx = player.pos.x - g.position.x, gdz = player.pos.z - g.position.z;
				const gd = Math.hypot(gdx, gdz);
				if (gd < 4.2 && gd > .01) {
					let rel = Math.atan2(gdx, gdz) - fig.heading;
					rel = Math.atan2(Math.sin(rel), Math.cos(rel));
					fig.head.rotation.y += (Math.max(-.65, Math.min(.65, rel)) - fig.head.rotation.y) * Math.min(1, dt * 5);
				} else fig.head.rotation.y *= .94;
			}
			// face the player when close (unless patrolling)
			if (playing && id !== "mei" && id !== "wu" && !fig.walker && !fig.seated && !dialogueCam.active) {
				const dx = player.pos.x - g.position.x;
				const dz = player.pos.z - g.position.z;
				if (Math.hypot(dx, dz) < 4.5) fig.targetHeading = Math.atan2(dx, dz);
			}
			fig.heading = lerpAngle(fig.heading, fig.targetHeading, Math.min(1, dt * 3.2));
			g.rotation.y = fig.heading;
			if (fig.seated) {
				// stay on the chair: hips over the seat centre, thighs
				// near level, knees bent so shins drop and shoe soles
				// rest on the floor (never drift off the chair)
				g.position.x = fig.seatX;
				g.position.z = fig.seatZ;
				g.position.y = -.40;
				fig.legL.rotation.x = -1.50;
				fig.legR.rotation.x = -1.50;
				fig.kneeL.rotation.x = 1.50;
				fig.kneeR.rotation.x = 1.50;
			}
			// moving characters resolve against scene colliders too,
			// so a patrol can never drift through furniture
			if (fig.walker || id === "mei" || id === "wu") resolveFigure(fig);
		});
		const hour = (state.clockMin / 60 % 24 + 24) % 24;
		const dayF = three.MathUtils.clamp(Math.sin((hour - 6) / 12 * Math.PI), 0, 1);
		if (starPoints) starPoints.material.opacity = (1 - dayF) * .9;
		if (moonSprite) moonSprite.material.opacity = (1 - dayF) * .85;
		// wall-clock second hand, fluorescent flicker, coffee steam
		if (envClockHands.sec) {
			const now = new Date();
			envClockHands.sec.rotation.z = -((now.getSeconds() + now.getMilliseconds() / 1e3) / 60) * Math.PI * 2;
			if (envClockHands.min) envClockHands.min.rotation.z = -((state.clockMin % 60) / 60) * Math.PI * 2 + Math.PI / 2;
		}
		if (envFlickerTube && !settings.reduceMotion) {
			const f = Math.sin(t * 47) * Math.sin(t * 13.7) > .93 ? .25 : 1;
			envFlickerTube.material.emissiveIntensity += ((f * 1.1) - envFlickerTube.material.emissiveIntensity) * Math.min(1, dt * 30);
		}
		for (const st of envSteam) {
			if (st.scooter) { st.scooter.position.y = settings.reduceMotion ? 0 : Math.abs(Math.sin(t * 9 + st.off * 20)) * .012; continue; }
			const cyc = (t * .22 + st.off) % 1;
			st.sp.position.y = (st.y0 ?? 1.0) + cyc * .62;
			st.sp.position.x = (st.x ?? -.55) + Math.sin((cyc * 5 + st.off * 9)) * .05;
			st.sp.material.opacity = settings.reduceMotion ? .1 : .2 * (1 - cyc);
			const sc = .26 + cyc * .3;
			st.sp.scale.set(sc, sc, 1);
		}
		if (envFerris && !settings.reduceMotion) {
			envFerris.rotation.z = t * .045;
			envFerris.children.forEach((ch) => { if (ch.userData.angle !== undefined) ch.rotation.z = -t * .045; });
		}
		if (envFerrisLights) envFerrisLights.emissiveIntensity = .1 + (1 - dayF) * 1.15;
		if (envBus && !settings.reduceMotion) {
			// The cruising shuttle YIELDS: it stops before a player crossing
			// or standing at the store door, so it can never seal the shop.
			window.__busPhase = (window.__busPhase ?? .62);
			const cyc0 = window.__busPhase % 1;
			const dir = cyc0 < .5 ? 1 : -1;
			const bx = envBus.position.x;
			const obstacleXs = [];
			if (playing && player.pos.z > 10.4 && player.pos.z < 14.9) obstacleXs.push(player.pos.x);
			if (envPedestrian && envPedestrian.group.position.z > 10.4 && envPedestrian.group.position.z < 14.9)
				obstacleXs.push(envPedestrian.group.position.x);
			const yielding = obstacleXs.some((ox) => { const a = (ox - bx) * dir; return a > 3.2 && a < 10.5; });
			if (!yielding) window.__busPhase += dt * .016;
			const cyc = window.__busPhase % 1;
			const tri = cyc < .5 ? cyc * 2 : 2 - cyc * 2;
			envBus.position.x = -38 + tri * 76;
			envBus.rotation.y = cyc < .5 ? 0 : Math.PI;
		}
		{
			const cyc = Math.floor(t) % 24;
			const phase = cyc < 10 ? 2 : cyc < 13 ? 1 : 0; // green, yellow, red
			envTraffic.lights.forEach((l, i) => { l.material.emissiveIntensity = i === phase ? 2.2 : .12; });
			const remain = phase === 2 ? 10 - cyc : phase === 1 ? 13 - cyc : 24 - cyc;
			if (envTraffic.countCtx && remain !== envTraffic.lastSec) {
				envTraffic.lastSec = remain;
				const g = envTraffic.countCtx;
				g.clearRect(0, 0, 128, 128);
				g.fillStyle = "#10131c"; g.fillRect(0, 0, 128, 128);
				g.fillStyle = phase === 2 ? "#2fe07a" : phase === 1 ? "#f2b02e" : "#ff5040";
				g.font = "bold 84px Helvetica, Arial, sans-serif";
				g.textAlign = "center"; g.textBaseline = "middle";
				g.fillText(String(remain), 64, 68);
				envTraffic.countTex.needsUpdate = true;
			}
		}

		// automatic doors, roof fade, clouds, trees, sign glow, TV ticker
		for (const d of envDoors) {
			const near = playing && Math.hypot(player.pos.x - d.cx, player.pos.z - d.cz) < 2.5;
			d.open += ((near ? 1 : 0) - d.open) * Math.min(1, dt * 5.5);
			d.doorL.position.x = d.cx - .63 - d.open * 1.12;
			d.doorR.position.x = d.cx + .63 + d.open * 1.12;
			if (near && !d.wasOpen && playing) { sfx("door"); logAudio("store-door-open"); }
			d.wasOpen = near;
		}
		for (const r of envRoofs) {
			const inside = playing && player.pos.x > r.x0 && player.pos.x < r.x1 && player.pos.z > r.z0 && player.pos.z < r.z1;
			const target = inside ? (r.keep ?? .06) : 1;
			r.mesh.material.opacity += (target - r.mesh.material.opacity) * Math.min(1, dt * 6);
			r.mesh.visible = r.mesh.material.opacity > .03;
		}
		for (const c of envClouds) {
			if (c.sp && !settings.reduceMotion) {
				c.sp.position.x += c.speed * dt;
				if (c.sp.position.x > 85) c.sp.position.x = -85;
				c.sp.material.opacity = .18 + dayF * .6;
			}
			if (c.sky) c.sky.material.opacity = .25 + dayF * .7;
		}
		if (!settings.reduceMotion) for (const sw of envSway) sw.g.rotation.z = Math.sin(t * 1.15 + sw.off) * .022;
		for (const m of envSignMats) m.emissiveIntensity = .3 + (1 - dayF) * .75;
		if (envBusCollider && envBus) {
			envBusCollider.minX = envBus.position.x - 4.4; envBusCollider.maxX = envBus.position.x + 4.4;
			envBusCollider.minZ = 11.75; envBusCollider.maxZ = 14.45;
		}
		if (envScooterRide && !settings.reduceMotion) {
			// phase-based so the rider can yield to people in the lane
			window.__scooterPhase = (window.__scooterPhase ?? .13);
			{
				const c0 = window.__scooterPhase % 1;
				const dir0 = c0 < .5 ? 1 : -1;
				const laneZ = c0 < .5 ? 11.75 : 13.35;
				const people = [];
				if (playing) people.push(player.pos);
				if (envPedestrian) people.push(envPedestrian.group.position);
				const yielding = people.some((pp) => Math.abs(pp.z - laneZ) < 1.1 &&
					(pp.x - envScooterRide.position.x) * dir0 > 1 && (pp.x - envScooterRide.position.x) * dir0 < 7.5);
				if (!yielding) window.__scooterPhase += dt * .021;
			}
			const cyc = window.__scooterPhase % 1;
			const tri = cyc < .5 ? cyc * 2 : 2 - cyc * 2;
			envScooterRide.position.x = -42 + tri * 84;
			envScooterRide.position.z = cyc < .5 ? 11.75 : 13.35;
			envScooterRide.rotation.y = cyc < .5 ? 0 : Math.PI;
			envScooterRide.position.y = Math.abs(Math.sin(t * 17)) * .012;
			if (envScooterCollider) {
				envScooterCollider.minX = envScooterRide.position.x - .95;
				envScooterCollider.maxX = envScooterRide.position.x + .95;
				envScooterCollider.minZ = envScooterRide.position.z - .42;
				envScooterCollider.maxZ = envScooterRide.position.z + .42;
			}
		}
		if (envPedestrian && !settings.reduceMotion) {
			const fig = envPedestrian;
			const cyc = (t * .03 + .2) % 1;
			const tri = cyc < .5 ? cyc * 2 : 2 - cyc * 2;
			const dir = cyc < .5 ? 1 : -1;
			fig.group.position.z = 11 + tri * 2.2;
			fig.group.position.x = -17 + Math.sin(tri * 9) * .14;
			fig.targetHeading = dir > 0 ? 0 : Math.PI;
			fig.walkPhase += dt * 7.4;
			const ww = Math.sin(fig.walkPhase);
			fig.legL.rotation.x = ww * .55; fig.legR.rotation.x = -ww * .55;
				fig.kneeL.rotation.x = Math.max(0, Math.sin(fig.walkPhase - .7)) * .65; fig.kneeR.rotation.x = Math.max(0, Math.sin(fig.walkPhase + Math.PI - .7)) * .65;
			fig.armL.rotation.x = -ww * .42; fig.armR.rotation.x = ww * .42;
			fig.group.position.y = Math.abs(Math.cos(fig.walkPhase)) * .04;
			npcStepSound(fig, t);
			resolveFigure(fig);
		}
		if (envTvTicker) {
			const sec = Math.floor(t * 2);
			if (sec !== envTvTicker.last) {
				envTvTicker.last = sec;
				const g = envTvTicker.ctx;
				g.fillStyle = "#18243c"; g.fillRect(0, 0, 640, 360);
				g.fillStyle = "#d63a2e"; g.fillRect(0, 0, 640, 64);
				g.fillStyle = "#fff"; g.font = "bold 34px 'Noto Sans TC',sans-serif"; g.textAlign = "left";
				g.fillText(["自遊時報","三粒新聞","TV不S","東深新聞"][Math.floor(t/6)%4] + "（虛構）", 24, 44);
				g.font = "bold 40px 'Noto Sans TC',sans-serif";
				const stage = state.completed ? 2 : state.questIdx >= 2 ? 1 : 0;
				g.fillText(["勞資達成協議", "爭議延燒 留言洗版", "1/10 台中工會臨時會員大會"][stage], 24, 140);
				g.font = "28px 'Noto Sans TC',sans-serif"; g.fillStyle = "#cfe0f5";
				g.fillText(["完整條文未公開", "會員：近日是哪一日？", "能出席請出席"][stage], 24, 196);
				g.fillStyle = "#f5d78a"; g.fillRect(0, 292, 640, 68);
				g.fillStyle = "#24304a"; g.font = "bold 30px 'Noto Sans TC',sans-serif";
				const ticker = "快訊：沒光科技勞資爭議延燒　·　留言區疑似洗版　·　完整條文呢？　·　1/10 台中工會臨時會員大會拚成會　·　后里摩天輪今晚亮燈　·　";
				const off = (t * 90) % 900;
				g.fillText(ticker, 640 - off, 338);
				g.fillText(ticker, 640 - off + 900, 338);
				envTvTicker.tex.needsUpdate = true;
			}
		}
		// spot highlight rings breathe when you are close
		for (const sr of envSpotRings) {
			const d = playing ? Math.hypot(player.pos.x - sr.x, player.pos.z - sr.z) : 99;
			const target = d < 3.4 ? .55 + Math.sin(t * 4) * .25 : 0;
			sr.ring.material.opacity += (target - sr.ring.material.opacity) * Math.min(1, dt * 7);
			const sc = 1 + Math.sin(t * 3) * .07;
			sr.ring.scale.set(sc, sc, 1);
		}
		scene.fog.near = 26 + dayF * 14;
		scene.fog.far = 78 + dayF * 30;
	}
	let newsPushCount = 0;
	function newsPushSequence() {
		// Capped, spaced pressure: outlets pile on, strangers DM, then a
		// colleague's hand. Four banners max per sequence, then it stops.
		const seq = [
			["三粒新聞（虛構）", "快訊：沒光科技爭議延燒，留言區湧入大量相似留言", { urgent: true, app: "news", unreadId: "push-sanli" }],
			["平果日報（虛構）", "獨家直擊！問條文的員工被圍攻，留言一面倒？", { urgent: true, app: "news", unreadId: "push-pingguo" }],
			["陌生帳號私訊", "搞分裂對大家都沒好處，不要被利用。", { urgent: true, app: "messages", unreadId: "push-stranger" }],
			["同事（私訊）", "我也收到一樣的留言。不要理他們，你不是一個人。", { urgent: true, app: "messages", unreadId: "push-colleague" }]
		];
		seq.forEach(([t, b, o], i) => setTimeout(() => { if (newsPushCount < 8) { newsPushCount++; phoneNotify(t, b, o); } }, 900 + i * 2600));
	}
	function phoneBuzz(stepId) {
		if (stepId === "B03-1") setTimeout(newsPushSequence, 5200);
		const notes = {
			"B01-1": ["自遊時報（虛構）", "勞資達成協議。完整條文呢？", "news"],
			"B03-1": ["同事（私訊）", "你先刪掉啦，剛剛有人截圖了。", "messages"],
			"B04-2": ["同事（私訊）", "我也收到一樣的信。你不是一個人，明天餐廳見。", "messages"],
			"A01-1": ["同事群組", "那天我值班，到底能不能委託啊？", "messages"],
			"A04-1": ["同事群組", "意向調查算投票嗎？兩邊吵成一團。", "messages"],
			"C01-1": ["同事群組", "協議都簽了，我們還能怎樣？", "messages"]
		};
		const [title, body, app] = notes[stepId] || ["同事（私訊）", "有新訊息，點開看看。", "messages"];
		phoneNotify(title, body, { app, unreadId: "step-" + stepId });
	}
	const REWRITE = {
		"A01-1": {
			title: "鬧鐘又響了",
			objective: "走到床邊，把鬧鐘按掉",
			body: [
				"「嗶——嗶——」",
				"你伸手摸手機。群組已經跳了好幾則。有人問：「那天我值班，到底能不能委託啊？」",
				"先起床吧。咖啡還沒喝，腦袋還沒開機。"
			],
			choices: [{
				label: "起床，先沖杯咖啡",
				response: "水滾了，香味出來了。好，今天慢慢來，一件一件弄清楚。"
			}, {
				label: "再賴五分鐘……就五分鐘",
				response: "五分鐘變十分鐘。沒關係，休息夠了，等下才有力氣聽人說話。"
			}]
		},
		"A01-2": {
			title: "出門前",
			objective: "走到玄關，準備出門",
			body: [
				"鑰匙、識別證、手機。手機又震了一下。",
				"同事傳來：「我有填關係企業工會的申請、也繳錢了，可是成立證書還沒下來……這樣我算那邊的會員嗎？」",
				"你回他：「申請填了、錢繳了，桃園加台中超過 8,000 人加入，連署 8,817 人——名冊上你是加入的人。證書卡在主管機關，不是你的問題；資格認定以正式文件為準。」"
			],
			choices: [{
				label: "出門，邊走邊想",
				response: "巷口的早餐店已經排隊了。大家都在趕時間，也都在想同一件事。"
			}]
		},
		"A02-1": {
			title: "打卡",
			objective: "走到沒光科技辦公室入口打卡",
			body: [
				"「嗶。」打卡成功。",
				"小林湊過來小聲問：「學長，我有填關係企業工會的申請、也繳錢了，可是牌照還沒下來……這樣我算那邊的會員嗎？」",
				"你說：「這不是懷疑你台中工會的會員資格，是新工會證書卡關。申請繳費都做了，人已經超過 8,000，陳情只說還在審查中——疑問由此而來，不是你做錯什麼。」小林明顯鬆了一口氣。"
			],
			choices: [{
				label: "「走啦，先把今天的清單看完。」",
				response: "周主任點點頭：「早，今天節點要顧一下。」你回：「好，我先確認順序。」"
			}, {
				label: "拍拍小林的肩，先去座位",
				response: "有些問題不用想太複雜。身分先確認好，後面才談得下去。"
			}]
		},
		"A02-2": {
			title: "上午的工作",
			objective: "回到座位，把上午的事做完",
			body: [
				"螢幕上待辦一排。隔壁同事嘆氣：「獎金到底怎麼算的，應該公開講清楚吧……」",
				"你點點頭。怎麼算，你也不知道；但「講清楚」這件事，本身就是大家在爭的。",
				"先把手邊的事做完，午餐再好好聊。"
			],
			choices: [{
				label: "專心做完，準時回報",
				response: "清單一格一格打勾。肚子也開始叫了——午餐時間到。"
			}, {
				label: "先幫小林看他的問題",
				response: "小林：「原來是這樣喔，謝謝！」你笑：「吃飯再聊，我請你喝湯。」"
			}]
		},
		"A03-1": {
			title: "小安壓低聲音",
			objective: "到餐廳，陪林小安吃午餐",
			body: [
				"小安把餐盤放下，聲音壓得很低：「欸，我問你喔……如果我去開會，會不會被知道啊？考績會不會被影響？」",
				"「我不是不想管，」她戳著飯，「我是怕被貼標籤，又怕自己什麼都沒弄清楚就被推著走。」",
				"你想了想：「投票是無記名的，票不能連回是誰投的。至於去不去、怎麼去，我們先把資訊看清楚，你再自己決定，好嗎？」"
			],
			choices: [
				{
					label: "「我陪你一起看公告，不用急著表態。」",
					response: "小安點點頭，終於開始吃飯：「這樣我比較安心。謝謝你沒有催我。」"
				},
				{
					label: "「這種事要快啦，想太多就來不及了。」",
					response: "小安低下頭扒飯，沒再說話。你發現，催人表態，常常只是把人推遠。"
				},
				{
					label: "先聽她說完，幫她添碗湯",
					response: "她說了好多。原來被好好聽完，本身就是一種支持。湯還是熱的。"
				}
			]
		},
		"A03-2": {
			title: "志豪那天值班",
			objective: "再找陳志豪聊聊",
			body: [
				"志豪端著麵坐下：「我那天夜班啦，去了也來不及。委託到底可不可以？委託給誰？寫錯會不會不算？」",
				"你把手機打開：「來，我們實際填一次你就懂了。委託書要寫清楚委託人、受託人、會議名稱跟日期，簽名蓋章，交給你信任、確定會到場的會員。」",
				"「重點是，」你說，「委託出席有算進成會人數，投票就照受託人依你的意思投——所以要委託給你信得過的人，事前先講好。」",
				"志豪又問：「那協議都簽了，還能怎樣？」你說：「還沒進行追認喔。還沒追認，就是還沒定案，會員的討論跟表決才有意義。」"
			],
			choices: [
				{
					label: "陪他把委託書一步步填好",
					response: "填完，志豪把紙折好收進口袋：「原來沒那麼難。謝啦，這碗麵我請。」"
				},
				{
					label: "「反正簽了就是定案，別想了。」",
					response: "志豪皺眉：「你剛不是說還沒追認嗎？」你趕緊更正——還沒追認，就還沒定案。"
				},
				{
					label: "「先吃麵，涼了就不好吃了。」",
					response: "「也對。」他笑出來，「吃完你再陪我填一次。」"
				}
			]
		},
		"A04-1": {
			title: "手機一直震",
			objective: "在餐桌旁看手機訊息",
			body: [
				"手機震個不停。群組裡兩種說法吵成一團，一下說「都決定好了」，一下說「根本還沒」。",
				"你點開公告對照：正式通知寫的、轉傳加油添醋的，慢慢分得出來了。",
				"小安探頭：「那之前填的意向調查，算投票嗎？」你說：「那是先問大家意向，不等於正式決議。正式的要開會、成會、照門檻表決，才算數。」",
				"想深入看的話，手機裡的勞權手冊跟事件庫都在，不用現在背起來。"
			],
			choices: [{
				label: "把公告存下來，傳給小安看",
				response: "「有來源的我才敢看。」小安把連結收藏起來。查證，比轉傳重要。"
			}]
		},
		"A05-1": {
			title: "公告欄前",
			objective: "到廣場公告欄前看看",
			body: [
				"公告欄貼著代表候選人的名單，還有推薦標示。旁邊有人小聲問：「秘密投票真的不會被知道投給誰嗎？」",
				"你指著說明：「無記名就是票跟人連不起來。有票號不代表能查到你，關鍵是能不能連回身分——不能，才叫秘密投票。」",
				"另一個同事問：「代表選出來到底能幹嘛？」你說：「代表是會員選出來、在代表大會替大家表決的人。代表過半站在哪邊，會影響協議追認過不過——所以代表選舉不是投心安的。」",
				"「那會員大會呢？只有否決協議嗎？解任這種話可以講嗎？」你說：「會員大會是會員自己直接表決，可以討論公開協議、拒絕追認、理監事解任、改選、重啟協商，依章程跟議程走。解任不是禁忌。」",
				"「那到底代表大會說了算，還是會員大會說了算？」你老實說：「這正是要依章程跟工會法核對的爭點，我不能替你宣布答案。重點是兩邊都要參與，不要等定案了才問。」",
				"風把公告紙角吹得輕輕響。成會要多少人，你在心裡數了一次：親自到場的，加上有效委託的，要超過全體會員的一半。"
			],
			choices: [
				{
					label: "把候選人名單拍下來，回家慢慢看",
					response: "先看人、看政見，再決定。投票那天，心裡才有底。"
				},
				{
					label: "找旁邊的同事多聊兩句",
					response: "原來大家問的都差不多。把疑問講出來，答案就慢慢拼齊了。"
				},
				{
					label: "今天先到這裡，回家休息",
					response: "觀望不等於不在乎。把自己顧好，明天再想也來得及。"
				},
				{
					label: "回辦公室把工作收尾",
					response: "事情一件一件來。工作收尾，心也比較定。"
				}
			]
		},
		"A06-1": {
			title: "回家了",
			objective: "回到住家，在床邊結束今天",
			body: [
				"洗完澡，房間安靜下來。手機裡存了公告、委託書的照片，還有幾句今天聽到的話。",
				"「還沒追認，就是還沒定案。」",
				"你把明天要確認的事寫在便利貼上，貼在冰箱門。先睡吧。"
			],
			choices: [{
				label: "關燈，睡覺",
				response: "有些聲音很小。但當人們開始傾聽彼此，一道微光，也能照亮未來。晚安。"
			}]
		},
		"C01-1": {
			title: "凌晨一點的訊息",
			objective: "深夜了，走到書桌前看手機",
			body: [
				"手機亮了又亮。群組裡有人問：「協議都簽了，我們還能怎樣？」",
				"你打字回：「還沒進行追認。還沒追認，就是還沒定案——所以會員的討論跟表決，才有意義。」",
				"另一則訊息：「關係企業工會申請繳費都做了，證書還沒下來，我算會員嗎？」你回：「名冊上有你；牌照卡在主管機關，陳情只說還在審查中。」",
				"桌上的咖啡已經涼了。先把不知道的事，一條一條列出來。"
			],
			choices: [{
				label: "把未知事項列成清單，明天查",
				response: "清單寫好，心定了一點。不知道的，就誠實寫不知道。"
			}, {
				label: "先睡，明早再處理",
				response: "你把手機扣在桌上。休息，是為了明天判斷得更準。"
			}]
		},
		"C02-1": {
			title: "文件攤滿桌",
			objective: "到工作室電腦前整理文件",
			body: [
				"桌上是公告、章程節錄、授權文件包。阿哲把三個資料夾推過來：「事實、主張、待證，先分開。」",
				"你拿起一張模擬選票：「有票號欸，這樣算不算違反無記名？」小芸說：「看能不能連回是誰投的。連不回去，就還是秘密投票；連得回去，才是問題。」",
				"「協議全文還沒看到的部分，」你把那疊紙推到一邊，「就標待證，不猜。」"
			],
			choices: [{
				label: "分類完成，每份都標來源",
				response: "文件變得可查、可核、可討論。這就是你們能做的事——把話說清楚。"
			}]
		},
		"C03-1": {
			title: "阿哲揉著眼睛",
			objective: "找阿哲聊聊",
			body: [
				"阿哲打了個哈欠：「我昨晚又弄到三點。我最怕的不是累，是整理錯一份，大家就不信了。」",
				"「而且，」他壓低聲音，「有人問我，參加會不會被報復、影響考績。我不知道怎麼回才好。」",
				"你說：「先陪他把資訊看清楚，投票是無記名的。怕，是正常的；我們能做的是讓人自己決定，不要推。」"
			],
			choices: [{
				label: "「今晚換我接手，你先去睡。」",
				response: "阿哲愣了一下，笑了：「好，那我真的去睡了。」互相接住，才能走遠。"
			}, {
				label: "「我們把查核流程寫上牆，減少重工。」",
				response: "流程寫好，每個人都知道下一步。效率，也是一種照顧。"
			}]
		},
		"C03-2": {
			title: "小芸倒了杯水",
			objective: "再找小芸聊聊",
			body: ["小芸把水杯遞給你：「今天又有同事來問，語氣很衝。我先聽完，他最後說，其實他只是怕被丟下。」", "「他還問，解任這種話可以講嗎？會不會太超過？」小芸笑：「我跟他說，理監事解任本來就是會員大會可以討論的事，不是禁忌。程序照章程走就好。」"],
			choices: [{
				label: "「先聽完，再回應。貼在牆上吧。」",
				response: "小芸把這句話寫上白板。工作室的空氣，柔軟了一點。"
			}, {
				label: "「立場不同的人，不用花時間。」",
				response: "小芸搖搖頭：「把人推開很容易，拉回來很難。」"
			}]
		},
		"C04-1": {
			title: "白板前數人頭",
			objective: "站在工作室白板前，一起算成會",
			body: [
				"白板上畫著一排排小人。阿哲拿著筆：「來，我們用圖的。假設會員一萬一千一百五十人，成會要超過一半，就是五千五百七十六。」",
				"「親自到場的，加上有效委託的，一起算。」你把兩種顏色的小人圈起來，「像這樣，四千一百八十三加一千三百九十三，剛好五千五百七十六——成會。」",
				"小芸補一句：「中途離席的人，離開之後就不算有效出席了。所以委託書要填對、受託人要真的到場，很重要。」",
				"小芸問：「都簽了，瑕疵到底在哪？」阿哲說：「各方說法不一樣。學者潘世偉指簽約前沒讓會員複決，留下挑戰空間，推翻與否法律上沒定論；邱羽凡指保密沒有正當性，會員應該知情。」",
				"你補上：「會長那邊表示大會前會公開協議，也承認程序有瑕疵。勞方主張這是一般性協議、不是團體協約，未經會員投票、未公開全文。工會法第二十六條也說，重大事項應由會員或代表大會議決。」",
				"「所以，」你看著白板，「還沒追認，就還沒定案。數字不再是考題，是大家能不能把會開成、把話說清楚的事。」"
			],
			choices: [
				{
					label: "接下資訊整理，休息時間先寫進行事曆",
					response: "你接下最吃重的一塊，也把休息先排好。撐得久，才走得遠。"
				},
				{
					label: "做協作，支援夥伴",
					response: "零碎但重要的事一件件接好。團隊因此順暢。"
				},
				{
					label: "先休息，恢復後再投入",
					response: "你把狀態說清楚，夥伴點頭。休息不等於退出。"
				}
			]
		},
		"C05-1": {
			title: "把話說清楚",
			objective: "回到電腦前，整理要公開的資訊",
			body: [
				"資訊頁只放有來源的內容。意向調查跟正式決議的差別，你寫得很白話：「先問意向，不等於已經表決。」",
				"議程還沒正式公告的部分，你標上「以正式通知為準」，不自己編。",
				"阿哲看著螢幕：「這樣寫，大家看得懂嗎？」你說：「看得懂，才是重點。」"
			],
			choices: [{
				label: "完成整理，發布模擬資訊頁",
				response: "每一句話都有來源，每一個未知都標明未知。這是你們的標準。"
			}]
		},
		"C06-1": {
			title: "夜深了",
			objective: "回到住家，在床邊結束今天",
			body: [
				"文件歸檔，訊息慢慢安靜。窗外有蟲鳴，遠遠的車聲。",
				"你想起今天白板上的小人，還有那句：「還沒追認，就是還沒定案。」",
				"先睡吧。明天，繼續把話說清楚。"
			],
			choices: [{
				label: "關燈，睡覺",
				response: "有些聲音很小。但當人們開始傾聽彼此，一道微光，也能照亮未來。晚安。"
			}]
		}
	};
	const ANSWER_LIST = [
		"值班去不了，可以委託：委託書寫清委託人、受託人、會議與日期，簽名後交給確定會到場、你信得過的會員；委託出席算進成會，事前先和受託人講好你的意思。公假等安排以正式公告與公司規定為準。",
		"成會要有效出席超過全體會員一半（親自出席＋有效委託）；中途離席後不算有效出席。投票門檻依議案類型與章程規定。",
		"大會議程以正式公告為準；理監事解任是會員大會可以討論的事，不是禁忌，程序與門檻照章程與解任規則走。",
		"協議目前還沒進行追認——還沒追認，就是還沒定案，會員的討論與表決才有意義；最終效力不預判，看文件與程序。",
		"代表選舉看公告的候選人名單與推薦標示；無記名投票的重點是選票不能連回投票人身分。",
		"意向調查是先問意向，不等於正式決議；正式決議要開會成會、照門檻表決。",
		"關係企業工會：申請填寫、繳費都做了，桃園加台中超過 8,000 人加入（連署 8,817 人）；成立證書還沒下來，陳情只說還在審查中。資格認定以正式文件為準。",
		"會員代表是會員選出來、在代表大會替會員表決的人；代表過半會影響追認與否，所以代表選舉重要。",
		"會員大會是會員直接表決，可討論公開協議、拒絕追認、理監事解任、改選、重啟協商（依章程／議程）；代表大會與會員大會誰說了算，須依章程與工會法核對，不要等定案才參與。",
		"協議瑕疵各方說法：學者指簽約前未讓會員複決、保密無正當性；會長表示大會前公開協議、承認程序有瑕疵；勞方主張未經會員投票、未公開全文。終局效力不預判。",
		"消息先查公告來源，分辨事實、主張、待證；未定事項（時間、地點、議程）以正式通知為準。",
		"黑箱協議鐘：協議於 10/21 中午達成（新聞報導），完整條文至今未公開給會員看；沒看過條文，就無法判斷追認。公開揭示的義務依協議性質核對（L04）。",
		"他們可以刪掉一則貼文，但刪不掉會員的決定。讓我們拿回工會主控權——1/10 台中工會臨時會員大會拚成會、改選理監事；能出席請出席，不能出席請書面委託。"
	];
	function applyStoryRewrite() {
		const prologueTitles = ["序章・共體時艱", "第一章・黑箱", "第二章・集結", "第二章・打壓，你不是一個人"];
		const questTitles = {
			A: [
				...prologueTitles,
				"第三章・風向：清晨的訊息",
				"第三章・風向：學看標籤",
				"第四章・動員：午餐時間",
				"第四章・動員：意向投票低谷",
				"第四章・動員：12/17 突襲",
				"結尾・1/10 前夕"
			],
			C: [
				...prologueTitles,
				"第三章・風向：凌晨一點",
				"第三章・風向：文件與證據",
				"第四章・動員：夥伴",
				"第四章・動員：白板前數人頭",
				"第四章・動員：把話說清楚",
				"結尾・1/10 前夕"
			]
		};
		Object.keys(QUESTS).forEach((route) => {
			QUESTS[route].forEach((q, i) => {
				if (questTitles[route][i]) q.title = questTitles[route][i];
			});
		});
		Object.keys(QUESTS).forEach((route) => {
			QUESTS[route].forEach((quest) => {
				quest.steps.forEach((step) => {
					step.quiz = void 0;
					const rw = REWRITE[step.id];
					if (!rw) return;
					if (rw.title) step.title = rw.title;
					if (rw.objective) step.objective = rw.objective;
					step.body = rw.body;
					if (rw.choices && step.choices) step.choices = step.choices.map((c, i) => ({
						...c,
						label: rw.choices[i]?.label ?? c.label,
						response: rw.choices[i]?.response ?? c.response
					}));
				});
			});
		});
		const ambient = {
			an: ["先弄清楚再決定，我比較安心。", "湯很好喝，你也多喝一碗。"],
			hao: ["委託書我填好了，折在口袋裡。", "公式怎麼算，應該公開講清楚啦。"],
			zhou: ["專案節點還是要顧，辛苦大家了。", "有問題，循正式管道反映。"],
			zhe: ["來源有標好，我才敢放上去。", "我先去睡一下，換你接手。"],
			yun: ["先聽完，再回應。", "解任可以討論啊，不是禁忌。"],
			wu: ["天氣變了，記得加件外套。", "慢慢走，安全第一。"],
			mei: ["先吃飽，腦袋才轉得動。", "今天的湯不錯，多喝一碗。"],
			lin: ["申請繳費都做了，證書卡關不是我的問題，我放心多了。", "學長，午餐一起吃嗎？"]
		};
		NPCS.forEach((n) => {
			if (ambient[n.id]) n.ambient = ambient[n.id];
		});
	}
	function applyQuality() {
		const q = settings.quality ?? "auto";
		const dpr = window.devicePixelRatio || 1;
		if (q === "low") renderer.setPixelRatio(1);
		else if (q === "high") renderer.setPixelRatio(Math.min(dpr, 2));
		else renderer.setPixelRatio(1);
		resize();
	}
	let frameEma = 16;
	let qualityChecked = 0;
	function adaptiveQuality(dtMs) {
		frameEma = frameEma * .95 + dtMs * .05;
		if ((settings.quality ?? "auto") !== "auto") return;
		qualityChecked += dtMs;
		if (qualityChecked > 1500 && frameEma > 42 && renderer.shadowMap.enabled) {
			renderer.shadowMap.enabled = false;
			scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; });
		}
		if (qualityChecked > 1500 && frameEma > 26) {
			qualityChecked = 0;
			const cur = renderer.getPixelRatio();
			if (cur > 1.01) {
				renderer.setPixelRatio(Math.max(1, cur - .35));
				resize();
			}
		}
	}
	// build the heavy street scenery after the title is interactive,
	// so first paint / domcontentloaded is never blocked by it
	let sceneEnhanced = false;
	function ensureEnhanced() {
		if (sceneEnhanced) return;
		sceneEnhanced = true;
		try { enhanceScene(); } catch (e) { console.warn(e); }
		try { loadBlenderScenes(); } catch (e) { console.warn(e); }
	}
	// Blender-built scene models (cafeteria / street+store / dorm / plaza),
	// aligned to game coordinates, merged by material in the GLB. They layer
	// over the blocky base scenery; colliders/interactions/quests are the
	// game's own, and if a model fails to load the base scene still works.
	function loadBlenderScenes() {
		// colliders for the new furniture (positions match the Blender script)
		for (const [x, z, w, d, owner] of [
			[-4.6, 6.4, 3.3, .65], [4.6, 6.4, 3.3, .65],
			[-7.45, -3.2, .7, .7], [7.45, -3.2, .7, .7], [-7.45, 4.6, .7, .7], [7.45, 4.6, .7, .7],
			[-24, 8.75, 3.5, .65], [-12, 8.75, 3.5, .65], [12, 8.75, 3.5, .65], [24, 8.75, 3.5, .65],
			[-20, 8.8, 1.35, 1.35], [-8.5, 8.8, 1.35, 1.35], [8.5, 8.8, 1.35, 1.35], [20, 8.8, 1.35, 1.35],
			[-28, 8.8, 1.35, 1.35], [28, 8.8, 1.35, 1.35],
			[34, -5.2, 9.7, 2.7], [37.4, -1.2, 3.1, 1.25],
			[27.4, .4, .65, 3.5], [40.6, .4, .65, 3.5],
			[27.2, -6.6, 1.5, 1.5], [40.8, -6.6, 1.5, 1.5], [27.2, 6.8, 1.5, 1.5], [40.8, 6.8, 1.5, 1.5],
			[28.8, 2.6, 2.7, 1.1], [39.2, 2.6, 2.7, 1.1], [28.8, 6.2, 2.7, 1.1], [39.2, 6.2, 2.7, 1.1],
			[-34.4, 5.85, 4.5, 1.7], [-40.9, 1.6, 1.1, 3.7], [-27.05, -3.2, .85, 3.3],
			// v18 Blender detail props (office / studio / street / dorm / plaza)
			[-23.6, -6.9, 2.7, .65], [-10.4, -6.9, 2.7, .65],
			[-10.1, 3.4, .9, 1.0], [-10.25, 5.6, 1.25, 1.65],
			[23.6, -6.9, 2.7, .65], [23.6, 6.9, 2.7, .65],
			[10.3, 6.3, 1.7, 1.7], [11.9, 6.6, 1.3, 1.3], [10, 2.2, .5, .5],
			[18.6, 13.25, 1.9, .8],
			[-40.5, 6.6, 1.1, 1.1], [-28.05, 3.9, 1.0, 1.0],
			[30.8, 5.4, 1.2, .6], [37.2, 5.4, 1.2, .6]
			// v19 collision audit: chairs, shelves, counters and props
			// characters used to clip through (owner = seated NPC whose
			// own chair this is)
			[-2.2, 1.78, .56, .56, "an"], [2.2, 1.78, .56, .56, "hao"],
			[13.6, -3.9, .6, .6, "zhe"], [20.8, -3.9, .6, .6, "yun"],
			[-5.15, 1.8, .55, 5.9], [5.15, 1.8, .55, 5.9],
			[0, -5.62, 9.4, .18],
			[-4.5, -4.4, .24, .24], [-1.5, -4.4, .24, .24], [1.5, -4.4, .24, .24], [4.5, -4.4, .24, .24],
			[-7.5, -5.6, .4, 3.5], [-3.45, 7.05, .68, .68],
			[-2.35, 16.6, 1.25, 2.7], [-0.8, 16.6, 1.25, 2.7],
			[2.35, 17.0, 1.2, 1.9], [-1.5, 18.0, 3.5, .8],
			[-2.45, 14.42, 1.6, .7], [-2.9, 14.95, .55, .55], [-1.8, 14.95, .55, .55],
			[14.8, 13.35, 3.8, .85],
			[-16, 8.7, .38, .38], [-4.5, 8.7, .38, .38], [4.5, 8.7, .38, .38], [16, 8.7, .38, .38],
			[-3.4, 9.9, .48, .48], [3.4, 13.1, .48, .48],
			[10.05, 9.55, 2.7, .38], [-10.7, 7.8, 2.0, .6],
			[-34.4, 3.9, 2.35, 1.2], [-29.1, -5.15, .68, .68],
			[-27.5, 6.4, .95, .95], [-40.6, -6.6, .55, .55],
			[12.2, 1.95, 2.2, 1.0],
			[27.7, -3.4, 3.0, .5], [30.2, 4.6, .42, .42], [37.8, 4.6, .42, .42],
			[28.4, -6.4, .38, .38], [39.6, -6.4, .38, .38],
			[31.1, 7.45, .38, .38], [36.9, 7.75, .38, .38]
		]) addCollider(x, z, w, d, owner || null);
		// round-table chairs (Blender N/E/W + base E/W + south seats)
		for (const [tx, tz] of [[-4.4, -1.5], [0, -1.5], [4.4, -1.5], [-2.2, 3.4], [2.2, 3.4]])
			for (const [ox, oz] of [[0, -1.62], [-1.62, 0], [1.62, 0]])
				if (!(oz < 0 && (tx === -2.2 || tx === 2.2))) addCollider(tx + ox, tz + oz, .56, .56);
		for (const [chx, chz] of [[2.2, 5.02], [-2.2, 5.02], [0, .18]]) addCollider(chx, chz, .56, .56);
		// office desk chairs
		for (const dx of [-21.6, -17, -12.4]) for (const dz of [-3.05, 2.35]) addCollider(dx, dz, .6, .6);
		// sidewalk bollards, gate cones, facade planter bases
		for (let gx = -26; gx <= 26; gx += 4) {
			if (Math.abs(gx) < 3 || Math.abs(Math.abs(gx) - 17) < 2) continue;
			addCollider(gx, 9.35, .3, .3);
		}
		for (let i = 0; i < 6; i++) addCollider(-22.4 + i * 2.15, 11.3, .34, .34);
		for (const cx of [-17, 0, 17]) for (const sgn of [-1, 1]) addCollider(cx + sgn * 6.75, 8.3, 2.0, .72);
		// warm ambient fill so PBR materials (steel/glass/gold) read well
		// (PMREM env was too heavy for software-GL audit / low-end phones)
		scene.add(new three.AmbientLight(0xffe8c8, .32));
		if (!three.GLTFLoader) return;
		const loader = new three.GLTFLoader();
		// stagger loads so parsing never blocks the main thread in one go;
		// far-away scene models hide until the player gets near (merged
		// meshes defeat frustum culling, so distance toggling is the cull)
		const modelCenters = { cafeteria: [0, 0], "street-store": [0, 12], dorm: [-34, 0], plaza: [34, 0], office: [-17, 0], studio: [17, 0] };
		const modelGroups = [];
		setInterval(() => {
			for (const g of modelGroups) {
				const [cx, cz] = modelCenters[g.name];
				g.visible = Math.hypot(player.pos.x - cx, player.pos.z - cz) < 30;
			}
		}, 700);
		["cafeteria", "street-store", "dorm", "plaza", "office", "studio"].forEach((name, i) => {
			setTimeout(() => loader.load("assets/models/" + name + ".glb", (gltf) => {
					// shrink the merged Blender pendant shades (wide black
				// cones) toward their stems and lift them a little;
				// geometry is merged by material, so select vertices
				// near each known pendant centre
				const pendantCenters = {
					cafeteria: [[-5.2, -4.2], [0, -4.2], [5.2, -4.2], [-5.2, .2], [0, .2], [5.2, .2], [-5.2, 4.6], [0, 4.6], [5.2, 4.6]],
					studio: [[12.4, -3.6], [17, -3.6], [21.6, -3.6], [12.4, 3.2], [17, 3.2], [21.6, 3.2]],
					dorm: [[-34, .4]]
				}[name];
				if (pendantCenters) gltf.scene.traverse((o) => {
					if (!o.isMesh || o.name !== "Charcoal") return;
					const pos = o.geometry.attributes.position;
					for (let i = 0; i < pos.count; i++) {
						const wx = pos.getX(i) + o.position.x;
						const wy = pos.getY(i) + o.position.y;
						const wz = pos.getZ(i) + o.position.z;
						if (wy < 3.3 || wy > 3.8) continue;
						for (const [pcx, pcz] of pendantCenters) {
							const ddx = wx - pcx, ddz = wz - pcz;
							if (ddx * ddx + ddz * ddz < .18) {
								pos.setX(i, pcx + ddx * .58 - o.position.x);
								pos.setZ(i, pcz + ddz * .58 - o.position.z);
								pos.setY(i, pos.getY(i) + .14);
								break;
							}
						}
					}
					pos.needsUpdate = true;
					o.geometry.computeVertexNormals();
				});
				gltf.scene.traverse((o) => {
					if (!o.isMesh) return;
					o.receiveShadow = true;
					o.castShadow = false; // merged scene meshes: receive only, keeps shadow pass cheap
					if (o.material) {
						o.material.envMapIntensity = .55;
						if (o.material.map) o.material.map.anisotropy = 8;
						if (o.material.transparent) o.material.depthWrite = false;
					}
				});
				gltf.scene.name = name;
				modelGroups.push(gltf.scene);
				scene.add(gltf.scene);
			}, undefined, (e) => console.warn("model", name, e)), 900 + i * 1700);
		});
	}
	setTimeout(ensureEnhanced, 900);
	// Prologue: the black-box agreement clock. Shared by both routes, played
	// before the original six quests. Fictional company/people; the censor and
	// the envelope's sender are deliberately unnamed (no real-person claims).
	const BLACKBOX_QUESTS = [
		{
			id: "B01",
			title: "序章・共體時艱",
			summary: "2023 景氣谷底大家忍了，2024 樽節拚產出，2025 拚出成績卻被一句未達標打發。我們忍的，到底換來什麼？",
			steps: [{
				id: "B01-1",
				zone: "cafeteria",
				target: "phoneTable",
				objective: "序章：到員工餐廳餐桌旁，想起這幾年我們忍過什麼",
				title: "2023 → 2025・共體時艱",
				body: ["2023 景氣谷底，裁員的消息一波一波，大家說共體時艱，忍了。", "2024 樽節拚產出，2025 拚出 HBM 成績，卻被一句「未達標」打發。", "我們忍的，到底換來什麼？"],
				choices: [
					{ label: "把這幾年的班表和截圖存下來，記下時間", response: "有些事，要從記住開始。忍過的，不該被當成沒發生。", effects: { laborRights: 2 }, timeMin: 15 },
					{ label: "在群組問一句：我們忍的，換來什麼？", response: "已讀的人越來越多，回覆的人，一個也沒有。大家都在想同一件事，只是不敢先說。", effects: { solidarity: 2 }, timeMin: 15 }
				]
			}]
		},
		{
			id: "B02",
			title: "第一章・黑箱",
			summary: "10/21 中午沒有人歡呼。原本以為 10/22 才要談判，密約卻已經簽好，條文看不到。",
			steps: [{
				id: "B02-1",
				zone: "plaza",
				target: "plazaBoard",
				objective: "第一章：10/22 說明會後，去廣場公告欄找協議條文",
				title: "10/21 中午，沒人歡呼",
				body: ["大家原本以為 10/22 才要與資方談判，不料 9 名理監事已私下與公司、政府簽好密約（依公開報導與會員說法）。", "台中上萬員工與桃園廠都不知道。隔天說明會講了數字，卻與大家期望不同：罷工權沒了，條文看不到。", "公告欄換了新紙，就是沒有協議條文。角落小紙寫著：近日說明。"],
				choices: [{ label: "把公告欄從頭到尾再看一次", response: "你看了三遍。沒有，就是沒有。黑箱協議鐘還在跳。", timeMin: 20 }]
			}, {
				id: "B02-2",
				zone: "plaza",
				target: "npc-chair",
				objective: "在群組 tag 台中理事長（虛構）：完整條文什麼時候公開？",
				title: "當面問",
				body: ["理事長只在 10/22 說明會出場，說法與新聞一致，沒有驚喜。之後，只說保密條款無法公開。", "群組 tag 他，不回；偶爾回的，是無關緊要的。他說他很努力了，真的談得很大包。"],
				choices: [
					{ label: "「近日，是哪一日？可以給個日期嗎？」", response: "對方笑著點頭，腳步沒有停。日期，還是沒有。", effects: { unionAutonomy: 2 }, timeMin: 20 },
					{ label: "先道謝，回去等消息", response: "你等了一天、兩天、一週。手機很安靜，鐘還在跳。", timeMin: 20 }
				]
			}, {
				id: "B02-3",
				zone: "cafeteria",
				target: "phoneTable",
				objective: "回餐廳，看看群組裡有沒有條文消息",
				title: "近日說明・保密",
				body: ["群組裡每天都有人問，答案每天都一樣：近日說明、保密。", "有人傳了新聞稿，有人口頭說明，就是沒有完整條文。同時間，桃園廠罷工的消息傳來。"],
				choices: [{ label: "把群組往上滑，找最早的那則", response: "滑到 10/21 中午那則新聞。問題還停在同一句：到底簽了什麼？", effects: { laborRights: 2 }, timeMin: 20 }]
			}]
		},
		{
			id: "B03",
			title: "第二章・集結",
			summary: "8,817 人跨廠連署籌組關係企業工會，10/27 成立大會；你把那句話問出口，然後字被黑條蓋住了。",
			steps: [{
				id: "B03-1",
				zone: "cafeteria",
				target: "phoneTable",
				objective: "第二章：在餐桌旁用手機，把那句話問出口",
				title: "集結，然後刪文",
				body: ["8,817 人跨廠連署，10/27 成立大會，送件後主管機關已讀不回，破千小時（依公開報導）。", "你打下：請問 10/21 協議的完整條文在哪裡？按下送出。", "關鍵字被黑條蓋住，貼文顯示已移除。同事私訊：你先刪掉啦，剛剛有人截圖了。"],
				choices: [
					{ label: "刪文，先不要惹事", response: "你刪了。手指停在螢幕上很久。原來不用誰下令，人會自己先把話吞回去。", effects: { wellbeing: -2 }, timeMin: 20 },
					{ label: "改用諧音，再問一次", response: "「請問那個協ㄧ的條ㄨㄣ在哪？」連問問題都要先想好怎麼躲。", effects: { unionAutonomy: 2, wellbeing: -1 }, timeMin: 20 },
					{ label: "不公開問了，私下問同事", response: "私訊一個一個問。大家都說不知道，也都說：你不要用本名問啦，會被記住。", effects: { solidarity: 2 }, timeMin: 25 }
				]
			}]
		},
		{
			id: "B04",
			title: "第二章・打壓，你不是一個人",
			summary: "11/6 洩密報警、幹部約談、秘書長 10 萬交保；厚信封、家人擔心——然後私訊一則一則亮起來。",
			steps: [{
				id: "B04-1",
				zone: "home",
				target: "deskHome",
				objective: "回家，到書桌前看門口那個厚信封",
				title: "厚厚的信封",
				body: ["11/6 洩密報警、幹部約談、秘書長 10 萬交保的消息傳來（依公開報導）。發聲的人，開始害怕。", "回家，門口放著一個厚信封，裡面是法律文件。行事曆多了「請假去說明」，家人傳訊問你是不是惹到什麼了。", "夜班下班，躺著睡不著。你可以沉默，也可以留下來——沒有失敗，只有選擇。"],
				choices: [
					{ label: "把文件收好，明天找信任的人商量", response: "你把信封放進抽屜，傳訊給最信任的同事：明天午餐，我有事想跟你說。", effects: { solidarity: 3, wellbeing: -2 }, energy: -10, timeMin: 60 },
					{ label: "先沉默一晚，把自己顧好", response: "那一晚很長。沉默不是投降，是先把自己顧好，明天再決定。怕的不是文件，是只剩自己一個人。", effects: { wellbeing: -2 }, energy: -8, timeMin: 60 }
				]
			}, {
				id: "B04-2",
				zone: "cafeteria",
				target: "npc-an",
				objective: "隔天午餐，回員工餐廳找小安",
				title: "你不是一個人",
				body: ["私訊一則一則進來：我也收到一樣的信。你不是一個人。", "被刪掉的那句話，在不同人的手機裡重新出現。同事把委託書一張一張放到桌上。", "他們可以刪掉一則貼文，但刪不掉會員的決定。"],
				unlockLaw: ["L02", "L04", "L06"],
				choices: [{ label: "把自己的委託書，也放上桌", response: "餐廳的燈一盞一盞亮著。黑箱協議鐘還在跳——但這一次，桌上多了很多張紙，和很多雙手。", effects: { solidarity: 5, unionAutonomy: 4 }, timeMin: 30 }]
			}]
		}
	];
	QUESTS.A.unshift(...BLACKBOX_QUESTS);
	QUESTS.C.unshift(...BLACKBOX_QUESTS);

	applyStoryRewrite();
	const T = (zone, x, z, label) => ({
		zone,
		pos: new three.Vector3(x, 1.2, z),
		label
	});
	const TARGETS = {
		alarm: T("home", -35.6, -6.2, "鬧鐘"),
		homeDoor: T("home", -28.2, 6.4, "玄關大門"),
		deskHome: T("home", -29.4, -5.2, "書桌與手機"),
		bed: T("home", -38.5, -4.6, "床邊"),
		clockIn: T("office", -23.2, 5.6, "打卡機"),
		desk: T("office", -17, -2.6, "你的座位"),
		"npc-an": T("cafeteria", -2.2, 0.55, "林小安"),
		"npc-hao": T("cafeteria", 2.2, 0.55, "陳志豪"),
		phoneTable: T("cafeteria", 0, .4, "餐桌上的手機"),
		plazaBoard: T("plaza", 34, -3.9, "公告欄"),
		studioPc: T("studio", 13.8, -4.2, "工作室電腦"),
		studioPc2: T("studio", 20.8, -4.2, "工作室電腦"),
		"npc-zhe": T("studio", 13.6, -2.55, "阿哲"),
		"npc-yun": T("studio", 20.8, -2.55, "小芸"),
		whiteboard: T("studio", 17, -6.2, "白板"),
		"npc-chair": T("plaza", 39.6, 0.15, "工會幹部（虛構）")
	};
	const marker = new three.Group();
	const markerGem = new three.Mesh(new three.OctahedronGeometry(.3), new three.MeshStandardMaterial({
		color: 0xe8b64c,
		emissive: 0xb9822e,
		emissiveIntensity: 1.4
	}));
	markerGem.position.y = 2.35;
	marker.add(markerGem);
	const markerRing = new three.Mesh(new three.RingGeometry(.75, .95, 40), new three.MeshBasicMaterial({
		color: 0xe8b64c,
		transparent: true,
		opacity: .8,
		side: three.DoubleSide
	}));
	markerRing.rotation.x = -Math.PI / 2;
	markerRing.position.y = .09;
	marker.add(markerRing);
	const markerBeam = new three.Mesh(new three.CylinderGeometry(.07, .07, 7, 10), new three.MeshBasicMaterial({
		color: 0xf5d78a,
		transparent: true,
		opacity: .4
	}));
	markerBeam.position.y = 3.5;
	marker.add(markerBeam);
	scene.add(marker);
	// glowing green guide path from the hero's feet to the current objective
	const guideDots = [];
	{
		const dotGeo = new three.CircleGeometry(.17, 20);
		for (let i = 0; i < 60; i++) {
			const dot = new three.Mesh(dotGeo, new three.MeshBasicMaterial({
				color: 0xf0c75e, transparent: true, opacity: .85, depthWrite: false
			}));
			dot.rotation.x = -Math.PI / 2;
			dot.position.y = .12;
			dot.visible = false;
			dot.renderOrder = 3;
			scene.add(dot);
			guideDots.push(dot);
		}
	}
	let guidePts = [];
	let guideLens = [];
	let guideTotal = 0;
	let guideTimer = 0;
	let guideStepId = "";
	function refreshGuidePath() {
		const step = currentStep();
		// while 自動任務 is walking to the main objective, dots follow main
		const relayId = pendingInteract === "step" ? null
			: typeof relayNext === "function" ? relayNext() : null;
		if (!playing || (!step && !relayId)) {
			guidePts = [];
			guideTotal = 0;
			return;
		}
		const t = relayId
			? { pos: relayId === "desk" ? { x: RELAY_DESK[0], z: RELAY_DESK[1] } : { x: NPC_POS[relayId][0], z: NPC_POS[relayId][1] } }
			: TARGETS[step.target];
		const pts = findPath(player.pos.x, player.pos.z, t.pos.x, t.pos.z);
		guidePts = [{ x: player.pos.x, z: player.pos.z }, ...pts];
		guideLens = [0];
		guideTotal = 0;
		for (let i = 1; i < guidePts.length; i++) {
			guideTotal += Math.hypot(guidePts[i].x - guidePts[i - 1].x, guidePts[i].z - guidePts[i - 1].z);
			guideLens.push(guideTotal);
		}
		guideStepId = relayId ? "relay-" + relayId : step.id;
	}
	function guidePointAt(dist) {
		if (!guidePts.length) return null;
		const d = three.MathUtils.clamp(dist, 0, guideTotal);
		let i = 1;
		while (i < guideLens.length - 1 && guideLens[i] < d) i++;
		const segLen = guideLens[i] - guideLens[i - 1] || 1;
		const f = (d - guideLens[i - 1]) / segLen;
		return {
			x: guidePts[i - 1].x + (guidePts[i].x - guidePts[i - 1].x) * f,
			z: guidePts[i - 1].z + (guidePts[i].z - guidePts[i - 1].z) * f
		};
	}
	function updateGuide(dt, t) {
		const step = playing && !modalOpen ? currentStep() : null;
		const relayId = playing && !modalOpen && pendingInteract !== "step" && typeof relayNext === "function" ? relayNext() : null;
		if (!step && !relayId) {
			guideDots.forEach((d) => d.visible = false);
			return;
		}
		guideTimer -= dt;
		if (guideTimer <= 0 || guideStepId !== (relayId ? "relay-" + relayId : step.id)) {
			refreshGuidePath();
			guideTimer = .7;
		}
		const target = relayId
			? { pos: relayId === "desk" ? { x: RELAY_DESK[0], z: RELAY_DESK[1] } : { x: NPC_POS[relayId][0], z: NPC_POS[relayId][1] } }
			: TARGETS[step.target];
		const distToTarget = Math.hypot(target.pos.x - player.pos.x, target.pos.z - player.pos.z);
		if (distToTarget < 2.3 || guideTotal < .8) {
			guideDots.forEach((d) => d.visible = false);
			return;
		}
		const spacing = .62;
		const flow = (t * 1.5) % spacing;
		guideDots.forEach((dot, i) => {
			const d = i * spacing + flow;
			if (d > guideTotal - .3) {
				dot.visible = false;
				return;
			}
			const p = guidePointAt(d);
			if (!p) {
				dot.visible = false;
				return;
			}
			dot.visible = true;
			dot.position.x = p.x;
			dot.position.z = p.z;
			const pulse = .8 + Math.sin(t * 4 - d * 1.4) * .3;
			dot.scale.setScalar(pulse);
			dot.material.opacity = .55 + .35 * Math.sin(t * 4 - d * 1.4);
		});
	}
	// Third-person: camera floats behind/above the hero and recenters slowly.
	// The player only steers walking (joystick / WASD / tap ground); no look-drag.
	const player = {
		pos: new three.Vector3(0, 0, 5.9),
		heading: Math.PI,
		bob: 0,
		moving: false,
		speedNow: 0
	};

	// ===== NPC inner voices: thought bubbles + auto-played voice =====
	// file = existing recorded line with matching meaning (plays now);
	// planned = short line queued for the next voice-recording pass.
	// Lines without a file yet get a soft murmur pad, never a robot voice.
	const INNER_VOICES = {
		an: [
			{ text: "條文到底什麼時候公布……", file: "inner-an-0.mp3", planned: window.__WG_ASSET_039, stage: 1 },
			{ text: "那篇留言，我不敢按讚。", file: "inner-an-1.mp3", planned: window.__WG_ASSET_040, stage: 1 },
			{ text: "這樣我比較安心一點。", file: "a03-1-r0-0.mp3", stage: 2 },
			{ text: "先弄清楚，再決定。", file: "inner-an-2.mp3", planned: window.__WG_ASSET_041, stage: -1 },
			{ text: "被自己人先簽掉，真的很難吞。", file: "inner-an-3.mp3", planned: window.__WG_ASSET_042, stage: 1 },
			{ text: "近日到底是哪一日……", file: null, stage: 1 }
		],
		hao: [
			{ text: "我那天夜班，去了也來不及。", file: "a03-2-00.mp3", stage: -1 },
			{ text: "委託書要找誰簽比較安心……", file: "inner-hao-0.mp3", planned: window.__WG_ASSET_043, stage: 1 },
			{ text: "夜班下班還要回群組。", file: "inner-hao-1.mp3", planned: window.__WG_ASSET_044, stage: -1 },
			{ text: "桃園可以，我們為什麼不行？", file: "inner-hao-2.mp3", planned: window.__WG_ASSET_045, stage: 1 },
			{ text: "我只是想看一眼簽了什麼。", file: null, stage: 1 }
		],
		zhe: [
			{ text: "來源有標好，我才敢放上去。", file: "inner-zhe-0.mp3", planned: window.__WG_ASSET_046, stage: -1 },
			{ text: "好累……但還不能放著不管。", file: "inner-zhe-1.mp3", planned: window.__WG_ASSET_047, stage: 1 },
			{ text: "今晚換我先睡一下。", file: "inner-zhe-2.mp3", planned: window.__WG_ASSET_048, stage: 2 }
		],
		yun: [
			{ text: "先聽完，再回應。", file: "amb-yun-0.mp3", stage: -1 },
			{ text: "解任可以討論，不是禁忌。", file: "amb-yun-1.mp3", stage: -1 },
			{ text: "他只是怕被丟下而已。", file: "inner-yun-0.mp3", planned: window.__WG_ASSET_049, stage: 1 }
		],
		lin: [
			{ text: "關係企業工會申請填了，錢也繳了欸。", file: null, stage: 1 },
			{ text: "證書還沒下來，這樣我算那邊的會員嗎？", file: null, stage: 1 },
			{ text: "新聞又在亂寫了。", file: "inner-lin-0.mp3", planned: window.__WG_ASSET_050, stage: 1 }
		],
		mei: [
			{ text: "先吃飽，腦袋才轉得動。", file: "amb-mei-0.mp3", stage: -1 },
			{ text: "今天的湯不錯，多喝一碗。", file: "amb-mei-1.mp3", stage: -1 },
			{ text: "大家最近都吃得好快。", file: "inner-mei-0.mp3", planned: window.__WG_ASSET_051, stage: 1 }
		],
		cf: [
			{ text: "秘密投票，真的不會被知道嗎？", file: "a05-1-00.mp3", stage: 1 },
			{ text: "你有看到那篇嗎？留言超誇張。", file: "inner-cf-0.mp3", planned: window.__WG_ASSET_052, stage: 1 }
		],
		clerk: [
			{ text: "夜班的人都這時間來買咖啡。", file: "inner-clerk-0.mp3", planned: window.__WG_ASSET_053, stage: -1 },
			{ text: "那張海報，貼歪了啦。", file: "inner-clerk-1.mp3", planned: window.__WG_ASSET_054, stage: -1 }
		],
		auntie: [
			{ text: "先吃飽，才有力氣講話。", file: "inner-auntie-0.mp3", planned: window.__WG_ASSET_055, stage: -1 },
			{ text: "豆漿要不要加蛋？", file: "inner-auntie-1.mp3", planned: window.__WG_ASSET_056, stage: -1 }
		],
		wu: [
			{ text: "天氣變了，記得加外套。", file: "inner-wu-0.mp3", planned: window.__WG_ASSET_057, stage: -1 },
			{ text: "慢慢走，安全第一。", file: "inner-wu-1.mp3", planned: window.__WG_ASSET_058, stage: -1 }
		],
		chair: [
			{ text: "近日會說明，先不要急。", file: "inner-chair-0.mp3", planned: window.__WG_ASSET_059, stage: 1 }
		],
		tychair: [
			{ text: "程序先查清楚，話才說得穩。", file: "inner-tychair-0.mp3", planned: window.__WG_ASSET_060, stage: -1 },
			{ text: "一題一題回答，不要躲。", file: "inner-tychair-1.mp3", planned: window.__WG_ASSET_061, stage: 1 }
		],
		zhou: [
			{ text: "專案節點還是要顧。", file: null, planned: "assets/voice/inner-zhou-0.mp3", stage: -1 }
		],
		cm: [
			{ text: "公式攤開來講，才有辦法判斷。", file: null, planned: "assets/voice/inner-cm-0.mp3", stage: -1 },
			{ text: "發文前，先想三遍。", file: null, planned: "assets/voice/inner-cm-1.mp3", stage: 1 },
			{ text: "不要一次性，要公式透明。", file: null, planned: "assets/voice/inner-cm-2.mp3", stage: 1 }
		],
		reporter: [
			{ text: "等一下先問條文公開時間。", file: null, planned: "assets/voice/inner-reporter-0.mp3", stage: 1 }
		],
		crossing: [
			{ text: "交通車快到了，用跑的。", file: null, planned: "assets/voice/inner-crossing-0.mp3", stage: -1 },
			{ text: "我也想去，可是排班……", file: null, planned: "assets/voice/inner-crossing-1.mp3", stage: 1 }
		]
	};
	const OVERHEARD = [
		["an", "你有看到那篇嗎？", "hao", "留言超誇張，我不敢回。"],
		["zhe", "來源都標好了嗎？", "yun", "標好了，未知就寫未知。"],
		["clerk", "阿姨，豆漿還有嗎？", "auntie", "有啦，熱的，來拿。"]
	];
	const innerAudio = new Audio();
	innerAudio.preload = "auto";
	try { innerAudio.playsInline = true; innerAudio.setAttribute("playsinline", ""); } catch {}
	const innerState = { bubbles: [], cooldown: {}, lastAt: 0, scanAt: 0, idx: {}, overheardAt: 0, playingId: null };
	const innerLog = [];
	function innerStage() { return state.completed ? 2 : state.questIdx >= 6 ? 2 : state.questIdx >= 1 ? 1 : 0; } // by beat: no 條文 talk before 10/21
	function stopInnerVoice() {
		try { innerAudio.pause(); } catch {}
		innerState.playingId = null;
		for (const b of innerState.bubbles) b.el.remove();
		innerState.bubbles = [];
	}
	function showInnerBubble(fig, text) {
		const layer = $("#inner-layer");
		if (!layer || innerState.bubbles.length >= 3) return null;
		const el = document.createElement("div");
		el.className = "inner-bubble";
		el.textContent = text;
		layer.appendChild(el);
		const bubble = { el, fig, until: performance.now() + 4200 };
		innerState.bubbles.push(bubble);
		return bubble;
	}
	function playInnerVoice(fig, entry, dist) {
		if (!settings.sound || settings.innerVoice === false) return;
		if (entry.file) {
			innerAudio.src = "assets/voice/" + entry.file;
			innerAudio.volume = Math.max(.05, Math.min(.85, (.85 - dist * .11) * (settings.volume ?? .9) * volOf("voiceVolume", .95)));
			innerState.playingId = fig.id;
			const pr = innerAudio.play();
			logAudio("inner-voice:" + fig.id + ":" + entry.file);
			if (pr && pr.catch) pr.catch(() => { innerState.playingId = null; });
			innerAudio.onended = () => { innerState.playingId = null; };
		} else {
			// soft murmur pad until the recorded line exists
			playSfxFile("cloth", { vol: .05, rate: .68 + Math.random() * .12 });
			logAudio("inner-murmur:" + fig.id + ":" + (entry.planned || ""));
		}
	}
	function triggerInner(fig, dist) {
		const list = (INNER_VOICES[fig.id] || []).filter((e) => e.stage === -1 || e.stage === innerStage());
		if (!list.length) return;
		const i = (innerState.idx[fig.id] || 0) % list.length;
		innerState.idx[fig.id] = i + 1;
		const entry = list[i];
		innerState.cooldown[fig.id] = performance.now() + 16000;
		innerState.lastAt = performance.now();
		showInnerBubble(fig, entry.text);
		playInnerVoice(fig, entry, dist);
		if (typeof noteHeartHeard === "function") noteHeartHeard(fig.id);
		innerLog.push({ id: fig.id, text: entry.text, file: entry.file, at: Date.now() });
		if (innerLog.length > 40) innerLog.shift();
		// occasionally the person beside them answers (overheard, text only)
		const pair = OVERHEARD.find(([a, , b]) => a === fig.id || b === fig.id);
		if (pair && performance.now() - innerState.overheardAt > 45000 && Math.random() < .55) {
			innerState.overheardAt = performance.now();
			const otherId = pair[0] === fig.id ? pair[2] : pair[0];
			const otherText = pair[0] === fig.id ? pair[3] : pair[1];
			const other = allFigures.get(otherId);
			if (other && Math.hypot(other.group.position.x - player.pos.x, other.group.position.z - player.pos.z) < 6.5) {
				setTimeout(() => { if (playing && !modalOpen) showInnerBubble(other, otherText); }, 1700);
			}
		}
	}
	const innerProj = new three.Vector3();
	function updateInnerVoices(dt, t) {
		const now = performance.now();
		// position / expire bubbles
		for (let i = innerState.bubbles.length - 1; i >= 0; i--) {
			const b = innerState.bubbles[i];
			const gp = b.fig.group.position;
			const dist = Math.hypot(gp.x - player.pos.x, gp.z - player.pos.z);
			if (now > b.until || dist > 6.5 || modalOpen || !playing) {
				b.el.classList.add("out");
				const el = b.el;
				setTimeout(() => el.remove(), 460);
				innerState.bubbles.splice(i, 1);
				if (dist > 6.5 && innerState.playingId === b.fig.id) stopInnerVoice();
				continue;
			}
			innerProj.set(gp.x, gp.y + 3.18, gp.z).project(camera);
			if (innerProj.z > 1) { b.el.style.opacity = "0"; continue; }
			b.el.style.opacity = "";
			b.el.style.left = Math.max(92, Math.min(innerWidth - 92, (innerProj.x * .5 + .5) * innerWidth)) + "px";
			b.el.style.top = ((-innerProj.y * .5 + .5) * innerHeight) + "px";
		}
		if (!playing || modalOpen || settings.innerVoice === false) return;
		if (now - innerState.scanAt < 420) return;
		innerState.scanAt = now;
		if (now - innerState.lastAt < 4300) return; // one at a time, no bombardment
		let best = null, bestDist = 4.7;
		for (const fig of allFigures.values()) {
			if (fig.id === "hero" || !INNER_VOICES[fig.id]) continue;
			if ((innerState.cooldown[fig.id] || 0) > now) continue;
			const d = Math.hypot(fig.group.position.x - player.pos.x, fig.group.position.z - player.pos.z);
			if (d < bestDist) { best = fig; bestDist = d; }
		}
		if (best) triggerInner(best, bestDist);
	}
	let camYaw = Math.PI;
	let camHeight = 3.85;
	let pendingInteract = null;
	const camPosSmooth = new three.Vector3(-34, 3.6, 11.8);
	const camLookSmooth = new three.Vector3(-34, 1.4, 4);
	const dialogueCam = { active: false, pos: new three.Vector3(), look: new three.Vector3() };
	let lineSpeakingId = null;
	let tapTarget = null;
	let tapPath = [];
	let stuckTimer = 0;
	let lastProgressPos = { x: 0, z: 0 };
	const GRID = { minX: -42.5, maxX: 42.5, minZ: -7.4, maxZ: 18.6, cell: .5 };
	function cellBlocked(cx, cz) {
		const x = GRID.minX + (cx + .5) * GRID.cell;
		const z = GRID.minZ + (cz + .5) * GRID.cell;
		const r = .32;
		for (const c of colliders) {
			if (c === envBusCollider || c === envScooterCollider) continue; // moving traffic yields; never let it break pathfinding
			if (x > c.minX - r && x < c.maxX + r && z > c.minZ - r && z < c.maxZ + r) return true;
		}
		return false;
	}
	function findPath(sx, sz, gx, gz) {
		const W = Math.ceil((GRID.maxX - GRID.minX) / GRID.cell);
		const H = Math.ceil((GRID.maxZ - GRID.minZ) / GRID.cell);
		const toCell = (x, z) => [
			three.MathUtils.clamp(Math.floor((x - GRID.minX) / GRID.cell), 0, W - 1),
			three.MathUtils.clamp(Math.floor((z - GRID.minZ) / GRID.cell), 0, H - 1)
		];
		const center = (cx, cz) => ({
			x: GRID.minX + (cx + .5) * GRID.cell,
			z: GRID.minZ + (cz + .5) * GRID.cell
		});
		let [scx, scz] = toCell(sx, sz);
		let [gcx, gcz] = toCell(gx, gz);
		// nearest free cell for start/goal (tap inside furniture or behind a wall)
		const nearestFree = (cx, cz) => {
			if (!cellBlocked(cx, cz)) return [cx, cz];
			for (let ring = 1; ring < 24; ring++) {
				let best = null;
				let bd = 1e9;
				for (let dx = -ring; dx <= ring; dx++) for (let dz = -ring; dz <= ring; dz++) {
					if (Math.max(Math.abs(dx), Math.abs(dz)) !== ring) continue;
					const nx = cx + dx;
					const nz = cz + dz;
					if (nx < 0 || nz < 0 || nx >= W || nz >= H || cellBlocked(nx, nz)) continue;
					const d = dx * dx + dz * dz;
					if (d < bd) {
						bd = d;
						best = [nx, nz];
					}
				}
				if (best) return best;
			}
			return [cx, cz];
		};
		[scx, scz] = nearestFree(scx, scz);
		[gcx, gcz] = nearestFree(gcx, gcz);
		const key = (cx, cz) => cz * W + cx;
		const open = [{ cx: scx, cz: scz, g: 0, f: 0, parent: null }];
		const seen = new Map([[key(scx, scz), open[0]]]);
		const closed = new Set();
		let bestNode = open[0];
		let bestDist = Math.hypot(gcx - scx, gcz - scz);
		let goalNode = null;
		let guard = 0;
		while (open.length && guard++ < 9000) {
			let bi = 0;
			for (let i = 1; i < open.length; i++) if (open[i].f < open[bi].f) bi = i;
			const node = open.splice(bi, 1)[0];
			const k = key(node.cx, node.cz);
			if (closed.has(k)) continue;
			closed.add(k);
			const dGoal = Math.hypot(gcx - node.cx, gcz - node.cz);
			if (dGoal < bestDist) {
				bestDist = dGoal;
				bestNode = node;
			}
			if (node.cx === gcx && node.cz === gcz) {
				goalNode = node;
				break;
			}
			for (const [dx, dz, cost] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.42], [1, -1, 1.42], [-1, 1, 1.42], [-1, -1, 1.42]]) {
				const nx = node.cx + dx;
				const nz = node.cz + dz;
				if (nx < 0 || nz < 0 || nx >= W || nz >= H) continue;
				if (cellBlocked(nx, nz)) continue;
				if (dx && dz && (cellBlocked(node.cx + dx, node.cz) || cellBlocked(node.cx, node.cz + dz))) continue;
				const g = node.g + cost;
				const nk = key(nx, nz);
				const prev = seen.get(nk);
				if (prev && prev.g <= g) continue;
				const child = { cx: nx, cz: nz, g, f: g + Math.hypot(gcx - nx, gcz - nz), parent: node };
				seen.set(nk, child);
				open.push(child);
			}
		}
		// unreachable goal: stop at the closest reachable cell instead of getting stuck
		const end = goalNode || bestNode;
		const cells = [];
		for (let n = end; n; n = n.parent) cells.push(n);
		cells.reverse();
		const pts = cells.map((n) => center(n.cx, n.cz));
		if (goalNode) pts.push({ x: gx, z: gz });
		// simplify collinear runs
		const simple = [];
		for (let i = 0; i < pts.length; i++) {
			if (i === 0 || i === pts.length - 1) {
				simple.push(pts[i]);
				continue;
			}
			const a = simple[simple.length - 1];
			const b = pts[i];
			const c = pts[i + 1];
			const cross = (b.x - a.x) * (c.z - b.z) - (b.z - a.z) * (c.x - b.x);
			if (Math.abs(cross) > .01) simple.push(b);
		}
		return simple;
	}
	const tapRing = new three.Mesh(new three.RingGeometry(.32, .44, 32), new three.MeshBasicMaterial({
		color: 0xf5d78a, transparent: true, opacity: .9, side: three.DoubleSide, depthWrite: false
	}));
	tapRing.rotation.x = -Math.PI / 2;
	tapRing.position.y = .1;
	tapRing.visible = false;
	scene.add(tapRing);
	const keys = /* @__PURE__ */ new Set();
	let joyVec = { x: 0, y: 0 };
	const isTouch = matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
	addEventListener("keydown", (e) => {
		if (e.repeat) return;
		keys.add(e.key.toLowerCase());
		if (!playing) return;
		if (e.key.toLowerCase() === "e" && !modalOpen) tryInteract();
		if (e.key.toLowerCase() === "p") togglePhone();
if (e.key.toLowerCase() === "q") { const ph = $("#phone"); if (!ph.classList.contains("hidden") &&!ph.classList.contains("lowered") && phoneApp === "quests") closePhone(); else openPhone("quests");}
		if (e.key === "Escape") {
			if (!$("#phone").classList.contains("hidden")) closePhone();
			else if (!$("#panel").classList.contains("hidden")) closePanel();
			else if (!modalOpen) openPause();
		}
	});
	addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
	// Gestures: drag = orbit camera only (hero stays put);
	// short tap on ground = walk there; short tap on a person/object = interact
	// (auto-walk into range first when needed); joystick = walk.
	const raycaster = new three.Raycaster();
	let gesture = null;
	function walkTo(gx, gz, interactId) {
		tapPath = findPath(player.pos.x, player.pos.z, gx, gz);
		const dest = tapPath.length ? tapPath[tapPath.length - 1] : { x: gx, z: gz };
		tapTarget = dest;
		pendingInteract = interactId || null;
		stuckTimer = 0;
		lastProgressPos = { x: player.pos.x, z: player.pos.z };
		tapRing.position.set(dest.x, .1, dest.z);
		tapRing.visible = true;
	}
	function handleTap(clientX, clientY) {
		const ndc = new three.Vector2((clientX / innerWidth) * 2 - 1, -(clientY / innerHeight) * 2 + 1);
		raycaster.setFromCamera(ndc, camera);
		// tapped a person?
		const figGroups = [...allFigures.values()].filter((f) => f.id !== "hero").map((f) => f.group);
		const figHits = raycaster.intersectObjects(figGroups, true);
		if (figHits.length) {
			let obj = figHits[0].object;
			while (obj && !figGroups.includes(obj)) obj = obj.parent;
			const fig = [...allFigures.values()].find((f) => f.group === obj);
			if (fig) {
				const p = fig.group.position;
				const dist = Math.hypot(p.x - player.pos.x, p.z - player.pos.z);
				const step = currentStep();
				const isStepNpc = step && step.target === `npc-${fig.id}`;
				if (dist < 2.9) {
					if (isStepNpc) runStep(step);
					else if (fig.id === "clerk") shopInteract("clerk");
					else if (fig.id === "auntie") shopInteract("auntie");
					else if (typeof relayNext === "function" && relayNext() === fig.id) relaySign(fig.id);
				else if (NPCS.some((n) => n.id === fig.id)) ambientTalk(fig.id);
					return;
				}
				// walk to a point beside them, then talk
				const dx = player.pos.x - p.x;
				const dz = player.pos.z - p.z;
				const dl = Math.hypot(dx, dz) || 1;
				walkTo(p.x + dx / dl * 1.7, p.z + dz / dl * 1.7, fig.id === "clerk" ? "spot:clerk" : fig.id === "auntie" ? "spot:auntie" : fig.id);
				toast(`走過去找${speakerName(fig.id) || "同事"}…`, 1800);
				return;
			}
		}
		// tapped the objective marker / target area?
		const step = currentStep();
		if (step) {
			const t = TARGETS[step.target];
			const o = raycaster.ray.origin;
			const d = raycaster.ray.direction;
			if (Math.abs(d.y) > .05) {
				const tt = -o.y / d.y;
				if (tt > 0) {
					const gx = o.x + d.x * tt;
					const gz = o.z + d.z * tt;
					if (Math.hypot(gx - t.pos.x, gz - t.pos.z) < 1.6) {
						const dist = Math.hypot(t.pos.x - player.pos.x, t.pos.z - player.pos.z);
						if (dist < 3.4) {
							runStep(step);
							return;
						}
						walkTo(t.pos.x, Math.min(t.pos.z + 1.6, 13), "step");
						toast(`走過去：${t.label}`, 1800);
						return;
					}
				}
			}
		}
		// tapped a shop spot (clerk / board / counter)?
		{
			const o2 = raycaster.ray.origin, d2 = raycaster.ray.direction;
			if (Math.abs(d2.y) > .05) {
				const tt2 = -o2.y / d2.y;
				if (tt2 > 0) {
					const tx = o2.x + d2.x * tt2, tz = o2.z + d2.z * tt2;
					const spot = SHOP_SPOTS.find((sp) => Math.hypot(tx - sp.x, tz - sp.z) < 1.5);
					if (spot) {
						if (Math.hypot(player.pos.x - spot.x, player.pos.z - spot.z) < spot.r) { shopInteract(spot.id); return; }
						walkTo(spot.x, spot.z, "spot:" + spot.id);
						toast(`走過去：${spot.label}`, 1800);
						return;
					}
				}
			}
		}
		// tapped the ground: walk there (pathfinding avoids obstacles)
		const o = raycaster.ray.origin;
		const d = raycaster.ray.direction;
		if (Math.abs(d.y) < .05) return;
		const tt = -o.y / d.y;
		if (tt <= 0) return;
		const gx = three.MathUtils.clamp(o.x + d.x * tt, -42.5, 42.5);
		const gz = three.MathUtils.clamp(o.z + d.z * tt, -7.4, 18.6);
		if (Math.hypot(gx - player.pos.x, gz - player.pos.z) < .5) return;
		walkTo(gx, gz, null);
	}
	renderer.domElement.addEventListener("pointerdown", (e) => {
		if (!playing || modalOpen) return;
		gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), dragging: false };
	});
	renderer.domElement.addEventListener("pointermove", (e) => {
		if (!gesture || e.pointerId !== gesture.id || !playing || modalOpen) return;
		const dx = e.clientX - gesture.x;
		const dy = e.clientY - gesture.y;
		if (!gesture.dragging && Math.hypot(dx, dy) > 12) gesture.dragging = true;
		if (gesture.dragging) {
			// orbit only: slow, clamped, hero does not move
			const stepX = e.clientX - (gesture.lastX ?? gesture.x);
			const stepY = e.clientY - (gesture.lastY ?? gesture.y);
			camYaw -= stepX * .0045;
			camHeight = three.MathUtils.clamp(camHeight + stepY * .012, 2.7, 5.4);
		}
		gesture.lastX = e.clientX;
		gesture.lastY = e.clientY;
	});
	const endGesture = (e) => {
		if (!gesture || e.pointerId !== gesture.id) return;
		const wasDrag = gesture.dragging;
		const quick = performance.now() - gesture.t < 450;
		gesture = null;
		if (!playing || modalOpen) return;
		if (!wasDrag && quick) handleTap(e.clientX, e.clientY);
	};
	renderer.domElement.addEventListener("pointerup", endGesture);
	renderer.domElement.addEventListener("pointercancel", () => {
		gesture = null;
	});
	{
		const joy = $("#joystick");
		const knob = $("#joystick-knob");
		let joyId = null;
		const setKnob = (dx, dy) => {
			knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
		};
		const updateJoy = (e) => {
			const r = joy.getBoundingClientRect();
			let dx = e.clientX - (r.left + r.width / 2);
			let dy = e.clientY - (r.top + r.height / 2);
			const len = Math.hypot(dx, dy);
			const max = r.width / 2 - 8;
			if (len > max) {
				dx = dx / len * max;
				dy = dy / len * max;
			}
			setKnob(dx, dy);
			const dead = .14;
			joyVec = {
				x: Math.abs(dx / max) < dead ? 0 : dx / max,
				y: Math.abs(dy / max) < dead ? 0 : dy / max
			};
			if (joyVec.x || joyVec.y) {
				tapTarget = null;
				tapPath = [];
				pendingInteract = null;
				tapRing.visible = false;
			}
		};
		joy.addEventListener("pointerdown", (e) => {
			joyId = e.pointerId;
			joy.setPointerCapture(e.pointerId);
			updateJoy(e);
		});
		joy.addEventListener("pointermove", (e) => {
			if (e.pointerId === joyId) updateJoy(e);
		});
		const end = (e) => {
			if (e.pointerId !== joyId) return;
			joyId = null;
			joyVec = { x: 0, y: 0 };
			setKnob(0, 0);
		};
		joy.addEventListener("pointerup", end);
		joy.addEventListener("pointercancel", end);
		$("#btn-interact-touch").addEventListener("click", () => {
			if (!modalOpen) tryInteract();
		});
	}
	function resolveSolid(p, r = .30, ignoreId = null) {
		p.x = three.MathUtils.clamp(p.x, -42.5, 42.5);
		p.z = three.MathUtils.clamp(p.z, -7.4, 18.6);
		for (const c of colliders) {
			if (ignoreId && c.owner === ignoreId) continue;
			if (p.x > c.minX - r && p.x < c.maxX + r && p.z > c.minZ - r && p.z < c.maxZ + r) {
				const pushL = p.x - (c.minX - r);
				const pushR = c.maxX + r - p.x;
				const pushB = p.z - (c.minZ - r);
				const pushF = c.maxZ + r - p.z;
				const m = Math.min(pushL, pushR, pushB, pushF);
				if (m === pushL) p.x = c.minX - r;
				else if (m === pushR) p.x = c.maxX + r;
				else if (m === pushB) p.z = c.minZ - r;
				else p.z = c.maxZ + r;
			}
		}
	}
	// a moving NPC resolves against the same colliders as the hero
	// (ignoring its own body/chair collider)
	function resolveFigure(fig) {
		const p = { x: fig.group.position.x, z: fig.group.position.z };
		resolveSolid(p, .30, fig.id);
		// never walk through a stationary hero either: step around
		if (playing) {
			const dx = p.x - player.pos.x, dz = p.z - player.pos.z;
			const d = Math.hypot(dx, dz);
			if (d > .001 && d < .66) { p.x = player.pos.x + dx / d * .66; p.z = player.pos.z + dz / d * .66; }
			resolveSolid(p, .30, fig.id);
		}
		fig.group.position.x = p.x;
		fig.group.position.z = p.z;
	}
	function collide(p) {
		resolveSolid(p);
		// people are solid too (patrolling / walking NPCs included)
		for (const fig of allFigures.values()) {
			if (fig.id === "hero") continue;
			const gx = fig.group.position.x, gz = fig.group.position.z;
			const dx = p.x - gx, dz = p.z - gz;
			const d = Math.hypot(dx, dz);
			if (d > .001 && d < .66) { p.x = gx + dx / d * .66; p.z = gz + dz / d * .66; }
		}
		// a person-push must never shove the hero into furniture
		resolveSolid(p);
	}
	function currentZone() {
		let best = "home";
		let bd = 1e9;
		Object.keys(ZONE_X).forEach((z) => {
			const d = Math.abs(player.pos.x - ZONE_X[z]);
			if (d < bd) {
				bd = d;
				best = z;
			}
		});
		return player.pos.z > 9.2 ? best : best;
	}
	const fmtClock = (min) => {
		const m = (Math.floor(min) % 1440 + 1440) % 1440;
		return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
	};
	function currentQuest() {
		return QUESTS[state.route][state.questIdx];
	}
	function currentStep() {
		if (state.completed) return null;
		return currentQuest()?.steps[state.stepIdx] ?? null;
	}

	// ===== Goal tracking: the player should always know how to clear =====
	function persuadeGoalText() {
		try { return `${persuadedCount()}／${Object.keys(PERSUADE).length}`; } catch { return "0／6"; }
	}
	function nextColleague() {
		try {
			const left = Object.keys(PERSUADE).filter((id) => !state.mobilize.persuaded[id]);
			if (!left.length) return null;
			// Guide to the nearest colleague, not an arbitrary list order.
			return left.sort((a, b) => {
				const pa = NPC_POS[a] || [0, 0], pb = NPC_POS[b] || [0, 0];
				return Math.hypot(pa[0] - player.pos.x, pa[1] - player.pos.z) -
					Math.hypot(pb[0] - player.pos.x, pb[1] - player.pos.z);
			})[0];
		} catch { return null; }
	}
	function nextObjectiveText() {
		const step = currentStep();
		let hearts = "";
		try { hearts = " " + persuadeHeartsHtml(); } catch {}
		const goal = `說服同事 ${persuadeGoalText()} 人${hearts}`;
		if (state.completed) {
			const nx = nextColleague();
			if (nx) {
				const npc = NPCS.find((n) => n.id === nx);
				return `🎯 <b>通關目標</b>：${goal}，迎接 1/10<br/>➡️ 下一步：自由探索，去找<b>${npc ? npc.name : nx}</b>，按 🎯 自動任務會走過去直接開聊`;
			}
			return `🎯 <b>通關目標達成</b>：${goal}，動員達標<br/>➡️ 下一步：開手機看結局條件，或自由探索后里、收集微光碎片（${state.fragments.length}／${FRAGMENTS.length}）`;
		}
		if (!step) return `🎯 <b>通關目標</b>：${goal}，迎接 1/10`;
		const t = TARGETS[step.target];
		const zone = t ? (ZONE_LABELS[t.zone] || "") : "";
		const dist = t ? Math.round(Math.hypot(t.pos.x - player.pos.x, t.pos.z - player.pos.z)) : 0;
		const inPrologue = currentQuest() && currentQuest().id.startsWith("B");
		const phase = state.questIdx === 0 ? "先想起我們忍過什麼" : inPrologue ? "經歷黑箱、集結與打壓，弄清楚為什麼要站出來" : "說服同事出席或委託，朝 5,576 前進";
		return `<span class="quest-tag main">主線</span><b>下一步（正事）</b>：${esc(step.objective)}${t ? `（${zone}・${esc(t.label)}・約 ${dist}m）` : ""}<br/><small>🎯 通關目標：說服 6 位同事出席或委託（${persuadeGoalText()}），迎接 1/10。${phase}；跟著金色路徑走，迷路按 🎯 自動任務，自動前往主線目標。灰色支線不做也能推主線。</small>`;
	}
	// 🎯 自動任務: one tap auto-walks to the CURRENT MAIN objective
	// (side quests never hijack it; the relay shows in the banner's
	// small line instead). Arrival auto-starts the step.
	function hintToObjective() {
		if (!playing) return;
		unlockAudio();
		sfx("click");
		if (state.completed) {
			const nx = nextColleague();
			if (!nx) { toast("🎯 6 位同事都點頭了！開手機「1/10 清單」看結局條件，或自由探索收集碎片。", 4600); return; }
			const npc = NPCS.find((n) => n.id === nx);
			const [x, z] = NPC_APPROACH[nx] || [NPC_POS[nx][0], NPC_POS[nx][1] + 1.7];
			walkTo(x, z, nx);
			toast(`🎯 自動任務：前往找${npc ? npc.name : nx}，到了直接開聊。\n他怕的是：${PERSUADE[nx].concern}。`, 5600);
			refreshGuidePath();
			return;
		}
		const step = currentStep();
		if (!step) return;
		const t = TARGETS[step.target];
		const far = Math.hypot(heroFigure.group.position.x - t.pos.x, heroFigure.group.position.z - t.pos.z) > 22;
		if (far) { heroFigure.group.position.set(t.pos.x, 0, t.pos.z + 2.2); heroFigure.heading = Math.PI; heroFigure.targetHeading = Math.PI; }
		walkTo(t.pos.x, t.pos.z, "step");
		toast(`🎯 自動任務：${step.objective}\n地點：${ZONE_LABELS[t.zone] || ""}・${t.label}。自動前往中，到了會自動開始。`, 5600);
		refreshGuidePath();
	}
	// Stuck detection: same objective, no real progress toward it for a
	// while -> one concrete hint (not a nag loop; resets per step).
	let stuckGuide = { stepId: "", since: 0, bestDist: 1e9, hinted: false };
	function checkStuckGuide(now) {
		if (!playing || modalOpen || state.completed) { stuckGuide.since = now; return; }
		const step = currentStep();
		if (!step) return;
		const t = TARGETS[step.target];
		const dist = Math.hypot(t.pos.x - player.pos.x, t.pos.z - player.pos.z);
		if (stuckGuide.stepId !== step.id) {
			stuckGuide = { stepId: step.id, since: now, bestDist: dist, hinted: false };
			return;
		}
		if (dist < stuckGuide.bestDist - 2.5) { stuckGuide.bestDist = dist; stuckGuide.since = now; return; }
		if (!stuckGuide.hinted && now - stuckGuide.since > 70000 && dist > 3.4) {
			stuckGuide.hinted = true;
			toast(`💡 好像迷路了？下一步：${step.objective}\n按右上「🎯 自動任務」，你會自己走過去。`, 6200);
			sfx("notify");
		}
	}
	// Big on-screen main-objective banner: what to do now, where to go /
	// who to find, how far. Updated from refreshHud (progress + distance).
	// v18: big centre banner removed — objective shows once, in the
	// slim top-left strip (with distance); direction/interact share
	// the single bottom capsule. Keep the element hidden.
	function refreshObjectiveBanner() {
		const el = $("#objective-banner");
		if (el) el.classList.add("hidden");
	}
	function refreshHud() {
		const q = currentQuest();
		const s = currentStep();
		const chapterName = state.completed ? "1/10 前夕・自由探索"
			: state.questIdx === 0 ? "序章・共體時艱"
			: state.questIdx === 1 ? "第一章・黑箱"
			: state.questIdx <= 3 ? "第二章・集結與打壓"
			: state.questIdx <= 6 ? "第三章・風向"
			: state.questIdx <= 8 ? "第四章・動員" : "結尾・1/10 前夕";
		$("#hud-chapter").textContent = chapterName;
		$("#hud-quest").textContent = state.completed ? "自由探索" : `${q.title}（${currentBeat().date}）`;
		$("#hud-objective").textContent = state.completed ? "和大家聊聊，逛逛后里街區，或開手機看工會資訊。" : s.objective;
		const compactGoal = $("#hud-compact-goal");
		const isClimaxStep = !state.completed && q && s && state.stepIdx >= q.steps.length - 1;
		if (compactGoal) {
			// compact bar always shows the MAIN objective (relay is a side
			// line in the big banner, never the headline)
			const goalText = state.completed ? "自由探索：和大家聊聊，逛逛后里街區" : s.objective;
			// distance lives only in the bottom direction capsule (no dup)
			compactGoal.innerHTML = state.completed
				? `<span class="quest-tag side">自由</span>${esc(goalText)}`
				: `<span class="quest-tag main">主線</span>${isClimaxStep ? "🔥 " : ""}${esc(goalText)}`;
			compactGoal.title = goalText;
		}
		refreshObjectiveBanner();
		const climaxEl = $("#hud-climax");
		if (climaxEl) {
			const beat = currentBeat();
			climaxEl.textContent = state.completed ? "" : `${beat.climax}｜累了可以：${beat.breath}`;
		}
		const sideEl = $("#hud-side");
		if (sideEl) {
			try {
				const f = funState();
				const sideBits = [
					`說服同事 ${persuadeGoalText()}（通關條件，隨時可做）`,
					`微光碎片 ${state.fragments.length}／${FRAGMENTS.length}`,
					`梗圖 ${f.memes.length} 張`,
					`后里彩蛋 ${f.eggs.length}／3`
				];
				sideBits.push(`🚩 新聞檢舉洗版 ${successfulReports()}／3`);
				if (beatUnlocked("relay")) sideBits.push("🌙 夜班委託書接龍");
				if (beatUnlocked("debate") && !state.debate.done) sideBits.push("⚔️ 辯論對峙");
				sideBits.push("☕ 便利商店／早餐店買飲料請同事");
				sideEl.innerHTML = `<span class="quest-tag side">支線・自由</span>不做也能推主線，想喘口氣再做：<br/>${sideBits.map(esc).join(" · ")}`;
			} catch { sideEl.textContent = ""; }
		}
		$("#hud-clock").textContent = fmtClock(state.clockMin);
		if (typeof mobilizeCount === "function") {
			const n = mobilizeCount();
			$("#mob-count").textContent = `${n.toLocaleString()} / ${MOBILIZE_GOAL.toLocaleString()}`;
			const compactMob = $("#hud-compact-mob");
			if (compactMob) compactMob.textContent = `✊ ${n.toLocaleString()}／${MOBILIZE_GOAL.toLocaleString()}`;
			$("#mob-fill").style.width = Math.min(100, n / MOBILIZE_GOAL * 100) + "%";
			const dl = deadlineInfo();
			const dlEl = $("#hud-deadline");
			if (dl) {
				dlEl.classList.toggle("late", dl.late);
				dlEl.textContent = dl.late
					? `⏳ 已過「${dl.label}」節點——沒關係，換一條路走（說服要先聽完顧慮）`
					: `⏳ ${dl.label} ${fmtClock(dl.at)} · 還剩 ${Math.floor(dl.remain / 60)}:${String(Math.floor(dl.remain % 60)).padStart(2, "0")}`;
			} else dlEl.textContent = "";
		}
		$("#phone-clock").textContent = fmtClock(state.clockMin);
		const walletText = `👛 NT$ ${state.money.toLocaleString()}`;
		const hudWallet = $("#hud-wallet"); if (hudWallet) hudWallet.textContent = walletText;
		const phoneWallet = $("#phone-wallet"); if (phoneWallet) phoneWallet.textContent = walletText;
		if (refreshHud._money !== undefined && refreshHud._money !== state.money) {
			for (const el of [hudWallet, phoneWallet]) if (el) { el.classList.remove("pulse"); void el.offsetWidth; el.classList.add("pulse"); }
		}
		refreshHud._money = state.money;
		$("#hud-zone").textContent = ZONE_LABELS[currentZone()] + " · " + houliWeather().ico + " " + houliWeather().temp + "°C";
		if (s) {
			const t = TARGETS[s.target];
			marker.visible = true;
			marker.position.set(t.pos.x, 0, t.pos.z);
		} else marker.visible = false;
		const nextEl = $("#hud-next");
		if (nextEl) nextEl.innerHTML = nextObjectiveText();
		const hintBtn = $("#btn-hint");
		if (hintBtn) {
			const t = s ? TARGETS[s.target] : null;
			const far = t ? Math.hypot(t.pos.x - player.pos.x, t.pos.z - player.pos.z) > 13 : false;
			hintBtn.classList.toggle("hint-pulse", far && !modalOpen);
			hintBtn.title = far ? "目標有點遠，按自動任務自動前往" : "自動任務：自動前往當前主線目標";
		}
		if (typeof syncPhoneDot === "function") syncPhoneDot();
		updateMobileHud();
	}


	// ===== Mobile-game layer: minimap, hero frame, icon column dots,
	// quest tracker, quick items, NPC head markers, loot cards,
	// chapter settlement, 1/10 countdown banner. =====
	let newAchCount = 0;
	const MAP_ZONES = [
		{ name: "宿舍", x: -34, z: 2, w: 13, d: 15, c: "#3a4666" },
		{ name: "辦公室", x: -19, z: 1, w: 15, d: 13, c: "#33415e" },
		{ name: "餐廳", x: 0, z: -1, w: 15, d: 12, c: "#5e4a24" },
		{ name: "工作室", x: 17, z: -2, w: 14, d: 11, c: "#3c5a4a" },
		{ name: "廣場", x: 35, z: 0, w: 16, d: 14, c: "#4a5a3a" },
		{ name: "商店街", x: 0, z: 16, w: 46, d: 7, c: "#54455e" }
	];

	const TELEPORT_ANCHORS = [
		{ id: "dorm", ico: "🏠", name: "員工宿舍", x: -34, z: 8.2, unlock: 0 },
		{ id: "cafeteria", ico: "🍽️", name: "員工餐廳", x: 0, z: 4.6, unlock: 0 },
		{ id: "store", ico: "🏪", name: "便利商店", x: .72, z: 14.6, unlock: 0 },
		{ id: "plaza", ico: "📋", name: "廣場公告欄", x: 34, z: -.6, unlock: 1 },
		{ id: "ferris", ico: "🎡", name: "摩天輪觀景點", x: 40.4, z: -2.4, unlock: 2, egg: "eggFerris" },
		{ id: "stable", ico: "🐴", name: "后里馬場紅磚牆", x: 29.2, z: -2.3, unlock: 3, egg: "eggStable" },
		{ id: "office", ico: "🏢", name: "沒光科技辦公室", x: -19, z: 6.2, unlock: 4 },
		{ id: "studio", ico: "🛠️", name: "行動工作室", x: 17, z: 2.2, unlock: 4 },
		{ id: "chimney", ico: "🏭", name: "糖廠煙囪觀景點", x: -40.1, z: 11.2, unlock: 6, egg: "eggChimney" },
		{ id: "station", ico: "🚉", name: "后里車站", x: 38, z: 12.2, unlock: 6 }
	];
	function anchorUnlocked(a) { return true; }
	function teleportTo(a) {
		const fade = document.getElementById("fade");
		const go = () => {
			player.pos.set(a.x, 0, a.z);
			tapTarget = null; tapPath = []; pendingInteract = null;
			if (tapRing) tapRing.visible = false;
			refreshHud(); refreshGuidePath();
			toast(`✦ 傳送到【${a.ico} ${a.name}】`, 2600);
			sfx("quest");
			try { navigator.vibrate?.([18, 40, 18]); } catch {}
		};
		if (fade && !settings.reduceMotion) {
			fade.style.opacity = "1";
			setTimeout(() => { go(); fade.style.opacity = "0"; }, 260);
		} else go();
	}
	const mapXY = (x, z, w, h) => [ (x + 46) / 96 * w, (z + 12) / 34 * h ];
	function drawMap(cv, big) {
		if (!cv) return;
		const g = cv.getContext("2d"), w = cv.width, h = cv.height;
		g.fillStyle = "#101623"; g.fillRect(0, 0, w, h);
		if (!big) {
			// Minimap, simplified: soft zone shapes, three landmark
			// icons, the gold main-objective dot and you. No NPC dots,
			// no teleport diamonds, no strokes -- those live on the
			// big map. The view follows the player east-west.
			const view = 44, cxv = Math.max(-24, Math.min(28, player.pos.x)), czv = 5;
			const xy = (x, z) => [ (x - cxv) / view * w + w / 2, (z - czv) / view * h + h / 2 ];
			MAP_ZONES.forEach((zn) => {
				const [x1, y1] = xy(zn.x - zn.w / 2, zn.z - zn.d / 2);
				const [x2, y2] = xy(zn.x + zn.w / 2, zn.z + zn.d / 2);
				g.fillStyle = zn.c;
				g.beginPath(); g.roundRect(x1, y1, x2 - x1, y2 - y1, 10); g.fill();
			});
			g.font = "30px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
			for (const [ico, x, z] of [["🍽️", 0, -1], ["🏪", 0, 16], ["📋", 34, 0], ["🏠", -34, 0]]) {
				const [x2, y2] = xy(x, z);
				if (x2 > 14 && x2 < w - 14 && y2 > 14 && y2 < h - 14) g.fillText(ico, x2, y2);
			}
			const st2 = currentStep();
			if (st2 && TARGETS[st2.target] && !state.completed) {
				const t = TARGETS[st2.target];
				let [x2, y2] = xy(t.pos.x, t.pos.z);
				x2 = Math.max(16, Math.min(w - 16, x2));
				y2 = Math.max(16, Math.min(h - 16, y2));
				const pulse = 1 + Math.sin(Date.now() / 260) * .35;
				g.fillStyle = "rgba(245,215,138,.4)"; g.beginPath(); g.arc(x2, y2, 15 * pulse, 0, 7); g.fill();
				g.fillStyle = "#f5d78a"; g.beginPath(); g.arc(x2, y2, 8, 0, 7); g.fill();
				g.strokeStyle = "#2a1d04"; g.lineWidth = 3; g.stroke();
			}
			const [px, py] = xy(player.pos.x, player.pos.z);
			g.save(); g.translate(px, py); g.rotate(Math.atan2(Math.sin(player.heading), -Math.cos(player.heading)) + Math.PI);
			g.fillStyle = "#fff"; g.strokeStyle = "#b9822e"; g.lineWidth = 2.5;
			g.beginPath(); g.moveTo(0, -13); g.lineTo(9.5, 13); g.lineTo(0, 6); g.lineTo(-9.5, 13); g.closePath();
			g.fill(); g.stroke(); g.restore();
			g.fillStyle = "rgba(255,233,168,.9)"; g.font = "900 17px sans-serif";
			g.fillText("N", w / 2, 15);
			return;
		}
		MAP_ZONES.forEach((zn) => {
			const [x1, y1] = mapXY(zn.x - zn.w / 2, zn.z - zn.d / 2, w, h);
			const [x2, y2] = mapXY(zn.x + zn.w / 2, zn.z + zn.d / 2, w, h);
			g.fillStyle = zn.c; g.beginPath(); g.roundRect(x1, y1, x2 - x1, y2 - y1, 14); g.fill();
			g.strokeStyle = "rgba(245,215,138,.4)"; g.lineWidth = 2.5; g.stroke();
			g.fillStyle = "#fff"; g.font = "900 30px sans-serif"; g.textAlign = "center";
			g.fillText(zn.name, (x1 + x2) / 2, (y1 + y2) / 2 + 10);
		});
		g.fillStyle = "#a8e8bc";
		(SHOP_SPOTS || []).forEach((sp) => { const [x, y] = mapXY(sp.x, sp.z, w, h);
			g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); });
		NPCS.forEach((n) => { const fig = allFigures.get(n.id); if (!fig) return;
			const [x, y] = mapXY(fig.group.position.x, fig.group.position.z, w, h);
			g.fillStyle = state.mobilize.persuaded[n.id] ? "#ffe9a8" : "#e8ecf4";
			g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill();
			g.fillStyle = "#fff"; g.font = "700 22px sans-serif"; g.textAlign = "center";
			g.fillText(n.name, x, y - 14); });
		const st = currentStep();
		if (st && TARGETS[st.target] && !state.completed) {
			const t = TARGETS[st.target], [x, y] = mapXY(t.pos.x, t.pos.z, w, h);
			const pulse = 1 + Math.sin(Date.now() / 260) * .35;
			g.fillStyle = "rgba(245,215,138,.35)"; g.beginPath(); g.arc(x, y, 24 * pulse, 0, 7); g.fill();
			g.fillStyle = "#f5d78a"; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill();
			g.strokeStyle = "#2a1d04"; g.lineWidth = 2.5; g.stroke();
		}
		TELEPORT_ANCHORS.forEach((a) => { const [x, y] = mapXY(a.x, a.z, w, h);
			const r = 11;
			g.fillStyle = anchorUnlocked(a) ? "#ffe9a8" : "rgba(160,168,188,.55)";
			g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r * .7, y); g.lineTo(x, y + r); g.lineTo(x - r * .7, y);
			g.closePath(); g.fill(); g.strokeStyle = "#2a1d04"; g.lineWidth = 1.6; g.stroke(); });
		const [px, py] = mapXY(player.pos.x, player.pos.z, w, h);
		g.save(); g.translate(px, py); g.rotate(Math.atan2(Math.sin(player.heading), -Math.cos(player.heading)) + Math.PI);
		g.fillStyle = "#fff"; g.strokeStyle = "#b9822e"; g.lineWidth = 2;
		const r = 17;
		g.beginPath(); g.moveTo(0, -r); g.lineTo(r * .72, r); g.lineTo(0, r * .45); g.lineTo(-r * .72, r); g.closePath();
		g.fill(); g.stroke(); g.restore();
	}
	function lootCard(icon, title, sub) {
		const stack = $("#loot-stack"); if (!stack) return;
		const el = document.createElement("div");
		el.className = "loot-card";
		el.innerHTML = `<span class="loot-ico">${icon}</span><span><b>${esc(title)}</b><small>${esc(sub || "")}</small></span>`;
		stack.appendChild(el);
		requestAnimationFrame(() => el.classList.add("in"));
		setTimeout(() => { el.classList.remove("in"); setTimeout(() => el.remove(), 420); }, 3400);
		while (stack.children.length > 4) stack.firstChild.remove();
	}
	const QUICK_ITEMS = [["coffee", "☕", "咖啡", 8], ["onigiri", "🍙", "御飯糰", 10], ["egg", "🥚", "茶葉蛋", 5], ["tea", "🧋", "奶茶", 7]];
	function updateMobileHud() {
		const av = $("#hero-avatar");
		if (av && !av.src) av.src = npcPhoto("hero");
		const route = $("#hero-route");
		if (route) route.textContent = state.route === "A" ? "普通工程師" : "匿名自救會成員";
		const ef = $("#hero-energy-fill"), en = $("#hero-energy-num");
		if (ef) ef.style.width = Math.max(0, Math.min(100, state.energy)) + "%";
		if (en) en.textContent = state.energy;
		const mf = $("#hero-mob-fill"), mn = $("#hero-mob-num");
		if (mf) mf.style.width = Math.min(100, mobilizeCount() / MOBILIZE_GOAL * 100) + "%";
		if (mn) mn.textContent = mobilizeCount().toLocaleString() + "/" + MOBILIZE_GOAL.toLocaleString();
		// quest tracker text
		const tt = $("#tracker-text"), st = currentStep();
		if (tt) {
			if (state.completed) tt.innerHTML = "自由探索<small>點我找下一位同事</small>";
			else if (st) {
				const t = TARGETS[st.target];
				const dist = t ? Math.round(Math.hypot(t.pos.x - player.pos.x, t.pos.z - player.pos.z)) : 0;
				tt.innerHTML = `${esc(st.objective)}<small>約 ${dist}m · 點我自動前往</small>`;
			}
		}
		// 1/10 countdown (2027-01-10 00:00 Asia/Taipei)
		const days = Math.ceil((Date.UTC(2027, 0, 9, 16) - Date.now()) / 864e5);
		const ed = $("#event-days");
		if (ed) ed.textContent = days > 0 ? days : "0";
		// red dots
		const sideOpen = [!state.debate.done && beatUnlocked("debate"),
			successfulReports() < 3 && beatUnlocked("report"),
			!funState().relay.rating && beatUnlocked("relay"),
			!(state.ledger && state.ledger.saved) && beatUnlocked("ledger")].filter(Boolean).length;
		const dq = $("#dot-quests");
		if (dq) { dq.textContent = sideOpen || ""; dq.classList.toggle("show", sideOpen > 0); }
		const bagCount = QUICK_ITEMS.reduce((a, [k]) => a + (state.items[k] || 0), 0);
		const db = $("#dot-bag");
		if (db) { db.textContent = bagCount || ""; db.classList.toggle("show", bagCount > 0); }
		const da = $("#dot-ach");
		if (da) { da.textContent = newAchCount || ""; da.classList.toggle("show", newAchCount > 0); }
		// quick item bar
		const qb = $("#quickbar");
		if (qb) {
			// only items you actually own; an empty bar stays hidden
			// instead of four greyed-out slots crowding the icon column
			const owned = QUICK_ITEMS.filter(([k]) => (state.items[k] || 0) > 0);
			qb.classList.toggle("hidden", !playing || !owned.length);
			const qKey = owned.map(([k]) => k + ":" + state.items[k]).join(",");
			if (qb.dataset.key !== qKey) {
				qb.dataset.key = qKey;
				qb.innerHTML = owned.map(([k, ico, name, en2]) =>
					`<button data-quick="${k}" aria-label="${name} ×${state.items[k]}，點了精力 +${en2}">${ico}<span class="q-count">${state.items[k]}</span></button>`).join("");
			}
		}
		updateNpcMarkers();
	}
	function updateNpcMarkers() {
		const st = currentStep();
		const mainNpc = st && st.target.startsWith("npc-") && !state.completed ? st.target.slice(4) : null;
		NPCS.forEach((n) => {
			const fig = allFigures.get(n.id); if (!fig) return;
			if (!fig.markMain) {
				fig.markMain = markSprite("!", true);
				fig.markMain.position.y = 2.86; fig.group.add(fig.markMain);
				fig.markSide = markSprite("?", false);
				fig.markSide.position.y = 2.8; fig.group.add(fig.markSide);
				fig.markHeart = markSprite("♥", false);
				fig.markHeart.position.y = 2.8; fig.group.add(fig.markHeart);
				fig.emoBubble = NPC_CONCERN_BUBBLE[n.id] ? concernSprite(NPC_CONCERN_BUBBLE[n.id]) : emotionSprite(NPC_EMOTION[n.id] || "💭");
				fig.emoBubble.position.set(NPC_CONCERN_BUBBLE[n.id] ? 0 : .46, 2.5, 0); fig.group.add(fig.emoBubble);
				fig.emoHappy = emotionSprite("😊");
				fig.emoHappy.position.set(.46, 2.42, 0); fig.group.add(fig.emoHappy);
			}
			const isMain = n.id === mainNpc;
			const isSide = !isMain && PERSUADE[n.id] && !state.mobilize.persuaded[n.id];
			fig.markMain.visible = isMain;
			fig.markSide.visible = !!isSide;
			if (fig.markHeart) fig.markHeart.visible = !isMain && !!state.mobilize.persuaded[n.id];
			// emotion bubble only when you are near enough to read it,
			// and not while a dialogue card covers the scene
			const emoDist = Math.hypot(fig.group.position.x - player.pos.x, fig.group.position.z - player.pos.z);
			const emoShow = playing && !modalOpen && emoDist > 1.6 && emoDist < 9;
			if (fig.emoBubble) fig.emoBubble.visible = emoShow && !state.mobilize.persuaded[n.id];
			if (fig.emoHappy) fig.emoHappy.visible = emoShow && !!state.mobilize.persuaded[n.id];
		});
	}
	const CHAPTER_GOLD = { prologue: "忍過的，不代表就該一直忍。", ch1: "條文呢？還沒追認，就是還沒定案。", ch2: "刪得掉貼文，刪不掉會員的決定。", ch3: "先聽他怕什麼，再談要不要站出來。", ch4: "能出席就出席，不能就書面委託。", ending: "微光不是一個人的光。" };
	const CHAPTER_PEAK = { prologue: [2, 3, 2, 4, 3], ch1: [3, 5, 5, 2, 4], ch2: [4, 3, 5, 4, 5], ch3: [3, 4, 3, 5, 4], ch4: [4, 5, 4, 5, 5], ending: [5, 5, 5, 5, 5] };
	function chapterKeyOf(quest) { const qi = QUESTS[state.route].indexOf(quest); const ch = QUEST_CHAPTERS.find((c) => c.idx.includes(qi)); return ch ? ch.key : "ch4"; }
	function emotionCurveHtml(key) {
		const pts = CHAPTER_PEAK[key] || [3, 4, 3, 4, 5];
		const xy = pts.map((v, i) => `${18 + i * 56},${58 - v * 10}`).join(" ");
		return `<div class="emotion-curve"><svg viewBox="0 0 260 68" aria-label="本章情緒曲線"><polyline points="${xy}" fill="none" stroke="#e8b64c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${pts.map((v, i) => `<circle cx="${18 + i * 56}" cy="${58 - v * 10}" r="${v === Math.max(...pts) ? 7 : 4.5}" fill="${v === Math.max(...pts) ? "#ffd76a" : "#fff3d6"}"/>`).join("")}</svg><small>情緒曲線 · 高點在這一章</small></div>`;
	}
	function showChapterSettlement(quest) {
		const ov = $("#settle-overlay"), card = $("#settle-card");
		if (!ov || !card || !playing) return;
		const next = currentQuest();
		const tile = (v, l) => `<div class="qs-tile"><b>${v}</b><small>${l}</small></div>`;
		card.innerHTML = `<p style="text-align:center;letter-spacing:.25em;opacity:.85;margin:0">章節結算</p>
<h3 style="text-align:center;font-size:1.35em">✓ ${esc(quest.title)}</h3><p class="gold-line">「${CHAPTER_GOLD[chapterKeyOf(quest)]}」</p>${emotionCurveHtml(chapterKeyOf(quest))}
<div class="settle-stats">
${tile(persuadedCount() + "／6", "已說服同事")}
${tile(mobilizeCount().toLocaleString(), "動員人數")}
${tile(state.fragments.length + "／" + FRAGMENTS.length, "✨ 微光碎片")}
${tile(Object.keys(funState().ach).length + "／" + ACHIEVEMENTS.length, "🏅 成就")}
${tile("NT$ " + state.money.toLocaleString(), "👛 錢包")}
${tile(state.energy, "精力")}
</div>
<p style="text-align:center">${state.completed ? "故事走完了，自由探索中。" : `下一段：<b>${esc(next.title)}</b>${currentStep() ? "——" + esc(currentStep().objective) : ""}`}</p>
<button class="quest-nav" id="settle-continue">繼續 ›</button>`;
		ov.classList.remove("hidden");
		modalOpen = true;
		sfx("quest");
		card.querySelector("#settle-continue").addEventListener("click", () => {
			ov.classList.add("hidden");
			if (!isDialogueOpen() && $("#phone").classList.contains("hidden")) modalOpen = false;
			sfx("click"); refreshHud();
		});
	}
	// icon column + minimap + banner + quickbar wiring
	$("#btn-bag")?.addEventListener("click", () => openPhone("bag"));
	$("#btn-ach")?.addEventListener("click", () => { newAchCount = 0; openPhone("ach"); });
	$("#event-banner")?.addEventListener("click", () => openPhone("action"));
	$("#minimap-btn")?.addEventListener("click", () => {
		$("#bigmap-overlay").classList.remove("hidden");
		modalOpen = true; sfx("click");
		drawMap($("#bigmap"), true);
		const zones = $("#map-zones");
		zones.innerHTML = TELEPORT_ANCHORS.map((a, i) => {
			const un = anchorUnlocked(a);
			return `<button data-anchor="${i}" ${un ? "" : "disabled"}>${un ? "✦" : "🔒"} ${a.ico} ${a.name}</button>`;
		}).join("");
		zones.querySelectorAll("[data-anchor]").forEach((b) => b.addEventListener("click", () => {
			const a = TELEPORT_ANCHORS[Number(b.dataset.anchor)];
			$("#bigmap-overlay").classList.add("hidden"); modalOpen = false;
			teleportTo(a);
		}));
	});
	$("#bigmap-close")?.addEventListener("click", () => {
		$("#bigmap-overlay").classList.add("hidden");
		if (!isDialogueOpen()) modalOpen = false;
		sfx("click");
	});
	$("#quickbar")?.addEventListener("click", (e) => {
		const b = e.target.closest?.("[data-quick]"); if (!b || b.disabled) return;
		const [key, ico, name, gain] = QUICK_ITEMS.find((x) => x[0] === b.dataset.quick);
		if (!state.items[key]) return;
		state.items[key]--;
		state.energy = clampStat(state.energy + gain);
		save(); sfx("quest"); refreshHud();
		lootCard(ico, name, `精力 +${gain}（現在 ${state.energy}）`);
	});
	setInterval(() => {
		if (!playing || $("#hud").classList.contains("hidden")) return;
		drawMap($("#minimap"), false);
		if (!$("#bigmap-overlay").classList.contains("hidden")) drawMap($("#bigmap"), true);
		updateNpcMarkers();
	}, 520);

	// ===== Environment storytelling ticker (3D in the choices):
	// 公告欄 / 同事群組 / 新聞跑馬燈 tell the story in one short line,
	// so dialogue does not have to. Rotates quietly, hides in dialogue.
	const ENV_TICKER = [
		["📋 公告欄", "共體時艱那幾年，便當變小了，笑話變多了。"],
		["💬 同事群組", "「條文呢？」——已讀 214，沒有人回。"],
		["📺 跑馬燈", "快訊：勞資達成協議，完整條文未公開。"],
		["💬 同事群組", "「近日是哪一日？我每天都在等。」"],
		["📋 公告欄", "「近日說明。」——這張紙，已經貼很久了。"],
		["💬 同事群組", "「我只是想看一眼我們簽了什麼，很過分嗎？」"],
		["📺 跑馬燈", "留言區湧入大量相似留言，疑似洗版。"],
		["💬 同事群組", "「你不是一個人。明天餐廳見。」"],
		["📋 公告欄", "1/10 台中工會臨時會員大會：能出席請出席，不能出席請書面委託。"],
		["💬 同事群組", "「還沒追認，就是還沒定案。」"]
	];
	let envTickerIdx = 0;
	const envTickerQueue = [];
	function envTickerPush(text) {
		if (!text) return;
		envTickerQueue.push(String(text).slice(0, 64));
		if (envTickerQueue.length > 3) envTickerQueue.shift();
	}
	let envTickerHideTimer = 0;
	function envTickerTick() {
		const el = $("#env-ticker");
		if (!el) return;
		if (!playing || modalOpen || document.body.classList.contains("dialogue-open")) {
			el.classList.remove("show"); el.classList.add("hidden"); return;
		}
		let label, text;
		if (envTickerQueue.length) { label = "💬 同事群組"; text = envTickerQueue.shift(); }
		else {
			const beat = currentBeatIdx();
			const pool = ENV_TICKER.filter((_, i) => i <= Math.min(ENV_TICKER.length - 1, beat + 2));
			[label, text] = pool[envTickerIdx++ % pool.length];
		}
		el.innerHTML = `<b>${esc(label)}</b> ${esc(text)}`;
		el.classList.remove("hidden");
		requestAnimationFrame(() => el.classList.add("show"));
		clearTimeout(envTickerHideTimer);
		envTickerHideTimer = setTimeout(() => {
			el.classList.remove("show");
			setTimeout(() => el.classList.add("hidden"), 650);
		}, 4200);
	}
	// v18: ticker is a brief flash every ~17s, not a permanent bar
	setInterval(envTickerTick, 17000);
	setTimeout(envTickerTick, 7000);

	// Small queued pills near the top: never a giant oval over the hero.
	const toastQueue = [];
	let toastShowing = 0;
	function toast(msg, ms = 2500) {
		const text = String(msg);
		const dur = /信任|團結|自主|保障|職涯|身心/.test(text) && text.length < 40 ? 2500 : ms;
		toastQueue.push({ text, dur });
		pumpToast();
	}
	function pumpToast() {
		const stack = $("#toast-stack");
		if (!stack) return;
		while (toastShowing < 2 && toastQueue.length) {
			const { text, dur } = toastQueue.shift();
			const pill = document.createElement("div");
			pill.className = "toast-pill" + (text.length > 34 ? " long" : "");
			pill.textContent = text;
			stack.appendChild(pill);
			toastShowing++;
			setTimeout(() => pill.classList.add("out"), Math.max(900, dur - 350));
			setTimeout(() => { pill.remove(); toastShowing--; pumpToast(); }, dur);
		}
	}
	// Scripted conversation: each spoken line has its own pre-recorded voice file.
	// Narration lines (speaker "") are text only and never voiced.
	const SCRIPT = {"A01-1": {"lines": [["", "「嗶——嗶——」手機螢幕亮著，群組炸了。有人問：「那天我值班，到底能不能委託啊？」另一個人回：「協議都簽了，還能怎樣？」", null], ["hero", "唔……先起床啦。咖啡還沒喝，腦袋根本還沒開機。", "a01-1-01.mp3"]], "resp": [[["hero", "水滾了。好，今天慢慢來，一件一件弄清楚就好。", "a01-1-r0-0.mp3"]], [["hero", "再五分鐘……好啦好啦，起來了。", "a01-1-r1-0.mp3"]]]}, "A01-2": {"lines": [["", "鑰匙、識別證、手機。手機又震了一下。", null], ["", "同事傳來：「我有填關係企業工會的申請、也繳錢了，可是成立證書還沒下來……這樣我算那邊的會員嗎？」", null], ["hero", "我回他一下喔……申請繳費都做了，超過 8,000 人加入，證書卡在主管機關，不是你的問題啦。", null], ["hero", "簡訊會趕在年底前給大家，別自己嚇自己啦。", "a01-2-03.mp3"]], "resp": [[["", "巷口早餐店已經排隊了。大家都在趕時間，也都在想同一件事。", null]]]}, "A02-1": {"lines": [["", "「嗶。」打卡成功。", null], ["lin", "學長，我每月都有扣會費欸，可是沒收到通知……", "a02-1-01.mp3"], ["lin", "這樣我算會員嗎？那天……能去嗎？", "a02-1-02.mp3"], ["hero", "有加入、有繳費，就是會員啦，放心。", null], ["hero", "通知簡訊會趕在年底前寄給大家，你先不用擔心這個。", null], ["lin", "喔——那就好，嚇我一跳。", null]], "resp": [[["zhou", "早啊，今天節點要顧一下喔。", null], ["hero", "好，我先確認一下順序。", null]], [["", "你拍拍小林的肩。身分先確認好，後面才談得下去。", null]]]}, "A02-2": {"lines": [["", "螢幕上待辦排了一排。", null], ["cm", "獎金到底怎麼算的，應該公開講清楚吧……", null], ["hero", "嗯……怎麼算，我也不知道欸。", null], ["hero", "但「講清楚」這件事，本身就是大家在爭的嘛。先做事，午餐再聊啦。", null]], "resp": [[["", "清單一格一格打勾。肚子開始叫了——午餐時間到。", null]], [["lin", "原來是這樣喔，謝謝學長！", null], ["hero", "吃飯再聊啦，我請你喝湯。", null]]]}, "A03-1": {"lines": [["an", "欸，我問你喔……", "a03-1-00.mp3"], ["an", "如果我去開會，會不會被知道啊？考績會不會被影響？", "a03-1-01.mp3"], ["an", "我不是不想管啦，我是怕被貼標籤。", "a03-1-02.mp3"], ["an", "又怕自己什麼都沒弄清楚，就被推著走。", "a03-1-03.mp3"], ["hero", "投票是無記名的啦，票不會連回是誰投的。", "a03-1-04.mp3"], ["hero", "去不去、怎麼去，我們先把資訊看清楚嘛。", "a03-1-05.mp3"], ["hero", "你再自己決定，好不好？", "a03-1-06.mp3"]], "resp": [[["an", "這樣我比較安心。謝謝你沒有催我啦。", "a03-1-r0-0.mp3"]], [["", "小安低下頭扒飯，沒再說話。催人表態，常常只是把人推遠。", null]], [["", "她說了好多。被好好聽完，本身就是一種支持。湯還是熱的。", null]]]}, "A03-2": {"lines": [["hao", "我那天夜班啦，去了也來不及。", "a03-2-00.mp3"], ["hao", "委託到底可不可以？委託給誰？寫錯會不會不算啊？", "a03-2-01.mp3"], ["hero", "來，我們實際填一次，你就懂了啦。", "a03-2-02.mp3"], ["hero", "委託書要寫清楚喔：委託人、受託人、會議名稱跟日期。", "a03-2-03.mp3"], ["hero", "簽名蓋章，交給你信任、確定會到場的會員就好。", "a03-2-04.mp3"], ["hero", "委託出席，有算進成會人數喔。", "a03-2-05.mp3"], ["hero", "所以要委託給信得過的人，事前先講好你的意思啦。", "a03-2-06.mp3"], ["hao", "那協議都簽了，還能怎樣？", "a03-2-07.mp3"], ["hero", "還沒進行追認喔。", "a03-2-08.mp3"], ["hero", "還沒追認，就是還沒定案嘛。會員的討論跟表決，才有意義啊。", "a03-2-09.mp3"]], "resp": [[["hao", "原來沒那麼難。謝啦，這碗麵我請。", "a03-2-r0-0.mp3"]], [["hao", "你剛不是說還沒追認嗎？", "a03-2-r1-0.mp3"], ["hero", "對對，還沒追認，就還沒定案啦。", "a03-2-r1-1.mp3"]], [["hao", "也對啦。吃完，你再陪我填一次喔。", "a03-2-r2-0.mp3"]]]}, "A04-1": {"lines": [["", "手機震個不停。群組裡兩種說法吵成一團。", null], ["an", "那之前填的意向調查，算投票嗎？", null], ["hero", "那個是先問大家意向啦，不等於正式決議。", null], ["hero", "正式的要開會、成會、照門檻表決，才算數喔。", null], ["", "想深入看，手機裡的勞權手冊跟事件庫都在，不用現在背起來。", null]], "resp": [[["an", "有來源的我才敢看。", null], ["", "查證，比轉傳重要。", null]]]}, "A05-1": {"lines": [["cf", "秘密投票，真的不會被知道投給誰嗎？", "a05-1-00.mp3"], ["hero", "無記名，就是票跟人連不起來啦。", null], ["hero", "有票號，不代表能查到你。關鍵是能不能連回身分嘛。", null], ["cm", "那代表選出來，到底能幹嘛？", null], ["hero", "代表是會員選出來、在代表大會替大家表決的人喔。代表過半站在哪邊，會影響協議追認過不過。", null], ["hero", "所以代表選舉，不是投心安的啦。", null], ["cf", "那會員大會呢？只有否決協議嗎？", "a05-1-07.mp3"], ["cf", "解任這種話，可以講嗎？", "a05-1-08.mp3"], ["hero", "會員大會是會員自己直接表決啦，可以討論公開協議、拒絕追認、理監事解任、改選、重啟協商。", null], ["hero", "依章程跟議程走就好。解任不是禁忌啦。", null], ["cm", "那到底代表大會說了算，還是會員大會說了算？", null], ["hero", "這正是要依章程跟工會法核對的爭點，我不能替你宣布答案啦。重點是兩邊都要參與，不要等定案了才問嘛。", null], ["", "成會要多少人？親自到場的，加上有效委託的，要超過全體會員的一半。", null]], "resp": [[["", "先看人、看政見，再決定。投票那天，心裡才有底。", null]], [["", "原來大家問的都差不多。疑問講出來，答案慢慢拼齊。", null]], [["", "觀望不等於不在乎。把自己顧好，明天再想也來得及。", null]], [["", "事情一件一件來。工作收尾，心也比較定。", null]]]}, "A06-1": {"lines": [["", "洗完澡，房間安靜下來。", null], ["hero", "還沒追認，就是還沒定案啊。", null], ["", "你把明天要確認的事寫在便利貼上，貼在冰箱門。先睡吧。", null]], "resp": [[["", "有些聲音很小。但當人們開始傾聽彼此，一道微光，也能照亮未來。晚安。", null]]]}, "C01-1": {"lines": [["", "凌晨一點，手機亮了又亮。群組裡有人問：「協議都簽了，我們還能怎樣？」——這句話，今晚已經出現第三次了。", null], ["hero", "我回一下喔……還沒進行追認。", null], ["hero", "還沒追認，就是還沒定案嘛。會員的討論跟表決，才有意義。", null], ["", "另一則：「我還沒收到會員通知，我算會員嗎？」", null], ["hero", "有加入、有繳費就是會員啦。簡訊會趕在年底前給大家。", null], ["", "桌上的咖啡已經涼了。先把不知道的事，一條一條列出來。", null]], "resp": [[["", "清單寫好，心定了一點。不知道的，就誠實寫不知道。", null]], [["", "你把手機扣在桌上。休息，是為了明天判斷得更準。", null]]]}, "C02-1": {"lines": [["", "桌上是公告、章程節錄、授權文件包。", null], ["zhe", "事實、主張、待證，先分開啦。", null], ["hero", "有票號欸，這樣算不算違反無記名啊？", null], ["yun", "看能不能連回是誰投的。", "c02-1-03.mp3"], ["yun", "連不回去，就還是秘密投票；連得回去，才是問題。", "c02-1-04.mp3"], ["hero", "協議全文還沒看到的部分，就標待證，不猜啦。", null]], "resp": [[["", "文件變得可查、可核、可討論。把話說清楚，就是你們能做的事。", null]]]}, "C03-1": {"lines": [["zhe", "我昨晚又弄到三點啦。", null], ["zhe", "我最怕的不是累，是整理錯一份，大家就不信了。", null], ["zhe", "而且有人問我，參加會不會被報復、影響考績。我不知道怎麼回欸。", null], ["hero", "先陪他把資訊看清楚啦，投票是無記名的。", null], ["hero", "怕，是正常的嘛。我們讓人自己決定，不要推。", null]], "resp": [[["hero", "今晚換我接手，你先去睡啦。", null], ["zhe", "好，那我真的去睡了喔。", null]], [["zhe", "好，寫上牆，大家照著走啦。", null], ["", "流程寫好，每個人都知道下一步。", null]]]}, "C03-2": {"lines": [["yun", "今天又有同事來問，語氣很衝。", "c03-2-00.mp3"], ["yun", "我先聽完，他最後說，其實他只是怕被丟下。", "c03-2-01.mp3"], ["yun", "他還問，解任這種話可以講嗎？會不會太超過？", "c03-2-02.mp3"], ["yun", "我跟他說，理監事解任本來就是會員大會可以討論的事，不是禁忌。", "c03-2-03.mp3"], ["yun", "程序照章程走就好。", "c03-2-04.mp3"]], "resp": [[["hero", "先聽完，再回應。貼在牆上吧。", null], ["", "小芸把這句話寫上白板。工作室的空氣，柔軟了一點。", null]], [["yun", "把人推開很容易，拉回來很難。", "c03-2-r1-0.mp3"]]]}, "C04-1": {"lines": [["", "白板上畫著一排排小人。", null], ["zhe", "來，我們用圖的啦。假設會員一萬一千一百五十人。", null], ["zhe", "成會要超過一半，就是五千五百七十六喔。", null], ["hero", "親自到場的，加上有效委託的，一起算啦。", null], ["hero", "四千一百八十三加一千三百九十三，剛好五千五百七十六——成會。", null], ["yun", "中途離席的人，離開之後就不算有效出席了。", "c04-1-05.mp3"], ["yun", "所以委託書要填對、受託人要真的到場，很重要。", "c04-1-06.mp3"], ["yun", "都簽了，瑕疵到底在哪？", "c04-1-07.mp3"], ["zhe", "各方說法不一樣啦。學者潘世偉指簽約前沒讓會員複決，推翻與否法律上沒定論；邱羽凡指保密沒有正當性。", null], ["zhe", "邱羽凡指，保密沒有正當性，會員應該知情嘛。", null], ["hero", "會長表示大會前會公開協議，也承認程序有瑕疵。勞方主張這是一般性協議，未經會員投票、未公開全文。", null], ["hero", "工會法第二十六條也說，重大事項應由會員或代表大會議決喔。", null], ["hero", "所以，還沒追認，就還沒定案啦。", null], ["", "數字不再是考題。是大家能不能把會開成、把話說清楚的事。", null]], "resp": [[["", "你接下最吃重的一塊，也把休息先排好。撐得久，才走得遠。", null]], [["", "零碎但重要的事一件件接好。團隊因此順暢。", null]], [["", "你把狀態說清楚，夥伴點頭。休息不等於退出。", null]]]}, "C05-1": {"lines": [["", "資訊頁只放有來源的內容。", null], ["hero", "意向調查跟正式決議的差別，要寫得很白話啦。", null], ["hero", "先問意向，不等於已經表決喔。", null], ["", "議程還沒正式公告的部分，標上「以正式通知為準」，不自己編。", null], ["zhe", "這樣寫，大家看得懂嗎？", null], ["hero", "看得懂，才是重點啦。", null]], "resp": [[["", "每一句話都有來源，每一個未知都標明未知。這是你們的標準。", null]]]}, "C06-1": {"lines": [["", "文件歸檔，訊息慢慢安靜。窗外有蟲鳴，遠遠的車聲。", null], ["hero", "還沒追認，就是還沒定案啊。", null], ["", "先睡吧。明天，繼續把話說清楚。", null]], "resp": [[["", "有些聲音很小。但當人們開始傾聽彼此，一道微光，也能照亮未來。晚安。", null]]]}};
	const AMBIENT_VO = {"an": [["先弄清楚再決定，我比較安心啦。", null], ["湯很好喝欸，你也多喝一碗啦。", null]], "hao": [["委託書我填好了，折在口袋裡啦。", null], ["公式怎麼算，應該公開講清楚啦。", null]], "zhou": [["專案節點還是要顧，辛苦大家了。", null], ["有問題，循正式管道反映喔。", null]], "zhe": [["來源有標好，我才敢放上去啦。", null], ["我先去睡一下，換你接手喔。", null]], "yun": [["先聽完，再回應。", "amb-yun-0.mp3"], ["解任可以討論啊，不是禁忌。", "amb-yun-1.mp3"]], "wu": [["天氣變了，記得加件外套喔。", null], ["慢慢走，安全第一啦。", null]], "mei": [["先吃飽，腦袋才轉得動。", "amb-mei-0.mp3"], ["今天的湯不錯，多喝一碗。", "amb-mei-1.mp3"]], "lin": [["有繳費就是會員，我放心多了啦。", null], ["學長，午餐一起吃嗎？", null]]};
	// Prologue -> Chapter 2 dialogue: subtitle-first, planned voice paths in
	// the 4th slot. Real figures carry their source in-line; the 10/22
	// numbers are presented as the company's claim with its caveats, never
	// as a bonus calculation for the player.
	Object.assign(SCRIPT, {
		"B01-1": { lines: [
			["", "【回憶・2023】景氣谷底，裁員的消息一波一波。主管說：共體時艱。大家把話吞回去，忍了。", null, "assets/voice/story-b01-memory2023.mp3"],
			["hao", "那年我夜班下班還去支援產線欸，回家倒頭就睡。", "story-b01-hao.mp3", window.__WG_ASSET_062],
			["", "【回憶・2024】樽節、拚產出。便當變小了，笑話變多了——笑著笑著，也就撐過去了。", null, "assets/voice/story-b01-memory2024.mp3"],
			["an", "我記得那年大家還開玩笑，說我們是靠珍奶續命的。", "story-b01-an.mp3", window.__WG_ASSET_063],
			["", "【2025 年 9 月】四大訴求說明會擠滿人，台中會員從一千多暴增上萬（依公開報導）。100 萬感謝金公布，大家討論：一次性，還是分潤制度？", null, "assets/voice/story-b01-sept.mp3"],
			["", "【回憶・2025】拚出 HBM 成績的那天，產線歡呼。然後一句話下來：未達標。", null, "assets/voice/story-b01-memory2025.mp3"],
			["hero", "……我們忍的，到底換來什麼啊？", "story-b01-hero.mp3", window.__WG_ASSET_064],
			["", "餐廳的燈很亮，湯還是熱的。這個問題，先放在心裡——它會一路跟著你到 1/10。", null, "assets/voice/story-b01-end.mp3"]
		], resp: [
			[["", "你把班表和截圖存進相簿。忍過的，不該被當成沒發生。", null, "assets/voice/story-b01-r0.mp3"]],
			[["", "訊息送出去了。已讀的人越來越多，回覆的人，一個也沒有——大家都在想同一件事。", null, "assets/voice/story-b01-r1.mp3"]]
		] },
		"B02-1": { lines: [
			["", "【10/21 中午・員工餐廳】手機一起震。新聞說：勞資達成協議。餐廳裡，沒有人歡呼。", null, "assets/voice/story-b02-1021.mp3"],
			["an", "蛤？不是說 10/22 才要跟資方談判嗎？怎麼今天就簽了？", "story-b02-an.mp3", window.__WG_ASSET_065],
			["hao", "9 個理監事私下跟公司、政府簽好，我們台中上萬人、桃園廠，全部不知道欸。", "story-b02-hao.mp3", window.__WG_ASSET_066],
			["hero", "到底簽了什麼？條文呢？我找一下……公告沒有，群組沒有，新聞稿也沒寫。", "story-b02-hero.mp3", window.__WG_ASSET_067],
			["", "【10/22・全體員工說明會】董事長信誓旦旦，投影片亮出數字：初階工程師 392 萬、中高階 596 萬（公司說法）。", null, "assets/voice/story-b02-slides.mp3"],
			["", "但書寫在小字裡：那是 2027 會計年度總薪酬試算，含薪資、分潤、績效、股權、退休提撥與津貼，非全數現金、非保證給付（依新聞查證）。", null, "assets/voice/story-b02-caveat.mp3"],
			["an", "大家期望的不是這個欸。至少……罷工權呢？", "story-b02-an2.mp3", window.__WG_ASSET_068],
			["hao", "罷工權沒了，條文看不到。桃園那邊取得罷工權，罷工投票 99.1% 同意、全體會員 88.3%（依公開報導）。", "story-b02-hao2.mp3", window.__WG_ASSET_069],
			["an", "同一個集團，兩種命運。我們連條文都看不到。", "story-b02-an3.mp3", window.__WG_ASSET_070],
			["", "⬛ 黑箱協議鐘，從 10/21 中午開始跳。協議簽了，完整條文呢？", null, "assets/voice/story-b02-clock.mp3"]
		], resp: [[[ "", "你把公告欄看了三遍。沒有，就是沒有。憤怒之後，是更長的等待。", null, "assets/voice/story-b02-r0.mp3"]]] },
		"B02-2": { lines: [
			["", "台中理事長（虛構）只在 10/22 出場，說法與新聞一致，沒有驚喜。之後，他神隱了。", null, "assets/voice/story-b02b-intro.mp3"],
			["hero", "我在群組 tag 他：理事長，10/21 協議的完整條文，什麼時候能給會員看啊？", "story-b02b-hero.mp3", window.__WG_ASSET_071],
			["chair", "（隔了很久）保密條款，無法公開。我很努力了，真的談得很大包。大家先不要急。", "story-b02b-chair.mp3", window.__WG_ASSET_072],
			["hero", "那……還沒公開之前，我們要怎麼判斷要不要追認啊？", "story-b02b-hero2.mp3", window.__WG_ASSET_073],
			["chair", "程序的部分我們會面對。先看內容，再來討論，好不好？", "story-b02b-chair2.mp3", window.__WG_ASSET_074],
			["", "再 tag 他，不回。偶爾回的，是無關緊要的。你站在原地，手機裡還是只有那則新聞。", null, "assets/voice/story-b02b-end.mp3"]
		], resp: [
			[["", "「近日是哪一日？」對方笑著點頭，腳步沒有停。日期，還是沒有。", null, "assets/voice/story-b02b-r0.mp3"]],
			[["", "你等了一天、兩天、一週。手機很安靜，鐘還在跳。", null, "assets/voice/story-b02b-r1.mp3"]]
		] },
		"B02-3": { lines: [
			["", "又是午餐，又是同一張桌子。志豪把手機轉過來給你看。", null, "assets/voice/story-b02c-intro.mp3"],
			["hao", "你看，群組又有人問了。回的還是那句：近日說明。保密。", "story-b02c-hao.mp3", window.__WG_ASSET_075],
			["an", "我昨天夢到條文公開欸，醒來還想說終於。結果是夢。", "story-b02c-an.mp3", window.__WG_ASSET_076],
			["hero", "新聞稿有、口頭說明有，就是完整條文沒有。我們到底要等到什麼時候啊？", "story-b02c-hero.mp3", window.__WG_ASSET_077],
			["hao", "我只是想看一眼我們簽了什麼，這要求很過分嗎？", "story-b02c-hao2.mp3", window.__WG_ASSET_078]
		], resp: [[["", "你把群組滑回 10/21 中午。問題還停在同一句：到底簽了什麼？", null, "assets/voice/story-b02c-r0.mp3"]]] },
		"B03-1": { lines: [
			["", "【第二章・集結】8,817 人跨廠連署籌組關係企業工會，10/27 成立大會（依公開報導）。", null, "assets/voice/story-b03-union.mp3"],
			["an", "送件之後，主管機關已讀不回，破千小時了欸。已讀不回計時器還在跑。", "story-b03-an.mp3", window.__WG_ASSET_079],
			["hero", "人站出來了，門卻沒開。那我把問題問出口，總可以吧？「請問 10/21 協議的完整條文在哪裡？」送出。", "story-b03-hero.mp3", window.__WG_ASSET_080],
			["", "畫面閃了一下：「請問 10/21 ████ 的完整 ████ 在哪裡？」下一秒：此內容已移除。", null, "assets/voice/story-b03-censor.mp3"],
			["", "私訊進來——同事：「你先刪掉啦，剛剛有人截圖了。」", null, "assets/voice/story-b03-dm.mp3"],
			["hero", "……我只是問條文在哪欸。這樣也不行喔？", "story-b03-hero2.mp3", window.__WG_ASSET_081]
		], resp: [
			[["", "你刪了。手指停在螢幕上很久。原來不用誰下令，人會自己先安靜下來。", null, "assets/voice/story-b03-r0.mp3"]],
			[["hero", "「請問那個協ㄧ的條ㄨㄣ在哪？」……連問問題都要先想好怎麼躲，這是什麼日子啊。", "story-b03-r1.mp3", window.__WG_ASSET_082]],
			[["", "私訊一個一個問。大家都說不知道，也都說：不要用本名問啦，會被記住。", null, "assets/voice/story-b03-r2.mp3"]]
		] },
		"B04-1": { lines: [
			["", "【11/6】洩密報警、幹部約談、秘書長 10 萬交保（依公開報導）。消息傳開，發聲的人開始害怕。", null, "assets/voice/story-b04-news.mp3"],
			["", "也有台中員工因肉搜恐嚇幹部被偵辦、11 人交保（依公開報導）。憤怒失控的代價很真實——肉搜恐嚇，不值得，也不該被美化。", null, "assets/voice/story-b04-case.mp3"],
			["", "回家。機車停好，鑰匙轉開門——門口放著一個厚厚的信封。", null, "assets/voice/story-b04-door.mp3"],
			["hero", "這什麼……這麼厚。", "story-b04-hero.mp3", window.__WG_ASSET_083],
			["", "裡面是法律文件，一頁一頁，字很小。行事曆多了「請假去說明」，搜尋紀錄多了律師費用。", null, "assets/voice/story-b04-docs.mp3"],
			["", "家人傳訊：「最近還好嗎？有消息要跟家裡說喔。」你回了一個貼圖，什麼都沒說。", null, "assets/voice/story-b04-family.mp3"],
			["hero", "我只是問了一句話而已欸……代價是時間、是錢、是睡不著的晚上。", "story-b04-hero2.mp3", window.__WG_ASSET_084],
			["", "你可以沉默，也可以留下來。沒有失敗結局——先想清楚，明天再決定。", null, "assets/voice/story-b04-choice.mp3"]
		], resp: [
			[["", "你把信封收進抽屜，傳訊給最信任的同事：「明天午餐，我有事想跟你說。」", null, "assets/voice/story-b04-r0.mp3"]],
			[["", "那一晚很長。沉默不是投降，是先把自己顧好。怕的不是文件，是只剩自己一個人。", null, "assets/voice/story-b04-r1.mp3"]]
		] },
		"B04-2": { lines: [
			["", "隔天午餐前，手機先震了。一則、兩則、三則。", null, "assets/voice/story-b04b-intro.mp3"],
			["", "「我也收到一樣的信。」", null, "assets/voice/story-b04b-msg1.mp3"],
			["", "「你不是一個人。明天餐廳見。」", null, "assets/voice/story-b04b-msg2.mp3"],
			["an", "欸，你看這個——你被刪掉的那句話，有人截圖存下來了欸。", "story-b04b-an.mp3", window.__WG_ASSET_085],
			["hao", "不只她那邊，我這邊也有。刪得掉一則，刪不掉大家的手機啦。", "story-b04b-hao.mp3", window.__WG_ASSET_086],
			["hero", "你們……都還在喔。", "story-b04b-hero.mp3", window.__WG_ASSET_087],
			["an", "在啊。委託書我填好了，你的呢？能出席就出席，不能出席就書面委託，先講好。", "story-b04b-an2.mp3", window.__WG_ASSET_088],
			["", "一張一張委託書放到桌上。餐廳的燈一盞一盞亮著，湯還是熱的。接下來，是風向和動員。", null, "assets/voice/story-b04b-end.mp3"]
		], resp: [[["", "你把自己的委託書放上桌。黑箱協議鐘還在跳——但這一次，桌上多了很多張紙，和很多雙手。", null, "assets/voice/story-b04b-r0.mp3"]]] }
	});

	const STEP_FRAME = {
		"A01-1": "solo", "A01-2": "solo", "A02-1": "lin", "A02-2": "cm",
		"A03-1": "an", "A03-2": "hao", "A04-1": "an", "A05-1": "cf", "A06-1": "solo",
		"C01-1": "solo", "C02-1": "zhe", "C03-1": "zhe", "C03-2": "yun",
		"C04-1": "zhe", "C05-1": "zhe", "C06-1": "solo",
		"B01-1": "an", "B02-1": "solo", "B02-2": "chair", "B02-3": "hao",
		"B03-1": "solo", "B04-1": "solo", "B04-2": "an"
	};
	const LAW_TAG_RULES = [
		{ re: /完整條文|條文在哪|條文呢/, card: "L04", label: "法條參考：團體協約法第10、11條（公開揭示，依協議性質核對）" },
		{ re: /委託書|委託出席|書面委託|委託給|委託你|委託人/, card: "L02", label: "法條參考：工會法第26、27條・委託依章程" },
		{ re: /成會|超過一半|五千五百七十六|有效出席/, card: "L02", label: "法條參考：工會法第26、27條（成會門檻）" },
		{ re: /追認|還沒定案|複決/, card: "L03", label: "法條參考：團體協約法第9條（追認）" },
		{ re: /解任/, card: "L02", label: "法條參考：工會法第26條・解任依章程" },
		{ re: /代表大會|會員大會|重大事項|直接表決/, card: "L02", label: "法條參考：工會法第26條（大會權限）" },
		{ re: /無記名|秘密投票|票號|連回/, card: "L07", label: "法條參考：無記名投票（工會法施行細則）" },
		{ re: /意向調查|正式決議|不等於已經表決/, card: "L02", label: "法條參考：工會法第26、27條（決議門檻）" },
		{ re: /報復|考績/, card: "L06", label: "法條參考：工會法第35條（禁止不利待遇）" },
		{ re: /公開協議|保密|知情/, card: "L04", label: "法條參考：團體協約法第10、11條（公開揭示）" },
		{ re: /臨時會|召集/, card: "L01", label: "法條參考：工會法第23條（會議召集）" }
	];
	function lawTagFor(text) {
		for (const rule of LAW_TAG_RULES) if (rule.re.test(text)) return rule;
		return null;
	}
	function openLawCard(id) {
		openPhone("law");
		const el = $("#phone-content");
		el.innerHTML = lawDetail(id);
		bindPhoneBack(el);
	}
	function speakerName(id) {
		if (id === "hero") return "你";
		return SPEAKER_NAMES[id] || "";
	}
	function frameDialogue(otherId) {
		dialogueCam.active = true;
		dialogueCam.t0 = performance.now();
		const hp = player.pos;
		if (!otherId || otherId === "solo") {
			// front three-quarter on the hero so the face is visible
			const fx = Math.sin(player.heading);
			const fz = Math.cos(player.heading);
			dialogueCam.pos.set(hp.x + fx * 3.4 - fz * 1.5, 2.0, hp.z + fz * 3.4 + fx * 1.5);
			dialogueCam.look.set(hp.x, 1.45, hp.z);
			return;
		}
		const fig = allFigures.get(otherId);
		if (!fig) return;
		const op = fig.group.position;
		// hero and partner face each other
		player.heading = Math.atan2(op.x - hp.x, op.z - hp.z);
		fig.targetHeading = Math.atan2(hp.x - op.x, hp.z - op.z);
		const mx = (hp.x + op.x) / 2;
		const mz = (hp.z + op.z) / 2;
		let sx = -(op.z - hp.z);
		let sz = op.x - hp.x;
		const sl = Math.hypot(sx, sz) || 1;
		sx /= sl;
		sz /= sl;
		if (sz < 0) {
			sx = -sx;
			sz = -sz;
		}
		const dist = Math.max(3.6, Math.hypot(op.x - hp.x, op.z - hp.z) * 1.15) * (innerWidth < innerHeight ? 1.38 : 1);
		dialogueCam.pos.set(mx + sx * dist, 2.05, mz + sz * dist);
		dialogueCam.look.set(mx, 1.42, mz);
	}
	let lineTimer = 0;
	let lineAdvance = null;
	let currentLine = null;
	let onPhoneClose = null;
	// Dialogue pause hooks for the current line. Opening the phone (or a
	// law card, the pause panel, an urgent story notification) pauses the
	// line: voice holds its place, the auto-advance timer holds its
	// remaining time, and closing resumes the same sentence. Reasons are
	// a set, so overlapping pauses (law card -> phone) resume only when
	// the last one clears.
	let dialoguePauseFn = null;
	let dialogueResumeFn = null;
	function isDialogueOpen() {
		return !document.getElementById("dialogue")?.classList.contains("hidden");
	}
	function pauseDialogue(reason) {
		if (!isDialogueOpen()) return;
		document.body.classList.add("dialogue-paused");
		dialoguePauseFn?.(reason);
	}
	function resumeDialogue(reason) {
		dialogueResumeFn?.(reason);
		if (!dialoguePauseFn || !dialoguePauseFn.__active?.()) {
			document.body.classList.remove("dialogue-paused");
		}
	}

	// 台詞砍半: any unvoiced line longer than two phone lines is split
	// at punctuation into short beats that auto-play. Voiced lines keep
	// their recorded timing. Only a real choice stops the flow.
	function expandLines(lines) {
		const out = [];
		for (const line of lines || []) {
			const [sp, text, file, planned] = line;
			if (file || !text || text.length <= 27) { out.push(line); continue; }
			const parts = text.match(/[^。！？；：…]+[。！？；：…]*/g) || [text];
			let buf = "";
			for (const part of parts) {
				if (buf && (buf + part).length > 26) { out.push([sp, buf, null, planned]); buf = part; }
				else buf += part;
				while (buf.length > 32) { out.push([sp, buf.slice(0, 26), null, planned]); buf = buf.slice(26); }
			}
			if (buf) out.push([sp, buf, null, planned]);
		}
		return out;
	}
	// One key sentence per conversation, pinned as a chip so the player
	// always knows the point even if they tap through the short beats.
	function keySentenceOf(lines) {
		const texts = (lines || []).map((l) => String(l[1] || "").replace(/[「」]/g, ""));
		const sentences = texts.flatMap((t) => t.match(/[^。！？]+[。！？]?/g) || []);
		const hit = sentences.find((x) => /條文|委託|出席|成會|近日|黑箱|目的|記得|不要怕|先聽/.test(x) && x.length >= 6);
		const pick = (hit || sentences.find((x) => x.length >= 8) || texts[0] || "").trim();
		return pick.length > 34 ? pick.slice(0, 34) + "…" : pick;
	}
	function playLines(rawLines, onDone) {
		const lines = expandLines(rawLines);
		const keyLine = lines.length > 2 ? keySentenceOf(rawLines) : "";
		let finished = false;
		let idx = 0;
		let token = 0;
		const show = () => {
			const myToken = ++token;
			clearTimeout(lineTimer);
			if (idx >= lines.length) {
				if (finished) return;
				finished = true;
				lineSpeakingId = null;
				currentLine = null;
				lineAdvance = null;
				dialoguePauseFn = null;
				dialogueResumeFn = null;
				onDone();
				return;
			}
			const [sp, text, file] = lines[idx];
			currentLine = lines[idx];
			lineSpeakingId = sp || null;
			// Pausing (law tag / phone / panel / urgent notification) holds
			// this line: voice + auto-advance timer freeze, resume continues
			// the same sentence from the same spot.
			const pauseReasons = new Set();
			let timerDeadline = 0;
			let timerRemaining = null;
			const advance = () => {
				if (myToken !== token || pauseReasons.size) return;
				token++;
				clearTimeout(lineTimer);
				onPhoneClose = null;
				stopVoice();
				idx++;
				show();
			};
			const armTimer = (ms) => {
				clearTimeout(lineTimer);
				timerDeadline = Date.now() + ms;
				lineTimer = setTimeout(advance, ms);
			};
			const pauseLine = (reason) => {
				if (pauseReasons.has(reason)) return;
				const first = pauseReasons.size === 0;
				pauseReasons.add(reason);
				if (!first) return;
				timerRemaining = timerDeadline ? Math.max(700, timerDeadline - Date.now()) : null;
				clearTimeout(lineTimer);
				pauseVoice();
			};
			pauseLine.__active = () => pauseReasons.size > 0;
			const resumeLine = (reason) => {
				if (!pauseReasons.delete(reason) || pauseReasons.size || myToken !== token) return;
				const resumed = resumeVoice();
				if (resumed || (!voiceAudio.paused && voiceSpeakingId)) {
					const remain = isFinite(voiceAudio.duration)
						? (voiceAudio.duration - voiceAudio.currentTime) * 1000 + 1600
						: (timerRemaining ?? 6000);
					armTimer(Math.max(1400, remain));
				} else if (timerRemaining != null) {
					armTimer(timerRemaining);
				}
				timerRemaining = null;
			};
			dialoguePauseFn = pauseLine;
			dialogueResumeFn = resumeLine;
			const body = $("#dialogue-body");
			const avEl = $("#dialogue-avatar");
			if (avEl) avEl.textContent = sp ? (speakerName(sp)[0] || "微") : "微";
			const keyHtml = keyLine ? `<div class="key-line">📌 重點：${esc(keyLine)}</div>` : "";
			if (sp) {
				body.innerHTML = `${keyHtml}<div class="line-speaker">${esc(speakerName(sp))}</div><p class="line-text">「${esc(text)}」</p>`;
			} else {
				body.innerHTML = `${keyHtml}<p class="line-narration">${esc(text)}</p>`;
			}
			lineSfx(text);
			const lawTag = lawTagFor(text);
			if (lawTag) {
				const chip = document.createElement("button");
				chip.className = "law-chip";
				chip.textContent = "⚖ " + lawTag.label;
				chip.addEventListener("click", (e) => {
					e.stopPropagation();
					const existing = body.querySelector(".law-pop");
					if (existing) {
						existing.remove();
						resumeDialogue("law");
						return;
					}
					pauseDialogue("law");
					const card = LAW_CARDS.find((c) => c.id === lawTag.card);
					const pop = document.createElement("div");
					pop.className = "law-pop";
					const hint = sp && file && settings.sound
						? "<p><small>聲音先暫停，關閉後會從剛才的地方繼續講。</small></p>"
						: (sp && !file ? "<p><small>這一句還沒有配音，先看字幕就好。</small></p>" : "");
					pop.innerHTML = `<b>${esc(card.source)}｜${esc(card.title)}</b><p>${esc(card.plain)}</p><p>${esc(card.rule)}</p><small>來源：${esc(card.source)}，查核 ${esc(card.checked)}；個案依章程／正式公告為準。</small>${hint}`;
					const openBtn = document.createElement("button");
					openBtn.textContent = `開啟勞權手冊 ${card.id} ›`;
					openBtn.addEventListener("click", (ev) => {
						ev.stopPropagation();
						pop.remove();
						onPhoneClose = () => resumeDialogue("law");
						openLawCard(card.id);
					});
					const closeBtn = document.createElement("button");
					closeBtn.textContent = "關閉，繼續聽";
					closeBtn.addEventListener("click", (ev) => {
						ev.stopPropagation();
						pop.remove();
						resumeDialogue("law");
					});
					pop.appendChild(openBtn);
					pop.appendChild(closeBtn);
					body.appendChild(pop);
				});
				body.appendChild(chip);
			}
			$("#dialogue-progress").textContent = `${idx + 1} / ${lines.length}`;
			$("#btn-tts").classList.toggle("hidden", !(sp && file));
			$("#dialogue-choices").innerHTML = "";
			const autoRow = document.createElement("div");
			autoRow.className = "auto-row";
			autoRow.innerHTML = `<span class="auto-hint">▶ 自動播放中 · 點卡片快轉</span>`;
			if (lines.length - idx > 1) {
				const skipBtn = document.createElement("button");
				skipBtn.type = "button";
				skipBtn.className = "auto-skip";
				skipBtn.textContent = "⏩ 跳到選擇";
				skipBtn.addEventListener("click", (e) => {
					e.stopPropagation();
					if (pauseReasons.size) return;
					token++;
					clearTimeout(lineTimer);
					stopVoice();
					idx = lines.length;
					show();
				});
				autoRow.appendChild(skipBtn);
			}
			$("#dialogue-choices").appendChild(autoRow);
			lineAdvance = advance;
			if (sp && file && settings.sound) {
				playVoiceFile(file, sp, () => {
					if (pauseReasons.size) {
						timerRemaining = 420;
						return;
					}
					armTimer(260);
				});
				// safety net if audio stalls
				armTimer(Math.max(6000, text.length * 520));
			} else if (sp) {
				armTimer(Math.min(3600, 650 + text.length * 88) / (settings.subtitleSpeed || 1));
			} else {
				armTimer(Math.min(3200, 650 + text.length * 42) / (settings.subtitleSpeed || 1));
			}
		};
		show();
	}
	function openDialogueCard(title, speaker) {
		if (window.__collapseHud) window.__collapseHud();
		modalOpen = true;
		document.body.classList.add("dialogue-open");
		tapTarget = null;
		tapPath = [];
		tapRing.visible = false;
		$("#dialogue").classList.remove("hidden");
		const av = $("#dialogue-avatar");
		if (av) { av.textContent = (speaker || title || "微").trim()[0] || "微"; }
		$("#dialogue-title").textContent = title;
		$("#dialogue-speaker").textContent = speaker || "";
	}
	function addChoiceBtn(label, onClick, cls = "") {
		const b = document.createElement("button");
		b.textContent = label;
		if (cls) b.className = cls;
		b.addEventListener("click", () => {
			onClick();
		});
		$("#dialogue-choices").appendChild(b);
		return b;
	}
	function closeDialogue() {
		$("#dialogue").classList.add("hidden");
		document.body.classList.remove("dialogue-open", "dialogue-paused");
		modalOpen = false;
		clearTimeout(lineTimer);
		lineAdvance = null;
		lineSpeakingId = null;
		currentLine = null;
		dialoguePauseFn = null;
		dialogueResumeFn = null;
		stopVoice();
		dialogueCam.active = false;
		camYaw = player.heading;
		// Notifications that queued up during the conversation surface now,
		// a beat after the card leaves, one at a time.
		setTimeout(() => flushPendingNotifs(), 650);
	}
	function applyChoice(c) {
		if (c.effects) Object.keys(c.effects).forEach((k) => {
			state.stats[k] = clampStat(state.stats[k] + (c.effects[k] ?? 0));
		});
		if (c.relation) {
			const id = c.relation.npc;
			state.relations[id] = clampStat((state.relations[id] ?? 50) + c.relation.delta);
		}
		if (c.energy) state.energy = clampStat(state.energy + c.energy);
		if (c.money) state.money += c.money;
		if (c.timeMin) state.clockMin += c.timeMin;
	}

	// ===== Story density: scene cards + bridges =====
	// Every scene opens with when/where/why, and key beats get a reaction
	// beat before the choice, so cause -> feeling -> decision reads whole.
	// New lines are narration/subtitle-first; the 4th element is the planned
	// voice path for the next recording pass (existing planned paths untouched).
	const SCENE_INTROS = {
		"B01-1": "【序章・共體時艱】2023 到 2025，幾個月濃縮成幾天。目的：先想起我們忍過什麼，再往前走。",
		"B02-1": "【第一章・黑箱】10/21 中午沒人歡呼，10/22 說明會講了數字。目的：親眼確認，條文到底貼出來了沒。",
		"B02-2": "【第一章・黑箱】群組問不到答案，你決定當面問。目的：要一個日期，不是又一句近日。",
		"B02-3": "【第一章・黑箱】又是午餐，又是同一張桌子。目的：看看群組今天有沒有新消息，還是又近日說明。",
		"B03-1": "【第二章・集結】8,817 人連署、10/27 成立大會，送件後已讀不回破千小時。目的：把問題問出口，讓大家都看見。",
		"B04-1": "【第二章・打壓】11/6 之後，發聲的人開始害怕。目的：回家休息——門口卻放著一個厚信封。",
		"B04-2": "【隔天午餐・員工餐廳】一夜沒睡好，你還是來了。目的：把昨晚的事，告訴一個信得過的人。",
		"A01-1": "【第三章・風向】撤資關廠傳聞、名嘴警告、留言洗版「不爽不要做」。目的：先分清楚，哪些是風向、哪些是事實。",
		"A01-2": "【出門前・玄關】鑰匙、識別證、手機。目的：出門前先回同事那句「關係企業工會證書還沒下來，我算會員嗎」。",
		"A02-1": "【第三章・風向】打卡聲此起彼落，手機裡留言還在洗。目的：學看疑似網軍標籤，也確認小林的身分。",
		"A02-2": "【上午・你的座位】工作照常，疑問也照常。目的：把上午做完，午餐再好好聽同事說。",
		"A03-1": "【午餐・員工餐廳】小安約你吃飯，聲音壓得很低。目的：先聽完她的怕，不要急著給答案。",
		"A03-2": "【午餐・員工餐廳】志豪端著麵坐下，夜班的臉還沒睡醒。目的：陪他把委託一次弄懂。",
		"A04-1": "【第四章・動員】意向投票結果出來了，心灰意冷不是歡呼。目的：弄懂為什麼不同意的人多、站出來的人少。",
		"A05-1": "【第四章・動員】12/17 突襲：調解前新增限制條文，另一組先達成調解，風向再亂。目的：用證據穩住動搖的人。",
		"A06-1": "【結尾・1/10 前夕】夜晚，后里廣場，摩天輪亮著。目的：把委託書疊好，明天一起出發。",
		"C01-1": "【第三章・風向】凌晨一點，留言洗版還沒停。目的：把不知道的事，一條一條列出來。",
		"C02-1": "【深夜・工作室】文件攤滿桌，咖啡涼了。目的：事實、主張、待證，先分開，才不會傳錯。",
		"C03-1": "【深夜・工作室】阿哲揉著眼睛，已經連續熬夜。目的：先接住人，再談文件。",
		"C03-2": "【深夜・工作室】小芸倒了杯水給你。目的：聽她說今天那位語氣很衝的同事。",
		"C04-1": "【深夜・白板前】白板上畫著一排排小人。目的：把成會人數算清楚，數字才不是口號。",
		"C05-1": "【凌晨・電腦前】資訊頁只放有來源的內容。目的：把話說得白話，讓人看得懂、敢轉傳。",
		"C06-1": "【結尾・1/10 前夕】文件歸檔，委託書一疊。目的：先睡，明天一起出發。"
	};
	const STORY_BRIDGES = {
		"B01-1": ["笑聲慢慢停了。2023 忍了、2024 拚了、2025 被一句未達標打發——我們忍的，到底換來什麼？", "你把手機放下，又拿起來。這個問題，會一路跟著你到 1/10 前夕。"],
		"B02-1": ["最刺人的不是公司先說話，是自己人先簽了、媒體先知道，會員最後才從新聞裡拼湊。", "你站在公告欄前，旁邊同事看你一眼，沒說話。大家都來找過，只是沒人說出口。"],
		"B02-2": ["有人苦笑：這像委託仲介賣房，房子先賣了，價格還說保密。笑完，沒人真的笑得出來。", "你點點頭，禮貌地道謝。心裡卻很清楚：沒有日期的「近日」，就是要你一直等下去。"],
		"B02-3": ["志豪把手機收起來，扒了一口飯。沉默不是不在乎，是問了四十一天，累了。"],
		"B03-1": ["連署不是一句口號：有人教上傳、有人夜班下班排隊繳費、有人替同事代繳，還有人查資格查到天亮。", "你盯著被移除的貼文，心跳很快。原來害怕不是因為做錯事，是因為不知道下一句話會不會也被拿掉。"],
		"B04-1": ["怕的清單很日常：考績被記一筆、截圖被傳出去、講錯一句被告、家人半夜醒來問你。", "你把文件一頁一頁排好，手有點抖。怕歸怕，日子還是要過——先決定：這件事，要不要讓別人知道。提醒自己：不要肉搜、不要恐嚇，憤怒不能變成傷人的理由。"],
		"B04-2": ["小安把委託書推到你面前，志豪在旁邊點頭。原來站出來不是一個人的勇氣，是一個人先說、其他人跟上。", "你忽然懂了通關的方法：一個一個聽顧慮、一個一個說清楚，把 6 位同事都拉回來。"],
		"A01-1": ["你坐在床邊醒神。序章那種「問不到」的感覺還在，但今天不一樣：今天要開始一個一個把人找回來。"],
		"A03-1": ["小安說完，長長吐了一口氣。她的怕很具體：被知道、被貼標籤。所以答案也要具體，不能只說「別怕」。"],
		"A03-2": ["志豪盯著委託書看。他的問題不是立場，是方法：夜班去不了，又怕寫錯不算。方法弄懂，人就回來了。"],
		"A04-1": ["意向投票：出來投票的人不到台中廠會員一半，但投的人裡 98.2% 不同意（4,907 票、4,822 不同意，依公開報導）。", "心聲浮上來：不同意的人這麼多，為什麼站出來的人這麼少？——這就是說服動員的理由。一個一個聽顧慮，把人找回來。"],
		"A05-1": ["會員代表選舉爭議還在：9 月就截止參選報名、實名 LINE 看政見、投票時間排擠夜班（依公開報導）——動員的障礙，一個接一個。", "12/17 突襲、12/18 桃園剪開漁網呼籲退會。有人動搖，你把證據卡攤開：條文呢？還沒追認，就還沒定案。", "公告欄前的人慢慢散了，每個人心裡都多了一點底。代表、會員大會、解任——原來這些詞，都跟自己有關。"],
		"C01-1": ["你看著清單，肩膀鬆了一點。不知道的寫不知道，知道的寫清楚，這就是你們的標準。"],
		"C03-1": ["阿哲笑著揉眼睛。團隊不是誰撐最久，是誰累了有人接。接住了，他那天才到得了場。"],
		"C04-1": ["白板上的小人排成一排。5,576 不是天文數字，是一個一個同事加起來的結果。"],
		"C05-1": ["代表選舉的爭議寫清楚：9 月截止報名、實名 LINE 看政見、投票排擠夜班。障礙寫出來，大家才知道要繞哪條路。", "你按下發布前又看了一遍。每一句都有來源，每個未知都標明——這樣，別人才敢把話傳下去。"]
	};
	const QUEST_BRIDGES = {
		B01: "我們忍的，到底換來什麼？接下來，10/21 中午，答案以最難看的方式出現。",
		B02: "條文看不到、罷工權沒了。大家開始集結——8,817 人連署，你也把問題問出口。",
		B03: "集結之後是打壓：刪文、截圖、約談，還有門口那個厚信封。",
		B04: "你不是一個人。第二章結束，接下來是風向——學看標籤、檢舉洗版，再把同事一個一個找回來。",
		A01: "風向很亂：撤資傳聞、名嘴警告、「不爽不要做」。上班路上，小林還在等一個答案。",
		A02: "上午的工作做完，午餐時間——小安和志豪的顧慮，才是今天的重點。",
		A03: "午餐聽完兩個人的怕。下午，意向投票的結果讓人心灰意冷。",
		A04: "不同意的人這麼多，站出來的人這麼少。傍晚公告欄前，12/17 的突襲又讓風向再亂。",
		A05: "動搖的人穩住了。夜晚的后里廣場，摩天輪下，委託書一疊——1/10 前夕。",
		C01: "清單列好了。接下來，把文件一類一類分清楚。",
		C02: "文件分好了，人卻快撐不住了。先去看看阿哲和小芸。",
		C03: "夥伴接住了。接下來站到白板前，把成會人數算給大家看。",
		C04: "數字算清楚了。最後把資訊寫得白話，讓人看得懂。",
		C05: "話說清楚了。夜深了，先休息，明天繼續。"
	};

	// ===== Cinematic CG sequences for key beats =====
	// Layered composition (foreground silhouettes / midground light /
	// background gradient), one memorable detail shot per scene, date
	// cards on black for the closed-door days. DOM/CSS only: no extra
	// assets, phone stays smooth. Tap to advance; dialogue follows.
	const CG_SEQUENCES = {
		"B01-1": [
			{ theme: "memory", kicker: "序章・共體時艱", stat: "2023", statSub: "景氣谷底 · 大家忍了",
				title: "冷掉的便當，和一句共體時艱",
				body: "裁員的消息一波一波，餐廳的燈還是亮著。大家把話吞回去，先把產線顧好。",
				detail: "細節鏡頭：便當涼了，筷子停在半空；隔壁桌的笑話講到一半，沒人接。" },
			{ theme: "memory", kicker: "2025 年 9 月・起點", stat: "1,000 → 10,000+", statSub: "台中會員暴增（依公開報導）",
				title: "四大訴求說明會，入會熱潮",
				body: "說明會擠滿人，會員從一千多暴增上萬。100 萬感謝金公布，大家討論：一次性，還是分潤制度？",
				detail: "細節鏡頭：入會申請表一疊一疊，印章聲此起彼落；有人邊排隊邊問，制度能不能長久。" },
			{ theme: "memory", kicker: "2025・拚出成績", stat: "未達標", statSub: "一句話，打發一整年",
				title: "我們忍的，到底換來什麼？",
				body: "HBM 成績拚出來了，歡呼還沒散，一句未達標下來。心聲浮上來，壓不回去。",
				detail: "細節鏡頭：手機通知特寫，螢幕光映在臉上；嘴角的笑，慢慢收起來。" }
		],
		"B02-1": [
			{ theme: "black", kicker: "閉門協商", stat: "10/19", statSub: "第一天 · 門關上了",
				title: "黑畫面，日期跳轉",
				body: "門外的人什麼都不知道。大家還以為，10/22 才要與資方談判。",
				detail: "細節鏡頭：門縫的光，熄了。" },
			{ theme: "black", kicker: "閉門協商", stat: "10/20", statSub: "第二天 · 沒有消息",
				title: "群組很安靜",
				body: "問的人很多，回答的人沒有。安靜，有時候比吵鬧更讓人不安。",
				detail: "細節鏡頭：手機螢幕亮了又暗，已讀的人越來越多。" },
			{ theme: "black", kicker: "閉門協商", stat: "10/21", statSub: "第三天 · 中午",
				title: "密約簽好了",
				body: "9 名理監事私下與公司、政府簽好（依公開報導）。台中上萬員工與桃園廠，都不知道。",
				detail: "細節鏡頭：黑箱協議鐘的數字，開始跳動。" },
			{ theme: "cafeteria", kicker: "10/21 中午・群組爆炸", stat: "新聞先到", statSub: "會員最後才知道",
				title: "被自己人背叛的感覺，比對公司還強",
				body: "群組訊息一秒一則，公告卻還沒來。大家不是先問數字，是先問：為什麼不是我們先知道？",
				detail: "細節鏡頭：新聞推播壓在群組最上方；有人打了又刪，只剩「……」。" },
			{ theme: "cafeteria", kicker: "10/21 中午・員工餐廳", stat: "沒人歡呼", statSub: "到底簽了什麼？",
				title: "餐盤聲停了兩秒",
				body: "新聞說達成協議。餐廳裡沒有人歡呼，只有錯愕和憤怒：到底簽了什麼？條文呢？",
				detail: "細節鏡頭：湯匙停在半空，湯麵映著天花板的燈；每支手機同時震起來。" },
			{ theme: "slides", kicker: "10/22・全體員工說明會", stat: "392萬 / 596萬", statSub: "公司說法 · 總薪酬試算",
				title: "投影片很亮，但書很小",
				body: "董事長信誓旦旦講解數字。但書：2027 會計年度總薪酬試算，含薪資／分潤／績效／股權／退休提撥／津貼，非全數現金、非保證給付（依新聞查證）。",
				detail: "細節鏡頭：台上講大數字，台下有人低頭按手機算自己那一份；散場後群組 tag 理事長，畫面停在已讀、沒有回覆。" }
		],
		"B03-1": [
			{ theme: "net", kicker: "第二章・集結", stat: "8,817 人", statSub: "跨廠連署 · 10/27 成立大會",
				title: "人站出來了，門卻沒開",
				body: "送件後主管機關已讀不回，破千小時。桃園取得罷工權：罷工投票 99.1% 同意、全體會員 88.3%（依公開報導），與台中形成對比。",
				detail: "細節鏡頭：連署名單一頁一頁，紙邊捲起；已讀不回計時器，還在跑。" }
		],
		"A04-1": [
			{ theme: "vote", kicker: "第四章・動員", stat: "98.2%", statSub: "4,907 票 · 4,822 不同意",
				title: "意向投票低谷，心灰意冷不是歡呼",
				body: "催票多日，出來投票仍不到台中廠會員一半。怕被算計、覺得投了沒用、覺得滿意——沒出來的人，各有各的怕。",
				detail: "細節鏡頭：投票箱旁的椅子空著；心聲浮上來：不同意的人這麼多，為什麼站出來的人這麼少？" }
		],
		"C04-1": [
			{ theme: "vote", kicker: "第四章・動員", stat: "98.2%", statSub: "4,907 票 · 4,822 不同意",
				title: "意向投票低谷",
				body: "出來投票不到會員一半，投的人幾乎全不同意。這不是冷漠，是害怕和無力。",
				detail: "細節鏡頭：白板上的小人，一半是空心的。" }
		],
		"A05-1": [
			{ theme: "net", kicker: "12/18・轉折", stat: "剪開漁網", statSub: "桃園工會呼籲退會",
				title: "低谷之後，有人把網剪開",
				body: "12/17 突襲讓風向再亂；12/18 桃園工會剪開漁網、呼籲退會（依公開報導）。低谷之後，轉折來了。",
				detail: "細節鏡頭：剪刀合上的聲音很輕，網線一根一根鬆開；肩膀，慢慢放下來。" }
		],
		"C05-1": [
			{ theme: "net", kicker: "12/18・轉折", stat: "剪開漁網", statSub: "桃園工會呼籲退會",
				title: "低谷之後的轉折",
				body: "代表選舉爭議、12/17 突襲之後，桃園剪開漁網呼籲退會。話，要說得更清楚。",
				detail: "細節鏡頭：螢幕光映臉，手指停在發布鍵上，深呼吸。" }
		],
		"A06-1": [
			{ theme: "eve", kicker: "結尾・1/10 前夕", stat: "準備出發", statSub: "地點以正式公告為準",
				title: "后里廣場，摩天輪，委託書一疊",
				body: "遠景裡，洲際棒球場的燈亮著——只是遠景。現實地點未定，可能是棒球場或后里馬場，遊戲不寫死，以正式公告為準。",
				detail: "細節鏡頭：委託書紙紋與印章特寫；手機燈一支一支亮起，像星星落在手上。" }
		],
		"C06-1": [
			{ theme: "eve", kicker: "結尾・1/10 前夕", stat: "準備出發", statSub: "地點以正式公告為準",
				title: "委託書一疊，燈一支一支亮",
				body: "遠景的球場燈光只在天邊。地點未定，不寫死；確定的是，明天大家一起出發。",
				detail: "細節鏡頭：文件歸檔，印章壓下去的聲音，很穩。" }
		]
	};
	let cgQueue = [];
	let cgDone = null;
	let cgTimer = 0;
	function showCgSequence(stepId, done) {
		const seq = CG_SEQUENCES[stepId];
		if (!seq || !seq.length) { done(); return; }
		cgQueue = seq.slice();
		cgDone = done;
		modalOpen = true;
		try { musicBeatDip(.4, 5200); } catch {}
		renderCgCard();
	}
	// Scene-specific CG composition: faces, shoulders, hands and props
	// are drawn per beat (briefing rows, cafeteria phones, slides, closed
	// door, ballot box, cut net, distant stadium) instead of one generic
	// silhouette set. Inline SVG keeps it light on phones.
	function cgPerson(x, y, scale, mood, shirt) {
		const mouth = mood === "angry" ? "M-7 10 Q0 5 7 10" : mood === "sad" ? "M-6 11 Q0 7 6 11" : mood === "hope" ? "M-7 8 Q0 14 7 8" : "M-6 10 H6";
		const brow = mood === "angry" ? "M-11 -8 L-3 -5 M11 -8 L3 -5" : "M-11 -7 H-3 M3 -7 H11";
		return `<g transform="translate(${x} ${y}) scale(${scale})">
			<path d="M-34 58 Q-30 24 0 22 Q30 24 34 58 Z" fill="${shirt}"/>
			<path d="M-30 48 Q-48 62 -42 78 M30 48 Q48 62 42 78" stroke="${shirt}" stroke-width="11" fill="none" stroke-linecap="round"/>
			<circle cx="0" cy="0" r="22" fill="#e8b48c"/>
			<path d="M-22 -4 Q-18 -24 0 -24 Q19 -24 22 -4 Q10 -14 -2 -13 Q-15 -12 -22 -4" fill="#20242e"/>
			<path d="${brow}" stroke="#20242e" stroke-width="2.4" stroke-linecap="round"/>
			<circle cx="-7" cy="-1" r="2.2" fill="#20242e"/><circle cx="7" cy="-1" r="2.2" fill="#20242e"/>
			<path d="${mouth}" stroke="#7a3b2e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
		</g>`;
	}
	function cgSceneSvg(card) {
		const key = card.kicker + card.title + card.stat;
		const wrap = (inner) => `<svg viewBox="0 0 520 250" role="img" aria-label="劇情場景">${inner}</svg>`;
		if (/2023|便當/.test(key)) return wrap(`
			<ellipse cx="260" cy="218" rx="190" ry="24" fill="rgba(0,0,0,.45)"/>
			${cgPerson(150,118,1.05,"sad","#33506e")}${cgPerson(370,118,1.05,"sad","#6a4a2e")}
			<rect x="205" y="178" width="110" height="34" rx="8" fill="#f4efe4"/><rect x="214" y="186" width="42" height="18" fill="#e8b64c"/><rect x="264" y="186" width="42" height="18" fill="#7fae6a"/>
			<path d="M300 150 L355 205 M318 142 L368 198" stroke="#c0392b" stroke-width="5" stroke-linecap="round"/>
			<path d="M225 160 q8 -14 0 -26 M260 160 q8 -14 0 -26" stroke="rgba(255,255,255,.35)" stroke-width="4" fill="none"/>`);
		if (/四大訴求|入會/.test(key)) return wrap(`
			<rect x="150" y="28" width="220" height="74" rx="10" fill="#f4efe4"/><text x="260" y="62" text-anchor="middle" font-size="25" font-weight="900" fill="#24304a">四大訴求</text><text x="260" y="88" text-anchor="middle" font-size="15" fill="#8a6420">公式透明 · 制度長久</text>
			${cgPerson(105,150,.92,"hope","#33506e")}${cgPerson(205,158,1,"hope","#7a3b4a")}${cgPerson(315,158,1,"hope","#2e6a4a")}${cgPerson(415,150,.92,"hope","#6a4a2e")}
			<rect x="225" y="205" width="70" height="30" rx="4" fill="#fff"/><circle cx="282" cy="220" r="11" fill="none" stroke="#c0392b" stroke-width="3"/>`);
		if (/未達標/.test(key)) return wrap(`
			${cgPerson(260,112,1.35,"sad","#33506e")}
			<rect x="318" y="118" width="58" height="104" rx="12" fill="#111827" stroke="#f5d78a" stroke-width="3"/>
			<rect x="328" y="138" width="38" height="46" rx="5" fill="#dbeafe"/><text x="347" y="166" text-anchor="middle" font-size="15" font-weight="900" fill="#24304a">未達標</text>
			<circle cx="347" cy="205" r="5" fill="#f5d78a"/>`);
		if (/閉門|黑畫面|群組很安靜|密約/.test(key)) return wrap(`
			<rect x="205" y="22" width="110" height="205" rx="6" fill="#171b26" stroke="#3a4258" stroke-width="4"/>
			<rect x="222" y="42" width="76" height="62" fill="#202635"/><rect x="222" y="122" width="76" height="78" fill="#202635"/>
			<circle cx="296" cy="128" r="6" fill="#f5d78a"/><rect x="252" y="222" width="16" height="5" fill="#f5d78a" opacity=".75"/>
			${cgPerson(105,150,.9,"sad","#33506e")}${cgPerson(415,150,.9,"sad","#6a4a2e")}
			<rect x="78" y="178" width="34" height="58" rx="7" fill="#111827" stroke="#8ff0b2" stroke-width="2"/>`);
		if (/說明會|投影片/.test(key)) return wrap(`
			<rect x="105" y="24" width="310" height="118" rx="12" fill="#eaf3ff"/>
			<text x="260" y="68" text-anchor="middle" font-size="34" font-weight="900" fill="#1450a0">392萬 / 596萬</text>
			<text x="260" y="98" text-anchor="middle" font-size="14" fill="#52627a">總薪酬試算 · 非全數現金 · 非保證給付</text>
			<rect x="150" y="112" width="220" height="8" fill="#b9822e"/>
			${cgPerson(120,178,.88,"angry","#33506e")}${cgPerson(260,186,.95,"sad","#7a3b4a")}${cgPerson(400,178,.88,"angry","#2e6a4a")}
			<rect x="232" y="196" width="36" height="58" rx="7" fill="#111827" stroke="#f5d78a" stroke-width="2"/>`);
		if (/餐廳|沒人歡呼|新聞先到/.test(key)) return wrap(`
			<ellipse cx="260" cy="218" rx="205" ry="25" fill="rgba(0,0,0,.45)"/>
			${cgPerson(115,128,1,"angry","#33506e")}${cgPerson(260,118,1.12,"angry","#7a3b4a")}${cgPerson(405,128,1,"sad","#2e6a4a")}
			<circle cx="185" cy="205" r="27" fill="#f4efe4"/><circle cx="335" cy="205" r="27" fill="#f4efe4"/>
			<rect x="238" y="158" width="44" height="76" rx="9" fill="#111827" stroke="#ff5a50" stroke-width="3"/>
			<text x="260" y="188" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">新聞</text><text x="260" y="208" text-anchor="middle" font-size="11" fill="#f5d78a">條文呢？</text>`);
		if (/連署|8,817/.test(key)) return wrap(`
			<rect x="175" y="42" width="170" height="150" rx="8" fill="#f4efe4" transform="rotate(-3 260 117)"/>
			${[0,1,2,3,4].map((i)=>`<path d="M200 ${78+i*20} H322" stroke="#9aa6ba" stroke-width="4" stroke-linecap="round"/>`).join("")}
			<circle cx="318" cy="176" r="17" fill="none" stroke="#c0392b" stroke-width="4"/>
			${cgPerson(95,150,.92,"hope","#33506e")}${cgPerson(425,150,.92,"sad","#6a4a2e")}
			<circle cx="425" cy="62" r="30" fill="#111827" stroke="#f5d78a" stroke-width="3"/><path d="M425 42 V62 L440 72" stroke="#f5d78a" stroke-width="4" fill="none"/>`);
		if (/投票|98.2/.test(key)) return wrap(`
			<rect x="205" y="118" width="110" height="92" rx="10" fill="#24304a" stroke="#f5d78a" stroke-width="3"/>
			<rect x="232" y="104" width="56" height="10" rx="5" fill="#0d1018"/><rect x="242" y="70" width="36" height="42" fill="#fff" transform="rotate(6 260 91)"/>
			${cgPerson(105,142,.95,"sad","#33506e")}
			<g stroke="#8a93ad" stroke-width="7" stroke-linecap="round"><path d="M382 150 V205 M382 178 H438 M438 178 V205 M382 205 H438"/></g>
			<text x="410" y="132" text-anchor="middle" font-size="15" fill="#dbeafe">空椅子</text>`);
		if (/漁網|剪開/.test(key)) return wrap(`
			<g stroke="rgba(190,255,230,.78)" stroke-width="3">${[0,1,2,3,4,5].map((i)=>`<path d="M80 ${55+i*28} Q260 ${30+i*34} 440 ${55+i*28}"/>`).join("")}${[0,1,2,3,4,5,6].map((i)=>`<path d="M${95+i*55} 42 Q${75+i*58} 130 ${95+i*55} 218"/>`).join("")}</g>
			<path d="M250 92 L330 168 M330 92 L250 168" stroke="#f4efe4" stroke-width="9" stroke-linecap="round"/>
			<circle cx="238" cy="82" r="17" fill="none" stroke="#f5d78a" stroke-width="6"/><circle cx="342" cy="82" r="17" fill="none" stroke="#f5d78a" stroke-width="6"/>
			${cgPerson(260,178,.82,"hope","#2e6a4a")}`);
		if (/前夕|摩天輪|委託書一疊/.test(key)) return wrap(`
			<circle cx="410" cy="78" r="52" fill="none" stroke="#f5d78a" stroke-width="4"/>
			${[0,45,90,135].map((a)=>`<path d="M410 78 L${410+52*Math.cos(a*Math.PI/180)} ${78+52*Math.sin(a*Math.PI/180)} M410 78 L${410-52*Math.cos(a*Math.PI/180)} ${78-52*Math.sin(a*Math.PI/180)}" stroke="#f5d78a" stroke-width="2"/>`).join("")}
			<path d="M35 150 Q120 118 205 150 L195 176 H48 Z" fill="#1c2c58"/><rect x="70" y="132" width="100" height="8" fill="#f5d78a" opacity=".8"/>
			<text x="120" y="198" text-anchor="middle" font-size="13" fill="#dbeafe">遠景球場 · 地點未定</text>
			${cgPerson(245,158,.95,"hope","#33506e")}${cgPerson(345,158,.95,"hope","#7a3b4a")}
			<rect x="205" y="202" width="110" height="28" rx="4" fill="#f4efe4"/><circle cx="298" cy="216" r="10" fill="none" stroke="#c0392b" stroke-width="3"/>
			<circle cx="190" cy="150" r="7" fill="#fff3cf"/><circle cx="405" cy="150" r="7" fill="#fff3cf"/>`);
		return wrap(`${cgPerson(180,135,1,"sad","#33506e")}${cgPerson(340,135,1,"hope","#2e6a4a")}`);
	}
	function renderCgCard() {
		const ov = $("#cg-overlay");
		const card = cgQueue[0];
		if (!card) {
			ov.classList.add("hidden");
			const done = cgDone; cgDone = null;
			if (done) done();
			return;
		}
		ov.className = "cg-theme-" + card.theme;
		const sceneEl = $("#cg-scene");
		if (sceneEl) sceneEl.innerHTML = cgSceneSvg(card);
		$("#cg-kicker").textContent = card.kicker;
		$("#cg-title").textContent = card.title;
		$("#cg-body").textContent = card.body;
		$("#cg-detail").textContent = card.detail;
		$("#cg-stat").innerHTML = `${esc(card.stat)}<small>${esc(card.statSub || "")}</small>`;
		const total = (CG_SEQUENCES[currentStep()?.id] || []).length;
		$("#cg-dots").textContent = "●".repeat(total - cgQueue.length + 1) + "○".repeat(Math.max(0, cgQueue.length - 1));
		ov.classList.remove("hidden");
		sfx("paper");
		// Key-moment staging plays itself; tap / Enter only fast-forwards.
		clearTimeout(cgTimer);
		cgTimer = setTimeout(advanceCg, settings.reduceMotion ? 6500 : 4300);
	}
	function advanceCg() {
		clearTimeout(cgTimer);
		if (!cgQueue.length) return;
		cgQueue.shift();
		sfx("click");
		renderCgCard();
	}
	$("#cg-overlay")?.addEventListener("click", advanceCg);
	addEventListener("keydown", (e) => {
		if (cgQueue.length && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); advanceCg(); }
		if (e.key === "Escape" && !$("#debate").classList.contains("hidden")) closeDebate();
		if (!$("#debate").classList.contains("hidden") && ["1", "2", "3"].includes(e.key)) {
			$("#debate-options")?.querySelectorAll("button")[Number(e.key) - 1]?.click();
		}
	});
	function runStep(step) {
		ensureSystems(state);
		const cgKey = state.route + ":" + step.id;
		if (CG_SEQUENCES[step.id] && !state.cgSeen[cgKey]) {
			state.cgSeen[cgKey] = true;
			save();
			showCgSequence(step.id, () => runStep(step));
			return;
		}
		stopInnerVoice();
		const quest = currentQuest();
		(step.unlockLaw ?? []).forEach((id) => {
			if (!state.unlockedLaw.includes(id)) state.unlockedLaw.push(id);
		});
		openDialogueCard(`${quest.id} ${quest.title} — ${step.title}`, "");
		if (["A04-1", "C01-1", "A01-1", "B01-1", "B03-1", "B04-2"].includes(step.id)) phoneBuzz(step.id);
		frameDialogue(STEP_FRAME[step.id] || "solo");
		const script = SCRIPT[step.id];
		// Scene intro lives in the HUD objective + CG; bridges become
		// group-message ticker lines after the step. Dialogue stays short.
		const lines = script ? script.lines : step.body.map((p) => ["", p, null]);
		playLines(lines, () => {
			$("#dialogue-progress").textContent = "";
			$("#btn-tts").classList.add("hidden");
			$("#dialogue-body").innerHTML = `<p class="line-narration">你怎麼做？</p>`;
			$("#dialogue-choices").innerHTML = "";
			(step.choices ?? [{ label: "繼續", response: "" }]).forEach((c, ci) => addChoiceBtn(c.label, () => {
				const before = { ...state.stats };
				const relBefore = { ...state.relations };
				applyChoice(c);
				const changes = [];
				Object.keys(state.stats).forEach((k) => {
					const d = state.stats[k] - before[k];
					if (d) changes.push(`${STAT_LABELS[k]} ${d > 0 ? "+" : ""}${d}`);
				});
				Object.keys(state.relations).forEach((k) => {
					const d = state.relations[k] - (relBefore[k] ?? 0);
					if (d) {
						const npc = NPCS.find((n) => n.id === k);
						changes.push(`${npc ? npc.name : k}信任 ${d > 0 ? "+" : ""}${d}`);
					}
				});
				if (changes.length) toast(changes.join("　"), 2500);
				state.log.push(`${step.id}：${c.label}`);
				const resp = script && script.resp[ci] ? script.resp[ci] : (c.response ? [["", c.response, null]] : []);
				if (resp.length) playLines(resp, () => finishStep(step));
				else finishStep(step);
			}));
		});
		refreshHud();
	}
	function chapterFade() {
		const fade = document.getElementById("fade");
		if (fade && !settings.reduceMotion) {
			fade.style.opacity = "1";
			requestAnimationFrame(() => {
				fade.style.opacity = "0";
			});
		}
	}
	function finishStep(step) {
		closeDialogue();
		(STORY_BRIDGES[step.id] || []).slice(0, 1).forEach((t) => envTickerPush(t.split("。")[0] + "。"));
		{
			const pushes = {
				"B01-1": ["連合報（虛構）", "四大訴求說明會擠滿人，100 萬感謝金：一次性，還是分潤制度？"],
				"B02-1": ["自遊時報（虛構）", "勞資達成協議，完整條文未公開。新聞先到，會員最後才知道。"],
				"B03-1": ["三粒新聞（虛構）", "留言區一面倒，疑似洗版。辯論對峙解鎖，新聞留言也能檢舉洗版，先學看標籤。"],
				"B02-3": ["連合報（虛構）", "「近日說明」第 59 天，會員還在等條文。留言區開始出現重複留言。"],
				"B04-2": ["鏡面週刊（虛構）", "黑箱協議鐘第 59 天：委託書一張一張放到桌上。"],
				"A04-1": ["TV不S（虛構）", "專家：還沒追認，就還沒定案。留言區洗版，疑似網軍標籤看這裡。"],
				"C04-1": ["一踢today（虛構）", "快訊／1/10 台中工會臨時會員大會出席意向調查持續統計中。"]
			};
			const push = pushes[step.id];
			if (push && !state.notified["news-" + step.id]) {
				state.notified["news-" + step.id] = true;
				setTimeout(() => phoneNotify(push[0], push[1], { app: "news", unreadId: "push-" + step.id }), 1800);
			}
		}
		if (step.id === "A03-1") { state.mobilize.heard.an = true; }
		if (step.id === "A03-2") { state.mobilize.heard.hao = true; }
		if (step.id === "B01-1") { gainEvidence("screenshot"); gainEvidence("blackbox"); }
		if (step.id === "B02-1" || step.id === "B02-2") gainEvidence("notice");
		if (step.id === "B03-1" && !state.debate.done) {
			const tryDebate = (n) => setTimeout(() => {
				if (!playing || state.debate.done) return;
				if (!isDialogueOpen() && !phoneExpanded() && $("#settle-overlay").classList.contains("hidden")) startDebate();
				else if (n < 6) tryDebate(n + 1);
			}, 1100);
			tryDebate(0);
		}
		save();
		const quest = currentQuest();
		let finishedQuest = null;
		state.stepIdx++;
		if (state.stepIdx >= quest.steps.length) {
			finishedQuest = quest;
			state.questIdx++;
			state.stepIdx = 0;
			const completeGame = () => {
				state.completed = true;
				state.blackboxDone = true;
				state.questIdx = QUESTS[state.route].length - 1;
				save();
				refreshHud();
				openSummary();
			};
			if (quest.id === "B04") {
				state.blackboxDone = true;
				if (state.legacyOrder) {
					// Old-order save: the route was already finished before the prologue.
					completeGame();
					return;
				}
				// Prologue done: wake up at home for Chapter 1 (A: morning, C: 1 a.m.).
				state.clockMin = state.route === "A" ? 420 : 60;
				state.energy = state.route === "A" ? 80 : 55;
				player.pos.set(-34, 0, 5.2);
				player.heading = Math.PI;
				camYaw = Math.PI;
				tapTarget = null;
				chapterFade();
				toast((state.route === "A" ? "第二章結束：你不是一個人。\n第三章・風向——隔天清晨，留言洗版先炸了，群組跟著炸。" : "第二章結束：你不是一個人。\n第三章・風向——凌晨一點，洗版留言還沒停。") +
					"\n🎯 通關目標：說服 6 位同事出席或委託，迎接 1/10。先學看疑似網軍標籤、檢舉洗版，路上靠近同事就能聽心聲、說服他。", 7600);
				sfx("quest");
			} else if (state.questIdx >= QUESTS[state.route].length) {
				if (state.legacyOrder && !state.blackboxDone) {
					// Old-order save mid-route: black-box chapter still comes after.
					state.questIdx = 0;
					state.clockMin = 720;
					player.pos.set(-.9, 0, 3.4);
					player.heading = Math.PI;
					camYaw = Math.PI;
					tapTarget = null;
					chapterFade();
					toast("動員告一段落。\n接著回到起點：2023 年，我們忍了的那一年。", 5600);
					sfx("quest");
				} else {
					completeGame();
					return;
				}
			} else {
				const beat = currentBeat();
				toast(`🗓️ 第 ${currentBeatIdx() + 1} 段・${beat.date}｜${beat.title}\n${beat.climax}。新功能：${beat.unlocks.join("、")}。\n累了可以：${beat.breath}。主線照左上提示條走，支線自由。`, 7600);
				sfx("quest");
			}
		}
		if (step.openPhone) openPhone(step.openPhone);
		save();
		refreshHud();
		if (finishedQuest && !state.completed) setTimeout(() => showChapterSettlement(finishedQuest), 650);
	}

	// Shop life: buying, the notice board, breakfast, bubble tea.
	// Small money/energy effects; the point is a place with a purpose.
	let clerkChatIdx = 0;
	function shopDialogue(title, speaker, lines, choices) {
		stopInnerVoice();
		openDialogueCard(title, speaker);
		frameDialogue("solo");
		playLines(lines, () => {
			$("#dialogue-progress").textContent = "";
			$("#btn-tts").classList.add("hidden");
			$("#dialogue-body").innerHTML = `<p class="line-narration">你怎麼做？</p>`;
			$("#dialogue-choices").innerHTML = "";
			choices.forEach(([label, fn]) => addChoiceBtn(label, fn));
		});
	}
	function buyItem(name, price, energy, line, itemKey) {
		if (state.money < price) {
			toast(`錢不夠了（錢包餘額 NT$ ${state.money.toLocaleString()}）。先看看就好。`, 2800);
			closeDialogue();
			return;
		}
		state.money -= price;
		state.clockMin += 6;
		if (itemKey) {
			state.items[itemKey] = (state.items[itemKey] || 0) + 1;
			save(); refreshHud();
			sfx("quest");
			try { navigator.vibrate?.([16, 40, 16]); } catch {}
			closeDialogue();
			toast(`${name} NT$ ${price} · 放進背包了。👛 餘額 NT$ ${state.money.toLocaleString()}`, 3400);
			return;
		}
		state.energy = clampStat(state.energy + energy);
		save(); refreshHud();
		sfx("quest");
		try { navigator.vibrate?.([16, 40, 16]); } catch {}
		closeDialogue();
		toast(`${name} NT$ ${price} · ${line} 👛 餘額 NT$ ${state.money.toLocaleString()}`, 3200);
	}

	// Convenience-store basket: pick quantities, see the total and the
	// wallet balance before paying; insufficient funds are explained.
	const STORE_ITEMS = [
		{ key: "coffee", ico: "☕", name: "咖啡", price: 45, desc: "熱的，腦袋慢慢開機。請同事或自己喝" },
		{ key: "onigiri", ico: "🍙", name: "御飯糰", price: 35, desc: "先吃飽，再想" },
		{ key: "egg", ico: "🥚", name: "茶葉蛋", price: 15, desc: "滷得很入味，夜班救星" },
		{ key: "tea", ico: "🧋", name: "瓶裝奶茶", price: 30, desc: "冰的，半糖的甜" },
		{ key: "decorPoster", ico: "🖼️", name: "宿舍海報", price: 150, desc: "「條文呢？我們自己印」貼在宿舍牆上", decor: "poster" },
		{ key: "decorLamp", ico: "🛋️", name: "宿舍檯燈", price: 450, desc: "暖黃的光，夜裡看文件不傷眼", decor: "lamp" },
		{ key: "decorPlant", ico: "🪴", name: "宿舍盆栽", price: 300, desc: "綠綠的，提醒自己日子會長回來", decor: "plant" }
	];
	function renderStoreBasket() {
		$("#dialogue-progress").textContent = "";
		$("#btn-tts").classList.add("hidden");
		const qty = { coffee: 0, onigiri: 0, egg: 0, tea: 0, decorPoster: 0, decorLamp: 0, decorPlant: 0 };
		const body = $("#dialogue-body");
		const choices = $("#dialogue-choices");
		const total = () => STORE_ITEMS.reduce((sum, it) => sum + it.price * qty[it.key], 0);
		const count = () => STORE_ITEMS.reduce((sum, it) => sum + qty[it.key], 0);
		function draw() {
			const t = total(), lack = t - state.money;
			body.innerHTML = `<div class="basket-head"><span>🧺 購物籃（一次買多個）</span>
				<span class="basket-wallet">👛 餘額 NT$ ${state.money.toLocaleString()}</span></div>` +
				STORE_ITEMS.map((it) => `<div class="basket-row">
					<span class="basket-main"><b>${it.ico} ${it.name}</b> NT$ ${it.price}
					<small>${it.desc} · ${it.decor ? (funState().decor[it.decor] ? "宿舍已布置 ✓" : "布置到宿舍") : "背包已有 " + (state.items[it.key] || 0)}</small></span>
					<span class="basket-qty">
						<button type="button" data-basket="-1:${it.key}" ${qty[it.key] ? "" : "disabled"} aria-label="少買一個${it.name}">−</button>
						<b>${qty[it.key]}</b>
						<button type="button" data-basket="1:${it.key}" ${qty[it.key] >= (it.decor ? 1 : 9) || (it.decor && funState().decor[it.decor]) ? "disabled" : ""} aria-label="多買一個${it.name}">＋</button>
					</span>
					<span class="basket-sub">${qty[it.key] ? "NT$ " + (it.price * qty[it.key]).toLocaleString() : "—"}</span>
				</div>`).join("") +
				`<div class="basket-total"><span>結帳總額（${count()} 件）</span><span>NT$ ${t.toLocaleString()}</span></div>
				<div class="basket-warn">${lack > 0 ? `錢不夠，還差 NT$ ${lack.toLocaleString()}——少拿一點，或先逛逛就好。` : t ? `結帳後餘額 NT$ ${(state.money - t).toLocaleString()}` : "按 ＋ 把東西放進籃子。"}</div>`;
			body.querySelectorAll("[data-basket]").forEach((btn) => btn.addEventListener("click", () => {
				const [d, key] = btn.dataset.basket.split(":");
				const cap = STORE_ITEMS.find((x) => x.key === key)?.decor ? 1 : 9;
				qty[key] = Math.max(0, Math.min(cap, qty[key] + Number(d)));
				sfx("click"); draw();
			}));
			choices.innerHTML = "";
			const pay = addChoiceBtn(t ? `🧾 結帳 NT$ ${t.toLocaleString()}（${count()} 件）` : "🧾 結帳（籃子是空的）", () => {
				if (!t) { toast("籃子是空的，先按 ＋ 選東西。", 2200); return; }
				if (t > state.money) { toast(`錢不夠，還差 NT$ ${(t - state.money).toLocaleString()}（餘額 NT$ ${state.money.toLocaleString()}）。`, 3000); return; }
				state.money -= t;
				const bought = STORE_ITEMS.filter((it) => qty[it.key])
					.map((it) => { if (it.decor) funState().decor[it.decor] = 1; else state.items[it.key] = (state.items[it.key] || 0) + qty[it.key]; return `${it.ico}${it.name}×${qty[it.key]}`; });
				applyDecorVisibility();
				state.clockMin += 6;
				save(); refreshHud(); sfx("quest");
				try { navigator.vibrate?.([16, 40, 16]); } catch {}
				body.innerHTML = `<p class="line-narration">小琪刷完條碼，把東西裝袋：「${bought.join("、")}，總共 NT$ ${t.toLocaleString()}。謝謝光臨，路上小心。」</p>
					<div class="basket-total"><span>👛 錢包餘額</span><span>NT$ ${state.money.toLocaleString()}</span></div>
					<p style="opacity:.85;font-size:.92em">吃的放進背包，宿舍布置回家就看得到。請同事或自己吃都可以。</p>`;
				choices.innerHTML = "";
				addChoiceBtn("🧺 再買一點", () => renderStoreBasket());
				addChoiceBtn("看看公告欄", () => { closeDialogue(); shopInteract("storeBoard"); });
				addChoiceBtn("離開便利商店", () => closeDialogue());
			});
			pay.disabled = !t || t > state.money;
			addChoiceBtn("看看公告欄", () => { closeDialogue(); shopInteract("storeBoard"); });
			addChoiceBtn("只是逛逛", () => closeDialogue());
		}
		draw();
	}

	function nightSnack(name, price, energy, line) {
		if (state.money < price) { toast(`錢不夠（NT$${price}，餘額 NT$ ${state.money.toLocaleString()}）。阿伯說下次再來。`, 3000); closeDialogue(); return; }
		state.money -= price;
		state.energy = clampStat(state.energy + energy);
		state.stats.solidarity = clampStat(state.stats.solidarity + 1);
		state.clockMin += 12;
		save(); refreshHud(); sfx("quest");
		closeDialogue();
		playHeroAction(name === "冬瓜茶" ? "drink" : "eat", 3.2);
		envTickerPush("夜市阿伯：「少年欸，加油啦。」——心情好一點了。");
		toast(`🌙 ${name} NT$${price} · ${line}（精力 +${energy}）👛 餘額 NT$ ${state.money.toLocaleString()}`, 4600);
	}
	function donate(amount) {
		if (state.money < amount) { toast(`錢不夠捐 NT$${amount.toLocaleString()}（餘額 NT$ ${state.money.toLocaleString()}）。心意到就好，量力而為。`, 3400); return; }
		const f = funState();
		state.money -= amount;
		f.donated = (f.donated || 0) + amount;
		const bonus = Math.round(amount / 10);
		f.donateBonus = (f.donateBonus || 0) + bonus;
		state.clockMin += 5;
		save(); refreshHud(); sfx("quest");
		try { navigator.vibrate?.([20, 50, 20]); } catch {}
		closeDialogue();
		playHeroAction("bend", 1.6);
		pulseObject(decorProps._donBox);
		reactNpc("wu", "bow"); reactNpc("cf", "surprise");
		envTickerPush(`群組：「有人捐了 NT$${amount.toLocaleString()} 印文宣，謝謝你。」——動員 +${bonus}`);
		toast(`💛 捐出 NT$${amount.toLocaleString()}，文宣印好了，動員 +${bonus}（目前 ${mobilizeCount().toLocaleString()}）。👛 餘額 NT$ ${state.money.toLocaleString()}`, 4600);
	}
	function shopInteract(id) {
		if (modalOpen) return;
		if (id === "clerk") {
			const chats = [
				"夜班下班的人都這個時間來買咖啡。摩天輪昨晚亮到很晚，你有看到嗎？",
				"公告欄那張 1/10 的海報，是同事拜託我貼的。條文的事，我也只看到新聞。",
				"后里風大，騎車小心。火炎山今天很紅，應該快變天了。"
			];
			const chat = chats[clerkChatIdx++ % chats.length];
			stopInnerVoice();
			openDialogueCard("微光便利商店", "店員小琪");
			frameDialogue("solo");
			playLines([["", `門鈴響。冰箱嗡嗡的，咖啡香混著關東煮味。小琪抬頭：「歡迎光臨。${chat}」`, null]],
				() => renderStoreBasket());
		} else if (id === "storeBoard") {
			gainFragment("store"); gainMeme("banana");
			gainEvidence("notice");
			if (!state.items.stickerBoard) { state.items.stickerBoard = 1; state.items.stickers++; save(); toast("🏷️ 工會貼紙 +1（背包）", 2600); }
			shopDialogue("便利商店公告欄", "", [
				["", "海報貼歪了：「1/10 台中工會臨時會員大會——讓我們拿回工會主控權。」", null],
				["", "旁邊小紙：「近日說明。」已經近日很久了。能出席請出席，不能出席請書面委託。", null]
			], [
				["打開手機行動清單", () => { closeDialogue(); openPhone("action"); }],
				["記下了", () => closeDialogue()]
			]);
		} else if (id === "storeSeat") {
			shopDialogue("窗邊座位", "", [
				["", "窗邊看機車一台一台過去。手機震了，先把咖啡喝完。", null]
			], [["休息一下（精力 +4）", () => { state.energy = clampStat(state.energy + 4); state.clockMin += 10; save(); refreshHud(); closeDialogue(); toast("坐了一下，肩膀鬆開了。", 2500); }],
				["起身", () => closeDialogue()]]);
		} else if (id === "auntie") {
			gainFragment("breakfast");
			shopDialogue("阿姨早餐", "早餐店阿姨", [
				["", "鐵板滋滋響。阿姨：「少年欸，先吃飽啦。人要吃飽，才有力氣講話。」", null]
			], [
				["蛋餅＋豆漿 NT$ 55", () => buyItem("蛋餅＋豆漿", 55, 14, "阿姨多給你一匙辣醬。")],
				["蘿蔔糕 NT$ 40", () => buyItem("蘿蔔糕", 40, 11, "外酥內軟，蒜蓉醬油自己加。")],
				["跟阿姨聊后里", () => {
					closeDialogue();
					toast("阿姨說：假日去后豐鐵馬道騎車，九號隧道口很涼。", 3200);
				}],
				["先不用，謝謝阿姨", () => closeDialogue()]
			]);

		} else if (id === "relayDesk") {
			if (relayFinish()) return;
			const r = funState().relay;
			shopDialogue("委託書桌", "", [
				["", r.active ? `接龍進行中：已簽 ${r.done.length}／4，下一站${relayNext() === "desk" ? "就是這裡" : "是" + NPCS.find((n) => n.id === relayNext()).name}。` : "廣場桌上疊著委託書，紙邊被風掀起一角。夜班同事的接龍，從這裡開始、也回到這裡。", null]
			], [
				[beatUnlocked("relay") ? "🌙 規劃夜班委託書接龍" : "🌙 夜班委託書接龍（還沒走到那一段）", () => { closeDialogue(); startRelayPlanning([]); }],
				["看看就好", () => closeDialogue()]
			]);
		} else if (id === "oldLot") {
			shopDialogue("夜班小公園", "", [
				["", "原便利商店搬到員工餐廳對面了，這裡變成夜班小公園：長椅、盆栽、一張遷移公告。", null],
				["", "夜班下班的人坐在這裡吃飯糰，看天慢慢亮。休息一下，也是把事情做完的一部分。", null]
			], [["坐一下（精力 +5）", () => { state.energy = clampStat(state.energy + 5); state.clockMin += 10; save(); refreshHud(); closeDialogue(); toast("坐了一下，肩膀鬆開了。便利商店在餐廳對面，過斑馬線就到。", 3400); }],
				["起身", () => closeDialogue()]]);
		} else if (id === "eggFerris" || id === "eggStable" || id === "eggChimney") {
			const EGGS = {
				eggFerris: ["🎡 摩天輪觀景點", "望遠鏡裡，摩天輪慢慢轉，車廂一格一格亮。夜班下班的同事說：「等 1/10 過了，帶小孩來坐一次。」", "有些約定，要先把會開成。"],
				eggStable: ["🐴 馬場紅磚牆", "紅磚馬廄的牆被夕陽曬得發燙，乾草垛旁有馬蹄鐵的印子。后里馬場是大家假日散步的地方。", "1/10 地點還沒定——棒球場還是馬場，等正式公告。委託書先寫好。"],
				eggChimney: ["🏭 糖廠煙囪觀景點", "舊鐵軌旁，月眉糖廠的煙囪在遠方站著。老同事說，以前甘蔗車一台一台進來，甜味飄到廠門口。", "后里的甜，是很多人一輩子的日常。我們守的，也是日常。"]
			};
			const [title, line1, line2] = EGGS[id];
			const f = funState();
			if (!f.eggs.includes(id)) { f.eggs.push(id); save(); }
			gainFragment(id); checkAchievements();
			shopDialogue(title, "", [["", line1, null], ["", line2, null]],
				[["拍下來存進相簿", () => { closeDialogue(); toast(`📷 ${title} 已存進相簿。彩蛋 ${f.eggs.length}／3。`, 3200); }],
				 ["站一下就好（精力 +3）", () => { state.energy = clampStat(state.energy + 3); save(); refreshHud(); closeDialogue(); }]]);
		} else if (id === "cafeChair") {
			// south chair of the east round table: sit facing north across
			// the table (toward 志豪), backrest behind, camera over the
			// shoulder so the tray and the eating pose are in view.
			// Stays seated until the player moves, like the dorm bed.
			player.pos.set(2.2, 0, 5.02); player.heading = Math.PI; camYaw = Math.PI;
			tapTarget = null; tapPath = []; pendingInteract = null;
			player.moving = false; player.speedNow = 0;
			playHeroAction("sitEat", 9999);
			reactNpc("hao", "nod"); reactNpc("an", "wave");
			state.energy = clampStat(state.energy + 3); state.clockMin += 8;
			save(); refreshHud(); sfx("paper");
			const lines = [
				"坐下來，托盤推近一點。隔壁桌在聊 1/10，聲音壓得很低，但每個人都在聽。",
				"湯還是熱的。志豪把手機轉過來：「你看，群組又有人問條文了。」",
				"小安把多買的茶葉蛋推過來：「吃啦，先吃飽，才有力氣想事情。」"
			];
			toast("🪑 " + lines[Math.floor(Math.random() * lines.length)] + "（精力 +3，移動就起身）", 4200);
		} else if (id === "waterDispenser") {
			playHeroAction("reach", 1.8); sfx("tick");
			pulseObject(decorProps._faucet);
			setTimeout(() => { playHeroAction("drink", 1.8); sfx("sent"); }, 1500);
			state.energy = clampStat(state.energy + 2); save(); refreshHud();
			toast("💧 裝滿水，喝一大口。冰的，腦袋醒了一點。（精力 +2）", 3000);
		} else if (id === "vending") {
			if (state.money < 25) { toast(`錢不夠投販賣機（NT$25，餘額 NT$ ${state.money.toLocaleString()}）。`, 2800); return; }
			playHeroAction("coinBend", 2.2); sfx("tick");
			pulseObject(decorProps._vend);
			state.money -= 25; state.items.tea = (state.items.tea || 0) + 1; state.clockMin += 3;
			save(); refreshHud();
			setTimeout(() => sfx("thud"), 1100);
			toast(`🥤 喀啦，瓶裝奶茶掉下來了。彎腰撿起，放進背包。👛 餘額 NT$ ${state.money.toLocaleString()}`, 3600);
		} else if (id === "boardDetail") {
			playHeroAction("reach", 1.6); sfx("paper");
			const notes = [
				"公告欄細看：「近日說明」那張紙邊緣捲起來了。有人用鉛筆在旁邊寫——「近日是哪一日？」",
				"公告欄細看：1/10 海報下面貼著小紙條「不能出席，記得寫委託書」。字跡不只一種。",
				"公告欄細看：舊的共體時艱標語還在，旁邊多了新的——「還沒追認，就是還沒定案。」"
			];
			toast("📋 " + notes[Math.floor(Math.random() * notes.length)], 4400);
			if (Math.random() < .3) { state.stats.solidarity = clampStat(state.stats.solidarity + 1); save(); refreshHud(); }
		} else if (id === "windowFerris") {
			playHeroAction("reach", 2); 
			reactNpc("an", "nod");
			const lines = [
				"窗外，后里摩天輪慢慢轉。車廂一格一格亮，像有人把微光掛上去。",
				"玻璃上有霧氣，你用手指寫了「1/10」，又慢慢擦掉。日子會到的。",
				"看著摩天輪想：等這件事過了，要帶家人去坐一次，什麼都不用想。"
			];
			toast("🎡 " + lines[Math.floor(Math.random() * lines.length)], 4200);
			state.energy = clampStat(state.energy + 2); save(); refreshHud();
		} else if (id === "dormBed") {
			player.pos.set(ZONE_X.home - 4.5, 0, -5.3); player.heading = 0;
			playHeroAction("lie", 9999);
			state.energy = clampStat(state.energy + 14); state.clockMin += 40;
			save(); refreshHud(); sfx("sent");
			toast("🛏️ 躺下來，盯著天花板。手機放遠一點，睡四十分鐘。（精力 +14，移動就起床）", 4200);
		} else if (id === "elevator") {
			playHeroAction("press", 1.4); sfx("tick");
			pulseObject(decorProps._elevBtn);
			setTimeout(() => {
				sfx("notify");
				if (decorProps._elevL) decorProps._elevL.position.x -= .62;
				if (decorProps._elevR) decorProps._elevR.position.x += .62;
				toast("🛗 叮——電梯來了。門開了，又慢慢關上。走樓梯吧，順便想事情。", 3600);
				setTimeout(() => {
					if (decorProps._elevL) decorProps._elevL.position.x += .62;
					if (decorProps._elevR) decorProps._elevR.position.x -= .62;
				}, 2600);
			}, 1300);
		} else if (id === "dormSink") {
			playHeroAction("wash", 2.6); sfx("sent");
			pulseObject(decorProps._faucet);
			state.energy = clampStat(state.energy + 3); save(); refreshHud();
			toast("🚰 洗把臉，水很涼。鏡子裡的人看起來，比較像要去把事情做完的人了。（精力 +3）", 3800);
		} else if (id === "nightMarket") {
			shopDialogue("🌙 夜市小吃攤", "攤主阿伯", [
				["", "油鍋滋滋響，九層塔香飄過來。阿伯：「少年欸，剛下班喔？吃點熱的啦，心情會好。」", null]
			], [
				["鹽酥雞 NT$ 80（現吃）", () => nightSnack("鹽酥雞", 80, 9, "外酥內嫩，九層塔是靈魂。阿伯多塞了兩塊甜不辣。")],
				["地瓜球 NT$ 50（現吃）", () => nightSnack("地瓜球", 50, 6, "QQ 的，邊走邊吃。夜市的燈一盞一盞，像地上的星星。")],
				["冬瓜茶 NT$ 35（現喝）", () => nightSnack("冬瓜茶", 35, 5, "甜甜涼涼。阿伯說他女兒也在園區上班：「你們辛苦啦。」")],
				["先逛逛", () => closeDialogue()]
			]);
		} else if (id === "donateBox") {
			const f = funState();
			shopDialogue("💛 自救會捐款箱", "", [
				["", `箱子上貼著：「印文宣、租場地、請律師諮詢——每一塊都用在讓大家知道真相。」目前已捐 NT$ ${(f.donated || 0).toLocaleString()}，動員加成 +${f.donateBonus || 0}。👛 餘額 NT$ ${state.money.toLocaleString()}`, null]
			], [
				["捐 NT$ 100（印一疊文宣）", () => donate(100)],
				["捐 NT$ 500（印文宣＋布條）", () => donate(500)],
				["捐 NT$ 1,000（文宣、場地、諮詢）", () => donate(1000)],
				["先看看就好", () => closeDialogue()]
			]);
		} else if (id === "drink") {
			shopDialogue("后里手搖", "", [
				["", "封口機喀的一聲。「珍珠奶茶半糖少冰，好了喔——薩克斯風故鄉特調啦。」", null]
			], [
				["珍珠奶茶 NT$ 60（放背包）", () => buyItem("珍珠奶茶", 60, 7, "半糖少冰，剛剛好。", "tea")],
				["看看就好", () => closeDialogue()]
			]);
		}
	}
	function ambientTalk(npcId) {
		stopInnerVoice();
		if (PERSUADE[npcId]) { persuadeTalk(npcId); return; }
		if (npcId === "yun") gainEvidence("endorsement");
		const npc = NPCS.find((n) => n.id === npcId);
		const trust = state.relations[npcId] ?? npc.initialTrust;
		const vo = AMBIENT_VO[npcId] || [];
		const pick = vo.length ? vo[Math.floor(Math.random() * vo.length)] : [npc.ambient[0], null];
		openDialogueCard(npc.name, `${npc.role} · 信任 ${trust}`);
		frameDialogue(npcId);
		playLines([[npcId, pick[0], pick[1]]], () => {
			$("#dialogue-progress").textContent = "";
			$("#btn-tts").classList.add("hidden");
			$("#dialogue-body").innerHTML = `<p class="line-narration">顧慮：${esc(npc.concern)}</p>`;
			$("#dialogue-choices").innerHTML = "";
			addChoiceBtn("好好聽完，回應幾句", () => {
				state.relations[npcId] = clampStat(trust + 2);
				state.stats.solidarity = clampStat(state.stats.solidarity + 1);
				state.clockMin += 10;
				save();
				closeDialogue();
				refreshHud();
				toast(`${npc.name} 信任 +2`, 2500); try { navigator.vibrate?.(18); } catch {}
			});
			addChoiceBtn("先告辭", closeDialogue);
		});
	}
	// ===== Core systems v11: persuade & mobilize, debate, fragments,
	// endings, light inventory. No failure state anywhere: wrong picks
	// only cost a little game time and teach the right approach. =====
	const MOBILIZE_BASE = 1856, MOBILIZE_EACH = 620, MOBILIZE_GOAL = 5576;
	const PERSUADE = {
		an: { concern: "怕被公司算計、被貼標籤、影響考績", mode: "attend", correct: "law",
			heart: "「我不是不想管啦，我是怕被知道、被貼標籤……」",
			approaches: { law: "出示法條：投票無記名，票不會連回是誰投的",
				experience: "分享經驗：「我發文前也想三遍，怕是正常的。」",
				endorse: "找背書：「志豪都簽委託書了，你不孤單。」" },
			wrong: { experience: "小安小聲說：「道理我懂，可是……有沒有依據啊？」",
				endorse: "小安搖頭：「別人去，不代表我安全啦……」" },
			hint: "她要的是依據：無記名投票的規則。",
			success: "小安深呼吸：「無記名……好，那天我自己去。親眼看。」" },
		hao: { concern: "夜班排班去不了，又不懂委託怎麼寫", mode: "proxy", correct: "endorse",
			heart: "「我那天夜班啦，去了也來不及。委託給誰才安心？」",
			approaches: { law: "出示法條：委託出席算進成會人數",
				experience: "分享經驗：「我第一次填也寫錯，改過來就好。」",
				endorse: "找背書：「委託給小安，她確定到場，我陪你一起填。」" },
			wrong: { law: "志豪抓頭：「規則我懂啦，可是交給誰？我怕交錯人。」",
				experience: "志豪笑：「你寫錯過喔？那我更怕了啦。」" },
			hint: "他缺的是一個信得過、確定到場的人。",
			success: "志豪把委託書折好放口袋：「交給小安。夜班下班，我睡醒等結果。」" },
		lin: { concern: "覺得投了沒用，又不懂關係企業工會證書未下、自己算不算那邊的會員", mode: "attend", correct: "law",
			heart: "「我有填關係企業工會的申請、也繳錢了，可是牌照還沒下來……這樣我算那邊的會員嗎？家裡叫我別管。」",
			approaches: { law: "對照紀錄：申請填寫、繳費都做了，超過 8,000 人加入；證書卡關不是你的問題",
				experience: "分享經驗：「我剛進來時也什麼都不懂。」",
				endorse: "找背書：「學長姊都會去，你跟著我們就好。」" },
			wrong: { experience: "小林點頭又搖頭：「可是證書還沒下來，我到底算不算那邊的會員啊？」",
				endorse: "小林小聲：「跟著去……可是我有資格嗎？」" },
			hint: "先回答他的疑問：不是台中工會資格，是新工會證書卡關；申請繳費都做了，名冊上有他。",
			success: "小林眼睛亮起來：「原來疑問是證書卡關，不是我。那天我去，坐學長旁邊。」" },
		mei: { concern: "班表走不開，家人擔心她被找麻煩", mode: "proxy", correct: "experience",
			heart: "「餐廳忙成這樣，我哪走得開。家裡也叫我別惹事。」",
			approaches: { law: "出示法條：委託出席一樣算成會",
				experience: "分享經驗：「阿美姊，你每天餵飽大家。這次換我們顧你——委託就好，不用親自跑。」",
				endorse: "找背書：「老吳也委託了，你們一起。」" },
			wrong: { law: "阿美姊擦手：「條文我聽不懂啦，我只怕家裡擔心。」",
				endorse: "阿美姊笑：「老吳喔？他先顧好自己啦。」" },
			hint: "她要的是被理解：走不開，也能用委託表達。",
			success: "阿美姊把委託書壓在收銀機下：「好啦。湯我多給你一碗，帶去給大家。」" },
		wu: { concern: "看過太多風波，只想平安，不想被貼標籤", mode: "proxy", correct: "experience",
			heart: "「年輕人有想法是好事啦。只是……平安最重要。」",
			approaches: { law: "出示法條：解任本來就能在會員大會討論",
				experience: "分享經驗：「老吳，我們不要你衝前面。委託一張紙，平安表達。」",
				endorse: "找背書：「阿美姊都簽了，你們老同事一起。」" },
			wrong: { law: "老吳擺手：「法條我不懂啦，我只想平安退休。」",
				endorse: "老吳笑：「阿美姊膽子比我大啦。」" },
			hint: "不要推他站前面；委託是平安的表達。",
			success: "老吳慢慢簽名：「好啦。一張紙，應該的。天氣變了，記得加外套。」" },
		zhe: { concern: "覺得站出來也沒用，又連續熬夜怕撐不住", mode: "attend", correct: "endorse",
			heart: "「我最怕的不是累，是整理錯一份，大家就不信了。」",
			approaches: { law: "出示法條：重大事項應由會員大會議決",
				experience: "分享經驗：「累就休息，錯誤比慢更可怕。」",
				endorse: "找背書：「小芸說她接手今晚。你睡飽，那天我們一起去。」" },
			wrong: { law: "阿哲苦笑：「法條我背得比你熟啦。我是累。」",
				experience: "阿哲點頭：「道理懂，可是文件還沒弄完……」" },
			hint: "他需要有人接手，讓他能休息、能到場。",
			success: "阿哲把筆放下：「好，今晚我睡。那天，我親自去。」" }
	};
	const FRAGMENTS = [
		["heart3", "👂", "聽見三位同事的心聲"],
		["persuade3", "✊", "說服三位同事"],
		["persuade6", "🔥", "六位同事都點頭"],
		["debate", "⚔️", "辯論回擊成功"],
		["store", "📌", "便利商店公告欄"],
		["breakfast", "🍳", "早餐店阿姨的蛋餅"],
		["news", "📰", "看穿洗版留言"],
		["law", "⚖️", "打開勞權手冊"],
		["ferris", "🎡", "后里夜空的摩天輪"],
		["station", "🚉", "后里車站"],
		["checklist", "✅", "行動清單四步"],
		["colleague", "💬", "「你不是一個人」"],
		["eggFerris", "🎡", "摩天輪觀景點"],
		["eggStable", "🐴", "馬場紅磚牆"],
		["eggChimney", "🏭", "糖廠煙囪"],
		["relay", "🌙", "夜班委託書接龍"]
	];
	const EVIDENCE = {
		screenshot: "📸 10/21 新聞截圖",
		notice: "📌 公告欄「近日說明」",
		ratify: "⚖️ 法條卡：還沒追認",
		secret: "⚖️ 法條卡：無記名投票",
		blackbox: "⬛ 黑箱協議鐘紀錄",
		endorsement: "✍️ 已委託同事背書",
		report: "🚩 檢舉紀錄：洗版留言下架",
		ledger: "📒 帳簿門檻紀錄：看帳要開鏡頭"
	};
	function persuadedCount() { return Object.keys(state.mobilize.persuaded).length; }
	function mobilizeCount() { ensureSystems(state); return Math.min(MOBILIZE_GOAL, MOBILIZE_BASE + persuadedCount() * MOBILIZE_EACH + (state.fun.comboBonus || 0) + (state.fun.relay.bonus || 0) + (state.fun.donateBonus || 0)); }

	// ===== 島嶼評價式動員評價：星級 + 一句「還差什麼」=====
	function mobilizeRating() {
		ensureSystems(state);
		const pct = mobilizeCount() / MOBILIZE_GOAL;
		const score = pct * .6 + (persuadedCount() / 6) * .25 + (state.fragments.length / FRAGMENTS.length) * .15;
		const stars = Math.max(1, Math.min(5, Math.round(score * 5)));
		const label = ["", "微光初現", "慢慢聚攏", "成炬在望", "眾志成城", "微光成炬"][stars];
		let tip;
		if (persuadedCount() < 6) tip = `還差 ${6 - persuadedCount()} 位同事點頭——看他頭上的顧慮泡泡，選一句話回他。`;
		else if (mobilizeCount() < MOBILIZE_GOAL) tip = `同事都點頭了，還差 ${(MOBILIZE_GOAL - mobilizeCount()).toLocaleString()} 人成會——委託書接龍、捐款印文宣都能再推一把。`;
		else if (state.fragments.length < FRAGMENTS.length) tip = `成會數字到了，還差 ${FRAGMENTS.length - state.fragments.length} 片微光碎片——聽心聲、逛后里地點都能收集。`;
		else tip = "都準備好了。1/10 那天，一起出發。";
		return { stars, label, tip };
	}
	function ratingHtml() {
		const r = mobilizeRating();
		const stars = "★".repeat(r.stars) + `<span class="off">${"★".repeat(5 - r.stars)}</span>`;
		return `<div class="card"><b>🏝️ 動員評價</b><br/><span class="rating-stars">${stars}</span> <b>${r.label}</b><br/><small>💡 ${esc(r.tip)}</small></div>`;
	}
	// ===== 下班后里選晚餐（店名皆虛構諧音，不抄真實店家）=====
	const DINNERS = [
		{ id: "noodle", ico: "🍜", name: "后來吃麵館", dish: "番茄牛肉麵", price: 180, energy: 18, base: 4.6,
			npc: [["阿美姊", 5, "湯頭熬得夠，夜班下班來一碗剛好。"], ["陳志豪", 4, "麵Q，肉大塊，就是尖峰要等。"]] },
		{ id: "rice", ico: "🍚", name: "里想小吃", dish: "滷肉飯＋燙青菜", price: 95, energy: 12, base: 4.3,
			npc: [["林小安", 5, "便宜又飽，滷汁不會死鹹。"], ["老吳", 4, "吃了十幾年，味道沒跑掉。"]] },
		{ id: "bbq", ico: "🍢", name: "馬場邊燒烤", dish: "炭烤雞腿排", price: 240, energy: 20, base: 4.4,
			npc: [["阿哲", 4, "炭香很夠，適合一群人分著吃。"], ["小芸", 5, "老闆會記得你不吃辣。"]] },
		{ id: "soup", ico: "🍧", name: "糖廠甜湯", dish: "紅豆湯＋麻糬", price: 70, energy: 8, base: 4.8,
			npc: [["小芸", 5, "甜度剛好，心情不好就來這裡。"], ["林小安", 5, "麻糬現搗的，軟Q。"]] },
		{ id: "bento", ico: "🍱", name: "車站前便當", dish: "排骨便當", price: 120, energy: 14, base: 4.1,
			npc: [["陳志豪", 4, "趕交通車前抓一個，穩。"], ["阿美姊", 4, "配菜每天換，不無聊。"]] }
	];
	function dinnerAvg(d) {
		ensureSystems(state);
		const mine = state.dinner.reviews[d.id];
		const sum = d.base * 12 + d.npc.reduce((a, [, st2]) => a + st2, 0) + (mine ? mine.stars : 0);
		const n = 12 + d.npc.length + (mine ? 1 : 0);
		return (sum / n).toFixed(1);
	}
	function shopReply(d, stars, text) {
		const t = String(text || "");
		if (stars >= 5) return `店家回覆：謝謝你把${d.dish}吃得這麼香！下次來，老闆多加一顆滷蛋，算我們的。`;
		if (stars === 4) return /等|慢|久/.test(t)
			? "店家回覆：謝謝四星！尖峰時段讓你久等了，我們多開一個爐，下次會快一點。"
			: `店家回覆：謝謝四星！${d.dish}我們會繼續顧好品質，歡迎再來。`;
		if (stars === 3) return /貴|價/.test(t)
			? "店家回覆：收到，價格我們會再想辦法，份量先不縮水。下次來試試平日套餐。"
			: "店家回覆：謝謝指教，三星我們收下了。哪裡不合口味，下次直接跟櫃檯說，我們調整。";
		return "店家回覆：對不起，這次沒讓你吃好。我們會檢討，歡迎再給一次機會——這次招待小菜。";
	}
	function dinnerHtml(back) {
		ensureSystems(state);
		return `${back}<h3>🍽️ 下班后里選晚餐</h3>
<p style="opacity:.9">店名皆為虛構諧音。吃完留星級評價，店家會回覆你。<br/><small>👛 NT$ ${state.money.toLocaleString()} · 精力 ${state.energy}</small></p>
${DINNERS.map((d) => {
			const mine = state.dinner.reviews[d.id];
			const eaten = state.dinner.eaten[d.id] || 0;
			return `<div class="card dinner-card"><b>${d.ico} ${d.name}</b> · ⭐ ${dinnerAvg(d)}<br/>
<small>${d.dish} · NT$ ${d.price} · 精力 +${d.energy}${eaten ? ` · 你吃過 ${eaten} 次` : ""}</small><br/>
${d.npc.map(([n, st2, c]) => `<small>${"★".repeat(st2)}${"☆".repeat(5 - st2)} ${esc(n)}：${esc(c)}</small>`).join("<br/>")}
<br/><button class="list-btn" data-dinner-eat="${d.id}" ${state.money < d.price ? "disabled" : ""}>${state.money < d.price ? "👛 錢不夠" : `🍽️ 就吃這家（NT$ ${d.price}）`}</button>
${eaten ? `<div class="star-row" data-star-row="${d.id}">${[1, 2, 3, 4, 5].map((n) => `<button class="star-btn${mine && n <= mine.stars ? " on" : ""}" data-dinner-star="${d.id}:${n}" aria-label="${n} 星">★</button>`).join("")}</div>
<textarea class="reply-box" id="dinner-text-${d.id}" placeholder="寫一句感想（可留空）">${mine ? esc(mine.text || "") : ""}</textarea>
<button class="list-btn" data-dinner-submit="${d.id}">⭐ 送出評價</button>
${mine ? `<div class="card"><b>你的評價 ${"★".repeat(mine.stars)}${"☆".repeat(5 - mine.stars)}</b>${mine.text ? `<br/>${esc(mine.text)}` : ""}<br/><small>${esc(mine.reply)}</small></div>` : ""}` : `<small>吃過之後，就能在這裡留評價。</small>`}
</div>`;
		}).join("")}`;
	}
	// ===== 手機訊息打字回覆：關鍵字判斷切中重點 =====
	const MSG_CHALLENGES = [
		{ id: "terms", from: "同事（私訊）", q: "條文都沒看到，簽委託會不會被賣掉？我有點怕。",
			groups: [["條文", "公開", "看清楚", "先看"], ["委託", "出席", "成會", "1/10"], ["一起", "陪你", "不是一個人", "我懂", "怕"]],
			hint: "切中重點：條文要公開、委託是為了成會、陪他一起怕也一起走。" },
		{ id: "troll", from: "陌生帳號", q: "你們就是搞分裂啦，問條文有什麼用？不要被利用了。",
			groups: [["問條文", "不是分裂", "搞分裂"], ["事實", "來源", "查證", "證據"], ["尊重", "不同意見", "討論", "回答問題"]],
			hint: "切中重點：問條文不是分裂、講事實與來源、尊重不同意見。" },
		{ id: "label", from: "同事（私訊）", q: "我怕被貼標籤、被記住……可是我也不想再忍了。",
			groups: [["我懂", "怕", "先聽", "慢慢來"], ["私下", "委託", "不用站出來", "書面"], ["一起", "不是一個人", "陪"]],
			hint: "切中重點：先接住他的怕、給私下委託的路、讓他知道不是一個人。" }
	];
	function currentMsgChallenge() {
		ensureSystems(state);
		return MSG_CHALLENGES.find((c) => !state.msgReply.done[c.id]) || MSG_CHALLENGES[MSG_CHALLENGES.length - 1];
	}
	function scoreMsgReply(ch, text) {
		const t = String(text || "").trim();
		const hits = ch.groups.filter((g) => g.some((k) => t.includes(k))).length;
		const bad = ["隨便", "關我屁事", "吵死了", "閉嘴", "笨蛋", "滾"].filter((k) => t.includes(k)).length;
		let score = hits * 2 + (t.length >= 10 ? 1 : 0) - bad * 3 - (t.length < 4 ? 2 : 0);
		score = Math.max(-5, Math.min(7, score));
		return { score, hits, bad };
	}
	// The typed reply lives INSIDE the LINE-style chat: the challenge is
	// an incoming bubble, you answer in the chat input box itself, and
	// your sent text + the result appear in the thread. (There used to
	// be a second, separate typing card under the chat.)
	function msgReplyParts() {
		ensureSystems(state);
		const ch = currentMsgChallenge();
		const done = state.msgReply.done[ch.id];
		// chronological: your last sent bubble + its result, then the
		// next incoming question waiting for a reply
		const sentText = state.msgReply.lastSent || (done ? done.text : "");
		const prompt = `${sentText ? `<div class="chat-row me"><div class="chat-meta">已送出</div><div class="chat-bubble me">${esc(sentText)}</div></div>` : ""}
${state.msgReply.last ? `<div class="chat-result">${esc(state.msgReply.last)}</div>` : ""}
<div class="chat-row"><div class="chat-avatar" style="--av:#b9822e">同</div><div class="chat-main"><div class="chat-name">${esc(ch.from)} · 等你回覆</div><div class="chat-bubble">${esc(ch.q)}</div><div class="chat-meta">在下面的輸入框回他——切中重點，支持度上升；亂回，風向會被帶走</div></div></div>`;
		const footer = `<div class="chat-support"><span>同事支持度 ${state.support}／100</span><div class="support-bar"><div class="support-fill" style="width:${state.support}%"></div></div></div>
<p class="chat-hint">💡 ${esc(ch.hint)}</p>`;
		return { prompt, footer };
	}
	function mobilizeHtml() {
		const n = mobilizeCount(), pct = Math.min(100, n / MOBILIZE_GOAL * 100);
		return `${ratingHtml()}<div class="card"><b>✊ 動員進度：出席＋委託 ${n.toLocaleString()} / ${MOBILIZE_GOAL.toLocaleString()}</b>
<div class="mob-bar" style="margin:.5rem 0"><div class="mob-fill" style="width:${pct}%"></div></div>
<small>縮小呈現：每位被你說服的同事，代表一群還在觀望的人（+${MOBILIZE_EACH.toLocaleString()}）。
已點頭 ${persuadedCount()}／${Object.keys(PERSUADE).length} 位：${Object.keys(state.mobilize.persuaded).map((id) => {
			const npc = NPCS.find((x) => x.id === id);
			return `${npc ? npc.name : id}（${state.mobilize.persuaded[id] === "attend" ? "出席" : "委託"}）`;
		}).join("、") || "還沒有——先去聽聽同事的心聲"}。<br/>
成會要超過全體會員一半：親自到場＋有效委託，一起算。</small></div>`;
	}
	function gainFragment(id) {
		if (state.fragments.includes(id)) return;
		state.fragments.push(id);
		save();
		const frag = FRAGMENTS.find((f) => f[0] === id);
		sfx("quest");
		try { navigator.vibrate?.([18, 40, 18]); } catch {}
		// spark flies from screen centre toward the HUD
		const el = document.createElement("div");
		el.className = "frag-fly";
		el.textContent = "✨";
		el.style.left = "50%"; el.style.top = "58%";
		document.getElementById("app").appendChild(el);
		requestAnimationFrame(() => { el.style.left = "12%"; el.style.top = "6%"; el.style.opacity = "0"; el.style.transform = "scale(.5)"; });
		setTimeout(() => el.remove(), 950);
		lootCard("✨", `微光碎片 ${state.fragments.length}／${FRAGMENTS.length}`, frag ? frag[2] : id);
		refreshHud();
	}
	function gainEvidence(id) {
		if (state.evidence.includes(id)) return;
		state.evidence.push(id);
		save();
		lootCard("🗂️", "證據卡入手", EVIDENCE[id] || id);
	}
	function noteHeartHeard(id) {
		if (!state.mobilize.hearts[id]) {
			state.mobilize.hearts[id] = true;
			save();
			if (Object.keys(state.mobilize.hearts).length >= 3) gainFragment("heart3");
		}
	}
	// Time pressure without failure: each story beat has a node on the
	// game clock. Passing it only makes persuasion need the listening
	// step first and wrong picks cost more time — never a game over.
	function deadlineInfo() {
		const q = currentQuest();
		if (!q || state.completed) return null;
		const table = { B01: ["下班前", 1080], B02: ["下班前", 1080], B03: ["半夜通知前", 1410],
			B04: ["餐廳打烊前", 1260], A01: ["打卡前", 510], A02: ["午餐前", 720],
			A03: ["午餐結束前", 810], A04: ["調查節點", 1020], A05: ["夜班開始前", 1380],
			A06: ["睡前", 1410], C01: ["凌晨兩點前", 120], C02: ["天亮前", 300],
			C03: ["交接班前", 420], C04: ["交接班前", 420], C05: ["調查節點", 1020], C06: ["睡前", 1410] };
		const row = table[q.id];
		if (!row) return null;
		let remain = row[1] - ((state.clockMin % 1440) + 1440) % 1440;
		if (remain < -720) remain += 1440;
		return { label: row[0], at: row[1], remain, late: remain < 0 };
	}
	function syncPersuadedGlow() {
		for (const id of Object.keys(PERSUADE)) {
			const fig = allFigures.get(id);
			if (!fig) continue;
			const on = !!state.mobilize.persuaded[id];
			if (on && !fig.glowRing) {
				const ring = new three.Mesh(new three.RingGeometry(.42, .55, 36),
					new three.MeshBasicMaterial({ color: 0xf5d78a, transparent: true, opacity: .85, side: three.DoubleSide, depthWrite: false }));
				ring.rotation.x = -Math.PI / 2;
				ring.position.y = .04;
				fig.group.add(ring);
				fig.glowRing = ring;
				const sp = glowSprite(0, 0, 0, 1.5);
				scene.remove(sp);
				sp.position.set(0, 1.5, 0);
				fig.group.add(sp);
				fig.glowSprite = sp;
			}
			if (fig.glowRing) fig.glowRing.visible = on;
			if (fig.glowSprite) fig.glowSprite.visible = on;
		}
	}
	function showStamp(npc, mode) {
		const ov = $("#stamp-overlay");
		ov.innerHTML = `<div class="stamp-card"><div class="stamp-title">${mode === "attend" ? "出席意向" : "書面委託書"}</div>
<div class="stamp-name">${esc(npc.name)}</div>
<div>${mode === "attend" ? "1/10 台中工會臨時會員大會 · 親自出席" : "委託出席 · 算進成會人數"}</div>
<div class="stamp-seal">簽名<br/>蓋章</div>
<div class="stamp-cheers">${groupCheers()}</div></div>`;
		paperBits(16);
		ov.classList.remove("hidden");
		sfx("quest");
		try { navigator.vibrate?.([25, 50, 25]); } catch {}
		setTimeout(() => ov.classList.add("hidden"), 3400);
	}

	// ===== v15 fun systems =====
	// 1B read-mind: face/body cue -> what he really fears. Wrong read or
	// wrong approach raises guard; guard>=2 must calm down / change method.
	const READMIND = {
		an: { face: "😟", cue: "她一直看手機，又把識別證翻到背面。講話前先看一眼門口。",
			options: [["她怕被知道、被貼標籤，影響考績", true], ["她覺得協議內容很好，不想管", false], ["她只是累了，想回家睡覺", false]],
			right: "對，她怕的是「被看見」。給她依據：無記名。", wrong: "她縮了一下：「不是啦……你不懂。」防備上升。" },
		hao: { face: "🥱", cue: "他打哈欠，班表摺了又摺，委託書在口袋裡露出一角。",
			options: [["他夜班去不了，怕委託交錯人", true], ["他反對開會，覺得沒用", false], ["他想自己上台演講", false]],
			right: "對，他缺一個信得過、確定到場的人。", wrong: "他抓頭：「不是這個問題啦。」防備上升。" },
		lin: { face: "😐", cue: "他盯著關係企業工會的申請收據，手指一直點繳費那一行。",
			options: [["他不懂關係企業工會證書未下、自己算不算那邊的會員", true], ["他想退會省錢", false], ["他懷疑自己台中工會的會員資格", false]],
			right: "對，疑問來自證書卡關：申請繳費都做了，超過 8,000 人加入，陳情只說還在審查中。", wrong: "他小聲說：「我不是那個意思……」防備上升。" },
		mei: { face: "😮‍💨", cue: "她擦著手看餐廳排隊的人，手機裡是家人的訊息。",
			options: [["她走不開，也怕家人擔心", true], ["她覺得餐廳生意比較重要、反對大家", false], ["她想換工作了", false]],
			right: "對，她要的是被理解：走不開也能委託。", wrong: "她笑得有點勉強：「你不懂啦。」防備上升。" },
		wu: { face: "🧢", cue: "他把帽子壓低，慢慢說「平安就好」，眼睛卻看著公告欄。",
			options: [["他只想平安，不想被貼標籤衝前面", true], ["他完全不在乎條文", false], ["他想帶頭衝第一個", false]],
			right: "對，不要推他站前面；一張委託書，平安表達。", wrong: "他擺手：「年輕人，你不懂啦。」防備上升。" },
		zhe: { face: "😵", cue: "他眼下黑眼圈很重，文件疊得比咖啡杯還高，還在核對來源。",
			options: [["他累壞了，怕整理錯、怕撐不住", true], ["他覺得大家都不值得幫", false], ["他想把文件全部刪掉", false]],
			right: "對，他需要有人接手，讓他能休息、能到場。", wrong: "他苦笑：「不是啦……」防備上升。" }
	};
	const MEMES = [
		["banana", "🍌", "香蕉很大包", "猴子都還沒看到香蕉，公告先說香蕉很大包。"],
		["soon", "🗓️", "近日是哪一日", "「近日說明」——近日，到底是哪一日？"],
		["camera", "📷", "看帳先開鏡頭", "看工會帳簿居然要開鏡頭。莫名其妙。"],
		["read", "👀", "已讀不回破千小時", "送件後已讀不回，計時破千小時。"],
		["net", "✂️", "剪開漁網", "不魚死網破，剪開漁網讓大家自己選。"],
		["terms", "📄", "條文呢？", "問條文不是搞分裂，是會員的權利。"],
		["dream", "💭", "我夢到……", "我夢到條文公布了。醒來一看，還是近日說明。"],
		["bigpack", "🎁", "真的談得很大包", "「我很努力了，真的談得很大包。」——所以條文呢？"]
	];
	const ACHIEVEMENTS = [
		["firstPersuade", "✊", "第一個人點頭", "說服第一位同事"],
		["combo2", "🔥", "二連擊", "連續說服成功 2 次不斷"],
		["combo3", "🔥🔥", "三連擊", "連續說服成功 3 次不斷"],
		["read3", "👂", "聽見的人", "聽見三位同事的顧慮"],
		["report3", "🗂️", "洗版不是民意", "檢舉成功累計 3 則"],
		["relayDone", "🌙", "夜班接龍", "完成委託書接龍"],
		["relayS", "🏆", "路徑規劃大師", "接龍拿到 S 評級"],
		["egg3", "🎡", "后里散步者", "集滿 3 個后里彩蛋"],
		["meme6", "🏷️", "梗圖收藏家", "收集 6 張梗圖卡"],
		["milestone4500", "📣", "動員破 4,500", "出席＋委託跨過 4,500"],
		["nightOwl", "🦉", "夜班的委託", "說服夜班的志豪"],
		["debateWin", "⚔️", "留言區安靜了", "辯論對峙回擊成功"]
	];
	const MILESTONES = [2500, 3500, 4500, 5576];
	function funState() { ensureSystems(state); return state.fun; }
	let achTimer = 0, comboTimer = 0;
	function showAchBanner(icon, title, sub) {
		const el = $("#ach-banner"); if (!el) return;
		el.innerHTML = `${icon} 成就解鎖：${esc(title)}<small>${esc(sub)}</small>`;
		el.classList.add("show"); sfx("quest");
		try { navigator.vibrate?.([20, 40, 20]); } catch {}
		clearTimeout(achTimer); achTimer = setTimeout(() => el.classList.remove("show"), 3200);
	}
	function unlockAch(id) {
		const f = funState(); if (f.ach[id]) return;
		f.ach[id] = true; save();
		const a = ACHIEVEMENTS.find((x) => x[0] === id);
		if (a) { showAchBanner(a[1], a[2], a[3]); lootCard(a[1], "成就解鎖：" + a[2], a[3]); newAchCount++; }
	}
	function gainMeme(id) {
		const f = funState(); if (f.memes.includes(id)) return;
		f.memes.push(id); save();
		const m = MEMES.find((x) => x[0] === id);
		lootCard("🏷️", `梗圖卡 ${f.memes.length}／${MEMES.length}`, (m ? m[2] : id) + "・集滿 6 張結尾加演");
		sfx("quest");
		if (f.memes.length >= 6) unlockAch("meme6");
	}
	function checkAchievements() {
		const f = funState();
		if (persuadedCount() >= 1) unlockAch("firstPersuade");
		if (f.bestCombo >= 2) unlockAch("combo2");
		if (f.bestCombo >= 3) { unlockAch("combo3"); gainMeme("bigpack"); }
		if (f.readCount >= 3) unlockAch("read3");
		if (successfulReports() >= 3) unlockAch("report3");
		if (f.eggs.length >= 3) unlockAch("egg3");
		if (state.mobilize.persuaded.hao) unlockAch("nightOwl");
		if (state.debate.done) unlockAch("debateWin");
		if (mobilizeCount() >= 4500) unlockAch("milestone4500");
	}
	function comboBanner(combo, bonus) {
		const el = $("#combo-banner"); if (!el || combo < 2) return;
		el.innerHTML = `🔥 ${combo} 連擊！<small>連續說服成功 · 動員 +${bonus} 人跟上</small>`;
		el.classList.add("show");
		try { navigator.vibrate?.([30, 40, 30, 40, 60]); } catch {}
		clearTimeout(comboTimer); comboTimer = setTimeout(() => el.classList.remove("show"), 2600);
	}
	function breakCombo(why) {
		const f = funState();
		if (f.combo >= 2) toast(`💔 連擊中斷（${why}）。換個方法，再連回來。`, 3200);
		f.combo = 0; f.cleanRun = false; save();
	}
	function checkMilestones(before) {
		const now = mobilizeCount(); const f = funState();
		for (const m of MILESTONES) {
			if (before < m && now >= m && !f.milestones.includes(m)) {
				f.milestones.push(m); save();
				const fill = $("#mob-fill"); if (fill) { fill.classList.remove("milestone"); void fill.offsetWidth; fill.classList.add("milestone"); }
				try { musicBeatDip(.35, 900); } catch {}
				sfx("quest");
				toast(m >= MOBILIZE_GOAL
					? `🎉 動員達標 ${now.toLocaleString()}／${MOBILIZE_GOAL.toLocaleString()}！成會的門檻，跨過去了。群組跳出：加油、團結、辛苦了！`
					: `📣 動員里程碑 ${m.toLocaleString()} 人！燈亮了一格，音樂也跟著抬起來。還差 ${(MOBILIZE_GOAL - now).toLocaleString()} 人到成會門檻。`, 5600);
				try { navigator.vibrate?.([40, 60, 40, 60, 80]); } catch {}
			}
		}
		checkAchievements();
	}
	function paperBits(n = 14) {
		const app = document.getElementById("app"); if (!app) return;
		for (let i = 0; i < n; i++) {
			const b = document.createElement("div"); b.className = "paper-bit";
			b.style.left = (38 + Math.random() * 24) + "%"; b.style.top = (30 + Math.random() * 18) + "%";
			b.style.animationDelay = (Math.random() * .35) + "s";
			b.style.transform = `rotate(${Math.random() * 180}deg)`;
			app.appendChild(b); setTimeout(() => b.remove(), 2100);
		}
	}
	function groupCheers() {
		const lines = ["加油！", "團結！", "辛苦了，我們不是一個人", "委託書 +1，1/10 見"];
		return lines.slice(0, 2 + Math.floor(Math.random() * 3))
			.map((s, i) => `<div class="stamp-cheer" style="animation-delay:${.45 + i * .28}s">💬 同事群組：${s}</div>`).join("");
	}
	function computeTitle() {
		const f = funState();
		if (persuadedCount() >= 6 && f.bestCombo >= 3) return ["🔥 微光守護者", "六位同事全點頭，還連著成功——你把人一個一個找回來了。"];
		if (successfulReports() >= 3) return ["🎯 檢舉快手", "洗版留言在你面前站不住腳。洗版不是民意，是音量。"];
		if (f.relay.rating === "S") return ["🌙 夜班接龍王", "夜班同事一個傳一個，你的路徑規劃沒浪費一步。"];
		if (f.readCount >= 4) return ["👂 聽見的人", "顧慮被看見，人就鬆開了。"];
		if (f.eggs.length >= 3 && f.memes.length >= 6) return ["🎡 后里散步者", "摩天輪、馬場、煙囪都走過，梗圖也收滿。日常裡有微光。"];
		if (persuadedCount() >= 5) return ["📣 催票大師", "出席加上委託，數字一格一格往門檻靠。"];
		if (persuadedCount() >= 2) return ["✨ 星火傳遞者", "種子留下來了。有人簽了委託、有人第一次開口問條文。"];
		return ["🌱 微光新手", "先聽心聲、看表情，再選說法。下一輪，把人找回來。"];
	}
	function funStatsHtml() {
		const f = funState();
		return `<div class="fun-stats">
<span class="fun-chip">🔥 連擊 ${f.combo}（最佳 ${f.bestCombo}）</span>
<span class="fun-chip">🚩 檢舉成功 ${successfulReports()}／3</span>
<span class="fun-chip">🌙 接龍 ${f.relay.rating ? f.relay.rating + " 評級" : f.relay.active ? "進行中" : "未完成"}</span>
<span class="fun-chip">🎡 彩蛋 ${f.eggs.length}／3</span>
<span class="fun-chip">🏷️ 梗圖 ${f.memes.length}／${MEMES.length}</span>
<span class="fun-chip">🏅 成就 ${Object.keys(f.ach).length}／${ACHIEVEMENTS.length}</span></div>`;
	}

	function persuadeSuccess(npcId) {
		const p = PERSUADE[npcId];
		const npc = NPCS.find((n) => n.id === npcId);
		const before = mobilizeCount();
		const f = funState();
		f.combo = f.cleanRun ? f.combo + 1 : 1;
		f.bestCombo = Math.max(f.bestCombo, f.combo);
		f.cleanRun = true;
		const comboBonus = f.combo >= 2 ? (f.combo - 1) * 60 : 0;
		f.comboBonus += comboBonus;
		state.mobilize.persuaded[npcId] = p.mode;
		state.relations[npcId] = clampStat((state.relations[npcId] ?? npc.initialTrust) + 8);
		state.stats.solidarity = clampStat(state.stats.solidarity + 3);
		state.clockMin += 15;
		save();
		syncPersuadedGlow();
		refreshHud();
		showStamp(npc, p.mode);
		const nx = nextColleague();
		const nxNpc = nx ? NPCS.find((n) => n.id === nx) : null;
		const nxDist = nx && NPC_POS[nx] ? Math.round(Math.hypot(NPC_POS[nx][0] - player.pos.x, NPC_POS[nx][1] - player.pos.z)) : 0;
		toast(`✊ ${npc.name} 點頭了！說服 ${persuadeGoalText()} 人，動員 ${before.toLocaleString()} → ${mobilizeCount().toLocaleString()}／${MOBILIZE_GOAL.toLocaleString()}` +
			(nxNpc ? `\n➡️ 下一位最近的是：${nxNpc.name}（約 ${nxDist}m；${PERSUADE[nx].concern}）。按 🎯 自動任務帶路。` : "\n🎯 6 位都點頭了，動員達標，迎接 1/10！"), 6200);
		comboBanner(f.combo, comboBonus);
		checkMilestones(before);
		checkAchievements();
		if (persuadedCount() >= 3) gainFragment("persuade3");
		if (persuadedCount() >= 6) gainFragment("persuade6");
		if (npcId === "hao" || npcId === "an") gainEvidence("endorsement");
	}
	function persuadeHeartsHtml() {
		const done = persuadedCount();
		const hearts = [0,1,2,3,4,5].map((i) => `<span class="${i < done ? "" : "off"}">♥</span>`).join("");
		let stars = 1;
		try { stars = mobilizeRating().stars; } catch {}
		return `<span class="progress-hearts" aria-label="已說服 ${done}／6">${hearts}</span> <span class="progress-stars">${"★".repeat(stars)}${"☆".repeat(5 - stars)}</span> <small>已說服 ${done}／6 位同事</small>`;
	}
	function persuadeTalk(npcId) {
		const npc = NPCS.find((n) => n.id === npcId);
		const p = PERSUADE[npcId];
		const trust = state.relations[npcId] ?? npc.initialTrust;
		openDialogueCard(`${npc.name} · 說服動員`, `${npc.role} · 信任 ${trust}`);
		frameDialogue(npcId);
		// No expression-reading, no listen-first gate: his concern is
		// already in the bubble over his head; talk, then pick a line.
		if (!state.mobilize.heard[npcId]) {
			state.mobilize.heard[npcId] = true;
			noteHeartHeard(npcId);
			save();
		}
		const done = state.mobilize.persuaded[npcId];
		const standing = persuadedCount();
		const intro = done
			? [[npcId, done === "attend" ? "那天我會自己去。你放心啦。" : "委託書折好了，交給信得過的人。", null]]
			: [
				[npcId, p.heart.replace(/[「」]/g, ""), null],
				["hero", standing >= 1 ? `已經有 ${standing} 個人點頭了。你怕的，我們一件一件來。` : "嗯，我聽到了。你怕的，我們一件一件來。", null]
			];
		playLines(intro, () => renderPersuadeChoices(npcId));
	}
	function renderPersuadeChoices(npcId) {
		const npc = NPCS.find((n) => n.id === npcId);
		const p = PERSUADE[npcId];
		const done = state.mobilize.persuaded[npcId];
		const attempts = state.mobilize.attempts[npcId] || 0;
		$("#dialogue-progress").textContent = "";
		$("#btn-tts").classList.add("hidden");
		$("#dialogue-body").innerHTML = done
			? `<p class="line-narration">✓ ${esc(npc.name)} 已${done === "attend" ? "答應親自出席" : "簽好委託書"}。他的腳邊，有一圈微光。<br/>${persuadeHeartsHtml()}</p>`
			: `<p class="line-narration">💭 他怕的是：<b>${esc(p.concern)}</b><br/>選一句話回他就好，選錯換一句，不會重來。<br/>${persuadeHeartsHtml()}${funState().combo >= 1 ? `<br/>🔥 連擊中：${funState().combo} 連勝` : ""}</p>
${attempts >= 1 && !done ? `<p class="line-narration">💡 ${esc(p.hint)}</p>` : ""}`;
		$("#dialogue-choices").innerHTML = "";
		if (done) {
			addChoiceBtn("好，1/10 見", closeDialogue);
			return;
		}
		const treat = [["coffee", "☕ 請他喝咖啡"], ["tea", "🧋 請他喝珍奶"], ["onigiri", "🍙 請他吃飯糰"], ["egg", "🥚 請他吃茶葉蛋"]]
			.find(([k]) => (state.items[k] || 0) > 0);
		if (treat) addChoiceBtn(`${treat[1]}（先拉近一點）`, () => {
			state.items[treat[0]]--;
			state.relations[npcId] = clampStat((state.relations[npcId] ?? npc.initialTrust) + 5);
			reactNpc(npcId, "surprise"); setTimeout(() => reactNpc(npcId, "bow"), 1200);
			save();
			playLines([[npcId, "喔，謝啦。……好啦，你說，我聽。", null]],
				() => renderPersuadeChoices(npcId));
		});
		// One human sentence each -- no law/experience/endorsement labels.
		for (const key of ["law", "experience", "endorse"]) {
			const triedWrong = !!(funState().tried[npcId] && funState().tried[npcId][key]);
			const label = p.approaches[key].replace(/^(出示法條|分享經驗|找背書|對照紀錄)：/, "");
			const btn = addChoiceBtn(triedWrong ? `💬 ${label}（他搖頭了，換一句）` : `💬 ${label}`, () => {
				if (key === p.correct) {
					playLines([[npcId, p.success.replace(/[「」]/g, ""), null]], () => {
						persuadeSuccess(npcId);
						renderPersuadeChoices(npcId);
					});
				} else {
					state.mobilize.attempts[npcId] = (state.mobilize.attempts[npcId] || 0) + 1;
					(funState().tried[npcId] = funState().tried[npcId] || {})[key] = true;
					breakCombo("選錯說法");
					state.clockMin += deadlineInfo()?.late ? 30 : 15;
					save();
					refreshHud();
					const funWrong = [
						"他把湯推過來：「先吃啦，講那麼多。」——氣氛沒壞，只是這句沒打中。",
						"群組剛好跳出梗圖，他笑了一下，肩膀鬆了。換一句，他還在聽。",
						"他低頭扒飯，沒走。沒走，就是還有機會。",
						"隔壁桌有人小聲接話：「我也怕這個欸。」原來怕的人，不只他一個。"
					][(state.mobilize.attempts[npcId] + npcId.length) % 4];
					playLines([[npcId, (p.wrong[key] || "嗯……不是這樣啦。").replace(/[「」]/g, ""), null],
						["", `${funWrong}（換一句就好）`, null]],
						() => renderPersuadeChoices(npcId));
				}
			});
			if (triedWrong) btn.disabled = true;
		}
		addChoiceBtn("先告辭，等等再聊", closeDialogue);
	}
	// Debate confrontation: distorted claims vs evidence cards.
	// Wrong card = opponent talks back, try again. No failure.
	const DEBATE_ROUNDS = [
		{ who: "陌生帳號（新帳號）", claim: "「問條文就是搞分裂，想紅而已啦！」",
			word: "條文呢？",
			options: [
				["screenshot", "出示截圖：「先回答問題——條文呢？在哪看？」", true],
				[null, "回罵：「你才是網軍啦！」", false],
				[null, "刪文道歉：「對不起，我不問了。」", false]],
			win: "留言安靜了兩秒。問條文，不是搞分裂，是會員的權利。",
			lose: "對方秒回：「看吧，心虛了。」——貼標籤不是回答。換一張證據卡。" },
		{ who: "帶風向的留言", claim: "「協議都簽了，還能怎樣？認命啦！」",
			word: "還沒追認！",
			options: [
				[null, "「意向調查填了，就算表決完了吧。」", false],
				["ratify", "出示法條卡：「還沒進行追認，就還沒定案。」", true],
				[null, "「算了，大家散了吧。」", false]],
			win: "「還沒追認」四個字，把整串留言的風向拉了回來。",
			lose: "對方貼了一排貼圖洗版。意向調查不等於正式決議——想想追認。" },
		{ who: "陌生私訊", claim: "「去開會會被知道喔，考績完蛋啦。」",
			word: "無記名！",
			options: [
				[null, "「保證沒事啦，相信我。」", false],
				[null, "「那大家都不要去好了。」", false],
				["secret", "出示法條卡：「投票無記名，票不會連回是誰投的。」", true]],
			win: "私訊不再跳了。怕是正常的，但規則站在你這邊。",
			lose: "空口保證沒人信。要拿出規則：無記名投票。" },
		{ who: "假中立長文（新帳號）", claim: "「我中立說一句：大家不要搞分裂、不要被利用、不要想紅。以上，理性討論。」（同文已出現 12 次）",
			word: "檢舉洗版！",
			options: [
				[null, "逐字回覆長文，跟他吵到天亮。", false],
				["report", "出示檢舉紀錄：「同文洗版已檢舉下架。理性討論，先回答條文呢？」", true],
				[null, "把真同事的留言也一起檢舉掉。", false]],
			win: "重複的長文一則一則消失。洗版不是民意，是音量。",
			lose: "跟洗版吵架只會被洗掉。看標籤：新帳號、同文重複——檢舉它。" },
		{ who: "帶風向的留言", claim: "「和平義務簽下去，大家十年不用吵，多好？不爽不要做啦！」",
			word: "十年不能說話？",
			options: [
				[null, "「十年就十年，大家忍一忍。」", false],
				["blackbox", "出示黑箱鐘紀錄：「8+2 年禁罷工、12 個月冷卻期（依曝光條款）——簽下去十年不能說話，條文先給大家看！」", true],
				[null, "「不爽不要做，我走就是了。」", false]],
			win: "「十年不能說話」六個字，讓留言區安靜下來。學者與會長指出協議瑕疵的說法，也被轉了出來（依出處）。",
			lose: "忍不是答案。想想和平義務的代價：8+2 年、12 個月冷卻期。" },
		{ who: "假中立長文（新帳號）", claim: "「看帳簿開個鏡頭而已，員工是不是太玻璃心？」",
			word: "透明不是門檻！",
			options: [
				[null, "「好啦，我開鏡頭，不要吵了。」", false],
				["ledger", "出示帳簿紀錄：「會員查帳為什麼要先交出臉？公式、條文、帳目，正常公開。」", true],
				[null, "「那大家都不要查了。」", false]],
			win: "留言區有人接話：「看帳要開鏡頭，看條文要等近日。」笑聲裡，問題被說清楚了。",
			lose: "重點不是怕鏡頭，是透明不該設荒謬門檻。想想帳簿紀錄。" }
	];
	let debateRound = 0;
	let debateWrongStreak = 0;

	// ===== 2C 夜班委託書接龍: plan the route, then walk it stop by stop =====
	const RELAY_STOPS = ["hao", "lin", "zhe", "wu"];
	const RELAY_START = [0, 3.4]; // cafeteria
	const RELAY_DESK = [31.6, -1.15];
	function relayLeg(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
	function relayPlanDist(order) {
		let d = 0, cur = RELAY_START;
		for (const id of order) { d += relayLeg(cur, NPC_POS[id]); cur = NPC_POS[id]; }
		return d + relayLeg(cur, RELAY_DESK);
	}
	function relayOptimal() {
		let best = 1e9;
		const perm = (arr, rest) => {
			if (!rest.length) { best = Math.min(best, relayPlanDist(arr)); return; }
			rest.forEach((id, i) => perm([...arr, id], rest.filter((_, j) => j !== i)));
		};
		perm([], RELAY_STOPS); return best;
	}
	function relayNext() {
		const r = funState().relay;
		if (!r.active) return null;
		return r.order.find((id) => !r.done.includes(id)) || "desk";
	}
	function startRelayPlanning(picked = []) {
		if (!beatUnlocked("relay")) { toast(beatLockText("relay"), 4600); return; }
		closePhone();
		openDialogueCard("🌙 夜班委託書接龍", "路徑規劃：夜班同事一個傳一個簽");
		frameDialogue("solo");
		const cur = picked.length ? NPC_POS[picked[picked.length - 1]] : RELAY_START;
		const lines = picked.length === 0
			? [["", "夜班同事下班時間不一樣，委託書要一個傳一個簽，最後交回廣場委託書桌。先規劃順序：距離越短，評級越高（S／A／B）。", null],
			   ["", "四站：志豪（餐廳）、小林（辦公室）、阿哲（工作室）、老吳（廣場）。你決定先去找誰。", null]]
			: [["", `已排：${picked.map((id) => NPCS.find((n) => n.id === id).name).join(" → ")}。下一站去哪？`, null]];
		playLines(lines, () => {
			$("#dialogue-progress").textContent = "";
			$("#btn-tts").classList.add("hidden");
			$("#dialogue-body").innerHTML = `<p class="line-narration">🌙 接龍規劃 ${picked.length}／4 站${picked.length ? ` · 目前路程約 ${Math.round(relayPlanDist(picked.concat(RELAY_STOPS.filter((id) => !picked.includes(id)))))}m（含未排估算）` : ""}</p>`;
			$("#dialogue-choices").innerHTML = "";
			for (const id of RELAY_STOPS.filter((x) => !picked.includes(x))) {
				const npc = NPCS.find((n) => n.id === id);
				const d = Math.round(relayLeg(cur, NPC_POS[id]));
				addChoiceBtn(`➡️ 先去找${npc.name}（約 ${d}m）`, () => {
					const next = [...picked, id];
					if (next.length < 4) startRelayPlanning(next);
					else confirmRelay(next);
				}, "fun");
			}
			addChoiceBtn("先不接龍，等等再說", closeDialogue);
		});
	}
	function confirmRelay(order) {
		const planned = relayPlanDist(order);
		const optimal = relayOptimal();
		$("#dialogue-body").innerHTML = `<p class="line-narration">🌙 路線：餐廳 → ${order.map((id) => NPCS.find((n) => n.id === id).name).join(" → ")} → 委託書桌<br/>總路程約 ${Math.round(planned)}m（最佳約 ${Math.round(optimal)}m）。出發後跟著金色路徑走，靠近同事按互動簽名接龍；跟著金色路徑走去下一站。主線隨時能回來推。</p>`;
		$("#dialogue-choices").innerHTML = "";
		addChoiceBtn("🚶 出發接龍", () => {
			const r = funState().relay;
			r.active = true; r.order = order; r.done = []; r.planned = planned; save();
			closeDialogue();
			const first = NPCS.find((n) => n.id === order[0]);
			toast(`🌙 接龍開始！第一站：${first.name}。跟著金色路徑走去下一站。`, 5200);
			refreshHud(); refreshGuidePath();
		}, "fun");
		addChoiceBtn("↩️ 重新規劃順序", () => startRelayPlanning([]));
		addChoiceBtn("先不接龍", closeDialogue);
	}
	function relaySign(npcId) {
		const r = funState().relay;
		if (!r.active || relayNext() !== npcId) return false;
		const npc = NPCS.find((n) => n.id === npcId);
		r.done.push(npcId); save();
		openDialogueCard(`🌙 接龍 ${r.done.length}／4`, npc.name);
		frameDialogue(npcId);
		const signLine = { hao: "夜班的我簽好了。下一站交給你，別讓它停在我口袋裡。", lin: "我簽了。原來我也是名冊上的人……下一站加油。", zhe: "簽好了，來源我核對過。換你接手，我去睡一下。", wu: "慢慢簽，簽好了。年輕人，平安把紙送到桌上。" }[npcId] || "簽好了，交給你。";
		const nextId = relayNext();
		playLines([[npcId, signLine, null],
			["", nextId === "desk" ? "四站都簽完了！把委託書送回廣場委託書桌。" : `下一站：${NPCS.find((n) => n.id === nextId).name}。跟著金色路徑走。`, null]],
			() => {
				$("#dialogue-choices").innerHTML = "";
				$("#dialogue-body").innerHTML = `<p class="line-narration">✍️ ${esc(npc.name)} 簽名完成（${r.done.length}／4）。</p>`;
				addChoiceBtn(nextId === "desk" ? "送回委託書桌 ›" : "往下一站 ›", () => { closeDialogue(); refreshHud(); refreshGuidePath(); }, "fun");
			});
		sfx("quest"); try { navigator.vibrate?.([20, 40, 20]); } catch {}
		paperBits(8);
		return true;
	}
	function relayFinish() {
		const r = funState().relay;
		if (!r.active || relayNext() !== "desk") return false;
		const ratio = r.planned / relayOptimal();
		const rating = ratio <= 1.12 ? "S" : ratio <= 1.35 ? "A" : "B";
		const before = mobilizeCount();
		r.active = false; r.rating = rating; r.plays++;
		r.bonus = Math.max(r.bonus, rating === "S" ? 220 : rating === "A" ? 170 : 120);
		save();
		unlockAch("relayDone"); if (rating === "S") unlockAch("relayS");
		gainFragment("relay"); gainMeme("read");
		openDialogueCard("🌙 接龍完成", `評級 ${rating}`);
		frameDialogue("solo");
		playLines([["", `委託書一疊放到桌上：志豪、小林、阿哲、老吳，一個傳一個，沒有停在誰的口袋裡。路程約 ${Math.round(r.planned)}m，評級 ${rating}。`, null],
			["", `夜班同事互相傳開了，動員 +${r.bonus} 人跟上。群組跳出：加油、團結、辛苦了。`, null]],
			() => {
				$("#dialogue-choices").innerHTML = "";
				$("#dialogue-body").innerHTML = `<p class="line-narration">🏆 接龍評級 <b>${rating}</b> · 動員 ${before.toLocaleString()} → ${mobilizeCount().toLocaleString()}／${MOBILIZE_GOAL.toLocaleString()}</p><div class="stamp-cheers">${groupCheers()}</div>`;
				addChoiceBtn("好，繼續往 1/10 走 ›", closeDialogue, "fun");
				addChoiceBtn("再規劃一次，衝 S 評級", () => startRelayPlanning([]));
			});
		paperBits(18); sfx("quest");
		checkMilestones(before); refreshHud();
		return true;
	}

	function startDebate() {
		if (!beatUnlocked("debate")) { toast(beatLockText("debate"), 4600); return; }
		if (isDialogueOpen()) closeDialogue();
		debateRound = 0;
		debateWrongStreak = 0;
		modalOpen = true;
		$("#debate").classList.remove("hidden");
		const first = !state.tutorials.debate;
		if (first) { state.tutorials.debate = true; save(); }
		renderDebateRound(first
			? "【辯論教學】對方丟扭曲說法，你選證據卡回擊：問條文用截圖、還沒定案用追認法條、怕被知道用無記名、洗版用檢舉紀錄。選錯只會被反嗆，再試就好。"
			: "網軍留言一則一則跳出來。選一張證據卡回擊——選錯沒關係，再試就好。");
		sfx("glitch");
	}
	function renderDebateRound(feedback) {
		const r = DEBATE_ROUNDS[debateRound];
		$("#debate-momentum").textContent = `對方氣勢 ${"●".repeat(DEBATE_ROUNDS.length - debateRound)}${"○".repeat(debateRound)} · 第 ${debateRound + 1}／${DEBATE_ROUNDS.length} 回合`;
		$("#debate-claim").innerHTML = `<span class="who">${esc(r.who)}</span>${esc(r.claim)}`;
		$("#debate-feedback").textContent = feedback;
		const box = $("#debate-options");
		box.innerHTML = "";
		r.options.forEach(([ev, label, correct]) => {
			const b = document.createElement("button");
			const have = !ev || state.evidence.includes(ev);
			b.innerHTML = `${ev ? `<span class="ev-tag">${esc(EVIDENCE[ev])}${have ? "" : "（小芸即時傳來）"}</span>` : ""}${esc(label)}`;
			b.addEventListener("click", () => {
				state.debate.tries++;
				if (ev && !have) gainEvidence(ev);
				if (correct) {
					debateWrongStreak = 0;
					state.debate.wins++;
					save();
					const word = $("#debate-word");
					word.querySelector("span").textContent = r.word;
					word.classList.remove("hidden");
					document.body.classList.add("shake");
					sfx("quest");
					try { navigator.vibrate?.([30, 40, 30]); } catch {}
					setTimeout(() => { word.classList.add("hidden"); document.body.classList.remove("shake"); }, 1150);
					debateRound++;
					if (debateRound >= DEBATE_ROUNDS.length) {
						state.debate.done = true;
						save();
						gainFragment("debate"); gainMeme("terms"); unlockAch("debateWin");
						$("#debate-claim").innerHTML = `<span class="who">留言區</span>「條文呢？」——這次，換大家一起問。`;
						$("#debate-momentum").textContent = `對方氣勢 ${"○".repeat(DEBATE_ROUNDS.length)} · 回擊成功`;
						$("#debate-feedback").textContent = r.win + ` 同事私訊你：「我也收到一樣的留言。你不是一個人。」（辯論完成：嘗試 ${state.debate.tries} 次；下一步按 🎯 自動任務找同事）`;
						box.innerHTML = "";
						const end = document.createElement("button");
						end.textContent = "收起手機，繼續往前 ›";
						end.addEventListener("click", closeDebate);
						box.appendChild(end);
					} else {
						setTimeout(() => renderDebateRound(r.win), 650);
					}
				} else {
					state.clockMin += 10;
					debateWrongStreak++;
					save();
					refreshHud();
					sfx("glitch");
					renderDebateRound(debateWrongStreak >= 2
						? r.lose + " 💡 提示：看對方在怕什麼——怕問題本身，就出示能回答問題的那張卡。"
						: r.lose);
				}
			});
			box.appendChild(b);
		});
		const quit = document.createElement("button");
		quit.textContent = "先不回了，等等再說";
		quit.addEventListener("click", closeDebate);
		box.appendChild(quit);
	}
	function closeDebate() {
		$("#debate").classList.add("hidden");
		if (!isDialogueOpen() && $("#panel").classList.contains("hidden")) modalOpen = false;
		refreshHud();
	}

	function computeEnding() {
		const n = persuadedCount();
		if (n >= 5) return { id: "torch", name: "微光成炬",
			desc: "出席加上委託，數字一格一格往 5,576 靠。成會，不再只是口號——是有機會真的開成的會。" };
		if (n >= 2 || state.fragments.length >= 6) return { id: "spark", name: "星火",
			desc: "人數還不夠，但種子留下來了。有人簽了委託、有人第一次開口問條文。星火不滅，就還有下一次。" };
		return { id: "lightsout", name: "熄燈",
			desc: "大家被摸頭安撫，群組慢慢安靜下來。燈熄了——但你存下的截圖、聽過的心聲，都還在手機裡。" };
	}
	function endingsSeen() {
		try { return JSON.parse(safeStore.getItem("spark-endings") || "[]"); } catch { return []; }
	}
	function recordEnding(id) {
		const seen = endingsSeen();
		if (!seen.includes(id)) { seen.push(id); safeStore.setItem("spark-endings", JSON.stringify(seen)); }
		return seen;
	}
	function endingsHtml() {
		const seen = endingsSeen();
		const all = [["torch", "微光成炬"], ["spark", "星火"], ["lightsout", "熄燈"]];
		return all.map(([id, name]) => `${seen.includes(id) ? "✓" : "○"} ${name}`).join("　");
	}
	function collectionHtml() {
		return `<h3>✨ 微光碎片 ${state.fragments.length}／${FRAGMENTS.length}</h3>
<p style="opacity:.9">聽心聲、說服同事、逛后里地點都能收集。集滿 8 片（或梗圖 6 張），結尾有加演。</p>
<div class="frag-grid">${FRAGMENTS.map(([id, ico, label]) =>
			`<div class="frag-tile${state.fragments.includes(id) ? " got" : ""}"><span class="frag-ico">${state.fragments.includes(id) ? ico : "·"}</span>${label}</div>`).join("")}</div>
<h3>🗂️ 證據卡 ${state.evidence.length}／${Object.keys(EVIDENCE).length}</h3>
		${Object.entries(EVIDENCE).map(([id, label]) =>
			`<div class="pack-row"><span class="pack-main">${state.evidence.includes(id) ? label : "？？？（還沒收集到）"}</span></div>`).join("")}
<h3>🏷️ 梗圖卡 ${funState().memes.length}／${MEMES.length}（集滿 6 張，結尾加演）</h3>
<div class="meme-grid">${MEMES.map(([id, ico, name, line]) =>
			`<div class="meme-tile${funState().memes.includes(id) ? " got" : ""}"><span class="meme-ico">${funState().memes.includes(id) ? ico : "？"}</span><b>${funState().memes.includes(id) ? name : "還沒收集到"}</b><br/><small>${funState().memes.includes(id) ? line : "在故事裡自然會遇到"}</small></div>`).join("")}</div>
<h3>🏅 成就 ${Object.keys(funState().ach).length}／${ACHIEVEMENTS.length}</h3>
${ACHIEVEMENTS.map(([id, ico, name, desc]) => `<div class="ach-row${funState().ach[id] ? " got" : ""}"><span>${funState().ach[id] ? ico : "○"}</span><span><b>${name}</b><br/><small>${desc}</small></span></div>`).join("")}
<h3>🎖️ 目前稱號：${computeTitle()[0]}</h3><p style="opacity:.9">${computeTitle()[1]}</p>${funStatsHtml()}`;
	}
	function backpackHtml() {
		const row = (ico, name, desc, key, btn) => `<div class="pack-row"><span class="pack-ico">${ico}</span>
<span class="pack-main"><b>${name}</b>${key ? ` × ${state.items[key] || 0}` : ""}<br/><small>${desc}</small></span>
${btn || ""}</div>`;
		return `<h3>🎒 背包</h3><p style="font-weight:900;color:#f5d78a;margin:.1rem 0 .4rem">👛 錢包餘額 NT$ ${state.money.toLocaleString()}</p>
${row("✍️", "委託書", `已點頭 ${persuadedCount()} 位 · 動員 ${mobilizeCount().toLocaleString()}／${MOBILIZE_GOAL.toLocaleString()}`, null,
			`<button data-pack="mobilize">看進度</button>`)}
${row("☕", "咖啡", "請同事喝，拉近關係；自己喝精力 +8", "coffee",
			`<button data-pack="coffee" ${state.items.coffee ? "" : "disabled"}>自己喝</button>`)}
${row("🍙", "御飯糰", "請同事吃；自己吃精力 +10", "onigiri",
			`<button data-pack="onigiri" ${state.items.onigiri ? "" : "disabled"}>自己吃</button>`)}
${row("🥚", "茶葉蛋", "請同事吃；自己吃精力 +5", "egg",
			`<button data-pack="egg" ${state.items.egg ? "" : "disabled"}>自己吃</button>`)}
${row("🧋", "珍珠奶茶", "請同事喝；自己喝精力 +7", "tea",
			`<button data-pack="tea" ${state.items.tea ? "" : "disabled"}>自己喝</button>`)}
${row("🔦", "手機燈", state.phoneLight ? "亮著，夜晚看得清一點" : "夜晚照明，結尾大家一起舉燈", null,
			`<button data-pack="light">${state.phoneLight ? "關燈" : "開燈"}</button>`)}
${row("📣", "擴音器", "結尾廣場用：讓大家聽見「條文呢？」", null,
			`<button data-pack="megaphone">試喊</button>`)}
${row("🏷️", "工會貼紙", "收集與場景氛圍，貼在識別證背面", "stickers", "")}
<p style="font-size:.85em;opacity:.85;line-height:1.6">證據卡在辯論時是「出示」，不是丟出。飲食在便利商店、早餐店、手搖店買，請同事時在對話裡選。</p>`;
	}
	function usePackItem(key) {
		if (key === "light") {
			state.phoneLight = !state.phoneLight;
			save();
			toast(state.phoneLight ? "🔦 手機燈亮了。" : "手機燈關了。");
			sfx("click");
			renderPhone();
			return;
		}
		if (key === "megaphone") {
			sfx("quest");
			toast("📣「讓我們拿回工會主控權——條文呢？」", 3600);
			try { navigator.vibrate?.([40, 60, 40]); } catch {}
			return;
		}
		if (key === "mobilize") { phoneApp = "action"; renderPhone(); return; }
		const energy = { coffee: 8, onigiri: 10, tea: 7, egg: 5 }[key];
		if (energy && state.items[key] > 0) {
			state.items[key]--;
			state.energy = clampStat(state.energy + energy);
			save();
			refreshHud();
			toast(`精力 +${energy}。先把自己顧好。`);
			renderPhone();
		}
	}
	function jumpToChapter(questIdx) {
		ensureSystems(state);
		QUESTS[state.route].forEach((q) => q.steps.forEach((st) => { delete state.cgSeen[state.route + ":" + st.id]; }));
		state.questIdx = questIdx;
		state.stepIdx = 0;
		state.completed = false;
		state.ending = null;
		const step = currentStep();
		if (step) {
			const t = TARGETS[step.target];
			if (t) { player.pos.set(t.pos.x, 0, Math.min(t.pos.z + 1.6, 13)); player.heading = Math.PI; camYaw = Math.PI; }
		}
		save();
		closePanel();
		closePhone();
		refreshHud();
		toast(`章節選擇：${currentQuest().id} ${currentQuest().title}\n${step ? step.objective : ""}`, 4600);
	}
	function chapterSelectHtml() {
		return `<h3>章節選擇／重玩換選擇</h3>
<p style="opacity:.9">動員、碎片與證據會保留；換個選擇，看看結局會不會不一樣。</p>
<div class="chapter-row">
<button data-chapter="0">序章・共體時艱</button>
<button data-chapter="1">第一章・黑箱</button>
<button data-chapter="2">第二章・集結與打壓</button>
<button data-chapter="4">第三章・風向</button>
<button data-chapter="7">第四章・動員</button>
<button data-chapter="9">結尾・1/10 前夕</button>
</div>
<p><b>結局收集：</b>${endingsHtml()}</p>`;
	}
	function nearestInteractable() {
		const step = currentStep();
		let best = null;
		const relayId = typeof relayNext === "function" ? relayNext() : null;
		if (relayId && relayId !== "desk" && NPC_POS[relayId]) {
			const [rx, rz] = NPC_POS[relayId];
			const rd = Math.hypot(player.pos.x - rx, player.pos.z - rz);
			if (rd < 2.9) return { kind: "relay", id: relayId, tag: "side", label: `🌙 接龍簽名：${NPCS.find((n) => n.id === relayId).name}`, dist: rd };
		}
		if (step) {
			const t = TARGETS[step.target];
			const d = Math.hypot(player.pos.x - t.pos.x, player.pos.z - t.pos.z);
			if (d < 3.4) best = {
				kind: "step",
				tag: "main",
				id: step.id,
				label: t.label,
				dist: d
			};
		}
		if (!best) for (const sp of SHOP_SPOTS) {
			const d = Math.hypot(player.pos.x - sp.x, player.pos.z - sp.z);
			if (d < sp.r && (!best || d < best.dist)) best = { kind: "spot", id: sp.id, tag: "side", label: sp.label, dist: d };
		}
		for (const npc of NPCS) {
			const [x, z] = NPC_POS[npc.id];
			const d = Math.hypot(player.pos.x - x, player.pos.z - z);
			if (d < 2.6 && !best) {
				if (step && step.target === `npc-${npc.id}`) continue;
				best = {
					kind: "npc",
					id: npc.id,
					tag: PERSUADE[npc.id] && !state.mobilize.persuaded[npc.id] ? "main" : "side",
					label: PERSUADE[npc.id] && !state.mobilize.persuaded[npc.id] ? `${npc.name}（說服動員）` : npc.name,
					dist: d
				};
			}
		}
		return best;
	}
	function tryInteract() {
		const near = nearestInteractable();
		if (!near) {
			toast("還沒靠近主線目標：跟著金色路徑走近一點，再按「互動」。灰色的是支線，可以先放著。", 2800);
			return;
		}
		try { navigator.vibrate?.(14); } catch {}
		sfx("click");
		if (near.kind === "relay") relaySign(near.id);
		else if (near.kind === "step") runStep(currentStep());
		else if (near.kind === "spot") shopInteract(near.id);
		else ambientTalk(near.id);
	}
	const esc = (s) => s.replace(/[&<>"]/g, (c) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;"
	})[c]);
	let phoneApp = "home";
	function statsHtml() {
		return `${Object.keys(STAT_LABELS).map((k) => `
<div class="stat-row"><span>${STAT_LABELS[k]}</span>
<div class="stat-bar"><div class="stat-fill" style="width:${state.stats[k]}%"></div></div>
<b>${state.stats[k]}</b></div>`).join("")}
<div class="stat-row"><span>精力</span><div class="stat-bar"><div class="stat-fill" style="width:${state.energy}%"></div></div><b>${state.energy}</b></div>
<p>👛 錢包餘額：NT$ ${state.money.toLocaleString()}（遊戲模擬，非真實金融資料）<br/>
前四項為劇情模擬評價，不是真實指標。</p>`;
	}
	// 1/10 action checklist: plain words, one step at a time. Progress is
	// tied to the story: the matching quest lights the step up, finishing
	// it checks the box. Step 4 is the real day itself, so it stays open.
	function actionSteps() {
		const log = state.log.map((x) => x.split("：")[0]);
		const cur = currentStep()?.id || "";
		const done1 = state.completed || log.some((id) => ["A02-1", "C01-1"].includes(id));
		const done2 = state.completed || log.some((id) => ["A04-1", "C05-1"].includes(id));
		const done3 = state.completed || log.some((id) => ["A03-2", "C04-1"].includes(id));
		return [
			{
				n: 1, title: "先確認：關係企業工會，我算會員嗎？",
				why: "疑問針對新加入的關係企業工會：申請填寫、繳費都做了，證書卻還沒下來。先分清楚，1/10 是台中工會臨時會員大會，兩邊別混淆。",
				detail: "桃園加台中已超過 8,000 人加入（連署 8,817 人，依公開報導），申請繳費都做了，成立證書（牌照）卡在主管機關，陳情只說「還在審查中」。名冊上你是加入的人；資格認定以主管機關與正式文件為準。1/10 台中工會臨時會員大會的出席資格，依台中工會正式通知與章程。",
				law: [], done: done1, active: ["A01-2", "A02-1", "C01-1"].includes(cur)
			},
			{
				n: 2, title: "填出席意向調查",
				why: "先讓大家知道有多少人會來，成會才有底。持續統計中，現在填就可以。",
				detail: "意向調查是先問大家的意向，不等於正式決議；正式的要開會、成會、照門檻表決才算數。填了，就是把「我會來」說出口。",
				law: ["L01", "L02"], done: done2, active: ["A04-1", "C05-1"].includes(cur), survey: true
			},
			{
				n: 3, title: "決定：親自出席，或書面委託",
				why: "能來就親自來；那天要上班，也可以用書面委託，委託出席一樣算進成會人數。",
				detail: "委託書寫清楚：委託人、受託人、會議名稱與日期，簽名蓋章，交給你信任、確定會到場的會員。事前先講好你的意思。",
				law: ["L02"], done: done3, active: ["A03-2", "C04-1"].includes(cur)
			},
			{
				n: 4, title: "1/10 當天，到場",
				why: "親自到場的，加上有效委託的，要超過全體會員的一半，會議才開得成。",
				detail: "這一步不在遊戲裡，在現實裡。時間、地點與議程以正式公告為準。讓我們拿回工會主控權——1/10 台中工會臨時會員大會，拚成會、改選理監事。",
				law: ["L02", "L07"], done: false, active: state.completed || ["A06-1", "C06-1", "A05-1"].includes(cur)
			}
		];
	}

	// NPC photo: canvas-drawn full-body portrait from the figure's own
	// colours/hair, so the quest menu shows who you are going to find.
	const npcPhotoCache = {};
	function npcPhoto(id) {
		if (npcPhotoCache[id]) return npcPhotoCache[id];
		const st = FIGURE_STYLE[id] || FIGURE_STYLE.hero;
		const hex = (v) => "#" + (v >>> 0).toString(16).padStart(6, "0");
		const c = document.createElement("canvas");
		c.width = 240; c.height = 300;
		const g = c.getContext("2d");
		const npc = NPCS.find((n) => n.id === id);
		const zoneBg = { cafeteria: ["#f2dfba", "#d9b98a"], office: ["#cfe0f2", "#8aa4c4"],
			studio: ["#e8dcc8", "#b09a78"], plaza: ["#bcd8ee", "#7a9a6a"], home: ["#f2e2cc", "#c4a484"] };
		const [bg1, bg2] = zoneBg[npc ? npc.zone : "cafeteria"] || zoneBg.cafeteria;
		const gr = g.createLinearGradient(0, 0, 0, 300);
		gr.addColorStop(0, bg1); gr.addColorStop(1, bg2);
		g.fillStyle = gr; g.fillRect(0, 0, 240, 300);
		g.fillStyle = "rgba(255,255,255,.35)";
		g.beginPath(); g.arc(196, 44, 26, 0, 7); g.fill();
		g.fillStyle = "rgba(0,0,0,.18)"; g.beginPath(); g.ellipse(120, 282, 62, 12, 0, 0, 7); g.fill();
		const build = st.build || 1;
		// legs + shoes
		g.fillStyle = hex(st.pants);
		g.beginPath(); g.roundRect(120 - 34 * build, 196, 28 * build, 76, 10); g.fill();
		g.beginPath(); g.roundRect(120 + 6 * build, 196, 28 * build, 76, 10); g.fill();
		g.fillStyle = "#2a2d34";
		g.beginPath(); g.roundRect(120 - 40 * build, 268, 38, 13, 6); g.fill();
		g.beginPath(); g.roundRect(120 + 2 * build, 268, 38, 13, 6); g.fill();
		// arms
		g.strokeStyle = hex(st.top); g.lineWidth = 21 * build; g.lineCap = "round";
		g.beginPath(); g.moveTo(120 - 44 * build, 122); g.lineTo(120 - 58 * build, 188); g.stroke();
		g.beginPath(); g.moveTo(120 + 44 * build, 122); g.lineTo(120 + 58 * build, 188); g.stroke();
		g.fillStyle = hex(st.skin);
		g.beginPath(); g.arc(120 - 59 * build, 196, 11, 0, 7); g.fill();
		g.beginPath(); g.arc(120 + 59 * build, 196, 11, 0, 7); g.fill();
		// torso
		g.fillStyle = hex(st.top);
		g.beginPath(); g.roundRect(120 - 48 * build, 104, 96 * build, 102, 26); g.fill();
		if (st.belly) { g.beginPath(); g.ellipse(120, 168, 42 * build, 36, 0, 0, 7); g.fill(); }
		if (st.inner) { g.fillStyle = hex(st.inner); g.beginPath(); g.roundRect(104, 112, 32, 66, 8); g.fill(); }
		if (st.vest) { g.fillStyle = hex(st.vest); g.fillRect(120 - 46 * build, 108, 30, 92); g.fillRect(120 + 16 * build, 108, 30, 92); }
		if (st.apron) { g.fillStyle = "#f4efe4"; g.beginPath(); g.roundRect(88, 126, 64, 84, 8); g.fill(); }
		if (st.tie) { g.fillStyle = "#7a2e3a"; g.fillRect(115, 112, 10, 52); }
		if (st.lanyard) {
			g.strokeStyle = "#e8b64c"; g.lineWidth = 5;
			g.beginPath(); g.moveTo(106, 108); g.lineTo(120, 148); g.lineTo(134, 108); g.stroke();
			g.fillStyle = "#f4efe4"; g.fillRect(108, 148, 24, 30);
		}
		if (st.scarf) { g.fillStyle = hex(st.scarf); g.beginPath(); g.ellipse(120, 104, 34, 13, 0, 0, 7); g.fill(); }
		// head + face
		g.fillStyle = hex(st.skin);
		g.beginPath(); g.ellipse(120, 66, 37, 41, 0, 0, 7); g.fill();
		g.fillStyle = hex(st.hair);
		if (st.hairStyle === "bun") { g.beginPath(); g.arc(120, 20, 15, 0, 7); g.fill(); g.fillRect(82, 44, 12, 58); g.fillRect(146, 44, 12, 58); }
		if (st.hairStyle === "ponytail") { g.beginPath(); g.ellipse(158, 76, 13, 42, .25, 0, 7); g.fill(); }
		if (st.hairStyle === "bob") { g.fillRect(80, 40, 15, 66); g.fillRect(145, 40, 15, 66); }
		g.beginPath(); g.ellipse(120, 44, 39, 27, 0, Math.PI, 0); g.fill();
		if (st.hairStyle === "messy") for (let i = 0; i < 5; i++) {
			g.beginPath(); g.moveTo(92 + i * 14, 30); g.lineTo(99 + i * 14, 8 + (i % 2) * 7); g.lineTo(106 + i * 14, 30); g.fill();
		}
		if (st.hairStyle === "cap") {
			g.fillStyle = hex(st.capColor || 0x44553c);
			g.beginPath(); g.ellipse(120, 40, 41, 22, 0, Math.PI, 0); g.fill();
			g.beginPath(); g.ellipse(120, 44, 52, 9, 0, 0, 7); g.fill();
		}
		g.fillStyle = "#1c1410";
		g.beginPath(); g.arc(106, 68, 4, 0, 7); g.fill();
		g.beginPath(); g.arc(134, 68, 4, 0, 7); g.fill();
		g.strokeStyle = "#8a4438"; g.lineWidth = 3.4;
		g.beginPath(); g.arc(120, 80, 11, .25, Math.PI - .25); g.stroke();
		g.fillStyle = "rgba(232,154,122,.55)";
		g.beginPath(); g.ellipse(96, 82, 8, 5, 0, 0, 7); g.fill();
		g.beginPath(); g.ellipse(144, 82, 8, 5, 0, 0, 7); g.fill();
		if (st.glasses) {
			g.strokeStyle = st.silverGlasses ? "#8a94a4" : "#22262e"; g.lineWidth = 3.4;
			g.beginPath(); g.arc(106, 68, 13, 0, 7); g.stroke();
			g.beginPath(); g.arc(134, 68, 13, 0, 7); g.stroke();
			g.beginPath(); g.moveTo(119, 68); g.lineTo(121, 68); g.stroke();
		}
		npcPhotoCache[id] = c.toDataURL("image/jpeg", .88);
		return npcPhotoCache[id];
	}
	// RPG quest menu: main / side separated, tap a quest for goal, steps
	// and reward, one navigate button per quest. Plain words, short lines.
 function questItem(o) {
const stCls = o.done? "st-done": o.locked? "st-locked": o.active? "st-active": "st-side";
const mark = o.done? "✓ ": o.locked? "🔒 ": o.active? "▶ ": "";
return `<div class="quest-item ${o.main? "main": ""}${o.done? " done": ""}${o.locked? " locked": ""}${o.active? " active": ""}">
<button class="quest-head" data-quest-toggle="${o.id}" aria-expanded="${o.open? "true": "false"}">
${o.img? `<img src="${o.img}" alt="${esc(o.imgAlt || "")}" style="object-position:50% 6%"/>`: ""}
<span class="q-main"><span class="q-title">${mark}${esc(o.title)}</span>
<span class="q-sub">${esc(o.sub)}</span></span>
<span class="q-state ${stCls}">${esc(o.state || "")} ›</span></button>
<div class="quest-detail${o.open? "": " hidden"}" id="quest-detail-${o.id}">
${o.npcs || ""}
<div class="qd-row"><b>任務詳情</b>：${esc(o.goal)}</div>
<div class="qd-row"><b>步驟</b><ol>${o.steps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></div>
${o.reward? `<div class="qd-row"><b>獎勵／完成後</b>：${esc(o.reward)}</div>`: ""}
${o.extra || ""}
${o.nav? `<button class="quest-nav${o.main? "": " side"}" data-quest-nav="${o.nav}">🧭 ${esc(o.navLabel || "導航到目標")}</button>`: ""}
</div></div>`;
}
 // ===== Chapter quest menu (序章＋第一～四章＋結尾) =====
// Every chapter lists its main quests and side quests; each row says
// briefly who to find / what to do, tapping opens the full detail
// with the NPC photo. Done = ✓, accepted/in progress = ▶ 進行中,
// not yet reached = 🔒 greyed (no spoilers). Status (mobilisation,
// wallet, fragments, achievements...) lives at the top of this menu,
// so there is no separate 狀態 page to hunt for.
let questChapterFilter = "all";
const QUEST_CHAPTERS = [
{ key: "prologue", tab: "序章", name: "序章・共體時艱", idx: [0]},
{ key: "ch1", tab: "第一章", name: "第一章・黑箱", idx: [1]},
{ key: "ch2", tab: "第二章", name: "第二章・集結與打壓", idx: [2, 3]},
{ key: "ch3", tab: "第三章", name: "第三章・風向", idx: [4, 5]},
{ key: "ch4", tab: "第四章", name: "第四章・動員", idx: [6, 7, 8]},
{ key: "ending", tab: "結尾", name: "結尾・1/10 前夕", idx: [9]}
];
// Representative NPC for quests whose steps have no npc target, so
// every quest detail still shows a face to look for.
const QUEST_NPC = { B01: "mei", B02: "chair", B03: "yun", B04: "an",
A01: "lin", A02: "lin", A03: "an", A04: "hao", A05: "chair", A06: "wu",
C01: "zhe", C02: "zhe", C03: "zhe", C04: "yun", C05: "yun", C06: "wu"};
function questNpcIds(quest) {
const ids = [];
quest.steps.forEach((st) => {
if (st.target && st.target.startsWith("npc-")) {
const id = st.target.slice(4);
if (!ids.includes(id)) ids.push(id);
}
});
if (!ids.length && QUEST_NPC[quest.id]) ids.push(QUEST_NPC[quest.id]);
return ids;
}
function questNpcCards(ids) {
if (!ids.length) return "";
return `<div class="quest-npcs">${ids.map((id) => {
const npc = NPCS.find((n) => n.id === id);
const name = npc? npc.name: "你（主角）";
const role = npc? npc.role: (state.route === "A"? "普通工程師": "匿名自救會成員");
const zone = npc? (ZONE_LABELS[npc.zone] || ""): "";
const concern = (PERSUADE[id] && PERSUADE[id].concern) || (npc && npc.concern) || "";
return `<div class="quest-npc"><img src="${npcPhoto(id)}" alt="${esc(name)}照片"/>
<span class="qn-main"><b>${esc(name)}</b>・${esc(role)}${zone? `<br/><small>📍 通常在</small>`: ""}
${concern? `<br/><small>他的顧慮：${esc(concern)}</small>`: ""}</span></div>`;
}).join("")}</div>`;
}
function questStatusHtml() {
const f = funState();
const pct = Math.min(100, mobilizeCount() / MOBILIZE_GOAL * 100);
const tile = (v, label) => `<div class="qs-tile"><b>${v}</b><small>${label}</small></div>`;
return `<div class="card">
<b>✊ 動員進度（出席＋委託）${mobilizeCount().toLocaleString()}／${MOBILIZE_GOAL.toLocaleString()}</b>
<div class="mob-bar" style="margin:.45rem 0"><div class="mob-fill" style="width:${pct}%"></div></div>
<div class="quest-status-grid">
${tile(persuadedCount() + "／6", "已說服同事")}
${tile("NT$ " + state.money.toLocaleString(), "👛 錢包餘額")}
${tile(state.energy, "精力")}
${tile(state.fragments.length + "／" + FRAGMENTS.length, "✨ 微光碎片")}
${tile(Object.keys(f.ach).length + "／" + ACHIEVEMENTS.length, "🏅 成就")}
${tile(f.memes.length + "／" + MEMES.length, "🏷️ 梗圖卡")}
${tile(f.eggs.length + "／3", "🥚 后里彩蛋")}
${tile(state.evidence.length + "／" + Object.keys(EVIDENCE).length, "🗂️ 證據卡")}
${tile("🔥 " + f.bestCombo, "最佳連擊")}
</div>
<small>🎯 通關目標：說服 6 位同事出席或委託，動員達標，迎接 1/10。成會要超過全體會員一半，親自到場＋有效委託一起算。</small>
<details class="quest-status-detail"><summary>詳細狀態（評價・關係）</summary>
${statsHtml()}
<h4 style="margin:.6rem 0.3rem">關係</h4>
${NPCS.map((n) => `<div class="stat-row"><span>${esc(n.name)}</span>
<div class="stat-bar"><div class="stat-fill" style="width:${state.relations[n.id]?? n.initialTrust}%"></div></div>
<b>${state.relations[n.id]?? n.initialTrust}</b></div>`).join("")}
</details></div>`;
}
function missionHtml() {
const quests = QUESTS[state.route];
const curIdx = state.completed? quests.length: state.questIdx;
const step = currentStep();
const cleanObj = (t) => t.replace(/^(序章|第一章|第二章|第三章|第四章)：/, "");
// ---- side quests, filed under the chapter that unlocks them ----
const sideDefs = [
{ chapter: "prologue", id: "side-collect", npc: "wu",
done: state.fragments.length >= 8, locked: false,
title: `收集：碎片 ${state.fragments.length}／${FRAGMENTS.length}・彩蛋 ${funState().eggs.length}／3・梗圖 ${funState().memes.length}／${MEMES.length}`,
sub: "逛后里、聽心聲、說服同事都能收集",
goal: "碎片集滿 8 片（或梗圖 6 張），結尾有舉燈加演",
steps: ["摩天輪觀景點（廣場東北）", "馬場紅磚牆（廣場）", "糖廠煙囪（西邊街尾）", "聽同事心聲、說服同事也會掉碎片"],
reward: "舉燈加演＋成就", nav: "store", navLabel: "導航到便利商店（餐廳對面）"},
{ chapter: "ch1", id: "side-report", npc: "lin",
done: successfulReports() >= 3, locked:!beatUnlocked("report"),
title: `檢舉洗版留言（${successfulReports()}／3）`,
sub: "在新聞留言裡檢舉假帳號，別誤檢舉真同事",
goal: "檢舉成功 3 則洗版留言",
steps: ["手機「新聞」點開一則", "看橘色標籤：新帳號、同文重複、讚數整齊", "點「檢舉」選理由，等審核結果"],
reward: "檢舉紀錄證據卡＋微光碎片", nav: "news", navLabel: "打開新聞留言"},
{ chapter: "ch2", id: "side-debate", npc: "zhe",
done: state.debate.done, locked:!beatUnlocked("debate"),
title: "回應洗版留言（辯論）",
sub: state.debate.done? "已回擊成功，可以重玩": "選對證據卡，把扭曲說法頂回去",
goal: "在留言區回擊洗版長文",
steps: ["看對方丟什麼說法", "選能回答問題的那張證據卡", "選錯只會被反嗆，再試就好"],
reward: "證據卡、微光碎片；留言區安靜一點", nav: "debate", navLabel: "前往辯論"},
{ chapter: "ch4", id: "side-relay", npc: "hao",
done:!!funState().relay.rating, locked:!beatUnlocked("relay"),
title: "夜班委託書接龍",
sub: funState().relay.rating? `${funState().relay.rating} 評級`: funState().relay.active? `進行中 ${funState().relay.done.length}／4 站`: "規劃順序，一個傳一個簽",
goal: "四位夜班同事簽完委託書，交回廣場委託書桌",
steps: ["先規劃順序，路越短評級越高", "照順序去找人，靠近按互動簽名", "最後送回委託書桌"],
reward: "動員加成＋成就；夜班的人也被算進來", nav: "relay",
navLabel: funState().relay.active? "看接龍進度": "開始規劃接龍"},
{ chapter: "ch4", id: "side-ledger", npc: "chair",
done:!!(state.ledger && state.ledger.saved), locked:!beatUnlocked("ledger"),
title: "查工會帳簿",
sub: state.ledger && state.ledger.saved? "已留下紀錄": "想看帳，系統卻要你開鏡頭？",
goal: "弄清楚：看帳為什麼要先交出自己的臉",
steps: ["打開帳簿查詢", "不用真的開鏡頭，遊戲只模擬那道門檻", "把紀錄存下來"],
reward: "帳簿證據卡＋梗圖卡", nav: "ledger", navLabel: "打開帳簿查詢"}
];
const sideItem = (d) => questItem({
id: d.id, done: d.done, locked: d.locked &&!d.done,
active:!d.done &&!d.locked,
img: npcPhoto(d.npc), imgAlt: (NPCS.find((n) => n.id === d.npc) || {}).name + "照片",
npcs: questNpcCards([d.npc]),
title: d.title,
sub: d.locked &&!d.done? "🔒 還沒走到那一章，先推主線": d.sub,
state: d.done? "已完成": d.locked? "未解鎖": "已接・進行中",
goal: d.locked &&!d.done? "走到這一章，這個支線會自動接下。不提前劇透。": d.goal,
steps: d.locked &&!d.done? ["先完成前面的章節"]: d.steps,
reward: d.reward,
nav:!d.done &&!d.locked? d.nav: null, navLabel: d.navLabel
});
// ---- main quest item per story beat ----
const mainItem = (idx) => {
const q = quests[idx];
const beat = BEATS[idx];
const done = idx < curIdx;
const active = idx === curIdx &&!state.completed;
const locked = idx > curIdx;
const npcIds = questNpcIds(q);
const firstNpc = npcIds[0];
const curStepObj = active && step? cleanObj(step.objective): cleanObj(q.steps[0].objective);
const zoneOf = (st) => TARGETS[st.target]? ZONE_LABELS[TARGETS[st.target].zone]: (st.zone? ZONE_LABELS[st.zone]: "");
return questItem({
id: "main-" + q.id, main: true, done, active, locked,
open: active,
img: firstNpc? npcPhoto(firstNpc): null,
imgAlt: firstNpc? (NPCS.find((n) => n.id === firstNpc) || {}).name + "照片": "",
npcs: questNpcCards(npcIds),
title: q.title,
sub: locked? "🔒 還沒走到這一章": active? `現在要做：${curStepObj}`: curStepObj,
state: done? "已完成": active? "已接・進行中": "未解鎖",
goal: locked? "走到這一章，主線會自動接下。不提前劇透，先走現在這一段。"
: `${beat? beat.cause: ""}${active && step? ` 現在這一步：${cleanObj(step.objective)}。`: ""}`,
steps: locked? ["先完成前面的章節"]
: q.steps.map((st, si) => `${done || (active && si < state.stepIdx)? "✓": active && si === state.stepIdx? "▶": "○"} ${cleanObj(st.objective)}${zoneOf(st)? `（${zoneOf(st)}）`: ""}`),
reward: beat? `新功能：${beat.unlocks.join("、")}`: "故事往下一段走",
nav: active? "main": null, navLabel: "導航到主線目標（自動前往）"
});
};
// ---- chapter-4 main: persuade colleagues, with every NPC photo ----
const colleagues = Object.keys(PERSUADE).map((id) => {
const npc = NPCS.find((n) => n.id === id);
const doneP = state.mobilize.persuaded[id];
const heard = state.mobilize.heard[id] || state.mobilize.hearts[id];
const [x, z] = NPC_POS[id];
const d = Math.round(Math.hypot(x - player.pos.x, z - player.pos.z));
return `<div class="npc-row"><img src="${npcPhoto(id)}" alt="${esc(npc.name)}照片"/>
<span class="npc-main"><b>${esc(npc.name)}</b>・${esc(npc.role)}<br/>
<small>${doneP? (doneP === "attend"? "✓ 答應親自出席": "✓ 已簽委託書"): heard? "已聽他的顧慮，還差選對說法": "還沒聊過"}・約 ${d}m<br/>顧慮：${esc(PERSUADE[id].concern)}</small></span>
${doneP? "": `<button class="npc-nav" data-quest-nav="npc:${id}">🧭 去找他</button>`}</div>`;
}).join("");
const persuadeStarted = persuadedCount() > 0 || Object.keys(state.mobilize.heard || {}).length > 0;
const persuadeItem = questItem({
id: "main-persuade", main: true,
done: persuadedCount() >= 6,
locked: persuadedCount() < 6 &&!persuadeStarted && curIdx < 6,
active: persuadedCount() < 6 && (persuadeStarted || curIdx >= 6),
img: npcPhoto("an"), imgAlt: "林小安照片",
title: `說服同事出席或委託（${persuadedCount()}／6）`,
sub: `動員 ${mobilizeCount().toLocaleString()}／${MOBILIZE_GOAL.toLocaleString()} 人・成會要超過一半`,
state: persuadedCount() >= 6? "已完成": persuadeStarted || curIdx >= 6? "已接・進行中": "未解鎖",
goal: "6 位同事都點頭：親自出席，或簽書面委託。點開看每位同事的照片、位置和顧慮。",
steps: ["靠近同事，先聽他真正怕什麼", "聊他的顧慮，再選對說法（法條／經驗／背書）", "選錯沒關係，換個說法再試"],
reward: `每說服 1 人，動員 +${MOBILIZE_EACH.toLocaleString()} 人；5–6 人是最好結局`,
extra: colleagues
});
const steps4 = actionSteps();
const steps110Done = steps4.filter((x) => x.done).length;
const item110 = questItem({
id: "main-110", main: true, active: true,
img: npcPhoto("yun"), imgAlt: "小芸照片", npcs: questNpcCards(["yun"]),
title: "1/10 會員大會：四步準備",
sub: "確認身分 → 填意向 → 出席或委託 → 當天到場",
state: `已接・${steps110Done}／3`,
goal: "讓我們拿回工會主控權：拚成會、改選理監事",
steps: steps4.map((x) => `${x.done? "✓": "○"} ${x.title}`),
reward: "會議開得成，協議、追認、改選才能真的表決",
extra: `<a class="action-cta" href="https://tc-standup.pages.dev" target="_blank" rel="noopener">出席意向調查・持續統計中 ›</a>`
});
// ---- accepted summary: what the player is carrying right now ----
const accepted = [];
if (!state.completed && quests[curIdx]) accepted.push({ label: `⭐ 主線：${quests[curIdx].title}——${step? cleanObj(step.objective): ""}`, target: "main-" + quests[curIdx].id });
if (persuadedCount() < 6 && (persuadeStarted || curIdx >= 6)) accepted.push({ label: `⭐ 主線：說服同事出席或委託（${persuadedCount()}／6）`, target: "main-persuade" });
sideDefs.filter((d) =>!d.done &&!d.locked).forEach((d) => accepted.push({ label: `🌙 支線：${d.title}——${d.sub}`, target: d.id }));
const mainDoneCount = Math.min(curIdx, quests.length);
const sideDoneCount = sideDefs.filter((d) => d.done).length;
const tabs = [["all", "全部"],...QUEST_CHAPTERS.map((c) => [c.key, c.tab])]
.map(([k, label]) => `<button data-quest-chapter="${k}" class="${questChapterFilter === k? "on": ""}" aria-pressed="${questChapterFilter === k}">${label}</button>`).join("");
const sections = QUEST_CHAPTERS
.filter((c) => questChapterFilter === "all" || questChapterFilter === c.key)
.map((c) => {
const chDone = c.idx.filter((i) => i < curIdx).length;
const chActive = c.idx.includes(curIdx) &&!state.completed;
const chLocked = c.idx[0] > curIdx;
const beat = BEATS[c.idx[0]];
const mains = c.idx.map(mainItem).join("")
+ (c.key === "ch4"? persuadeItem: "")
+ (c.key === "ending"? item110: "");
const sides = sideDefs.filter((d) => d.chapter === c.key).map(sideItem).join("");
return `<div class="quest-chapter${chLocked? " locked": ""}">
<h4>${chDone === c.idx.length? "✓ ": chActive? "▶ ": chLocked? "🔒 ": ""}${esc(c.name)}</h4>
<small>${beat? esc(beat.date) + "・": ""}主線 ${chDone}／${c.idx.length} 完成${chActive? "・現在在這一章": chLocked? "・還沒解鎖": ""}</small></div>
<h4>⭐ 主線任務</h4>
${mains}
${sides? `<h4>🌙 支線任務（自由，不做也能推主線）</h4>${sides}`: ""}`;
}).join("");
const n = persuadedCount();
return `<div class="quest-menu">
${questStatusHtml()}
<div class="card quest-accepted"><b>📋 已接任務（進行中 ${accepted.length} 個）</b>
${accepted.length? accepted.map((a) => `<button type="button" class="qa-row" data-quest-jump="${a.target}" aria-label="看任務詳情：${esc(a.label)}"><span>${esc(a.label)}</span><span class="qa-go">詳情 ›</span></button>`).join(""): "<div>主線走完了，自由探索中。</div>"}
<small>主線完成 ${mainDoneCount}／${quests.length}・支線完成 ${sideDoneCount}／${sideDefs.length}。點任一任務看詳情和 NPC 照片；迷路按右上「🎯 自動任務」。</small></div>
<div class="quest-tabs" role="group" aria-label="依章節篩選任務">${tabs}</div>
${sections}
<h4>結局怎麼算</h4>
<div class="ending-conditions">
<div>🔥 <b>微光成炬</b>：說服 5–6 人${n >= 5? "（已達成）": `（還差 ${5 - n} 人）`}</div>
<div>✨ <b>星火</b>：說服 2–4 人，或碎片 6 片</div>
<div>🌑 <b>熄燈</b>：說服 0–1 人且碎片不到 6 片</div>
<div>🔦 <b>舉燈加演</b>：碎片集滿 8 片（目前 ${state.fragments.length}／8）</div>
</div>
<small>沒有失敗：選錯換個說法再試。</small>
</div>`;
}
	function actionChecklistHtml(back) {
		return `${back}<h3>任務</h3>
${missionHtml()}
${mobilizeHtml()}
${backpackHtml()}`;
	}
	// ===== Read state: red dots mean unread, nothing else =====
	// Opening messages/news marks everything currently available as read
	// and persists it; only genuinely new items light the dot again.
	function availableMessageIds() {
		const ids = ["msg-group", "msg-colleague"];
		if (state.questIdx >= 2 || state.completed) ids.push("msg-strangers");
		return ids;
	}
	function phoneBadges() {
		ensureSystems(state);
		const readMsg = new Set(state.phoneRead.messages);
		const readNews = new Set(state.phoneRead.news);
		const extraMsg = state.phoneUnread.filter((u) => u.app === "messages").length;
		const extraNews = state.phoneUnread.filter((u) => u.app === "news").length;
		return {
			messages: availableMessageIds().filter((id) => !readMsg.has(id)).length + extraMsg,
			action: 0,
			news: newsItems().filter((n) => !readNews.has(n.id)).length + extraNews
		};
	}
	function syncPhoneDot() {
		const btn = $("#btn-phone");
		if (!btn || typeof phoneBadges !== "function") return;
		try {
			const b = phoneBadges();
			const total = b.messages + b.news;
			btn.classList.toggle("has-unread", total > 0);
			btn.dataset.unread = total > 99 ? "99+" : String(total);
			btn.setAttribute("aria-label", total ? `開啟手機，${total} 則未讀` : "開啟手機，沒有未讀");
		} catch {}
	}
	function markAppRead(app) {
		ensureSystems(state);
		let changed = false;
		if (app === "messages") {
			for (const id of availableMessageIds()) {
				if (!state.phoneRead.messages.includes(id)) { state.phoneRead.messages.push(id); changed = true; }
			}
		}
		if (app === "news") {
			for (const n of newsItems()) {
				if (!state.phoneRead.news.includes(n.id)) { state.phoneRead.news.push(n.id); changed = true; }
			}
		}
		const before = state.phoneUnread.length;
		state.phoneUnread = state.phoneUnread.filter((u) => u.app !== app);
		if (state.phoneUnread.length !== before) changed = true;
		if (changed) save();
		syncPhoneDot();
		return changed;
	}
	function markNewsRead(id) {
		ensureSystems(state);
		if (!state.phoneRead.news.includes(id)) { state.phoneRead.news.push(id); save(); }
		syncPhoneDot();
	}
	function phoneHome() {
		const badges = phoneBadges();
		// Only apps that do something in this story. Law handbook and the
		// event library live inside 工會資訊, one tap deeper.
		const apps = [
			["messages", "💬", "訊息"], ["quests", "📋", "任務"], ["action", "✅", "1/10 清單"], ["union", "✊", "工會資訊"], ["news", "📰", "新聞"],
			["photos", "🌼", "相簿"], ["dinner", "🍽️", "后里晚餐"], ["cuicui", "🧵", "脆文"], ["dika", "🃏", "低卡板"], ["schedule", "🗓️", "行事曆"], ["settings", "⚙️", "設定"]
		];
		const nowD = new Date();
		const weekday = ["週日", "週一", "週二", "週三", "週四", "週五", "週六"][nowD.getDay()];
		const gameH = Math.floor(state.clockMin / 60) % 24, gameM = Math.floor(state.clockMin) % 60;
		const iconBtn = ([id, icon, name], dock) => {
			let face = icon;
			if (id === "schedule") face = `<span class="cal-icon"><small>${weekday}</small><b>${nowD.getDate()}</b></span>`;
			else face = `<span>${icon}${badges[id] ? `<i class="app-badge">${badges[id]}</i>` : ""}</span>`;
			return `<button class="app-icon" data-app="${id}" ${dock ? `aria-label="${name}"` : ""}>${face}${dock ? "" : name}</button>`;
		};
		const jan10 = (() => { const n = new Date(); let t = new Date(n.getFullYear(), 0, 10); if (t < n) t = new Date(n.getFullYear() + 1, 0, 10); return Math.ceil((t - n) / 864e5); })();
		return `<h3>${state.route === "A" ? "普通工程師" : "匿名自救會成員"}的手機</h3><p style="margin:.1em 0 .6em;opacity:.85"><small>沒光科技 Monkey Tech（虛構公司）· 遊戲模擬，無真實連線</small></p>
${badges.messages ? `<button class="phone-notif" data-app="messages"><span class="notif-icon">💬</span><span class="notif-main"><b>同事（私訊）· ${badges.messages} 則未讀</b><span>我也收到一樣的信。你不是一個人，明天餐廳見。</span></span><span class="notif-time">現在</span></button>` : ""}
${badges.news ? `<button class="phone-notif" data-app="news"><span class="notif-icon">📰</span><span class="notif-main"><b>新聞 · ${badges.news} 則未讀</b><span>諧音媒體快訊與留言區洗版，點開看看、順手檢舉。</span></span><span class="notif-time">現在</span></button>` : ""}
<p style="margin:.2em 0 .5em;opacity:.88"><small>遊戲 ${fmtClock(state.clockMin)} · ${ZONE_LABELS[currentZone()]}${state.completed ? " · 自由探索中" : ""}<br/>🌤️ ${houliWeatherText()}（時間即時 · 天氣模擬）</small></p>
<div class="phone-widget">
<div class="widget"><small>⬛ 現實世界的黑箱協議鐘</small><b data-blackbox-days>— 天</b><small>完整條文呢？</small></div>
<div class="widget"><small>1/10 台中工會臨時會員大會</small><b>${jan10} 天</b><small>拚成會、改選理監事</small></div>
</div>
<div class="phone-widget"><div class="widget" style="flex:1"><small>✊ 動員 出席＋委託</small><b>${mobilizeCount().toLocaleString()} / ${MOBILIZE_GOAL.toLocaleString()}</b>
<div class="mob-bar"><div class="mob-fill" style="width:${Math.min(100, mobilizeCount() / MOBILIZE_GOAL * 100)}%"></div></div>
<small>🏝️ 動員評價 ${"★".repeat(mobilizeRating().stars)}${"☆".repeat(5 - mobilizeRating().stars)} ${mobilizeRating().label} · 已說服 ${persuadedCount()} 位同事</small></div></div>
		${state.ledger && state.ledger.saved ? "" : beatUnlocked("ledger") ? `<button class="phone-notif" data-app="ledger"><span class="notif-icon">📒</span><span class="notif-main"><b>工會帳簿</b><span>想查帳，系統卻要你開鏡頭？點開看看。</span></span><span class="notif-time">待辦</span></button>` : ""}
<div class="phone-widget"><div class="widget" style="flex:1"><small>🗓️ 故事進度 第 ${currentBeatIdx() + 1}／10 段 · ${currentBeat().date}</small><b style="font-size:1em">${currentBeat().title}</b><small>${state.completed ? "已走完，自由探索中" : "下一段：" + (BEATS[currentBeatIdx() + 1] ? BEATS[currentBeatIdx() + 1].date + " " + BEATS[currentBeatIdx() + 1].title : "—")}</small></div></div>
<div class="app-grid">${apps.map((a) => iconBtn(a, false)).join("")}</div>
<button class="phone-search" data-app="quests">⌕ 搜尋 · 📋 任務選單（章節・主線・支線）</button>
<div class="phone-dock">${[["messages", "💬", "訊息"], ["quests", "📋", "任務選單"], ["union", "✊", "工會資訊"], ["news", "📰", "新聞"]].map((a) => iconBtn(a, true)).join("")}</div>
<p class="phone-home-note">本作改編自真實經歷，人物與公司名稱為虛構。</p>`;
	}

	// News that turns with the story, from homophone outlets (all fictional,
	// no real logos/reporters). Headlines sour as the prologue progresses;
	// comment sections fill with copy-paste accounts. Suspect comments carry
	// small feature tags so the player learns to spot them; every comment
	// can be reported, and reporting a real colleague warns instead.
	// Story-beat registry: news unlocks with the chapter that earns it.
	// Vote news waits for mobilisation; 12/17 waits for the ambush beat.
	function newsStage() {
		// By story beat: 0=9月訴求, 1=10/21黑箱, 2=集結/風向,
		// 3=動員/投票低谷/董事突變, 4=12/17後. Nothing spoils early.
		if (state.completed) return 4;
		const b = currentBeatIdx();
		if (b >= 8) return 4;
		if (b >= 6) return 3;
		if (b >= 2) return 2;
		if (b >= 1) return 1;
		return 0;
	}
	const suspect = (id, name, text, meta, tags) => ({ id, name, text, meta, tags, real: false });
	const realComment = (id, name, text, meta) => ({ id, name, text, meta, tags: [], real: true });
	function newsItems() {
		const st = newsStage();
		const all = [
			{ id: "news-sept", stage: 0, src: "連合報（虛構）", style: "嚴肅", time: "2025/9",
				title: "四大訴求說明會擠滿人，100 萬感謝金引發討論：一次性，還是分潤制度？", comments: 96,
				body: "兩地工會提出四大訴求：一次性獎金、IPP 改革（15% 分潤）、禁搭便車、禁止報復（依公開報導）。台中會員從一千多暴增上萬。",
				body2: "公司宣布每人 100 萬感謝金（依公開報導）。工會認為一次性獎金不能取代分潤制度——要制度，不要摸頭。",
				thread: [
					realComment("c-sep-1", "同事", "說明會擠到門口欸。大家是真的想把制度談好。", "帳號 3 年 · 讚 188"),
					realComment("c-sep-2", "夜班同事", "一次性花完就沒了。分潤公式，才是長久的。", "帳號 2 年 · 讚 201")
				] },
			{ id: "news-agreement", stage: 1, src: "自遊時報（虛構）", style: "嚴肅", time: "10/21 12:03",
				title: "勞資達成協議，完整條文未公開", comments: 128,
				body: "雙方中午達成協議，新聞稿只寫「達成共識」。完整條文在哪裡看？公告、群組、新聞稿都沒有寫內容。",
				body2: "會員在群組裡問了一整個下午，得到的回覆是：近日說明。協議還沒進行追認——還沒追認，就是還沒定案。",
				thread: [
					realComment("c-agr-1", "同事", "條文呢？先給我們看一眼吧。", "帳號 3 年 · 讚 214"),
					suspect("c-agr-2", "路過的工程師", "搞分裂對大家都沒好處，不要被利用。", "新帳號 · 讚 200", ["帳號剛創建", "預設頭像", "讚數整齊得不自然"]),
					suspect("c-agr-3", "理性路人", "我中立說一句，不要搞分裂，也不要被利用。", "新帳號 · 讚 200", ["帳號剛創建", "換句話說同一句"]),
					realComment("c-agr-4", "后里居民", "摩天輪今晚有亮燈，路過。", "帳號 5 年 · 讚 12"),
					realComment("c-agr-5", "同事", "猴子都還沒看到香蕉，公告先說香蕉很大包。", "帳號 3 年 · 讚 176")
				] },
			{ id: "news-waiting", stage: 1, src: "連合報（虛構）", style: "嚴肅", time: "持續追蹤",
				title: "「近日說明」第 59 天，會員還在等條文", comments: 342,
				body: "公告欄換了新紙：班表、餐廳菜單、失物招領，就是沒有協議條文。受訪會員說，他們只是想知道自己答應了什麼。",
				body2: "工會表示會在大會前公開（依其說法）。學者受訪指出，保密需要正當性，會員應有知情機會（依受訪者說法）。",
				thread: [
					realComment("c-wait-1", "夜班同事", "近日到底是哪一日，我每天都在等。", "帳號 2 年 · 讚 186"),
					suspect("c-wait-2", "客觀觀察員", "問條文就是搞分裂，想紅而已。", "新帳號 · 讚 200", ["帳號剛創建", "貼標籤，不回答問題"]),
					suspect("c-wait-3", "路過的工程師", "想紅而已，不要被利用，搞分裂沒好處。", "新帳號 · 讚 200", ["重複留言 x12", "預設頭像"]),
					suspect("c-wait-4", "中立的我", "不要被利用，不要搞分裂，想紅而已。", "新帳號 · 讚 200", ["凌晨 3 點集體發文", "重複留言 x12"]),
					realComment("c-wait-5", "后里居民", "留言怎麼都長一樣？", "帳號 6 年 · 讚 97")
				] },
			{ id: "news-mob", stage: 2, src: "三粒新聞（虛構）", style: "聳動", time: "昨夜 23:41",
				title: "沒光科技爭議延燒！留言區一面倒，員工不敢按讚", comments: 918,
				body: "爭議延燒多日，留言區出現大量用詞相近的留言。有會員反映半夜收到陌生帳號私訊，家人也開始擔心。",
				body2: "記者實測：同一句話換個帳號出現十幾次，讚數整齊得像排隊。這些帳號多半剛創建、頭像還是預設圖（本台觀察）。",
				thread: [
					realComment("c-mob-1", "同事", "我同事不敢按讚了，怕被截圖。", "帳號 4 年 · 讚 231"),
					suspect("c-mob-2", "理性路人", "搞分裂、想紅、被利用，講完了。", "新帳號 · 讚 200", ["帳號剛創建", "凌晨 3 點集體發文"]),
					suspect("c-mob-3", "客觀觀察員", "被利用還不知道，搞分裂想紅。", "新帳號 · 讚 200", ["重複留言 x18", "預設頭像"]),
					suspect("c-mob-4", "路過的工程師", "想紅搞分裂，被利用。", "新帳號 · 讚 200", ["重複留言 x18", "讚數整齊得不自然"]),
					suspect("c-mob-5", "熱心民眾", "附上截圖自己看啦（圖已刪）", "新帳號 · 讚 199", ["沒來源截圖", "斷章取義"]),
					suspect("c-mob-7", "客觀觀察員", "員工就是貪心啦，給多少都不夠。", "新帳號 · 讚 200", ["把制度問題寫成貪心", "重複留言 x14"]),
					realComment("c-mob-6", "后里居民", "半夜三點一堆人同時留言，正常嗎？", "帳號 6 年 · 讚 154")
				] },
			{ id: "news-gossip", stage: 2, src: "平果日報（虛構）", style: "八卦", time: "今天 07:15",
				title: "獨家直擊！問條文的員工深夜被私訊圍攻", comments: 764,
				body: "本報直擊：員工只是問一句「條文在哪」，貼文被刪、帳號被警告，半夜還收到陌生帳號輪番私訊。",
				body2: "同事私下表示：「我也收到一樣的留言。」被圍攻的人不只一個。相關說法未獲證實，本報持續追蹤。",
				thread: [
					suspect("c-gos-1", "爆料公社粉絲", "聽說他們是被利用的啦，不要搞分裂。", "新帳號 · 讚 200", ["帳號剛創建", "聽說體，沒來源"]),
					suspect("c-gos-2", "路人甲", "不要被利用，不要搞分裂，想紅而已。", "新帳號 · 讚 200", ["重複留言 x9"]),
					realComment("c-gos-3", "夜班同事", "半夜私訊我也收到了。先截圖存證，不要回罵。", "帳號 2 年 · 讚 203")
				] },
			{ id: "news-tv", stage: 2, src: "TV不S（虛構）", style: "聳動", time: "整點新聞",
				title: "協議都簽了還能怎樣？專家：還沒追認，就還沒定案", comments: 521,
				body: "節目邀請學者討論：協議未經會員複決、未公開全文，程序爭議未解。會員大會與代表大會的權限，須依章程與工會法核對。",
				body2: "理監事解任本來就是會員大會可以討論的事，不是禁忌。重點是兩邊都要參與，不要等定案才問。",
				thread: [
					realComment("c-tv-1", "同事", "還沒追認就是還沒定案，這句先記起來。", "帳號 3 年 · 讚 178"),
					suspect("c-tv-2", "理性路人", "專家也被利用了啦，搞分裂。", "新帳號 · 讚 200", ["帳號剛創建", "貼標籤，不回答問題"]),
					suspect("c-tv-3", "客觀觀察員", "被利用，搞分裂，想紅。結案。", "新帳號 · 讚 200", ["重複留言 x7", "預設頭像"])
				] },
			{ id: "news-weekly", stage: 2, src: "鏡面週刊（虛構）", style: "調查", time: "本週出刊",
				title: "黑箱協議鐘：第 59 天，他們還在等一頁紙", comments: 433,
				body: "從 10/21 中午那則新聞開始，會員找條文找了五十九天。公告欄、群組、幹部口頭說明，就是沒有完整條文。",
				body2: "有人刪文、有人收到厚信封、有人半夜睡不著。也有人開始一張一張把委託書放到桌上。",
				thread: [
					realComment("c-wk-1", "同事", "刪得掉一則，刪不掉大家的手機。", "帳號 4 年 · 讚 266"),
					suspect("c-wk-2", "中立的我", "週刊也被利用了，不要搞分裂。", "新帳號 · 讚 200", ["凌晨 3 點集體發文", "重複留言 x11"])
				] },
			{ id: "news-ett", stage: 1, src: "一踢today（虛構）", style: "快訊", time: "即時更新",
				title: "快訊／沒光科技會員大會 1/10 登場，出席意向調查持續統計", comments: 289,
				body: "會員大會將討論公開協議、追認與理監事改選。能出席請出席，不能出席請書面委託，委託出席一樣算進成會人數。",
				body2: "出席意向調查持續統計中。意向調查不等於正式決議；會議資訊以正式公告為準。",
				thread: [
					realComment("c-ett-1", "夜班同事", "我那天值班，委託給信得過的人了。", "帳號 2 年 · 讚 143"),
					suspect("c-ett-2", "路過的工程師", "填什麼調查啦，都決定好了，不要被利用。", "新帳號 · 讚 200", ["帳號剛創建", "不實資訊：意向≠決議"])
				] },
			{ id: "news-petition", stage: 2, src: "連合報（虛構）", style: "嚴肅", time: "10/27 後",
				title: "8,817 人跨廠連署籌組關係企業工會，送件後已讀不回破千小時", comments: 612,
				body: "跨廠連署 8,817 人，10/27 成立大會（依公開報導）。送件後主管機關已讀不回，計時破千小時。",
				body2: "11/6 洩密報警、幹部約談、秘書長 10 萬交保（依公開報導）。桃園加台中已超過 8,000 人加入、連署 8,817 人，申請繳費都做了，關係企業工會的成立證書（牌照）卻還沒下來，卡在主管機關——陳情只得到一句「還在審查中」；兩家公司董事會曾完全一致（依公開報導，遊戲虛構化），關係明明顯而易見。",
				thread: [
					realComment("c-pet-1", "同事", "已讀不回破千小時，這也是一種回答嗎？", "帳號 3 年 · 讚 289"),
					suspect("c-pet-2", "理性路人", "連署都是被利用啦，搞分裂。", "新帳號 · 讚 200", ["帳號剛創建", "貼標籤，不回答問題"]),
					suspect("c-pet-3", "客觀觀察員", "不爽不要做，講完了。", "新帳號 · 讚 200", ["重複留言 x15", "凌晨 3 點集體發文"])
				] },
			{ id: "news-peace", stage: 2, src: "鏡面週刊（虛構）", style: "調查", time: "條款曝光",
				title: "和平義務條款曝光：8+2 年禁罷工、12 個月冷卻期", comments: 847,
				body: "曝光條款顯示和平義務 8+2 年禁罷工、12 個月冷卻期（依曝光內容）。會員問：簽下去，十年不能說話？",
				body2: "學者指出簽約前未讓會員複決、保密無正當性；會長表示大會前公開協議、承認程序有瑕疵（依各方說法，標明出處）。",
				thread: [
					realComment("c-pea-1", "夜班同事", "十年欸。先把條文給大家看，再來談追認。", "帳號 2 年 · 讚 312"),
					suspect("c-pea-2", "中立的我", "十年不用吵多好，不要搞分裂。", "新帳號 · 讚 200", ["重複留言 x10", "預設頭像"]),
					suspect("c-pea-3", "路過的工程師", "不爽不要做啦，被利用還不知道。", "新帳號 · 讚 200", ["帳號剛創建", "重複留言 x10"])
				] },
			{ id: "news-vote", stage: 3, src: "自遊時報（虛構）", style: "嚴肅", time: "意向投票後",
				title: "意向投票低谷：投票不到會員一半，投者 98.2% 不同意", comments: 503,
				body: "催票多日，出來投票仍不到台中廠會員一半（依公開報導）。投者 98.2% 不同意：4,907 票、4,822 不同意。",
				body2: "沒出來的人，有人怕被公司算計、有人覺得投了沒用、有人覺得滿意。不同意的人這麼多，站出來的人為什麼這麼少？",
				thread: [
					realComment("c-vot-1", "同事", "我投了不同意。沒出來的人，不是不在乎，是害怕。", "帳號 4 年 · 讚 274"),
					suspect("c-vot-2", "理性路人", "投票率低就是大家滿意啦，不要搞分裂。", "新帳號 · 讚 200", ["不實資訊：忽略 98.2%", "帳號剛創建"]),
					realComment("c-vot-3", "后里居民", "98.2% 欸，這數字還不夠大聲嗎？", "帳號 6 年 · 讚 161"),
					realComment("c-vot-4", "夜班同事", "我下班直接去投票。沒過半很失落，但那一票我很驕傲。", "帳號 2 年 · 讚 287")
				] },
			{ id: "news-board", stage: 3, src: "鏡面週刊（虛構）", style: "調查", time: "12/7–12/8",
				title: "敏感時刻董事名單突變：兩家公司董事改組至零重疊，併購謠傳四起", comments: 612,
				body: "12/7–12/8，兩家公司董事改組至零重疊（依公開報導，遊戲虛構化）。同事議論：這時候換董事，是想製造「兩家無關」的樣子嗎？關係企業工會證書還在審查，名單先變了。",
				body2: "群組同時流傳「台中要併購桃園廠」的說法——謠傳，未經證實，請勿轉傳當事實。不安是真的，消息真假要查證。",
				thread: [
					realComment("c-brd-1", "同事", "董事名單昨天還重疊，今天零重疊。審查還沒完，名單先換完？", "帳號 4 年 · 讚 264"),
					realComment("c-brd-2", "夜班同事", "併購那個是謠傳啦，先不要傳。可是大家會怕，是真的。", "帳號 2 年 · 讚 219"),
					suspect("c-brd-3", "理性路人", "兩家本來就無關，不要搞分裂。", "新帳號 · 讚 200", ["帳號剛創建", "重複留言 x10"])
				] },
			{ id: "news-dec17", stage: 4, src: "三粒新聞（虛構）", style: "聳動", time: "12/17",
				title: "12/17 突襲！調解前新增限制條文，另一組先達成調解", comments: 689,
				body: "調解前新增限制條文、另一組先達成調解，風向再亂（依公開報導）。有人動搖：是不是已經定案了？",
				body2: "還沒追認，就是還沒定案。委託書一張一張簽，進度朝 5,576 前進。",
				thread: [
					realComment("c-d17-1", "夜班同事", "差點動搖。看到委託書一疊，心又定下來了。", "帳號 2 年 · 讚 198"),
					suspect("c-d17-2", "客觀觀察員", "都調解完了，認命啦，不要被利用。", "新帳號 · 讚 200", ["帳號剛創建", "不實資訊：還沒追認"]),
					suspect("c-d17-3", "路人甲", "認命啦，搞分裂想紅而已。", "新帳號 · 讚 200", ["重複留言 x8"])
				] },
			{ id: "news-ledger", stage: 3, src: "中食電子報（虛構）", style: "嚴肅", time: "動員期間",
				title: "想看工會帳簿先開鏡頭？會員問：透明為什麼這麼難",
				comments: 388,
				body: "有會員反映，查詢工會帳簿時系統要求開啟鏡頭，否則無法瀏覽。相關說法未獲完整說明，本報持續追蹤。",
				body2: "同事苦笑：「看帳簿要開鏡頭，看協議要等近日。」大家要的不是特權，是公式、條文與帳目能被正常檢視。",
				thread: [
					realComment("c-led-1", "同事", "我只是想看帳簿，不是來視訊面試的。", "帳號 4 年 · 讚 241"),
					suspect("c-led-2", "理性路人", "開鏡頭而已，怕什麼？不要搞分裂。", "新帳號 · 讚 200", ["帳號剛創建", "貼標籤，不回答問題"]),
					realComment("c-led-3", "夜班同事", "透明如果要先交出自己的臉，那叫門檻，不叫公開。", "帳號 2 年 · 讚 219")
				] },
			{ id: "news-takeback", stage: 4, src: "民是新聞（虛構）", style: "在地", time: "今天",
				title: "讓我們拿回工會主控權：1/10 台中工會臨時會員大會拚成會", comments: 456,
				body: "會員大會將討論公開協議、追認與理監事改選。能出席請出席，不能出席請書面委託。出席意向調查持續統計中。",
				body2: "親自到場的，加上有效委託的，要超過全體會員的一半。會議資訊以正式公告為準。",
				thread: [
					realComment("c-tb-1", "同事", "委託書寫好了，折在口袋裡。1/10 見。", "帳號 3 年 · 讚 178"),
					realComment("c-tb-2", "夜班同事", "我那天值班，委託給信得過的人了。", "帳號 2 年 · 讚 143"),
					suspect("c-tb-3", "理性路人", "不要搞分裂，不要被利用，想紅而已。", "新帳號 · 讚 200", ["重複留言 x12", "帳號剛創建"])
				] }
		];
		const visible = all.filter((n) => n.stage <= st); // by beat only: no early spoilers
		// newest pressure first, agreement origin story stays reachable
		return visible.sort((a, b) => b.stage - a.stage);
	}
	let currentNewsId = null;
	function reportStatusText(rep) {
		if (!rep) return "";
		if (rep.status === "review") return "🚩 已檢舉 · 審核中";
		if (rep.status === "removed") return "🚩 檢舉成功 · 該留言已下架";
		if (rep.status === "limited") return "🚩 檢舉成功 · 帳號已被限制";
		if (rep.status === "real") return "💬 這看起來是真人同事喔，已取消檢舉";
		return "";
	}
	function commentHtml(c) {
		ensureSystems(state);
		const rep = state.reports[c.id];
		const removed = rep && (rep.status === "removed" || rep.status === "limited");
		const tags = c.real
			? `<span class="real-tag">真人同事的樣子</span>`
			: c.tags.map((t) => `<span class="suspect-tag">疑似網軍：${esc(t)}</span>`).join("");
		return `<div class="news-comment${removed ? " reported-removed" : ""}" data-comment="${c.id}">
<span class="nc-av">${esc(c.name[0])}</span>
<span style="flex:1;min-width:0"><b>${esc(c.name)}</b><br/>
<span class="nc-text">${removed ? "（留言已下架）" : esc(c.text)}</span><br/>
<span class="nc-meta">${esc(c.meta)}</span>
<span class="suspect-tags">${tags}</span>
<span class="nc-actions">
${rep ? `<span class="nc-report-status">${reportStatusText(rep)}</span>`
	: `<button class="nc-report-btn" data-report-open="${c.id}">🚩 檢舉</button>`}
</span>
<span class="nc-report-reasons hidden" id="report-reasons-${c.id}">
<small style="width:100%">檢舉理由：</small>
<button data-report="${c.id}" data-reason="假帳號洗版">假帳號洗版</button>
<button data-report="${c.id}" data-reason="不實資訊">不實資訊</button>
<button data-report="${c.id}" data-reason="騷擾">騷擾</button>
<button data-report-cancel="${c.id}">取消</button>
</span>
</span></div>`;
	}
	function findComment(commentId) {
		for (const n of newsItems()) {
			const c = n.thread.find((x) => x.id === commentId);
			if (c) return c;
		}
		return null;
	}
	function successfulReports() {
		return Object.values(state.reports || {}).filter((r) => r.status === "removed" || r.status === "limited").length;
	}
	function resolveReport(commentId, reason) {
		const rep = state.reports[commentId];
		if (!rep || rep.status !== "review") return;
		const successCount = successfulReports();
		rep.status = successCount % 2 === 0 ? "removed" : "limited";
		rep.resolvedAt = Date.now();
		save();
		gainEvidence("report");
		if (successCount + 1 >= 3) gainFragment("news");
		phoneNotify("檢舉結果", rep.status === "removed"
			? `你檢舉的留言已下架（${reason || rep.reason}）。洗版不是民意。`
			: `你檢舉的帳號已被限制（${reason || rep.reason}）。證據卡已累積。`,
			{ app: "news", unreadId: "report-" + commentId });
		refreshNewsArticle();
	}
	const reportTimers = new Set();
	function resumePendingReports() {
		ensureSystems(state);
		Object.entries(state.reports).forEach(([id, rep]) => {
			if (!rep || rep.status !== "review" || reportTimers.has(id)) return;
			reportTimers.add(id);
			const age = rep.atWall ? Date.now() - rep.atWall : 7000;
			setTimeout(() => { reportTimers.delete(id); resolveReport(id, rep.reason); }, Math.max(900, 7000 - age));
		});
	}
	function reportComment(commentId, reason) {
		ensureSystems(state);
		const c = findComment(commentId);
		if (!c || state.reports[commentId]) return;
		const first = !state.tutorials.report;
		if (first) { state.tutorials.report = true; }
		if (c.real) {
			state.reports[commentId] = { reason, status: "real", at: state.clockMin };
			save();
			toast("💬 等一下——這看起來是真人同事喔。\n帳號用了好幾年、講的是自己的事。意見不同可以討論，不用檢舉。", 5600);
			sfx("notify");
			refreshNewsArticle();
			return;
		}
		state.reports[commentId] = { reason, status: "review", at: state.clockMin, atWall: Date.now() };
		save();
		sfx("sent");
		toast(first
			? `🚩 【檢舉教學】已送出（${reason}）。\n看橘色標籤判斷疑似網軍；審核結果會通知你，成功還能累積證據卡。`
			: `🚩 檢舉已送出（${reason}），審核中。結果會通知你。`, 5200);
		refreshNewsArticle();
		// Review resolves a little later; if the player reloads first,
		// resumePendingReports() finishes it instead of leaving it stuck.
		resumePendingReports();
	}
	function refreshNewsArticle() {
		const el = $("#phone-content");
		if (!el || !phoneExpanded() || !currentNewsId) return;
		const idx = newsItems().findIndex((n) => n.id === currentNewsId);
		if (idx < 0) return;
		const scroll = el.scrollTop;
		el.innerHTML = newsArticleHtml(idx);
		el.scrollTop = scroll;
		bindPhoneNav(el);
		bindNewsArticle(el);
	}
 // Quest menu bindings: chapter tabs, tap-to-expand detail, navigate.
// Called from renderPhone (every app) and from the news article view.
function bindQuestMenu(el) {
el.querySelectorAll("[data-quest-chapter]").forEach((b) => b.addEventListener("click", () => {
questChapterFilter = b.dataset.questChapter;
sfx("click");
renderPhone();
}));
el.querySelectorAll("[data-quest-toggle]").forEach((b) => b.addEventListener("click", () => {
const d = el.querySelector("#quest-detail-" + b.dataset.questToggle);
if (!d) return;
const open = d.classList.toggle("hidden") === false;
b.setAttribute("aria-expanded", open? "true": "false");
if (open) setTimeout(() => b.scrollIntoView({ behavior: "smooth", block: "start"}), 60);
sfx("click");
}));
el.querySelectorAll("[data-quest-jump]").forEach((b) => b.addEventListener("click", () => {
sfx("click");
const openDetail = () => {
const head = document.querySelector('[data-quest-toggle="' + b.dataset.questJump + '"]');
const d = document.querySelector("#quest-detail-" + b.dataset.questJump);
if (!head || !d) return false;
d.classList.remove("hidden");
head.setAttribute("aria-expanded", "true");
const item = head.closest(".quest-item");
if (item) { item.classList.add("flash"); setTimeout(() => item.classList.remove("flash"), 1600); }
setTimeout(() => head.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
return true;
};
// detail may be filtered out by the chapter tabs: reset to 全部 first
if (!openDetail()) { questChapterFilter = "all"; renderPhone(); setTimeout(openDetail, 80); }
}));
el.querySelectorAll("[data-quest-nav]").forEach((b) => b.addEventListener("click", () => {
const act = b.dataset.questNav;
sfx("click");
if (act === "news") { phoneApp = "news"; renderPhone(); return;}
if (act === "ledger") { phoneApp = "ledger"; renderPhone(); return;}
if (act === "debate") { closePhone(); setTimeout(startDebate, 350); return;}
if (act === "relay") { startRelayPlanning([]); return;}
closePhone(); closePhone();
if (act === "main") { setTimeout(hintToObjective, 200); return;}
if (act === "store") {
walkTo(.72, 16.9, "spot:clerk");
toast("🧭 前往便利商店（餐廳正對面，過斑馬線就到）。", 4200);
return;
}
if (act.startsWith("npc:")) {
const id = act.slice(4);
const npc = NPCS.find((n) => n.id === id);
const [x, z] = NPC_APPROACH[id] || [NPC_POS[id][0], NPC_POS[id][1] + 1.7];
walkTo(x, z, id);
toast(`🧭 前往找${npc? npc.name: id}。到了先聽他的顧慮，再選說法。`, 4600);
}
}));
}
	// One physical tap can arrive as pointerup AND click (the scrolling
	// phone screen sometimes eats the click, so both are wired); this
	// guard makes sure it only counts once.
	let lastPhoneTap = { key: "", at: 0 };
	function phoneTapOnce(key, windowMs) {
		const now = Date.now();
		if (lastPhoneTap.key === key && now - lastPhoneTap.at < (windowMs || 600)) return false;
		lastPhoneTap = { key, at: now };
		return true;
	}
	function toggleLike(b) {
		if (!b || !phoneTapOnce("like:" + b.dataset.like)) return;
		ensureSystems(state);
		const id = b.dataset.like;
		const nowLiked = !state.socialLikes[id];
		if (nowLiked) state.socialLikes[id] = 1; else delete state.socialLikes[id];
		save(); sfx(nowLiked ? "notify" : "click");
		try { navigator.vibrate?.(nowLiked ? [12, 30, 12] : 6); } catch {}
		// Update in place: heart turns red, count +1, pop animation --
		// and the feed does not jump back to the top.
		b.classList.toggle("liked", nowLiked);
		b.setAttribute("aria-pressed", String(nowLiked));
		const heart = b.querySelector(".heart"), count = b.querySelector(".like-count");
		if (heart) heart.textContent = nowLiked ? "♥" : "♡";
		if (count) count.textContent = (Number(b.dataset.likes || 0) + (nowLiked ? 1 : 0)).toLocaleString();
		if (nowLiked) { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }
	}
	function sendMsgReply(el) {
		if (!phoneTapOnce("msg-send")) return;
		ensureSystems(state);
		const ch = currentMsgChallenge();
		const input = el.querySelector("#msg-reply-text");
		const text = (input?.value || "").trim().slice(0, 200);
		if (!text) { toast("先在輸入框打一句話回他吧。", 2400); input?.focus(); return; }
		const { score, hits, bad } = scoreMsgReply(ch, text);
		const first = !state.msgReply.done[ch.id];
		if (first) {
			state.support = Math.max(0, Math.min(100, state.support + score * 2));
			state.stats.solidarity = clampStat(state.stats.solidarity + Math.sign(score) * Math.min(3, Math.abs(score)));
		}
		state.msgReply.done[ch.id] = { score, text };
		state.msgReply.lastSent = text;
		state.msgReply.last = score >= 5
			? `🎯 切中重點（${hits}/3）！同事回：「你這樣講，我就懂了。」支持度 ${state.support}／100，風向往我們這邊。`
			: score >= 2
				? `👍 有講到一些（${hits}/3）。支持度 ${state.support}／100——再補一句重點會更好。`
				: bad
					? `🌪️ 這句話被截圖轉傳了，風向被帶走。支持度 ${state.support}／100。先聽完，再回應。`
					: `💬 他已讀了，沒回。支持度 ${state.support}／100——${ch.hint}`;
		save(); sfx(score >= 2 ? "quest" : "click"); refreshHud();
		renderPhone();
		// land at the bottom of the thread, where your sent bubble is
		const pc = $("#phone-content");
		if (pc) pc.scrollTop = pc.scrollHeight;
	}
	function bindNewsArticle(el) {
		el.querySelectorAll("[data-news-open]").forEach((b) => b.addEventListener("click", () => {
			openNewsArticle(Number(b.dataset.newsOpen), el);
		}));
		el.querySelectorAll("[data-news-back]").forEach((b) => b.addEventListener("click", () => {
			currentNewsId = null;
			sfx("click");
			renderPhone();
		}));
		el.querySelectorAll("[data-news-cat]").forEach((b) => b.addEventListener("click", () => {
			newsCatFilter = b.dataset.newsCat;
			sfx("click");
			renderPhone();
		}));
		bindQuestMenu(el);
		// dinner: eat, pick stars, submit review -> shop reply
		el.querySelectorAll("[data-dinner-eat]").forEach((b) => b.addEventListener("click", () => {
			const d = DINNERS.find((x) => x.id === b.dataset.dinnerEat);
			if (!d || state.money < d.price || !phoneTapOnce("dinner:" + d.id, 2000)) return;
			ensureSystems(state);
			state.money -= d.price;
			state.energy = clampStat(state.energy + d.energy);
			state.clockMin += 40;
			state.dinner.eaten[d.id] = (state.dinner.eaten[d.id] || 0) + 1;
			save(); sfx("quest"); refreshHud();
			toast(`${d.ico} ${d.name}的${d.dish}吃完了，精力 +${d.energy}。留個星級評價吧。`, 3600);
			renderPhone(true);
		}));
		el.querySelectorAll("[data-dinner-star]").forEach((b) => b.addEventListener("click", () => {
			const [id, n] = b.dataset.dinnerStar.split(":");
			const row = el.querySelector(`[data-star-row="${id}"]`);
			if (row) { row.dataset.pick = n; row.querySelectorAll(".star-btn").forEach((x, i) => x.classList.toggle("on", i < Number(n))); }
			sfx("click");
		}));
		el.querySelectorAll("[data-dinner-submit]").forEach((b) => b.addEventListener("click", () => {
			const d = DINNERS.find((x) => x.id === b.dataset.dinnerSubmit);
			if (!d) return;
			ensureSystems(state);
			const row = el.querySelector(`[data-star-row="${d.id}"]`);
			const stars = Number(row?.dataset.pick || state.dinner.reviews[d.id]?.stars || 5);
			const text = (el.querySelector("#dinner-text-" + d.id)?.value || "").trim().slice(0, 120);
			state.dinner.reviews[d.id] = { stars, text, reply: shopReply(d, stars, text) };
			save(); sfx("notify");
			toast(`⭐ 已評價${d.name} ${stars} 星，店家回覆了。`, 3200);
			renderPhone(true);
		}));
				// social apps: hearts only (red + count + pop, in place)
		el.querySelectorAll("[data-like]").forEach((b) => b.addEventListener("click", () => toggleLike(b)));
		// typed LINE reply: the chat input box itself + green send button
		el.querySelector("#msg-reply-send")?.addEventListener("click", () => sendMsgReply(el));
		el.querySelector("#msg-reply-text")?.addEventListener("keydown", (e) => {
			if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); sendMsgReply(el); }
		});
		el.querySelectorAll("[data-report-open]").forEach((b) => b.addEventListener("click", () => {
			el.querySelector("#report-reasons-" + b.dataset.reportOpen)?.classList.toggle("hidden");
			sfx("click");
		}));
		el.querySelectorAll("[data-report-cancel]").forEach((b) => b.addEventListener("click", () => {
			el.querySelector("#report-reasons-" + b.dataset.reportCancel)?.classList.add("hidden");
		}));
		el.querySelectorAll("[data-report]").forEach((b) => b.addEventListener("click", () => {
			reportComment(b.dataset.report, b.dataset.reason);
		}));
	}
	function openNewsArticle(i, el) {
		const n = newsItems()[i];
		if (!n) return;
		currentNewsId = n.id;
		markNewsRead(n.id);
		gainFragment("news");
		if (n.id === "news-dec17") gainMeme("net");
		if (n.id === "news-waiting") gainMeme("soon");
		el.innerHTML = newsArticleHtml(i);
		el.scrollTop = 0;
		bindPhoneNav(el);
		bindNewsArticle(el);
		sfx("click");
	}
	// ===== News presentation: category / byline / scene photo per story.
	// Photos are canvas-drawn scene illustrations generated in-game
	// (factory, meeting, ballot box, phone at night...), never stock icons.
	const NEWS_META = {
		"news-sept": ["勞資", "林小芬", "台中", "meeting", "說明會現場擠滿會員，四大訴求攤在桌上談。"],
		"news-agreement": ["焦點", "陳志遠", "台中", "factory", "沒光科技廠區外觀。協議簽了，完整條文仍未公開。"],
		"news-waiting": ["焦點", "林小芬", "后里", "board", "公告欄換了新紙，就是沒有協議條文那一頁。"],
		"news-mob": ["社會", "高志豪", "台中", "phone", "半夜的手機螢幕：留言一面倒，私訊一直跳。"],
		"news-gossip": ["社會", "蔡依庭", "台中", "phone", "深夜被陌生帳號輪番私訊，截圖一張一張存。"],
		"news-tv": ["焦點", "主播台", "攝影棚", "tv", "節目邀請學者討論：還沒追認，就還沒定案。"],
		"news-weekly": ["調查", "專題組", "台中", "document", "桌上的文件與紅色印章——條文那一頁，還是空白。"],
		"news-ett": ["即時", "即時中心", "台中", "ballot", "出席意向調查持續統計，委託書一張一張簽。"],
		"news-petition": ["勞資", "林小芬", "桃園／台中", "crowd", "跨廠連署 8,817 人，送件後已讀不回破千小時。"],
		"news-peace": ["調查", "專題組", "台中", "document", "曝光條款攤在桌上：8+2 年，十年不能說話？"],
		"news-vote": ["勞資", "陳志遠", "台中", "ballot", "意向投票開票夜：投者 98.2% 不同意。"],
		"news-board": ["調查", "專題組", "台中", "org", "董事名單對照表：昨天還重疊，今天零重疊。"],
		"news-dec17": ["焦點", "高志豪", "台中", "meeting", "調解前新增限制條文，風向再亂，會員穩住。"],
		"news-ledger": ["社會", "蔡依庭", "台中", "ledger", "想看帳簿先開鏡頭？取景框對準自己的臉。"],
		"news-takeback": ["地方", "林小芬", "后里", "ferris", "后里夜空下，摩天輪亮著。1/10，一起去把會開成。"]
	};
	const newsMeta = (n) => {
		const m = NEWS_META[n.id] || ["焦點", "即時中心", "台中", "factory", "沒光科技廠區示意圖。"];
		return { cat: m[0], reporter: m[1], place: m[2], kind: m[3], caption: m[4],
			views: ((n.comments * 173 + 4200) / 10000).toFixed(1) + " 萬" };
	};
	const newsImgCache = {};
	function newsImage(n) {
		if (newsImgCache[n.id]) return newsImgCache[n.id];
		const kind = newsMeta(n).kind;
		const c = document.createElement("canvas");
		c.width = 640; c.height = 360;
		const g = c.getContext("2d");
		let seed = 7;
		for (const ch of n.id) seed = (seed * 31 + ch.charCodeAt(0)) % 9973;
		const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
		const sky = (top, bot) => { const gr = g.createLinearGradient(0, 0, 0, 360); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 640, 360); };
		const person = (x, y, s, col) => {
			g.fillStyle = col;
			g.beginPath(); g.arc(x, y, 13 * s, 0, 7); g.fill();
			g.beginPath(); g.ellipse(x, y + 30 * s, 20 * s, 17 * s, 0, Math.PI, 0); g.fill();
		};
		const crowd = (y0, rows, dark) => {
			for (let r = 0; r < rows; r++) for (let i = 0; i < 11; i++) {
				const x = 34 + i * 58 + rnd() * 18, y = y0 + r * 44 + rnd() * 8, s = .8 + r * .28;
				person(x, y, s, dark ? `rgba(18,22,34,${.72 + r * .1})` : ["#3c5a78", "#7a4a3a", "#4c7a5a", "#5a4a7a", "#8a6a3a"][(i + r) % 5]);
			}
		};
		const factory = () => {
			sky("#9fc7e8", "#e8eef2");
			g.fillStyle = "#f5d78a"; g.beginPath(); g.arc(556, 58, 30, 0, 7); g.fill();
			g.fillStyle = "#7a9a6a"; g.fillRect(0, 292, 640, 68);
			g.fillStyle = "#c8ccd2"; g.fillRect(58, 74, 524, 218);
			g.fillStyle = "#9aa0a8"; g.fillRect(58, 74, 524, 34);
			for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? "#4c8a4a" : "#5d9a52"; g.fillRect(84 + i * 56, 108, 30, 184); }
			g.fillStyle = "rgba(30,40,60,.55)";
			for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) g.fillRect(78 + i * 43, 122 + r * 44, 24, 16);
			g.fillStyle = "#1450a0"; g.font = "900 34px 'Noto Sans TC',sans-serif"; g.textAlign = "center";
			g.fillText("沒光科技", 320, 100);
			g.fillStyle = "#4a5058"; g.fillRect(0, 318, 640, 42);
			g.fillStyle = "#f4efe4"; for (let i = 0; i < 8; i++) g.fillRect(18 + i * 82, 336, 42, 6);
			for (let i = 0; i < 6; i++) { g.fillStyle = "#3f7a44"; g.beginPath(); g.arc(40 + i * 112, 300, 24, 0, 7); g.fill(); }
			person(150, 306, .8, "#24304a"); person(492, 310, .8, "#7a2e3a");
		};
		if (kind === "factory") factory();
		else if (kind === "meeting" || kind === "crowd") {
			sky("#2a3350", "#141b2c");
			g.fillStyle = "#f4efe4"; g.fillRect(70, 42, 500, 92);
			g.fillStyle = "#c8102e"; g.fillRect(70, 42, 500, 14);
			g.fillStyle = "#191c22"; g.font = "900 44px 'Noto Sans TC',sans-serif"; g.textAlign = "center";
			g.fillText(kind === "crowd" ? "連署 8,817 人" : "讓我們拿回主控權", 320, 104);
			g.fillStyle = "#e8b64c"; g.fillRect(96, 152, 448, 10);
			for (let i = 0; i < 7; i++) {
				const x = 66 + i * 84;
				g.fillStyle = "#f7f3e8"; g.fillRect(x, 176 + rnd() * 16, 58, 44);
				g.fillStyle = "#c8102e"; g.font = "900 21px 'Noto Sans TC',sans-serif";
				g.fillText(["條文呢？", "1/10 見", "出席！", "委託書", "公開！", "成會", "團結"][i], x + 29, 206 + rnd() * 10);
			}
			crowd(252, 3, true);
		} else if (kind === "phone") {
			sky("#0d1220", "#1c2742");
			g.fillStyle = "#eef4ff"; g.beginPath(); g.arc(566, 54, 24, 0, 7); g.fill();
			g.fillStyle = "#10182c"; g.beginPath(); g.arc(556, 48, 21, 0, 7); g.fill();
			for (let i = 0; i < 46; i++) { g.fillStyle = "rgba(255,255,255,.75)"; g.fillRect(rnd() * 640, rnd() * 200, 2.4, 2.4); }
			g.fillStyle = "#05070b"; g.beginPath(); g.roundRect(238, 26, 164, 322, 26); g.fill();
			g.fillStyle = "#e9edf2"; g.beginPath(); g.roundRect(248, 40, 144, 294, 16); g.fill();
			for (let i = 0; i < 5; i++) {
				const y = 62 + i * 54, left = i % 2 === 0;
				g.fillStyle = left ? "#ffffff" : "#bfe3c8";
				g.beginPath(); g.roundRect(left ? 258 : 292, y, 92, 38, 12); g.fill();
				g.fillStyle = "rgba(25,28,34,.55)";
				g.fillRect((left ? 268 : 302), y + 11, 66, 6); g.fillRect((left ? 268 : 302), y + 23, 44, 6);
			}
			g.fillStyle = "#ff3b30"; g.beginPath(); g.arc(402, 40, 17, 0, 7); g.fill();
			g.fillStyle = "#fff"; g.font = "900 19px sans-serif"; g.textAlign = "center"; g.fillText("99+", 402, 47);
			person(112, 268, 1.5, "#0a0e18"); person(528, 276, 1.35, "#0a0e18");
		} else if (kind === "document") {
			sky("#4a3a2c", "#2c2118");
			g.fillStyle = "#6a4a30"; g.fillRect(0, 252, 640, 108);
			g.save(); g.translate(320, 188); g.rotate(-.045);
			g.fillStyle = "rgba(0,0,0,.4)"; g.fillRect(-168, -118, 352, 252);
			g.fillStyle = "#f7f3e8"; g.fillRect(-176, -128, 352, 252);
			g.fillStyle = "#191c22"; g.font = "900 30px 'Noto Sans TC',sans-serif"; g.textAlign = "center";
			g.fillText("協議條文", 0, -82);
			g.fillStyle = "rgba(25,28,34,.5)";
			for (let i = 0; i < 6; i++) g.fillRect(-138, -56 + i * 26, 276 - (i % 3) * 52, 9);
			g.fillStyle = "#101216"; g.fillRect(-138, 30, 276, 34);
			g.fillStyle = "#f5d78a"; g.font = "900 22px 'Noto Sans TC',sans-serif"; g.fillText("？？？ 近日說明 ？？？", 0, 54);
			g.strokeStyle = "#c8102e"; g.lineWidth = 5;
			g.beginPath(); g.arc(112, 88, 34, 0, 7); g.stroke();
			g.fillStyle = "#c8102e"; g.font = "900 20px 'Noto Sans TC',sans-serif"; g.fillText("已簽", 112, 95);
			g.restore();
			g.strokeStyle = "#e8b64c"; g.lineWidth = 9;
			g.beginPath(); g.arc(508, 108, 42, 0, 7); g.stroke();
			g.beginPath(); g.moveTo(538, 140); g.lineTo(584, 192); g.stroke();
		} else if (kind === "ballot") {
			sky("#bcd8ee", "#eef2e8");
			g.fillStyle = "#8a94a4"; g.fillRect(0, 300, 640, 60);
			g.fillStyle = "#f4efe4"; g.fillRect(56, 52, 528, 74);
			g.fillStyle = "#1450a0"; g.font = "900 38px 'Noto Sans TC',sans-serif"; g.textAlign = "center";
			g.fillText("1/10 會員大會・意向調查", 320, 100);
			g.fillStyle = "#24304a"; g.fillRect(252, 196, 136, 112);
			g.fillStyle = "#e8b64c"; g.fillRect(252, 196, 136, 16);
			g.fillStyle = "#05070b"; g.fillRect(292, 188, 56, 10);
			g.save(); g.translate(320, 158); g.rotate(.1);
			g.fillStyle = "#ffffff"; g.fillRect(-34, -44, 68, 56);
			g.strokeStyle = "#c8102e"; g.lineWidth = 6;
			g.beginPath(); g.moveTo(-16, -18); g.lineTo(-4, -4); g.lineTo(20, -32); g.stroke();
			g.restore();
			for (let i = 0; i < 4; i++) person(96 + i * 52, 258, 1.05, ["#3c5a78", "#7a4a3a", "#4c7a5a", "#5a4a7a"][i]);
			for (let i = 0; i < 3; i++) person(448 + i * 56, 262, 1.05, ["#8a6a3a", "#3c5a78", "#7a2e3a"][i]);
		} else if (kind === "board") {
			sky("#d8e2ea", "#f0ead8");
			g.fillStyle = "#7a5a3c"; g.fillRect(52, 40, 536, 252);
			g.fillStyle = "#e9e2cf"; g.fillRect(68, 56, 504, 220);
			for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) {
				const x = 88 + i * 124, y = 74 + r * 68;
				g.fillStyle = ["#ffffff", "#ffe9a8", "#dce8f5", "#f2d7d7"][(i + r) % 4];
				g.save(); g.translate(x + 48, y + 26); g.rotate((rnd() - .5) * .07); g.fillRect(-48, -26, 96, 52); g.restore();
				g.fillStyle = "rgba(25,28,34,.55)";
				g.fillRect(x + 12, y + 14, 72, 7); g.fillRect(x + 12, y + 29, 50, 7);
				g.fillStyle = "#c8102e"; g.beginPath(); g.arc(x + 48, y + 6, 5, 0, 7); g.fill();
			}
			g.fillStyle = "#ffffff"; g.beginPath(); g.arc(516, 292, 42, 0, 7); g.fill();
			g.strokeStyle = "#191c22"; g.lineWidth = 5; g.beginPath(); g.arc(516, 292, 42, 0, 7); g.stroke();
			g.beginPath(); g.moveTo(516, 292); g.lineTo(516, 264); g.moveTo(516, 292); g.lineTo(538, 304); g.stroke();
			person(128, 300, 1.25, "#24304a");
		} else if (kind === "org") {
			sky("#26314c", "#141b2c");
			g.fillStyle = "#f4efe4"; g.font = "900 30px 'Noto Sans TC',sans-serif"; g.textAlign = "center";
			g.fillText("董事名單對照", 320, 52);
			for (const [cx, title] of [[168, "台中廠"], [472, "桃園廠"]]) {
				g.fillStyle = "#e8b64c"; g.font = "900 24px 'Noto Sans TC',sans-serif"; g.fillText(title, cx, 92);
				for (let i = 0; i < 4; i++) {
					g.fillStyle = i < 2 ? "#3a4a68" : "#f7f3e8";
					g.beginPath(); g.roundRect(cx - 92, 112 + i * 54, 184, 40, 9); g.fill();
					g.fillStyle = i < 2 ? "#c3cade" : "#191c22";
					g.font = "800 19px 'Noto Sans TC',sans-serif";
					g.fillText(i < 2 ? "董事 ○○○（已更換）" : "董事 ○○○", cx, 138 + i * 54);
				}
			}
			g.strokeStyle = "#ff5040"; g.lineWidth = 6; g.setLineDash([12, 9]);
			g.beginPath(); g.moveTo(268, 150); g.lineTo(372, 150); g.stroke(); g.setLineDash([]);
			g.fillStyle = "#ff5040"; g.font = "900 34px sans-serif"; g.fillText("✕", 320, 162);
			g.fillStyle = "#ffe9a8"; g.font = "900 23px 'Noto Sans TC',sans-serif";
			g.fillText("重疊 → 零重疊（審查還沒完）", 320, 342);
		} else if (kind === "ledger") {
			sky("#2c3242", "#171c28");
			g.save(); g.translate(320, 196);
			g.fillStyle = "#5d3b22"; g.beginPath(); g.roundRect(-196, -122, 392, 244, 14); g.fill();
			g.fillStyle = "#f7f3e8"; g.fillRect(-178, -106, 172, 212); g.fillRect(6, -106, 172, 212);
			g.fillStyle = "rgba(25,28,34,.5)";
			for (let i = 0; i < 7; i++) { g.fillRect(-158, -78 + i * 26, 132 - (i % 3) * 30, 8); g.fillRect(26, -78 + i * 26, 132 - (i % 2) * 36, 8); }
			g.fillStyle = "#191c22"; g.font = "900 25px 'Noto Sans TC',sans-serif"; g.textAlign = "center";
			g.fillText("工會帳簿", 0, -126);
			g.restore();
			g.strokeStyle = "#ffffff"; g.lineWidth = 7;
			for (const [x, y, dx, dy] of [[92, 52, 1, 1], [548, 52, -1, 1], [92, 316, 1, -1], [548, 316, -1, -1]]) {
				g.beginPath(); g.moveTo(x + dx * 52, y); g.lineTo(x, y); g.lineTo(x, y + dy * 52); g.stroke();
			}
			g.fillStyle = "#ff3b30"; g.beginPath(); g.arc(116, 78, 11, 0, 7); g.fill();
			g.fillStyle = "#fff"; g.font = "900 22px sans-serif"; g.textAlign = "left"; g.fillText("REC", 136, 86);
		} else if (kind === "tv") {
			sky("#101c30", "#0a101e");
			g.fillStyle = "#18243c"; g.fillRect(36, 34, 568, 238);
			g.fillStyle = "#c8102e"; g.fillRect(36, 34, 150, 44);
			g.fillStyle = "#fff"; g.font = "900 30px 'Noto Sans TC',sans-serif"; g.textAlign = "center";
			g.fillText("快訊", 111, 66);
			g.textAlign = "left"; g.font = "900 40px 'Noto Sans TC',sans-serif";
			g.fillText("勞資達成協議", 64, 142);
			g.fillStyle = "#f5d78a"; g.font = "800 28px 'Noto Sans TC',sans-serif";
			g.fillText("完整條文近日公布？", 64, 190);
			g.fillStyle = "#24304a"; g.fillRect(36, 226, 568, 46);
			g.fillStyle = "#9fd4f2"; g.font = "700 23px 'Noto Sans TC',sans-serif";
			g.fillText("跑馬燈：還沒追認，就是還沒定案・1/10 會員大會", 56, 257);
			g.fillStyle = "#3a2c20"; g.fillRect(120, 292, 400, 52);
			person(320, 262, 1.5, "#101216");
			g.fillStyle = "#f2c9a4"; g.beginPath(); g.arc(320, 262, 20, 0, 7); g.fill();
		} else if (kind === "ferris") {
			sky("#1c2a4c", "#e8a56a");
			g.fillStyle = "#f7f3e8"; g.beginPath(); g.arc(96, 62, 22, 0, 7); g.fill();
			g.strokeStyle = "#eef4fa"; g.lineWidth = 6;
			g.beginPath(); g.arc(420, 158, 118, 0, 7); g.stroke();
			for (let i = 0; i < 8; i++) {
				const a = i / 8 * Math.PI * 2, x = 420 + Math.cos(a) * 118, y = 158 + Math.sin(a) * 118;
				g.lineWidth = 3; g.beginPath(); g.moveTo(420, 158); g.lineTo(x, y); g.stroke();
				g.fillStyle = ["#e8b64c", "#7ed491", "#64b5f6", "#f28a7a"][i % 4];
				g.beginPath(); g.roundRect(x - 15, y - 4, 30, 34, 7); g.fill();
			}
			g.strokeStyle = "#dfe8f2"; g.lineWidth = 8;
			g.beginPath(); g.moveTo(420, 158); g.lineTo(352, 330); g.moveTo(420, 158); g.lineTo(488, 330); g.stroke();
			g.fillStyle = "#24304a"; g.fillRect(0, 316, 640, 44);
			for (let i = 0; i < 9; i++) { g.fillStyle = "#ffe3b3"; g.beginPath(); g.arc(36 + i * 72, 330, 5, 0, 7); g.fill(); }
			crowd(288, 1, true);
		} else factory();
		// photo grain + vignette so it reads as a picture, not a flat icon
		for (let i = 0; i < 900; i++) {
			g.fillStyle = rnd() > .5 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.06)";
			g.fillRect(rnd() * 640, rnd() * 360, 2, 2);
		}
		const vg = g.createRadialGradient(320, 180, 190, 320, 180, 430);
		vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,.34)");
		g.fillStyle = vg; g.fillRect(0, 0, 640, 360);
		newsImgCache[n.id] = c.toDataURL("image/jpeg", .85);
		return newsImgCache[n.id];
	}
	let newsCatFilter = "全部";
	function newsListHtml(back) {
		ensureSystems(state);
		const items = newsItems();
		const readNews = new Set(state.phoneRead.news);
		const unread = items.filter((n) => !readNews.has(n.id)).length;
		const cats = ["全部", ...new Set(items.map((n) => newsMeta(n).cat))];
		if (!cats.includes(newsCatFilter)) newsCatFilter = "全部";
		const shown = items.map((n, i) => ({ n, i })).filter(({ n }) => newsCatFilter === "全部" || newsMeta(n).cat === newsCatFilter);
		const hero = shown[0];
		const rest = shown.slice(1);
		const hot = items.map((n, i) => ({ n, i })).sort((a, b) => b.n.comments - a.n.comments).slice(0, 5);
		const catCls = (cat) => cat === "勞資" ? " blue" : cat === "地方" ? " green" : cat === "調查" ? " purple" : "";
		const byline = (n) => {
			const m = newsMeta(n);
			return `<span class="nb-src">${esc(n.src)}</span><span>${esc(n.time)}</span><span>記者${esc(m.reporter)}／${esc(m.place)}報導</span><span>💬 留言 ${n.comments}</span><span>閱讀 ${m.views}</span>`;
		};
		return `${back}<div class="news-sheet">
<div class="news-masthead"><span class="nm-logo">即時新聞</span><span class="nm-sub">諧音媒體・虛構新聞<br/>改編自真實經歷</span><span class="nm-time">${fmtClock(state.clockMin)} 更新</span></div>
<div class="news-cats">${cats.map((cat) => `<button class="news-cat${cat === newsCatFilter ? " on" : ""}" data-news-cat="${esc(cat)}">${esc(cat)}</button>`).join("")}</div>
<div class="news-ticker"><span class="nt-tag">快訊</span><span>協議簽了，完整條文呢？1/10 台中工會臨時會員大會拚成會——還沒追認，就是還沒定案。</span></div>
${hero ? `<button class="news-hero" data-news-open="${hero.i}">
<img src="${newsImage(hero.n)}" alt="${esc(newsMeta(hero.n).caption)}"/>
<span class="nh-body"><span class="news-cat-tag${catCls(newsMeta(hero.n).cat)}">${esc(newsMeta(hero.n).cat)}</span>
<span class="nh-title">${readNews.has(hero.n.id) ? "" : `<span class="news-unread-dot"></span>`}${esc(hero.n.title)}</span>
<span class="nh-sum">${esc(hero.n.body)}</span>
<span class="news-byline">${byline(hero.n)}</span></span></button>` : ""}
<figure class="card poster-card"><img src="${sceneArt("poster")}" alt="宣傳文宣海報：讓我們拿回工會主控權，1/10 拚成會"/><figcaption>📣 宣傳文宣（虛構海報）· 讓我們拿回工會主控權——1/10 台中工會臨時會員大會，拚成會、改選理監事。能出席請出席，不能出席請書面委託。</figcaption></figure>
<div class="news-hot"><h4><span class="hot-fire">🔥 熱門排行</span>・留言最多</h4>
${hot.map(({ n, i }, r) => `<button class="news-hot-row" data-news-open="${i}"><span class="hot-rank">${r + 1}</span><span class="hot-title">${esc(n.title)}</span><span class="hot-meta">💬 ${n.comments}</span></button>`).join("")}
</div>
<button class="list-btn" id="btn-debate">⚔️ 回應洗版留言（辯論對峙）${beatUnlocked("debate") ? (state.debate.done ? "· 已回擊成功，可重玩" : "") : "· 🔒 還沒走到那一段"} ›</button>
<div class="card"><b>${unread ? `${unread} 則未讀` : "全部已讀 ✓"}</b> · 檢舉成功 ${successfulReports()}／3（集滿得微光碎片）<br/><small>點開新聞看留言：橘色標籤是疑似網軍特徵，先判斷再檢舉。真同事留言不要亂檢舉。</small></div>
${rest.map(({ n, i }) => {
			const m = newsMeta(n);
			return `<button class="news-list-card${readNews.has(n.id) ? "" : " unread"}" data-news-open="${i}">
<img src="${newsImage(n)}" alt="${esc(m.caption)}"/>
<span class="nl-main"><span><span class="news-cat-tag${catCls(m.cat)}">${esc(m.cat)}</span> <span class="news-style">${esc(n.style)}</span></span>
<span class="nl-title">${readNews.has(n.id) ? "" : `<span class="news-unread-dot"></span>`}${esc(n.title)}</span>
<span class="nl-meta"><span class="nl-src">${esc(n.src)}</span><span>${esc(n.time)}</span><span>💬 ${n.comments}</span><span>閱讀 ${m.views}</span></span></span></button>`;
		}).join("")}
<p style="font-size:.82em;color:#767c86;line-height:1.6;margin:.6rem 0 0">諧音媒體、虛構新聞，改編自真實經歷；爭議說法標明出處。配圖為遊戲場景示意圖。</p>
</div>`;
	}
	function newsArticleHtml(i) {
		const items = newsItems();
		const n = items[i] || items[0];
		const m = newsMeta(n);
		const catCls = m.cat === "勞資" ? " blue" : m.cat === "地方" ? " green" : m.cat === "調查" ? " purple" : "";
		const hot = items.map((x, xi) => ({ x, xi })).filter(({ x }) => x.id !== n.id)
			.sort((a, b) => b.x.comments - a.x.comments).slice(0, 3);
		return `<button class="list-btn" data-news-back="1">‹ 回新聞列表</button>
<article class="news-article">
<div class="na-kicker"><span class="news-cat-tag${catCls}">${esc(m.cat)}</span><span class="na-src">${esc(n.src)}</span><span class="news-style">${esc(n.style)}</span></div>
<h2>${esc(n.title)}</h2>
<div class="na-byline">記者${esc(m.reporter)}／${esc(m.place)}報導<br/>${esc(n.time)} 發布・${fmtClock(state.clockMin)} 更新・💬 留言 ${n.comments}・閱讀 ${m.views}</div>
<figure><img src="${newsImage(n)}" alt="${esc(m.caption)}"/><figcaption>▲ ${esc(m.caption)}（遊戲場景示意圖）</figcaption></figure>
<div class="na-body"><p>${esc(n.body)}</p><p>${esc(n.body2 || "")}</p></div>
<div class="na-key"><b>新聞重點</b>：還沒追認，就是還沒定案。能出席請出席，不能出席請書面委託；會議資訊以正式公告為準。</div>
<div class="news-hot"><h4><span class="hot-fire">🔥 熱門新聞</span></h4>
${hot.map(({ x, xi }, r) => `<button class="news-hot-row" data-news-open="${xi}"><span class="hot-rank">${r + 1}</span><span class="hot-title">${esc(x.title)}</span><span class="hot-meta">💬 ${x.comments}</span></button>`).join("")}
</div>
<div class="na-comments-head">💬 留言 ${n.comments}</div>
<p style="font-size:.86em;color:#5a6068;line-height:1.6;margin:.2em 0">橘色標籤＝疑似網軍特徵（新帳號、預設頭像、重複留言、凌晨集體發文、讚數整齊）。先判斷，再檢舉；真同事的留言不要亂檢舉。</p>
<div class="news-comments">${n.thread.map(commentHtml).join("")}</div>
<p style="font-size:.85em;color:#767c86;line-height:1.6">分辨方法在「工會資訊」裡。檢舉成功會累積證據卡，辯論時出示「檢舉紀錄」能回擊洗版長文。來源：${esc(n.src)}（諧音虛構媒體）・爭議說法依出處標明。</p>
</article>`;
	}
	
// ===== 脆文 / 低卡板：諧音社群 App（內容虛構，只能按愛心看看）=====
// Posts unlock with story beats: daily life first, event reactions
// as the story turns. No posting, no comments -- just hearts.
const SOCIAL_POSTS = {
cuicui: [
{ id: "c1", art: "noodle", beat: 0, user: "夜班小安", color: "#c96a8a", time: "11:58", likes: 128,
text: "餐廳今天番茄牛肉麵。吃飽才有力氣想事情，這句話是真的。"},
{ id: "c2", art: "ferris", beat: 0, user: "后里日常", color: "#7ab86a", time: "12:20", likes: 342,
text: "下班路過摩天輪，燈亮著。加班的日子，至少夜景沒缺席。"},
{ id: "c3", beat: 1, user: "同事A", color: "#5a7fc9", time: "12:03", likes: 891,
text: "為什麼是新聞先知道，我們最後才知道？條文呢？"},
{ id: "c4", art: "board", beat: 1, user: "近日說明", color: "#8a93ad", time: "12:31", likes: 1204,
text: "「近日說明。」——這句話我已經聽到會背了。近日到底是哪一日？"},
{ id: "c5", art: "crowd", beat: 2, user: "連署志工", color: "#4f9a72", time: "23:18", likes: 2048,
text: "夜班下班排隊繳費的同事辛苦了。一步一步來，我們不是一個人。"},
{ id: "c6", beat: 4, user: "普通工程師", color: "#b9822e", time: "21:40", likes: 517,
text: "意向投票結果出來了。不同意的人很多，站出來的人很少——所以才要一個一個去聽。"},
{ id: "c7", beat: 6, user: "同事B", color: "#5a8a6a", time: "21:03", likes: 763,
text: "董事昨天還重疊，今天零重疊。這時候換，是想製造兩家無關嗎？（併購那個是謠傳，先不要傳）"},
{ id: "c9", art: "poster", poster: true, beat: 2, user: "自救會公告", color: "#b9822e", time: "09:00", likes: 3312,
text: "宣傳文宣：讓我們拿回工會主控權。1/10 台中工會臨時會員大會，拚成會、改選理監事。"},
{ id: "c8", beat: 8, user: "后里日常", color: "#7ab86a", time: "22:15", likes: 1560,
text: "還沒追認，就是還沒定案。1/10 見。能出席請出席，不能出席請書面委託。"}
],
dika: [
{ id: "d1", beat: 0, user: "匿名", color: "#4a7ab8", time: "20:14", likes: 456, board: "工作板",
text: "感謝金100萬跟分潤制度，大家選哪個？我選制度，公式寫清楚比較安心。"},
{ id: "d2", art: "noodle", beat: 0, user: "匿名", color: "#4a7ab8", time: "20:16", likes: 389, board: "美食板",
text: "后來吃麵館（虛構）番茄牛肉麵，夜班下班吃剛好，推。"},
{ id: "d3", art: "board", beat: 1, user: "匿名", color: "#4a7ab8", time: "12:05", likes: 2310, board: "時事板",
text: "協議簽了，完整條文卻看不到，這樣正常嗎？認真問，不要吵架。"},
{ id: "d4", beat: 2, user: "匿名", color: "#4a7ab8", time: "02:47", likes: 98, board: "心情板",
text: "問個問題，關鍵字被黑條蓋住，貼文還被移除。原來不用誰下令，人會自己先把話吞回去。"},
{ id: "d5", beat: 3, user: "匿名", color: "#4a7ab8", time: "23:21", likes: 874, board: "工作板",
text: "收到厚信封的人不只我一個。先說：不要肉搜、不要恐嚇，憤怒不能變成傷人的理由。"},
{ id: "d6", beat: 5, user: "匿名", color: "#4a7ab8", time: "18:30", likes: 642, board: "工作板",
text: "夜班去不了會員大會，委託書要怎麼寫才算有效？怕寫錯。"},
{ id: "d8", art: "poster2", poster: true, beat: 8, user: "匿名", color: "#4a7ab8", time: "21:20", likes: 1876, board: "時事板",
text: "條文呢？還沒追認，就還沒定案。海報貼出來了，轉傳前先查證。"},
{ id: "d7", art: "crowd", beat: 8, user: "匿名", color: "#4a7ab8", time: "21:05", likes: 1105, board: "時事板",
text: "12/17 又新增限制條文。條文呢？還沒追認，就還沒定案。1/10 能到的到，不能到的委託。"}
]
};

// Canvas-drawn scene photos / poster art for social + news cards.
// Fictional scenes only: cafeteria bowl, ferris wheel, notice board,
// crowd, and campaign posters. Cached data URLs, no external images.
const sceneArtCache = {};
function sceneArt(kind) {
if (sceneArtCache[kind]) return sceneArtCache[kind];
const poster = kind.startsWith("poster");
const c = document.createElement("canvas");
c.width = 640; c.height = poster? 800: 360;
const g = c.getContext("2d");
const W = c.width, H = c.height;
const sky = (top, bot) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, W, H);};
const person = (x, y, sc, col) => {
g.fillStyle = col;
g.beginPath(); g.arc(x, y, 15 * sc, 0, 7); g.fill();
g.beginPath(); g.ellipse(x, y + 34 * sc, 23 * sc, 19 * sc, 0, Math.PI, 0); g.fill();
};
if (kind === "noodle") {
sky("#f2dfba", "#e8c9a0");
g.fillStyle = "#8a6544"; g.fillRect(0, 262, W, 98);
g.fillStyle = "#f7f3e8"; g.beginPath(); g.ellipse(320, 252, 190, 62, 0, 0, 7); g.fill();
g.fillStyle = "#c96a3a"; g.beginPath(); g.ellipse(320, 240, 168, 50, 0, 0, 7); g.fill();
g.strokeStyle = "#f5d78a"; g.lineWidth = 9;
for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(230 + i * 36, 238, 26, Math.PI, 0); g.stroke();}
g.fillStyle = "#7a3b2e";
for (const [x, y] of [[252, 228], [330, 218], [402, 232]]) { g.beginPath(); g.ellipse(x, y, 34, 20,.4, 0, 7); g.fill();}
g.fillStyle = "#4c8a4a";
for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(220 + i * 26, 252, 7, 0, 7); g.fill();}
g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 7; g.lineCap = "round";
for (const x of [262, 320, 378]) { g.beginPath(); g.moveTo(x, 168); g.bezierCurveTo(x - 18, 128, x + 18, 104, x, 62); g.stroke();}
g.fillStyle = "rgba(43,34,22,.85)"; g.font = "900 30px 'Noto Sans TC',sans-serif"; g.textAlign = "center";
g.fillText("后來吃麵館（虛構）· 番茄牛肉麵", 320, 336);
} else if (kind === "ferris") {
sky("#1d2a4a", "#3c5a78");
for (let i = 0; i < 70; i++) { g.fillStyle = "rgba(255,255,255," + (.35 + (i % 5) *.12) + ")"; g.fillRect((i * 89) % W, (i * 47) % 190, 3, 3);}
g.strokeStyle = "#f5d78a"; g.lineWidth = 6;
g.beginPath(); g.arc(320, 168, 128, 0, 7); g.stroke();
g.lineWidth = 3;
for (let i = 0; i < 8; i++) {
const a = i / 8 * Math.PI * 2, x = 320 + Math.cos(a) * 128, y = 168 + Math.sin(a) * 128;
g.beginPath(); g.moveTo(320, 168); g.lineTo(x, y); g.stroke();
g.fillStyle = ["#e86a8a", "#f5c95c", "#7ab8d9", "#8fc7ae"][i % 4];
g.beginPath(); g.roundRect(x - 17, y - 4, 34, 28, 8); g.fill();
}
g.strokeStyle = "#dfe8f2"; g.lineWidth = 8;
g.beginPath(); g.moveTo(320, 168); g.lineTo(238, 352); g.moveTo(320, 168); g.lineTo(402, 352); g.stroke();
g.fillStyle = "#141b2c"; g.fillRect(0, 330, W, 30);
g.fillStyle = "#ffe9a8"; g.font = "900 28px 'Noto Sans TC',sans-serif"; g.textAlign = "center";
g.fillText("后里夜空 · 摩天輪還亮著", 320, 34);
} else if (kind === "board") {
sky("#dfe8f2", "#f2e8d5");
g.fillStyle = "#6a4a30"; g.fillRect(70, 42, 500, 268);
g.fillStyle = "#f7f3e8"; g.fillRect(92, 62, 456, 228);
for (let i = 0; i < 6; i++) {
g.fillStyle = ["#ffffff", "#f5d78a", "#dce8f5"][i % 3];
g.fillRect(116 + (i % 3) * 148, 84 + Math.floor(i / 3) * 104, 124, 84);
g.fillStyle = "rgba(60,60,70,.55)";
for (let r = 0; r < 3; r++) g.fillRect(130 + (i % 3) * 148, 104 + Math.floor(i / 3) * 104 + r * 20, 96, 7);
}
g.fillStyle = "#7a2e3a"; g.font = "900 44px 'Noto Sans TC',sans-serif"; g.textAlign = "center";
g.fillText("近日說明", 320, 196);
g.fillStyle = "rgba(43,34,22,.9)"; g.font = "900 27px 'Noto Sans TC',sans-serif";
g.fillText("公告欄換了新紙，就是沒有協議條文", 320, 342);
person(96, 300,.9, "#24304a"); person(548, 300,.9, "#7a4a3a");
} else if (kind === "crowd") {
sky("#f2c98a", "#e88a6a");
g.fillStyle = "#f7e3b3"; g.beginPath(); g.arc(320, 120, 58, 0, 7); g.fill();
for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++)
person(48 + i * 62 + (r % 2) * 22, 196 + r * 52,.95 + r *.3, ["#24304a", "#7a2e3a", "#2e5a44", "#5a4a7a", "#8a5a24"][(i + r) % 5]);
g.fillStyle = "rgba(20,16,10,.88)"; g.font = "900 32px 'Noto Sans TC',sans-serif"; g.textAlign = "center";
g.fillText("一個一個，把人找回來", 320, 44);
} else if (kind === "routeA" || kind === "routeC") {
			const rr = (g2, x, y, w, h, r) => { g2.beginPath(); g2.roundRect(x, y, w, h, r); };
			const night = kind === "routeC";
			const sky = g.createLinearGradient(0, 0, 0, 360);
			if (night) { sky.addColorStop(0, "#141a33"); sky.addColorStop(1, "#2c3358"); }
			else { sky.addColorStop(0, "#ffe3ae"); sky.addColorStop(1, "#f7c98a"); }
			g.fillStyle = sky; g.fillRect(0, 0, 640, 360);
			if (night) { // whiteboard with tally heads
				g.fillStyle = "#f4f1e6"; rr(g, 330, 46, 262, 196, 12); g.fill();
				g.fillStyle = "#2b2b2b"; g.font = "900 30px sans-serif"; g.textAlign = "left"; g.fillText("1/10 出席？", 352, 92);
				for (let i = 0; i < 18; i++) { g.fillStyle = i < 11 ? "#e8b64c" : "#b9b3a4"; g.beginPath(); g.arc(362 + (i % 6) * 40, 128 + Math.floor(i / 6) * 40, 13, 0, 7); g.fill(); }
				g.fillStyle = "#ffe9a8"; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc((i * 97) % 640, (i * 53) % 150, 2, 0, 7); g.fill(); }
				g.fillStyle = "#1d2338"; g.fillRect(0, 300, 640, 60);
			} else { // cafeteria: counter, pendants, table
				g.fillStyle = "#8a5a33"; g.fillRect(0, 296, 640, 64);
				g.fillStyle = "#fff7e6"; rr(g, 356, 150, 252, 96, 10); g.fill();
				g.fillStyle = "#c94f38"; g.font = "900 34px sans-serif"; g.textAlign = "center"; g.fillText("番茄牛肉麵", 482, 196);
				g.fillStyle = "#7a6a55"; g.font = "700 22px sans-serif"; g.fillText("排隊取餐 →", 482, 228);
				[120, 300, 480].forEach((x) => { g.strokeStyle = "#5a4632"; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 54); g.stroke();
					g.fillStyle = "#b07a3f"; g.beginPath(); g.moveTo(x - 34, 88); g.lineTo(x + 34, 88); g.lineTo(x + 14, 52); g.lineTo(x - 14, 52); g.closePath(); g.fill();
					const gl = g.createRadialGradient(x, 96, 4, x, 96, 66); gl.addColorStop(0, "rgba(255,214,130,.85)"); gl.addColorStop(1, "rgba(255,214,130,0)"); g.fillStyle = gl; g.beginPath(); g.arc(x, 96, 66, 0, 7); g.fill(); });
				g.fillStyle = "#fdfaf2"; g.beginPath(); g.ellipse(180, 292, 118, 26, 0, 0, 7); g.fill();
				g.fillStyle = "#e8b64c"; rr(g, 138, 258, 84, 30, 6); g.fill();
				g.fillStyle = "#5a4632"; g.font = "900 19px sans-serif"; g.fillText("委託書", 180, 279);
			}
			// hero full body
			const hx = night ? 168 : 180, hy = 118;
			g.fillStyle = "rgba(0,0,0,.25)"; g.beginPath(); g.ellipse(hx, hy + 196, 52, 12, 0, 0, 7); g.fill();
			g.fillStyle = night ? "#3d4a7a" : "#2e5f8a"; rr(g, hx - 46, hy + 62, 92, 96, 34); g.fill(); // torso
			g.fillStyle = "#e8b64c"; rr(g, hx - 58, hy + 74, 20, 66, 10); g.fill(); rr(g, hx + 38, hy + 74, 20, 66, 10); g.fill(); // backpack straps hint
			g.fillStyle = "#f2c99a"; g.beginPath(); g.arc(hx - 56, hy + 146, 13, 0, 7); g.arc(hx + 56, hy + 146, 13, 0, 7); g.fill(); // hands
			g.fillStyle = "#f6d7ae"; g.beginPath(); g.arc(hx, hy + 26, 44, 0, 7); g.fill(); // head
			g.fillStyle = "#2b2118"; g.beginPath(); g.arc(hx, hy + 8, 45, Math.PI, 0); g.fill(); // hair
			g.fillStyle = "#2b2118"; g.beginPath(); g.arc(hx - 16, hy + 30, 4.5, 0, 7); g.arc(hx + 16, hy + 30, 4.5, 0, 7); g.fill();
			g.strokeStyle = "#2b2118"; g.lineWidth = 3.4; g.beginPath(); g.arc(hx, hy + 40, 12, .25, Math.PI - .25); g.stroke();
			g.fillStyle = "rgba(244,150,130,.75)"; g.beginPath(); g.arc(hx - 30, hy + 44, 8, 0, 7); g.arc(hx + 30, hy + 44, 8, 0, 7); g.fill();
			g.strokeStyle = "#e8b64c"; g.lineWidth = 5; g.beginPath(); g.moveTo(hx - 14, hy + 66); g.lineTo(hx, hy + 104); g.lineTo(hx + 14, hy + 66); g.stroke(); // lanyard
			g.fillStyle = "#fff"; rr(g, hx - 15, hy + 102, 30, 40, 5); g.fill();
			g.fillStyle = "#e8b64c"; g.fillRect(hx - 15, hy + 102, 30, 10);
			g.fillStyle = "#33415c"; rr(g, hx - 40, hy + 152, 32, 40, 12); g.fill(); rr(g, hx + 8, hy + 152, 32, 40, 12); g.fill(); // legs
			g.fillStyle = "#2b2b2b"; rr(g, hx - 44, hy + 186, 38, 14, 7); g.fill(); rr(g, hx + 6, hy + 186, 38, 14, 7); g.fill(); // shoes
			g.fillStyle = "#fff"; g.fillRect(hx - 44, hy + 196, 38, 5); g.fillRect(hx + 6, hy + 196, 38, 5);
} else {
sky("#10131c", "#241c10");
g.strokeStyle = "#e8b64c"; g.lineWidth = 6; g.strokeRect(26, 26, W - 52, H - 52);
g.fillStyle = "#f5d78a"; g.textAlign = "center";
g.font = "900 40px 'Noto Sans TC',sans-serif";
g.fillText(kind === "poster2"? "條文呢？": "讓我們拿回", 320, 150);
g.font = "900 76px 'Noto Sans TC',sans-serif"; g.fillStyle = "#ffffff";
g.fillText(kind === "poster2"? "還沒追認": "工會主控權", 320, 252);
g.fillText(kind === "poster2"? "就還沒定案": "1/10 拚成會", 320, 352);
g.fillStyle = "#f5d78a"; g.font = "900 38px 'Noto Sans TC',sans-serif";
g.fillText("台中工會臨時會員大會", 320, 452);
g.font = "700 32px 'Noto Sans TC',sans-serif"; g.fillStyle = "#f4efe4";
g.fillText("能出席請出席", 320, 540);
g.fillText("不能出席請書面委託", 320, 592);
for (let i = 0; i < 7; i++) person(110 + i * 70, 668, 1.05, ["#e8b64c", "#f4efe4", "#c96a8a", "#7ab8d9", "#8fc7ae", "#f5d78a", "#e88a6a"][i]);
g.fillStyle = "rgba(245,215,138,.85)"; g.font = "700 24px 'Noto Sans TC',sans-serif";
g.fillText("改選理監事 · 微光成炬", 320, 752);
}
sceneArtCache[kind] = c.toDataURL("image/png");
return sceneArtCache[kind];
}
function socialHtml(back, app) {
ensureSystems(state);
const beat = state.completed? 99: currentBeatIdx();
const posts = SOCIAL_POSTS[app].filter((p) => p.beat <= beat);
const title = app === "cuicui"? "🧵 脆文": "🃏 低卡板";
const sub = app === "cuicui"? "同事的日常與碎念（虛構內容，只能按愛心看看）": "匿名看板（虛構內容，只能按愛心看看）";
return `${back}<h3>${title}</h3><p style="opacity:.9"><small>${sub} · 依故事進度更新</small></p>
${posts.slice().reverse().map((p) => {
const liked =!!state.socialLikes[p.id];
return `<div class="card social-post"><div class="social-head">
<span class="social-av" style="background:${p.color}">${esc(p.user[0])}</span>
<b>${esc(p.user)}</b><small style="opacity:.75">${p.board? esc(p.board) + " · ": ""}${p.time}</small></div>
<div>${esc(p.text)}</div>${p.art? `<img class="social-art" ${p.poster ? 'style="aspect-ratio:4/5"' : ""} src="${sceneArt(p.art)}" alt="${p.poster ? "宣傳文宣海報" : "配圖（Canvas 繪製場景圖）"}"/>`: ""}
<button type="button" class="like-btn${liked? " liked": ""}" data-like="${p.id}" data-likes="${p.likes}" aria-pressed="${liked}" aria-label="按愛心"><span class="heart" aria-hidden="true">${liked? "♥": "♡"}</span> <span class="like-count">${(p.likes + (liked? 1: 0)).toLocaleString()}</span></button></div>`;
}).join("")}
<p><small>滑到這裡了。先聽完，再回應——愛心按完，回去找同事聊聊。</small></p>`;
}

// ===== 與現實連結：后里時間 / 天氣（模擬）+ 真實行事曆 =====
// 時間用台灣即時時間（Asia/Taipei）；天氣是依日期/時段的固定
// 模擬（后里冬季型態），不是即時氣象資料，畫面會標明來源。
function houliNow() {
try {
const parts = new Intl.DateTimeFormat("zh-TW", { timeZone: "Asia/Taipei", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false, weekday: "short" }).formatToParts(new Date());
const get = (t) => parts.find((x) => x.type === t)?.value || "";
return { label: get("month") + "/" + get("day") + " " + get("weekday") + " " + get("hour") + ":" + get("minute"),
hour: Number(get("hour")) || 0, month: Number(get("month")) || 12, day: Number(get("day")) || 20 };
} catch { const d = new Date(); return { label: (d.getMonth() + 1) + "/" + d.getDate() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"), hour: d.getHours(), month: d.getMonth() + 1, day: d.getDate() }; }
}
function houliWeather() {
const n = houliNow();
const seed = n.month * 31 + n.day;
const conds = [["☀️", "晴"], ["🌤️", "多雲"], ["⛅", "多雲時晴"], ["☁️", "陰"], ["🌦️", "短暫雨"]];
const [ico, cond] = conds[seed % conds.length];
const base = (n.month === 12 || n.month === 1) ? 15 : 24;
const temp = base + (seed % 6) + (n.hour >= 11 && n.hour <= 15 ? 4 : n.hour < 6 || n.hour >= 21 ? -3 : 0);
const wind = 2 + (seed % 4);
return { ico, cond, temp, wind, timeLabel: n.label };
}
function houliWeatherText() {
const w = houliWeather();
return "后里 " + w.timeLabel + " · " + w.ico + " " + w.cond + " " + w.temp + "°C · 風 " + w.wind + " 級";
}
const REAL_CALENDAR = [
{ date: "2026-12-25", label: "12/25（五）放假", note: "放假日。休息、陪家人，或把委託書先寫好。" },
{ date: "2026-12-28", label: "12/28–12/30（一–三）公司 High 5 day 放假", note: "連續三天放假。夜班同事先確認班表與委託安排。" },
{ date: "2027-01-01", label: "1/1（五）國定假日", note: "新年第一天。1/10 快到了，委託書再確認一次。" },
{ date: "2027-01-10", label: "1/10（日）台中工會臨時會員大會", note: "拚成會、改選理監事。能出席請出席，不能出席請書面委託；時間、地點與議程以正式公告為準。" }
];
function daysUntilReal(iso) {
try {
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
return Math.round((Date.parse(iso + "T00:00:00Z") - Date.parse(today + "T00:00:00Z")) / 864e5);
} catch { return null; }
}
function realCalendarHtml() {
return REAL_CALENDAR.map((e) => {
const d = daysUntilReal(e.date);
const when = d === null ? "" : d > 0 ? " · 還有 " + d + " 天" : d === 0 ? " · 就是今天" : " · 已過";
return '<div class="card"><b>🗓️ ' + esc(e.label) + esc(when) + '</b><br/><small>' + esc(e.note) + '</small></div>';
}).join("");
}
function phoneContent(app) {
		const back = `<button class="list-btn" data-app="home">‹ 回手機主畫面</button>`;
		switch (app) {
			case "home": return phoneHome();
			case "messages": {
				const group = state.route === "A" ? [
					["林小安", "#c96a8a", "獎金那件事，你有看到嗎？我想先弄清楚再決定。", "11:58"],
					["陳志豪", "#5a7fc9", "兩邊說法差很多。查文件，別只轉傳。", "11:59"]
				] : [
					["阿哲", "#5a8a6a", "文件我分好類了，來源都標上了。未知就寫未知。", "00:47"],
					["小芸", "#c96a9a", "先聽完，再回應。", "00:49"]
				];
				const wave = [8, 14, 20, 11, 17, 22, 13, 19, 9, 15, 21, 12, 16, 10].map((h) => `<i style="height:${h}px"></i>`).join("");
				const replyParts = msgReplyParts();
				return `${back}<div class="chat-app">
<div class="chat-head"><b>同事群組</b><span class="chat-count">(128)</span><span class="chat-count">${phoneBadges().messages ? `${phoneBadges().messages} 則未讀` : "已讀 ✓"}</span>
<span class="chat-avatars">${group.map(([n, c]) => `<i style="background:${c}">${esc(n[0])}</i>`).join("")}<i style="background:#b9822e">同</i><i style="background:#4f9a72">家</i></span></div>
<div class="chat-thread">
${currentBeatIdx() < 1 && !state.completed ? `<div class="chat-system">2025/9 · 四大訴求說明會後，群組熱鬧起來</div>
<div class="chat-row"><div class="chat-avatar" style="--av:#b9822e">同</div><div class="chat-main"><div class="chat-name">同事</div><div class="chat-bubble">說明會擠爆了。100 萬感謝金跟分潤制度，你選哪個？</div><div class="chat-meta">20:14</div></div></div>
<div class="chat-row"><div class="chat-avatar" style="--av:#4f9a72">家</div><div class="chat-main"><div class="chat-name">同事</div><div class="chat-bubble">要制度，不要摸頭。公式寫清楚，大家才安心。</div><div class="chat-meta">20:16</div></div></div>` : `<div class="chat-system">10/21 中午 · 新聞先跳出來，公告還沒來，群組爆炸</div>`}
<div class="chat-row"><div class="chat-avatar" style="--av:#b9822e">同</div><div class="chat-main"><div class="chat-name">同事</div><div class="chat-bubble">等一下，為什麼是新聞先知道，我們最後才知道？</div><div class="chat-meta">12:01</div></div></div>
<div class="chat-row"><div class="chat-avatar" style="--av:#4f9a72">家</div><div class="chat-main"><div class="chat-name">同事</div><div class="chat-bubble">我夢到條文公布了。醒來一看，還是近日說明。</div><div class="chat-meta">12:02</div></div></div>
<div class="chat-row"><div class="chat-avatar" style="--av:#8a93ad">新</div><div class="chat-main"><div class="chat-name">新聞快訊</div>
<div class="chat-img"><span>勞資達成協議<br/><small>完整條文呢？</small></span></div><div class="chat-meta">12:03</div></div></div>
${group.map(([n, c, m, tm]) => `<div class="chat-row"><div class="chat-avatar" style="--av:${c}">${esc(n[0])}</div><div class="chat-main"><div class="chat-name">${esc(n)}</div><div class="chat-bubble">${esc(m)}</div><div class="chat-meta">${tm}</div></div></div>`).join("")}
<div class="chat-row"><div class="chat-avatar" style="--av:#c96a9a">芸</div><div class="chat-main"><div class="chat-name">小芸（私訊）· 語音訊息</div>
<button class="chat-bubble chat-voice" id="chat-voice" aria-label="播放小芸的語音訊息"><span class="voice-play" aria-hidden="true">▶</span><span class="wave">${wave}</span><b class="voice-time">0:02</b>${state.phoneRead && state.phoneRead.voice ? "" : `<i class="voice-unread" id="voice-unread"></i>`}</button>
<div class="voice-transcript${state.phoneRead && state.phoneRead.voice ? "" : " hidden"}" id="voice-transcript">「先聽完，再回應。」</div>
<div class="chat-meta">12:05 · 點一下播放</div></div></div>
<div class="chat-row me"><div class="chat-meta">已讀 128<br/>12:06</div><div class="chat-bubble me">收到。我先把資料看清楚，再回你們。</div></div>
<div class="chat-row" id="chat-typing-row"><div class="chat-avatar" style="--av:#b9822e">同</div><div class="chat-main"><div class="chat-bubble chat-typing" aria-label="對方輸入中"><i></i><i></i><i></i></div></div></div>
<div class="chat-row hidden" id="chat-last-row"><div class="chat-avatar" style="--av:#b9822e">同</div><div class="chat-main"><div class="chat-name">同事（私訊）</div><div class="chat-bubble">我也收到一樣的信。你不是一個人，明天餐廳見。</div><div class="chat-meta">現在</div></div></div>
</div>
${state.questIdx >= 2 || state.completed ? `<div class="chat-system">低谷時，群組背景音是：加油、團結、辛苦了</div>
<div class="chat-row"><div class="chat-avatar" style="--av:#4f9a72">家</div><div class="chat-main"><div class="chat-name">志工同事</div><div class="chat-bubble">連署上傳我寫好教學了，夜班下班也能排隊繳費。不要內咎，我們一步一步來。</div><div class="chat-meta">23:18</div></div></div>
<div class="chat-row"><div class="chat-avatar" style="--av:#b9822e">同</div><div class="chat-main"><div class="chat-name">同事</div><div class="chat-bubble">查核完再轉傳。勇敢一點，我們不是一個人。</div><div class="chat-meta">23:21</div></div></div>
<div class="chat-system">那天之後，陌生帳號開始私訊你</div>
<div class="chat-row"><div class="chat-avatar" style="--av:#8a93ad">路</div><div class="chat-main"><div class="chat-name">路過的工程師（新帳號）</div><div class="chat-bubble">聽說你們是被利用的啦，不要搞分裂。問條文有什麼用？</div><div class="chat-meta">02:47 · 未追蹤你</div></div></div>
<div class="chat-row"><div class="chat-avatar" style="--av:#8a93ad">路</div><div class="chat-main"><div class="chat-name">理性路人（新帳號）</div><div class="chat-bubble">我中立說一句，搞分裂對大家都沒好處。不要被利用。</div><div class="chat-meta">02:48 · 未追蹤你</div></div></div>
<div class="chat-system">群組裡有人丟了一張沒來源的截圖，又自己刪掉了</div>
<div class="chat-row"><div class="chat-avatar" style="--av:#b9822e">同</div><div class="chat-main"><div class="chat-name">同事（私訊）</div><div class="chat-bubble">我也收到一樣的留言。不要理他們，先睡，明天餐廳見。</div><div class="chat-meta">02:53</div></div></div>` : ""}
${currentBeatIdx() >= 6 || state.completed ? `<div class="chat-system">12/7–12/8 · 董事名單突變，群組不安</div>
<div class="chat-row"><div class="chat-avatar" style="--av:#b9822e">同</div><div class="chat-main"><div class="chat-name">同事</div><div class="chat-bubble">董事昨天還重疊，今天零重疊。這時候換董事，是想製造兩家無關嗎？</div><div class="chat-meta">21:03</div></div></div>
<div class="chat-row"><div class="chat-avatar" style="--av:#4f9a72">家</div><div class="chat-main"><div class="chat-name">同事</div><div class="chat-bubble">併購桃園廠那個是謠傳，未證實先不要傳。可是大家會怕，是真的。</div><div class="chat-meta">21:05</div></div></div>` : ""}
${replyParts.prompt}
<div class="chat-input"><span class="chat-tool" aria-hidden="true">＋</span><input id="msg-reply-text" type="text" maxlength="200" placeholder="訊息…回覆他" aria-label="打字回覆同事" autocomplete="off" enterkeyhint="send"/><span class="chat-tool" aria-hidden="true">☺</span><button type="button" class="chat-send" id="msg-reply-send" aria-label="送出回覆">↑</button></div>
${replyParts.footer}
</div>`;
			}
			case "law": return `${back}<h3>勞權手冊</h3><p>想深入再看的收藏，不用背。教學摘要，查核日 2026-12-19；不是個案法律認定。</p>${LAW_CARDS.map((c) => {
				return `<button class="list-btn" data-law="${c.id}" >
<span class="tag">${c.id}</span><b>${c.title}</b><br/>
<small>${c.source}</small></button>`;
			}).join("")}`;
			case "events": return `${back}<h3>事件庫 H01–H22</h3>
<p>史料索引：除標示「新聞交叉」者外，皆待第一手原件核對，不作史實。歷史紀錄不因玩家選擇改寫。</p>${HISTORY_EVENTS.map((e) => `<button class="list-btn" data-event="${e.id}">
<span class="tag${e.status === "新聞交叉" ? "" : " gray"}">${e.status}</span>
<b>${e.id} ${e.date}</b><br/>${e.title}</button>`).join("")}`;
			case "dinner": return dinnerHtml(back);
			case "cuicui": return socialHtml(back, "cuicui");
			case "dika": return socialHtml(back, "dika");
			case "bag": return `${back}<h3>🎒 背包</h3>${backpackHtml()}`;
			case "ach": return `${back}<h3>🏆 成就與收藏</h3>${collectionHtml()}`;
			case "quests": return `${back}<h3>📋 任務選單</h3>${missionHtml()}`;
			case "action": return actionChecklistHtml(back);
			case "news": return newsListHtml(back);
			case "photos": return `${back}<h3>相簿</h3><p style="opacity:.9">手機裡留下的畫面。有些事，要從記住開始。</p>
<div class="photo-grid">${[
				["linear-gradient(155deg,#24304a,#0a0f22)", "10/21 中午<br/>新聞截圖"],
				["linear-gradient(155deg,#b08a5e,#6a4a2e)", "員工餐廳<br/>委託書上桌"],
				["linear-gradient(155deg,#5d6a78,#2e3444)", "公告欄<br/>近日說明"],
				["linear-gradient(155deg,#c9a45c,#7a5a24)", "白板<br/>數人頭"],
				["linear-gradient(155deg,#7fa8c9,#33506e)", "清晨<br/>出門上班"],
				["linear-gradient(155deg,#3a3f5e,#14182c)", "凌晨一點<br/>手機亮著"],
				["radial-gradient(circle at 50% 42%,#f5d78a 0 8%,transparent 9%),conic-gradient(from 0deg,#24304a,#3c5a78,#24304a)", "麗寶摩天輪<br/>后里夜空"],
				["linear-gradient(165deg,#c97a4a 55%,#7a4a34 56%)", "火炎山<br/>紅土稜線"],
				["linear-gradient(155deg,#e8e2d2 60%,#1450a0 61%)", "后里車站<br/>Houli Station"],
				["linear-gradient(155deg,#8a5a32,#2b2118)", "工會帳簿<br/>開鏡頭才能看？"],
				["linear-gradient(155deg,#f5d78a,#b9822e)", "群組背景音<br/>加油・團結・辛苦了"]
			].map(([bg, label]) => `<button class="photo-tile" data-photo="${label.replace(/<br\/>/g, " · ")}" style="background:${bg}">${label}</button>`).join("")}</div>
<div class="card hidden" id="photo-detail"></div>
${collectionHtml()}`;
			case "schedule": return `${back}<h3>行事曆</h3><div class="card"><b>🌤️ ${houliWeatherText()}</b><br/><small>時間：台灣即時時間（Asia/Taipei）· 天氣：遊戲模擬（后里冬季型態），非即時氣象資料</small></div>${realCalendarHtml()}
${[["今天", state.route === "A" ? "上班、午餐、查資料、回家休息。交通車 07:10／17:40 廠門口。" : "整理文件、夥伴協作、查核、休息。"], ["1/10 台中工會臨時會員大會", "拚成會、改選理監事。能出席請出席，不能出席請書面委託；時間、地點與議程以正式公告為準。"], ["交接班提醒", "夜班交接白板在辦公室：機台編號、on-call、未結事項，交班前先看一遍。投票時間排擠夜班時，先查資格、安排委託。"], ["場地未定", "洲際棒球場還是后里馬場？理事長拖到最後一刻才公布的笑話先放著——正式公告出來前，委託書先寫好。"]].map(([t, d], i) => `<button class="news-card" data-schedule="${i}"><span class="news-main"><b>${t}</b><span class="news-detail hidden"><br/>${d}</span></span></button>`).join("")}
<button class="list-btn" id="btn-remind">🔔 提醒我：1/10 前確認委託書</button>`;
			case "union": return `${back}<h3>工會資訊（教學）</h3>
<div class="card"><b>勞動三權</b><br/>團結權、協商權、爭議權——法律不是背景裝飾，而是程序與救濟的規則。</div>
<div class="card"><b>先分清楚</b><br/>意向調查 ≠ 法定決議；請求召開 ≠ 成會；備查 ≠ 有效簽署；申請裁決 ≠ 已認定違法。</div>
<div class="card"><b>這幾個月，發生了什麼</b>（照故事進度慢慢出現，不提前劇透；數字依公開報導／公司說法，標明出處）<br/>
・2023 共體時艱、2024 樽節拚產出、2025 拚出 HBM 成績被一句「未達標」打發。9 月四大訴求、入會熱潮、100 萬感謝金：一次性 vs 分潤制度。<br/>
${currentBeatIdx() >= 1 || state.completed ? `・10/21 中午密約簽好（9 名理監事，依報導），台中上萬員工與桃園廠都不知道；黑箱協議鐘開始走。10/22 說明會數字 392 萬／596 萬為公司說法（2027 會計年度總薪酬試算，非全數現金、非保證給付）。<br/>` : ""}
${currentBeatIdx() >= 2 || state.completed ? `・8,817 人跨廠連署籌組關係企業工會、10/27 成立大會；桃園加台中超過 8,000 人加入，申請繳費都做了，成立證書（牌照）還沒下來——陳情政府，只說「還在審查中」，已讀不回破千小時。兩家公司董事會曾完全一致（依公開報導，虛構化），關係顯而易見。11/6 洩密報警、幹部約談、秘書長 10 萬交保。和平義務曝光：8+2 年禁罷工、12 個月冷卻期。<br/>` : ""}
${currentBeatIdx() >= 6 || state.completed ? `・12/7–12/8 兩家公司董事改組至零重疊（依公開報導，虛構化）；「台中要併購桃園廠」為謠傳，未經證實。意向投票不到會員一半，投者 98.2% 不同意（4,907 票、4,822 不同意）。會員代表選舉爭議：9 月截止報名、實名 LINE 看政見、夜班投票困難。<br/>` : ""}
${currentBeatIdx() >= 8 || state.completed ? `・12/17 調解前新增限制條文、另一組先達成調解；12/18 桃園工會剪開漁網呼籲退會。<br/>` : ""}
・還沒追認，就還沒定案。1/10 地點以正式公告為準（可能洲際棒球場或后里馬場，不寫死）。</div>
<div class="card" style="display:none"><b>舊時間軸</b><br/>
・2023 共體時艱、2024 樽節拚產出、2025 拚出 HBM 成績被一句「未達標」打發。<br/>
・10/21 中午密約簽好（9 名理監事，依報導），台中上萬員工與桃園廠都不知道；黑箱協議鐘開始走。<br/>
・10/22 說明會數字 392 萬／596 萬為公司說法：2027 會計年度總薪酬試算，含薪資／分潤／績效／股權／退休提撥／津貼，非全數現金、非保證給付。<br/>
・8,817 人跨廠連署、10/27 成立大會，送件後已讀不回破千小時；11/6 洩密報警、幹部約談、秘書長 10 萬交保。<br/>
・和平義務曝光：8+2 年禁罷工、12 個月冷卻期。學者與會長指出協議瑕疵（依各方說法）。<br/>
・意向投票不到會員一半，投者 98.2% 不同意（4,907 票、4,822 不同意）。<br/>
・12/17 調解前新增限制條文、另一組先達成調解；12/18 桃園工會剪開漁網呼籲退會。<br/>
・9 月四大訴求說明會、入會熱潮（台中會員一千多暴增上萬）、100 萬感謝金公布，一次性 vs 分潤制度引發討論。<br/>
・桃園取得罷工權：罷工投票 99.1% 同意、全體會員 88.3%。台中員工肉搜恐嚇幹部被偵辦、11 人交保——憤怒失控的代價，不美化。<br/>
・會員代表選舉爭議：9 月截止參選報名、實名 LINE 看政見、投票時間排擠夜班。<br/>
・還沒追認，就還沒定案。1/10 地點以正式公告為準（可能洲際棒球場或后里馬場，不寫死）。</div>
<div class="blackbox-clock"><div class="bb-label">⬛ 現實世界的黑箱協議鐘</div>
<div class="bb-time" data-blackbox-time>— 天 --:--:--</div>
<div class="bb-note">這是現實世界的時間，不是遊戲時間 · 自 2026/10/21 中午起計，往 2027/1/10 走 · 協議簽了，完整條文呢？</div></div>
<button class="list-btn" data-app="petition">🏛️ 陳情進度查詢（關係企業工會證書）${currentBeatIdx() >= 2 || state.completed ? "· 還在審查中？" : "· 🔒 還沒走到那一段"} ›</button>
<button class="list-btn" data-app="ledger">📒 查工會帳簿（為什麼要開鏡頭？）${state.ledger && state.ledger.saved ? "· 已留下紀錄 ✓" : beatUnlocked("ledger") ? "" : "· 🔒 還沒走到那一段"} ›</button>
<div class="card"><b>讓我們拿回工會主控權</b><br/>1/10 台中工會臨時會員大會｜拚成會、改選理監事。<br/>能出席請出席，不能出席請書面委託。<br/>
<a class="cta-link" href="https://tc-standup.pages.dev" target="_blank" rel="noopener">出席意向調查・持續統計中 ›</a><br/>
<small>意向調查持續統計中；能出席請出席，不能出席請書面委託。會議資訊以正式公告為準。</small></div>
<button class="list-btn" data-app="law">⚖️ 勞權手冊 L01–L10 ›</button>
<button class="list-btn" data-app="events">🗂️ 事件庫 H01–H22（查核狀態）›</button>
<button class="list-btn" data-app="action">✅ 1/10 行動清單 ›</button>
<div class="card"><b>怎麼分辨疑似網軍／帶風向</b><br/>
・新聞留言旁的<b>橘色標籤</b>就是提示：帳號剛創建、預設頭像、重複留言、凌晨集體發文、讚數整齊得不自然。<br/>
・很多留言換句話說同一句（搞分裂／想紅／被利用），可能是洗版，不是民意。<br/>
・截圖沒來源、舊照片配新標題，先查證，不要急著轉傳。<br/>
・把「問條文」講成「搞分裂」，是貼標籤，不是回答問題。<br/>
・判斷後點留言裡的<b>「檢舉」</b>選理由（假帳號洗版／不實資訊／騷擾），審核結果會通知你，成功累積證據卡。<br/>
・真同事的留言（帳號用了好幾年、講自己的事）不要亂檢舉，意見不同可以討論。<br/>
<small>半夜收到陌生私訊，先截圖存證、不要回罵；你不是一個人。</small></div>
<div class="card"><b>關於本作</b><br/>本作改編自真實經歷，人物與公司名稱為虛構。新聞與留言皆為虛構改編，不影射真人真帳號。<br/>
<small>史料來源：${SOURCES.map((x) => `${x.id} <a href="${x.url}" target="_blank" rel="noopener">${esc(x.name)}</a>`).join("、")}</small></div>`;

			case "petition": {
				if (currentBeatIdx() < 2 && !state.completed) return `${back}<h3>陳情進度查詢</h3><div class="card">🔒 還沒走到那一段（「第二章・集結」才會出現）——先走現在這一段。</div><button class="list-btn" data-app="action">✅ 看任務清單 ›</button>`;
				const hours = 1000 + Math.max(0, currentBeatIdx() - 2) * 137;
				return `${back}<h3>🏛️ 陳情進度查詢</h3>
<div class="card"><b>關係企業工會成立證書（牌照）</b><br/>
申請人數：桃園加台中已超過 <b>8,000 人</b>加入（連署 <b>8,817 人</b>，依公開報導）<br/>
申請表填了、錢也繳了、成立大會開了——證書，還沒下來。</div>
<div class="card"><b>官方回覆</b><br/>「還在審查中。」<br/>
<small>已讀不回計時：${hours.toLocaleString()} 小時（遊戲內公告呈現）。陳情了，政府就說還在審查。</small></div>
<div class="card"><b>大家看不懂的地方</b><br/>
兩家公司董事會曾完全一致（依公開報導，遊戲虛構化呈現）——關係明明顯而易見，為什麼審查這麼久？<br/>
${currentBeatIdx() >= 6 || state.completed ? `12/7–12/8 董事改組至零重疊之後，同事更不安：「這時候換董事，是想製造兩家無關嗎？」併購謠傳也跟著來（謠傳，未證實）。<br/>` : ""}
<small>會員資格疑問由此而來：申請繳費都做了，人已經這麼多，牌照卻卡住。資格認定以主管機關與正式文件為準；名冊上，你是加入的人。</small></div>
<div class="ledger-actions">
<button data-petition="ask">📨 再次陳情：請問審查到哪了？</button>
<button data-petition="board">👥 對照兩家董事名單</button>
<button data-petition="save">📌 截圖存證，寫進清單</button>
</div>
<p style="font-size:.86em;opacity:.88;line-height:1.65">數字依公開報導／遊戲內公告，人物與公司虛構化；謠傳標明未證實。</p>`;
			}
			case "ledger": {
				ensureSystems(state);
				if (!beatUnlocked("ledger")) return `${back}<h3>工會帳簿</h3><div class="card">${beatLockText("ledger")}<br/><small>帳簿查詢會在動員階段自然出現，不提前劇透。先看任務清單，知道現在走到哪。</small></div><button class="list-btn" data-app="action">✅ 看任務清單 ›</button>`;
				const L = state.ledger;
				return `${back}<h3>工會帳簿</h3>
<div class="ledger-stage" aria-label="帳簿與鏡頭門檻的細節畫面">
<div class="ledger-book"><span><small>沒光科技工會（虛構）</small><br/><b>帳簿</b><br/><small>會員查閱</small></span></div>
${L.tried && !L.saved ? `<div class="ledger-camera" aria-hidden="true"><span></span></div>` : ""}
<p style="position:relative;text-align:center;margin:.2rem 0 0"><b>${L.saved ? "紀錄已留下：透明，不該先交出自己的臉。" : L.tried ? "系統要求：開啟鏡頭後，才能查看帳簿。" : "你只是想確認會費與支出，點開帳簿。"}</b></p>
</div>
<div class="card"><b>細節鏡頭</b><br/>帳簿封面邊角磨白，旁邊是冷掉的咖啡；手機螢幕跳出鏡頭框，紅點一閃一閃。同事探頭看了一眼，肩膀先垮下來：「看帳要開鏡頭，看條文要等近日，這是什麼套餐？」</div>
${L.denied ? `<div class="card"><b>你選了不開鏡頭</b><br/>畫面停在原地，帳簿還是看不到。不是你不會操作，是門檻本身就荒謬：會員查自己的帳，為什麼要先把臉交出去？</div>` : ""}
${L.witnessed ? `<div class="card"><b>同事吐槽</b><br/>「我夢到我開了鏡頭，帳簿還是沒開。夢裡至少不用繳費。」越痛越笑——笑完，大家把問題寫下來：公式要透明、條文要公開、帳目要能正常查。</div>` : ""}
<div class="ledger-actions">
${!L.tried ? `<button data-ledger="try">📒 開啟帳簿</button>` : ""}
${L.tried && !L.saved ? `<button data-ledger="deny">🚫 不開鏡頭（遊戲不會真的開你的相機）</button>
<button data-ledger="witness">💬 叫同事一起看這個門檻</button>
<button data-ledger="save">📌 截圖存證，寫進任務清單</button>` : ""}
${L.saved ? `<button data-app="action">✅ 回任務清單看下一步</button><button data-app="news">📰 去新聞看留言怎麼說</button>` : ""}
</div>
<p style="font-size:.86em;opacity:.88;line-height:1.65">這是遊戲內模擬，不會要求或使用你裝置的真實相機。人物與公司為虛構，呈現的是日常資訊不透明的荒謬感。</p>`;
			}
			case "settings": return `${back}<h3>設定</h3>${settingsHtml()}`;
			default: return phoneHome();
		}
	}
	function lawDetail(id) {
		const c = LAW_CARDS.find((x) => x.id === id);
		return `<button class="list-btn" data-app="law">‹ 回勞權手冊</button>
<h3>${c.id} ${c.title}</h3>
<div class="card"><span class="tag">${c.source}</span><span class="tag gray">查核 ${c.checked}</span>
<p><b>白話：</b>${c.plain}</p><p><b>規則：</b>${c.rule}</p><p><b>例外／注意：</b>${c.exceptions}</p>
<p><a href="${c.url}" target="_blank" rel="noopener">官方來源 ›</a></p>
<small>教學摘要，不是對特定現實案件的法律認定；上架前宜由臺灣勞動法律專業者複核。</small></div>`;
	}
	function eventDetail(id) {
		const e = HISTORY_EVENTS.find((x) => x.id === id);
		return `<button class="list-btn" data-app="events">‹ 回事件庫</button>
<h3>${e.id} ${e.title}</h3>
<div class="card"><span class="tag${e.status === "新聞交叉" ? "" : " gray"}">${e.status}</span>
<p><b>日期：</b>${e.date}<br/><b>來源：</b>${e.sources}<br/><b>章節：</b>${e.chapter}</p>
<p>${e.note}</p>
<small>${e.status === "新聞交叉" ? "已由多家新聞交叉確認結果；細節仍以原始公開紀錄為準。" : "此為史料索引線索，未完成第一手證據核對前，不作史實陳述。"}</small></div>`;
	}

	// 按鈕圖像化：常見動作自動配圖示（對話選項除外，那是台詞）
	const BTN_ICONS = [["關閉", "✕ "], ["繼續", "▶ "], ["重玩", "🔁 "], ["回標題", "🏠 "], ["自由探索", "🚶 "], ["傳送", "✦ "], ["送出", "📨 "], ["檢舉", "🚩 "], ["導航", "🧭 "], ["詳情", "🔍 "], ["確定", "✓ "], ["取消", "✕ "], ["簽", "✍️ "], ["捐", "💛 "], ["休息", "😴 "], ["開始", "▶ "], ["跳過", "⏩ "], ["知道了", "✓ "], ["查看", "👀 "], ["領取", "🎁 "], ["購買", "🛒 "], ["吃", "🍽️ "]];
	function decorateButtons(root) {
		(root || document).querySelectorAll("button").forEach((b) => {
			if (b.closest("#dialogue-choices") || b.dataset.icoDone) return;
			const t = b.textContent.trim();
			if (!t || /^[\p{Extended_Pictographic}✕✓✦▶‹›]/u.test(t)) { b.dataset.icoDone = "1"; return; }
			const hit = BTN_ICONS.find(([k]) => t.startsWith(k) || t.includes(k));
			if (hit) b.textContent = hit[1] + t;
			b.dataset.icoDone = "1";
		});
	}
	new MutationObserver(() => decorateButtons(document)).observe(document.body, { childList: true, subtree: true });
	decorateButtons(document);
	// ===== 美術標準（寫死，交付前逐場景截圖自審）=====
	// 基準：台北車站遊戲的清爽 HUD 密度 + Blender 餐廳範例圖的
	// 材質/光影/道具密度。任何新介面或場景改動都要過這七條：
	// 1. HUD 覆蓋 < 25% 畫面：左上三層封頂（頭像框／任務追蹤／
	//    倒數+錢包同一列），右側 icon 列五格封頂，中央永遠留給畫面。
	// 2. 同一資訊只出現一次：動員數字只在頭像框，目標只在追蹤條。
	// 3. NPC 標記發光浮動：主線金色驚嘆號、支線銀藍問號，圓盤+
	//    光暈+跳動，名牌上方，遠看就懂；不用灰色小字。
	// 4. 坐姿對齊椅面、腳要露出：髖在椅面、大腿水平、膝彎、小腿
	//    垂直、鞋平放地面；不坐地上、不沒腳、不穿桌。
	// 5. Icon 配小字：功能入口一律 icon+小標籤，文字按鈕只留對話選項。
	// 6. 角色不穿透：家具/櫃檯/貨架有碰撞，巡邏路線淨空，坐者有椅。
	// 7. 對話短句：每句 ≤27 字、重點一句話釘在對話卡上、情緒泡泡
	//    先讓玩家進入狀況；關鍵句才停下點按，其餘自動播放；心聲泡泡小而
	//    在頭頂上方，不擋人、不擋桌。
	// 小品定位（20 分鐘）：砍冗餘系統與重複入口；每章一個情緒高點＋一句金句（結算畫面呈現曲線與金句）；
	// 走路少、跳轉快（自動任務遠距直接跳、傳送錨點全開）；結尾儀式感連現實（舉光＋1/10 真實倒數）。
	// 圖像為主、文字輔助（全遊戲）：標題只留遊戲名＋一句話＋兩張圖像卡；說明收進說明頁；
	// 對話大頭像短句、任務大照片、手機大圖示、新聞/社群必有圖；按鈕自動配圖示；字量砍半以上。
	// 自審方式：手機寬度逐場景（餐廳/街道商店/宿舍/辦公室/工作室/
	// 廣場）截圖，對照七條挑毛病，修完才交付；下方 qaChecks 含
	// 可量測項（HUD 覆蓋率、資訊不重複、坐姿膝角）。
	// 風格範例 5「動物森友會」拆解（保留黑白金主視覺，氛圍轉溫暖日常）：
	// A. 日常生活感：場景要有生活痕跡 -- 餐盤馬克杯、串燈、盆栽、
	//    坐墊、野餐墊；不是空舞台，每個場景至少三種日常小物。
	// B. NPC 互動感：頭頂情緒標記（主線驚嘆號／支線問號／說服後
	//    愛心）、心聲泡泡、靠近會看你、閒置小動作；人是活的鄰居。
	// C. 溫暖氛圍：暖色光暈（吊燈/串燈）、奶油色泡泡、木質與布料
	//    材質優先，黑白金只做主視覺骨架，不做冰冷科技感。
	// D. 圓潤可愛造型：大頭圓臉、腮紅、圓潤軀幹與手臂、鞋底淺色；
	//    沒有尖銳稜角的人物。
	// E. 柔和配色：服裝粉彩化（霧藍/奶茶/鼠尾草/櫻粉），飽和色
	//    只留給金色標記與重點道具。
	// F. 圓角泡泡 UI：對話卡/泡泡/按鈕大圓角、柔和陰影、奶油字色，
	//    像在跟鄰居聊天，不像在操作儀表板。
	function qaChecks() {
		ensureSystems(state);
		const badges = phoneBadges();
		const outlets = [...new Set(newsItems().map((n) => n.src))];
		const checks = [
			["通關目標", persuadedCount() + "／6 位同事，動員 " + mobilizeCount().toLocaleString() + "／" + MOBILIZE_GOAL.toLocaleString()],
			["紅點未讀", `訊息 ${badges.messages} · 新聞 ${badges.news}（開過就歸零，新通知才亮）`],
			["諧音媒體", outlets.join("、")],
			["檢舉", `成功 ${successfulReports()} 次 · 審核中 ${Object.values(state.reports).filter((r) => r.status === "review").length} 次`],
			["工會帳簿", state.ledger.saved ? "已留下門檻紀錄 ✓" : state.ledger.tried ? "已遇到鏡頭門檻，還沒存證" : "尚未查帳"],
			["結局預估", computeEnding().name + `（碎片 ${state.fragments.length}／${FRAGMENTS.length}）`],
			["環境音", (() => { const g = mixGains("cafeteria"); return `餐廳 ${g.ambience.toFixed(3)}，對話時 ${g.ambienceDialogue.toFixed(3)}`; })()],
			["美術標準・HUD覆蓋", (() => { const area = (el) => { if (!el || el.classList.contains("hidden")) return 0; const r = el.getBoundingClientRect(); return r.width * r.height; }; const pct = Math.round((area($("#hud-left")) + area($("#hud-right")) + area($("#quickbar"))) / Math.max(1, innerWidth * innerHeight) * 100); return `約 ${pct}%（標準 <25%，中央留給畫面）`; })()],
			["美術標準・資訊不重複", (() => { const cm = $("#hud-compact-mob"); const dup = cm && getComputedStyle(cm).display !== "none"; return dup ? "動員數字重複出現 ✗" : "動員只在頭像框 ✓"; })()],
			["美術標準・坐姿", (() => { const seated = [...allFigures.values()].filter((f) => f.seated); const ok = seated.every((f) => Math.abs(f.kneeL.rotation.x - 1.50) < .05 && Math.abs(f.group.position.y + .40) < .02 && Math.abs(f.group.position.x - f.seatX) < .02 && Math.abs(f.group.position.z - f.seatZ) < .02); return `${seated.length} 位坐者，臀部在椅面中心、膝彎腳落地 ${ok ? "✓" : "✗"}`; })()],
			["美術標準・NPC標記", (() => { const marks = [...allFigures.values()].filter((f) => f.markMain); return marks.length ? `${marks.length} 位 NPC 有發光浮動標記 ✓` : "標記尚未建立（進遊戲後）"; })()]
		];
		return checks;
	}
	function settingsHtml() {
		return `
<div class="set-group">
<label class="row"><span>聲音（配音＋音樂＋音效）</span>
<input type="checkbox" class="ios-switch" id="set-sound" ${settings.sound ? "checked" : ""}/></label>
<label class="row"><span>總音量</span>
<input type="range" id="set-volume" min="0" max="1" step="0.05" value="${settings.volume ?? .9}"/></label>
<label class="row"><span>音樂音量</span>
<input type="range" id="set-music-volume" min="0" max="1" step="0.05" value="${settings.musicVolume ?? .75}"/></label>
<label class="row"><span>環境音音量</span>
<input type="range" id="set-amb-volume" min="0" max="1" step="0.05" value="${settings.ambVolume ?? .22}"/></label>
<label class="row"><span>音效音量（腳步聲等）</span>
<input type="range" id="set-sfx-volume" min="0" max="1" step="0.05" value="${settings.sfxVolume ?? .8}"/></label>
<label class="row"><span>配音音量</span>
<input type="range" id="set-voice-volume" min="0" max="1" step="0.05" value="${settings.voiceVolume ?? .95}"/></label>
<label class="row"><span>字幕速度</span>
<select id="set-subtitle-speed" style="width:auto">
<option value="0.7" ${(settings.subtitleSpeed ?? 1) === 0.7 ? "selected" : ""}>慢一點</option>
<option value="1" ${(settings.subtitleSpeed ?? 1) === 1 ? "selected" : ""}>正常</option>
<option value="1.45" ${(settings.subtitleSpeed ?? 1) === 1.45 ? "selected" : ""}>快一點</option>
</select></label>
<label class="row"><span>減少動態效果</span>
<input type="checkbox" class="ios-switch" id="set-motion" ${settings.reduceMotion ? "checked" : ""}/></label>
<label class="row"><span>NPC 心聲泡泡與自動配音</span>
<input type="checkbox" class="ios-switch" id="set-inner" ${settings.innerVoice !== false ? "checked" : ""}/></label>
<label class="row"><span>穩定視角（關閉鏡頭呼吸與走路律動）</span>
<input type="checkbox" class="ios-switch" id="set-stable" ${settings.stableCam ? "checked" : ""}/></label>
<label class="row"><span>鏡頭跟隨速度</span>
<input type="range" id="set-sens" min="0.4" max="2" step="0.1" value="${settings.sensitivity}"/></label>
<label class="row"><span>畫質</span>
<select id="set-quality" style="width:auto">
<option value="auto" ${(settings.quality ?? "auto") === "auto" ? "selected" : ""}>自動</option>
<option value="low" ${settings.quality === "low" ? "selected" : ""}>省電流暢</option>
<option value="high" ${settings.quality === "high" ? "selected" : ""}>精緻</option>
</select></label>
<label class="row"><span>字級</span>
<input type="range" id="set-font" min="0.85" max="1.35" step="0.05" value="${settings.fontScale}"/></label>
</div>
<button class="list-btn" id="btn-test-sound">🔊 點我測試聲音</button>
<p style="font-size:.85em;opacity:.85;line-height:1.6;margin:.2rem 0 .6rem">點了會立刻播一段鐘聲。若聽不到，請關閉 iPhone 側邊靜音開關、調高音量；專注模式也可能讓網頁聲音變靜音。</p>
<label class="row"><span>全球玩家統計（尚未啟用）<br/><small>後端未部署，不顯示假數字；意願只記在本機</small></span>
<input type="checkbox" class="ios-switch" id="stats-optin" ${settings.statsOptIn ? "checked" : ""}/></label>
<div class="card"><b>目前聲音增益（預設）</b><br/><small>${(() => { const g = mixGains("cafeteria"); const st = mixGains("store"); const pl = mixGains("plaza"); return `音樂 ${g.music.toFixed(3)} · 餐廳環境 ${g.ambience.toFixed(3)}（對話時 ${g.ambienceDialogue.toFixed(3)}）· 商店 ${st.ambience.toFixed(3)} · 廣場 ${pl.ambience.toFixed(3)} · 嗡鳴 ${g.hum.toFixed(3)}`; })()}</small><br/>
<button data-amb-preset="0.12">🔇 環境音更安靜</button> <button data-amb-preset="0.22">🔈 回到預設</button></div>
<button class="list-btn" id="btn-qa-check">🧪 遊戲狀態檢查（目標／紅點／新聞／帳簿／結局）</button>
<div id="qa-result"></div>
<button class="list-btn" id="btn-export-save">匯出本路線存檔（JSON）</button>
<button class="list-btn" id="btn-reset-route">重新開始本路線</button>`;
	}
	function bindSettings(root) {
		root.querySelector("#set-sound")?.addEventListener("change", (e) => {
			settings.sound = e.target.checked;
			saveSettings();
			if (settings.sound) { unlockAudio(); sfx("notify"); }
			else stopAudio();
			syncSoundButtons();
		});
		root.querySelector("#btn-test-sound")?.addEventListener("click", () => {
			testSound();
			const cb = root.querySelector("#set-sound"); if (cb) cb.checked = true;
			const vol = root.querySelector("#set-volume"); if (vol) vol.value = String(settings.volume);
		});
		root.querySelector("#set-volume")?.addEventListener("input", (e) => {
			settings.volume = Number(e.target.value);
			saveSettings();
			applyHtmlVolumes();
			if (masterGain && audioCtx && settings.sound) masterGain.gain.setTargetAtTime(settings.volume, audioCtx.currentTime, .05);
		});
		root.querySelector("#set-volume")?.addEventListener("change", () => sfx("notify"));
		[["#set-music-volume", "musicVolume"], ["#set-amb-volume", "ambVolume"], ["#set-sfx-volume", "sfxVolume"]]
			.forEach(([sel, key]) => root.querySelector(sel)?.addEventListener("input", (e) => {
				settings[key] = Number(e.target.value);
				saveSettings();
				applyHtmlVolumes();
				syncSynthGains();
			}));
		root.querySelector("#set-sfx-volume")?.addEventListener("change", () => playFootstep(.9));
		root.querySelector("#set-voice-volume")?.addEventListener("input", (e) => {
			settings.voiceVolume = Number(e.target.value);
			saveSettings();
		});
		root.querySelector("#set-subtitle-speed")?.addEventListener("change", (e) => {
			settings.subtitleSpeed = Number(e.target.value);
			saveSettings();
			toast("字幕速度已調整。");
		});
		root.querySelector("#set-motion")?.addEventListener("change", (e) => {
			settings.reduceMotion = e.target.checked;
			saveSettings();
		});
		root.querySelector("#set-inner")?.addEventListener("change", (e) => {
			settings.innerVoice = e.target.checked;
			saveSettings();
			if (!settings.innerVoice) stopInnerVoice();
		});
		root.querySelector("#set-stable")?.addEventListener("change", (e) => {
			settings.stableCam = e.target.checked;
			saveSettings();
		});
		root.querySelector("#set-sens")?.addEventListener("input", (e) => {
			settings.sensitivity = Number(e.target.value);
			saveSettings();
		});
		root.querySelector("#set-font")?.addEventListener("input", (e) => {
			settings.fontScale = Number(e.target.value);
			saveSettings();
			applyFontScale();
		});
		root.querySelector("#set-quality")?.addEventListener("change", (e) => {
			settings.quality = e.target.value;
			saveSettings();
			applyQuality();
		});
		root.querySelectorAll("[data-amb-preset]").forEach((b) => b.addEventListener("click", () => {
			settings.ambVolume = Number(b.dataset.ambPreset);
			saveSettings(); applyHtmlVolumes(); syncSynthGains();
			const slider = root.querySelector("#set-amb-volume"); if (slider) slider.value = String(settings.ambVolume);
			toast(settings.ambVolume <= .12 ? "🔇 環境音已更安靜，音樂與人聲為主。" : "🔈 環境音回到安靜預設。", 3200);
		}));
		root.querySelector("#btn-qa-check")?.addEventListener("click", () => {
			const box = root.querySelector("#qa-result");
			if (box) box.innerHTML = `<div class="qa-grid">${qaChecks().map(([k, v]) => `<div class="qa-row"><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join("")}</div>`;
			sfx("notify");
		});
		root.querySelector("#btn-export-save")?.addEventListener("click", () => {
			download(`spark-save-${state.route}.json`, JSON.stringify(state, null, 2), "application/json");
		});
		root.querySelector("#btn-reset-route")?.addEventListener("click", (ev) => {
			const btn = ev.currentTarget;
			if (btn.dataset.armed !== "1") {
				btn.dataset.armed = "1";
				btn.textContent = `再按一次，確定清除路線 ${state.route} 並重新開始`;
				return;
			}
			safeStore.removeItem(saveKey(state.route));
			startRoute(state.route, true);
		});
	}
	function applyFontScale() {
		document.documentElement.style.setProperty("--font-scale", String(settings.fontScale));
	}
	function download(name, content, type) {
		const a = document.createElement("a");
		a.href = URL.createObjectURL(new Blob([content], { type }));
		a.download = name;
		a.click();
		setTimeout(() => URL.revokeObjectURL(a.href), 4e3);
	}
	let phoneOpenOrigin = null;
	function bindPhoneNav(el) {
		el.querySelectorAll("[data-app]").forEach((b) => b.addEventListener("click", () => {
			// remember where the icon was so the app can zoom out of it
			const r = b.getBoundingClientRect(), c = el.getBoundingClientRect();
			phoneOpenOrigin = { x: r.left + r.width / 2 - c.left, y: r.top + r.height / 2 - c.top + el.scrollTop };
			phoneApp = b.dataset.app;
			try { navigator.vibrate?.(8); } catch {}
			renderPhone();
		}));
		el.querySelectorAll("[data-law]").forEach((b) => b.addEventListener("click", () => {
			el.innerHTML = lawDetail(b.dataset.law);
			bindPhoneNav(el);
		}));
		el.querySelectorAll("[data-event]").forEach((b) => b.addEventListener("click", () => {
			el.innerHTML = eventDetail(b.dataset.event);
			bindPhoneNav(el);
		}));
	}

	// LINE voice message: a real recorded line (小芸「先聽完，再回應。」),
	// played synchronously inside the tap so iOS allows it.
	const chatVoiceAudio = new Audio();
	chatVoiceAudio.preload = "auto";
	chatVoiceAudio.src = window.__WG_ASSET_089;
	try { chatVoiceAudio.playsInline = true; chatVoiceAudio.setAttribute("playsinline", ""); } catch {}
	let chatVoiceTimer = 0;
	let chatVoiceTapAt = 0;
	function toggleChatVoice(root) {
		if (Date.now() - chatVoiceTapAt < 550) return; // pointerup + click = one tap
		chatVoiceTapAt = Date.now();
		const btn = root.querySelector("#chat-voice");
		if (!btn) return;
		unlockAudio();
		if (!chatVoiceAudio.paused) { chatVoiceAudio.pause(); syncChatVoice(root); return; }
		stopVoice();
		chatVoiceAudio.volume = Math.max(.05, Math.min(1, (settings.volume ?? .9) * volOf("voiceVolume", .95) * 1.12));
		if (chatVoiceAudio.ended || chatVoiceAudio.currentTime >= (chatVoiceAudio.duration || 2)) chatVoiceAudio.currentTime = 0;
		voiceSpeakingId = "yun"; // ducks background music while it plays
		const pr = chatVoiceAudio.play();
		logAudio("chat-voice-play:data:application/octet-stream;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAAWAAAOoAABgkLDhEUFxoaHSAiJSgrLi4xNDY5PD9CRUVIS01QU1ZZWVxfYmRnam1tcHN2eXt+gYSEh4qNkJKVmJibnqGkpqmsrK+ytbi7vcDDw8bJzM/S1NfX2t3g4+bp6+vu8fT3+v3/AAAAAExhdmM2Mi4yOAAAAAAAAAAAAAAAACQEUQAAAAAAADqA3zdnmAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//N0xAAfA2ncq08YAARGLm7PwWwTQhCEVV50IYyavv+9KUpSlNZCIVd3dy/iIWiIn7uiIiIhfxERKHAAAQn//P3P67hwMWaAYGLP/R39EL///dEREROonXd33P////64AITrue7/+iO7v/XRC//c/4iI7u7n1wAQcE4PmoPg+oHw/gmD+UB8P+iUyJwjk0go1CnEZIOGkBIQcvuJ21AHvcmSn2YD4Mx2//N0xB8o4+JwAZlYARKHsdP+CeSDcgz9OOf+bLHV2Wg/d/flhLUKilxETib/6+jx0npmiaO6Z7///0ljq5MYboFTYjh19f///mq54sN00EzVJYmxN8/w3j/////MyYgboJGq5cWE9NBM1NuLuvn9u7///////9Y6fJiiqBsdPrkw3VQVNTY4sXkwo+ESi8i/jCUonJgEdUXFCAocl7gQMFL5fVQYMGrR//N0xBYlbApYKdgoAWcYzKZimqTEYpXaf9iIMBRMWDgqPOQso8PqIlQ5zso06oVxIPKgSZpCHOejOyzGIqqUrrtI9CIdXI2zJuhGZCMshGkRm8jEZnWnYjvyliSloiVohGFKSmN/9k/kIif8k9JLkFw+Jqou5GcxLEYq1XRGZbtIQhRMDoLjGiEEDbxCYScHohGUN1zxJ/3Opo+7K5V4sFpMMOAIKRBQ//N0xBsmtCJIKMGQhQpQ51ymFZs+lhyRUaqWi0PuOGm5GXShyayWzSptN1vtFJ/3bM2zf2zSqzEQU01yq+IQNVJNrZueCmZrilla4K5nU1VX/vjlfuYZdvnv///r5peKiYWRVaVanrpRVFgVFTTQ5BqKqpIe5MRtFarULZSqKrS6kh0PkkPZFTSWs2lSCpsWROqEGRzMYeT7CwFB1YzzSCq7tK3aeqFS//N0xBsle+YsCNJGubbOORMQg5EqqKRLCpujfLVJlnt7LoRIdkZRJqqXS2N46lKsRMoCQU1IbuZUtGOZHUZmfjUmIKR8P7kU+3sbPdagrBKxZgnyanzIi7IepFm0nn0oRLIkEUjUpmp5qmes0aSjGiv5UEzEKHitTPiGKd9diMFsKtxptuEcBSgMNHcqMB5gMgg4dFGgydDhs4eyKiQ6RkEoDrUMUmaT//N0xCAhgc4wMs4MCevU1Ans+L5QARRXbr2qt00DimailcTRbx5fc2FakQVa6J3jRCfz+fu5Hqbf03fMj2XR83LOYTfY/+6w/L+KZ8Rj4PfN/9K9/TyjTL1lHTewCLiBPC912KPN903ONWpmS6KfCv76GhIU9iz0/X0eQgKZUJa8kUyWVNt2liO87FPQVa1itUy0smqUCjGOTusKJU+4xt73BZLPm7K3//N0xDUgeV4kAVkwAXc10X1ndBm20Wa203IVRQ3j1gGk7UMs7VbOB5dexTZOSaET86rXsWU8+f7dt68v3J+qgXxgGb+lSKewH2/bf9XW5f3J3qsb9n//3feKQjNSvAKFqWhARo4rpQrCKQZT1fh6mhmrc4yv7Yjb1rc19bz61vjX/zumtazXO8+sLGreGppFdDep2HPjMrOyKBKGWz30iiFO1M7pFc5G//N0xE41zC5As5h4AJmgRKQKP37/WY7Ji1roplTqhU2K0gRGeR4yIY4KPcRXq9z1eOyMy+cyiOpviJ5OuMBhlvSm36nR7+1lRrX+P/HzeJq8Sl9ff+LW3FgvXuYN//8x7L5xqxLuKjH+kve+499//X3/v//+Z7R9nEbEHV9ar/r/GecAsB7nmIeglhEHA/fuTJHgapDj1ZGJBIBBJHJHI5HGk0khJwKg//N0xBEmJAquX4loA0J7/SQZG/4aZr+pL+y2RS6CaFIcBQcmiGAxwHnuxgSimHuPc+kkZImAxjhmh4LeQiUJd2jxCRF8ySX9jjrq88XzddexieMjFk61UVKdkU6ad6CkJoglU6klmSzy/r0TiaS1Kf603L5fdBCpv5kiylprVRRZKktJamS/+nqagg3/6SmTdZi5nlUlu6XRCXAfxEo3l/DDUd4b+O/u//N0xBMifA6OVc8oAf2NnhR8afx93vcUZBx1nOQkn2IQooGAQ8iW6NOrq55kQaYTD89rf/X95avoz51pRkV9vddOjWnV1OJurd/bPW/QTVxcTIw0WO7UZyqJXKd1OLnE1F4qETD5XZiHUwuNOLCBRMcLKKB4ogLOg3dk6paRS1OaOofglDWsyYhHDrEQaMCne3VKeUUJlYW9XoF+tm4Tovw/iCnQqpX6//N0xCQn64q3HnoNPRbzPfac549sbi21xxzz0eCB1V1WtddTC/VfM9/rc3eQZXonXo7/Gm9cPEd7vzxwjyWflv8sQKO78MZokah+CgAIO+8OA8F4UsmFs+3p5NlA6ZNVpBEEAAACA9+gXYOF7pa4iT7uLu9gxDPexkY7EywA7N3x3w39PImf/52ARXj/YGPTgaJ1ayyHGKMAhlCxwwEExIIH5SbIzp/3//N0xB8n4/bG/CmTqVafZTn7nSjLZGIf6sWViEFxnyMyI/vXt9hQys8dma971H3ZohTTttJQghDpZOE6bMosYEBsjEAra7ZPgoE7dsKn3HSmnRQmJGXkTYraUYITYrmhDaa6BQ3pudkisWIombXXqkkEZ7n3cQOabp9MII+SOodAxU33bc/Fqna5jNafNYh1ZtrrJJIGUMoegaRBj6fiLj0lN0nCLRe0//N0xBogJAbu/DCNX965W0Szs+M0533odCrTU2m1mkMQrIp0Vt3ZKsxD3YqdjwEyJqK/6XRPrWbqm2rKSxellZ8tLkOzsurtRIQilMYi1T1J4utu31Tcrocg2mS8uXm+9jCmrL3Xu6PsOzauN96e2/ljvXWZeGffbWSOAW8dp9QV2dEfMVuzJtcpGvPLJghLnUZNYaVDFKhZxhB9z+ILYm82Be5k5Z8r//N0xDQhxBru/HmGf3szoiNRYhcq5eTuvD/P85dJIiP///yFTroUh5fE/My9UNbPy0Vt4sBY0ILSIkNyS0OpKb1zDs5oSUgY/xjr97nm2V955mR0ewir5PSt5nsVox4dd4iH2u0kjjqI8YK37mzQjLJqq7vHuHcaLH4Ntngl34zCVHBUFpRhig/Un+2Vbn3uZr7cH7WQ/8hYVhgKp0C0LPqdeWtykNl+//N0xEggWu7u+nmK38RX8gRFl//9KNr5GRrRcrB8iiya3VHdmi6WYrmpynGupQStZLIv1R371L/bKDv7dtn3/z/moK8eYyqYdna762OONDU0K7WoQ+B5CnTrTx5ja9e2xx5fXVLLTD/7seZj6xTXC4vMTJoeh4xov7Xd/ztBPA4PhzDR8IyaXKzwNnd/33qZnqAfKJuf+5R71pdWTJmZTuGEAw2TQ0DE//N0xGEgImb2+mIFNsQiMKivaIAuDwraAxjSImDyiluy9ofUxjHX8m98ahTq/sp3aZh7HHASRCcimCAgxAJDKsTNxu01iPzCASXcwlIteCDkHdu5MQzm2wTUfHBCDX3gh37xcO3a7vM5uppsvcv4/2P3xVEThKJ1laW2vo83XyCp3cjv+WxbyvlJUvDQlDCxBZjsYpt4vEop3xQQaw/riZPyuO+BT/91//N0xHsikcLnHOGEvcFlZN+6J2X//jZqicL7fuprQ2M2WQQwNNhTQ4YSXGM+oUgB4CtdiL+mFUBhBe69SgxaxY5+/nmAmzz3TNlwVk1vmGJPHp987ykpr7saDJ9dzSKPhbr7vtb9cx5sfOoB46xpGC3J4pTiH7v4o1rmZ+gvf16U0iJCoz5Eb3fQ3R////+n/71fQjfcrod4/JIL49Nv/45k6+66Fipp//N0xIshs5LG9NvKvap4J7vZs7M/Hn1Yiqr3ee7SBBk0udl/52ZAyL/L3KcgqPHmcdceIBTg/XNytDFSf8w+ZXXb1UwxeaKcxszQDA31+IgrpjACHLKZQGJziw5lqh/iou6JDwdXVBvyD//eRt9gtPrvKGu9yW//Oa8TZd2Bz44dlxREHy4CQ4eF7RzRY8nLVeAAtAuCFA3MJj9KPnmYmFAtmnYgYJCA//N0xJ8hyl7nHsFRcKg0GAfeNQuQVuXWxE5l2ZqVj793IC1NrMoRMgetZDAFBjnWmAIqhphoqXdhArGRyxbmUVzKpX+X5jlKpA8Gv7jzVKW+UpWQyuqoZ5jUegeFq83/5v/X8xm8v83VDVKURDoqNxBfNhPNihQVi5g7rne78rQTb/rpNvhJSzUBu09yNIGLP5YZ26qbGONNlEm+l35y3CUKQjMtrYYs//N0xLIiQ2KyHssKmWKLvN6pn53+dSbSWTMt6/OMq57+XmCR/jPmFVXu/VVXpNfg273OK0mGBqdgE0Jnt5w6DkrOuckUuv+LmLdrPvnOmzp0j////7Ln/d9V7RQ0ConoBt1CKzlRFitNx0dAZhcEnB2QYdATyUcIcwwGCwMMaCrrbI2mVKSIcpXKt1EjQwH83ZSh8H34wQ5EzOMHFC19OhR0RJot1vEy//N0xMQfAkbWXsFXatfTrHkFow+Uq9mm++v/VatRgsLXTxbHWxQ9vxGDAjAwEJJqtex//10WaRZUWsVIj6fyyiayQEpCQTUBFHVVrJWqo6GxWGINiNBS80zEhMhCYBy1Z7rgKhcwVaNYKGrvGiolx1fUNMnUwdQcR6FMgfVy2TLolMXl7koAU7IMrIhhB3ZZY1tsdClWqOhmkT2tFqJK1ZpUnsvwxOCm//N0xOMgYeKVH1xAAJjLL2aKCDSVquXLwa7D7htetRu64m4vP6o3EUHjziQ43Np8ljVDGsL0Zn9WJuXy+vPY15t355rly9lRsoXQ0Svui/DtzOepYjYqWLFm1u3bm5qcrRSnpY3UuUU/Y477LOZ4csXKme5bKory/hzn4fnv/5qxLKftfU3L6sP1Ivhn2MSt/2kOo78/lnn3WNPTZXOX88ruNq7+uc5S//N0xPxJBDKmX5jAA3d09POSiUy+N3JyiuSy9T2sMPzib94U9Bx0HJZuxC9uKzU7AkMTmAt1xwa1DHEZzzcFLnpa873v/YpLNfLLdvv5cs98lcxcS4hQfrec5vN/q+cPITNRmOqGaTELmXw8HGIfp5k4fvnrAkiWecyC5p8Ie3IWj0IYp5d5877O5s5xj5zuBmSHa00NvVSLfqyz90kod312XGa/D2Bh//N0xHM81DKgIdh4AYsbgaiMjKqrNzS4NKtXaGq1jaTkYyqRzEh717HVaUuqbJlNNCgPrCcW2Kji8mdt2lE0tr9iONVnw+M5VnY2sq6gPW6WKuobPpWnCrWR4woa8Y1tRRnhz4OY22I9TxXHq9OVCUrFizPnOte4vne2VS3YoE8z7VZYMsFQwrVYYvhD1WgAF9a3NOtK0jCoWChDsIZN9ullNpk+U9LJ//N0xBona/a24MmQ1WPHBk9eG6anBGttIL7y16+VNfVn4+c6mdWGU5HNHjBBwdyPQcLjQ9LBYAqAwTjj1Ub997fp3/088IfDNxX1X6a3O1T1q+9VNrLW1h0eLHDpWGi7ltmkVXuYeoj2dZuZuTR6RJdJMXB+avrLDIGtEQprym5hVy8j30hq5vb/jjmRl3tOopQE3ioWPMsYafFrwSvSZ95achV2+b03//N0xBciQ7a6aMpLEBceWX/uP4qCGbUxMRhssOIYo4MiRFVec2tV9+Mc+RyvX8Z01ROFyj0ab1yybCvHmHNYve9Ja0RT3OUVe9Csp+0l2Re57FvrMdjXQymQ31TR5/q9Zf/6ttOaS46Vpmed6mqpUCMRdhYadFceZ7uLDoxuG4CxFmneAEFBq7c3WLASBEA4YW4SpVhnhvb6Rfn2KqgY82kguLQhc4Oo//N0xCkhQ5a6fMDFONp3msIBt8PcAHfne80z/MpawNmGBYKVTJUVYbXP+Ln5uvug5n4NiQuE9DwwRmtISza7fwrM7FZSto3/1Uv5Wm+12/urG6KmhzoZhY50MaWWVDIDK5qDqOR1GCsUrAGI2hYEGDlzCGH/ZIC2KmnbRGMaJER7VyvFPv+6lJBAUdrPWICwXibwmMDMTS+Po7lXDz2tlMhasVVqVhIy//N0xD8ga3qqdNPKXBg8LCz8pV8rcxn6lL8pWMlzh0SKjiABCLGFlDqPLKzcxv////o2pe//9S/MYysgeKYSDxizJZSsLRMuk7Xeh4KhoC2AJDg16Vb3Mx5P3LKLx5aRWglczBEYfwOaRS3Y3aYy0Pv7+JI5tgopZnLRCCLTX+Yo2TXn1WiJG44ZzAkOajbqfPUsf1tnvq34v1URHi5kGiNd6//pMyUc//N0xFghy7qh3tPLDdlUqPSpf6G7CDnUrhgGbNT7L/6N+W2Ix5W9qf/1qrfpX29RBnOIDTi8oE0ZFERdKogTZdd9dtbLq7czmmFji53LmVu4nX8lqXfbu+f5/bwvRaaSba0kQv/+cqRLYxJmCTNKyv9XhFfLCklakiX6mN+pfbY+fdm/+p04hce9GuMlHf/uxqv0oScddEMER6qsrKtN9p289+pzkU+g//N0xGsiu6rSXsPK3zsy/9f///6nvb/t53+5F5CCrVej+gwCo+qLNOaZnPyBsATZHePpdtZa+D0NBDBeRv/owyFR6X6mC2PKuPljNIxZIj5WE4CVM9bXgCwEUfRzRZz/F7F9ykSolfk4AuBOZSSAmn7eYo21MHgBA07cg/sJLOayECSMtjW5luip9Z/lWVXRiDnQIMq//rizAzZ9gZANFwgck2gTGxME//N0xHsgKk7afnpPRsIERTptSg/kGgefhMPiWzPnj1TT79zCsZgqqLCbqXa8uBoKY2Au9S9yiCRFmekN+VI8OUbhHcA2S/eoGEOT+qk331QQz6hC/I/QhnZUIAmFPe7Uy0MQIRzXopbq5TLOjIy62S/6qxhRUV2t/////+iMtU/7vnRHZBmFNUExRISYQgwnpLFBsmDgdQnbhaTjiTkZX7w3YIQ5CGke//N0xJUhe46MVNpFCBh1aA8Me7OjcghAhvEPFtTdtEBPkwoFx4pqs+juWv/Ckf+PWtyu3K4t+HOEhZDYQzMaQWZflkCMxjGbW6GMY0ZMKiVG22ohfB/zc85jAaAUVWJiQbkK3Q9LySHqBnjT6giB3n2L////F3QaC49Tg2QW/yCAEMOKIBRg/9rGHyFGECYEzm0tzEhl1QNQIqARkdJWXCXkvkxJEy9g//N0xKogehK9HtBTTt9rBzgEiDSJDfMM/SwA0x02DOpG9/DEtw2cHYfni5Mu1RT2iGRu6fL//FFoceLid5u7j6eJQgUoXAJi2tMgKzjgGSFnAoirigwFA8MaP13f//+3EhpqEN/+I9V9CAZBpefhXUXCEnnithedyU0jsF5CoOZwMCskJJjapNgsaQbLCYTaBJ8QAASAdUIsFJpvluy+bDHDxksnEiyy//N0xMMg6YqxvtYQ5Iy6llE1oOijlO4OnHsRlGb6nAnPkAnKkKiqS91dQl6yDWPAodCZ3oFgRijWoHjQTN9DvE7S4tuaXe8////oURJC70f/Rn0JcZIqirIDbbdcwxt8EQpHDjxmEaut9mH/nezUVYa6uawZfqliTwOzGbMXcdvY1B77s3l0bh+0fJdzLueQTTJ1VMEWaeVMEEE0KM4wjC4r3TSS8sYh//N0xNoiGX6xVM4SyAzscPyPz2I6nciMZpVTOQ1zCp29E9G3z2WY13Ur4qLjyC48QjBpklI+jIrzbvT//qvEzxJHMK3dE9f1fsnM5tDiBmHhBRQTmgMBl/l9RQSWyDrMCga0OXzo6Cl2dIMEkxn0dsLoThnlY2cigImrsCfSHhpI5cthgxyAz4p7lgzAvTSkHWa+sGs7mbsN7jJIGB97A/nrsJ+t6q9V//N0xOwmNCrWFsGLK1xY+toVBWO1g/EYcVqe3oMUqkVinFnw8UccCKVhArU2O9r7Eqyecrsf7KPoXOxEOlUVnfZrctSOp9u6rs1u3+p2Q12QhGM4m5HQXGCJzM9P7/2/Ip3QRDxYBvlAwgM5Y3KqUkB3LqiSRcNwMOAQVnM6qJ/MYCN1G2+gC3ErqeuztzbXraiuN4dC4Ej8VKDQOvNMzb2i2KA3HSoR//N0xO4rfA6pRNMLSd8G/BK8iS2w4FmxDD02hdHjH/J18mroWbSA+zSMryK5dZm1WAFIxhabIc0AmgstXE2iz4R7c7///9+0z53/+3v8RWRBo/hzmOlNTfBm+mmCBEj1qL0J4L/ZPfMjTjTofNaYVsYzKoRyEBcKtoZAg9z0jg8weLUD6Bfu6SjKiRk4AB1XDVgMdAeUvsf+GqNTF11uxAQdDJOkQkZ1//N0xNspXB617MIHUdlA072Un6ZPDEZVJsXqiYMQdRk+fmntcwwhM1PlK6m5X2z2v0r6z2r0QLatR4s9LdL//xZB19BgHQmAjxk+gMiUsJQZdchrKVrXWsmEwkeA9NUwCSAeIEUAPPsV1Cs8I6sI0seKxNDSj7Mkpbdja9US3BjEVHRNhvKCLGenbG7aQVbtLCQFqGCSCVmVpivs2ZI2lB3hjdsw6Ycz//N0xNAhijbCDHpHQJgwhyyaAfXMZu2h9Fe5mscmCVSs2i6iGqgliiGnq5uhZ8V/8mODIfaOImyQoeZNzJ4oZLhGWc90XH3j2HA4gyAWayBUCMB/3GMrIxv4EAVcV2kA1SSFfxAtQu9SJpAr0hyjqWtvDNmMU7r4Ht/2GpZy89dJt9UQUiCzYVDnH50bufUxV7hznS0vn2XjzGVIf/9we6DT6e/K2qVE//N0xOQiwj7C1sPE0A7IJB91VlUrLMbmVFKVbbIZv12/2o03X/eWiGjVESSDR6qwiOlERa5iijxN1ZDrQXZyhwepRQXFhJxDEdFAsqo4YQHFgg4DmuWAzOt5J2MVpqGCCJnPbqJUiNiulq0DLV19qP6r6z//KabuOLwz/arAaOWRFKlETtymmqfczDMosfVoObxq4c3S0FjfwzF7VWpT50Bhe31Z5Hnq//N0xPQnI6KyBMMLSHaFNzVQSLIgYB/sv2HeP+SjXLv//3+Zc7///3stMoogjVERwFVVYleGpi4ZMeEsxSkqozKqxtsTFYYdICyiNbBRVxF8xF3qMBkAJjAAirAGsfoRr369N5nLnodXqTntcoEMmp2vmV+8/cEtD52hXR/LrcYv3KhfznKqWrm3sh4S1nBa9SL0LvqW0H6OwzujKw8ug9zCuqdHc8dF//N0xPInW5KtRMDNsETWPstBqWYw85H9H6Pp///u5iL//9FORkIEi6jhUqapxVG1mkjkGQ1Dlc/l2UklqQ0kdSa3ezCgqogQN3zj4llamYcCoBmIA87TVwls9Y9P4BoemGMi81j90rvc7pNKEY5vqya93j7SDW4iw6HPwlT2aybqseR5SmagCLOyD9D6D6EAzmKjUAUbTl832zTsGFgmKWwQgUzhSmZi//N0xO8le5qy/sHNXLXVnsXf///36f//H8rX4injTwmHUiiBXbB8QMQeIlLJdJRopSwTKrBSN7RcTR+VY6qc0SnquKLYgh/eqgGBxKABlYA3hQrYM/WFiiw7kMuJktJnMocRYg7MOJlNx3/HiQzkdSolqvz90DLuf3GI39UCNzi24delqLrzR0SS7OKQ9VHQek3ziGOjhiR4ff6moZOUx1Nr/secPD5U//N0xPQlC7qtlsCRW31NSsdNJqbf0b////9e///ORy4qHRQPiWA4ccZJCSNHGQpjThAGo5AQNGxZ4xfWNlWqRO7XXOmxVtRnIBRWrPOASIaqABAIkoAGdgDK9fbiY2yLLWzxiASZFIbVfAaQhQIpe3kMq1/+ToJx5blKVL95XZTS9/XYP38eFQiu7lm00ob5wLgwhoQgMINHSXchxWYQnDzc1+r9//0H//N0xPook7aaVtHNXJWOlDGo5EWlR4waSJp3PY9fT+3/6Pu3////36lVkZgdAQ0CqMCBVHzCmZgThgdjkY6/KvdsyxIalaX99Es+igCB4wAhwAXK8AIETDrsxcDYA0dZRgiaNB8otzBMtJGsNfm61zn/k16x+VOv7n61P/+18wu3iyowkaV5P2Iku6c/PBosU/GgbnL8tx1+8/3nAljcy/TNJZ/5Z/9D//N0xPIlY6qa9tHHWPs/N/1MScPCWYxgjBUnNGo6e7FRwz0/9XKGoseINt/u7f//3VTo4ijzlBwoOkm1iyluBgRsMRFAuGEhR+KZcXKml/jdv//9E/VeAK61NQg8wAiYA49pYWZ0ZT83sElQM2Oig6rRuAHYpr/mwWift93Hv2Novj+n912lL2YBXDRk3Djqn+SsXNIEVmveVknv4a1N7vUG45zfH+3v//N0xPcqW16KNtnNsf/70ibsgCCoexFg8MDgdMre1/foIEDUE3Vf9LVdv//9TNRDqIqqIY5XCjEOPCLu4qHSFVNmT0pevfva207EUUVjrWlTKQgAxwA2Jh6xCTOPSMnGDJIcnMUDC4BchhQIEBGFFCxJd0Um9jijUjitNI1ryx9qFnpk5PXUoqA0VxwFCUxPWVi5dZSuXadQnqEj5mAtLoIyaDUlHZ7M//N0xOgkg/qRlsvKve5MqVDG1//6Gco4RDogLdphEweMLG0/s3VodM3//////sqa0leiyncSAYzGEjS0q37f/0lvrM8xhI7VWR0rOSpMQU1FqqqqIBkoB9dyZqzwwKbnYcU+dR2AggkFMWmJm5jhKGrOZDKrVv4MRXT28K26vZI26wo3gp1kIMXcOltexcPn072bLC4yMUZhZdQWFlkYmaGcqVP1Qybr//N0xPElS/qAVtMKvf76GNL///UqCSkAnLlvBiSGM6Gqy/3mcpjUSz/////+j0NylZG0cxqhhV2Iv/Qo7PcGlgqeDVVMQU1FBZNRUyYAZq7CSCUQQqAXjvQUuf5ybjAXUadKbFuzFt/b1/b8axzBowBIDQeNJFBGJWlSUGckHFcF1Vw5ITCKrMvFSGVxIhAlFUG9BJEhUj0yDCDGkFRQVqN+UZs6Rspu//N0xO8ii0ZsNtPEvFGC5QblIpeETOc3kIrzLvDK5mW3PhL54OGW/3s14OeZCrclzIjy9C4f2+ZzVe6taQY1XDL3M2olLmEFnqKquEiMsIgLga9EJ3FMPHHQ+sxZRR9IEz2QpU1ZOmMYxY4bJpdz3J0vK8SMhHNl9cpcLWW9Gdy90yIPfhG6dBhbloyZ+b5MdCoWbFm1OYemf0b9JQV2lmRw6ZIllF5F//N0xPslnBo0XMoGvUdUYdBZjb02dcomZmt/jJ0tIpTUbkIrXudklHMpNta3jvTeMpOswlunFsuovZU0nY/+s2eWW/7UyVQ1I/99WzuvTgmGCgyMCQZhBQsWXInY87tDBB7EUQhAsqlG6fiOQfyDIEaXaTovuis8gkdTBDjoLBmjBUZhOuV0YjRZchQ0FWPQZAoFERGxgwYKKFwCFEjCwpAzO4oGiBTV//N0xP8phDoUANYMCJdploxKUDmDYdDJWdnDRCBGMMxyFDblZt8K/G83vK3A9LPQ1u7VcjGUrlGNVhgoxG5rFp1DW0/FBBlUtX1GKiwWTEFNRTMuMTAwqqqqqqqqqqqqqqqqC39VJymigvdwLMomJDVxt38bute+iHxrNOp3Z93KZUqWcoNUYolennE2ZENVPzyp0t1MPy5RhtbU31jYfbMfWzl1J6nb//N0xPQmc+IYCNGGWZViaSufEcM91JeCpBvvUTHNHy9BI07iKutm33/VepIHc+cPo2cK8zuO+2/fu5qr0GjX1UcwFtUlgpuBHA0CIHCDIOj0fD7VjVEjGBjIjTDgTDjQMTc992Hu++4GEK5HrCCCkoZWyYUggDDC6MEw2kKG5vhByewliNuLaBdtl7MRAGAoCDLCc2IdWcUGUHTK8JHRLmJYjZlMwoRA//N0xOAe6eIsNMDMneBwSsZhyLXP8+GeZn8I49+JaTvng/O5HfuX/7869zjob+RlnC507mRLOkPRa2DCUecsglfgA15yGAcctht2SZkIrIgAUYYVCaQMb/ofkIeDWCvNIxhhwNGGJLGfDAoMikuK5nFbs5l3d/lzU1yggh0UIQKgAQLmNoVNHNdss3UVDcK0XFrJwsOyjo6q2i+OOEWatKjtUW2ZhlUh//N0xP8pA24kEtJGvdZJFFYuvQ5YLzu75G/v0im+W7nd93PQWf//rm3gNlImxtH9N85kVmM9DFq3CtBiSssd55XGwZ3aCSZMosWrsHddGZhAGfIYflOeizxd8IgLJT577G011jA7f/5yUhRIOhdSA7//koSXCDiSHJR2XYsf//nsjUvPEAUhtAsZrpYKlEjx///+BAIDJAhgmpNumsEjIyFzqPDnf//T//N0xPYkqdIoMVpAARExGSMn/9KQdZNZMJi7dJ//////+zL2IRSnd9lbB1qSKE14HcCNtSUwYP////////Y5v8LffnVV0c5yUTlPrmd6CV6KHrQQBf//////////h7/w/lWdh+GcMMYI09y37Vw2WDl/2ETEcE5jMplqUKb4OOCRrPeVnyAD////+f////////7jsQZw6jD0JaV4Kg4k5E3fn3bi/Jl///N0xP5I/DpyXZjAAO3Zp+hBEPhk5zGJRa4XpAlTWURhRQcZhiZ8TRTMTTaNbJlCgcohinRXt2Uj+qICrIllhxDElkaREy2tk614mnbo4temocHcRjhbgwN394e/ekTSsreryjyLAeRKVnrS24lYeXkBkix498bLmf55pY9GRsVigWl6PDTb31u/YGuG5zXgRFcrFIaCsjX0woZtyz8ab8uDGr1qV3l8//N0xHU+tDqu/8l4AP52G88mKR8Q538PEGkOCs2pK1RU5Ozq9XJxYv5FYxsEigUERgVisUqpUZ0qs60cSSAm2luWlwjG5DS3zo6A1N6RY6sJplwGK0nIXk3DBeIewuCkXauW6MipUgsGTLNkzEopmTMLMSZ+p2dqb0e8ZZ2KAwN5vrSLaydvVEYBkKJkTaJYqU7p2zjlikjjkDsrdpAAFWTlXCC25LUe//N0xBUl5AraXMpGvzVPBTaS99LMryDbQoMLBRV5E9JRApDJ+dMcshEeoFc7ToRg3KD5sx1KEcT1qrI1TC+udkE8LqpRjZtpr/k8YsIjscLXz//y//a3/z+XlzlkfnsVKoZRi6Rr68KRj4ZLk7XpEOlimFGCoDI0P43QQo2dv26TYY+H8pFhUdQy8YUveqoljWiN3elMogN3myGOykdQ8529ZFlizQBH//N0xBgoakq+8uZKtObKOJkctEx6MKlEymvTjqtMhFYxGizYKbO5yFRtlBtHCEFtHTEIKdEi3nLW3bWZBoJNQHTJIqH4mTGW+Xyhu4D8xeYhyrWu26THcUGoJh8ODVQUEwo49Q47LPs3v76/PnziCHMZKf/+iUaiChkQVFYBJgtwMVdbSws9HqQxIdICwcFzK093s+jxKmA7YiShIL4Z4zadU9vTAX+g//N0xBEmCzLCVNJFaGeMKxTk2jZiEhIKOZqGkKuH8CgZa0++653qna8bjkPWr0NxW1G3/boiszJYRD0hAIKF/FOGbsPZ3A85HHbkc4iUto83FoMIjhIFxgTIE2ozRZUJMJMY3be7e76yiMQhRzqYdVRjMu3fWy50ZjmYiXWy77J//////p99ThVKEyTv//+LkxATi1XUgB1BhtyxjUGbxGx8wv7mbM2n//N0xBMmezbGLsPGvFeUIMAYLa0LodOsj7LYqoMBG1qxvo2HkSN6rUGRFH6xF2DYE5XCXIOf08N+yMzdR2rVzKjlKpWRQsT529xPPi2q5auyolhLUZCNUoYPoDQyqucb9u5Ih5Z7IvJeg0j5ELU4Ukp2oWZF05yTnf/+//2noxUZioEqwqhswr/6KFqWAoOtB1oCIo5G/0Ijbcl5uqVS0efBgRMuZhsC//N0xBQhbB7iPsIE9xVn2YkXyVBLpUpU0zO6pTXy8DR1yYf7fAhfrEFWdNMuSavB3k36qIRwdB9bSq5R3MZr8xuWqvUKJzCumj6CuVIJ3VRPZjKrUM3fR6JvT8qlr07y/o15k1R87FRO/ZUS9bWqvtT2SiJyWcjsx2BmHKLu3YImlWEju5LJj2eTtqYyghIn1jWYQoXjXbi3shqsPWbUdBTRv5uuAcRP//N0xCkgnA6+XsGK6QZewfvJG5AMAnfDn92MZ3DodKwc9FrkMIJU5EdDZWMW7Mv1REctK9lGMVBpwkl026foZNH6Ld+WhStN2r6/6I8y2Zv/+XRNOrNOzOR3JT1Oz/yPKhziWkRfSoYAACgbNIX5RBAgW99S4mROMWL8gn6KS6aiJ0A9QwnkxltyyZaCcFLCCYDYPg+GeUcUpPUjlH8UdZzX95Q476p5//N0xEEfQfaiPMPQNJRqQhPu+/6neKrq4/nRa27uz9JE1M6yiknGsZMWUVWqI3ln1sdvnGH4ES8qz8j76kCc8qw9ydbhEIQyGcQACpyQCYjOJyG2nHUeaLrTEztTg6iq7B8m3Nxgl5JeIOSdP10/jsLqCCENRoM4hCiZmrKS+fg8IIMQlSLYXeyMTa5rGPL7vNuyaOYUGMwsKU15b06uzf7e+l2ai1+l//N0xF8eotqZlHjFFGhnNKwqNKxByaB6/ToFnoIkwoVd8WKvDosPLKoypBEAO6bu5vtFbSyFw5QbTMOWVQEGFUsdTnLvhsLkAYMMtAQkkhJ0ZEs2DZO1BBItz259cn9vG4ixGoOkrLOoOg1hIomA5SnMIOValPVsj3IjHkV7USdzu2MHBwB6Dnr//t96S/3a7jf9v2VPzZTn9nVBAih8XdTn///+Yv+t//N0xH8h9AKy/tJKeV8roxhihrKcEoKQgBb7dJ5RjZqqN0vG4GJYXqwcAuRCqZgCtst3DEzS7lfMsLFnmpyXVX1L5pgJaJqLBqnRPQXi0MRijlnSAlH1RW0iTeo6sBcDZKCchW8gIQtCUV52z9rGIyT1IyMetHrohiERBCqp0e/9aM7UpZjnPOzr9////02SQxzBwTmDg5TAg4lPL/0Kz/ETWwL287pN//N0xJIie0bGXspFRVeluAgR9EAJKyKULslshIAaxCmItqp3DUkbLUrde9fm1syvlcxZKIMIewr5DYom5wE1EjF8bw+B4EtGGQdqfqN2oTvJ4hJzKTAQmQcX1JIgWOQxu31N5NGHEPZkagjYOKrSoOmBQgl7zgUK//+utRR4q4InhK7+JIEcJ2fcYeAAbgAktqXqrIFN/4VANAlsMg+l2mQaZtvJp1cl//N0xKMhcfbGXnhHiFqnUAsOssEb5Zt+Bv4i6zL/V9vK6ZrTHVO2F13BJXqxfCto+PQlsykWaw2TeX9vinQIs75O1V+uggjEbOhr6LnKjGc8yNYjLeXnOiEWT/////1VLEdVa7tsk2nt30Yio50M4wkOiSzue0qzMIyJVUAFt+2gxhdyUfk6GY5noIjEVZ5n1ORk7sVPB3UwlTSGfUfB6jZsHq2mg9Rq//N0xLghm66yNsPEvV4qFqwIl4WPqNz7H/H2qXypbIZzSioOg8IDxcSDjiz0ar7Y804m6mD7nFjHHRLPCIRxeVJupYbuSY/7////+s2QpCSIpJB0Y5f76pf1kdDOF34eOsAHapAKrKZtPfvjgIlBDwqEcpfYdiLeZRFiOOoCi/3J7n1df9Tv7v/jV7vGx+OXNZb/WeH40eEqcKdgxKpaD+QEhkvx6lTO//N0xMwhMwLPHniO7Zz9K2TGtKn/t5UwXZFsNQd9Q/NvyYs5YQBJBjzSWVV7s+tZt/psdi10kYYJ5hECEIBKxSaP//////0YhFBnVD5+zIn0quxHaxELe4gjBR4tb+qgBNWAZVHgCgli+oaV9SyUmkErU+UrXD/vFvVZm1/TGZ3PcC95Epf/2efvX/vn/Z/7lv90vNxGHN3GdTsSdBVXUTJAhoCGH6VM//N0xOImQ7qmJMmFqPdNLDWfkEMVOKmrKsryFVWkj2ZC/OxPJDlLAGJJll92E7ud9merP9IsmVUEbZ8XZwMgceHgx2AUfMerf/1+T++cjTCBUQWdFd1EjFE9RdykUxmcVdxGqOZB4goiLCBjoGqiizW/jRxeYACZlSF6NO6WnvU44ATkxSSDLjTAcizAxUYGlKqWH12AvPWmW0w+a//pufWsf9X/3z/y//N0xOQsM76aQMpLqLf/W5+Vm/8zDF6hcF144nsWfWPKmFltGgKNttCLDXpRSRqN08SFudulnlcuox0/VImOiLr1zezl6vbjvyE/mViFZghGlUAKlFw+HBd3FXd07//+3/R9j4ws4QHogkQ5RSoWLswgRGEXdmS4vQYVYIaEw8LxASOgqIav/Ttq+Ibl1TABuoh1X+U6uYViocZxz14dIs1CBWMBBTyi//N0xM4szBqi4MpLqJImI/WYWRCv2IahG6zzfyzRa7ne/c5/5T/O1O//f/tr+YSbnw5jUglAI/kmiSZk7NPNzGzCPzmDGNIaH6Pc8ytjVZ1MJspDv37ZqISNNKjQ4eCp0eF2qf////+lZ1GNejHJc1zdXqPyu+pkjIYQedQaqQwsHVuCsN9aUUnwsnAAXJlmWBlwF2njiysuJ7iXr+bCLN1u7NnWflSt//N0xLUl65KvAMHHsL63EkyUFwJAViuvd28dZut7UKb3pHTmpmazO9037MXXO3hBdHMnC1Y+esvtd0tCKo7ujuxkY26q5UMaHEGiDvb+v9yHEXKxkcBXFqmdFHfb6Mjf//5+66P3za8nK1L5URNxNr3ONj19LFARg8tVxANlzsFLgG9moYu2Ww8FjsmqxCI0joNraZxGaVIpJS5OdRr4DiJfE+/X5za0//N0xLgii5K7FsMK2KrHNc9Z8zM7OZOTNPvGiWDkEgdAmLKYjy30t/KJYtPIrr9+HxobhCCDtP8/85N9SlROhYoMGSDARYLIytiv7S/alDF0BIYHxVgKCg4iEDZgKCIsGyvbsXatADGmCoC+kS0TiUoMoYNKQvhDJJM2BxIdd6ngupqlpMySXiR6x42b2+8Ui2hS3hXpmmsY/xTFonfUu3MK4VadI0Xs//N0xMghcjK2VsMGvL6sZYo7LjMXX5lK23/p8zwkKoIt5uvaXKVlKgrdiSipFLZr3///8y9HTlahtstbHKKvLAUcLCIqIjoKpDQdWCqTsjnduCo0NAUDkwbgm8SBhGDIVoQnH0JxEJeNt2jKPo9A4iFCs2xSC79Nhamq9qkqkSRQqNihc6aaD0DQcDAOxQwwNyw6pEqWHZcgNzglG5QHo1GwqEcTAuF5//N0xN0iw1ahjsvKvEJM5tuxYqcWJkVrS7K07WrKYxA9Bqa2qt3/5pu6opxQbjjkVY2h/////O5z//epqZzmDxFwU1x3/vLn/uPT50QzYkJGkZedqa2qEEIgIEMCQdMDR/MAA6NTE6C5hGh+jBySGBYLGDAkmEYTHE4KDIJCw7iwTmKQdGCgCGIRGmKQP2IElJommSGJDxnFuWdDjJjOMMQJNQvnNy2P//N0xO0my0aAF1o4AShrXsq+809y04GgZQmAYQpjAwEuYEhUDoyV93SsIMGMgArDpdJjkrEQTKbNAlRsxAUFcsddy5xRl3KRQNMd15Ni+rsx6Bt61vv3Naz3T96+jLFL7fyzusdVsrOOX8ywz/W+f/4585rGJu+9lfuNNW53L7rg01rL//+flz/x1///7///OtYo9f+vw////3jj/Nfj/973HPv/+P57//N0xOxFDDpMUZ3IANf/4f/85cvzn6w7jn+eFJfpL0vysT9ScxuUz/b13//fLlLS4/jqrZ5VAA/ThkTdbezlCgAADKDDZOGgQYNGoqAjJ0ZMkiSLGKQKoOaRKBgcLhYDsRMGgmTmaCALEcuoHgMODBsHhfcMIAYAKAcB6wGBBOFQLcGINgQ2ghEIHGSRAwQgBoIDbcNVi4wDg4Nwhlk3AgJTOFUuiCJO//N0xHI/A/Zpv5ygAQ7R3k4K3AJBgNAwBRwGVJAZcQBAyBsh4cek/wAjguUQTD5BBQdhFw+IUCF/AxALeLYNDqUtemgXzdIn6BfJgxIALOC0YV0Y0ojj//Tdk3WbmAeuV6ZiaGRDDhcHIACNA3EMmfIv//7//691Mg1BbrWi6X///ugXDRNP3smm6DapxjU1Q2ynitQKGQVSgJDIt8ouZJnh4Kqw1QGF//N0xBEjmSJg4dgwATKV2qArFgW5LqazjVq0tnWWRpEjLVVVlHEgpLXNJEiW95RI08ybKJGWfDiRIklUVwUFHBQV8UKeCgv4gvpgV0IK+gKf0KG4gv+yCisQV0IJ+EFfCCn4gx2IK7oKbyCK+EN8KKfGCvxFfWCuggruBSnAobwKG+ChXxQX4oK7amlGFE6DSFzU5RLT5xamzfWI7mUElVNx2szzGotm//N0xB0nG4ooAMJQnZmEbhbcZLID1KI7e1K+tE29EhPg4SFVyRAUCAiEMCQQhu2th9hzLIUrV2e36xUsUo9ULQa9KMNpW67varZbnquIse90PsTmILkSut3KxWnTExMQmtR/f3MJKJcPfZ0U3rc+3+pyu1cyNgX7qb5Gua4j0n3aJspQJjRbbBSp2leVElAEQLkGeOg/xZkMb1TOyunOldSSZtM2+cpd//N0xBsja3IsAHpGvQ8gvaqewRqDazkZ8vOqhJIsn2hjkK6zRKdgAY6KKfNptGxb05x5mmXYXLlSUidKMB1BTaEq3f4ffPn1KI9qAhgQ5MKDtLlYbw2PNYV+ZFP5x68m2dvzP6qoXK3nsqgIMSWwCatKz76//rDnxtb0+Rq/XZICiSp1YGgRBWCsygUlCiVxHpxxbVf1GrUeezuMFwgDsPcgVGQsDNoV//N0xCgZmaZEXUhAAE2rXrb2GCzMMgSgvDgPBDOe2++Pm7r/qmmVU0VLCFJYPFc31jIhQdJrdvtc1jP6+rX9t/bhTO77MZKC77CdtSCJFQQEsH8HhQj3V4zLwjCmmVurK0514FlMxJ+WgxUFpgYDRPGpdNESqgGyiExBRcJdJB1lE6o8pxlhcA0B6IhM0i4tAzRMTc1cTANXjkCbhHo7i0TpPIOpRAkW//N0xFw1lBo0C5iQAUXXFnDgKpIFM3Pretu9lsyC0z5FCoMoL0LqwCVC5QGwA96Fd6D00U1ILd06d2C5wmSQJtQyY+BOg3B2kTNWdey2etkF6k+1126puaJFwmyZK6jI1NzUvoH0GXQZlLSVUtbukzJdVOyrvspX9mWovmRUUaF9abl8IAS+lUAlW/yIgsAYDTKyJFK4oWdjHKltxblVWoZf/YWFl2Zm//N0xCAbMkowDclAAGZoKFhZuVVmZmZv5rhmZq2Zvlf/ZmZeG1FQag1OJBqAqABAAgKgtBqdIqKrDCwsuzfKrcqq7CwsasGv/FgaPRE2r//wVd/yp0qGuWBpTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//N0xE4AAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV");
		if (pr && pr.catch) pr.catch((e) => { logAudio("chat-voice-blocked:" + (e && e.name || "err")); voiceSpeakingId = null; syncChatVoice(root); });
		root.querySelector("#voice-unread")?.remove();
		root.querySelector("#voice-transcript")?.classList.remove("hidden");
		ensureSystems(state);
		if (!state.phoneRead.voice) { state.phoneRead.voice = true; save(); }
		syncPhoneDot();
		clearInterval(chatVoiceTimer);
		chatVoiceTimer = setInterval(() => syncChatVoice(root), 120);
		syncChatVoice(root);
	}
	function syncChatVoice(root) {
		const btn = root.querySelector("#chat-voice");
		if (!btn) { clearInterval(chatVoiceTimer); return; }
		const dur = isFinite(chatVoiceAudio.duration) && chatVoiceAudio.duration > 0 ? chatVoiceAudio.duration : 2.04;
		const cur = chatVoiceAudio.currentTime || 0;
		const playingNow = !chatVoiceAudio.paused && !chatVoiceAudio.ended;
		btn.classList.toggle("playing", playingNow);
		btn.querySelector(".voice-play").textContent = playingNow ? "❚❚" : "▶";
		const remain = Math.max(0, Math.ceil(dur - cur));
		btn.querySelector(".voice-time").textContent = "0:" + String(playingNow || cur > 0 ? remain : Math.ceil(dur)).padStart(2, "0");
		const bars = btn.querySelectorAll(".wave i");
		bars.forEach((bar, i) => bar.classList.toggle("played", cur / dur >= (i + 1) / bars.length));
		if (chatVoiceAudio.ended) {
			clearInterval(chatVoiceTimer);
			voiceSpeakingId = null;
			chatVoiceAudio.currentTime = 0;
			btn.classList.remove("playing");
			btn.querySelector(".voice-play").textContent = "▶";
			btn.querySelector(".voice-time").textContent = "0:" + String(Math.ceil(dur)).padStart(2, "0");
			bars.forEach((bar) => bar.classList.remove("played"));
			logAudio("chat-voice-ended:" + dur.toFixed(2) + "s");
		}
	}
	function renderPhone(preserveScroll) {
		const el = $("#phone-content");
		const scroll = el.scrollTop;
		el.innerHTML = phoneContent(phoneApp);
		el.scrollTop = preserveScroll ? scroll : 0;
		if (phoneOpenOrigin && phoneApp !== "home") {
			el.style.setProperty("--app-ox", phoneOpenOrigin.x + "px");
			el.style.setProperty("--app-oy", phoneOpenOrigin.y + "px");
			el.classList.remove("app-opening");
			void el.offsetWidth;
			el.classList.add("app-opening");
		} else el.classList.remove("app-opening");
		phoneOpenOrigin = null;
		bindPhoneNav(el);
		// Binds quest menu, news, dinner, social hearts, the LINE reply
		// box and comment reports. This used to be called only from the
		// news-article view, leaving those buttons dead on their pages.
		bindNewsArticle(el);
		// action checklist: tap a step to unfold its one-line explanation
		el.querySelectorAll("[data-action-step]").forEach((b) => b.addEventListener("click", () => {
			const d = el.querySelector("#action-detail-" + b.dataset.actionStep);
			if (!d) return;
			const open = d.classList.toggle("hidden") === false;
			b.setAttribute("aria-expanded", open ? "true" : "false");
			if (open && b.dataset.actionStep === "4") gainFragment("checklist");
		}));
		el.querySelectorAll("[data-photo]").forEach((b) => b.addEventListener("click", () => {
			const d = el.querySelector("#photo-detail");
			if (d) { d.classList.remove("hidden"); d.innerHTML = `<b>${esc(b.dataset.photo)}</b><br/><small>存在手機裡的畫面。有些事，要從記住開始。</small>`; }
			if (/摩天輪/.test(b.dataset.photo)) gainFragment("ferris");
			if (/后里車站/.test(b.dataset.photo)) { gainFragment("station"); if (!state.items.stickerStation) { state.items.stickerStation = 1; state.items.stickers++; save(); } }
			sfx("click");
		}));
		el.querySelectorAll("[data-schedule]").forEach((b) => b.addEventListener("click", () => {
			b.querySelector(".news-detail")?.classList.toggle("hidden");
		}));
		el.querySelector("#btn-remind")?.addEventListener("click", () => {
			toast("好，1/10 前記得確認委託書。", 2500);
			sfx("notify");
		});
		// chat: typing indicator, then the message lands
		const typing = el.querySelector("#chat-typing-row");
		if (typing) {
			setTimeout(() => {
				if (!document.body.contains(typing)) return;
				typing.classList.add("hidden");
				el.querySelector("#chat-last-row")?.classList.remove("hidden");
				el.scrollTop = el.scrollHeight;
			}, 1300);
		}
		el.querySelector("#chat-voice")?.addEventListener("click", () => toggleChatVoice(el));
		bindSettings(el);
		el.querySelectorAll("[data-pack]").forEach((b) => b.addEventListener("click", () => usePackItem(b.dataset.pack)));
		el.querySelectorAll("[data-chapter]").forEach((b) => b.addEventListener("click", () => jumpToChapter(Number(b.dataset.chapter))));
		el.querySelector("#btn-debate")?.addEventListener("click", () => { closePhone(); setTimeout(startDebate, 350); });
		el.querySelector("#btn-relay")?.addEventListener("click", () => startRelayPlanning([]));
		el.querySelectorAll("[data-petition]").forEach((b) => b.addEventListener("click", () => {
			const act = b.dataset.petition;
			if (act === "ask") { sfx("sent"); toast("📨 陳情送出了。回覆還是那句：「還在審查中。」\n已讀不回計時，繼續跳。", 5200); gainMeme("read"); }
			if (act === "board") { sfx("glitch"); toast("👥 董事名單對照：曾經完全一致（依公開報導，虛構化）。\n關係這麼明顯，審查為什麼這麼久？", 5600); }
			if (act === "save") { sfx("quest"); toast("📌 已截圖存證：超過 8,000 人加入、連署 8,817 人，證書還在審查。\n疑問不是你的問題，是牌照卡住了。", 5600); gainEvidence("notice"); }
		}));
		el.querySelectorAll("[data-ledger]").forEach((b) => b.addEventListener("click", () => {
			ensureSystems(state);
			const act = b.dataset.ledger;
			if (act === "try") { state.ledger.tried = true; sfx("glitch"); toast("📷 系統要求開啟鏡頭才能看帳簿。\n莫名其妙——先不要真的開，遊戲也不會開你的相機。", 5200); }
			if (act === "deny") { state.ledger.denied = true; sfx("click"); toast("🚫 你拒絕開鏡頭。帳簿還是看不到——問題不在你。", 4600); }
			if (act === "witness") { state.ledger.witnessed = true; sfx("notify"); toast("💬 同事：「看帳要開鏡頭，看條文要等近日。很大包喔。」", 5200); }
			if (act === "save") {
				state.ledger.saved = true;
				gainEvidence("ledger"); gainMeme("camera"); gainMeme("soon");
				state.stats.unionAutonomy = clampStat(state.stats.unionAutonomy + 2);
				toast("📌 已留下紀錄：查帳不該先交出自己的臉。\n下一步：把同事一個一個找回來，1/10 一起問清楚。", 5600);
			}
			save(); renderPhone(); refreshHud();
		}));
		if (phoneApp === "messages") { gainFragment("colleague"); markAppRead("messages"); }
		if (phoneApp === "news") markAppRead("news");
		if (phoneApp !== "news") currentNewsId = null;
		if (phoneApp === "law") { gainFragment("law"); gainEvidence("ratify"); gainEvidence("secret"); }
		el.querySelector("#stats-optin")?.addEventListener("change", (e) => {
			settings.statsOptIn = e.target.checked;
			saveSettings();
			toast("已記錄在本機；統計後端未啟用前，不會傳送任何資料。");
		});
		el.querySelector("#btn-screenshot")?.addEventListener("click", () => {
			renderer.render(scene, camera);
			const a = document.createElement("a");
			a.href = renderer.domElement.toDataURL("image/png");
			a.download = "spark-photo.png";
			a.click();
			toast("照片已下載。");
		});
	}
	// Dynamic Island + notification banners, like a real phone interrupting
	let islandTimer = 0, bannerTimer = 0, gameNotifTimer = 0;
	function islandShow(text, ms = 3400) {
		const island = $("#phone-island"), label = $("#island-text");
		if (!island || !label) return;
		label.textContent = text;
		island.classList.add("expanded");
		clearTimeout(islandTimer);
		islandTimer = setTimeout(() => island.classList.remove("expanded"), ms);
	}
	function notifHtml(title, body) {
		return `<span class="notif-icon">💬</span><span class="notif-main"><b>${esc(title)}</b><span>${esc(body)}</span></span><span class="notif-time">現在</span>`;
	}
	// Notification queue: during a formal dialogue a normal notification
	// must not banner over the conversation. It only buzzes once and
	// lights the phone icon's red dot; the banner waits until the
	// dialogue ends or the player opens the phone. Urgent story pushes
	// (the online-mob sequence) may interrupt, but they pause the
	// dialogue first and resume it when the banner leaves.
	const pendingNotifs = [];
	let notifFlushTimer = 0, urgentResumeTimer = 0;
	function phoneExpanded() {
		const ph = $("#phone");
		return !ph.classList.contains("hidden") && !ph.classList.contains("lowered");
	}
	let lastNotifApp = "messages";
	function displayNotif(title, body) {
		try { navigator.vibrate?.([55, 40, 55]); } catch {}
		sfx("notify");
		syncPhoneDot();
		if (!$("#phone").classList.contains("hidden")) {
			if ($("#phone").classList.contains("lowered")) syncPhoneDot();
			const banner = $("#phone-banner");
			banner.innerHTML = notifHtml(title, body);
			banner.classList.add("show");
			islandShow("💬 新訊息");
			clearTimeout(bannerTimer);
			bannerTimer = setTimeout(() => banner.classList.remove("show"), 4200);
		} else {
			syncPhoneDot();
			const gn = $("#game-notif");
			gn.innerHTML = notifHtml(title, body);
			gn.classList.add("show");
			clearTimeout(gameNotifTimer);
			gameNotifTimer = setTimeout(() => gn.classList.remove("show"), 4600);
		}
		logAudio("notif-show:" + title);
	}
	function flushPendingNotifs() {
		clearTimeout(notifFlushTimer);
		if (!pendingNotifs.length || isDialogueOpen()) return;
		const next = pendingNotifs.shift();
		displayNotif(next.title, next.body);
		if (pendingNotifs.length) notifFlushTimer = setTimeout(flushPendingNotifs, 3200);
	}
	function phoneNotify(title, body, opts) {
		const urgent = !!(opts && opts.urgent);
		// A notification is a genuinely new unread item until its app is opened.
		if (opts && opts.unreadId) {
			ensureSystems(state);
			const app = opts.app || "messages";
			lastNotifApp = app;
			if (!state.phoneUnread.some((u) => u.id === opts.unreadId) &&
				!state.phoneRead[app === "news" ? "news" : "messages"].includes(opts.unreadId)) {
				state.phoneUnread.push({ id: opts.unreadId, app });
				save();
			}
			syncPhoneDot();
		}
		if (isDialogueOpen() && !phoneExpanded()) {
			if (!urgent) {
				if (pendingNotifs.length < 8) pendingNotifs.push({ title, body });
				try { navigator.vibrate?.([30]); } catch {}
				syncPhoneDot();
				logAudio("notif-queued:" + title);
				return;
			}
			pauseDialogue("notif");
			displayNotif(title, body);
			clearTimeout(urgentResumeTimer);
			urgentResumeTimer = setTimeout(() => resumeDialogue("notif"), 3600);
			return;
		}
		displayNotif(title, body);
	}
	function dismissUrgentNotif() {
		clearTimeout(urgentResumeTimer);
		$("#game-notif")?.classList.remove("show");
		$("#phone-banner")?.classList.remove("show");
		resumeDialogue("notif");
	}
	function openPhone(app = "home") {
		// Opening the phone mid-dialogue freezes the conversation; closing
		// the phone resumes the same sentence (see closePhone).
		const wasDialogue = isDialogueOpen();
		if (wasDialogue) pauseDialogue("phone");
		sfx("phoneOpen");
		phoneApp = ({ sim: "action", camera: "photos", tasks: "quests", food: "home", social: "news", bank: "home", mail: "messages", contacts: "messages", global: "settings", about: "union" })[app] || app;
		$("#phone").classList.remove("hidden", "lowered", "sinking");
		document.body.classList.add("phone-open");
		document.body.classList.remove("phone-lowered");
		$("#phone-cc")?.classList.remove("open");
		syncPhoneDot();
		$("#game-notif")?.classList.remove("show");
		modalOpen = true;
		document.exitPointerLock?.();
		renderPhone();
		refreshHud();
		if (wasDialogue) islandShow("⏸ 對話暫停中", 3200);
		else {
			const days = Math.floor((window.__blackboxElapsed ? window.__blackboxElapsed() : 0) / 864e5);
			islandShow(`⬛ 黑箱鐘 ${days} 天`, 3000);
		}
		// Queued banners surface now that the player chose to look.
		if (pendingNotifs.length) {
			const queued = pendingNotifs.splice(0, pendingNotifs.length);
			queued.forEach((n, i) => setTimeout(() => displayNotif(n.title, n.body), 550 + i * 3200));
		}
	}
	// delegated nav as a safety net: app taps must always land
	$("#phone-content")?.addEventListener("click", (e) => {
		const b = e.target.closest?.("[data-app]");
		if (!b || b.dataset.app === phoneApp) return;
		const pcEl = $("#phone-content"), r = b.getBoundingClientRect(), c = pcEl.getBoundingClientRect();
		phoneOpenOrigin = { x: r.left + r.width / 2 - c.left, y: r.top + r.height / 2 - c.top + pcEl.scrollTop };
		phoneApp = b.dataset.app;
		sfx("click");
		try { navigator.vibrate?.(8); } catch {}
		renderPhone();
	});
	{
		// touch taps inside a scrolling phone screen can lose their click;
		// a short pointerup on an app icon counts as the tap it is
		let tapStart = null;
		const pc = $("#phone-content");
		let lastTapSig = "", lastTapAt = 0, syntheticTap = false;
		const tapSig = (b) => (b.id || "") + "|" + [...b.attributes]
			.filter((a) => a.name.startsWith("data-"))
			.map((a) => a.name + "=" + a.value).join(",") + "|" + b.textContent.trim().slice(0, 40);
		pc?.addEventListener("click", (e) => {
			if (syntheticTap) return;
			const b = e.target.closest?.("button");
			if (b && tapSig(b) === lastTapSig && Date.now() - lastTapAt < 2000) {
				e.preventDefault(); e.stopPropagation();
			}
		}, true);
		pc?.addEventListener("pointerdown", (e) => { tapStart = { x: e.clientX, y: e.clientY, t: Date.now() }; });
		pc?.addEventListener("pointerup", (e) => {
			if (!tapStart || Date.now() - tapStart.t > 600) return;
			if (Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y) > 14) return;
			tapStart = null;
			if (e.target.closest?.("#chat-voice")) { toggleChatVoice(pc); return; }
			const lb = e.target.closest?.("[data-like]");
			if (lb) { toggleLike(lb); return; }
			if (e.target.closest?.("#msg-reply-send")) { sendMsgReply(pc); return; }
			const nb = e.target.closest?.("[data-news-open]");
			if (nb) {
				openNewsArticle(Number(nb.dataset.newsOpen), pc);
				return;
			}
			const rb = e.target.closest?.("[data-report]");
			if (rb) { reportComment(rb.dataset.report, rb.dataset.reason); return; }
			const ro = e.target.closest?.("[data-report-open]");
			if (ro) { pc.querySelector("#report-reasons-" + ro.dataset.reportOpen)?.classList.toggle("hidden"); return; }
			const b = e.target.closest?.("[data-app]");
			if (b && b.dataset.app !== phoneApp) {
				phoneApp = b.dataset.app;
				sfx("click");
				renderPhone();
				return;
			}
			// every other phone button (dinner, quests, debate, stars...)
			const btn = e.target.closest?.("button");
			if (!btn || btn.disabled) return;
			lastTapSig = tapSig(btn); lastTapAt = Date.now();
			syntheticTap = true;
			try { btn.click(); } finally { syntheticTap = false; }
		});
	}
	$("#phone-banner")?.addEventListener("click", () => {
		$("#phone-banner").classList.remove("show");
		phoneApp = lastNotifApp || "messages";
		renderPhone();
	});
	$("#game-notif")?.addEventListener("click", () => openPhone(lastNotifApp || "messages"));
	// swipe up from the home bar / bottom edge: back home, again to close
	{
		let swipeY = null;
		const frame = $("#phone-frame");
		frame?.addEventListener("touchstart", (e) => {
			const r = frame.getBoundingClientRect();
			swipeY = e.touches[0].clientY > r.bottom - 64 ? e.touches[0].clientY : null;
		}, { passive: true });
		frame?.addEventListener("touchend", (e) => {
			if (swipeY === null) return;
			const dy = swipeY - e.changedTouches[0].clientY;
			swipeY = null;
			if (dy > 46) document.getElementById("phone-home-bar")?.click();
		}, { passive: true });
	}
	let phoneLoweredAt = 0;
	function closePhone() {
		// three states: expanded -> lowered lock screen in hand -> gone
		const phone = $("#phone");
		if (phone.classList.contains("hidden")) return;
		if (!phone.classList.contains("lowered")) {
			sfx("phoneClose");
			document.body.classList.remove("phone-open");
			document.body.classList.add("phone-lowered");
			phone.classList.add("lowered");
			phoneLoweredAt = Date.now();
			refreshLockScreen();
			if ($("#dialogue").classList.contains("hidden") && $("#panel").classList.contains("hidden")) modalOpen = false;
			// Phone goes back to the lowered hand: the dialogue (card above
			// the sunk phone) resumes from the exact sentence it paused on.
			resumeDialogue("phone");
			if (onPhoneClose) { const cb = onPhoneClose; onPhoneClose = null; cb(); }
			setTimeout(() => flushPendingNotifs(), 700);
			return;
		}
		document.body.classList.remove("phone-open", "phone-lowered");
		phone.classList.add("hidden");
		phone.classList.remove("lowered", "sinking");
		resumeDialogue("phone");
		if (onPhoneClose) { const cb = onPhoneClose; onPhoneClose = null; cb(); }
		setTimeout(() => flushPendingNotifs(), 700);
	}
	function togglePhone() {
		const phone = $("#phone");
		if (phone.classList.contains("hidden") || phone.classList.contains("lowered")) openPhone(phoneApp || "home");
		else closePhone();
	}
	function refreshLockScreen() {
		const lt = $("#lock-time"), ld = $("#lock-date");
		if (lt) lt.textContent = fmtClock(state.clockMin);
		if (ld) {
			const n = new Date();
			ld.textContent = `${n.getMonth() + 1}月${n.getDate()}日 ${["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"][n.getDay()]}`;
		}
	}
	$("#phone-frame")?.addEventListener("click", (e) => {
		if ($("#phone").classList.contains("lowered") && !e.target.closest("#lock-torch,#lock-camera,#phone-home-bar,#btn-phone-close")) openPhone(phoneApp || "home");
	});
	$("#lock-torch")?.addEventListener("click", (e) => {
		e.stopPropagation();
		$("#phone").classList.toggle("torch-on");
		sfx("click");
	});
	$("#lock-camera")?.addEventListener("click", (e) => {
		e.stopPropagation();
		openPhone("photos");
	});
	// control center: tap status bar to open, tap again / swipe to close
	$("#phone-status")?.addEventListener("click", () => {
		if (!$("#phone").classList.contains("lowered")) $("#phone-cc")?.classList.toggle("open");
	});
	document.querySelectorAll("[data-cc]").forEach((b) => b.addEventListener("click", () => {
		b.classList.toggle("on");
		sfx("click");
	}));
	$("#cc-bright")?.addEventListener("input", (e) => {
		$("#phone-frame").style.filter = `brightness(${e.target.value}%)`;
	});
	$("#cc-vol")?.addEventListener("input", (e) => {
		settings.volume = Number(e.target.value) / 100;
		saveSettings();
		applyHtmlVolumes();
	});
	$("#cc-music-btn")?.addEventListener("click", (e) => {
		if (musicActive.paused) { unlockAudio(); e.currentTarget.textContent = "❚❚"; }
		else { musicActive.pause(); musicIdle.pause(); e.currentTarget.textContent = "▶"; }
	});
	function openPanel(html) {
		pauseDialogue("panel");
		$("#toast-stack").innerHTML = ""; toastQueue.length = 0; toastShowing = 0;
		$("#panel-card").innerHTML = html;
		$("#panel").classList.remove("hidden");
		modalOpen = true;
		document.exitPointerLock?.();
		bindSettings($("#panel-card"));
		$("#panel-card").querySelectorAll("[data-chapter]").forEach((b) => b.addEventListener("click", () => jumpToChapter(Number(b.dataset.chapter))));
		$("#panel-card").querySelectorAll("[data-close-panel]").forEach((b) => b.addEventListener("click", closePanel));
	}
	function closePanel() {
		$("#panel").classList.add("hidden");
		resumeDialogue("panel");
		const ph = $("#phone");
		if ($("#dialogue").classList.contains("hidden") && (ph.classList.contains("hidden") || ph.classList.contains("lowered"))) modalOpen = false;
		setTimeout(() => flushPendingNotifs(), 700);
	}
	function openStats() { openPhone("quests");} // status lives in the quest menu now
	function openPause() {
		openPanel(`<h2>暫停</h2>
<p>路線 ${state.route} · ${state.completed ? "序章＋第一章完成" : `${currentQuest().id} ${currentQuest().title}`} · ${fmtClock(state.clockMin)}</p>
${mobilizeHtml()}
${chapterSelectHtml()}
${settingsHtml()}
<div class="panel-actions">
<button data-close-panel>繼續遊戲</button>
<button id="btn-save-now">立即存檔</button>
<button id="btn-to-title">回標題畫面</button>
</div>`);
		$("#btn-save-now")?.addEventListener("click", () => {
			save();
			toast("已存檔到本機瀏覽器。");
		});
		$("#btn-to-title")?.addEventListener("click", () => {
			save();
			closePanel();
			showTitle();
		});
	}
	function openSummary() {
		closeDebate();
		const other = state.route === "A" ? "C" : "A";
		const ending = computeEnding();
		state.ending = ending.id;
		save();
		const seen = recordEnding(ending.id);
		const encore = state.fragments.length >= 8 || funState().memes.length >= 6;
		const lights = Array.from({ length: 26 }, (_, i) =>
			`<i style="left:${4 + (i * 37) % 92}%;top:${18 + (i * 23) % 62}%;animation-delay:${(i % 7) * .35}s"></i>`).join("");
		openPanel(`<p style="text-align:center;letter-spacing:.3em;opacity:.85;margin:0">結尾・1/10 前夕</p>
<p class="ending-sub">夜晚，后里廣場。摩天輪亮著，遠景裡洲際棒球場的燈在天邊——只是遠景。<br/>委託書一疊，手機燈一支一支亮起。地點以正式公告為準（可能棒球場或后里馬場，不寫死）。<br/>故事停在出發前——明天，大家一起去。</p>
<div class="emotion-line">這一路的情緒線：被自己人先簽掉的背叛感 → 神隱與已讀不回 → 自己動手連署、繳費、投票、查核 → 低谷裡互相喊「勇敢一點」。加油、團結、辛苦了，是群組的背景音。</div>
<div class="ending-name">${ending.name}</div>
<div class="ritual-card"><div class="ritual-flame" id="ritual-flame">🕯️</div><button id="btn-ritual">✨ 舉起我的光</button><p id="ritual-note">現實裡，1/10 還有 ${daysUntilReal("2027-01-10")} 天。能出席請出席，不能請書面委託。</p></div>
<p class="ending-sub">${ending.desc}</p>
<div class="card" style="text-align:center"><b>🎖️ 你的稱號：${computeTitle()[0]}</b><br/>${computeTitle()[1]}${funStatsHtml()}
<small>最佳連擊 ${funState().bestCombo} · 檢舉成功 ${successfulReports()}／3 · 接龍 ${funState().relay.rating || "未完成"} · 彩蛋 ${funState().eggs.length}／3 · 梗圖 ${funState().memes.length}／${MEMES.length} · 成就 ${Object.keys(funState().ach).length}／${ACHIEVEMENTS.length}</small></div>
${mobilizeHtml()}
<p><b>說服紀錄：</b>${Object.keys(state.mobilize.persuaded).map((id) => {
			const npc = NPCS.find((x) => x.id === id);
			return `${npc ? npc.name : id}（${state.mobilize.persuaded[id] === "attend" ? "出席" : "委託"}）`;
		}).join("、") || "還沒有同事被說服——重玩時，先去聽聽他們的心聲。"}<br/>
<b>辯論：</b>${state.debate.done ? `回擊成功（嘗試 ${state.debate.tries} 次）` : "還沒回應洗版留言（手機新聞裡可以挑戰）"}<br/>
<b>微光碎片：</b>${state.fragments.length}／${FRAGMENTS.length} · <b>梗圖：</b>${funState().memes.length}／${MEMES.length}${encore ? " · 加演解鎖" : "（碎片 8 片或梗圖 6 張解鎖加演）"}<br/>
<b>結局收集：</b>${endingsHtml()}</p>
${encore ? `<div class="encore-lights" aria-hidden="true">${lights}</div>
<p class="ending-sub">加演：廣場上，一支一支手機燈舉了起來。<br/>微光不是一個人的光，是大家把光舉起來的樣子。📣「條文呢？」</p>` : ""}
<h3>你的選擇回顧</h3>
<p>${state.log.map(esc).join("<br/>") || "—"}</p>
${statsHtml()}
<h3>我的答案清單</h3>
${ANSWER_LIST.map((a) => `<div class="card">${esc(a)}</div>`).join("")}
<p><small>未定事項（時間、地點、議程）以正式公告為準；法規細節可在手機勞權手冊慢慢看。已解鎖法規卡：${state.unlockedLaw.join("、") || "（見手機勞權手冊）"}</small></p>
<hr style="border-color:rgba(232,182,76,.4)"/>
<h2 style="text-align:center">讓我們拿回工會主控權</h2>
<p style="text-align:center"><b>1/10 台中工會臨時會員大會｜拚成會、改選理監事</b></p>
<div class="blackbox-clock ending-clock"><div class="bb-label">⬛ 現實世界的黑箱協議鐘</div>
<div class="bb-time" data-blackbox-time>— 天 --:--:--</div>
<div class="bb-note">這是現實世界的時間，不是遊戲時間 · 自 2026/10/21 中午起計，往 2027/1/10 走 · 協議簽了，完整條文呢？</div></div>
<p>遊戲停在 1/10 前夕，現實裡的鐘還在走。他們可以刪掉一則貼文，但刪不掉會員的決定。<br/>
能出席請出席，不能出席請書面委託。場地到底棒球場還是馬場，等正式公告；委託書先寫好，不要等最後一刻。讓我們拿回工會主控權——明天，準備出發。</p>
<p><a class="cta-link" href="https://tc-standup.pages.dev" target="_blank" rel="noopener">出席意向調查・持續統計中 ›</a></p>
<p><small>意向調查持續統計中；能出席請出席，不能出席請書面委託。會議時間、地點與議程以正式公告為準。休息與觀望不等同失敗；把疑問弄清楚，就是往前一步。</small></p>
${chapterSelectHtml()}
<div class="panel-actions">
<button data-close-panel>自由探索（繼續說服同事）</button>
<button id="btn-replay-route">重玩本路線，換選擇</button>
<button id="btn-other-route">玩另一條路線（${other}）</button>
<button id="btn-summary-title">回標題畫面</button>
</div>`);
		$("#btn-ritual")?.addEventListener("click", (e) => { const f = $("#ritual-flame"); if (f) { f.textContent = "🔥"; f.classList.add("lit"); } e.currentTarget.textContent = "🔥 光舉起來了"; const n = $("#ritual-note"); if (n) n.textContent = "遊戲停在前夕，現實的鐘還在走。1/10，見。"; sfx("quest"); });
		$("#btn-replay-route")?.addEventListener("click", () => {
			closePanel();
			startRoute(state.route, true);
		});
		$("#btn-other-route")?.addEventListener("click", () => {
			closePanel();
			startRoute(other);
		});
		$("#btn-summary-title")?.addEventListener("click", () => {
			closePanel();
			showTitle();
		});
		sfx("quest");
	}
	let openingTimer = 0;
	function showTitle() {
		playing = false;
		stopVoice();
		lineSpeakingId = null;
		dialogueCam.active = false;
		state.clockMin = 730;
		heroFigure.group.position.set(0, 0, 5.9);
		heroFigure.heading = .35;
		heroFigure.targetHeading = .35;
		modalOpen = false;
		$("#hud").classList.add("hidden");
		$("#crosshair").classList.add("hidden");
		$("#touch-ui").classList.add("hidden");
		$("#prompt").classList.add("hidden");
		$("#nav-hint").classList.add("hidden");
		$("#objective-banner")?.classList.add("hidden");
		$("#title-screen").classList.remove("hidden");
		$("#how-panel").classList.add("hidden");
		const a = loadSave("A");
		const c = loadSave("C");
		$("#continue-a").textContent = a ? a.completed ? "✓ 已走完 · 自由探索" : `▶ 繼續 ${QUESTS.A[a.questIdx].title}` : "▶ 開始";
		$("#continue-c").textContent = c ? c.completed ? "✓ 已走完 · 自由探索" : `▶ 繼續 ${QUESTS.C[c.questIdx].title}` : "▶ 開始";
		syncSoundButtons();
		const te = $("#title-endings");
		if (te) te.textContent = endingsHtml(); const ra=$("#route-a-img"),rc=$("#route-c-img"); if(ra&&!ra.src)ra.src=sceneArt("routeA"); if(rc&&!rc.src)rc.src=sceneArt("routeC");
	}
	function playOpening(done) {
		const finish = () => {
			clearTimeout(openingTimer);
			window.__openingSkipped = true;
			$("#opening").classList.add("hidden");
			$("#title-main").classList.remove("hidden");
			done();
		};
		if (window.__openingSkipped) {
			finish();
			return;
		}
		$("#title-main").classList.add("hidden");
		$("#opening").classList.remove("hidden");
		const line = $("#opening-line");
		let i = 1;
		line.textContent = OPENING_LINES[0];
		line.style.opacity = "1";
		const next = () => {
			if (i >= OPENING_LINES.length) {
				finish();
				return;
			}
			line.style.opacity = "0.35";
			setTimeout(() => {
				line.textContent = OPENING_LINES[i];
				line.style.opacity = "1";
				i++;
				openingTimer = window.setTimeout(next, settings.reduceMotion ? 700 : 1500);
			}, 250);
		};
		$("#btn-skip-opening").onclick = finish;
		openingTimer = window.setTimeout(next, settings.reduceMotion ? 700 : 1500);
	}
	function startRoute(route, forceFresh = false) {
		ensureEnhanced();
		state = !forceFresh && loadSave(route) || freshState(route);
		playing = true;
		modalOpen = false;
		player.pos.set(state.pos.x, 0, state.pos.z);
		collide(player.pos); // never resume inside furniture
		player.heading = typeof state.pos.heading === "number" ? state.pos.heading : Math.PI;
		player.moving = false;
		player.speedNow = 0;
		tapTarget = null;
		tapRing.visible = false;
		dialogueCam.active = false;
		camYaw = player.heading;
		camPosSmooth.set(player.pos.x - Math.sin(camYaw) * 5.3, 3.85, Math.min(player.pos.z - Math.cos(camYaw) * 5.3, 17.6));
		camLookSmooth.set(player.pos.x, 1.4, player.pos.z);
		$("#title-screen").classList.add("hidden");
		const fade = document.getElementById("fade");
		if (fade && !settings.reduceMotion) {
			fade.style.opacity = "1";
			requestAnimationFrame(() => {
				fade.style.opacity = "0";
			});
		}
		$("#hud").classList.remove("hidden");
		if (isTouch) $("#touch-ui").classList.remove("hidden");
		closePhone();
		closePanel();
		closeDialogue();
		unlockAudio();
		sfx("tick");
		ensureSystems(state);
		if (typeof resumePendingReports === "function") resumePendingReports();
		syncPersuadedGlow();
		refreshHud();
		save();
		const step = currentStep();
		toast(state.completed
			? `故事停在 1/10 前夕，自由探索中。\n🎯 通關目標：說服 6 位同事出席或委託（${persuadeGoalText()}），迎接 1/10。迷路按 🎯 自動任務，自動前往主線目標。`
			: `🎯 通關目標：說服 6 位同事出席或委託（${persuadeGoalText()}），動員達標，迎接 1/10。\n` +
				(state.questIdx === 0 ? "序章・共體時艱：2023 年，我們忍了。先想起忍過什麼。" : currentQuest().id.startsWith("B") ? "黑箱、集結與打壓——條文呢？為什麼不能說？" : state.route === "A" ? "你是沒光科技的一名員工。風向亂了，同事還在等你把話說清楚。" : "你是匿名自救會成員。今晚，你要把話說清楚。") +
				`\n➡️ 下一步：${step.objective}（跟著金色路徑，迷路按 🎯 自動任務）`, 7200);
	}
	function syncSoundButtons() {
		const sb = $("#btn-sound"); if (sb) { sb.classList.toggle("muted", !settings.sound); const u = sb.querySelector("use"); if (u) u.setAttribute("href", settings.sound ? "#ico-sound" : "#ico-mute"); const l = sb.querySelector(".ui-lbl"); if (l) l.textContent = settings.sound ? "聲音" : "靜音"; }
		$("#btn-title-sound").textContent = "🔊 聲音";
	}
	function toggleSound() {
		settings.sound = !settings.sound;
		saveSettings();
		if (settings.sound) {
			if (!(settings.volume >= .5)) settings.volume = .9;
			saveSettings();
			unlockAudio();
			sfx("notify");
		} else stopAudio();
		syncSoundButtons();
	}
	$("#route-a").addEventListener("click", () => startRoute("A"));
	$("#route-c").addEventListener("click", () => startRoute("C"));
	$("#btn-how").addEventListener("click", () => {
		$("#title-main").classList.add("hidden");
		$("#how-panel").classList.remove("hidden");
	});
	$("#btn-how-close").addEventListener("click", () => {
		$("#how-panel").classList.add("hidden");
		$("#title-main").classList.remove("hidden");
	});
	$("#btn-title-sound").addEventListener("click", testSound);
	$("#btn-sound")?.addEventListener("click", toggleSound);
	$("#btn-reset-all").addEventListener("click", (ev) => {
		const btn = ev.currentTarget;
		if (btn.dataset.armed !== "1") {
			btn.dataset.armed = "1";
			btn.textContent = "再按一次確定清除存檔";
			setTimeout(() => {
				btn.dataset.armed = "";
				btn.textContent = "清除存檔";
			}, 4e3);
			return;
		}
		btn.dataset.armed = "";
		btn.textContent = "清除存檔";
		safeStore.removeItem(saveKey("A"));
		safeStore.removeItem(saveKey("C"));
		showTitle();
		toast("存檔已清除。");
	});
	$("#btn-phone").addEventListener("click", () => togglePhone());
	$("#btn-hint")?.addEventListener("click", () => hintToObjective());
	$("#btn-phone-close").addEventListener("click", closePhone);
	$("#btn-quests")?.addEventListener("click", () => openPhone("quests"));
	$("#btn-pause").addEventListener("click", openPause);
	$("#btn-tts").addEventListener("click", (e) => {
		e.stopPropagation();
		if (document.body.classList.contains("dialogue-paused")) return;
		if (currentLine && currentLine[0] && currentLine[2] && settings.sound) {
			playVoiceFile(currentLine[2], currentLine[0], null);
		}
	});
	$("#dialogue-card").addEventListener("click", () => {
		if (document.body.classList.contains("dialogue-paused") && !phoneExpanded()) {
			dismissUrgentNotif();
			return;
		}
		if (lineAdvance) lineAdvance();
	});
	function resize() {
		const w = innerWidth;
		const h = innerHeight;
		renderer.setSize(w, h);
		camera.aspect = w / h;
		camera.updateProjectionMatrix();
	}
	addEventListener("resize", resize);
	resize();
	applyQuality();
	applyFontScale();
	const clock = new three.Clock();
	let frameCount = 0;
	let hudTick = 0;
	function animate() {
		requestAnimationFrame(animate);
		const rawDt = clock.getDelta();
		adaptiveQuality(rawDt * 1e3);
		const dt = Math.min(rawDt, .05);
		const t = clock.elapsedTime;
		lifeDt = dt;
		if (!playing) {
			// title is the cafeteria scene itself: slow drift, hero in frame
			const a = settings.reduceMotion ? .3 : Math.sin(t * .07) * .55;
			camera.position.set(1.6 + a * 2.0, 2.5 + Math.sin(t * .13) * .08, 11.6);
			camera.lookAt(-.6, 1.25, .2);
			camPosSmooth.copy(camera.position);
			camLookSmooth.set(-.2, 1.3, .6);
		} else {
			if (!modalOpen) {
				let fwd = 0;
				let strafe = 0;
				if (keys.has("w") || keys.has("arrowup")) fwd += 1;
				if (keys.has("s") || keys.has("arrowdown")) fwd -= 1;
				if (keys.has("a") || keys.has("arrowleft")) strafe -= 1;
				if (keys.has("d") || keys.has("arrowright")) strafe += 1;
				fwd += -joyVec.y;
				strafe += joyVec.x;
				let moveX = 0;
				let moveZ = 0;
				let mag = 0;
				const inputLen = Math.hypot(fwd, strafe);
				if (inputLen > .08) {
					tapTarget = null;
					tapPath = [];
					pendingInteract = null;
					tapRing.visible = false;
					const nf = fwd / Math.max(1, inputLen);
					const ns = strafe / Math.max(1, inputLen);
					const fx = Math.sin(camYaw);
					const fz = Math.cos(camYaw);
					moveX = fx * nf - fz * ns;
					moveZ = fz * nf + fx * ns;
					mag = Math.min(1, inputLen);
				} else if (tapTarget) {
					while (tapPath.length) {
						const wp = tapPath[0];
						if (Math.hypot(wp.x - player.pos.x, wp.z - player.pos.z) < .34) tapPath.shift();
						else break;
					}
					const goal = tapPath.length ? tapPath[0] : tapTarget;
					const dx = goal.x - player.pos.x;
					const dz = goal.z - player.pos.z;
					const dist = Math.hypot(dx, dz);
					const finalDist = Math.hypot(tapTarget.x - player.pos.x, tapTarget.z - player.pos.z);
					if (!tapPath.length && finalDist < .34) {
						tapTarget = null;
						tapRing.visible = false;
						if (pendingInteract) {
							const pid = pendingInteract;
							pendingInteract = null;
							player.moving = false;
							const step = currentStep();
							if (pid.startsWith("spot:")) shopInteract(pid.slice(5));
							else if (pid === "step" && step) runStep(step);
							else if (step && step.target === `npc-${pid}`) runStep(step);
							else if (NPCS.some((n) => n.id === pid)) ambientTalk(pid);
						}
					} else if (dist > .01) {
						moveX = dx / dist;
						moveZ = dz / dist;
						mag = Math.min(1, .45 + finalDist / 1.6);
					}
					// anti-stuck: no progress for a while -> skip waypoint or give up cleanly
					stuckTimer += dt;
					if (stuckTimer > 1.1) {
						const moved = Math.hypot(player.pos.x - lastProgressPos.x, player.pos.z - lastProgressPos.z);
						if (moved < .12) {
							if (tapPath.length > 1) tapPath.shift();
							else {
								// stuck near the goal: close enough to talk -> open the chat
								const pid = pendingInteract;
								const nearGoal = tapTarget && Math.hypot(tapTarget.x - player.pos.x, tapTarget.z - player.pos.z) < 4;
								tapTarget = null;
								tapPath = [];
								pendingInteract = null;
								tapRing.visible = false;
								if (pid && nearGoal) {
									const step2 = currentStep();
									if (pid.startsWith("spot:")) shopInteract(pid.slice(5));
									else if (pid === "step" && step2) runStep(step2);
									else if (step2 && step2.target === "npc-" + pid) runStep(step2);
									else if (NPCS.some((n) => n.id === pid)) ambientTalk(pid);
								}
							}
						}
						stuckTimer = 0;
						lastProgressPos = { x: player.pos.x, z: player.pos.z };
					}
				}
				const topSpeed = keys.has("shift") ? 5.4 : 3.5;
				if (mag > 0) {
					const wantHeading = Math.atan2(moveX, moveZ);
					// gentle turn, never a snap
					player.heading = lerpAngle(player.heading, wantHeading, Math.min(1, dt * 4.2));
					player.speedNow += (topSpeed * mag - player.speedNow) * Math.min(1, dt * 6);
					player.pos.x += moveX * player.speedNow * dt;
					collide(player.pos);
					player.pos.z += moveZ * player.speedNow * dt;
					collide(player.pos);
					player.bob += dt * (4.2 + player.speedNow * 1.35);
					player.moving = true;
					wasMoving = true;
					maybeFootstep();
					// camera recenters behind the hero, slowly
					camYaw = lerpAngle(camYaw, player.heading, Math.min(1, dt * .85 * settings.sensitivity));
				} else {
					player.speedNow *= Math.max(0, 1 - dt * 8);
					player.moving = player.speedNow > .25;
					if (!player.moving) footstepStop();
					if (player.moving) {
						player.pos.x += Math.sin(player.heading) * player.speedNow * dt;
						collide(player.pos);
						player.pos.z += Math.cos(player.heading) * player.speedNow * dt;
						collide(player.pos);
					}
				}
				if (!$("#phone").classList.contains("hidden") && $("#phone").classList.contains("lowered")
					&& player.moving && Date.now() - phoneLoweredAt > 1400) {
					$("#phone").classList.add("sinking");
					setTimeout(() => { if ($("#phone").classList.contains("sinking")) closePhone(); }, 560);
				}
				state.clockMin += dt * 1.2;
				state.pos = { x: player.pos.x, z: player.pos.z, yaw: player.heading, heading: player.heading };
			} else {
				player.moving = false;
				player.speedNow = 0;
			}
			// camera: dialogue two-shot, or slow follow behind/above
			let wantPos;
			let wantLook;
			if (dialogueCam.active) {
				const push = settings.reduceMotion ? 0 : Math.min(.09, (performance.now() - (dialogueCam.t0 || performance.now())) / 70000);
				wantPos = dialogueCam.pos.clone().lerp(dialogueCam.look, push);
				wantLook = dialogueCam.look;
			} else {
				const inShop = player.pos.z > 13.4 && player.pos.x < -24;
				const back = inShop ? 4.1 : 5.3;
				wantPos = new three.Vector3(
					player.pos.x - Math.sin(camYaw) * back,
					inShop ? Math.min(camHeight, 3.05) : camHeight,
					Math.min(player.pos.z - Math.cos(camYaw) * back, 17.6)
				);
				wantLook = new three.Vector3(
					player.pos.x + Math.sin(camYaw) * 1.1,
					1.4,
					player.pos.z + Math.cos(camYaw) * 1.1
				);
			}
			// anti-occlusion: pull the camera in front of walls/furniture
			{
				const from = new three.Vector3(wantLook.x, 1.55, wantLook.z);
				const toCam = wantPos.clone().sub(from);
				const dist = toCam.length();
				raycaster.set(from, toCam.clone().normalize());
				raycaster.far = dist;
				const solid = occluders.filter((m) => m.visible && (m.material.opacity === undefined || m.material.opacity > .5));
				const hits = raycaster.intersectObjects(solid, false);
				if (hits.length && hits[0].distance < dist - .25) {
					const pull = Math.max(1.7, hits[0].distance - .35);
					wantPos.copy(from).add(toCam.normalize().multiplyScalar(pull));
					wantPos.y = Math.max(wantPos.y, 2.6 + (dist - pull) * .35);
				}
			}
			// cutaway fade: walls between camera and hero go translucent
			for (const w of cutawayWalls) {
				let fade = false;
				if (Math.abs(player.pos.x - w.cx) < 8.6) {
					if (w.side === "front") fade = camPosSmooth.z > 7.4 && player.pos.z < 8;
					else if (w.side === "left") fade = camPosSmooth.x < w.cx - 7.4 && player.pos.x > w.cx - 7.7;
					else if (w.side === "right") fade = camPosSmooth.x > w.cx + 7.4 && player.pos.x < w.cx + 7.7;
				}
				const target = fade ? .08 : (w.base ?? 1);
				const m = w.mesh.material;
				m.opacity += (target - m.opacity) * Math.min(1, dt * 7);
				w.mesh.castShadow = m.opacity > .5;
			}
			const kPos = 1 - Math.exp(-dt * (dialogueCam.active ? 2.4 : 3.2));
			const kLook = 1 - Math.exp(-dt * 3.6);
			camPosSmooth.lerp(wantPos, kPos);
			camLookSmooth.lerp(wantLook, kLook);
			camera.position.copy(camPosSmooth);
			if (!settings.reduceMotion && !settings.stableCam && !dialogueCam.active) {
				camera.position.y += Math.sin(t * .9) * .018
					+ (player.moving ? Math.abs(Math.cos(player.bob)) * .022 : 0);
				camera.position.x += Math.sin(t * .53) * .012;
			}
			camera.lookAt(camLookSmooth);
			if (tapRing.visible) {
				const pulse = 1 + Math.sin(t * 5) * .15;
				tapRing.scale.setScalar(pulse);
			}
			const near = modalOpen ? null : nearestInteractable();
			const prompt = $("#prompt");
			$("#btn-interact-touch")?.classList.toggle("near", !!near);
			$("#nav-hint")?.classList.add("hidden");
			// v18: ONE bottom capsule — interact prompt when close,
			// otherwise main-objective direction + distance.
			if (near) {
				const tagText = near.tag === "main" ? "主線" : "支線";
				prompt.textContent = `${tagText}｜${isTouch ? "點「互動」" : "按 E"}：${near.label}`;
				prompt.className = near.tag === "main" ? "main" : "side";
			} else {
				const stepNow = modalOpen ? null : currentStep();
				if (stepNow) {
					const t = TARGETS[stepNow.target];
					const dx = t.pos.x - player.pos.x;
					const dz = t.pos.z - player.pos.z;
					const dist = Math.hypot(dx, dz);
					let rel = Math.atan2(dx, dz) - camYaw;
					rel = Math.atan2(Math.sin(rel), Math.cos(rel));
					const arrows = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"];
					const arrow = arrows[Math.round(((rel * 180 / Math.PI) + 360) % 360 / 45) % 8];
					prompt.textContent = `${arrow} 主線｜${t.label} · ${dist.toFixed(0)}m`;
					prompt.className = "main";
				} else prompt.classList.add("hidden");
			}
			hudTick += dt;
			if (hudTick > .5) {
				hudTick = 0;
				refreshHud();
				checkStuckGuide(performance.now());
			}
		}
		const hour = (state.clockMin / 60 % 24 + 24) % 24;
		const dayF = three.MathUtils.clamp(Math.sin((hour - 6) / 12 * Math.PI), 0, 1);
		const sky = new three.Color(1317676).lerp(new three.Color(0x9fc7e8), dayF * .85);
		scene.background = sky;
		scene.fog.color.copy(sky);
		hemi.intensity = .68 + dayF * .7;
		sun.intensity = .25 + dayF * 1.7;
		const sunA = (hour - 6) / 12 * Math.PI;
		sun.position.set(Math.cos(sunA) * 45, 12 + Math.sin(sunA) * 34, 26);
		animateLife(t);
		updateInnerVoices(dt, t);
		updateGuide(dt, t);
		markerGem.rotation.y = t * 2.2;
		markerGem.position.y = 2.35 + (settings.reduceMotion ? 0 : Math.sin(t * 2.4) * .14);
		markerRing.scale.setScalar(1 + (settings.reduceMotion ? 0 : Math.sin(t * 3) * .08));
		motes.rotation.y = settings.reduceMotion ? 0 : t * .006;
		if (frameCount++ % 90 === 0) renderer.shadowMap.needsUpdate = true;
		// phone expanded over a blurred backdrop: render the world at a
		// third of the rate so taps stay responsive and the battery lasts
		const phoneExpanded = modalOpen && !$("#phone").classList.contains("hidden")
			&& !$("#phone").classList.contains("lowered");
		// title screen: backdrop scene renders at quarter rate (battery +
		// low-end GPUs); gameplay always full rate
		const titleOpen = !$("#title-screen").classList.contains("hidden");
		const struggling = frameEma > 50 && frameCount % 2 === 1;
		if (((!phoneExpanded && !titleOpen) || frameCount % 4 === 0) && !struggling) renderer.render(scene, camera);
	}
	animate();
	window.__sparkBooted = true;
	window.__bootMs = Math.round(performance.now());
	document.getElementById("fallback-note")?.remove();
	showTitle();
	playOpening(() => {});
	window.__game = {
		startRoute,
		state: () => JSON.parse(JSON.stringify(state)),
		teleportToObjective: () => {
			const s = currentStep();
			if (!s) return false;
			const t = TARGETS[s.target];
			player.pos.set(t.pos.x, 0, Math.min(t.pos.z + 1.6, 13)); player.heading = Math.PI; camYaw = Math.PI;
			return true;
		},
		interact: () => tryInteract(),
		clickChoice: (i = 0) => {
			const btns = [...document.querySelectorAll("#dialogue-choices button:not(:disabled)")];
			btns[i]?.click();
			return btns.length;
		},
		choiceTexts: () => [...document.querySelectorAll("#dialogue-choices button")].map((b) => b.textContent),
		dialogueVisible: () => !$("#dialogue").classList.contains("hidden"),
		panelVisible: () => !$("#panel").classList.contains("hidden"),
		openPhone,
		actionSteps,
		phoneBadges,
		newsItems: () => newsItems().map((n) => ({ id: n.id, src: n.src, title: n.title, comments: n.thread.length })),
		reportComment,
		hintToObjective,
		markAppRead,
		qaChecks,
		ledger: () => ({ ...state.ledger }),
		successfulReports,
		phoneNotify,
		pendingNotifs: () => pendingNotifs.map((n) => n.title),
		systems: () => ({ persuaded: { ...state.mobilize.persuaded }, heard: { ...state.mobilize.heard },
			mobilize: mobilizeCount(), goal: MOBILIZE_GOAL, fragments: [...state.fragments],
			evidence: [...state.evidence], debate: { ...state.debate }, items: { ...state.items },
			ending: computeEnding().id, endingsSeen: endingsSeen(), deadline: deadlineInfo() }),
		startDebate,
		startRelayPlanning, relayNext, relayPlanDist, relayOptimal,
		beats: () => BEATS.map((b, i) => ({ i, id: b.id, date: b.date, title: b.title })),
		currentBeat: () => ({ idx: currentBeatIdx(), ...currentBeat() }),
		beatUnlocked,
		fun: () => JSON.parse(JSON.stringify(funState())),
		findPath: (x, z, gx, gz) => findPath(x, z, gx, gz),
		playerPos: () => ({ x: player.pos.x, z: player.pos.z }),
		walkTo,
		busPos: () => envBus ? { x: envBus.position.x, z: envBus.position.z } : null,
		spotsDetailed: () => SHOP_SPOTS.map((x) => ({ ...x })),
		persuadeTalk,
		computeEnding: () => computeEnding(),
		openSummary,
		dialoguePaused: () => document.body.classList.contains("dialogue-paused"),
		currentLineText: () => currentLine ? currentLine[1] : null,
		closePhone,
		phoneText: () => $("#phone-content").textContent,
		innerLog: () => innerLog.slice(),
		innerBubbles: () => innerState.bubbles.map((b) => b.el.textContent),
		colliders: () => colliders.length,
		colliderList: () => colliders.map((c) => ({ ...c })),
		figurePos: () => Object.fromEntries([...allFigures.values()].map((f) => [f.id, { x: f.group.position.x, y: f.group.position.y, z: f.group.position.z }])),
		renderInfo: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, pixelRatio: renderer.getPixelRatio() }),
		spots: () => SHOP_SPOTS.map((x) => x.id),
		shopInteract,
		goto: (x, z, heading = Math.PI) => {
			player.pos.set(x, 0, z); player.heading = heading; camYaw = heading;
			camPosSmooth.set(x - Math.sin(heading) * 5.3, 3.85, Math.min(z - Math.cos(heading) * 5.3, 20.5));
			camLookSmooth.set(x, 1.4, z);
			return true;
		}
	};
})(THREE);
    window.__gameBooted = true;
    };
    if (document.readyState === 'complete') setTimeout(window.__bootGame, 30);
    else window.addEventListener('load', function () { if (window.__bootGame) setTimeout(window.__bootGame, 30); });
    setTimeout(function () { if (!window.__gameBooted && window.__bootGame) { var b = window.__bootGame; window.__bootGame = null; b(); } }, 4000);
  