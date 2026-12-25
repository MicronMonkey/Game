"""共用工具：用 Blender 做「黏土公仔」零件。座標：Z 向上、角色面向 -Y（匯出後是 three.js 的 +Z）。"""
import bpy, bmesh, math
from mathutils import Vector, Matrix, Quaternion, Euler


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def lin(h):
    """#rrggbb -> 線性色"""
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c)


def link(name, bm):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    return o


def only(o, more=()):
    bpy.ops.object.select_all(action='DESELECT')
    for q in (o, *more):
        q.select_set(True)
    bpy.context.view_layer.objects.active = o


def apply_mods(o):
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    o.modifiers.clear()
    o.data = me


def join(objs):
    only(objs[0], objs[1:])
    if len(objs) > 1:
        bpy.ops.object.join()
    return objs[0]


# ---- 基本形 ----
def ell(loc, s, rot=(0, 0, 0), seg=24):
    """橢球；s = 半徑（數字或三軸）"""
    s = (s, s, s) if isinstance(s, (int, float)) else s
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=max(6, seg * 2 // 3), radius=1)
    bm.transform(Matrix.Translation(loc) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Diagonal((*s, 1)))
    return link('p', bm)


def cap(a, b, r0, r1=None, seg=20):
    """膠囊，兩端半徑可不同"""
    r1 = r0 if r1 is None else r1
    a, b = Vector(a), Vector(b)
    d = b - a
    L = d.length
    q = Vector((0, 0, 1)).rotation_difference(d) if L > 1e-6 else Quaternion()
    prof = [(r0 * math.sin(i / 6 * math.pi / 2), -r0 * math.cos(i / 6 * math.pi / 2)) for i in range(7)]
    prof += [(r1 * math.cos(i / 6 * math.pi / 2), L + r1 * math.sin(i / 6 * math.pi / 2)) for i in range(7)]
    return lathe(prof, Matrix.Translation(a) @ q.to_matrix().to_4x4(), seg)


def lathe(prof, mtx=None, seg=32, sy=1.0):
    """旋轉體 prof=[(半徑,高)]"""
    bm = bmesh.new()
    rings = []
    for r, z in prof:
        if r < 1e-4:
            rings.append([bm.verts.new((0, 0, z))])
        else:
            rings.append([bm.verts.new((r * math.cos(i / seg * math.tau), r * sy * math.sin(i / seg * math.tau), z)) for i in range(seg)])
    for A, B in zip(rings, rings[1:]):
        for i in range(seg):
            j = (i + 1) % seg
            f = [A[i % len(A)], A[j % len(A)], B[j % len(B)], B[i % len(B)]]
            u = list(dict.fromkeys(f))
            if len(u) > 2:
                bm.faces.new(u)
    if mtx is not None:
        bm.transform(mtx)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return link('p', bm)


def rbox(loc, size, r=.02, rot=(0, 0, 0), seg=3):
    """圓角盒；size = 全長"""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bm.transform(Matrix.Diagonal((*size, 1)))
    r = min(r, min(size) * .49)
    if r > 0:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=r, segments=seg, profile=.5, affect='EDGES')
    bm.transform(Matrix.Translation(loc) @ Euler(rot).to_matrix().to_4x4())
    return link('p', bm)


def tor(loc, R, r, rot=(0, 0, 0), s=(1, 1, 1), arc=math.tau, a0=0, seg=28, rs=8):
    """圓環或圓弧（在 XY 平面），弧的兩端是圓頭"""
    bm = bmesh.new()
    full = arc > math.tau - 1e-3
    n = seg if full else seg + 1
    rings = []
    for i in range(n):
        a = a0 + arc * i / seg
        c = Vector((math.cos(a), math.sin(a), 0))
        rings.append([bm.verts.new(c * (R + r * math.cos(t / rs * math.tau)) + Vector((0, 0, r * math.sin(t / rs * math.tau)))) for t in range(rs)])
    for i in range(n if full else n - 1):
        A, B = rings[i], rings[(i + 1) % n]
        for t in range(rs):
            bm.faces.new((A[t], A[(t + 1) % rs], B[(t + 1) % rs], B[t]))
    if not full:
        for i in (0, -1):
            a = a0 + (arc if i else 0)
            bmesh.ops.create_uvsphere(bm, u_segments=rs, v_segments=6, radius=r, matrix=Matrix.Translation((math.cos(a) * R, math.sin(a) * R, 0)))
    bm.transform(Matrix.Translation(loc) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Diagonal((*s, 1)))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return link('p', bm)


