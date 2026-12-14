"""Renders the deck's bottle pictures from the team's real bottle model (models/star-bottle.stl).

Usage, from the project root with Blender 5 on PATH:

    blender -b -P scripts/render-bottle.py -- lit
    blender -b -P scripts/render-bottle.py -- unlit

Each run writes a transparent WebP to public/team/, where the deck picks it up (`art.bottle` in
src/content/config.ts). `lit` is the bottle with its north star glowing and `unlit` is the same shot with
the light off, so the deck can fade one into the other.

The front label panel (models/label-front.png, the 95.8 by 77.0 mm panel from the deck's label slide
without its cut line) is wrapped around the label band. Its star window is cut from the model itself:
the outline of the raised star plus a small margin, so the window always fits the star.

The camera is orthographic and frames exactly the box the deck draws the bottle in (80 by 216 mm, the
bottle standing 5 mm above the bottom edge), so the star's center lands where `bottleGeometry.ts` says.
Units are millimeters. The bottle stands on z = 0 with its raised star facing -Y, toward the camera.
"""
import math
import os
import random
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

ROOT = Path(__file__).resolve().parent.parent
MODE = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'lit'
LIT = MODE == 'lit'
HEIGHT_PX = int(os.environ.get('BOTTLE_HEIGHT_PX', 2160))
SAMPLES = int(os.environ.get('BOTTLE_SAMPLES', 160))
OUT = Path(os.environ.get('BOTTLE_OUT', ROOT / 'public' / 'team'))

# The deck's frame: 400 by 1080 px at 5 px per mm, with 25 px of margin above the cap and below the base.
FRAME_MM = (80.0, 216.0)
FRAME_CENTER_Z = 103.0
STAR_Z = 93.0
BODY_RADIUS = 31.43

# The front label panel: its printed size, where it sits on the bottle, and the gap around the star.
LABEL_MM = (95.8, 77.0)
LABEL_Z = (54.0, 131.0)
LABEL_RADIUS = BODY_RADIUS + .2
WINDOW_MARGIN_MM = 1.5
MASK_PX_PER_MM = 10
STAR_MATERIAL = 2

# The deck's palette in linear light: deep indigo space, violet nebula, stardust gold, sky blue.
NIGHT = (.007, .004, .060)
NEBULA = (.060, .016, .190)
ICE = (.62, .74, 1.0)
VIOLET = (.50, .36, 1.0)
GOLD = (1.0, .57, .16)
LABEL_GLOW = float(os.environ.get('LABEL_GLOW', .65))
LABEL_LIT_SHARE = float(os.environ.get('LABEL_LIT_SHARE', .22))

random.seed(751)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
cycles_prefs = bpy.context.preferences.addons['cycles'].preferences
try:
    cycles_prefs.compute_device_type = 'METAL'
    cycles_prefs.get_devices()
    for device in cycles_prefs.devices:
        device.use = device.type == 'METAL'
    scene.cycles.device = 'GPU'
except TypeError:
    scene.cycles.device = 'CPU'
scene.cycles.samples = SAMPLES
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = .01
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 16
scene.cycles.transmission_bounces = 14
scene.cycles.glossy_bounces = 6
scene.cycles.diffuse_bounces = 2
scene.render.resolution_y = HEIGHT_PX
scene.render.resolution_x = round(HEIGHT_PX * FRAME_MM[0] / FRAME_MM[1])
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'WEBP'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.image_settings.quality = 90
scene.render.filepath = str(OUT / f'bottle-{MODE}.webp')
scene.view_settings.view_transform = 'Standard'
scene.world = bpy.data.worlds.new('Night')
scene.world.color = (.003, .002, .018)


def plastic(name, color, roughness, transmission=0.0, ior=1.4):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    shader = material.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (*color, 1)
    shader.inputs['Roughness'].default_value = roughness
    shader.inputs['Transmission Weight'].default_value = transmission
    shader.inputs['IOR'].default_value = ior
    return material, shader


