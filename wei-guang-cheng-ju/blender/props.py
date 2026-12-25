"""會動的道具：交通車、小汽車、探索用的小燈。用法：python props.py <輸出資料夾> <招牌圖資料夾>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from toykit import *

out = sys.argv[1]
def save(name, parts, ao=.6, lo=.62):
    for o in parts:
        if not o.data.color_attributes.get('Col'): raise SystemExit('no colour')
    bake_ao(parts, ao, lo); o = join(parts); o.name = name; o.data.materials.clear(); o.data.materials.append(mat('toy')); only(o)
    bpy.ops.export_scene.gltf(filepath=os.path.join(out, name + '.glb'), use_selection=True, export_vertex_color='ACTIVE', export_animations=False); print('OK', name, sum(len(p.vertices) - 2 for p in o.data.polygons))

# 交通車：車頭朝 +x，長 7.4
reset(); p = []
a = lambda o, c: p.append(paint(o, c)) or o
a(blob([rbox((0, 0, 1.45), (7.4, 2.3, 2.3), .34)], .06, 4, 1500), '#ffc93c'); a(rbox((0, 0, .72), (7.44, 2.34, .5), .12), '#ff7a59'); a(rbox((0, 0, 2.62), (6.6, 1.9, .14), .06), '#fff6e6')
for s in (-1, 1):
    for i in range(5): a(rbox((-2.7 + i * 1.12, s * 1.15, 1.75), (.92, .08, .82), .035), '#bfe8f4'); a(rbox((-2.7 + i * 1.12, s * 1.145, 1.75), (1.0, .06, .9), .04), '#ffffff')
    for x in (-2.3, 2.3): a(tor((x, s * 1.02, .44), .30, .15, (math.pi / 2, 0, 0), seg=22, rs=10), '#3b3345'); a(ell((x, s * 1.12, .44), (.2, .07, .2), seg=16), '#dfe5ea')
    a(ell((3.68, s * .8, .78), (.07, .17, .15), seg=14), '#fff6cf'); a(ell((-3.68, s * .8, .78), (.06, .14, .12), seg=14), '#ff5d4d')
a(rbox((3.66, 0, 1.72), (.10, 1.9, .95), .05), '#bfe8f4'); a(rbox((3.70, 0, 2.36), (.08, 1.5, .26), .04), '#3b3345'); a(rbox((2.95, -1.16, 1.3), (.95, .07, 1.7), .04), '#ffffff'); a(rbox((2.95, -1.19, 1.4), (.78, .05, 1.35), .03), '#bfe8f4')
save('bus', p)
# 小汽車
reset(); p = []
a(blob([rbox((0, 0, .58), (3.1, 1.5, .62), .22), rbox((-.15, 0, 1.08), (1.75, 1.34, .66), .26)], .05, 4, 1200), '#57b6c9')
for s in (-1, 1):
    a(rbox((-.15, s * .64, 1.12), (1.3, .08, .40), .04), '#d8f2fa')
    for x in (-.95, .95): a(tor((x, s * .68, .32), .2, .12, (math.pi / 2, 0, 0), seg=18, rs=8), '#3b3345'); a(ell((x, s * .76, .32), (.14, .05, .14), seg=14), '#dfe5ea')
    a(ell((1.53, s * .5, .62), (.05, .13, .11), seg=12), '#fff6cf'); a(ell((-1.53, s * .5, .62), (.05, .12, .1), seg=12), '#ff5d4d')
a(rbox((.72, 0, 1.12), (.10, 1.05, .40), .04, (0, .5, 0)), '#d8f2fa'); a(rbox((-1.0, 0, 1.12), (.10, 1.05, .38), .04, (0, -.5, 0)), '#d8f2fa')
save('car', p)
# 小燈：提燈造型，燈芯另外由程式點亮
reset(); p = []
a(lathe([(0, 0), (.20, 0), (.21, .03), (.17, .07), (0, .08)], seg=24), '#8a5a3c'); a(lathe([(0, .52), (.12, .60), (.20, .50), (.21, .46), (0, .46)], seg=24), '#8a5a3c'); a(tor((0, 0, .70), .085, .017, (math.pi / 2, 0, 0), seg=18, rs=6), '#c98a52')
for i in range(6): t = i / 6 * math.tau; a(cap((math.cos(t) * .175, math.sin(t) * .175, .06), (math.cos(t) * .175, math.sin(t) * .175, .47), .014, seg=6), '#c98a52')
save('lantern', p)
# ---- 夜班衝刺的路障與委託書 ----
reset(); p = []
a(lathe([(0, 0), (.24, 0), (.24, .05), (0, .06)], seg=4), '#e4572e'); a(lathe([(.17, .05), (.035, .62), (0, .63)], seg=20), '#ff7a3c'); a(lathe([(.128, .22), (.098, .34), (.09, .34), (.12, .22)], seg=20), '#ffffff'); a(lathe([(.075, .43), (.053, .52), (.045, .52), (.068, .43)], seg=20), '#ffffff')
save('cone', p)
reset(); p = []
a(rbox((0, 0, .48), (.08, .92, .24), .03), '#ffc93c'); [a(rbox((-.045, -.36 + i * .24, .48), (.02, .10, .24), .004, (.5, 0, 0)), '#43283a') for i in range(4)]; [a(cap((q * .12, s * .36, .02), (0, s * .36, .58), .026, seg=8), '#ffffff') for q in (-1, 1) for s in (-1, 1)]; a(ell((0, .40, .66), .065), '#ff5d4d')
save('barrier', p)
reset(); p = []
[a(rbox(c, s, .03, (0, 0, r)), k) for c, s, r, k in (((0, -.18, .27), (.56, .5, .54), .1, '#d9a066'), ((.02, .30, .22), (.46, .42, .44), -.15, '#c98a52'), ((0, -.05, .76), (.50, .46, .42), .25, '#e8b27a'), ((.02, .02, 1.12), (.36, .36, .30), -.2, '#d9a066'))]; [a(rbox(c, s, .004, (0, 0, r)), '#fff3dc') for c, s, r in (((0, -.18, .545), (.57, .1, .012), .1), ((0, -.05, .975), (.51, .09, .012), .25))]
save('boxes', p)
reset(); p = []
a(blob([rbox((0, .26, .42), (.30, .24, .66), .09), rbox((0, -.10, .28), (.28, .5, .1), .04), rbox((0, -.42, .60), (.32, .60, .14), .06, (.18, 0, 0))], .018, 3, 520), '#57b6c9'); a(rbox((0, -.28, .70), (.25, .56, .09), .04), '#4a3a34'); a(cap((-.25, .40, .96), (.25, .40, .96), .024, seg=8), '#3b3345'); a(ell((0, .50, .78), (.08, .05, .08), seg=14), '#fff6cf')
for y in (.48, -.50): a(tor((0, y, .22), .155, .07, (0, math.pi / 2, 0), seg=18, rs=8), '#3b3345'); a(ell((0, y, .22), (.05, .09, .09), seg=12), '#dfe5ea')
save('scooter', p)
reset(); p = []
a(rbox((0, 0, .30), (.42, .035, .56), .012), '#ffffff'); a(rbox((0, -.02, .50), (.30, .01, .06), .004), '#ff7a59'); [a(rbox((0, -.02, .38 - i * .075), (.30 - (i == 2) * .1, .01, .022), .003), '#b9c0d0') for i in range(3)]; a(ell((.10, -.022, .10), (.055, .008, .055), seg=14), '#ff5d4d')
save('sheet', p)
