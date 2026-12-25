"""招牌圖：python signs.py <中文字型> <輸出資料夾>"""
import sys
from PIL import Image, ImageDraw, ImageFont
F, O = sys.argv[1], sys.argv[2]
f = lambda s: ImageFont.truetype(F, s)
def t(d, xy, s, size, c, a='mm', w=0): d.text(xy, s, font=f(size), fill=c, anchor=a, stroke_width=w, stroke_fill=c)
im = Image.new('RGB', (1600, 200), '#3f2a22'); d = ImageDraw.Draw(im)
for i, (n, p, c) in enumerate((('滷雞腿飯', '85', '#ffd45c'), ('番茄牛肉麵', '95', '#ff9a70'), ('今日例湯', '免費', '#9fe0f0'), ('珍珠奶茶', '45', '#ffb9c6'))):
    x = 200 + i * 400
    t(d, (x, 72), n, 62, '#fff6e6', w=2); t(d, (x, 150), p if p == '免費' else 'NT$ ' + p, 52, c, w=2)
    if i: d.line((x - 200, 34, x - 200, 166), fill='#7a5a4a', width=4)
im.save(O + '/menu.png')
im = Image.new('RGB', (860, 585), '#ff8a70'); d = ImageDraw.Draw(im); d.ellipse((520, 250, 960, 690), fill='#ffc93c')
t(d, (60, 170), '先吃飽', 130, '#ffffff', 'lm', 4); t(d, (60, 330), '再想辦法', 100, '#fff3dc', 'lm', 3); t(d, (60, 500), '湯免費續，坐下來慢慢講', 40, '#7a2f22', 'lm', 1); im.save(O + '/poster1.png')
im = Image.new('RGB', (860, 585), '#57b6c9'); d = ImageDraw.Draw(im); d.rectangle((0, 420, 860, 585), fill='#fff6e6')
t(d, (430, 130), '1／10', 150, '#ffffff', w=5); t(d, (430, 300), '臨時會員大會', 92, '#fff3a8', w=3); t(d, (430, 500), '能出席請出席，不行就寫委託書', 46, '#2f6b7a', w=1); im.save(O + '/poster2.png')
im = Image.new('RGB', (690, 104), '#ffffff'); d = ImageDraw.Draw(im); t(d, (345, 52), '冰涼一下 NT$25', 66, '#ef5a4c', w=2); im.save(O + '/vend.png')

im = Image.new('RGB', (1470, 600), '#ffffff'); d = ImageDraw.Draw(im)
t(d, (60, 90), '本週專案節點', 84, '#2f6b7a', 'lm', 3)
for i, (a, b) in enumerate((('週一', '良率報告'), ('週三', '主管巡線'), ('週五', '交報表'))):
    y = 230 + i * 120; d.rounded_rectangle((60, y - 42, 230, y + 42), 20, fill=['#ffc93c', '#ff9d86', '#9fe0f0'][i]); t(d, (145, y), a, 52, '#43283a', w=1); t(d, (270, y), b, 64, '#43283a', 'lm', 1)
d.line((820, 520, 960, 400, 1100, 440, 1240, 270, 1400, 180), fill='#ff5d4d', width=16, joint='curve'); im.save(O + '/board.png')
im = Image.new('RGB', (1500, 180), '#2f6bb0'); d = ImageDraw.Draw(im); t(d, (750, 90), '沒光科技  Monkey Tech', 104, '#ffffff', w=3); im.save(O + '/fab.png')
im = Image.new('RGB', (480, 120), '#43283a'); d = ImageDraw.Draw(im); t(d, (240, 60), '警衛亭', 84, '#ffe07a', w=2); im.save(O + '/guard.png')
def bar(n, txt, bg, fg, w=1200, h=120, s=88):
    im = Image.new('RGB', (w, h), bg); t(ImageDraw.Draw(im), (w / 2, h / 2), txt, s, fg, w=3); im.save(f'{O}/{n}.png')
