"""Escenas fotorrealistas (Blender/Cycles en CPU) para 2026-12-04-ultraprocesados-cerebro-3d.
Uso: python3 r3d_ultraprocesados.py -- <plano> <n_fotogramas> <lista|all> <muestras> <escala>
Cada plano se anima con t de 0 a 1 a lo largo de n fotogramas (renderizados a 15 fps).
Salida: $OUT/<plano>/fNNNN.jpg (salta los que ya existen).
"""
import bpy, bmesh, sys, math, os, time, random
from mathutils import Vector, noise

args = sys.argv[sys.argv.index('--') + 1:]
PLANO = args[0]; N = int(args[1])
FR = list(range(N)) if args[2] == 'all' else [int(x) for x in args[2].split(',')]
SAMPLES = int(args[3]); ESC = float(args[4])
OUT = os.path.join(os.environ.get('OUT', 'out'), PLANO); os.makedirs(OUT, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.resolution_x = 1080; sc.render.resolution_y = 1920; sc.render.resolution_percentage = int(ESC * 100)
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SAMPLES
sc.cycles.use_denoising = True; sc.cycles.use_adaptive_sampling = True
sc.cycles.max_bounces = 6; sc.cycles.transmission_bounces = 6; sc.cycles.glossy_bounces = 3; sc.cycles.diffuse_bounces = 2
sc.render.use_persistent_data = True
sc.view_settings.view_transform = 'AgX'
try: sc.view_settings.look = 'AgX - Medium High Contrast'
except Exception: pass
if os.environ.get('FRANJA'):  # solo la mitad central (para pantalla dividida): 1080x960
    sc.render.use_border = True; sc.render.use_crop_to_border = True
    sc.render.border_min_x = 0; sc.render.border_max_x = 1; sc.render.border_min_y = 0.25; sc.render.border_max_y = 0.75
sc.render.image_settings.file_format = 'JPEG'; sc.render.image_settings.quality = 92
random.seed(7)

def ss(a, b, x):
    t = max(0.0, min(1.0, (x - a) / (b - a))); return t * t * (3 - 2 * t)
def lerp(a, b, t): return a + (b - a) * t
def V(*a): return Vector(a)

# ---------------- materiales ----------------
def mat(nombre, color, rough=0.5, metal=0.0, sss=0.0, coat=0.0, transm=0.0, ior=1.45, emis=None, bump=0.0, bscale=30.0):
    m = bpy.data.materials.new(nombre); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if sss: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (0.6, 0.25, 0.15); b.inputs['Subsurface Scale'].default_value = 0.05
    if coat: b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = 0.15
    if transm: b.inputs['Transmission Weight'].default_value = transm; b.inputs['IOR'].default_value = ior
    if emis: b.inputs['Emission Color'].default_value = (*emis[0], 1); b.inputs['Emission Strength'].default_value = emis[1]
    if bump:
        tx = nt.nodes.new('ShaderNodeTexNoise'); tx.inputs['Scale'].default_value = bscale; tx.inputs['Detail'].default_value = 8
        bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump
        nt.links.new(tx.outputs['Fac'], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], b.inputs['Normal'])
    return m

def put(obj, m):
    obj.data.materials.clear(); obj.data.materials.append(m); return obj

def link(me, nombre, loc=(0, 0, 0), smooth=True):
    o = bpy.data.objects.new(nombre, me); sc.collection.objects.link(o); o.location = loc
    if smooth:
        for p in me.polygons: p.use_smooth = True
    return o

def ico(r=1, sub=4):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r); return bm

def cyl(r1, r2, h, seg=48, cap=True):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=cap, segments=seg, radius1=r1, radius2=r2, depth=h); return bm

def malla(bm, nombre, loc=(0, 0, 0), smooth=True):
    me = bpy.data.meshes.new(nombre); bm.to_mesh(me); bm.free(); return link(me, nombre, loc, smooth)

def subsurf(o, n=2):
    m = o.modifiers.new('s', 'SUBSURF'); m.levels = n; m.render_levels = n; return o

def bevel(o, w=0.02, seg=3):
    m = o.modifiers.new('b', 'BEVEL'); m.width = w; m.segments = seg; return o

# ---------------- estudio ----------------
def estudio(fondo=(0.02, 0.02, 0.025), piso=(0.03, 0.03, 0.035), suelo=True, mundo=0.25):
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (*fondo, 1); w.node_tree.nodes['Background'].inputs[1].default_value = mundo
    if suelo:
        bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=40)
        put(malla(bm, 'piso', (0, 0, 0), False), mat('piso', piso, rough=0.28, coat=0.2))
        # telón curvo de fondo
        bm = cyl(30, 30, 30, seg=96, cap=False); o = malla(bm, 'telon', (0, 0, 15))
        put(o, mat('telon', fondo, rough=0.9))

def luz(nombre, loc, mira, energia, color=(1, 1, 1), tam=2.0):
    ld = bpy.data.lights.new(nombre, 'AREA'); ld.energy = energia; ld.color = color; ld.size = tam
    o = bpy.data.objects.new(nombre, ld); sc.collection.objects.link(o); o.location = loc
    d = Vector(mira) - Vector(loc); o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); return o

def luces(clave=(1, 0.92, 0.82), borde=(0.55, 0.7, 1.0), k=600, b=900):
    luz('clave', (-4, -5, 6), (0, 0, 1), k, clave, 3)
    luz('borde', (4, 5, 4), (0, 0, 1), b, borde, 2)
    luz('relleno', (5, -4, 2), (0, 0, 1), k * 0.25, (1, 1, 1), 4)


