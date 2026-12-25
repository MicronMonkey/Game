"""探索用的世界：宿舍、辦公室、工作室、廣場、商店街四段、遠景。座標與遊戲完全相同（three.js x,z）。
用法：python world.py <輸出資料夾> <招牌圖資料夾> <區塊> <mesh|near> [取樣]；區塊 = all 時只輸出碰撞表 colliders.json"""
import sys, os, math, random, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cafeteria as C
import sets as S
from sets import *

COL = []
S.N = N = 'near'
def hit(x, z, w, d): COL.append([round(q, 2) for q in (x, z, w, d)])
def bxc(x, y, z, w, h, d, c, r=.04, ry=0, **k): hit(x, z, w, d); return bx(N, x, y, z, w, h, d, c, r, ry, **k)
def tiles(x0, x1, z0, z1, s, cols, y=.0, gap=.03, r=.012, seed=1):
    rn = random.Random(seed); nx, nz = max(1, round((x1 - x0) / s)), max(1, round((z1 - z0) / s)); sx, sz = (x1 - x0) / nx, (z1 - z0) / nz
    for i in range(nx):
        for j in range(nz): bx(N, x0 + sx * (i + .5), y + .025, z0 + sz * (j + .5), sx - gap, .05, sz - gap, cols[(i + j) % 2 if rn.random() < .85 else rn.randrange(len(cols))], r)
def base(x0, x1, z0, z1, c, y=-.02): bx(N, (x0 + x1) / 2, y, (z0 + z1) / 2, x1 - x0, .05, z1 - z0, c, 0)
def bush(x, z, w, c=('#6dab58', '#83c26b'), fl=None, h=.34, n=None):
    n = n or max(2, int(w / .42))
    for i in range(n): u = x - w / 2 + (i + .5) * w / n; ball(N, u, h * .72, z, (w / n * .72, h, .30), c[i % 2]); fl and ball(N, u + .05, h * 1.62, z + .1, .06, fl[i % len(fl)])
def planter(x, z, w, d=.6, fl=('#ff8fa3', '#ffffff', '#ffc93c')): bxc(x, .2, z, w, .4, d, '#d98a5c', .06); bx(N, x, .39, z, w - .14, .05, d - .14, '#7a5038', .01); n = max(2, int(w / .4)); [ball(N, x - w / 2 + (i + .5) * w / n, .56, z, (.22, .20, .2), ['#6dab58', '#83c26b'][i % 2]) for i in range(n)]; [ball(N, x - w / 2 + (i + .5) * w / n, .76, z + .06, .065, fl[i % len(fl)]) for i in range(n)]
def post(x, z, h=2.9): hit(x, z, .3, .3); cy(N, x, 0, z, .15, .12, '#3f5a58'); put(N, cap(P(x, .1, z), P(x, h, z), .05, .038, 8), '#3f5a58'); ball(N, x, h + .17, z, .2, '#fff3c0', emit=1.6); cy(N, x, h + .33, z, .16, .07, '#3f5a58', .05)
def treec(x, z, k, cols): hit(x, z, .55, .55); tree(x, z, k, cols)
def bench(x, z, w=2.0, ry=0, c='#d99a5c'):
    a = abs(math.sin(ry)) > .5; hit(x, z, .7 if a else w, w if a else .7); n = len(C.G.get(N, []))
    for k in range(3): bx(N, 0, .45, -.16 + k * .17, w, .055, .14, c, .018)
    for k in range(2): bx(N, 0, .66 + k * .18, -.30, w, .14, .05, c, .018)
    for q in (-1, 1): bx(N, q * (w / 2 - .2), .22, 0, .08, .44, .44, '#5a5466', .02); bx(N, q * (w / 2 - .2), .62, -.30, .08, .5, .05, '#5a5466', .015)
    for o in C.G[N][n:]: o.data.transform(Matrix.Translation(P(x, 0, z)) @ Matrix.Rotation(ry, 4, 'Z'))
def scooter(x, z, c, ry=0):
    hit(x, z, .6, 1.4); n = len(C.G.get(N, []))
    for q in (-.5, .5): put(N, tor(P(0, .24, q), .17, .075, (0, math.pi / 2, 0), seg=16, rs=8), '#3b3345'); ball(N, 0, .24, q, (.06, .1, .1), '#dfe5ea')
    put(N, blob([rbox(P(0, .42, .22), (.34, .72, .26), .1), rbox(P(0, .28, -.12), (.32, .55, .10), .04), rbox(P(0, .62, -.42), (.36, .14, .66), .06, (-.18, 0, 0))], .02, 3, 500), c, .35)
    bx(N, 0, .63, .24, .28, .10, .62, '#4a3a34', .045); put(N, cap(P(-.27, .98, -.42), P(.27, .98, -.42), .025, seg=8), '#3b3345'); ball(N, 0, .80, -.53, (.09, .08, .05), '#fff3c0'); [ball(N, q * .25, 1.10, -.42, (.055, .045, .02), '#cfeef7') for q in (-1, 1)]
    for o in C.G[N][n:]: o.data.transform(Matrix.Translation(P(x, 0, z)) @ Matrix.Rotation(ry, 4, 'Z'))
def awning(x, z, y, w, d, a, b, n=None):
    n = n or max(3, round(w / .45))
    for i in range(n): put(N, rbox(P(x - w / 2 + (i + .5) * w / n, y, z), (w / n - .005, d, .05), .02, (.30, 0, 0)), a if i % 2 else b); ball(N, x - w / 2 + (i + .5) * w / n, y - d * .16 - .02, z - d * .47 if d > 0 else z, (w / n * .48, .10, .035), a if i % 2 else b)
def frame(x, y, z, w, h, c='#c98a52', inner='#e8bd85'): bx(N, x, y, z, w, h, .08, c, .03); bx(N, x, y, z + .03, w - .16, h - .16, .05, inner, .01)
def notes(x, y, z, w, h, n, seed=1):
    r = random.Random(seed)
    for i in range(n): u, v = x + r.uniform(-w / 2, w / 2), y + r.uniform(-h / 2, h / 2); bx(N, u, v, z, .34, .28, .012, ['#ffffff', '#fff2a8', '#ffd9df', '#cfeef7', '#d8f0c8'][i % 5], .004); ball(N, u, v + .1, z + .015, .022, '#ff5d4d')


def room(cx, wall, low, trim, wins, out, roof, door=5.4):
    """四面牆的房間：後牆留窗洞，前面中間敞開"""
    W2, H = 7.7, 3.4
    def seg(x, w, y, h, z, c=wall, d=.2): bx(N, cx + x, y, z, w, h, d, c, .02)
    edges = [-W2] + [e for c, w in wins for e in (c - w / 2, c + w / 2)] + [W2]
    seg(0, 2 * W2, .5, 1.0, -7.95); seg(0, 2 * W2, 3.05, .7, -7.95)
    for a, b in zip(edges[::2], edges[1::2]):
        if b - a > .05: seg((a + b) / 2, b - a, 1.85, 1.75, -7.95)
    for c, w in wins:
        for y in (1.03, 2.70): bx(N, cx + c, y, -7.87, w + .14, .11, .26, '#ffffff', .03)
        for q in ([-w / 2, 0, w / 2] if w > 1.8 else [-w / 2, w / 2]): bx(N, cx + c + q, 1.86, -7.87, .09, 1.7, .2, '#ffffff', .03)
    bx(N, cx, .5, -7.82, 2 * W2, 1.0, .06, low, .01); bx(N, cx, 1.0, -7.80, 2 * W2, .07, .12, '#ffffff', .02)
    for q in (-1, 1):
        bx(N, cx + q * W2, H / 2, 0, .2, H, 16.0, wall, .03); bx(N, cx + q * (W2 - .11), .5, 0, .06, 1.0, 15.8, low, .01); bx(N, cx + q * (W2 - .12), 1.0, 0, .1, .07, 15.8, '#ffffff', .02); bx(N, cx + q * (W2 + .11), H / 2, 0, .06, H - .06, 16.0, out, .01)
        w = W2 - door / 2; x = cx + q * (door / 2 + w / 2); bx(N, x, H / 2, 7.98, w, H, .2, out, .03); bx(N, x, .5, 7.86, w, 1.0, .06, low, .01); bx(N, x, .32, 8.10, w, .64, .08, trim, .02); hit(x, 8, w, .4); hit(cx + q * W2, 0, .4, 16.2)
        bx(N, cx + q * (door / 2 + .02), 1.3, 7.98, .16, 2.6, .34, '#ffffff', .03)
    bx(N, cx, 3.05, 7.98, door + .1, .7, .2, out, .02); bx(N, cx, 2.68, 7.98, door + .3, .12, .36, '#ffffff', .03); bx(N, cx, H + .03, 7.98, 2 * W2 + .2, .14, .42, roof, .04); bx(N, cx, H + .03, -7.95, 2 * W2 + .2, .14, .36, roof, .04); [bx(N, cx + q * W2, H + .03, 0, .36, .14, 16.2, roof, .04) for q in (-1, 1)]
    hit(cx, -8, 15.6, .5)
