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
