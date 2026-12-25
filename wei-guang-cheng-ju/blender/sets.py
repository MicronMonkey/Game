"""說服玩法用的小場景（辦公室、工作室夜晚、廣場黃昏）。人物站在 three.js 的 (-1.2, 1.2) 附近、面向 +z。
用法：python sets.py <輸出資料夾> <招牌圖資料夾> <office|studio|plaza> <mesh|near|far> [取樣]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cafeteria as C
from cafeteria import *

N, X = 'near', -1.2


def folder(x, y, z, c, h=.34): bx(N, x, y + h / 2, z, .085, h, .27, c, .012); bx(N, x, y + h * .62, z + .137, .055, h * .3, .012, '#ffffff', .004)
def mug(x, y, z, c): cy(N, x, y, z, .06, .12, c, .065, rough=.3); cy(N, x, y + .114, z, .054, .012, '#6b4630', b=.002); put(N, tor(P(x + .075, y + .06, z), .035, .012, (math.pi / 2, 0, 0), seg=12, rs=6), c)
def pile(x, y, z, n, seed=0):
    r = random.Random(seed)
    for i in range(n): bx(N, x + r.uniform(-.03, .03), y + .012 + i * .024, z + r.uniform(-.03, .03), .34, .02, .44, ['#ffffff', '#fff6e0', '#eaf4fb'][i % 3], .003, r.uniform(-.2, .2))
def desk(x, z, w, d, top, leg):
    bx(N, x, .75, z, w, .07, d, top, .03)
    for sx in (-1, 1):
        for sz in (-1, 1): put(N, cap(P(x + sx * (w / 2 - .1), .72, z + sz * (d / 2 - .1)), P(x + sx * (w / 2 - .07), .05, z + sz * (d / 2 - .08)), .038, .03, 10), leg)
def screen(x, y, z, w, h, col, glow, ry=0, lines=None):
    bx(N, x, y + h / 2 + .13, z, w, h, .06, '#3b3345', .03, ry); c, s = math.cos(ry), math.sin(ry); f = lambda u, v, q: (x + u * c + q * s, y + v + .13, z - u * s + q * c)
    p = f(0, h / 2, .034); bx(N, *p, w - .07, h - .07, .012, col, .008, ry, emit=glow)
    for i in range(4):
        p = f(-w * .12 + (i % 2) * .04, h * (.76 - i * .17), .043); bx(N, *p, w * (.55 - i % 3 * .1), h * .07, .008, lines or '#ffffff', .003, ry, emit=glow * 1.4)
    cy(N, x, y, z, .13, .025, '#5a5466'); bx(N, x, y + .09, z - .02, .06, .16, .04, '#5a5466', .01)
def chairN(x, z, a, col): C.chair(N, x, z, a, col)
def plant(x, z, k=1, pot='#ffffff'):
    cy(N, x, 0, z, .24 * k, .42 * k, pot, .30 * k, b=.03)
    for a in range(9):
        t = a * 2.4; put(N, ell(P(x + math.cos(t) * .22 * k, (.85 + (a % 4) * .17) * k, z + math.sin(t) * .22 * k), (.10 * k, .035 * k, .29 * k), (math.sin(t) * .8, math.cos(t) * .8, t), 12), ['#5fb35a', '#7fcb6a', '#4d9d55'][a % 3])
def tree(x, z, k, cols, trunk='#9a6a44'):
    put(N, cap(P(x, 0, z), P(x + .05 * k, 1.7 * k, z), .16 * k, .10 * k, 12), trunk)
    for dx, dy, dz, r in ((0, 2.5, 0, .85), (-.6, 2.15, .15, .6), (.62, 2.2, .1, .62), (.1, 3.05, -.1, .58), (.15, 2.1, .5, .5)): ball(N, x + dx * k, dy * k, z + dz * k, (r * k, r * k * .9, r * k), cols[int(dx * 9 + dy * 7) % len(cols)])


def office():
    bx('far', 0, -.05, 1, 28, .1, 18, '#8fb3c4', 0)
    for i in range(14):
        for j in range(9):
            if (i + j) % 2: bx('far', -13 + i * 2, .004, -7 + j * 2, 1.98, .012, 1.98, '#9cc0cf', 0)
    Z = -4.2
    bx('far', 0, 4.6, Z, 28, 1.6, .2, '#fff4e2', 0); bx('far', 0, .5, Z, 28, 1.0, .2, '#fff4e2', 0); bx('far', 0, .09, Z + .12, 28, .18, .06, '#e8b27a', .02)
    for x in range(-13, 15, 3): bx('far', x, 2.4, Z, .5, 2.9, .2, '#fff4e2', 0)
    bx('far', 0, 1.02, Z + .16, 28, .08, .34, '#ffffff', .02)
    bx('far', 0, 4, Z - 6, 60, 16, .1, '#b5e2f5', 0, emit=1.0)
    for i in range(12): bx('far', -20 + i * 3.6, 1.2 + (i * 7 % 5) * .35, Z - 4.5, 3.0, 3.4 + (i * 7 % 5) * .7, 1, ['#f4efe6', '#d7e6ee', '#ffe0ad'][i % 3], .04, emit=.3)
    for i in range(-3, 4):
        bx(N, i * 3 + .5, 3.85, Z + .10, 2.5, .05, .06, '#ffffff', .01)
        for k in range(5): bx(N, i * 3 + .5, 3.76 - k * .09, Z + .10, 2.48, .012, .06, '#ffffff', .003)
    # 後排同事的座位
    for x, c in ((-5.2, '#ffc93c'), (-1.6, '#ff8a70'), (2.2, '#57b6c9'), (5.8, '#8fcf7a')):
        desk(x, -2.1, 2.6, 1.0, '#fff8ea', '#c9a27a'); bx(N, x, 1.12, -2.62, 2.6, .68, .06, c, .03)
        screen(x - .45, .785, -2.2, .85, .52, '#9be0f2', .5); screen(x + .55, .785, -2.2, .85, .52, '#ffe9b0', .45, 0, '#ff8a70')
        chairN(x, -1.05, 0, c); mug(x + 1.1, .785, -1.85, '#ffffff'); pile(x - 1.08, .785, -2.0, 5, int(x * 3))
        for k in range(3): bx(N, x - .9 + k * .34, 1.22, -2.58, .22, .22, .015, ['#fff2a8', '#ffd9df', '#d8f0c8'][k], .004, 0)
    # 右邊檔案櫃、左邊影印機
    bx(N, 3.6, .95, .3, 1.7, 1.9, .5, '#e8eef2', .04)
    for r in range(3):
        bx(N, 3.6, .42 + r * .58, .54, 1.56, .5, .04, '#cfdbe3', .02)
        for k in range(13): folder(2.94 + k * .11, .20 + r * .58, .50, ['#ff7a59', '#ffc93c', '#57b6c9', '#8fcf7a', '#a98be0'][(k * 3 + r) % 5], .38)
    cy(N, 3.2, 1.9, .3, .14, .22, '#ff8fa3', .17)
    for a in range(7): ball(N, 3.2 + math.cos(a) * .13, 2.28 + a % 3 * .07, .3 + math.sin(a) * .11, (.11, .14, .1), '#6dbb5e')
    bx(N, -4.6, .5, .1, 1.3, 1.0, .95, '#ffffff', .07); bx(N, -4.6, 1.05, .1, 1.34, .14, .98, '#8c9bb5', .04); bx(N, -4.25, 1.2, .35, .4, .05, .3, '#57b6c9', .015, emit=.3); bx(N, -3.88, .72, .15, .3, .03, .6, '#dfe5ea', .01); pile(-3.86, .735, .15, 4, 8)
    plant(-3.3, -.5, 1.05, '#ffc93c'); plant(5.4, .9, 1.2)
    bx(N, .6, 3.02, Z + .18, 2.6, 1.15, .06, '#c98a52', .03); sign(N, 'board.png', .6, 3.02, Z + .22, 2.45, 1.0)
    # 小林的桌子（在人物前方）
    desk(X, 2.45, 3.0, 1.15, '#fff3dc', '#c98a52'); chairN(X, 1.2, math.pi, '#a98be0')
    bx(N, X - .95, .80, 2.35, .62, .03, .42, '#8c9bb5', .012, .5); bx(N, X - 1.12, .98, 2.12, .60, .38, .03, '#8c9bb5', .012, .5)
    mug(X + 1.15, .785, 2.7, '#ffc93c'); pile(X + .95, .785, 2.25, 9, 3); pile(X + .5, .785, 2.62, 3, 5)
    bx(N, X - .35, .80, 2.75, .32, .025, .44, '#57b6c9', .01, .15); put(N, cap(P(X - .1, .81, 2.8), P(X + .12, .81, 2.62), .014, .009, 8), '#ff5d4d')
    cy(N, X + 1.32, .785, 2.2, .075, .13, '#ff8fa3'); [put(N, cap(P(X + 1.32 + i * .03 - .03, .85, 2.2), P(X + 1.32 + i * .06 - .06, 1.05, 2.2 - i * .02), .012, seg=8), c) for i, c in enumerate(('#ffc93c', '#57b6c9', '#ff5d4d'))]


def studio():
    bx('far', 0, -.05, 1, 28, .1, 18, '#7a5540', 0)
    for i in range(28): bx('far', -13.5 + i, .004, 1, .96, .014, 18, ['#8d6249', '#835a43', '#966a50'][i % 3], 0)
    Z = -3.6
    for x, w in ((-9.6, 8.8), (0, 3.4), (9.6, 8.8)): bx('far', x, 2.6, Z, w, 5.4, .2, '#5b7f95', 0)
    for x in (-3.45, 3.45): bx('far', x, .55, Z, 3.6, 1.1, .2, '#5b7f95', 0); bx('far', x, 4.4, Z, 3.6, 1.8, .2, '#5b7f95', 0); bx(N, x, 1.12, Z + .16, 3.7, .08, .36, '#d9b48a', .02); [bx(N, x + q, 2.3, Z + .02, .09, 2.4, .14, '#d9b48a', .02) for q in (-1.72, 0, 1.72)]; bx(N, x, 3.5, Z + .02, 3.5, .09, .14, '#d9b48a', .02)
    bx('far', 0, 4, Z - 6, 60, 16, .1, '#24366b', 0, emit=.9)
    for i in range(16): bx('far', -21 + i * 2.8, .6 + (i * 7 % 5) * .3, Z - 4.8, 2.3, 2.8 + (i * 7 % 5) * .6, .6, '#1c2a52', .03, emit=.5); [bx('far', -21.5 + i * 2.8 + k % 3 * .5, .9 + k // 3 * .5, Z - 4.46, .22, .22, .04, '#ffd98a', .01, emit=1.3) for k in range(6) if (i * 5 + k * 3) % 4]
    ball('far', -4.2, 4.0, Z - 5.2, (.55, .55, .1), '#fff3c4', emit=1.4)
    put('far', tor(P(3.9, 2.7, Z - 4.2), 1.35, .06, (math.pi / 2, 0, 0), seg=40), '#a98be0', emit=1.0)
    for i in range(12): a = i * math.tau / 12; ball('far', 3.9 + math.cos(a) * 1.35, 2.7 + math.sin(a) * 1.35, Z - 4.1, .12, ['#ff9d6e', '#ffe07a', '#7fe0e8', '#ff9fb8'][i % 4], emit=1.7); put('far', cap(P(3.9, 2.7, Z - 4.2), P(3.9 + math.cos(a) * 1.35, 2.7 + math.sin(a) * 1.35, Z - 4.2), .018, seg=6), '#8a7cc8', emit=.7)
    # 牆上的線索板
    bx(N, 0, 2.55, Z + .14, 2.9, 1.9, .07, '#c98a52', .03); bx(N, 0, 2.55, Z + .175, 2.7, 1.7, .03, '#e0b07c', .01)
    pts = []
    for i in range(11):
        x, y = -1.1 + (i % 4) * .73 + (i // 4 % 2) * .12, 3.1 - (i // 4) * .56; pts.append((x, y + .12))
        bx(N, x, y, Z + .20, .46, .36, .012, ['#ffffff', '#fff2a8', '#ffd9df', '#cfeef7'][i % 4], .004); [bx(N, x - .03, y + .06 - k * .07, Z + .209, .30 - k * .05, .022, .006, '#8c9bb5', .002) for k in range(3)]; ball(N, x, y + .13, Z + .22, .028, '#ff5d4d')
    for a, b in ((0, 5), (5, 2), (2, 7), (7, 10), (4, 9), (9, 6)): put(N, cap(P(*pts[a], Z + .235), P(*pts[b], Z + .235), .008, seg=6), '#e8372f')
    for i in range(30):                                       # 小燈串
        t = i / 29; x = -6.5 + t * 13; y = 3.95 - .28 * abs(math.sin(t * math.pi * 4)); ball(N, x, y, Z + .3, .055, ['#ffe07a', '#ffb08a', '#fff3c4'][i % 3], emit=5)
    # 沙發＋毯子
    bx(N, 3.4, .30, -.9, 2.5, .42, 1.05, '#ff8a70', .12); bx(N, 3.4, .72, -1.38, 2.5, .75, .34, '#ff9d86', .13); [bx(N, 3.4 + q * 1.25, .5, -.9, .32, .62, 1.05, '#ff9d86', .12) for q in (-1, 1)]
    bx(N, 3.9, .56, -.75, 1.2, .10, 1.0, '#ffe2a0', .045, .1); bx(N, 2.75, .66, -.95, .5, .36, .2, '#57b6c9', .08, .3)
    # 書架、立燈、植物
    bx(N, -4.6, 1.1, -2.4, 1.7, 2.2, .5, '#b98256', .04)
    for r in range(4):
        bx(N, -4.6, .32 + r * .52, -2.16, 1.56, .42, .04, '#8f6240', .01)
        for k in range(12): folder(-5.25 + k * .118, .13 + r * .52, -2.2, ['#ff7a59', '#ffc93c', '#57b6c9', '#8fcf7a', '#ffffff'][(k * 2 + r) % 5], .30 + (k % 3) * .03)
    cy(N, 1.75, 0, -1.9, .24, .05, '#3b3345'); put(N, cap(P(1.75, .05, -1.9), P(1.75, 1.75, -1.9), .025, seg=8), '#3b3345'); put(N, lathe([(.30, 0), (.18, .36), (.17, .36), (.28, 0)], Matrix.Translation(P(1.75, 1.6, -1.9)), 28), '#ffe2a0', emit=1.4); ball(N, 1.75, 1.68, -1.9, .1, '#fff3c4', emit=5)
    plant(-2.9, -2.5, 1.1, '#ff9fb8')
    # 阿哲的桌子：兩側螢幕、文件山、咖啡杯
    desk(X, 2.45, 3.3, 1.2, '#c98a5c', '#8a5a3c'); chairN(X, 1.2, math.pi, '#57b6c9')
    screen(X - 1.18, .785, 2.35, .8, .52, '#7fd8f0', 1.7, .55); screen(X + 1.25, .785, 2.3, .8, .52, '#ffd98a', 1.4, -.55, '#ff8a70')
    pile(X + .72, .785, 2.62, 14, 2); pile(X - .62, .785, 2.72, 7, 6); mug(X - .25, .785, 2.85, '#ff7a59'); mug(X + .22, .785, 2.72, '#ffffff'); mug(X + .36, .785, 2.9, '#57b6c9')
    bx(N, X, .795, 2.35, .62, .03, .22, '#fff8ea', .01)


def plaza():
    bx('far', 0, -.05, 1, 44, .1, 26, '#b9d98a', 0); bx('far', X, -.02, -1, 5.3, .1, 21, '#c98a5c', 0)
    n = 0
    for i in range(9):
        for j in range(20):
            if abs(i - 4) < 3: bx('near' if abs(i - 4) < 2 and j > 5 else 'far', X + (i - 4) * 1.02, .012, -11 + j * 1.02, .98, .05, .98, ['#f3d3a8', '#eec696', '#f8dfbd'][(i * 5 + j * 3) % 3], .02)
    for q in (-1, 1): bx(N, X + q * 2.65, .06, -.8, .16, .16, 20, '#d98a5c', .03)
    Z = -9.5
    bx('far', 0, 8, Z - 9, 90, 30, .1, '#ffcf9a', 0, emit=1.0); bx('far', 0, 1.5, Z - 8.8, 90, 9, .1, '#ffe3ba', 0, emit=1.0)
    ball('far', 6.5, 4.4, Z - 8.5, (1.4, 1.4, .1), '#fff3cf', emit=1.6)
    for x, r, c in ((-15, 7, '#d89a86'), (-3, 6, '#c98a86'), (9, 7.5, '#d89a86'), (20, 6, '#c98a86')): ball('far', x, -1.5, Z - 7, (r, r * .75, 1), c, emit=.55)
    # 廠房（綠牆）與招牌
    bx('far', -3, 1.9, Z, 15, 3.8, 2.4, '#f6ead8', .06); bx('far', -3, .75, Z + 1.24, 15, 1.5, .1, '#7fb76a', .03)
    for i in range(12): bx('far', -9.6 + i * 1.2, 2.45, Z + 1.22, .82, .78, .08, '#ffe9a8' if i % 3 else '#8fc9de', .03, emit=.7 if i % 3 else .1)
    bx(N, -3, 3.72, Z + 1.3, 5.2, .72, .12, '#2f6bb0', .04); sign(N, 'fab.png', -3, 3.72, Z + 1.37, 5.0, .6, emit=.5)
    for i in range(26): ball('far', -10.3 + i * .58, .35, Z + 1.7, (.42, .42, .36), ['#6dab58', '#83c26b'][i % 2])
    O = [['#ff9d6e', '#ffb35c', '#f27d5c'], ['#ffc93c', '#ffb35c', '#ffd98a'], ['#8fcf7a', '#6dbb5e', '#a5da83']]
    for x, z, k, c in ((-5.0, -4.5, 1.15, 0), (2.7, -5.2, 1.2, 1), (-5.4, .6, 1.05, 2), (3.3, .2, 1.1, 0), (6.5, -3.4, 1.3, 2), (-9, -2.5, 1.3, 1), (8.4, 1.5, 1.1, 1)): tree(x, z, k, O[c])
    r = random.Random(4)
    for i in range(46): x = X + r.uniform(-2.2, 6); ball(N, x if i % 2 else -2.4 - x, .055, r.uniform(-7, 3.2), (.07, .012, .045), ['#ff9d6e', '#ffc93c', '#f27d5c'][i % 3])
    for x, z, a in ((-4.2, -1.8, 1), (1.75, -2.6, -1), (1.75, 1.0, -1)):     # 長椅
        for k in range(3): bx(N, x - .16 + k * .16, .44, z, .13, .05, 1.7, '#c98a52', .018)
        for k in range(2): bx(N, x - a * .27, .62 + k * .17, z, .05, .13, 1.7, '#c98a52', .018)
        for q in (-.65, .65): bx(N, x, .21, z + q, .42, .42, .07, '#5a5466', .02); bx(N, x - a * .27, .6, z + q, .05, .5, .07, '#5a5466', .015)
    for x, z in ((-3.9, -4.0), (1.5, -4.6), (-3.9, 1.9), (1.5, 2.7)):         # 路燈
        cy(N, x, 0, z, .13, .1, '#3f5a58'); put(N, cap(P(x, .1, z), P(x, 2.7, z), .045, .035, 10), '#3f5a58'); ball(N, x, 2.88, z, .19, '#fff0b8', emit=4); cy(N, x, 3.03, z, .15, .07, '#3f5a58', .05)
    # 公告欄、警衛亭、花圃
    bx(N, -4.7, 1.25, -3.1, 1.7, 1.15, .08, '#c98a52', .03, .45); sign(N, 'poster2.png', -4.68, 1.25, -3.05, 1.56, 1.02, ry=.45); [cy(N, -4.7 + q * .7, 0, -3.1 - q * .3, .045, 1.8, '#8a5a3c') for q in (-1, 1)]
    bx(N, 2.75, 1.05, -2.0, 1.3, 2.1, 1.3, '#fff3dc', .07); bx(N, 2.75, 2.2, -2.0, 1.65, .2, 1.65, '#ff7a59', .07); bx(N, 2.75, 1.4, -1.33, .9, .72, .05, '#a5dcec', .03, emit=.35); bx(N, 2.75, .5, -1.33, 1.0, .6, .04, '#ffc93c', .02); bx(N, 2.08, 1.35, -2, .05, .72, .85, '#a5dcec', .03, emit=.35); sign(N, 'guard.png', 2.75, 1.9, -1.32, .8, .2)
    for q in (-1, 1):
        for i in range(12): ball(N, X + q * 3.05, .17, -6.5 + i * .82, (.26, .2, .30), ['#83c26b', '#6dab58'][i % 2]); ball(N, X + q * 2.95, .37, -6.4 + i * .82, .065, ['#ff8fa3', '#ffffff', '#ffc93c'][i % 3])


def light(kind):
    sc = bpy.context.scene
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']
    b.inputs[0].default_value = (*lin({'office': '#fff6ea', 'studio': '#7f8fd0', 'plaza': '#ffd9b8'}[kind]), 1); b.inputs[1].default_value = {'office': .95, 'studio': .46, 'plaza': .85}[kind]
    def area(p, sz, e, col, rot=(0, 0, 0)):
        d = bpy.data.lights.new('a', 'AREA'); d.shape = 'RECTANGLE'; d.size, d.size_y = sz; d.energy = e; d.color = lin(col); o = bpy.data.objects.new('a', d); o.location = p; o.rotation_euler = rot; sc.collection.objects.link(o)
    def sun(e, col, rot, ang=.06):
        s = bpy.data.lights.new('s', 'SUN'); s.energy = e; s.angle = ang; s.color = lin(col); o = bpy.data.objects.new('s', s); o.rotation_euler = rot; sc.collection.objects.link(o)
    if kind == 'office':
        for x in (-6, -1.2, 3.6): area(P(x, 3.6, 0), (3, 1.2), 95, '#fff3dc')
        area(P(0, 3.2, -1.2), (14, .6), 160, '#fff3dc', (-.9, 0, 0))
        sun(1.9, '#ffe6bd', (-.8, .4, 0))
    elif kind == 'studio':
        area(P(X, 2.5, 2.0), (1.6, 1.0), 62, '#ffc98a'); area(P(1.75, 2.2, -1.5), (.7, .7), 45, '#ffc070'); area(P(X - 1.0, 1.15, 2.7), (.7, .4), 10, '#7fd8f0', (-1.2, 0, .5)); area(P(0, 3.4, -2.6), (8, .5), 60, '#ffce8a')
        for x in (-3.45, 3.45): area(P(x, 2.3, -3.4), (3, 2), 26, '#8fa4ff', (math.pi / 2, 0, math.pi))
    else: sun(3.9, '#ffc88a', (-.95, .75, 0), .05)


if __name__ == '__main__':
    out, C.IMG, kind, which = sys.argv[1:5]
    reset(); globals()[kind](); light(kind)
    if which in ('mesh', 'far'):                       # 遠景貼圖用一半大小
        pass
    C.ATLAS = {'far': ('far',), 'near': ('near',)}
    C.NAME = 'set_' + kind
    C.bake(out, int(sys.argv[5]) if len(sys.argv) > 5 else 24, which)