def softbox(position, width, height, color, energy, tip=0.0):
    """A glowing card the camera cannot see, there to put a highlight on the plastic."""
    bpy.ops.mesh.primitive_plane_add(size=1, location=position)
    box = bpy.context.object
    aim = Vector((0, 0, FRAME_CENTER_Z)) - Vector(position)
    box.rotation_euler = aim.to_track_quat('Z', 'Y').to_euler()
    box.rotation_euler.rotate_axis('Z', math.radians(tip))
    box.scale = (width, height, 1)
    box.visible_camera = False
    material = bpy.data.materials.new('Softbox')
    material.use_nodes = True
    nodes = material.node_tree.nodes
    emission = nodes.new('ShaderNodeEmission')
    emission.inputs['Color'].default_value = (*color, 1)
    emission.inputs['Strength'].default_value = energy
    material.node_tree.links.new(emission.outputs[0], nodes['Material Output'].inputs['Surface'])
    box.data.materials.append(material)
    return material, emission


def backdrop():
    """The night sky seen through the water, with the gold hotspot behind the star when it is lit."""
    size = 1536
    axis = np.linspace(-180, 180, size, dtype=np.float32)
    across, up = np.meshgrid(axis, axis + FRAME_CENTER_Z - STAR_Z)
    pixels = np.ones((size, size, 4), dtype=np.float32)
    pixels[:, :, :3] = NIGHT

    def wash(mask, color):
        pixels[:, :, :3] += mask[:, :, None] * np.array(color, np.float32)

    def blob(x, y, x_spread, y_spread):
        return np.exp(-(((across - x) / x_spread) ** 2 + ((up - y) / y_spread) ** 2))

    wash(blob(0, 40, 26, 90), NEBULA)
    wash(blob(4, -75, 24, 13), (.30, .42, .99))
    wash(blob(1, 63, 36, 10), (.26, .30, .98))
    wash(blob(-23, 15, 5, 90), (.42, .50, .85))
    wash(blob(28, 12, 7, 102), (.20, .22, .62))
    wash(blob(17, -19, 2.5, 79), (.22, .28, .60))
    wash(blob(-14, -32, 1.1, 72), (.24, .34, .74))
    wash(blob(-10, 58, 4, 17), (.40, .62, 1.45))
    if LIT:
        wash(blob(0, 0, 14, 23), (.72, .205, .006))
        wash(blob(0, 0, 7, 12), (1.32, .48, .013))
        wash(blob(0, 0, 2.75, 5), (3.8, 2.9, .68))
        wash(blob(0, 0, 1.1, 2), (5., 5., 5.))
        wash(blob(-5, -62, 4, 7), (1.05, .41, .045))
        wash(blob(7, 76, 5, 8), (.85, .35, .045))
    texture = bpy.data.images.new('Backdrop', width=size, height=size, float_buffer=True)
    texture.colorspace_settings.name = 'Non-Color'
    texture.pixels.foreach_set(pixels.ravel())
    texture.update()
    material, emission = softbox((0, 132, FRAME_CENTER_Z), 360, 360, (1, 1, 1), 1)
    image = material.node_tree.nodes.new('ShaderNodeTexImage')
    image.image = texture
    material.node_tree.links.new(image.outputs['Color'], emission.inputs['Color'])


def bottle():
    bpy.ops.wm.stl_import(filepath=str(ROOT / 'models' / 'star-bottle.stl'))
    mesh = bpy.context.object
    body, shader = plastic('Clear PET and water', (.984, .990, 1), .032, 1, 1.38)
    bevel = body.node_tree.nodes.new('ShaderNodeBevel')
    bevel.inputs['Radius'].default_value = .13
    bevel.samples = 4
    body.node_tree.links.new(bevel.outputs[0], shader.inputs['Normal'])
    cap, cap_shader = plastic('Cobalt cap', (.003, .037, .68), .28, 0, 1.46)
    cap_shader.inputs['Coat Weight'].default_value = .15
    cap_shader.inputs['Coat Roughness'].default_value = .18
    star, relief = plastic('North star relief', (1, .92, .68) if LIT else (.984, .990, 1), .068, .90 if LIT else 1, 1.43)
    if LIT:
        relief.inputs['Emission Color'].default_value = (1, .40, .028, 1)
        relief.inputs['Emission Strength'].default_value = .69
    for material in (body, cap, star):
        mesh.data.materials.append(material)
    for face in mesh.data.polygons:
        x, y, z = face.center
        if z > 187:
            face.material_index = 1
        elif 59 < z < 127 and y < -19 and math.hypot(x, y) > BODY_RADIUS - .016:
            face.material_index = STAR_MATERIAL
    return mesh