def cut(o, *tools):
    for t in tools:
        m = o.modifiers.new('b', 'BOOLEAN')
        m.operation = 'DIFFERENCE'
        m.solver = 'EXACT'
        m.object = t
    apply_mods(o)
    for t in tools:
        bpy.data.objects.remove(t)
    return o


def blob(parts, voxel=.016, smooth=6, tris=1500, fac=.5):
    """把零件融成一整塊圓潤的黏土"""
    o = join(parts)
    m = o.modifiers.new('r', 'REMESH')
    m.mode = 'VOXEL'
    m.voxel_size = voxel
    if smooth:
        s = o.modifiers.new('s', 'SMOOTH')
        s.factor = fac
        s.iterations = smooth
    apply_mods(o)
    n = sum(len(p.vertices) - 2 for p in o.data.polygons)
    if n > tris:
        d = o.modifiers.new('d', 'DECIMATE')
        d.ratio = tris / n
        apply_mods(o)
    bm = bmesh.new(); bm.from_mesh(o.data)          # 法線一律朝外，薄片才不會變黑
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
    return o


def paint(o, col, shade=None):
    """整個物件塗一個顏色；shade(co)->倍率 可做漸層"""
    me = o.data
    a = me.color_attributes.get('Col') or me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    c = lin(col) if isinstance(col, str) else col
    for i, v in enumerate(me.vertices):
        k = shade(v.co) if shade else 1
        a.data[i].color = (c[0] * k, c[1] * k, c[2] * k, 1)
    me.color_attributes.active_color = a
    for p in me.polygons:
        p.use_smooth = True
    return o


def weights(o, fn):
    """fn(co)->{骨頭:權重}"""
    for v in o.data.vertices:
        for b, w in fn(v.co).items():
            if w > .001:
                g = o.vertex_groups.get(b) or o.vertex_groups.new(name=b)
                g.add([v.index], w, 'REPLACE')
    return o


def sm(a, b, x):
    t = max(0, min(1, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


def bake_ao(objs, dist=.35, lo=.45, tint=(.80, .55, .50), samples=48):
    """AO 烤進頂點色，暗處偏暖，像燈光穿過黏土"""
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.samples = samples
    if sc.world is None:
        sc.world = bpy.data.worlds.new('w')
    sc.world.light_settings.distance = dist
    base = {}
    for o in objs:
        me = o.data
        base[o] = [tuple(d.color) for d in me.color_attributes['Col'].data]
        a = me.color_attributes.new('AO', 'FLOAT_COLOR', 'POINT')
        me.color_attributes.active_color = a
        if not me.materials:
            me.materials.append(mat('toy'))
    only(objs[0], objs[1:])
    bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
    for o in objs:
        me = o.data
        ao = [d.color[0] for d in me.color_attributes['AO'].data]
        # 抹平烘焙雜點
        nb = [[] for _ in me.vertices]
        for e in me.edges:
            i, j = e.vertices
            nb[i].append(j)
            nb[j].append(i)
        for _ in range(2):
            ao = [(ao[i] + sum(ao[j] for j in n)) / (1 + len(n)) if n else ao[i] for i, n in enumerate(nb)]
        me.color_attributes.remove(me.color_attributes['AO'])
        c = me.color_attributes['Col']
        for i, b in enumerate(base[o]):
            k = sm(0, .95, ao[i])
            c.data[i].color = tuple(b[q] * ((lo * tint[q] / .8) * (1 - k) + k) for q in range(3)) + (1,)
        me.color_attributes.active_color = c


_m = {}


def mat(name, rough=.6, color=None, emit=0):
    m = bpy.data.materials.get(name)
    if m:
        return m
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Roughness'].default_value = rough
    if color:
        b.inputs['Base Color'].default_value = (*lin(color), 1)
        if emit:
            b.inputs['Emission Color'].default_value = (*lin(color), 1)
            b.inputs['Emission Strength'].default_value = emit
    else:
        n = m.node_tree.nodes.new('ShaderNodeVertexColor')
        n.layer_name = 'Col'
        m.node_tree.links.new(n.outputs['Color'], b.inputs['Base Color'])
    return m