def outwin(x, z=8.10, w=1.5, c='#a5dcec'): bx(N, x, 1.95, z, w + .16, 1.36, .07, '#ffffff', .03); bx(N, x, 1.95, z + .03, w, 1.2, .05, c, .02, emit=.12); bx(N, x, 1.95, z + .05, .05, 1.2, .04, '#ffffff', .01); bx(N, x, 1.24, z + .08, w + .3, .07, .2, '#ffffff', .02)


def home():
    x = -34; base(-42, -26, -8, 8.3, '#a8683f'); 
    for i in range(24): bx(N, -41.7 + i * .665 + .33, .02, 0, .63, .05, 16, ['#dda06a', '#d3935c', '#e6ae78'][i * 7 % 3], .008)
    room(x, '#fff0d8', '#9fc5e0', '#e79a5e', [(-4.4, 3.2), (4.4, 2.6)], '#ffe2b0', '#e8735c')
    put(N, lathe([(0, .055), (2.5, .055), (2.55, .07), (2.5, .09), (0, .09)], Matrix.Translation(P(-34, 0, .2)), 48), '#ff9d86'); put(N, lathe([(0, .09), (1.9, .09), (1.92, .1), (0, .1)], Matrix.Translation(P(-34, 0, .2)), 48), '#ffe2a8')
    # 床
    hit(-38.5, -5.5, 3.4, 4.8); bx(N, -38.5, .28, -5.4, 3.3, .42, 4.6, '#c98a52', .06); bx(N, -38.5, .95, -7.62, 3.4, 1.5, .18, '#c98a52', .08); bx(N, -38.5, .60, -5.3, 3.1, .34, 4.3, '#ffffff', .13)
    put(N, blob([rbox(P(-38.5, .74, -4.4), (3.24, 2.7, .24), .11), rbox(P(-38.5, .84, -5.7), (3.24, .5, .22), .1)], .035, 5, 900), '#7fb8e0'); [put(N, blob([rbox(P(-38.5 + q * .75, .90, -6.75), (1.2, .7, .3), .13)], .03, 5, 400), '#fff6e6') for q in (-1, 1)]
    for i in range(5): ball(N, -39.5 + i * .5, .88, -4.2 + (i % 2) * .7, (.13, .02, .13), '#ffe07a')
    bxc(-35.6, .42, -7.2, 1, .84, .9, '#d99a5c', .05); bx(N, -35.6, .5, -6.74, .8, .3, .04, '#e8b27a', .02); ball(N, -35.6, .5, -6.70, .04, '#ffffff')
    put(N, ell(P(-35.6, 1.04, -7.15), (.20, .11, .20), seg=18), '#ff5d4d', .3); put(N, ell(P(-35.6, 1.04, -7.05), (.16, .06, .16), seg=18), '#fffdf4'); [ball(N, -35.6 + q * .13, 1.24, -7.15, (.075, .06, .06), '#ffc93c') for q in (-1, 1)]; put(N, cap(P(-35.6, 1.04, -6.98), P(-35.6, 1.14, -6.98), .012, seg=6), '#3b3345'); put(N, cap(P(-35.6, 1.04, -6.98), P(-35.53, 1.02, -6.98), .012, seg=6), '#3b3345')
    # 書桌
    hit(-29.4, -6.4, 3.4, 1.4); desk(-29.4, -6.5, 3.2, 1.3, '#e8b27a', '#c98a52'); screen(-29.4, .785, -6.75, 1.1, .66, '#9be0f2', .6); bx(N, -29.4, .80, -6.15, .8, .03, .26, '#ffffff', .01); mug(-28.3, .785, -6.2, '#ff7a59'); pile(-30.5, .785, -6.4, 6, 2); hit(-29.4, -4.95, .6, .6); chairN(-29.4, -4.95, 0, '#57b6c9')
    frame(-34, 2.35, -7.80, 1.9, 1.3); sign(N, 'poster_home.png', -34, 2.35, -7.735, 1.72, 1.12)
    # 衣櫃、洗手台、玄關
    bxc(-27.05, 1.15, -3.4, .8, 2.3, 3.2, '#e8b27a', .06); [bx(N, -27.47, 1.15, -3.4 + q * .78, .04, 2.0, 1.46, '#f2c792', .03) or ball(N, -27.52, 1.15, -3.4 + q * .14, .045, '#8a5a3c') for q in (-1, 1)]
    bxc(-27.2, .45, 2.6, .9, .9, 1.4, '#ffffff', .07); bx(N, -27.2, .92, 2.6, 1.0, .08, 1.5, '#8fcbea', .03); put(N, lathe([(0, .02), (.24, .04), (.32, .12), (.34, .12), (.30, 0)], Matrix.Translation(P(-27.3, .90, 2.6)), 24), '#ffffff', .25); put(N, cap(P(-26.95, .95, 2.6), P(-26.95, 1.25, 2.6), .03, seg=8), '#c3ccd4'); put(N, cap(P(-26.95, 1.25, 2.6), P(-27.2, 1.22, 2.6), .03, seg=8), '#c3ccd4'); put(N, tor(P(-26.5, 2.0, 2.6), .45, .05, (0, math.pi / 2, 0), seg=28), '#ffc93c'); put(N, ell(P(-26.50, 2.0, 2.6), (.03, .44, .44), seg=24), '#d8f2fa', .15)
    bx(N, -28.2, 1.15, 7.84, 1.5, 2.3, .1, '#5fa99d', .04); bx(N, -28.2, 1.15, 7.77, 1.2, 1.95, .05, '#7cc4b8', .04); ball(N, -28.72, 1.1, 7.72, .06, '#ffc93c'); bx(N, -28.2, .07, 7.0, 1.6, .03, .9, '#ff9d86', .01); bxc(-26.95, .35, 6.0, .6, .7, 1.5, '#d99a5c', .04); [bx(N, -27.0 + (i % 2) * .16, .76, 5.55 + i * .28, .26, .12, .12, ['#ff7a59', '#ffffff', '#57b6c9', '#ffc93c'][i], .05) for i in range(4)]
    # 沙發、茶几、電視
    bxc(-40.75, .30, 3.0, 1.2, .46, 2.9, '#8fcf7a', .13); bx(N, -41.25, .72, 3.0, .34, .8, 2.9, '#a5dd90', .14); [bx(N, -40.75, .5, 3.0 + q * 1.4, 1.2, .62, .3, '#a5dd90', .12) for q in (-1, 1)]; bx(N, -40.75, .62, 2.2, .24, .44, .5, '#ffc93c', .09, .3); bx(N, -40.8, .62, 3.9, .24, .44, .5, '#ff8fa3', .09, -.2)
    hit(-38.3, 3.0, 1.2, 1.2); cy(N, -38.3, .36, 3.0, .62, .07, '#e8b27a', b=.025, seg=32); cy(N, -38.3, .05, 3.0, .1, .32, '#c98a52'); mug(-38.1, .43, 3.2, '#57b6c9'); [bx(N, -38.5, .45 + i * .045, 2.85, .34, .04, .26, ['#ff7a59', '#57b6c9', '#ffc93c'][i], .008, i * .2) for i in range(3)]
    hit(-40.4, 6.6, .7, .7); plant(-40.4, 6.6, 1.15, '#ffffff'); hit(-40.9, -1.4, .5, .5); cy(N, -40.9, .05, -1.4, .24, .05, '#8a5a3c'); put(N, cap(P(-40.9, .1, -1.4), P(-40.9, 1.6, -1.4), .025, seg=8), '#8a5a3c'); put(N, lathe([(.30, 0), (.18, .36), (.17, .36), (.28, 0)], Matrix.Translation(P(-40.9, 1.5, -1.4)), 24), '#ffe2a0', emit=.5)
    bx(N, -41.52, 2.2, 3.0, .06, 1.0, 1.7, '#c98a52', .02); sign(N, 'poster1.png', -41.47, 2.2, 3.0, 1.55, .88, ry=math.pi / 2)
    [outwin(q) for q in (-40.6, -38.2)]; outwin(-30.2); sign(N, 's_home.png', -34, 3.06, 8.1, 3.2, .5)