def unwrap(point):
    """A point on the front of the bottle as (millimeters around from the center line, height)."""
    return LABEL_RADIUS * math.atan2(point.x, -point.y), point.z


def grow(mask, radius):
    """Every pixel within `radius` of a set pixel."""
    grown = mask.copy()
    rows, columns = mask.shape
    for down in range(-radius, radius + 1):
        reach = int(math.sqrt(radius * radius - down * down))
        for across in range(-reach, reach + 1):
            target = grown[max(0, down):rows + min(0, down), max(0, across):columns + min(0, across)]
            target |= mask[max(0, -down):rows + min(0, -down), max(0, -across):columns + min(0, -across)]
    return grown


def star_window(mesh):
    """The label's star window as a picture: 1 where the raised star (plus a margin) shows through."""
    columns = round(LABEL_MM[0] * MASK_PX_PER_MM)
    rows = round(LABEL_MM[1] * MASK_PX_PER_MM)
    mask = np.zeros((rows, columns), dtype=bool)
    vertices = mesh.data.vertices
    for face in mesh.data.polygons:
        if face.material_index != STAR_MATERIAL:
            continue
        corners = np.array([unwrap(vertices[index].co) for index in face.vertices[:3]])
        longest = max(np.linalg.norm(corners[a] - corners[b]) for a, b in ((0, 1), (1, 2), (2, 0)))
        steps = max(2, math.ceil(longest * MASK_PX_PER_MM))
        first, second = np.meshgrid(np.linspace(0, 1, steps), np.linspace(0, 1, steps))
        inside = first + second <= 1
        first, second = first[inside], second[inside]
        points = corners[0] + first[:, None] * (corners[1] - corners[0]) + second[:, None] * (corners[2] - corners[0])
        across = np.round((points[:, 0] + LABEL_MM[0] / 2) * MASK_PX_PER_MM).astype(int)
        up = np.round((points[:, 1] - LABEL_Z[0]) * MASK_PX_PER_MM).astype(int)
        on_label = (across >= 0) & (across < columns) & (up >= 0) & (up < rows)
        mask[up[on_label], across[on_label]] = True
    mask = grow(mask, round(WINDOW_MARGIN_MM * MASK_PX_PER_MM))
    pixels = np.zeros((rows, columns, 4), dtype=np.float32)
    pixels[:, :, :3] = mask[:, :, None]
    pixels[:, :, 3] = 1
    image = bpy.data.images.new('Star window', width=columns, height=rows, float_buffer=True)
    image.colorspace_settings.name = 'Non-Color'
    image.pixels.foreach_set(pixels.ravel())
    image.update()
    return image