# ---------------- escenarios (habitaciones completas, sin fondo liso) ----------------
def caja(nombre, loc, dims, m, bev=0.0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    o = malla(bm, nombre, loc, False); o.scale = dims
    if bev: bevel(o, bev, 3)
    return put(o, m)

def mat_ladrillo(nombre, c1, c2, mortero, escala=6.0, rough=0.4):
    m = bpy.data.materials.new(nombre); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tx = nt.nodes.new('ShaderNodeTexBrick'); tx.inputs['Scale'].default_value = escala
    tx.inputs['Color1'].default_value = (*c1, 1); tx.inputs['Color2'].default_value = (*c2, 1); tx.inputs['Mortar'].default_value = (*mortero, 1)
    tx.inputs['Mortar Size'].default_value = 0.015; tx.offset = 0.5
    co = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(co.outputs['Object'], tx.inputs['Vector'])
    nt.links.new(tx.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough
    bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.3; nt.links.new(tx.outputs['Fac'], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], b.inputs['Normal'])
    return m

def mat_madera_piso(nombre, c=(0.32, 0.18, 0.09)):
    m = bpy.data.materials.new(nombre); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tx = nt.nodes.new('ShaderNodeTexBrick'); tx.inputs['Scale'].default_value = 1.2; tx.inputs['Brick Width'].default_value = 1.6; tx.inputs['Row Height'].default_value = 0.22
    tx.inputs['Color1'].default_value = (*c, 1); tx.inputs['Color2'].default_value = (c[0] * 0.75, c[1] * 0.75, c[2] * 0.75, 1); tx.inputs['Mortar'].default_value = (0.05, 0.03, 0.02, 1); tx.inputs['Mortar Size'].default_value = 0.004
    co = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(co.outputs['Object'], tx.inputs['Vector'])
    nz = nt.nodes.new('ShaderNodeTexWave'); nz.inputs['Scale'].default_value = 3; nz.inputs['Distortion'].default_value = 8
    mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs['Factor'].default_value = 0.25
    nt.links.new(tx.outputs['Color'], mx.inputs['A']); nt.links.new(nz.outputs['Color'], mx.inputs['B']); nt.links.new(mx.outputs['Result'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.3; b.inputs['Coat Weight'].default_value = 0.3
    return m

def ventana(x, y, z, w, h, color=(0.85, 0.92, 1.0), fuerza=6.0, rot=0.0):
    pan = caja('vent', (x, y, z), (w, 0.05, h), mat('vidrioL', (0, 0, 0), emis=(color, fuerza)))
    pan.rotation_euler = (0, 0, rot)
    mm = mat('marco', (0.9, 0.9, 0.88), rough=0.4)
    for k in (-0.5, 0.0, 0.5):
        b = caja('mv', (x + k * w * math.cos(rot), y - 0.03 + k * w * math.sin(rot), z), (0.06, 0.08, h + 0.06), mm); b.rotation_euler = (0, 0, rot)
    for k in (-0.5, 0.0, 0.5):
        b = caja('mh', (x, y - 0.03, z + k * h), (w + 0.06, 0.08, 0.06), mm); b.rotation_euler = (0, 0, rot)
    ld = bpy.data.lights.new('sol', 'AREA'); ld.energy = 900 * fuerza / 6; ld.color = color; ld.size = max(w, h)
    o = bpy.data.objects.new('solv', ld); sc.collection.objects.link(o); o.location = (x, y - 0.3, z)
    o.rotation_euler = (V(0, -1, -0.3)).to_track_quat('-Z', 'Y').to_euler()

def matraz(x, y, z, c, s=1.0):
    v = malla(cyl(0.12 * s, 0.12 * s, 0.32 * s, 24, cap=False), 'mz', (x, y, z + 0.16 * s)); v.modifiers.new('so', 'SOLIDIFY').thickness = 0.008; put(v, MAT['vidrio'])
    put(malla(cyl(0.11 * s, 0.11 * s, 0.18 * s, 24), 'lq', (x, y, z + 0.1 * s)), mat('lq', c, rough=0.1, transm=0.6, sss=0.2))

def libros(x, y, z, n=8):
    cols = [(0.5, 0.1, 0.1), (0.1, 0.2, 0.45), (0.15, 0.35, 0.2), (0.75, 0.6, 0.3), (0.3, 0.3, 0.32), (0.6, 0.35, 0.15)]
    xx = x
    for k in range(n):
        w = random.uniform(0.05, 0.09); h = random.uniform(0.28, 0.38)
        caja('lb', (xx, y, z + h / 2), (w, 0.24, h), mat('lbm', cols[k % len(cols)], rough=0.6)); xx += w + 0.008

def planta(x, y, z, s=1.0):
    put(malla(cyl(0.18 * s, 0.13 * s, 0.32 * s, 24), 'mac', (x, y, z + 0.16 * s)), mat('mac', (0.65, 0.35, 0.22), rough=0.7))
    for k in range(9):
        a = k * 2.4; h = malla(ico(1, 2), 'hj', (x + math.cos(a) * 0.12 * s, y + math.sin(a) * 0.12 * s, z + (0.4 + 0.08 * (k % 3)) * s)); h.scale = (0.16 * s, 0.07 * s, 0.03 * s)
        h.rotation_euler = (0.6, 0.3, a); put(h, MAT['hoja'])

def entorno(tipo):
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (0.05, 0.05, 0.06, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.3
    sc.view_settings.exposure = {'lab': -1.4, 'cocina': -1.1, 'sala': -0.7}[tipo]
    if tipo == 'lab':
        pared = mat('paredLab', (0.62, 0.7, 0.72), rough=0.8, bump=0.05, bscale=2)
        piso = mat_ladrillo('pisoLab', (0.55, 0.57, 0.58), (0.5, 0.52, 0.53), (0.35, 0.36, 0.37), 0.8, 0.25)
    elif tipo == 'cocina':
        pared = mat_ladrillo('azulejo', (0.9, 0.9, 0.87), (0.86, 0.87, 0.84), (0.6, 0.6, 0.58), 3.5, 0.15)
        piso = mat_ladrillo('pisoCo', (0.35, 0.3, 0.27), (0.3, 0.26, 0.23), (0.15, 0.13, 0.12), 0.7, 0.35)
    else:  # sala
        pared = mat('paredSala', (0.42, 0.33, 0.28), rough=0.85, bump=0.05, bscale=2)
        piso = mat_madera_piso('pisoSala')
    caja('piso', (0, -3, -0.05), (16, 30, 0.1), piso)
    caja('fondo', (0, 6.5, 3), (16, 0.2, 7), pared)
    caja('izq', (-6.5, -3, 3), (0.2, 30, 7), pared); caja('der', (6.5, -3, 3), (0.2, 30, 7), pared)
    caja('techo', (0, -3, 6.2), (16, 30, 0.2), mat('techo', (0.85, 0.85, 0.85), rough=0.9))
    madera = mat('mueble', (0.42, 0.27, 0.15), rough=0.45, bump=0.05, bscale=5)
    blanco = mat('blancoM', (0.88, 0.89, 0.9), rough=0.35)
    if tipo == 'lab':
        ventana(-2.6, 6.38, 3.2, 2.6, 2.2)
        caja('mesadaF', (2.0, 5.9, 1.0), (4.5, 1.0, 0.08), mat('mesada', (0.12, 0.12, 0.13), rough=0.3), 0.01)
        caja('gabF', (2.0, 5.95, 0.48), (4.5, 0.95, 0.96), blanco, 0.02)
        for k in range(7): matraz(0.4 + k * 0.5, 5.9, 1.04, [(0.2, 0.6, 0.9), (0.9, 0.3, 0.4), (0.3, 0.8, 0.4), (0.95, 0.75, 0.2)][k % 4], 1.0 + 0.3 * (k % 2))
        for zz in (2.2, 3.0):
            caja('rep', (2.0, 6.2, zz), (4.2, 0.4, 0.05), blanco)
            libros(0.2, 6.2, zz + 0.03, 6); 
            for k in range(4): matraz(1.8 + k * 0.45, 6.2, zz + 0.03, [(0.9, 0.5, 0.1), (0.3, 0.5, 0.9)][k % 2], 0.8)
        # monitor con señal
        caja('mon', (-4.2, 5.9, 1.6), (1.2, 0.08, 0.75), mat('monP', (0, 0, 0), emis=((0.2, 0.55, 0.9), 2.5)))
        caja('monM', (-4.2, 5.95, 1.6), (1.3, 0.06, 0.85), mat('monM', (0.05, 0.05, 0.05), rough=0.4))
        caja('mesadaI', (-4.2, 5.9, 1.0), (2.6, 1.0, 0.08), mat('mesada2', (0.12, 0.12, 0.13), rough=0.3))
        caja('gabI', (-4.2, 5.95, 0.48), (2.6, 0.95, 0.96), blanco, 0.02)
        for k in range(3): caja('lamp', (-2 + k * 2.5, 2.5, 6.08), (1.2, 0.6, 0.04), mat('lampm', (1, 1, 1), emis=((1, 0.97, 0.92), 8)))
        planta(-5.6, 5.6, 0.0, 1.4)
    elif tipo == 'cocina':
        ventana(0.0, 6.38, 3.0, 2.2, 1.8, (1.0, 0.92, 0.8), 7)
        caja('barra', (0, 5.9, 1.0), (12, 1.0, 0.08), mat('granito', (0.15, 0.14, 0.14), rough=0.2, bump=0.05, bscale=40), 0.01)
        caja('gabB', (0, 5.95, 0.48), (12, 0.95, 0.96), madera, 0.02)
        for k in range(-3, 4):
            if k == 0: continue
            caja('gabA', (k * 1.5, 6.15, 4.4), (1.4, 0.6, 1.4), madera, 0.03)
            caja('jal', (k * 1.5 + 0.5, 5.83, 4.0), (0.04, 0.05, 0.25), MAT['acero'])
        put(malla(cyl(0.3, 0.3, 0.5, 32), 'olla', (-2.5, 5.9, 1.29)), MAT['acero'])
        planta(1.8, 5.9, 1.04, 0.9); planta(-4.5, 5.9, 1.04, 0.8)
        for k in range(3): matraz(3.2 + k * 0.3, 5.9, 1.04, [(0.9, 0.7, 0.2), (0.5, 0.2, 0.1), (0.8, 0.8, 0.7)][k], 1.2)
        for x in (-1.2, 1.2):
            put(malla(cyl(0.008, 0.008, 2.0, 8), 'cable', (x, 2.0, 5.2)), MAT['acero'])
            put(malla(cyl(0.12, 0.35, 0.35, 32), 'pant', (x, 2.0, 4.1)), mat('pant', (0.1, 0.1, 0.1), rough=0.4, metal=0.6))
            b = malla(ico(1, 3), 'foco', (x, 2.0, 3.92)); b.scale = (0.1,) * 3; put(b, mat('focoM', (1, 1, 1), emis=((1, 0.8, 0.55), 30)))
    else:  # sala de noche
        ventana(-3.2, 6.38, 3.0, 2.0, 2.4, (0.25, 0.35, 0.7), 2.5)
        tela = mat('sofa', (0.22, 0.28, 0.4), rough=0.9, bump=0.2, bscale=60)
        caja('sofaB', (1.0, 5.4, 0.45), (4.0, 1.2, 0.5), tela, 0.08); caja('sofaR', (1.0, 5.95, 1.0), (4.0, 0.3, 1.1), tela, 0.1)
        for x in (-1.05, 3.05): caja('sofaA', (x, 5.4, 0.75), (0.3, 1.2, 0.7), tela, 0.08)
        for x in (0.0, 2.0): caja('coj', (x, 5.6, 0.95), (1.0, 0.25, 0.6), mat('coj', (0.75, 0.45, 0.2), rough=0.9), 0.1)
        caja('estante', (-5.2, 6.1, 2.2), (2.0, 0.6, 4.4), madera, 0.02)
        for zz in (0.8, 1.7, 2.6, 3.5): libros(-6.0, 6.0, zz, 12)
        put(malla(cyl(0.03, 0.03, 1.6, 12), 'pie', (4.6, 5.6, 0.8)), MAT['acero'])
        put(malla(cyl(0.3, 0.42, 0.45, 32, cap=False), 'pantS', (4.6, 5.6, 1.75)), mat('pantS', (1, 0.85, 0.6), emis=((1, 0.65, 0.3), 6)))
        ld = bpy.data.lights.new('lamparaS', 'POINT'); ld.energy = 250; ld.color = (1, 0.7, 0.4); ld.shadow_soft_size = 0.3
        o = bpy.data.objects.new('lamparaS', ld); sc.collection.objects.link(o); o.location = (4.6, 5.6, 1.7)
        tv = caja('tv', (-6.35, 2.5, 2.2), (0.05, 2.2, 1.25), mat('tvM', (0, 0, 0), emis=((0.3, 0.5, 1.0), 4)))
        ld = bpy.data.lights.new('tvL', 'AREA'); ld.energy = 300; ld.color = (0.4, 0.55, 1.0); ld.size = 2
        o = bpy.data.objects.new('tvL', ld); sc.collection.objects.link(o); o.location = (-6.0, 2.5, 2.2); o.rotation_euler = V(1, 0, 0).to_track_quat('-Z', 'Y').to_euler()
        caja('tapete', (0, 1.5, 0.01), (6, 4, 0.02), mat('tapete', (0.5, 0.15, 0.12), rough=1.0, bump=0.3, bscale=80))
        planta(5.6, 5.8, 0.0, 1.5)

cd = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
cd.lens = 50; cd.sensor_width = 36; cd.dof.use_dof = True; cd.dof.aperture_fstop = 2.8
foco = bpy.data.objects.new('foco', None); sc.collection.objects.link(foco)
cd.dof.focus_object = foco
def camara(pos, mira, focoen=None, lente=None, fstop=None):
    cam.location = V(*pos); d = V(*mira) - V(*pos); cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    foco.location = V(*(focoen or mira))
    if lente: cd.lens = lente
    if fstop: cd.dof.aperture_fstop = fstop

# ---------------- utilería ----------------
def cerebro(nombre='cerebro', loc=(0, 0, 1.2), s=1.0, color=(0.74, 0.34, 0.35)):
    bm = ico(1, 6)
    for v in bm.verts:
        p = v.co.copy()
        w = V(noise.noise(p * 1.3 + V(5, 1, 2)), noise.noise(p * 1.3 + V(1, 9, 3)), noise.noise(p * 1.3 + V(4, 2, 8))) * 0.35
        n = noise.noise((p + w) * 3.2)
        n2 = noise.noise((p + w) * 7.0 + V(3, 3, 3))
        d = 0.09 * min(1.0, abs(n) * 7) + 0.02 * min(1.0, abs(n2) * 6)
        x, y, z = p
        d -= 0.22 * math.exp(-(x / 0.07) ** 2) * ss(-0.3, 0.2, z)  # cisura longitudinal
        d -= 0.10 * math.exp(-((z + 0.15) / 0.12) ** 2) * ss(-0.2, 0.5, -y) * ss(0.4, 0.9, abs(x))  # cisura lateral
        q = p * (1 + d)
        q.x *= 0.72; q.y *= 0.95; q.z *= 0.62
        if z < -0.3: q.z = lerp(q.z, -0.3 * 0.62 + (q.z + 0.3 * 0.62) * 0.7, 0.6)
        v.co = q
    o = malla(bm, nombre, loc); o.scale = (s, s, s)
    m = bpy.data.materials.new(nombre + 'M'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Roughness'].default_value = 0.38
    ao = nt.nodes.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = 0.12; ao.samples = 8
    mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs['A'].default_value = (0.28, 0.05, 0.07, 1); mx.inputs['B'].default_value = (*color, 1)
    nt.links.new(ao.outputs['AO'], mx.inputs['Factor']); nt.links.new(mx.outputs['Result'], b.inputs['Base Color'])
    b.inputs['Subsurface Weight'].default_value = 0.35; b.inputs['Subsurface Radius'].default_value = (0.8, 0.25, 0.15); b.inputs['Subsurface Scale'].default_value = 0.06
    b.inputs['Coat Weight'].default_value = 0.35; b.inputs['Coat Roughness'].default_value = 0.2
    # zona frontal (y>0) brilla: Emission Strength controlada por nodo valor
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); rp = nt.nodes.new('ShaderNodeMapRange')
    rp.inputs['From Min'].default_value = 0.35; rp.inputs['From Max'].default_value = 0.9
    nt.links.new(tc.outputs['Object'], sep.inputs[0]); nt.links.new(sep.outputs['Y'], rp.inputs['Value'])
    val = nt.nodes.new('ShaderNodeValue'); val.name = 'brillo'; val.outputs[0].default_value = 0.0
    mul = nt.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'
    nt.links.new(rp.outputs['Result'], mul.inputs[0]); nt.links.new(val.outputs[0], mul.inputs[1])
    nt.links.new(mul.outputs[0], b.inputs['Emission Strength']); b.inputs['Emission Color'].default_value = (1.0, 0.55, 0.12, 1)
    bp = nt.nodes.new('ShaderNodeBump'); tx = nt.nodes.new('ShaderNodeTexNoise'); tx.inputs['Scale'].default_value = 60
    bp.inputs['Strength'].default_value = 0.15; nt.links.new(tx.outputs['Fac'], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], b.inputs['Normal'])
    o.data.materials.append(m)
    # cerebelo con surcos finos
    bm = ico(1, 5)
    for v in bm.verts:
        p = v.co.copy(); d = 0.03 * abs(math.sin(p.z * 22 + noise.noise(p * 3) * 2))
        v.co = p * (1 - d)
    cb = malla(bm, nombre + 'cb', (0, -0.55, -0.38)); cb.scale = (0.48, 0.32, 0.24); cb.parent = o; cb.data.materials.append(m)
    bm = cyl(0.14, 0.1, 0.6, 24); tr = malla(bm, nombre + 'tr', (0, -0.3, -0.6)); tr.rotation_euler = (math.radians(-20), 0, 0); tr.parent = o; tr.data.materials.append(m)
    return o, m.node_tree.nodes['brillo']

def papita(nombre, loc, rot, s=0.12):
    bm = bmesh.new(); bmesh.ops.create_circle(bm, cap_ends=True, segments=40, radius=1)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=6, use_grid_fill=True)
    for v in bm.verts:
        x, y, _ = v.co; r = 1 + 0.12 * noise.noise(V(x * 2, y * 2, 1)); v.co.x *= r * 1.15; v.co.y *= r
        v.co.z = 0.35 * (x * x - y * y) + 0.06 * noise.noise(V(x * 3, y * 3, 5))
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.04)
    o = malla(bm, nombre, loc); o.scale = (s, s, s); o.rotation_euler = rot
    return put(o, MAT['papita'])

def bolsa(nombre, loc, s=1.0, rot=0.0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=14, use_grid_fill=True)
    for v in bm.verts:
        x, y, z = v.co
        pinch = 1 - 0.75 * ss(0.3, 0.5, abs(z))
        v.co.x = x * 0.62; v.co.y = y * 0.26 * pinch * (1 + 0.6 * (0.5 - abs(z)))
        v.co += V(0, 0, 0) + v.normal * 0.0
        v.co += V(noise.noise(v.co * 5) * 0.025, noise.noise(v.co * 5 + V(2, 2, 2)) * 0.03, 0)
    o = malla(bm, nombre, loc); o.scale = (s, s, s * 1.0); o.rotation_euler = (0, 0, rot)
    subsurf(o, 1)
    return put(o, MAT['bolsa'])

def lata(nombre, loc, s=1.0):
    o = malla(cyl(0.33, 0.33, 1.22, 64), nombre, loc); o.scale = (s, s, s); bevel(o, 0.04, 4); subsurf(o, 1)
    put(o, MAT['lata']); o.location.z = loc[2] + 0.61 * s
    a = malla(cyl(0.335, 0.335, 0.55, 64, cap=False), nombre + 'b', (0, 0, 0)); a.parent = o; put(a, MAT['latab'])
    return o

def nugget(nombre, loc, s=0.22):
    bm = ico(1, 4)
    for v in bm.verts:
        v.co *= 1 + 0.18 * noise.noise(v.co * 2.2 + V(*loc)) ; v.co.z *= 0.55; v.co.x *= 1.25
    o = malla(bm, nombre, loc); o.scale = (s, s, s); o.rotation_euler = (0, 0, random.random() * 3); return put(o, MAT['nugget'])

def manzana(nombre, loc, s=0.36):
    bm = ico(1, 5)
    for v in bm.verts:
        p = v.co.copy(); r = math.hypot(p.x, p.y)
        v.co.z = p.z * 0.92 - 0.25 * math.exp(-(r / 0.25) ** 2) * (1 if p.z > 0 else 0.6)
        v.co.x *= 1 + 0.03 * noise.noise(p * 3); v.co.y *= 1 + 0.03 * noise.noise(p * 3 + V(1, 1, 1))
    o = malla(bm, nombre, loc); o.scale = (s, s, s); put(o, MAT['manzana']); o.location.z = loc[2] + 0.9 * s
    t = malla(cyl(0.035, 0.02, 0.35, 12), nombre + 't', (0.02, 0, 0.75)); t.rotation_euler = (0.25, 0, 0); t.parent = o; put(t, MAT['tallo'])
    return o

def zanahoria(nombre, loc, rot=0.0, s=1.0):
    bm = cyl(0.11, 0.015, 1.1, 32)
    for v in bm.verts: v.co.x += 0.008 * math.sin(v.co.z * 40); v.co.y += 0.006 * noise.noise(v.co * 8)
    o = malla(bm, nombre, loc); o.rotation_euler = (math.radians(90), 0, rot); o.scale = (s, s, s); put(o, MAT['zanahoria'])
    for k in range(5):
        h = malla(cyl(0.012, 0.004, 0.45, 8), nombre + f'h{k}', (0, 0, 0.75)); h.rotation_euler = (math.radians(-20 + k * 10), math.radians(-20 + k * 9), 0); h.parent = o; put(h, MAT['hoja'])
    return o

def brocoli(nombre, loc, s=1.0):
    o = malla(cyl(0.09, 0.07, 0.4, 16), nombre, loc); o.scale = (s, s, s); put(o, MAT['tallob']); o.location.z = loc[2] + 0.2 * s
    for k in range(14):
        a = k * 2.4; r = 0.06 + 0.04 * (k % 3)
        b = malla(ico(1, 3), nombre + f'f{k}', (math.cos(a) * r * 2, math.sin(a) * r * 2, 0.22 + 0.05 * (k % 4))); b.scale = (0.13, 0.13, 0.11); b.parent = o
        for v in b.data.vertices: v.co *= 1 + 0.12 * noise.noise(v.co * 6 + V(k, 0, 0))
        put(b, MAT['brocoli'])
    return o

def charola(nombre, loc, tipo, s=1.0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    o = malla(bm, nombre, loc, False); o.scale = (1.5 * s, 1.0 * s, 0.05 * s); bevel(o, 0.04, 4)
    put(o, MAT['charolaU' if tipo == 'ultra' else 'charolaN'])
    x0, y0, z0 = loc; z = z0 + 0.03 * s; objs = [o]
    if tipo == 'ultra':
        objs += [bolsa(nombre + 'b', (x0 - 0.42 * s, y0 + 0.1 * s, z + 0.5 * s), 0.85 * s, 0.2), lata(nombre + 'l', (x0 + 0.25 * s, y0 + 0.2 * s, z), 0.6 * s)]
        objs += [nugget(nombre + f'n{k}', (x0 + (0.45 + 0.18 * (k % 2)) * s, y0 + (-0.3 + 0.2 * k) * s, z + 0.06 * s), 0.13 * s) for k in range(3)]
        objs += [papita(nombre + f'p{k}', (x0 + (-0.1 + 0.15 * k) * s, y0 - 0.45 * s, z + 0.04 * s), (0.2, 0.3 * k, k), 0.11 * s) for k in range(3)]
    else:
        objs += [manzana(nombre + 'm', (x0 - 0.75 * s, y0 + 0.1 * s, z), 0.3 * s), zanahoria(nombre + 'z', (x0 + 0.05 * s, y0 - 0.25 * s, z + 0.1 * s), 0.4, s * 0.9)]
        objs += [brocoli(nombre + 'br', (x0 + 0.65 * s, y0 + 0.2 * s, z), 1.1 * s), manzana(nombre + 'm2', (x0 - 0.15 * s, y0 + 0.4 * s, z), 0.24 * s)]
    return objs

def malteada(nombre, loc, s=1.0):
    vid = malla(cyl(0.28, 0.42, 1.3, 64, cap=False), nombre, loc); vid.scale = (s, s, s)
    sol = vid.modifiers.new('sol', 'SOLIDIFY'); sol.thickness = 0.025; put(vid, MAT['vidrio']); vid.location.z = loc[2] + 0.65 * s
    liq = malla(cyl(0.265, 0.39, 1.1, 64), nombre + 'q', (0, 0, -0.08)); liq.parent = vid; put(liq, MAT['malteada'])
    for k in range(18):
        a = k * 0.7; r = 0.3 - k * 0.014
        c = malla(ico(1, 3), nombre + f'c{k}', (math.cos(a) * r, math.sin(a) * r, 0.58 + k * 0.025)); c.scale = (0.14, 0.14, 0.1); c.parent = vid; put(c, MAT['crema'])
    ce = malla(ico(1, 4), nombre + 'ce', (0.0, 0.02, 1.08)); ce.scale = (0.1, 0.1, 0.1); ce.parent = vid; put(ce, MAT['cereza'])
    po = malla(cyl(0.03, 0.03, 1.6, 16), nombre + 'po', (0.12, 0.05, 0.9)); po.rotation_euler = (0.0, 0.3, 0); po.parent = vid; put(po, MAT['popote'])
    return vid

MAT = {
    'papita': mat('papita', (0.95, 0.6, 0.1), rough=0.4, sss=0.05, bump=0.4, bscale=40),
    'bolsa': mat('bolsa', (0.55, 0.03, 0.03), rough=0.22, metal=0.85, bump=0.15, bscale=12),
    'lata': mat('lata', (0.8, 0.8, 0.82), rough=0.18, metal=1.0),
    'latab': mat('latab', (0.12, 0.25, 0.75), rough=0.25, coat=0.5),
    'nugget': mat('nugget', (0.62, 0.36, 0.12), rough=0.75, bump=0.8, bscale=25),
    'manzana': mat('manzana', (0.55, 0.03, 0.03), rough=0.25, coat=0.4, sss=0.1),
    'tallo': mat('tallo', (0.2, 0.12, 0.05), rough=0.7),
    'zanahoria': mat('zanahoria', (0.9, 0.32, 0.03), rough=0.5, sss=0.2, bump=0.3, bscale=15),
    'hoja': mat('hoja', (0.08, 0.35, 0.06), rough=0.5),
    'tallob': mat('tallob', (0.35, 0.55, 0.2), rough=0.5),
    'brocoli': mat('brocoli', (0.05, 0.28, 0.06), rough=0.7, bump=0.6, bscale=80),
    'charolaU': mat('charolaU', (0.06, 0.06, 0.07), rough=0.35),
    'charolaN': mat('charolaN', (0.42, 0.28, 0.16), rough=0.55, bump=0.1, bscale=4),
    'vidrio': mat('vidrio', (1, 1, 1), rough=0.02, transm=1.0, ior=1.5),
    'malteada': mat('malteada', (0.95, 0.55, 0.62), rough=0.4, sss=0.4),
    'crema': mat('crema', (0.97, 0.95, 0.92), rough=0.45, sss=0.3),
    'cereza': mat('cereza', (0.6, 0.0, 0.02), rough=0.12, coat=0.6),
    'popote': mat('popote', (0.1, 0.45, 0.9), rough=0.3),
    'peon': mat('peon', (0.92, 0.9, 0.86), rough=0.35, sss=0.1),
    'laton': mat('laton', (0.85, 0.62, 0.3), rough=0.25, metal=1.0),
    'acero': mat('acero', (0.7, 0.72, 0.75), rough=0.3, metal=1.0),
    'madera': mat('madera', (0.55, 0.36, 0.18), rough=0.6, bump=0.2, bscale=6),
    'plastico': mat('plastico', (0.93, 0.94, 0.95), rough=0.2, coat=0.3),
    'azul': mat('azul', (0.05, 0.4, 0.8), rough=0.3, emis=((0.1, 0.6, 1.0), 4)),
    'mesa': mat('mesa', (0.18, 0.11, 0.07), rough=0.35, coat=0.3, bump=0.05, bscale=3),
}

def peon(nombre, loc, s=0.3):
    o = malla(cyl(0.45, 0.4, 0.15, 32), nombre, loc); o.scale = (s, s, s); put(o, MAT['peon']); o.location.z = loc[2] + 0.075 * s
    c = malla(cyl(0.3, 0.18, 0.9, 32), nombre + 'c', (0, 0, 0.5)); c.parent = o; put(c, MAT['peon'])
    h = malla(ico(1, 4), nombre + 'h', (0, 0, 1.15)); h.scale = (0.28, 0.28, 0.28); h.parent = o; put(h, MAT['peon'])
    return o

def mesa(z=0.9, w=6, d=4):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    o = malla(bm, 'mesa', (0, 0, z - 0.05), False); o.scale = (w, d, 0.1); bevel(o, 0.02, 3); put(o, MAT['mesa']); return o

# ================= planos =================
anim = []  # funciones f(t)

if PLANO == 'p1':  # cerebro + papitas cayendo
    entorno('lab'); luces(k=500, b=1100)
    br, val = cerebro(loc=(0, 0, 1.4), s=1.0)
    ch = [papita(f'p{k}', (random.uniform(-2.2, 2.2), random.uniform(-1.5, 1.0), 0), (random.random() * 6, random.random() * 6, 0), 0.14) for k in range(14)]
    z0 = [random.uniform(0, 6) for _ in ch]
    def f(t):
        br.rotation_euler = (0.1, 0, math.radians(-35 + 25 * t))
        val.outputs[0].default_value = 6 * ss(0.45, 0.9, t)
        for k, c in enumerate(ch):
            c.location.z = 4.5 - ((z0[k] + t * 5) % 6); c.rotation_euler = (z0[k] + t * 6, z0[k] * 2 + t * 4, 0)
        d = lerp(7.5, 5.0, ss(0, 1, t))
        camara((d * 0.55, -d, 1.6 + 0.3 * t), (0, 0, 1.3), fstop=2.2)
    anim.append(f)

elif PLANO == 'p2':  # dos cerebros: el joven brilla
    estudio(); luces(k=650, b=1000)
    a, va = cerebro('a', (-0.35, 0.5, 2.35), 0.6); b, vb = cerebro('b', (0.35, -0.5, 0.85), 0.6, (0.7, 0.42, 0.42))
    def f(t):
        a.rotation_euler = (0, 0, math.radians(-60 + 10 * t)); b.rotation_euler = (0, 0, math.radians(-60 + 10 * t))
        va.outputs[0].default_value = 3 + 3 * math.sin(t * 18) ** 2
        camara((lerp(-0.5, 0.5, t), lerp(-6.0, -5.4, t), 1.7), (0, 0, 1.6), focoen=(-0.35, 0.5, 2.35), lente=45, fstop=5)
    anim.append(f)

elif PLANO == 'p3':  # 22 participantes
    estudio(); luces(k=700, b=900)
    ps = [peon(f'pe{k}', (-0.9 + (k % 5) * 0.45 + (0.22 if (k // 5) % 2 else 0), -1.0 + (k // 5) * 0.55, 0), 0.36) for k in range(22)]
    def f(t):
        for k, p in enumerate(ps):
            u = ss(k * 0.025, k * 0.025 + 0.15, t); p.scale = (0.36 * u + 1e-3,) * 3
        camara((lerp(-1.6, 1.2, t), -6.4, 4.0), (0.1, 0.1, 0.35), fstop=4.5)
    anim.append(f)

elif PLANO == 'p4':  # dos charolas
    entorno('cocina'); luces(k=450, b=700); mesa()
    charola('u', (0, -0.75, 0.92), 'ultra', 1.0); charola('n', (0, 1.05, 0.92), 'natural', 1.0)
    def f(t):
        k = ss(0.35, 0.65, t)
        camara((lerp(-0.6, 0.6, t), -3.4, 4.6), (0, 0.15, 0.9), focoen=(0, lerp(-0.75, 1.05, k), 1.1), lente=40, fstop=2.8)
    anim.append(f)

elif PLANO == 'p5':  # balanza equilibrada
    entorno('lab'); luces(k=500, b=900)
    base = malla(cyl(0.6, 0.7, 0.15, 48), 'base', (0, 0, 0.075)); put(base, MAT['laton'])
    poste = malla(cyl(0.06, 0.06, 2.2, 24), 'poste', (0, 0, 1.2)); put(poste, MAT['laton'])
    viga = bpy.data.objects.new('viga', None); sc.collection.objects.link(viga); viga.location = (0, 0, 2.3)
    vb = malla(cyl(0.05, 0.05, 2.3, 24), 'vb', (0, 0, 0)); vb.rotation_euler = (0, math.radians(90), 0); vb.parent = viga; put(vb, MAT['laton'])
    platos = []
    for sg, tipo in ((-1, 'ultra'), (1, 'natural')):
        pl = bpy.data.objects.new('pl' + tipo, None); sc.collection.objects.link(pl)
        disco = malla(cyl(0.55, 0.45, 0.08, 48), 'd' + tipo, (0, 0, -1.2)); disco.parent = pl; put(disco, MAT['laton'])
        for k in range(3):
            a = k * 2.094; cad = malla(cyl(0.008, 0.008, 1.25, 8), f'c{tipo}{k}', (math.cos(a) * 0.3, math.sin(a) * 0.3, -0.6))
            cad.rotation_euler = (math.sin(a) * 0.28, -math.cos(a) * 0.28, 0); cad.parent = pl; put(cad, MAT['laton'])
        for o in charola(tipo, (0, 0, -1.12), tipo, 0.3):
            if o.parent is None: o.parent = pl
            o.location = o.location
        platos.append((sg, pl))
    def f(t):
        ang = math.radians(14) * math.cos(t * 14) * math.exp(-t * 3.2)
        viga.rotation_euler = (0, ang, 0)
        for sg, pl in platos: pl.location = (sg * 1.1 * math.cos(ang), 0, 2.3 - sg * 1.1 * math.sin(ang))
        camara((0.5, -7.6, 2.3), (0, 0, 1.55), fstop=5)
    anim.append(f)

elif PLANO == 'p6':  # malteada y escáner
    estudio(fondo=(0.03, 0.035, 0.045), piso=(0.2, 0.21, 0.23)); luces(k=650, b=1100)
    an = malla(cyl(2.0, 2.0, 1.6, 96), 'anillo', (0, 2.5, 2.1)); an.rotation_euler = (math.radians(90), 0, 0)
    bo = an.modifiers.new('hueco', 'BOOLEAN'); hc = malla(cyl(0.95, 0.95, 3, 64), 'hc', (0, 2.5, 2.1)); hc.rotation_euler = (math.radians(90), 0, 0); hc.hide_render = True
    bo.object = hc; bevel(an, 0.08, 4); put(an, MAT['plastico'])
    aro = malla(cyl(1.0, 1.0, 0.05, 96, cap=False), 'aro', (0, 1.7, 2.1)); aro.rotation_euler = (math.radians(90), 0, 0); put(aro, MAT['azul'])
    cama = bpy.data.objects.new('cama', None); sc.collection.objects.link(cama)
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); cm = malla(bm, 'cm', (0, -1.0, 1.35), False); cm.scale = (1.0, 3.6, 0.18); bevel(cm, 0.06, 4); put(cm, MAT['plastico'])
    pata = malla(cyl(0.35, 0.45, 1.2, 32), 'pata', (0, -1.6, 0.6)); put(pata, MAT['plastico'])
    mt = malteada('mal', (-1.3, -3.2, 0), 0.75)
    def f(t):
        cm.location.y = lerp(-1.0, 0.6, ss(0.35, 1, t))
        d = lerp(0, 1, ss(0, 1, t))
        camara((lerp(-2.4, -0.6, d), lerp(-7.5, -4.2, d), lerp(1.4, 2.2, d)), (lerp(-1.1, 0, d), lerp(-3.0, 2.0, d), lerp(0.9, 2.0, d)),
               focoen=(lerp(-1.3, 0, ss(0.3, 0.6, t)), lerp(-3.2, 2.5, ss(0.3, 0.6, t)), 1.5), fstop=2.4)
    anim.append(f)

elif PLANO in ('p7', 'p8'):  # cerebro joven (brilla) / mayor (calmo)
    joven = PLANO == 'p7'
    entorno('lab'); luces(k=450, b=1300, borde=(0.5, 0.7, 1.0))
    br, val = cerebro(loc=(0, 0, 1.4), s=1.0, color=(0.78, 0.42, 0.42) if joven else (0.72, 0.46, 0.46))
    mt = malteada('mal', (1.15, -0.6, 0), 0.5)
    def f(t):
        br.rotation_euler = (0.05, 0, math.radians((15 + 30 * t) if joven else (40 + 10 * t)))
        val.outputs[0].default_value = (30 * ss(0.25, 0.6, t) + 6 * math.sin(t * 25) * ss(0.5, 0.7, t)) if joven else 0.6
        a = math.radians(lerp(-40, -10, t) if joven else lerp(-15, -25, t)); d = lerp(7.5, 5.6, t) if joven else 7.5
        camara((math.sin(a) * d, -math.cos(a) * d, 1.8), (0.15, 0, 1.2), fstop=2.8)
    anim.append(f)

elif PLANO == 'p9':  # cerebro en obra: andamio y bloque que baja
    entorno('lab'); luces(k=450, b=900, borde=(1.0, 0.8, 0.5))
    br, val = cerebro(loc=(0, 0, 1.35), s=0.95)
    for i, x in enumerate((-1.3, 1.3)):
        for j, y in enumerate((-1.4, 1.4)):
            put(malla(cyl(0.035, 0.035, 3.2, 12), f'tub{i}{j}', (x, y, 1.6)), MAT['acero'])
    for z in (0.6, 1.6, 2.6):
        for y in (-1.4, 1.4):
            o = malla(cyl(0.03, 0.03, 2.6, 12), f'hx{z}{y}', (0, y, z)); o.rotation_euler = (0, math.radians(90), 0); put(o, MAT['acero'])
        for x in (-1.3, 1.3):
            o = malla(cyl(0.03, 0.03, 2.8, 12), f'hy{z}{x}', (x, 0, z)); o.rotation_euler = (math.radians(90), 0, 0); put(o, MAT['acero'])
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); tab = malla(bm, 'tabla', (0, -1.4, 2.66), False); tab.scale = (2.7, 0.5, 0.06); put(tab, MAT['madera'])
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); blq = malla(bm, 'bloque', (0.5, 0.2, 4), False); blq.scale = (0.5, 0.35, 0.3); bevel(blq, 0.03, 3); put(blq, MAT['madera'])
    cab = malla(cyl(0.01, 0.01, 4, 8), 'cable', (0.5, 0.2, 6)); put(cab, MAT['acero'])
    for k in range(4):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); b2 = malla(bm, f'b{k}', (-1.9 + k * 0.32, -1.9, 0.15), False); b2.scale = (0.28, 0.22, 0.28); b2.rotation_euler = (0, 0, k * 0.4); put(b2, MAT['madera'])
    def f(t):
        z = lerp(4.6, 2.95, ss(0.2, 0.75, t)); blq.location.z = z; blq.rotation_euler = (0, 0, 0.15 * math.sin(t * 9)); cab.location.z = z + 2.15
        br.rotation_euler = (0, 0, math.radians(-30)); val.outputs[0].default_value = 1.5
        a = math.radians(lerp(-30, -5, t)); d = 7.2
        camara((math.sin(a) * d, -math.cos(a) * d, 2.4), (0, 0, 1.7), fstop=4)
    anim.append(f)

elif PLANO in ('p10', 'p11'):  # bolsa de papitas en mesa; p11 revela el cerebro detrás
    entorno('sala'); luces(k=250, b=700, clave=(1, 0.8, 0.6)); mesa(w=3.5, d=2.2)
    bg = bolsa('bolsa', (0.4, 0.0, 1.55), 1.25, 0.5); bg.rotation_euler = (math.radians(-12), 0, 0.5)
    ps = [papita(f'p{k}', (random.uniform(-1.2, 0.2), random.uniform(-1.2, 0.2), 0.94), (random.uniform(-0.3, 0.3), random.uniform(-0.3, 0.3), random.random() * 6), 0.15) for k in range(12)]
    cae = papita('cae', (0, -0.6, 3), (0, 0, 0), 0.15)
    if PLANO == 'p11':
        br, val = cerebro(loc=(-1.2, 3.0, 2.2), s=1.1)
    def f(t):
        cae.location = (-0.3, -0.7, lerp(2.6, 0.96, ss(0, 0.5, t))); cae.rotation_euler = (t * 8 * (1 - ss(0, 0.5, t)), t * 5 * (1 - ss(0, 0.5, t)), 1)
        if PLANO == 'p10':
            camara((lerp(-2.2, -1.2, t), lerp(-4.2, -3.2, t), lerp(1.5, 1.35, t)), (0.0, 0, 1.25), focoen=(0.2, 0, 1.3), fstop=2.4)
        else:
            val.outputs[0].default_value = 8 * ss(0.3, 0.7, t); br.rotation_euler = (0, 0, math.radians(-40 + 15 * t))
            fz = ss(0.2, 0.55, t)
            camara((lerp(-1.2, -2.2, t), lerp(-3.4, -5.6, t), lerp(1.4, 2.1, t)), (lerp(0.0, -0.6, t), lerp(0, 1.5, t), lerp(1.3, 1.9, t)),
                   focoen=(lerp(0.4, -1.2, fz), lerp(0, 3.0, fz), lerp(1.5, 2.2, fz)), fstop=2.0)
    anim.append(f)

for fr in FR:
    ruta = os.path.join(OUT, f'f{fr:04d}.jpg')
    if os.path.exists(ruta) and len(FR) > 3: continue
    t = fr / max(1, N - 1)
    for f in anim: f(t)
    bpy.context.view_layer.update()
    sc.render.filepath = ruta; t0 = time.time()
    bpy.ops.render.render(write_still=True); print('FRAME', PLANO, fr, round(time.time() - t0, 1), 's', flush=True)