def office():
    x = -17; base(-25, -9, -8, 8.3, '#5f8ea3'); tiles(-24.7, -9.3, -8, 8, 1.54, ['#a9cbd8', '#9bc0cf', '#b7d6e0'], seed=3)
    room(x, '#f7fbfd', '#9ec8d8', '#4f9fc0', [(-5, 3.6), (0, 3.6), (5, 3.6)], '#dff0f6', '#3f8fb5')
    for k, (dx, c) in enumerate(((-21.6, '#ffc93c'), (-17, '#ff8a70'), (-12.4, '#57b6c9'))):
        for z in (-4.6, .8):
            hit(dx, z, 3.3, 1.5); desk(dx, z, 3.2, 1.4, '#fffaf0', '#c9a27a'); bx(N, dx, 1.05, z - .66, 3.2, .62, .06, c, .03); screen(dx - .55, .785, z - .3, .95, .58, '#9be0f2', .5); screen(dx + .6, .785, z - .3, .95, .58, '#ffe9b0', .45, 0, '#ff8a70')
            bx(N, dx, .80, z + .28, .7, .03, .24, '#e4ecf0', .01); mug(dx + 1.3, .785, z + .1, ['#ff7a59', '#ffffff', '#8fcf7a'][k]); pile(dx - 1.25, .785, z + .1, 3 + k * 2, k + int(z)); hit(dx, z + 1.38, .55, .55); chairN(dx, z + 1.38, 0, c)
            for q in range(3): bx(N, dx - .9 + q * .36, 1.17, z - .62, .24, .22, .012, ['#fff2a8', '#ffd9df', '#d8f0c8'][q], .004)
    ball(N, -16.1, .86, -4.3, (.09, .11, .09), '#ffc93c'); ball(N, -16.1, 1.0, -4.3, .06, '#ffc93c')            # 你的座位：小鴨
    # 打卡機
    bxc(-23.2, .75, 6.6, .7, 1.5, .5, '#57b6c9', .06); bx(N, -23.2, 1.62, 6.58, .84, .5, .34, '#3f7f9c', .06); bx(N, -23.2, 1.64, 6.39, .6, .3, .03, '#bfffd8', .01, emit=1.0); bx(N, -23.2, 1.2, 6.33, .5, .1, .05, '#3b3345', .01); bx(N, -22.35, 1.75, 7.80, .7, 1.0, .06, '#e8bd85', .02); [bx(N, -22.52 + i % 2 * .33, 2.05 - i // 2 * .3, 7.75, .24, .2, .02, '#ffffff', .004) for i in range(6)]
    # 飲水機、影印機、檔案櫃、電梯
    bxc(-23.9, .6, -7.0, .8, 1.2, .8, '#ffffff', .06); cy(N, -23.9, 1.2, -7.0, .28, .62, '#a5e2f2', .24, rough=.15); bx(N, -23.9, .85, -6.57, .5, .3, .05, '#cfe3ea', .02); [ball(N, -23.9 + q * .1, .92, -6.54, .035, c) for q, c in ((-1, '#ff5d4d'), (1, '#57b6c9'))]
    bxc(-10.05, .9, 1.6, .7, 1.8, 2.8, '#e4ecf0', .04)
    for r in range(3):
        for k in range(20): folder(-10.38, .16 + r * .57, .42 + k * .125, ['#ff7a59', '#ffc93c', '#57b6c9', '#8fcf7a', '#a98be0'][(k * 3 + r) % 5], .38) if False else bx(N, -10.36, .36 + r * .57, .42 + k * .125, .12, .40, .1, ['#ff7a59', '#ffc93c', '#57b6c9', '#8fcf7a', '#a98be0'][(k * 3 + r) % 5], .01)
    bxc(-9.95, .5, -3.0, .9, 1.0, 1.3, '#ffffff', .07); bx(N, -9.95, 1.05, -3.0, .96, .14, 1.34, '#8c9bb5', .04); bx(N, -10.3, 1.2, -3.35, .3, .05, .4, '#57b6c9', .015, emit=.3); pile(-9.95, 1.12, -2.8, 4, 8)
    bx(N, -10.7, 1.3, 7.82, 1.8, 2.6, .08, '#8c9bb5', .04); [bx(N, -10.7 + q * .41, 1.22, 7.76, .8, 2.3, .05, '#c3ccd4', .02, rough=.3) for q in (-1, 1)]; bx(N, -10.7, 2.75, 7.76, .5, .2, .04, '#3b3345', .01); bx(N, -9.62, 1.25, 7.78, .2, .36, .05, '#ffffff', .02); [ball(N, -9.62, 1.17 + i * .15, 7.74, .045, '#ffc93c') for i in range(2)]
    [(hit(a, b, .7, .7), plant(a, b, 1.05, c)) for a, b, c in ((-23.9, -.8, '#ffc93c'), (-23.8, 4.2, '#ff8fa3'), (-10.0, 4.6, '#ffffff'))]
    frame(-17, 2.2, -7.78, .01, .01) if False else None
    for q in (-2.5, 2.5): bx(N, x + q, 1.95, -7.80, 1.1, 1.5, .05, '#c98a52', .02)
    sign(N, 'board.png', -19.5, 1.95, -7.765, 1.0, 1.36); sign(N, 'poster2.png', -14.5, 1.95, -7.765, 1.0, 1.36)
    [outwin(q, w=1.7, c='#7fc9e2') for q in (-23.2, -21.0, -13.0, -10.8)]; sign(N, 'fab.png', -17, 3.06, 8.1, 4.4, .52)


def studio():
    x = 17; base(9, 25, -8, 8.3, '#7a4f38')
    for i in range(24): bx(N, 9.3 + i * .665, .02, 0, .63, .05, 16, ['#a8734f', '#9c6846', '#b37d58'][i * 5 % 3], .008)
    room(x, '#e6efe6', '#7fb39f', '#d9714f', [(-5.1, 3.0), (5.1, 3.0)], '#f2a27c', '#8a4a38')
    bx(N, 17, .065, 2.0, 7.0, .03, 4.6, '#4f8f9c', .012); bx(N, 17, .083, 2.0, 6.5, .02, 4.1, '#ffe2b0', .01); bx(N, 17, .096, 2.0, 5.8, .02, 3.4, '#ff9d86', .01)
    for cx, w, k in ((13.6, 5.0, 0), (20.8, 3.4, 1)):
        hit(cx, -5.75, w, 1.5); desk(cx, -5.75, w, 1.5, '#d99a5c', '#8a5a3c'); hit(cx, -3.95, .5, .5) if False else None; chairN(cx, -3.95, 0, ['#57b6c9', '#ff8fa3'][k])
        screen(cx - .6, .785, -6.1, 1.0, .62, '#7fd8f0', .9); screen(cx + .6, .785, -6.1, 1.0, .62, '#ffd98a', .8, 0, '#ff8a70'); bx(N, cx, .80, -5.4, .8, .03, .26, '#fff8ea', .01); mug(cx + w * .36, .785, -5.5, '#ff7a59'); mug(cx + w * .30, .785, -5.3, '#ffffff'); pile(cx - w * .38, .785, -5.7, 12 - k * 5, k + 4); k == 0 and pile(cx + w * .43, .785, -6.0, 8, 9)
    frame(17, 2.0, -7.78, 5.6, 1.9, '#c98a52', '#ffffff'); sign(N, 'whiteboard.png', 17, 2.0, -7.70, 5.3, 1.65)
    hit(12.2, 3.7, 3.4, 1.4); bx(N, 12.2, .30, 3.6, 3.3, .46, 1.2, '#ff8a70', .13); bx(N, 12.2, .74, 4.12, 3.3, .82, .34, '#ff9d86', .14); [bx(N, 12.2 + q * 1.6, .5, 3.6, .3, .62, 1.2, '#ff9d86', .12) for q in (-1, 1)]; bx(N, 11.3, .66, 3.75, .5, .42, .22, '#ffe07a', .08, .25); bx(N, 12.9, .57, 3.4, 1.2, .1, .9, '#8fd7c4', .045, .1)
    hit(12.2, 2.1, 1.1, 1.1) if False else None
    bxc(21.8, 1.0, 3.7, 2.6, 2.0, .5, '#b98256', .04)
    for r in range(3): [bx(N, 20.7 + k * .185, .36 + r * .62, 3.44, .13, .42 + (k % 3) * .04, .12, ['#ff7a59', '#ffc93c', '#57b6c9', '#8fcf7a', '#ffffff'][(k * 2 + r) % 5], .01) for k in range(13)]
    for r in range(3): [bx(N, 20.7 + k * .185, .36 + r * .62, 3.96, .13, .42 + (k % 3) * .04, .12, ['#ff7a59', '#ffc93c', '#57b6c9', '#8fcf7a', '#ffffff'][(k * 2 + r + 1) % 5], .01) for k in range(13)]
    bxc(24.0, .42, -1.4, 1.0, .84, 2.6, '#8a5a3c', .05); bx(N, 24.0, .88, -1.4, 1.1, .08, 2.7, '#ffe2b0', .03); [pile(23.95, .92, -2.2 + i * .75, 5 + i * 3, i) for i in range(3)]; notes(24.52, 2.0, -1.4, .01, 1.0, 0)
    bx(N, 9.52, 2.0, .5, .06, 1.7, 3.2, '#c98a52', .02); [bx(N, 9.56, 1.45 + (i % 3) * .48, -.75 + (i // 3) * .72, .02, .36, .46, ['#ffffff', '#fff2a8', '#ffd9df', '#cfeef7'][i % 4], .004) for i in range(12)]; [put(N, cap(P(9.60, 1.45 + a % 3 * .48, -.75 + a // 3 * .72), P(9.60, 1.45 + b % 3 * .48, -.75 + b // 3 * .72), .01, seg=6), '#e8372f') for a, b in ((0, 4), (4, 8), (8, 9), (2, 7), (7, 11))]
    [(hit(a, b, .7, .7), plant(a, b, 1.1, c)) for a, b, c in ((10.1, -2.6, '#ff9fb8'), (23.9, 6.6, '#ffc93c'), (10.1, 6.7, '#ffffff'))]
    for i in range(26): t = i / 25; ball(N, 9.8 + t * 14.4, 3.15 - .26 * abs(math.sin(t * math.pi * 4)), -7.6, .06, ['#ffe07a', '#ffb08a', '#fff3c4'][i % 3], emit=2.2)
    [outwin(q, w=1.4, c='#ffe2a0') for q in (10.7, 13.0, 21.0, 23.3)]; sign(N, 's_studio.png', 17, 3.06, 8.1, 3.6, .52)


def plaza():
    base(25.2, 43.6, -9.5, 8.3, '#b9d98a'); base(27, 41.4, -6.9, 8.3, '#c98a5c', .0); tiles(27.1, 41.3, -6.8, 8.2, 1.18, ['#f5d8ae', '#efca9a', '#f9e4c4'], y=.02, seed=5)
    put(N, tor(P(34, .055, 2.2), 2.6, .09, seg=56), '#e8735c'); put(N, lathe([(0, .075), (2.3, .075), (2.32, .085), (0, .085)], Matrix.Translation(P(34, 0, 2.2)), 48), '#ffe2a8'); put(N, lathe([(0, .085), (1.0, .085), (1.02, .095), (0, .095)], Matrix.Translation(P(34, 0, 2.2)), 40), '#ffc93c')
    # 大公告欄
    hit(34, -5.5, 5.8, .6); [bx(N, 34 + q * 2.7, 1.55, -5.5, .2, 3.1, .24, '#8a5a3c', .04) for q in (-1, 1)]; frame(34, 1.85, -5.42, 5.2, 2.2); bx(N, 34, 3.15, -5.5, 6.2, .16, .8, '#e8735c', .06); sign(N, 'plaza.png', 33.1, 1.95, -5.33, 2.9, 1.75); notes(35.8, 1.85, -5.34, 1.0, 1.3, 7, 4)
    O = [['#8fcf7a', '#6dbb5e', '#a5da83'], ['#ff9d6e', '#ffb35c', '#f27d5c'], ['#ffc93c', '#ffb35c', '#ffd98a']]
    for i, (a, b, k) in enumerate(((28.4, -7.2, 1.15), (39.9, -7.4, 1.2), (26.4, 4.6, 1.1), (42.2, 4.4, 1.15), (42.4, -2.6, 1.0), (26.1, -1.4, .95))): treec(a, b, k, O[i % 3])
    bench(31, 1.5, 2.2, 0); bench(37, 1.5, 2.2, 0); [post(a, b) for a, b in ((28.3, 6.9), (39.7, 6.9), (30.0, -5.2), (38.2, -5.2))]
    # 委託書桌＋捐款箱
    hit(31.6, -2.7, 3.2, 1.2); desk(31.6, -2.7, 3.2, 1.2, '#fff3dc', '#c98a52'); bx(N, 31.6, .45, -2.12, 3.1, .56, .04, '#ff7a59', .02); sign(N, 's_proxy.png', 31.6, .46, -2.09, 2.6, .44); pile(30.7, .785, -2.7, 7, 1); pile(31.3, .785, -2.6, 4, 3); cy(N, 32.2, .785, -2.7, .08, .14, '#57b6c9'); [put(N, cap(P(32.2 + i * .03 - .03, .85, -2.7), P(32.2 + i * .07 - .07, 1.08, -2.7), .013, seg=6), c) for i, c in enumerate(('#ff5d4d', '#ffc93c', '#8fcf7a'))]
    bxc(33.5, .35, -1.5, .6, .7, .5, '#ffc93c', .06); bx(N, 33.5, .72, -1.5, .3, .03, .06, '#43283a', .01); ball(N, 33.5, .42, -1.22, (.13, .12, .03), '#ff5d4d')
    # 摩天輪望遠鏡、紅磚牆
    hit(40.4, -5.3, .5, .5); cy(N, 40.4, .04, -5.3, .24, .08, '#3f5a58'); put(N, cap(P(40.4, .1, -5.3), P(40.4, 1.15, -5.3), .05, seg=8), '#3f5a58'); put(N, cap(P(40.4, 1.2, -5.0), P(40.4, 1.38, -5.75), .11, .15, 14), '#57b6c9', .3); put(N, tor(P(40.4, 1.385, -5.78), .14, .03, (math.pi / 2 + .23, 0, 0), seg=18), '#ffffff')
    hit(27.6, -4.6, 2.0, .5)
    for r in range(6):
        for k in range(7 if r % 2 else 6): bx(N, 26.75 + k * .30 + (0 if r % 2 else .15), .13 + r * .22, -4.6, .28, .20, .34, ['#c9604a', '#d9714f', '#b9543f'][(k * 3 + r) % 3], .02)
    put(N, blob([ell(P(27.9, 1.75, -4.6), (.30, .13, .19)), cap(P(28.15, 1.8, -4.6), P(28.35, 2.1, -4.6), .12, .09), ell(P(28.47, 2.13, -4.6), (.18, .08, .09))] + [cap(P(27.72 + i * .13, 1.65, -4.6), P(27.72 + i * .13, 1.42, -4.6), .04) for i in range(4)], .018, 4, 700), '#8a5a3c')
    [planter(a, 7.6, 3.0, .6) for a in (30.1, 37.9)]; [bush(a, b, w) for a, b, w in ((31.5, -7.8, 4.5), (36.6, -7.8, 4.5))]
    # 手舉牌
    for a, b, r, im in ((37.4, -3.4, -.15, 'p1.png'), (36.2, -3.0, .1, 'p2.png'), (29.0, -3.3, .2, 'p3.png')): hit(a, b, .3, .3); put(N, cap(P(a, 0, b), P(a, 1.3, b), .028, seg=8), '#c98a52'); bx(N, a, 1.55, b, 1.2, .62, .05, '#ffffff', .02, r); sign(N, im, a + math.sin(r) * .03, 1.55, b + .032, 1.12, .54, ry=r)
    # 氣球拱門
    for i in range(27): t = math.pi * i / 26; ball(N, 34 - math.cos(t) * 2.6, .25 + math.sin(t) * 3.1, 7.95, (.27, .29, .27), ['#ff7a59', '#ffc93c', '#fff6e6', '#57b6c9'][i % 4], rough=.3)


def road(x0, x1, cross=()):
    base(x0, x1, 8.2, 19.6, '#8f9aa8'); tiles(x0, x1, 8.2, 10.35, 1.07, ['#f0dcc0', '#e8cfae', '#f6e7d0'], y=.03, seed=int(x0) + 60); bx(N, (x0 + x1) / 2, .045, 10.42, x1 - x0, .11, .16, '#ffffff', .03)
    bx(N, (x0 + x1) / 2, .01, 11.9, x1 - x0, .04, 2.85, '#77829a', 0); tiles(x0, x1, 13.42, 15.0, .8, ['#f0dcc0', '#e8cfae', '#f6e7d0'], y=.03, seed=int(x0) + 61); bx(N, (x0 + x1) / 2, .045, 13.36, x1 - x0, .11, .16, '#ffffff', .03)
    n = int((x1 - x0) / 1.7)
    for i in range(n):
        u = x0 + (i + .5) * (x1 - x0) / n
        if all(abs(u - c) > 1.9 for c in cross): bx(N, u, .035, 11.9, .95, .02, .12, '#ffe07a', .005)
    for c in cross: [bx(N, c - 1.35 + i * .54, .036, 11.9, .34, .02, 2.6, '#ffffff', .005) for i in range(6)]
def shop(x, w, c, trim, img, aw, z=14.6, h=3.3, kind=0):
    hit(x, 17, w, 5.0); bx(N, x, h / 2, 17.1, w - .06, h, 4.9, c, .05); bx(N, x, h + .1, 17.1, w + .14, .22, 5.1, trim, .06); bx(N, x, .22, z + .02, w - .2, .44, .08, trim, .02)
    bx(N, x - w * .16, 1.45, z + .02, w * .52, 1.6, .1, '#ffffff', .04, 0) ; bx(N, x - w * .16, 1.45, z - .03, w * .47, 1.42, .06, '#ffe9b8', .02, emit=.3); bx(N, x - w * .16, 1.45, z - .06, .06, 1.42, .05, '#ffffff', .01)
    bx(N, x + w * .28, 1.12, z, w * .24, 2.1, .1, trim, .04); bx(N, x + w * .28, 1.4, z - .05, w * .17, 1.1, .05, '#a5dcec', .03); ball(N, x + w * .19, 1.05, z - .08, .05, '#ffc93c')
    bx(N, x, 2.88, z - .06, w - .5, .62, .12, '#ffffff', .05); sign(N, img, x, 2.88, z - .13, w - .66, .5, ry=math.pi); awning(x, z - .42, 2.36, w - .3, .9, aw, '#fff6e6')
    r = random.Random(int(x * 10))
    if kind == 0: [(ball(N, x - w * .36 + i * .3, 1.0, z - .02, (.1, .13, .05), r.choice(['#ff7a59', '#57b6c9', '#ffc93c', '#8fcf7a']))) for i in range(int(w * .42 / .3))]


def st_a():   # 早餐店、小公園、手搖店
    road(-43.6, -24, (-34,)); hit(-43.4, 13.5, .4, 11)
    x = -38.2; bx(N, x, 1.7, 17.65, 6.6, 3.4, .2, '#ffe2b0', .03); [bx(N, x + q * 3.25, 1.7, 15.7, .2, 3.4, 4.1, '#ffe2b0', .03) or hit(x + q * 3.25, 15.8, .4, 4) for q in (-1, 1)]; hit(x, 17.7, 6.8, .5); tiles(-41.4, -35, 13.7, 17.6, .8, ['#fff3dc', '#ffd9a0'], y=.035); bx(N, x, 3.45, 15.7, 6.9, .16, 4.3, '#e8735c', .05) if False else None
    bx(N, x, 3.05, 13.72, 6.7, .7, .14, '#ff7a59', .05); sign(N, 's_breakfast.png', x, 3.05, 13.64, 5.6, .54, ry=math.pi); awning(x, 13.3, 2.55, 6.6, .95, '#ffc93c', '#fff6e6')
    bxc(-38.9, .5, 14.3, 4.6, 1.0, .85, '#fff3dc', .05); bx(N, -38.9, 1.02, 14.3, 4.8, .08, 1.0, '#c98a52', .03); bx(N, -40.0, 1.1, 14.35, 1.5, .08, .7, '#5a5466', .02, rough=.3); [ball(N, -40.4 + i * .4, 1.15, 14.35, (.15, .025, .13), '#ffe9b8') or ball(N, -40.4 + i * .4, 1.175, 14.35, (.06, .025, .06), '#ffb52e') for i in range(3)]; [cy(N, -38.6 + i * .32, 1.06, 14.35, .10, .26, '#fffdf4', .11) for i in range(4)]; bx(N, -37.1, 1.16, 14.3, .6, .22, .5, '#e8b27a', .05); [ball(N, -37.25 + i * .15, 1.3, 14.3, (.11, .07, .16), '#f2c06a') for i in range(3)]
    bx(N, -38.2, 1.0, 17.2, 5.6, 2.0, .6, '#c98a52', .04); [bx(N, -40.6 + i * .7, 1.55 - (i % 2) * .7, 16.88, .5, .4, .14, ['#ff7a59', '#57b6c9', '#ffffff', '#8fcf7a'][i % 4], .04) for i in range(8)]
    for a in (-40.6, -36.9): hit(a, 13.0, .95, .8); cy(N, a, .66, 13.0, .5, .06, '#ffffff', b=.02, seg=28); cy(N, a, .06, 13.0, .07, .6, '#8c9bb5'); [(cy(N, a + q * .78, .40, 13.0, .19, .08, '#ff7a59'), cy(N, a + q * .78, .06, 13.0, .05, .35, '#8c9bb5')) for q in (-1, 1)]; cy(N, a, .72, 13.0, .08, .13, '#fffdf4', .09)
    # 夜班小公園
    bx(N, -31.5, .02, 16.9, 6.6, .06, 4.6, '#a9d47e', .01); [bx(N, -31.5 + math.sin(i * 1.1) * .2, .055, 14.9 + i * .55, .9, .05, .4, '#f0dcc0', .02, i * .3) for i in range(4)]; bench(-33.2, 16.7, 1.8, math.pi); bench(-29.8, 16.7, 1.8, math.pi); [treec(a, b, k, c) for a, b, k, c in ((-34.0, 18.3, .9, ['#8fcf7a', '#6dbb5e', '#a5da83']), (-31.5, 18.5, 1.0, ['#ffb35c', '#ff9d6e', '#ffd98a']), (-28.9, 18.3, .9, ['#8fcf7a', '#6dbb5e', '#a5da83']))]; post(-31.5, 15.2); hit(-31.5, 19.1, 7, .4); bush(-31.5, 19.2, 7)
    # 小貓
    put(N, blob([ell(P(-30.4, .72, 16.7), (.2, .13, .13)), ell(P(-30.18, .86, 16.62), .115), cap(P(-30.6, .72, 16.7), P(-30.75, .95, 16.72), .04, .025), cap(P(-30.24, .94, 16.62), P(-30.26, 1.03, 16.62), .035, .008), cap(P(-30.12, .94, 16.62), P(-30.10, 1.03, 16.62), .035, .008)], .013, 3, 600), '#ffa94d')
    # 手搖店
    bxc(-26.6, 1.5, 16.2, 4.0, 3.0, 3.4, '#ffd3dc', .06); bx(N, -26.6, 3.08, 16.2, 4.2, .2, 3.6, '#ff8fa3', .06); bx(N, -27.1, 1.65, 14.48, 2.3, 1.1, .1, '#ffffff', .03); bx(N, -27.1, 1.65, 14.43, 2.1, .95, .06, '#fff0c8', .02, emit=.35); bxc(-27.1, .5, 14.0, 2.5, 1.0, .6, '#ffffff', .05); bx(N, -27.1, 1.03, 13.98, 2.7, .08, .75, '#ff8fa3', .03); sign(N, 's_tea.png', -26.6, 2.65, 14.46, 3.4, .55, ry=math.pi); awning(-26.6, 14.1, 2.25, 3.8, .8, '#ff8fa3', '#fff6e6')
    [(cy(N, -28.0 + i * .34, 1.07, 13.95, .07, .2, ['#d9a066', '#a5dd90', '#ffb9c6', '#e0b07c'][i % 4], .09), put(N, cap(P(-28.0 + i * .34, 1.25, 13.95), P(-27.96 + i * .34, 1.42, 13.95), .012, seg=6), '#ff5d4d')) for i in range(6)]
    cy(N, -25.2, 3.18, 15.2, .34, .8, '#d9a066', .44); cy(N, -25.2, 3.98, 15.2, .47, .08, '#ffffff'); put(N, cap(P(-25.2, 4.0, 15.2), P(-25.05, 4.7, 15.2), .05, seg=8), '#ff5d4d'); [ball(N, -25.2 + math.cos(i) * .3, 3.32 + (i % 3) * .1, 15.2 + math.sin(i) * .3, .07, '#43283a') for i in range(9)]
    # 糖廠煙囪觀景牌
    hit(-41.6, 11.2, .5, .5) if False else None; put(N, cap(P(-40.1, 0, 9.6), P(-40.1, 1.2, 9.6), .04, seg=8), '#8a5a3c'); bx(N, -40.1, 1.35, 9.6, 1.3, .5, .06, '#8a5a3c', .03); sign(N, 's_chimney.png', -40.1, 1.35, 9.64, 1.2, .4); hit(-40.1, 9.6, .3, .3)
    [planter(a, 8.75, 2.6, .5) for a in (-40.9, -29.2)]; [post(a, 9.9) for a in (-37.5, -30.2, -25.2)]; [scooter(-27.9 + i * .8, 9.6, c) for i, c in enumerate(('#ff7a59', '#57b6c9'))]; [post(a, 13.75, 2.6) for a in (-42.6, -34.6)]


def st_b():
    road(-24, -3.6, ()); [shop(x, w, c, t, i, a) for x, w, c, t, i, a in ((-21.6, 4.6, '#cfe8c4', '#5fa99d', 's_book.png', '#5fbf9f'), (-16.9, 4.6, '#ffe0c4', '#d9714f', 's_bread.png', '#ff8a5c'), (-12.2, 4.6, '#cfe3f5', '#4f79a8', 's_wash.png', '#57b6c9'), (-7.4, 4.8, '#f5d6e2', '#b0608a', 's_hair.png', '#ff8fa3'))]
    [planter(a, 8.75, 2.8, .5) for a in (-22.0, -12.4, -6.6)]; [post(a, 9.9) for a in (-23, -14.6, -5.4)]; [scooter(-11.3 + i * .82, 9.55, c) for i, c in enumerate(('#ffc93c', '#8fcf7a', '#ff7a59', '#57b6c9', '#ffffff'))]
    [treec(a, 9.75, .85, c) for a, c in ((-19.6, ['#8fcf7a', '#6dbb5e', '#a5da83']), (-16.4, ['#ffb35c', '#ff9d6e', '#ffd98a']))]
    # 麵包籃、書架、換洗籃
    bxc(-18.6, .35, 14.0, .9, .7, .5, '#d99a5c', .04); [ball(N, -18.9 + i % 4 * .2, .76, 13.88 + i // 4 * .2, (.10, .07, .13), '#e8a24f') for i in range(8)]
    bxc(-23.1, .4, 14.1, .9, .8, .4, '#c98a52', .03); [bx(N, -23.45 + i * .1, .92, 14.1, .08, .3, .24, ['#ff7a59', '#57b6c9', '#ffc93c', '#8fcf7a'][i % 4], .01) for i in range(8)]
    cy(N, -13.9, 0, 14.1, .26, .5, '#57b6c9', .32); hit(-13.9, 14.1, .6, .6); ball(N, -13.9, .55, 14.1, (.28, .16, .28), '#ffffff')
    put(N, cap(P(-5.3, .1, 14.2), P(-5.3, 2.0, 14.2), .16, seg=16), '#ffffff'); [put(N, tor(P(-5.3, .4 + i * .42, 14.2), .155, .035, (.35, 0, 0), seg=18), ['#ff5d4d', '#57b6c9'][i % 2]) for i in range(4)]; hit(-5.3, 14.2, .4, .4)


def st_c():   # 便利商店、公車亭
    road(-3.6, 20, (0,)); W3, D0, D1 = 3.25, 13.7, 18.45
    tiles(-3.2, 3.2, 13.6, 18.4, .8, ['#ffffff', '#eaf4f0'], y=.035); bx(N, 0, 1.7, D1, 6.7, 3.4, .2, '#f4fbf6', .03); [bx(N, q * W3, 1.7, 16.1, .2, 3.4, 4.8, '#f4fbf6', .03) or hit(q * W3, 16.1, .4, 4.9) for q in (-1, 1)]; hit(0, D1, 6.8, .4)
    for q in (-1, 1): bx(N, q * 2.3, .3, D0, 1.9, .6, .16, '#3fa878', .03); bx(N, q * 2.3, 1.62, D0, 1.9, .1, .16, '#ffffff', .02) if False else None; bx(N, q * 2.3, 2.45, D0, 1.9, .12, .16, '#ffffff', .02); bx(N, q * 1.35, 1.3, D0, .12, 2.6, .2, '#ffffff', .03); bx(N, q * 3.2, 1.3, D0, .12, 2.6, .2, '#ffffff', .03); hit(q * 2.3, D0, 1.9, .3)
    bx(N, 0, 3.0, D0 - .02, 6.8, .8, .26, '#ffffff', .05); [bx(N, 0, 2.70 + i * .2, D0 - .16, 6.7, .16, .05, c, .01) for i, c in enumerate(('#3fa878', '#ffb23c', '#ff5d4d'))] if False else None; bx(N, 0, 2.68, D0 - .16, 6.7, .12, .05, '#3fa878', .01); bx(N, 0, 3.33, D0 - .16, 6.7, .12, .05, '#ffb23c', .01); sign(N, 's_store.png', 0, 3.0, D0 - .17, 5.4, .5, ry=math.pi, emit=.3)
    snack = ['#ff7a59', '#57b6c9', '#ffc93c', '#8fcf7a', '#a98be0', '#ff8fa3', '#ffffff']
    for sx in (-2.35, -.95):
        bxc(sx, .7, 16.1, .62, 1.4, 2.5, '#ffffff', .04)
        for f in (-1, 1): [bx(N, sx + f * .33, .30 + r * .42, 15.05 + k * .235, .12, .30, .19, snack[(k * 3 + r * 2) % 7], .03) for r in range(3) for k in range(10)]
    bxc(-1.5, 1.15, 18.0, 3.3, 2.3, .6, '#e4f3f7', .05); [bx(N, -2.6 + k * 1.08, 1.2, 17.68, .98, 1.95, .05, '#bfe8f2', .02, emit=.45) for k in range(3)]; [cy(N, -2.95 + k * .2, .45 + r * .55, 17.62, .06, .24, snack[(k + r * 3) % 6], .05) for r in range(3) for k in range(15)]
    bxc(2.35, .5, 17.0, .95, 1.0, 2.0, '#3fa878', .05); bx(N, 2.35, 1.03, 17.0, 1.1, .08, 2.15, '#ffffff', .03); bx(N, 2.25, 1.2, 17.5, .4, .3, .34, '#5a5466', .04); [ball(N, 2.35, 1.13, 16.25 + i * .13, (.07, .05, .05), '#e8a24f') for i in range(4)]; bx(N, 2.45, 1.22, 16.42, .5, .3, .66, '#cfeef7', .04)
    bxc(2.6, .75, 14.9, .7, 1.5, .8, '#8a5a3c', .05); bx(N, 2.2, 1.0, 14.9, .06, .5, .5, '#3b3345', .02); cy(N, 2.15, .62, 14.9, .06, .1, '#ffffff')
    bxc(-2.4, .5, 14.15, 1.5, .08, .5, '#c98a52', .03); [(cy(N, -2.8 + i * .75, .32, 14.65, .17, .07, '#ffb23c'), cy(N, -2.8 + i * .75, .05, 14.65, .04, .28, '#8c9bb5')) for i in range(2)]
    frame(-2.85, 1.72, 18.2, .01, .01) if False else None; bx(N, -3.10, 1.75, 14.5, .05, 1.1, 1.4, '#c98a52', .02); [bx(N, -3.06, 1.5 + i % 2 * .5, 14.1 + i // 2 * .42, .02, .4, .34, ['#ffd9df', '#ffffff', '#fff2a8', '#cfeef7'][i % 4], .004) for i in range(6)]
    [(hit(q * 2.9, 13.1, .6, .5), cy(N, q * 2.9, 0, 13.55, .22, .4, '#ffb23c', .27), ball(N, q * 2.9, .62, 13.55, (.26, .26, .24), '#6dbb5e')) for q in (-1, 1)]
    # 公車亭與販賣機
    hit(13.9, 9.2, 3.6, .5); bx(N, 13.9, 2.45, 9.4, 4.0, .14, 1.5, '#57b6c9', .06); [put(N, cap(P(13.9 + q * 1.8, .05, 8.85), P(13.9 + q * 1.8, 2.4, 8.85), .05, seg=8), '#3f7f9c') for q in (-1, 1)]; bx(N, 13.9, 1.4, 8.82, 3.5, 1.5, .06, '#cdeaf4', .02); bx(N, 13.9, .46, 9.15, 2.8, .08, .42, '#ffc93c', .03); [bx(N, 13.9 + q * 1.1, .24, 9.15, .08, .44, .34, '#5a5466', .02) for q in (-1, 1)]; sign(N, 's_bus.png', 13.9, 2.12, 8.87, 2.4, .3)
    bxc(11.3, .95, 9.1, 1.0, 1.9, .85, '#ff5d4d', .08); bx(N, 11.2, 1.22, 9.54, .7, 1.05, .05, '#cfeef7', .02, emit=.5); [cy(N, 10.95 + k * .17, .80 + r * .34, 9.58, .055, .22, snack[(k + r) % 5], .05) for r in range(3) for k in range(4)]; bx(N, 11.64, 1.2, 9.54, .14, .5, .05, '#3b3345', .01); bx(N, 11.3, .42, 9.54, .7, .2, .05, '#3b3345', .02)
    [shop(x, w, c, t, i, a) for x, w, c, t, i, a in ((5.9, 4.6, '#fff0b8', '#d99a3c', 's_noodle.png', '#ff5d4d'), (10.6, 4.6, '#d9d2f2', '#7a6aa8', 's_toy.png', '#a98be0'), (15.4, 4.8, '#cdeee6', '#3fa89a', 's_clinic.png', '#57c9b6'))]; hit(19, 17, 2.4, 5); bush(19.0, 15.3, 2.2); treec(19.0, 16.6, 1.15, ['#8fcf7a', '#6dbb5e', '#a5da83'])
    [planter(a, 8.75, 2.8, .5) for a in (6.6, 18.4)]; [post(a, 9.9) for a in (4.2, 9.2, 17.2)]; treec(7.4, 9.75, .85, ['#ffb35c', '#ff9d6e', '#ffd98a']); bxc(16.7, .5, 9.6, .5, 1.0, .45, '#ff5d4d', .1); ball(N, 16.7, 1.02, 9.6, (.25, .14, .22), '#ff5d4d'); bx(N, 16.7, .82, 9.84, .3, .05, .03, '#43283a', .01)
    [bx(N, 3.3 + i * .7, .5, 14.0, .08, .02, .02, '#ffffff', .005) for i in range(1)]; bxc(7.6, .55, 14.05, .8, 1.1, .08, '#8a5a3c', .02); sign(N, 's_menu.png', 7.6, .62, 14.0, .66, .84, ry=math.pi)


def st_d():   # 車站、夜市
    road(20, 43.6, (34,)); hit(43.4, 13.5, .4, 11)
    [shop(x, w, c, t, i, a) for x, w, c, t, i, a in ((22.5, 4.6, '#ffdcc8', '#c9604a', 's_bento.png', '#ff7a59'), (27.2, 4.6, '#d4e6f7', '#4f79a8', 's_bike.png', '#57b6c9'))]
    x = 37.2; hit(x, 17.2, 12.6, 4.6); bx(N, x, 1.75, 17.4, 12.4, 3.5, 4.4, '#ffe9c8', .05); bx(N, x, .45, 15.16, 12.4, .9, .1, '#c9604a', .02); bx(N, x, 3.6, 17.3, 12.9, .26, 5.0, '#5a7f9c', .07)
    put(N, lathe([(0, 1.5), (1.9, 0), (1.95, -.1), (0, -.1)], Matrix.Translation(P(x, 3.75, 16.6)), 4), '#c9604a'); bx(N, x, 4.0, 15.4, 3.6, 1.3, .5, '#ffe9c8', .05); put(N, lathe([(0, 0), (.42, 0), (.45, .04), (0, .06)], Matrix.Translation(P(x, 4.15, 15.14)) @ Matrix.Rotation(math.pi / 2, 4, 'X') @ Matrix.Rotation(math.pi, 4, 'Y'), 28), '#ffffff'); put(N, cap(P(x, 4.15, 15.06), P(x, 4.42, 15.06), .025, seg=6), '#43283a'); put(N, cap(P(x, 4.15, 15.06), P(x - .18, 4.05, 15.06), .025, seg=6), '#43283a')
    bx(N, x, 2.75, 15.08, 6.0, .62, .12, '#2f6bb0', .05); sign(N, 's_station.png', x, 2.75, 15.0, 5.4, .5, ry=math.pi); [bx(N, x + q * .75, 1.2, 15.12, 1.4, 2.2, .1, '#a5dcec', .04) or bx(N, x + q * .75, 1.2, 15.06, 1.2, 2.0, .05, '#ffe9b8', .03, emit=.35) for q in (-1, 1)]
    for a in (-4.8, -3.1, 3.1, 4.8): bx(N, x + a, 1.75, 15.10, 1.2, 1.4, .1, '#ffffff', .03); bx(N, x + a, 1.75, 15.04, 1.0, 1.2, .05, '#a5dcec', .02)
    awning(x, 14.55, 2.35, 5.0, 1.0, '#c9604a', '#fff6e6'); bench(32.2, 14.35, 1.8, math.pi); bench(41.6, 14.35, 1.8, math.pi)
    # 夜市小吃攤
    hit(40.2, 10.0, 2.8, .9); bx(N, 40.2, .55, 10.0, 2.7, .9, .85, '#ff7a59', .06); bx(N, 40.2, 1.03, 10.0, 2.9, .08, 1.0, '#c98a52', .03); [put(N, cap(P(40.2 + q * 1.35, .1, 10.35), P(40.2 + q * 1.35, 2.4, 10.35), .04, seg=8), '#8a5a3c') for q in (-1, 1)]; [put(N, cap(P(40.2 + q * 1.35, .1, 9.6), P(40.2 + q * 1.35, 2.4, 9.6), .04, seg=8), '#8a5a3c') for q in (-1, 1)]; bx(N, 40.2, 2.5, 10.0, 3.2, .12, 1.4, '#ffc93c', .05); sign(N, 's_market.png', 40.2, 2.22, 9.36, 2.4, .4, ry=math.pi); bx(N, 40.2, 2.22, 9.4, 2.6, .46, .05, '#c23a2e', .02)
    for i in range(5): ball(N, 39.0 + i * .6, 2.05, 9.5 if i % 2 else 10.5, (.14, .17, .14), '#ff5d4d', emit=.6)
    [put(N, cap(P(39.2 + i * .18, 1.12, 10.1), P(39.2 + i * .18, 1.12, 9.7), .012, seg=6), '#d9a066') or ball(N, 39.2 + i * .18, 1.13, 10.0, (.05, .05, .13), '#b5602f') for i in range(6)]; cy(N, 41.0, 1.07, 10.0, .26, .22, '#5a5466', .28); [ball(N, 40.88 + i % 3 * .12, 1.32, 9.93 + i // 3 * .13, .07, '#f2c06a') for i in range(6)]
    [planter(a, 8.75, 2.6, .5) for a in (21.9,)]; [post(a, 9.9) for a in (23.6, 37.2)]; [scooter(25.0 + i * .82, 9.55, c) for i, c in enumerate(('#ff8fa3', '#57b6c9', '#ffc93c', '#8fcf7a'))]; treec(42.6, 9.0, .9, ['#8fcf7a', '#6dbb5e', '#a5da83'])


def back():   # 遠景：後里的山、摩天輪、煙囪、廠房；南北兩側
    N2 = 'near'; base(-45, 45, -9.6, 8.3, '#c9d9a0', -.07); base(-75, 75, -40, -8.2, '#a9d47e', -.08); base(-75, 75, 19.5, 40, '#a9d47e', -.08); [base(q * 60 - 16, q * 60 + 16, -40, 40, '#a9d47e', -.09) for q in (-1, 1)]
    r = random.Random(2)
    for i in range(15): u = -70 + i * 10; ball(N2, u, -2.5, -34 + r.uniform(-3, 3), (9.5, r.uniform(7, 11), 5), ['#8cc872', '#a8d88a', '#79b765'][i % 3])
    for i in range(6): ball(N2, -48 + i * 19, -3, -39, (15, 15, 4), ['#d98a6a', '#c97a62'][i % 2])          # 火炎山
    for i in range(15): u = -70 + i * 10; ball(N2, u, -3, 34 + r.uniform(-2, 3), (9.5, r.uniform(7, 9.5), 4), ['#8cc872', '#a8d88a', '#79b765'][i % 3])
    for i in range(26): u = -62 + i * 5; h = r.uniform(3.5, 7); bx(N2, u, h / 2 - .3, -19 - (i % 3) * 3, r.uniform(3, 4.2), h, 3, ['#fff3dc', '#dff0f6', '#ffdcc8', '#e6efe6'][i % 4], .08); [bx(N2, u - .9 + a * .9, h - 1.2 - b * 1.2, -17.45 - (i % 3) * 3, .5, .6, .06, '#8fcbea', .02) for a in range(3) for b in range(int(h / 1.6))]
    for i in range(40): u = -60 + i * 3.1; ball(N2, u, 1.1, -11.6 + (i % 2) * 1.2, (1.3, 1.5, 1.1), ['#6dbb5e', '#8fcf7a', '#ffb35c'][i % 7 % 3]); ball(N2, u, 1.0, 21.6 + (i % 2) * 1.2, (1.3, 1.5, 1.1), ['#6dbb5e', '#8fcf7a', '#ffb35c'][i % 5 % 3])
    fx, fy, fz = 30, 11, -28; put(N2, tor(P(fx, fy, fz), 8, .22, (math.pi / 2, 0, 0), seg=64), '#ffffff'); put(N2, tor(P(fx, fy, fz), 6.6, .13, (math.pi / 2, 0, 0), seg=64), '#ff8fa3')
    for i in range(16): a = i * math.tau / 16; put(N2, cap(P(fx, fy, fz), P(fx + math.cos(a) * 8, fy + math.sin(a) * 8, fz), .08, seg=6), '#ffffff'); ball(N2, fx + math.cos(a) * 8, fy + math.sin(a) * 8 - .7, fz + .1, (.75, .7, .6), ['#ff7a59', '#ffc93c', '#57b6c9', '#a98be0'][i % 4])
    [put(N2, cap(P(fx, fy, fz + .4), P(fx + q * 4, 0, fz + .4), .25, seg=8), '#dfe8f2') for q in (-1, 1)]
    put(N2, lathe([(0, 0), (1.3, 0), (.85, 13), (.95, 13.2), (.95, 13.7), (.7, 13.7), (.7, 13), (0, 13)], Matrix.Translation(P(-46, 0, 27)), 20), '#d9714f'); [put(N2, lathe([(.92 + .06 * (3 - i), 0), (.94 + .06 * (3 - i), 0), (.90 + .06 * (3 - i), 1), (.88 + .06 * (3 - i), 1)], Matrix.Translation(P(-46, 8 + i * 1.8, 27)), 20), '#ffffff') for i in range(3)]


CH = dict(home=home, office=office, studio=studio, plaza=plaza, st_a=st_a, st_b=st_b, st_c=st_c, st_d=st_d, back=back)
LAMPS = {'home': [(-38, 1.0), (-31, -2), (-34, 5)], 'office': [(-21, -1.5), (-13, -1.5), (-17, 4.5)], 'studio': [(13, -2), (21, -2), (17, 4)]}


def sun(kind):
    sc = bpy.context.scene; w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = (*lin('#dcecff'), 1); b.inputs[1].default_value = .60
    s = bpy.data.lights.new('s', 'SUN'); s.energy = 2.15; s.angle = .07; s.color = lin('#ffe8c4'); o = bpy.data.objects.new('s', s); o.rotation_euler = (.62, .42, 0); sc.collection.objects.link(o)
    for x, z in LAMPS.get(kind, []):
        d = bpy.data.lights.new('a', 'AREA'); d.shape = 'RECTANGLE'; d.size, d.size_y = 3, 2; d.energy = 70; d.color = lin('#ffe2b4'); o = bpy.data.objects.new('a', d); o.location = P(x, 3.3, z); sc.collection.objects.link(o)


def prune(o):
    bm = bmesh.new(); bm.from_mesh(o.data); lim = 9 if NAME == 'back' else 1.1
    dead = [f for f in bm.faces if f.normal.z < -.75 and f.calc_center_median().z < lim]
    if NAME == 'back':
        for f in bm.faces:
            c, n = f.calc_center_median(), f.normal
            if (c.y > 5 and n.y > .35) or (c.y < -15 and n.y < -.35) or c.z < -.3: dead.append(f)
    bmesh.ops.delete(bm, geom=list(set(dead)), context='FACES'); bm.to_mesh(o.data); bm.free()


if __name__ == '__main__':
    out, C.IMG, NAME, which = sys.argv[1:5]
    if NAME == 'all':
        res = {}
        for k in CH: reset(); C.G.clear(); C._cache = {}; COL.clear(); CH[k](); res[k] = list(COL)
        json.dump(res, open(os.path.join(out, 'colliders.json'), 'w'), separators=(',', ':')); print('OK', {k: len(v) for k, v in res.items()}); sys.exit()
    reset(); CH[NAME](); sun(NAME); C.prune = prune
    C.ATLAS = {'near': ('near',)}; C.NAME = 'w_' + NAME
    C.bake(out, int(sys.argv[5]) if len(sys.argv) > 5 else 24, which)