def label(window):
    """The printed front panel, wrapped around the label band with the star window cut out."""
    half_angle = LABEL_MM[0] / 2 / LABEL_RADIUS
    columns = 120
    vertices, faces, uvs = [], [], []
    for column in range(columns + 1):
        angle = -half_angle + 2 * half_angle * column / columns
        for z in LABEL_Z:
            vertices.append((LABEL_RADIUS * math.sin(angle), -LABEL_RADIUS * math.cos(angle), z))
    for column in range(columns):
        low = column * 2
        faces.append((low, low + 2, low + 3, low + 1))
        left, right = column / columns, (column + 1) / columns
        uvs += [(left, 0), (right, 0), (right, 1), (left, 1)]
    data = bpy.data.meshes.new('Front label')
    data.from_pydata(vertices, [], faces)
    layer = data.uv_layers.new(name='Panel')
    for loop, uv in zip(layer.data, uvs):
        loop.uv = uv
    data.polygons.foreach_set('use_smooth', [True] * len(data.polygons))
    panel = bpy.data.objects.new('Front label', data)
    scene.collection.objects.link(panel)

    material, shader = plastic('Printed label film', (1, 1, 1), .5, 0, 1.47)
    shader.inputs['Coat Weight'].default_value = .12
    shader.inputs['Coat Roughness'].default_value = .2
    nodes, links = material.node_tree.nodes, material.node_tree.links
    art = nodes.new('ShaderNodeTexImage')
    art.image = bpy.data.images.load(str(ROOT / 'models' / 'label-front.png'))
    art.extension = 'EXTEND'
    # The side that faces the water is plain white film.
    side = nodes.new('ShaderNodeNewGeometry')
    printed = nodes.new('ShaderNodeMix')
    printed.data_type = 'RGBA'
    printed.inputs['B'].default_value = (.92, .92, .9, 1)
    links.new(side.outputs['Backfacing'], printed.inputs['Factor'])
    links.new(art.outputs['Color'], printed.inputs['A'])
    # Most of the print's brightness is its own light, so it keeps its colors under the colored studio
    # lights; the rest is lit by them, which is what shades it around the curve.
    lit_share = nodes.new('ShaderNodeMix')
    lit_share.data_type = 'RGBA'
    lit_share.blend_type = 'MULTIPLY'
    lit_share.inputs['Factor'].default_value = 1
    lit_share.inputs['B'].default_value = (LABEL_LIT_SHARE, LABEL_LIT_SHARE, LABEL_LIT_SHARE, 1)
    links.new(printed.outputs['Result'], lit_share.inputs['A'])
    links.new(lit_share.outputs['Result'], shader.inputs['Base Color'])
    links.new(printed.outputs['Result'], shader.inputs['Emission Color'])
    shader.inputs['Emission Strength'].default_value = LABEL_GLOW
    cutout = nodes.new('ShaderNodeTexImage')
    cutout.image = window
    cutout.extension = 'EXTEND'
    hole = nodes.new('ShaderNodeBsdfTransparent')
    cut = nodes.new('ShaderNodeMixShader')
    links.new(cutout.outputs['Color'], cut.inputs['Fac'])
    links.new(shader.outputs['BSDF'], cut.inputs[1])
    links.new(hole.outputs['BSDF'], cut.inputs[2])
    links.new(cut.outputs['Shader'], nodes['Material Output'].inputs['Surface'])
    data.materials.append(material)


def condensation():
    """Cold droplets on the label, kept clear of the star."""
    water, _ = plastic('Condensation', (.98, .995, 1), .04, 1, 1.334)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1)
    droplet = bpy.context.object
    droplet.data.materials.append(water)
    for face in droplet.data.polygons:
        face.use_smooth = True
    for index in range(390):
        angle = random.uniform(-1.43, 1.43)
        z = random.uniform(54, 131)
        near_star = abs(angle) < .62 and abs(z - STAR_Z) < 26
        if near_star or abs(angle) < .2:
            continue
        radius = .115 + random.random() ** 4 * .79
        copy = bpy.data.objects.new(f'Droplet {index}', droplet.data)
        scene.collection.objects.link(copy)
        copy.location = (LABEL_RADIUS * math.sin(angle), -LABEL_RADIUS * math.cos(angle), z)
        copy.scale = (radius, radius * .61, radius * random.uniform(.92, 1.4))
        copy.rotation_euler.z = angle
    bpy.data.objects.remove(droplet, do_unlink=True)


label(star_window(bottle()))
condensation()
backdrop()
softbox((-95, -59, 127), 18, 265, ICE, 12, -4)
softbox((-100, -29, 110), 4, 250, ICE, 25, -4)
softbox((110, -75, 108), 12, 258, VIOLET, 12, 2)
softbox((89, -95, 115), 4, 245, ICE, 5, 1)
softbox((65, 51, 127), 16, 283, VIOLET, 9, -5)
softbox((-71, 56, 99), 11, 294, ICE, 11, 4)
softbox((-42, -80, 265), 79, 75, ICE, 5)
softbox((56, -69, 223), 54, 14, (1, .97, .85), 8)
softbox((-25, -68, -40), 109, 12, ICE, 5)
if LIT:
    softbox((43, 67, 175), 7, 115, GOLD, 5, -13)
    softbox((-46, 64, 35), 6, 110, GOLD, 4, -9)

bpy.ops.object.camera_add(location=(0, -520, FRAME_CENTER_Z))
camera = scene.camera = bpy.context.object
camera.rotation_euler = (math.pi / 2, 0, 0)
camera.data.type = 'ORTHO'
camera.data.ortho_scale = FRAME_MM[1]
camera.data.clip_end = 2000
bpy.ops.render.render(write_still=True)
