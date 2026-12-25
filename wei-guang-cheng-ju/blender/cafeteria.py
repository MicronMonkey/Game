"""微光成炬 員工餐廳。桌椅位置沿用遊戲原本的座標（three.js x,z -> Blender x,-z），任務與走路不受影響。
用法：python cafeteria.py <輸出資料夾> <招牌圖資料夾> [烘焙取樣]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from toykit import *

W, D, HT = 7.7, 8.0, 3.6
TABLES = [(-4.4, -1.5), (0, -1.5), (4.4, -1.5), (-2.2, 3.4), (2.2, 3.4)]
G = {}                      # 匯出群組 -> 零件


def P(x, y, z): return Vector((x, -z, y))      # three.js 座標轉 Blender


def put(group, o, col, rough=.75, emit=0):
    m = mat(f'{col}_{rough}_{emit}', rough, col, emit)
    o.data.materials.clear()
    o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth = True
    G.setdefault(group, []).append(o)
    return o


def bx(g, x, y, z, w, h, d, col, r=.04, ry=0, **k): return put(g, rbox(P(x, y, z), (w, d, h), r, (0, 0, ry), 2 if min(w, h, d) > .06 and g == 'props' else 1), col, **k)
def cy(g, x, y, z, r, h, col, r2=None, seg=20, b=.012, **k):
    r2 = r if r2 is None else r2
    return put(g, lathe([(0, 0), (r - b, 0), (r, b), (r2, h - b), (r2 - b, h), (0, h)], Matrix.Translation(P(x, y, z)), seg), col, **k)
def ball(g, x, y, z, s, col, **k):
    s = (s, s, s) if isinstance(s, (int, float)) else (s[0], s[2], s[1])
    return put(g, ell(P(x, y, z), s, seg=10 if max(s) < .06 else 14 if max(s) < .2 else 20), col, **k)


def image_mat(path, emit=0, rough=.6):
    n = os.path.basename(path)
    m = bpy.data.materials.new(n)
    m.use_nodes = True
    t = m.node_tree.nodes.new('ShaderNodeTexImage')
    t.image = bpy.data.images.load(path)
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Roughness'].default_value = rough
    m.node_tree.links.new(t.outputs['Color'], b.inputs['Base Color'])
    if emit:
        m.node_tree.links.new(t.outputs['Color'], b.inputs['Emission Color'])
        b.inputs['Emission Strength'].default_value = emit
    return m


def sign(g, img, x, y, z, w, h, rx=0, ry=0, rz=0, emit=0):
    """正面朝 +z（three.js）的圖片牌"""
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new('src')
    v = [bm.verts.new((sx * w / 2, 0, sy * h / 2)) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    f = bm.faces.new(v)
    for l, c in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))): l[uv].uv = c
    bm.transform(Matrix.Translation(P(x, y, z)) @ Euler((rx, rz, ry)).to_matrix().to_4x4())
    o = link('sign', bm)
    m = image_mat(os.path.join(IMG, img), emit)
    nt = m.node_tree
    u = nt.nodes.new('ShaderNodeUVMap'); u.uv_map = 'src'
    nt.links.new(u.outputs[0], [n for n in nt.nodes if n.type == 'TEX_IMAGE'][0].inputs[0])
    o.data.materials.append(m)
    G.setdefault(g, []).append(o)
    return o


def table(g, x, z, seed):
    rnd = random.Random(seed)
    cy(g, x, .70, z, 1.10, .075, '#fff3dc', b=.03, seg=56)
    cy(g, x, .665, z, 1.03, .045, '#e79a4e', seg=48)
    cy(g, x, .07, z, .10, .62, '#f3b26a', .085)
    cy(g, x, .045, z, .46, .06, '#e79a4e', .40, b=.02, seg=40)
    T = .775
    def bowl(a, r, broth):
        bxx, bz = x + math.cos(a) * r, z + math.sin(a) * r
        put(g, lathe([(0, .0), (.09, .0), (.10, .02), (.17, .10), (.185, .13), (.172, .13), (.158, .10), (0, .09)], Matrix.Translation(P(bxx, T, bz)), 32), rnd.choice(['#ff7a59', '#57b6c9', '#ffffff']), .3)
        cy(g, bxx, T + .098, bz, .155, .008, broth, b=.002, rough=.25)
        ball(g, bxx - .05, T + .108, bz + .02, (.045, .022, .045), '#ffffff'); ball(g, bxx - .05, T + .124, bz + .02, (.021, .012, .021), '#ffb52e')
        for i in range(3): ball(g, bxx + .05 + i * .02, T + .11, bz - .04 + i * .035, (.026, .018, .018), '#7cc35a')
    def tray(a, r):
        tx, tz = x + math.cos(a) * r, z + math.sin(a) * r
        ry = -a + math.pi / 2
        bx(g, tx, T + .015, tz, .52, .03, .38, '#ef6a52', .014, ry)
        bx(g, tx, T + .034, tz, .46, .012, .32, '#ff8a70', .005, ry)
        c, s = math.cos(ry), math.sin(ry)
        q = lambda u, v: (tx + u * c + v * s, tz - u * s + v * c)
        u = q(-.1, .02); cy(g, u[0], T + .04, u[1], .115, .035, '#ffffff', .125, rough=.3); ball(g, u[0], T + .08, u[1], (.095, .05, .095), '#fffaf0'); ball(g, u[0] + .02, T + .115, u[1], (.05, .028, .04), '#c9773a')
        u = q(.13, .07); cy(g, u[0], T + .04, u[1], .052, .10, '#9fe0f0', .06, rough=.2)
        u = q(.13, -.08); ball(g, u[0], T + .06, u[1], (.055, .035, .05), '#7cc35a')
    tray(rnd.uniform(.5, .9), .58)
    if seed % 2: tray(rnd.uniform(2.2, 2.6), .6)
    bowl(rnd.uniform(3.6, 4.0), .52, '#e07a35')
    a = 1.55; cy(g, x + .02, T, z + .05, .055, .13, '#e23f34', .05, rough=.3); cy(g, x + .02, T + .13, z + .05, .024, .04, '#fff3dc', .014, b=.004)
    cy(g, x - .13, T, z + .02, .05, .12, '#ffffff', .05, rough=.3); cy(g, x - .13, T + .12, z + .02, .05, .02, '#8c9bb5', b=.006)
    bx(g, x - .06, T + .055, z - .14, .17, .11, .12, '#8fcbea', .02)
    ball(g, x - .06, T + .115, z - .14, (.05, .035, .035), '#ffffff')


def chair(g, x, z, a, col):
    """a=椅背方向（three.js 從 +z 起算）"""
    n = len(G.get(g, []))
    s = blob([rbox((0, 0, .43), (.46, .44, .075), .034), rbox((0, .235, .72), (.42, .07, .34), .034, (-.12, 0, 0))] + [cap((q * .15, .20, .44), (q * .15, .235, .62), .026) for q in (-1, 1)], .013, 3, 420)
    put(g, s, col, .5)
    for sx in (-1, 1):
        for sz in (-1, 1): put(g, cap((sx * .17, sz * .155, .42), (sx * .205, sz * .195, .075), .027, .021, 8), '#c98a52')
    M = Matrix.Translation(P(x, 0, z)) @ Matrix.Rotation(a + math.pi, 4, 'Z')
    for o in G[g][n:]: o.data.transform(M)


def build():
    # ---- 地板：大格子磚 ----
    bx('out', 0, -.02, 0, 2 * W, .06, 2 * D, '#e9b57c', 0)
    n = 11
    s = 2 * W / n
    tones = ['#fbe3bd', '#f6d4a4', '#fdebcf', '#f4cb95']
    for i in range(n):
        for j in range(12):
            z = -D + s * (j + .5)
            if z + s / 2 > D: continue
            c = tones[(i + j) % 2] if (i * 7 + j * 5) % 9 else tones[2 + (i + j) % 2]
            bx('shell', -W + s * (i + .5), .03, z, s - .035, .05, s - .035, c, .014, rough=.4)
    # ---- 牆 ----
    wall, low, trim = '#fff0d4', '#7cc4b8', '#5fa99d'
    def panel(g, x, z, w, side):
        t = .18
        if side: bx(g, x, HT / 2, z, t, HT, w, wall, .03); bx(g, x, .55, z, t + .06, 1.1, w, low, .02); bx(g, x, 1.12, z, t + .12, .09, w, '#ffffff', .03); bx(g, x, .09, z, t + .10, .18, w, trim, .02)
        else: bx(g, x, HT / 2, z, w, HT, t, wall, .03); bx(g, x, .55, z, w, 1.1, t + .06, low, .02); bx(g, x, 1.12, z, w, .09, t + .12, '#ffffff', .03); bx(g, x, .09, z, w, .18, t + .10, trim, .02)
    # 後牆：廚房出餐口＋兩扇大窗
    B = -D + .05
    for x, w, y, h in ((0, 2 * W, HT - .28, .56), (0, 2 * W, .5, 1.0), (-7.35, .7, 1.9, 2.0), (7.35, .7, 1.9, 2.0), (-3.05, .5, 1.9, 2.0), (3.05, .5, 1.9, 2.0)):
        bx('shell', x, y, B, w, h, .2, wall, .02)
    for cx in (-5.15, 5.15):
        for y in (1.05, 2.98): bx('shell', cx, y, B + .06, 3.9, .12, .22, '#ffffff', .03)
        for x in (-1.88, 0, 1.88): bx('shell', cx + x, 2.0, B + .06, .1, 1.95, .18, '#ffffff', .03)
        bx('shell', cx, 1.13, B + .24, 4.0, .07, .34, '#ffffff', .03)
    for x, c in ((-6.6, '#ff8a70'), (-4.2, '#ffc93c'), (4.0, '#ff8fa3')):      # 窗台盆栽
        cy('shell', x, 1.165, B + .26, .10, .19, c, .125)
        for a in range(6): ball('shell', x + math.cos(a) * .10, 1.45 + (a % 3) * .06, B + .26 + math.sin(a) * .07, (.095, .12, .085), ['#6dbb5e', '#8fd06f'][a % 2])
    # 窗外：后里的山、摩天輪、廠房
    O = -13
    bx('out', 0, 3, O - 3.4, 34, 14, .1, '#a9def2', 0, emit=1.0)
    for x, y, r, c in ((-9, -1.4, 4.6, '#a8d88a'), (-4, -2.4, 5.0, '#8cc872'), (3, -2.6, 5.2, '#a8d88a'), (9, -1.6, 4.8, '#8cc872')): ball('out', x, y, O - 1.6, (r, r * .85, 1.2), c, emit=.35)
    for x, y, s in ((-7.6, 4.2, .6), (-4.4, 4.9, .45), (3.7, 4.7, .5), (8.6, 4.3, .6)):
        for i in range(4): ball('out', x + (i - 1.5) * s * .75, y + (i % 2) * s * .3, O - 2.6, (s * .7, s * .5, s * .3), '#ffffff', emit=.9)
    for x, h, c in ((-8.4, 2.6, '#f4efe6'), (-6.6, 1.9, '#ffd9a0'), (3.2, 2.0, '#f4efe6')):
        bx('out', x, h / 2 + .4, O, 1.6, h, .8, c, .05, emit=.25)
        for i in range(3):
            for j in range(2): bx('out', x - .5 + i * .5, 1.1 + j * .7, O + .42, .3, .34, .05, '#7fc4df', .02, emit=.2)
    fx, fy = 6.6, 3.0
    put('out', tor(P(fx, fy, O), 1.75, .06, (math.pi / 2, 0, 0), seg=48), '#ffffff', emit=.5); put('out', tor(P(fx, fy, O), 1.45, .035, (math.pi / 2, 0, 0), seg=48), '#ff8fa3', emit=.5)
    for i in range(12):
        a = i * math.tau / 12
        put('out', cap(P(fx, fy, O), P(fx + math.cos(a) * 1.75, fy + math.sin(a) * 1.75, O), .02, seg=8), '#ffffff', emit=.5)
        ball('out', fx + math.cos(a) * 1.75, fy + math.sin(a) * 1.75 - .16, O + .05, (.17, .16, .13), ['#ff7a59', '#ffc93c', '#57b6c9', '#a98be0'][i % 4], emit=.4)
    for q in (-1, 1): put('out', cap(P(fx, fy, O + .1), P(fx + q * 1.0, 0, O + .1), .06, seg=10), '#ffffff', emit=.5)
    # 出餐口裡面的廚房
    K = -9.35
    bx('shell', 0, 1.7, K, 5.8, 3.6, .1, '#cfe9ea', 0); bx('shell', 0, 3.42, -8.65, 5.8, .06, 1.5, '#cfe9ea', 0)
    for q in (-1, 1): bx('shell', q * 2.88, 1.7, -8.65, .06, 3.5, 1.5, '#b9dcdd', 0)
    for i in range(12):
        for j in range(3):
            if (i + j) % 2: bx('shell', -2.6 + i * .47, 1.75 + j * .42, K + .06, .43, .38, .03, '#ffffff', .01, rough=.3)
    bx('shell', 0, 2.55, K + .25, 4.6, .06, .36, '#c98a52', .02)
    for i in range(9):
        c = ['#ff7a59', '#ffffff', '#ffc93c', '#57b6c9'][i % 4]
        cy('shell', -2.0 + i * .5, 2.58, K + .25, .13, .16 + (i % 3) * .05, c, .15 if i % 2 else .11, rough=.3)
    bx('shell', 0, 1.3, K + .4, 5.0, .12, .7, '#aab6c2', .03, rough=.3)
    for x in (-1.7, .2, 1.8): cy('shell', x, 1.36, K + .42, .30, .30, '#dfe5ea', .31, rough=.25); cy('shell', x, 1.66, K + .42, .33, .04, '#c3ccd4', .30, rough=.25); ball('shell', x, 1.74, K + .42, .05, '#3b3345')
    # 出餐櫃台（碰撞 11x1.6，z=-6.6）
    bx('shell', 0, .60, -6.62, 10.9, 1.06, 1.35, '#ffb35c', .06)
    for i in range(14): bx('shell', -5.05 + i * .777, .60, -5.945, .56, .74, .05, '#ff9a4d' if i % 2 else '#ffc67d', .025)
    bx('shell', 0, 1.17, -6.58, 11.15, .10, 1.55, '#fff6e6', .045, rough=.35)
    bx('shell', 0, .12, -5.99, 10.8, .16, .08, '#c9773a', .02)
    foods = ['#d9713a', '#7cc35a', '#ffc93c', '#e8543f', '#b5723f', '#fff3dc']
    for i in range(6):
        x = -4.45 + i * .78 if i < 3 else 1.75 + (i - 3) * .78
        bx('shell', x, 1.245, -6.55, .70, .07, .62, '#c3ccd4', .03, rough=.3)
        rnd = random.Random(i)
        for _ in range(15): ball('shell', x + rnd.uniform(-.25, .25), 1.29, -6.55 + rnd.uniform(-.2, .2), (.075, .05, .07), foods[i])
    for x in (-3.67, 2.53):                                       # 玻璃罩框
        for q in (-1.2, 1.2): put('shell', cap(P(x + q, 1.2, -6.15), P(x + q, 1.66, -6.35), .022, seg=10), '#ffffff')
        bx('shell', x, 1.67, -6.42, 2.55, .035, .34, '#ffffff', .012, rough=.2)
    cy('shell', -.7, 1.22, -6.5, .34, .42, '#ff7a59', .34, rough=.35); cy('shell', -.7, 1.64, -6.5, .36, .05, '#ffe2b8', .30); ball('shell', -.7, 1.72, -6.5, .055, '#8a3b28')
    for i in range(7): cy('shell', .25, 1.22 + i * .035, -6.45, .15, .05, '#ffffff', .19, rough=.3)
    for i in range(5): bx('shell', 4.75, 1.235 + i * .035, -6.5, .62, .03, .46, '#ef6a52', .012)
    # 菜單燈箱（掛在出餐口上緣）
    bx('shell', 0, 3.0, -7.62, 5.6, .82, .14, '#c9773a', .05); sign('shell', 'menu.png', 0, 3.0, -7.535, 5.36, .67, emit=.55)
    for i in range(15): cap_ = put('shell', lathe([(.0, 0), (.19, 0), (.19, .015), (0, .30)], Matrix.Translation(P(-2.66 + i * .38, 2.35, -7.45)) @ Matrix.Rotation(math.pi, 4, 'X') @ Matrix.Scale(.8, 4, (0, 1, 0)), 16), '#ff7a59' if i % 2 else '#fff6e6')
    # 側牆（鏡頭在外面時會淡出）
    for g, q in (('wallL', -1), ('wallR', 1)):
        panel(g, q * (W + .0), 0, 2 * D, True)
        bx(g, q * W, HT - .06, 0, .3, .16, 2 * D, '#ffffff', .04)
    L = -W + .11
    bx('wallL', L, 2.15, -3.4, .08, 1.35, 1.9, '#c98a52', .03); sign('wallL', 'poster1.png', L + .05, 2.15, -3.4, 1.72, 1.17, ry=math.pi / 2)
    bx('wallL', L, 2.15, 1.7, .08, 1.5, 2.5, '#c98a52', .03); bx('wallL', L + .03, 2.15, 1.7, .05, 1.36, 2.36, '#e8bd85', .01)
    for i, (dy, dz, c, r) in enumerate(((.3, -.75, '#fff6e6', .06), (-.28, -.7, '#bfe6f2', -.08), (.28, -.05, '#ffd9df', -.05), (-.3, .05, '#fff2a8', .07), (.3, .72, '#d8f0c8', .05), (-.25, .78, '#fff6e6', -.06))):
        o = rbox((0, 0, 0), (.02, .5, .42), .004); o.data.transform(Matrix.Translation(P(L + .07, 2.15 + dy, 1.7 + dz)) @ Matrix.Rotation(r, 4, 'X')); put('wallL', o, c)
        for k in range(3): bx('wallL', L + .085, 2.27 + dy - k * .09, 1.7 + dz, .012, .022, .34 - k * .06, '#9aa3b5', .004)
        ball('wallL', L + .10, 2.33 + dy, 1.7 + dz, .03, '#ef5a4c')
    R = W - .11
    bx('wallR', R, 2.2, -2.6, .08, 1.35, 1.9, '#c98a52', .03); sign('wallR', 'poster2.png', R - .05, 2.2, -2.6, 1.72, 1.17, ry=-math.pi / 2)
    o = put('wallR', lathe([(0, 0), (.42, 0), (.45, .03), (.45, .08), (.40, .10), (.38, .06), (0, .06)], Matrix.Translation(P(R, 2.5, 1.6)) @ Matrix.Rotation(-math.pi / 2, 4, 'Y'), 40), '#ffffff')
    for i in range(12):
        a = i * math.tau / 12
        ball('wallR', R - .085, 2.5 + math.cos(a) * .32, 1.6 + math.sin(a) * .32, .022, '#ef5a4c' if i % 3 == 0 else '#3b3345')
    put('wallR', cap(P(R - .10, 2.5, 1.6), P(R - .10, 2.72, 1.55), .02, seg=8), '#3b3345'); put('wallR', cap(P(R - .11, 2.5, 1.6), P(R - .11, 2.52, 1.3), .015, seg=8), '#3b3345')
    # 前牆（門口 5 公尺）
    for q in (-1, 1): panel('wallF', q * 5.25, D, 5.0, False)
    bx('wallF', 0, 3.25, D, 2 * W, .7, .2, wall, .03); bx('wallF', 0, 2.88, D, 5.6, .1, .3, '#ffffff', .03)
    for q in (-1, 1): bx('wallF', q * 2.72, 1.45, D, .14, 2.9, .3, '#ffffff', .03)
    # ---- 桌椅 ----
    cc = ['#ff7a59', '#ffc93c', '#57b6c9', '#8fcf7a', '#ff8fa3']
    for i, (x, z) in enumerate(TABLES):
        table('props', x, z, i)
        for ox, oz in ((0, -1.62), (0, 1.62), (-1.62, 0), (1.62, 0)):
            if i < 3 and oz > 0 and i != 1: continue
            chair('props', x + ox, z + oz, math.atan2(ox, oz), cc[(i * 2 + int(ox > 0) + int(oz > 0)) % 5])
    # 角落：飲水機、回收台、盆栽、販賣機
    for x, z in ((-7.05, -4.3), (7.05, -4.3), (-7.0, 6.9), (7.0, 6.9)):
        cy('props', x, .05, z, .27, .46, '#ffffff', .34, b=.04); cy('props', x, .48, z, .29, .03, '#8a5a3c')
        for a in range(9):
            t = a * 2.4; put('props', ell(P(x + math.cos(t) * .24, .95 + (a % 4) * .17, z + math.sin(t) * .24), (.11, .035, .30), (math.sin(t) * .8, math.cos(t) * .8, t), 14), ['#5fb35a', '#7fcb6a', '#4d9d55'][a % 3])
    bx('props', 6.9, .95, 3.4, .95, 1.8, 1.0, '#ef5a4c', .08); bx('props', 6.42, 1.12, 3.25, .05, 1.15, .62, '#cfeef7', .02, emit=.5)
    for i in range(3):
        for j in range(4): cy('props', 6.40, .68 + i * .37, 3.02 + j * .155, .05, .2, ['#ffc93c', '#57b6c9', '#ffffff', '#7cc35a'][(i + j) % 4], .045)
    bx('props', 6.42, 1.2, 3.72, .05, .5, .16, '#3b3345', .015); bx('props', 6.40, .42, 3.3, .06, .16, .6, '#3b3345', .02); sign('props', 'vend.png', 6.40, 1.77, 3.4, .86, .13, ry=-math.pi / 2)
    bx('props', -6.95, .6, 5.0, .9, 1.1, 1.5, '#8fcbea', .06); bx('props', -6.95, 1.18, 5.0, 1.0, .08, 1.6, '#ffffff', .03)
    for i, c in enumerate(('#7cc35a', '#ffc93c', '#57b6c9')): bx('props', -6.49, .68, 4.52 + i * .48, .05, .5, .36, c, .03); bx('props', -6.46, .82, 4.52 + i * .48, .03, .08, .24, '#3b3345', .01)
    # 吊燈（中間三排各兩盞）
    for x in (-4.4, 0, 4.4):
        for z in (-1.5, 3.4):
            if z > 0 and x == 0: continue
            xx = x * .5 if z > 0 else x
            put('lamps', cap(P(xx, 2.95, z), P(xx, 4.6, z), .012, seg=8), '#8a5a3c')
            put('lamps', lathe([(.05, .30), (.12, .27), (.30, .05), (.33, 0), (.30, .0), (.10, .23), (0, .25)], Matrix.Translation(P(xx, 2.72, z)), 32), '#ff9d6e', emit=.12)
            ball('lamps', xx, 2.78, z, .10, '#fff0b8', emit=5)


def light():
    sc = bpy.context.scene
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (*lin('#ffe9cf'), 1)
    w.node_tree.nodes['Background'].inputs[1].default_value = .50
    def area(p, size, e, col, rot=(0, 0, 0)):
        d = bpy.data.lights.new('a', 'AREA'); d.shape = 'RECTANGLE'; d.size, d.size_y = size; d.energy = e; d.color = lin(col)
        o = bpy.data.objects.new('a', d); o.location = p; o.rotation_euler = rot; sc.collection.objects.link(o)
    for x in (-4.4, 0, 4.4):
        for z in (-1.5, 3.4): area(P(x, 2.7, z), (1.0, 1.0), 34, '#ffd9a0')
    for x in (-5.15, 5.15): area(P(x, 2.1, -7.7), (3.6, 1.8), 62, '#dff2ff', (math.pi / 2, 0, math.pi))    # 窗光往室內
    area(P(0, 3.3, -8.6), (4.5, 1.0), 60, '#fff3dc')
    s = bpy.data.lights.new('s', 'SUN'); s.energy = 1.5; s.angle = .06; s.color = lin('#ffe6bd')
    o = bpy.data.objects.new('s', s); o.rotation_euler = (-.85, .35, 0); sc.collection.objects.link(o)       # 從敞開的天花板斜照


NAME = 'cafeteria'
SIZE = int(os.environ.get('SIZE', 2048))
ATLAS = {'out': ('out',), 'shell': ('shell',), 'props': ('props', 'wallL', 'wallR', 'wallF', 'lamps')}


def save_png(img, path):
    """線性浮點 -> sRGB 圖檔，順便去雜點（只磨平小雜訊、保留邊緣）"""
    import numpy as np
    from PIL import Image, ImageFilter
    w, h = img.size
    a = np.empty(w * h * 4, np.float32); img.pixels.foreach_get(a)
    a = np.clip(a.reshape(h, w, 4)[::-1, :, :3], 0, 1.6)
    a = np.where(a > .8, .8 + .2 * (1 - np.exp(-(a - .8) / .35)), a)          # 亮部柔和收斂，不死白
    a = np.where(a <= .0031308, a * 12.92, 1.055 * np.power(np.maximum(a, 1e-6), 1 / 2.4) - .055)
    im = Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype('uint8'))
    med = im.filter(ImageFilter.MedianFilter(3))
    x, y = np.asarray(im).astype(int), np.asarray(med).astype(int)
    im = Image.fromarray(np.where(np.abs(x - y).max(2, keepdims=True) < 34, y, x).astype('uint8'))
    im.save(path, quality=88, method=6)


def prune(o):
    """刪掉永遠看不到的面，把貼圖空間留給看得到的地方"""
    bm = bmesh.new(); bm.from_mesh(o.data)
    dead = []
    for f in bm.faces:
        c, n = f.calc_center_median(), f.normal
        if (n.z < -.7 and c.z < .5) or (o.name in ('near', 'far') and n.y > .75 and c.y > .5) or (n.z < -.95 and c.z < 1.2) or n.z < -.98 and c.z < 2.4 and o.name == 'shell': dead.append(f)
        elif o.name == 'shell' and abs(c.z - .03) < .03 and n.z < .3: dead.append(f)          # 地磚側面
        elif o.name in ('out', 'far') and n.y > .2: dead.append(f)                                    # 窗外布景的背面
        elif o.name in ('wallL', 'wallR') and n.x * (-1 if o.name == 'wallL' else 1) > .7 and abs(c.x) > W: dead.append(f)
        elif o.name == 'shell' and n.y > .7 and c.y > D - .1 and c.y < D + .3: dead.append(f)
    bmesh.ops.delete(bm, geom=dead, context='FACES')
    bm.to_mesh(o.data); bm.free()


def bake(out, samples, which):
    """which = shell / props（只烘那一張）或 mesh（只輸出模型）。三者的 UV 由同一份程式產生，可以同時跑"""
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.max_bounces = 4; sc.cycles.use_denoising = True; sc.cycles.denoiser = 'OPENIMAGEDENOISE'; sc.cycles.use_light_tree = True; sc.cycles.use_adaptive_sampling = False
    objs = []
    for g, parts in G.items():
        for o in parts:
            if not o.data.uv_layers.get('src'): o.data.uv_layers.new(name='src')
        o = join(parts); o.name = g; objs.append(o)
        prune(o)
    for atlas, names in ATLAS.items():
        if which not in (atlas, 'mesh'): continue
        sel = [o for o in objs if o.name in names]
        for o in sel:
            u = o.data.uv_layers.new(name='bake'); o.data.uv_layers.active = u
        only(sel[0], sel[1:])
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=.0008, area_weight=0, scale_to_bounds=False)
        bpy.ops.object.mode_set(mode='OBJECT')
        nm = bpy.data.materials.new('baked_' + atlas)
        for o in sel: o['atlas'] = nm.name
        if which == 'mesh': continue
        n = SIZE // 2 if atlas in ('out', 'far') else SIZE
        img = bpy.data.images.new(atlas, n, n, float_buffer=True)
        ms = {m for o in sel for m in o.data.materials}
        for m in ms:
            n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = img; m.node_tree.nodes.active = n
        # 併成一個物件再烘，只跑一次
        o = join(sel)
        only(o)
        bpy.ops.object.bake(type='COMBINED', margin=5, use_clear=True)
        save_png(img, os.path.join(out, ('caf' if NAME == 'cafeteria' else NAME) + f'_{atlas}.webp'))
        print('baked', atlas); return
    for o in objs:
        me = o.data; me.materials.clear(); me.materials.append(bpy.data.materials[o['atlas']])
        for p in me.polygons: p.material_index = 0
        me.uv_layers.remove(me.uv_layers['src'])
    only(objs[0], objs[1:])
    bpy.ops.export_scene.gltf(filepath=os.path.join(out, NAME + '.glb'), use_selection=True, export_animations=False, export_normals=False, export_materials='EXPORT')
    print('tris', {o.name: sum(len(p.vertices) - 2 for p in o.data.polygons) for o in objs})


if __name__ == '__main__':
    out, IMG, which = sys.argv[1], sys.argv[2], sys.argv[3]
    reset(); build(); light(); bake(out, int(sys.argv[4]) if len(sys.argv) > 4 else 96, which)