for a in (('s_home', '員工宿舍', '#ffe2b0', '#8a3b28', 760, 120, 92), ('s_studio', '行動工作室', '#f2a27c', '#5a2418', 830, 120, 92), ('s_store', '微光便利商店', '#ffffff', '#2f8f63', 1296, 120, 96), ('s_breakfast', '早安早餐店', '#ff7a59', '#ffffff', 1240, 120, 98), ('s_tea', '后里手搖', '#ffd3dc', '#b0436a', 740, 120, 96), ('s_book', '山城書局', '#ffffff', '#3f7f73', 950, 120, 88), ('s_bread', '麥香麵包', '#ffffff', '#c2552f', 950, 120, 88), ('s_wash', '自助洗衣', '#ffffff', '#3f6694', 950, 120, 88), ('s_hair', '阿月理髮', '#ffffff', '#9c4a78', 1000, 120, 88), ('s_noodle', '老街麵店', '#ffffff', '#b87a1f', 950, 120, 88), ('s_toy', '玩具柑仔店', '#ffffff', '#6a5a98', 950, 120, 84), ('s_clinic', '安心診所', '#ffffff', '#2f8f82', 1000, 120, 88), ('s_bento', '池邊便當', '#ffffff', '#b5503a', 950, 120, 88), ('s_bike', '鐵馬驛站', '#ffffff', '#3f6694', 950, 120, 88), ('s_station', '后 里 車 站', '#2f6bb0', '#ffffff', 1300, 120, 96), ('s_market', '夜市小吃', '#c23a2e', '#ffe9a8', 720, 120, 92), ('s_bus', '沒光科技站　交通車', '#cdeaf4', '#2f5f78', 960, 120, 84), ('s_chimney', '糖廠煙囪 觀景點', '#8a5a3c', '#ffe9c8', 720, 240, 84), ('s_proxy', '委託書在這裡填', '#ff7a59', '#ffffff', 710, 120, 88), ('p1', '公開協議', '#ffffff', '#c23a2e', 520, 250, 118), ('p2', '還沒追認', '#ffffff', '#2f5f78', 520, 250, 118), ('p3', '把話說清楚', '#ffffff', '#43283a', 520, 250, 98)): bar(*a)
im = Image.new('RGB', (580, 350), '#fff6e6'); d = ImageDraw.Draw(im); d.rectangle((0, 0, 580, 84), fill='#ff7a59'); t(d, (290, 42), '1／10 臨時會員大會', 50, '#ffffff', w=1); t(d, (290, 150), '協議公開了嗎？', 58, '#43283a', w=2); t(d, (290, 232), '能出席就出席', 44, '#2f6b7a', w=1); t(d, (290, 296), '不行就寫委託書', 44, '#2f6b7a', w=1); im = im.resize((1160, 700)); im.save(O + '/plaza.png')
im = Image.new('RGB', (1590, 495), '#ffffff'); d = ImageDraw.Draw(im); t(d, (60, 80), '先聽完，再回應', 96, '#c23a2e', 'lm', 4)
for i, (a, c) in enumerate((('事實', '#8fd7a4'), ('主張', '#ffe07a'), ('待查證', '#9fe0f0'))): x = 60 + i * 510; d.rounded_rectangle((x, 160, x + 460, 460), 26, outline=c, width=12); t(d, (x + 230, 215), a, 62, '#43283a', w=2); [d.line((x + 50, 290 + k * 52, x + 410 - k * 60, 290 + k * 52), fill='#9aa3b5', width=10) for k in range(3)]
im.save(O + '/whiteboard.png')
im = Image.new('RGB', (860, 560), '#24366b'); d = ImageDraw.Draw(im); d.ellipse((360, 90, 500, 230), fill='#ffe07a'); [d.line((430, 160, 430 + int(300 * __import__('math').cos(q)), 160 + int(300 * __import__('math').sin(q))), fill='#ffb23c', width=6) for q in [i * .52 for i in range(12)]]; d.ellipse((370, 100, 490, 220), fill='#fff3c4'); t(d, (430, 400), '微光', 150, '#ffffff', w=5); im.save(O + '/poster_home.png')
im = Image.new('RGB', (520, 660), '#4a3a34'); d = ImageDraw.Draw(im); t(d, (260, 90), '今日', 100, '#ffe07a', w=3); [t(d, (260, 220 + i * 110), q, 72, '#ffffff', w=1) for i, q in enumerate(('牛肉麵', '陽春麵', '滷味', '燙青菜'))]; im.save(O + '/s_menu.png')
