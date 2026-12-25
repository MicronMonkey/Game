"""微光成炬 Q 版角色。用法：python characters.py <輸出資料夾> [角色...]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from toykit import *

H = Vector((0, 0, 1.42))   # 頭的中心
DARK = '#2b2430'
BONES = {  # 名稱: (位置, 上一層)。骨頭全部朝上，匯出後靜止角度都是 0，遊戲可直接設 rotation
    'torso': ((0, 0, .50), None), 'head': ((0, 0, 1.06), 'torso'),
    'armL': ((-.25, 0, .94), 'torso'), 'foreL': ((-.335, 0, .755), 'armL'),
    'armR': ((.25, 0, .94), 'torso'), 'foreR': ((.335, 0, .755), 'armR'),
    'legL': ((-.13, 0, .50), None), 'kneeL': ((-.13, 0, .28), 'legL'),
    'legR': ((.13, 0, .50), None), 'kneeR': ((.13, 0, .28), 'legR'),
}
CAST = {
    'hero': dict(skin='#f8cfa8', hair='tuft', hc='#6b4632', top='#3f7fc4', inner='#fff8ea', pants='#38446a', shoe='#ff8a4c', badge='#ffc93c', pack='#ff8a4c'),
    'an': dict(skin='#ffdcbe', hair='bun', hc='#9a5a38', top='#8fcbea', inner='#fffaf0', pants='#7a6aa8', shoe='#fff3df', badge='#ff8fa3', girl=1, brow=.12, slim=.93),
    'hao': dict(skin='#e9b184', hair='messy', hc='#4d4058', top='#ffb347', stripe='#fff3dc', pants='#4c6472', shoe='#5b4638', glasses='#3b3345', fat=1.13, badge='#3f7de0', collar='#fff3dc'),
    'mei': dict(skin='#f3c39b', hair='scarf', hc='#7a4a34', top='#f27d72', pants='#6b5647', shoe='#ffffff', apron='#fff8ea', girl=1, fat=1.1, scarf='#ffd45c'),
    'zhou': dict(skin='#eeb88d', hair='side', hc='#7d7686', top='#f4f1ea', vest='#6b7690', pants='#39405c', shoe='#4a332c', tie='#36a37b', brow=-.25, fat=1.05, stache=1),
    'lin': dict(skin='#ffdcbe', hair='curly', hc='#8a5a40', top='#a98be0', inner='#fff8ea', pants='#4c6472', shoe='#ffffff', badge='#57b6c9', hood='#9478cf', slim=.94, brow=.14),
    'wu': dict(skin='#d99b6c', hair='guard', hc='#d9dce0', top='#8fa07a', pants='#5b5f4c', shoe='#4a332c', cap='#5d7355', fat=1.12, stache=1, collar='#a6b78f', belt='#4a3a2c', brow=.12),
    'zhe': dict(skin='#f8cfa8', hair='beanie', hc='#6f5648', top='#5fae8d', inner='#fff8ea', pants='#4a4a5e', shoe='#ffc93c', cap='#ff8a5c', glasses='#3b3345', bags=1, slim=.95, brow=.1),
    'yun': dict(skin='#ffdcbe', hair='pony', hc='#a8603f', top='#ff9fb8', pants='#6b5a8a', shoe='#ffffff', scarf2='#ffd45c', girl=1, slim=.93),
    'chair': dict(skin='#eeb88d', hair='side', hc='#f3f1ea', top='#9fd0f2', vest='#33476b', pants='#39405c', shoe='#4a332c', fat=1.14, tie='#e8543f', brow=.05),
    'tychair': dict(skin='#c98a5c', hair='short', hc='#3a3440', top='#4f79a8', pants='#39405c', shoe='#fff6ea', glasses='#c8ccd4', collar='#ffffff', badge='#ffc93c', brow=-.08),
    'clerk': dict(skin='#ffdcbe', hair='pony', hc='#7a4a34', top='#ffffff', apron='#3fa878', pants='#54496b', shoe='#ffffff', girl=1, slim=.95, brow=.1),
    'auntie': dict(skin='#f3c39b', hair='curly', hc='#8f8a94', top='#ff9fb8', apron='#ffc93c', pants='#6b5647', shoe='#ffffff', girl=1, fat=1.12),
    'reporter': dict(skin='#ffdcbe', hair='bob', hc='#5a3a2c', top='#e8543f', inner='#ffffff', pants='#39405c', shoe='#4a332c', badge='#57b6c9', girl=1, slim=.94, brow=-.05),
    'cf': dict(skin='#ffdcbe', hair='bob', hc='#6a4538', top='#7fcfae', inner='#fffaf0', pants='#54496b', shoe='#fff3df', badge='#36a37b', girl=1, glasses='#a0563c', slim=.95),
    'cm': dict(skin='#d99b6c', hair='short', hc='#4a4254', top='#f27d72', pants='#39405c', shoe='#fff6ea', badge='#3f7de0', collar='#ffffff'),
}


def hair(k, c):
    """頭髮：先挖出臉的開口，再補瀏海融成一塊"""
    def shell(r=.445, low=-.16, open_z=-.13, w=.335):
        o = ell(H + Vector((0, .02, .015)), (r, r * .985, r * .97), seg=40)
        t = [ell(H + Vector((0, -.42, open_z)), (w, .36, .33), seg=32),
             rbox(H + Vector((0, -.5, low - .5)), (2, 1, 1), 0), rbox(H + Vector((0, .5, low - .66)), (2, 1.02, 1), 0, (.16, 0, 0))]
        return cut(o, *t)
    h = lambda x, y, z: H + Vector((x, y, z))
    P = []
    if k in ('short', 'tuft', 'side', 'messy'):
        P = [shell(low=-.10)] + [ell(H + Vector((s * .385, -.06, -.09)), (.045, .06, .10)) for s in (-1, 1)]
    if k == 'tuft':      # 主角：往上翹的一撮
        P += [ell(h(x, -.30, z), (.115, .10, .085), (0, r, 0)) for x, z, r in ((-.21, .20, -.5), (-.07, .255, -.2), (.08, .26, .25), (.215, .195, .6))]
        P += [cap(h(.02, -.05, .40), h(.13, -.08, .53), .075, .022), cap(h(-.05, 0, .40), h(-.05, .02, .50), .07, .025)]
    elif k == 'short':
        P += [ell(h(x * .11, -.29, .225 - abs(x) * .035), (.10, .11, .08)) for x in range(-2, 3)]
    elif k == 'messy':   # 志豪：睡醒沒梳
        P += [ell(h(-.19, -.29, .20), (.12, .1, .09), (0, -.5, 0)), ell(h(.02, -.33, .235), (.14, .09, .085), (0, .2, 0)), ell(h(.21, -.27, .2), (.12, .1, .09), (0, .6, 0))]
        for a, t, L in ((-1.1, .75, .17), (-.55, .4, .15), (.1, .25, .19), (.7, .45, .15), (1.25, .8, .16), (2.4, .55, .17), (-2.3, .6, .16)):
            d = Vector((math.sin(a) * math.sin(t), math.cos(a) * math.sin(t) * .8, math.cos(t)))
            P.append(cap(H + d * .38, H + d * (.42 + L * .75) + Vector((.04, 0, 0)), .082, .02))
    elif k == 'side':    # 周主任：油頭旁分
        P += [cap(h(-.22, -.24, .25), h(.16, -.29, .30), .085, .10), cap(h(-.1, -.1, .38), h(.24, -.17, .31), .10, .09), ell(h(.30, -.18, .18), (.085, .12, .12))]
    elif k == 'bun':     # 小安：丸子頭＋斜瀏海
        P = [shell(low=-.20), cap(h(-.27, -.27, .15), h(.10, -.33, .26), .072, .10), cap(h(.10, -.31, .28), h(.30, -.23, .11), .09, .055),
             cap(h(-.37, -.16, .0), h(-.375, -.17, -.21), .062, .03), cap(h(.37, -.16, .0), h(.375, -.17, -.21), .062, .03),
             ell(h(.0, .07, .50), (.185, .18, .165)), tor(h(0, .06, .505), .125, .055, (.35, .2, 0))]
    elif k == 'bob':
        P = [shell(r=.46, low=-.27)] + [cap(h(s * .36, -.05, .02), h(s * .345, -.10, -.24), .115, .09) for s in (-1, 1)] + [cap(h(-.23, -.30, .185), h(.23, -.30, .185), .085)]
    elif k == 'scarf':
        P = [shell(low=-.17), ell(h(-.15, -.31, .17), (.16, .08, .075), (0, -.4, 0)), ell(h(.15, -.31, .17), (.16, .08, .075), (0, .4, 0))]
    elif k == 'curly':
        P = [shell(low=-.10)]
        for i in range(26):
            a, q = i * 2.4, i / 26
            rr = .40 * math.sqrt(max(0, 1 - (q * .98) ** 2)); y = math.cos(a) * rr
            z = .02 + q * .42
            if y < -.22 and z < .17: z = .20
            P.append(ell(h(math.sin(a) * rr, y, z), .098))
    elif k in ('guard', 'beanie'):
        P = [shell(low=-.10)] + [ell(h(s * .385, -.05, -.07), (.045, .07, .10)) for s in (-1, 1)]
        if k == 'beanie': P += [ell(h(x, -.32, .16), (.10, .07, .075), (0, x * 2, 0)) for x in (-.18, -.02, .15)]
    elif k == 'pony':
        P = [shell(low=-.16), cap(h(-.28, -.26, .14), h(.06, -.34, .25), .07, .10), cap(h(.06, -.33, .26), h(.29, -.25, .13), .10, .06), cap(h(0, .40, .20), h(0, .60, .02), .10, .13), cap(h(0, .60, .02), h(.02, .56, -.26), .13, .03)]
    o = paint(blob(P, .014, 5, 2600), c['hc'], lambda v: 1.0 + .5 * sm(.12, .40, v.z - H.z) * sm(.4, -.3, v.y))
    out = [weights(o, lambda v: {'head': 1})]
    if k == 'bun':
        out.append(paint(tor(h(0, .055, .385), .10, .03, (.1, 0, 0)), '#ff8fa3'))
        out.append(paint(join([ell(h(.265, -.315, .20) + Vector((math.cos(a) * .036, 0, math.sin(a) * .036)), (.025, .018, .025), seg=10) for a in [i * math.tau / 5 for i in range(5)]]), '#ffc93c'))
    if k == 'pony':
        out.append(paint(tor(h(0, .42, .19), .085, .035, (math.pi / 2 - .5, 0, 0)), '#ffc93c'))
    if k == 'guard':     # 老吳：警衛帽
        out.append(paint(blob([cut(ell(h(0, .01, .17), (.455, .455, .33), seg=36), rbox(h(0, 0, -.34), (2, 2, 1), 0)), ell(h(0, 0, .38), (.47, .46, .12), (.10, 0, 0))], .014, 4, 1500), c['cap']))
        out.append(paint(tor(h(0, .0, .19), .445, .028, (.04, 0, 0), s=(1, 1, 1.6)), '#3f4f3a'))
        out.append(paint(blob([cut(ell(h(0, -.40, .165), (.33, .22, .035), (.16, 0, 0)), rbox(h(0, .12, .15), (2, .8, 1), 0))], .012, 3, 500), '#3b3345'))
        out.append(paint(ell(h(0, -.445, .295), (.065, .025, .065), seg=16), '#ffd45c'))
    if k == 'beanie':    # 阿哲：毛帽
        out.append(paint(blob([cut(ell(h(0, .04, .16), (.455, .455, .37), (-.12, 0, 0), seg=36), rbox(h(0, 0, -.32), (2, 2, 1), 0, (-.12, 0, 0)))], .014, 4, 1300), c['cap']))
        out.append(paint(tor(h(0, .03, .20), .445, .05, (-.12, 0, 0), s=(1, 1, 1.35)), '#ffb08a'))
        out.append(paint(ell(h(0, .09, .55), .088, seg=16), '#fff3dc'))
    if k == 'scarf':
        s = cut(ell(h(0, .03, .05), (.468, .46, .45), seg=36), ell(h(0, -.52, -.08), (.42, .36, .36)), rbox(h(0, 0, -.62), (2, 2, 1), 0))
        out.append(paint(blob([s, ell(h(0, .45, .02), (.1, .06, .08)), cap(h(-.03, .46, 0), h(-.14, .5, -.16), .05, .035), cap(h(.03, .46, 0), h(.13, .5, -.17), .05, .035)], .014, 3, 1700), c['scarf']))
        out.append(paint(join([ell(H + Vector((math.sin(a) * math.sin(t) * .47, -math.cos(a) * math.sin(t) * .455 + .03, .05 + math.cos(t) * .452)), .026, seg=8) for a, t in ((-.8, .75), (0, .55), (.8, .75), (-1.6, .9), (1.6, .9), (-1.4, .35), (1.4, .35), (2.5, .8), (-2.5, .8), (3.1, .4))]), '#ffffff'))
    return out


def body(c):
    fat = c.get('fat', c.get('slim', 1))
    out = []
    # 腿
    def leg_w(v):
        s = 'L' if v.x < 0 else 'R'
        k = sm(.34, .22, v.z)
        return {'leg' + s: 1 - k, 'knee' + s: k}
    out.append(weights(paint(ell((0, 0, .505), (.235 * fat, .20 * fat, .115)), c['pants']), lambda v: {'torso': 1}))
    for s in (-1, 1):
        o = blob([cap((s * .118, 0, .485), (s * .135, 0, .14), .118, .106), tor((s * .135, 0, .115), .092, .028)], .014, 4, 800)
        out.append(weights(paint(o, c['pants']), leg_w))
    for s in (-1, 1):   # 鞋
        b = 'knee' + 'LR'[s > 0]
        o = blob([ell((s * .14, -.055, .085), (.108, .175, .085)), ell((s * .14, .06, .10), (.092, .085, .085)), cut(ell((s * .14, -.05, .02), (.122, .19, .055)), rbox((s * .14, 0, -.10), (1, 1, .2), 0))], .012, 3, 600)
        out.append(weights(paint(o, c['shoe']), lambda v, b=b: {b: 1}))
        out.append(weights(paint(tor((s * .14, -.05, .032), .112, .02, s=(1, 1.52, 1)), '#ffffff'), lambda v, b=b: {b: 1}))
    # 上衣＋袖子
    def arm_w(v):
        s = 'L' if v.x < 0 else 'R'
        f = sm(.81, .70, v.z)
        return {'arm' + s: 1 - f, 'fore' + s: f}
    tw = lambda v: {'torso': 1}
    prof = [(0, .455), (.21, .455), (.262, .49), (.283, .58), (.272, .70), (.243, .82), (.205, .93), (.13, 1.01), (0, 1.03)]
    ry = .86 if fat < 1.08 else .95
    top = blob([lathe([(r * fat, z) for r, z in prof], seg=40, sy=ry)] + [ell((s * .165 * fat, 0, .925), (.10, .10, .085)) for s in (-1, 1)], .0145, 5, 1900)
    out.append(weights(paint(top, c['top']), tw))
    from mathutils.bvhtree import BVHTree
    tree = BVHTree.FromPolygons([v.co.copy() for v in top.data.vertices], [tuple(p.vertices) for p in top.data.polygons])
    def fy(z, d=0, x=0):   # 衣服正面在 (x,z) 的 y，再往外 d
        q = tree.ray_cast(Vector((x, -2, z)), Vector((0, 1, 0)))[0]
        return (q.y if q else -.12) - d
    if c.get('stripe'):
        for z0 in (.70, .80):
            R = [(.262 + (.80 - z) * .16) if z > .7 else .278 for z in (z0 - .024, z0, z0 + .024)]
            b = lathe([(rr * fat + .004, z) for rr, z in zip(R, (z0 - .024, z0, z0 + .024))], seg=48, sy=ry)
            q = b.modifiers.new('s', 'SOLIDIFY'); q.thickness = .012; apply_mods(b)
            out.append(weights(paint(b, c['stripe']), tw))
    for s in (-1, 1):
        o = blob([ell((s * .245 * fat, 0, .925), (.098, .098, .092)), cap((s * .25 * fat, 0, .92), (s * (.335 + .02 * fat), 0, .70), .090, .094), tor((s * (.341 + .02 * fat), 0, .69), .074, .024, (0, s * -.44, 0))], .0135, 4, 900)
        out.append(weights(paint(o, c['top']), arm_w))
    out.append(weights(paint(tor((0, 0, .468), .235 * fat, .026, s=(1, ry, 1)), c['top'], lambda v: .88), tw))
    # 手
    for s in (-1, 1):
        n = 'LR'[s > 0]
        x = .375 + .02 * fat
        o = blob([cap((s * (x - .03), 0, .69), (s * x, 0, .625), .058, .06), ell((s * (x + .008), -.005, .595), (.074, .078, .08)), cap((s * (x - .035), -.045, .61), (s * (x - .062), -.075, .60), .034, .03)], .011, 3, 500)
        out.append(weights(paint(o, c['skin']), lambda v, n=n: {'fore' + n: 1}))
    add = lambda o, col: out.append(weights(paint(o, col), tw))
    add(cap((0, 0, .96), (0, 0, 1.1), .092), c['skin'])
    if c.get('inner'):   # 外套裡的白 T
        P = [ell((0, fy(z, -.022), z), (w, .034, .05)) for z, w in [(.96 - i * .032, .092 - i * .0045) for i in range(15)]]
        add(blob(P, .012, 4, 600), c['inner'])
        add(tor((0, -.01, 1.0), .125, .036, (.12, 0, 0), s=(1.05, .95, 1)), c['top'])
    if c.get('collar'):
        for s in (-1, 1): add(rbox((s * .085, -.135, .985), (.15, .10, .035), .016, (.55, s * .5, s * .35)), c['collar'])
        for i in range(2): add(ell((0, fy(.88 - i * .08, .012), .88 - i * .08), (.014, .01, .014), seg=8), '#ffffff')
    if c.get('vest'):
        v = lathe([(r * fat * 1.045 + .004, z) for r, z in prof[1:6]] + [(.215 * fat, .93)], seg=36, sy=ry + .01)
        sd = v.modifiers.new('s', 'SOLIDIFY'); sd.thickness = .02; apply_mods(v)
        w = cut(v, rbox((0, -.36, .93), (.24, .5, .26), 0, (0, math.pi / 4, 0)), *[ell((s * .33 * fat, 0, .85), (.115, .16, .19)) for s in (-1, 1)])
        add(blob([w], .0125, 3, 1500), c['vest'])
        for i in range(3): add(ell((0, fy(.72 - i * .075, .03), .72 - i * .075), (.017, .012, .017), seg=8), '#ffd45c')
        for s in (-1, 1): add(rbox((s * .075, -.15, .985), (.13, .09, .032), .014, (.55, s * .5, s * .35)), '#ffffff')
    if c.get('tie'):
        add(ell((0, fy(.94, -.02), .945), (.036, .03, .034), seg=12), c['tie'])
        add(blob([rbox((0, fy(.86, .012), .86), (.062, .03, .15), .013, (.2, 0, 0)), rbox((0, fy(.80, .022), .80), (.078, .026, .05), .012, (.2, .785, 0))], .008, 2, 260), c['tie'])
    if c.get('badge'):
        for s in (-1, 1): add(cap((s * .108, fy(.955, .008, s * .108), .955), (s * .06, fy(.85, .014, s * .06), .85), .0135, seg=8), c['badge']), add(cap((s * .06, fy(.85, .014, s * .06), .85), (s * .016, fy(.74, .016), .735), .0135, seg=8), c['badge'])
        add(rbox((0, fy(.68, .030), .655), (.125, .02, .155), .018, (.08, 0, 0)), '#ffffff')
        add(rbox((0, fy(.68, .042), .715), (.125, .012, .032), .006, (.08, 0, 0)), c['badge'])
        add(ell((0, fy(.68, .043), .668), (.026, .007, .028), seg=10), c['skin'])
        add(rbox((0, fy(.68, .043), .612), (.075, .008, .014), .003, (.08, 0, 0)), '#9aa3b5')
    if c.get('pack'):
        P = [rbox((0, .315, .73), (.42, .22, .44), .09), rbox((0, .43, .64), (.30, .09, .20), .045)]
        add(blob(P, .014, 3, 900), c['pack'])
        add(rbox((0, .33, .90), (.40, .23, .13), .055), '#e4633f')
        add(tor((0, .30, .975), .055, .016, (0, math.pi / 2, 0), arc=math.pi, a0=math.pi / 2), '#8a3b28')
        add(rbox((0, .452, .855), (.07, .02, .05), .01), '#ffd45c')
        add(cap((.255, .30, .56), (.255, .30, .74), .058, seg=16), '#9fe0f0')
        add(cap((.255, .30, .775), (.255, .30, .795), .036, seg=12), '#ffffff')
        for s in (-1, 1):
            pts = [(s * .16, .23, .94), (s * .17, .10, 1.005), (s * .175, -.06, .985), (s * .18, -.165, .90), (s * .19, -.215, .78), (s * .205, -.205, .66)]
            add(blob([cap(a, b, .034, seg=12) for a, b in zip(pts, pts[1:])], .011, 3, 360), '#e4633f')
    if c.get('hood'):
        add(blob([tor((0, .10, .985), .185, .075, (-.35, 0, 0), s=(1.05, 1, 1)), ell((0, .235, .93), (.17, .09, .13))], .013, 4, 900), c['hood'])
        for s in (-1, 1): add(cap((s * .06, fy(.93, .018, s * .06), .93), (s * .065, fy(.80, .02, s * .065), .80), .010, seg=8), '#ffffff')
    if c.get('scarf2'):
        add(blob([tor((0, -.01, 1.01), .155, .062, (.1, 0, 0)), cap((.07, -.17, .98), (.10, fy(.80, .02, .10), .80), .052, .042)], .012, 4, 800), c['scarf2'])
    if c.get('belt'):
        add(tor((0, 0, .535), .283 * fat, .026, s=(1, .95, 1)), c['belt']); add(rbox((0, fy(.54, .025), .535), (.085, .03, .06), .012), '#ffd45c')
        add(rbox((.12, fy(.84, .012, .12), .84), (.10, .02, .075), .01, (.25, 0, .2)), '#ffd45c')
    if c.get('apron'):
        q = lathe([(r * fat * 1.06 + .006, z) for r, z in prof[1:6]], seg=36, sy=ry + .03)
        sd = q.modifiers.new('s', 'SOLIDIFY'); sd.thickness = .018; apply_mods(q)
        add(blob([cut(q, rbox((0, .36, .7), (1, .6, 1), 0)), rbox((0, fy(.55, .045), .47), (.42, .035, .24), .017, (-.05, 0, 0))], .0125, 3, 1300), tuple(x * 1.45 for x in lin(c['apron'])))
        add(rbox((0, fy(.56, .055), .58), (.19, .02, .10), .02), '#ffd45c')
        for s in (-1, 1): add(cap((s * .12, -.14, .975), (s * .15, fy(.82, .0), .83), .017, seg=8), c['apron'])
    return out


def head(c):
    hw = lambda v: {'head': 1}
    P = [ell(H, (.41, .39, .385), seg=40), ell(H + Vector((0, -.035, -.13)), (.345, .315, .245), seg=32)]   # 下臉頰鼓鼓的
    P += [ell(H + Vector((s * .405, .015, -.055)), (.055, .07, .088)) for s in (-1, 1)]
    P += [ell(H + Vector((0, -.392, -.075)), (.036, .03, .03), seg=14)]
    skull = weights(paint(blob(P, .0145, 5, 2600), c['skin']), hw)
    return [skull] + [o if o.vertex_groups else weights(o, hw) for o in hair(c['hair'], c)]


def surf(x, z):
    """臉表面 y（相對頭中心）"""
    a = 1 - (x / .41) ** 2 - (z / .385) ** 2
    y1 = -.39 * math.sqrt(max(0, a))
    b = 1 - (x / .345) ** 2 - ((z + .13) / .245) ** 2
    return min(y1, -.035 - .315 * math.sqrt(max(0, b)))


def face(c):
    """五官各自獨立，遊戲用來切換表情。回傳 {節點名: 物件}"""
    F = {}
    at = lambda x, z, d=0: H + Vector((x, surf(x, z) - d, z))
    ez, ex = -.005, .152
    for s in (-1, 1):
        n = 'LR'[s > 0]
        # 睜眼：深色橢圓＋兩顆亮點
        e = [paint(ell(at(s * ex, ez, -.006), (.047, .024, .066), (0, 0, s * .36), 20), DARK),
             paint(ell(at(s * ex + .017, ez + .026, .013), (.0165, .009, .019), seg=10), '#ffffff'),
             paint(ell(at(s * ex - .016, ez - .028, .012), (.009, .006, .010), seg=8), '#d8c8ff')]
        if c.get('girl'):
            e.append(paint(join([cap(at(s * (ex + .040), ez + .038, .004), at(s * (ex + .072), ez + .060, .0), .0085, .005, 8), cap(at(s * (ex + .046), ez + .018, .004), at(s * (ex + .078), ez + .030, .0), .0085, .005, 8)]), DARK))
        F['eye' + n] = join(e)
        F['eyeHappy' + n] = paint(tor(at(s * ex, ez - .02, .004), .048, .0125, (math.pi / 2, 0, s * .36), arc=math.pi, a0=0), DARK)
        F['eyeShut' + n] = paint(tor(at(s * ex, ez + .018, .004), .048, .0125, (math.pi / 2, 0, s * .36), arc=math.pi, a0=math.pi), DARK)
        F['brow' + n] = paint(cap(at(s * (ex - .045), .115, .008), at(s * (ex + .05), .115 - (c.get('brow', .05)) * .1, .008), .0155, .012, 10), c['hc'])
        F['blush' + n] = paint(ell(at(s * .245, -.105, -.012), (.052, .016, .034), (0, 0, s * .75), 14), '#f58f7e')
    mz = -.150
    up = (math.pi / 2, 0, 0)
    F['mouthSmile'] = paint(tor(at(0, mz + .022, .002), .043, .0115, up, arc=math.pi * .9, a0=math.pi * 1.05), '#7d2b32')
    F['mouthWorry'] = paint(tor(at(0, mz - .035, .004), .038, .0115, up, arc=math.pi * .8, a0=math.pi * .1), '#7d2b32')
    F['mouthFlat'] = paint(cap(at(-.032, mz, .002), at(.032, mz, .002), .0115, seg=8), '#7d2b32')
    F['mouthO'] = paint(ell(at(0, mz - .005, -.008), (.034, .02, .042), seg=16), '#7d2b32')
    g = cut(ell(at(0, mz + .02, -.012), (.078, .03, .085), seg=24), rbox(at(0, mz + .12, 0), (.4, .4, .2), 0))
    F['mouthBig'] = join([paint(g, '#7d2b32'), paint(ell(at(0, mz - .043, .008), (.042, .014, .024), seg=12), '#ff8f8a'), paint(rbox(at(0, mz + .006, .010), (.098, .03, .024), .008), '#ffffff')])
    if c.get('bags'):    # 熬夜黑眼圈
        F['blushBagL'], F['blushBagR'] = [paint(tor(at(s * ex, ez - .015, .001), .060, .010, (math.pi / 2, 0, s * .36), arc=math.pi * .7, a0=math.pi * 1.15), '#b98aa0') for s in (-1, 1)]
    if c.get('glasses'):
        P = [tor(at(s * ex, ez, .038), .092, .0145, (math.pi / 2, 0, s * .22), s=(1.05, .95, 1)) for s in (-1, 1)]
        P += [cap(at(-.062, .012, .044), at(.062, .012, .044), .012, seg=8)] + [cap(at(s * (ex + .095), .01, .03), H + Vector((s * .425, -.02, .01)), .0125, seg=8) for s in (-1, 1)]
        F['glasses'] = paint(join(P), c['glasses'])
    if c.get('stache'):
        F['stache'] = paint(blob([cap(at(0, -.108, .012), at(s * .075, -.122, .002), .021, .01) for s in (-1, 1)], .006, 2, 260), c['hc'])
    return F


def build(name, out):
    reset()
    c = CAST[name]
    parts = body(c) + head(c)
    F = face(c)
    bake_ao(parts, .30, lo=.66)
    skin = join(parts)
    d = skin.modifiers.new('d', 'DECIMATE'); d.ratio = .46; vg = [g.name for g in skin.vertex_groups]; only(skin); bpy.ops.object.modifier_apply(modifier='d')
    for o in F.values():
        if sum(len(p.vertices) - 2 for p in o.data.polygons) > 260: d = o.modifiers.new('d', 'DECIMATE'); d.ratio = .5; only(o); bpy.ops.object.modifier_apply(modifier='d')
    skin.name = 'body'
    # 骨架
    ad = bpy.data.armatures.new('rig')
    rig = bpy.data.objects.new('rig', ad)
    bpy.context.scene.collection.objects.link(rig)
    only(rig)
    bpy.ops.object.mode_set(mode='EDIT')
    for b, (p, par) in BONES.items():
        e = ad.edit_bones.new(b)
        e.head = p
        e.tail = Vector(p) + Vector((0, 0, .1))
        e.roll = 0
        if par: e.parent = ad.edit_bones[par]
    bpy.ops.object.mode_set(mode='OBJECT')
    skin.parent = rig
    skin.modifiers.new('a', 'ARMATURE').object = rig
    gl = mat('gloss', .22)
    for n, o in F.items():
        o.name = n
        # 原點放在自己的中心，眨眼縮放才對
        ctr = sum((v.co for v in o.data.vertices), Vector()) / len(o.data.vertices)
        o.data.transform(Matrix.Translation(-ctr))
        o.data.materials.clear()
        o.data.materials.append(gl if n.startswith('eye') or n == 'glasses' else mat('toy'))
        o.parent = rig
        o.parent_type = 'BONE'
        o.parent_bone = 'head'
        o.matrix_world = Matrix.Translation(ctr)
    bpy.context.view_layer.update()
    tris = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in [skin, *F.values()])
    p = os.path.join(out, name + '.glb')
    bpy.ops.export_scene.gltf(filepath=p, export_vertex_color='ACTIVE', export_animations=False, export_yup=True, export_skins=True, export_all_influences=False)
    print('OK', name, tris, os.path.getsize(p) // 1024, 'KB')


if __name__ == '__main__':
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    for n in sys.argv[2:] or CAST: build(n, out)
