"""立體標題字「微光成炬」＋火苗。用法：python title.py <輸出資料夾> <NotoSansCJK-Black.ttc>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from toykit import *
from fontTools.ttLib import TTCollection
from fontTools import subset

out, ttc = sys.argv[1:3]
f = [x for x in TTCollection(ttc).fonts if 'TC' in x['name'].getDebugName(1)][0]
s = subset.Subsetter(); s.populate(text='微光成炬'); s.subset(f); fp = os.path.join(out, '_title.otf'); f.save(fp)
reset()
font = bpy.data.fonts.load(fp)


def glyph(ch, offset, depth, bevel, y, res=3):
    c = bpy.data.curves.new('t', 'FONT'); c.body = ch; c.font = font; c.size = 1; c.offset = offset; c.extrude = depth; c.bevel_depth = bevel; c.bevel_resolution = 2; c.resolution_u = res
    c.align_x = 'CENTER'
    o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o); only(o); bpy.ops.object.convert(target='MESH'); o = bpy.context.object
    o.data.transform(Matrix.Translation((0, y, -.38)) @ Matrix.Rotation(math.pi / 2, 4, 'X'))
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0004); bm.to_mesh(o.data); bm.free()
    return o


res = []
for i, (ch, top, bot) in enumerate((('微', '#fff6d8', '#ffc93c'), ('光', '#fff6d8', '#ffc93c'), ('成', '#ffe07a', '#ff9d3c'), ('炬', '#ffd45c', '#ff6a4d'))):
    a, b = lin(top), lin(bot)
    back = glyph(ch, .030, .07, .026, .07); paint(back, '#43283a')
    front = glyph(ch, 0, .07, .016, -.055)
    paint(front, '#ffffff'); ca = front.data.color_attributes['Col']
    n = front.data
    side = [0] * len(n.vertices)
    for p in n.polygons:
        if abs(p.normal.y) < .5:
            for v in p.vertices: side[v] = 1
    for v in n.vertices:
        k = sm(-.40, .46, v.co.z); d = .80 if side[v.index] and v.co.y > -.10 else 1
        ca.data[v.index].color = tuple((b[q] * (1 - k) + a[q] * k) * d for q in range(3)) + (1,)
    for o in (back, front):
        for p in o.data.polygons: p.use_smooth = False
    o = join([back, front]); o.name = f'c{i}'; o.data.materials.clear(); o.data.materials.append(mat('toy')); res.append(o)
# 火苗
def flame(k, col, y):
    return paint(blob([ell((0, y, .02), (.17 * k, .09 * k, .17 * k)), cap((0, y, .08 * k), (.035 * k, y, .40 * k), .12 * k, .012), cap((-.09 * k, y, .06 * k), (-.13 * k, y, .25 * k), .07 * k, .01), cap((.10 * k, y, .05 * k), (.15 * k, y, .20 * k), .06 * k, .01)], .012, 4, 700), col)
o = join([flame(1.16, '#43283a', .05), flame(1, '#ff6a4d', 0), flame(.68, '#ffb23c', -.05), flame(.38, '#fff3b0', -.09)]); o.name = 'flame'; o.data.materials.clear(); o.data.materials.append(mat('toy')); res.append(o)
only(res[0], res[1:])
bpy.ops.export_scene.gltf(filepath=os.path.join(out, 'title.glb'), use_selection=True, export_vertex_color='ACTIVE', export_animations=False)
os.remove(fp); print('OK', [len(o.data.polygons) for o in res], os.path.getsize(os.path.join(out, 'title.glb')) // 1024, 'KB')
