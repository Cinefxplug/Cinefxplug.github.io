# CINEFX Lighting: Lighting Director and Gobo Studio

CINEFX Lighting creates and edits **real Unreal Engine 3D lights**: spot, rect, point, directional and sky lights, light functions, IES profiles, lighting channels and Sequencer keys. It does not relight 2D images or post-process the frame. What you see in the viewport is what Movie Render Queue renders.

> **Beginner path:** select your subject → **Window → CINEFX Lighting** (or the **Lighting** toolbar button) → **Lighting Director** → click **Auto Three Point** (or any look in the **Preset Library**) → **Refine to Subject**. Every step can be undone with Ctrl+Z.

## How it works

| Concept | What it is in the engine |
|---|---|
| **Lighting rig** (`ACineFXLightRig`) | An actor that owns a group of native light actors. The lights are attached to it and listed in the Outliner folder `CineFX Lighting/<rig>`. Each light is described relative to the subject: azimuth, elevation, distance in subject sizes, and intensity relative to the key lux. Because of this, a rig re-fits itself to any subject, camera or scene. |
| **Light control** (`UCineFXLightControlComponent`) | Added to every rig light. It drives the gobo (a light-function material instance), procedural flicker, the optional practical bulb mesh and the dimmer. Its values are keyable. |
| **Hand edits** | You can move, rotate or change any rig light in the viewport or Details panel. The rig adopts the change into its description, so regenerating, re-fitting or saving keeps your edits. Transforms keyed in Sequencer are adopted the same way, including during Movie Render Queue renders. |
| **Scene lighting** | The rig never deletes the level's own lights. *Keep*, *Dim* and *Solo* change only their visibility or intensity, and these changes are recorded. They are restored when you switch the mode, disable or delete the rig, or press **Restore Scene Lighting**. |

### Placement convention

Azimuth is measured around the subject. `0°` is the camera side, `+90°` is screen right, `-90°` is screen left and `180°` is behind the subject. Each light has a **placement frame**:

- **Camera**: relative to the camera. Camera-aware placement also pushes lights out of frame.
- **Subject**: relative to the subject's facing direction.
- **World**: fixed world directions ("free" lighting).

Turn on **Re-orient lights when the camera moves** to make camera-relative lights follow a moving camera. Turn it off to lock them to the camera position at the time the rig was created.

## The panel

| Section | Contents |
|---|---|
| **Lighting Director** | **Subject.** Single or multiple actors, groups, characters with attachments. The head is detected from skeletal bones. Also background actors and exclusions, and follow-subject. **Camera.** Viewport or selected camera, look-through, the camera-aware toggle and camera tracking. **Auto Lighting.** Key, Fill, Rim, Hair and Background add one light placed relative to the existing key. Three-Point, Beauty, Dramatic and Studio build a complete look. **Mood Director.** One-click moods. **Adjust.** Key lux, master dimmer, **fill level** with a live **lighting ratio** readout (for example 4:1, two stops), subject separation, light distance, scene lights (Keep, Dim or Solo), volumetric fog, **Mirror Look** (flips the key to the other side of the face, for the second person in a two-shot), Regenerate and Reset to Preset. **Variations.** Warm, Cool, Dramatic, Soft, High Contrast, Moody and Bright, with CPU previews and real 3D renders. **Before / After.** A captured side-by-side image and a live toggle. **Placement Assistant.** The preset's recipe plus an analysis of the current rig: key/fill ratio, missing separation, lights in frame, colour contrast. |
| **Preset Library** | 93 looks in 6 categories, led by **Portrait**: 22 looks built for MetaHumans and other digital humans. Search, category chips, favorites (★), and shaded thumbnails with the recipe in the tooltip. You can save the current rig as a custom preset, export or import `.cinefxlight.json`, and delete custom presets. |
| **Light Studio** | The **Scene Light Hierarchy** lists rigs, their lights and the level's other lights (use **Adopt** to bring a scene light into a rig). The add buttons create every light type with a chosen role. The **Orbit pad** is a top view: drag to orbit and change distance (Shift snaps to 15°), and use the mouse wheel to change elevation. **Viewport operations**: orbit, raise/lower, toward/away, aim at subject, lock to subject or camera, free (world), align to camera, align to surface (the surface at the viewport centre). **All properties**: intensity, temperature or colour gel, source size, cones, barn doors, reach, specular, volumetric, shadows, procedural flicker with a live graph, linking, IES, gobo, animation presets, and the native light's full Details panel. Also Duplicate, Delete, Solo, Copy/Paste Settings, Reset Light, and Ctrl+C, Ctrl+V, Ctrl+D, Del, Ctrl+Z and Ctrl+Y. |
| **Gobo Studio** | 51 built-in patterns in Architectural, Nature, Geometric, Texture and Specialty, plus your Personal library. Click a pattern to project it from the selected light. Controls: intensity, scale, aspect, rotation, offset, contrast, softness/focus, invert, tile/border, tint, resolution (mip bias), world size (directional), animation (rotation, scroll, wind sway) and projection (distance, angle, edge sharpness, target offsets). **Import Images** validates files (format, size, power of two, contrast) and shows a preview. **Use Selected Texture** converts any texture. **Create Text Gobo** renders lettering or a logo word. |
| **IES Profiles** | 16 built-in photometric profiles with polar plots, plus imported collections (`/Game/CineFX/IES/<collection>`). Assign a profile, use its photometric brightness, scale the intensity, rotate it around the beam and tilt it. |
| **Rig Manager** | Rigs in the level: on/off, rename, edit, duplicate, delete. Viewport and final-render **quality**. **Lighting Rig assets**: save (every save adds a version), restore versions, store variations, apply to the current rig or to the selection (another subject or scene). JSON import and export. Restore scene lighting. |
| **Shot Lighting** | Per-camera lighting. A shot's rigs light the scene while its camera is active. The active camera comes from a Sequencer camera cut, the piloted viewport camera, or the view target in game or MRQ. You can import shots from the open sequence's camera cuts, set fade times, preview a shot, and **Bake to Sequencer** (keys the rig's on/off at each cut, for exact switching). Only rig dimmers change. The level's own lighting is never overwritten. |
| **Light Linking** | Turns lighting-channel linking on or off. Lists the subjects, background and exclusions, sets what each light affects (All, Subject Only, Background Only, Subject and Background), and explains the limitations below. |

The header contains the rig selector, the master switch, Before/After, Undo/Redo, **Fixtures** and the viewport quality. **Fixtures** draws each light as the studio fixture it stands for while the rig or one of its lights is selected: a soft box for rect lights, a fresnel can for spots, a bulb outline for points, each on a stand down to the floor, with a short beam showing where it is aimed. The drawings are editor-only and never appear in a render. Nothing is drawn when the rig is not selected.

## Lighting a character without touching the level

**Lights affect** (Lighting Director → Subject) decides what a rig lights. New rigs on a character use **Character Only** by default. You can change that default under **New rigs on characters**; it is saved per project.

| Lights affect | The character | The level |
|---|---|---|
| **Character Only** | Lit by the rig **and** by the level's own lights. | Untouched. Its lights, exposure, post-processing and fog stay exactly as you built them. |
| **Character Only (Isolated)** | Lit only by the rig. The level's lights stop lighting it, but the sky light still does. | Untouched. |
| **Whole Scene** | Lit by the rig. | Lit by the rig as well. The look may dim or hide the level's lights, and it sets exposure through its own post-process volume. All of this is restored when the rig is removed. |

How Character Only works:

- **Lighting channels.** The rig's lights move to lighting channel 1, and every mesh of the subject joins channel 1. This includes the body, face, clothing and groom (hair, brows, beard). The level's lights and meshes stay on channel 0. Every channel change is recorded and restored when you switch scope or delete the rig.
- **The key follows the level.** The level owns the exposure, so the rig measures the light the level's own lamps already put on the character. It then sets the key **Key over level** stops above that (default +1, twice as bright). A look's relative mood is kept, so Moonlight still sits darker than a studio key. If the level is manually exposed, the key is matched to that exposure instead.
- **No spill.** Lighting channels only gate direct light. Lumen would still bounce a bright key onto the walls and floor, so in Character scopes rig lights do not feed global illumination.
- **Set lights stay off.** Lights with the Background or Environment role light only the actors you add with **Add Selection as Background**. With none added, they light nothing.
- **The link survives blueprint rebuilds.** MetaHuman and other blueprint characters re-create their components when you move or edit them, reload the level, or press Play / render with Movie Render Queue. Those new components come back on the blueprint's default channels. The rig notices and re-links the character automatically, both in the editor and in play / render worlds.
- **No rig volume or fog.** The rig spawns no post-process volume and does not change the level's fog. An unbound volume would change the whole level. Switch to **Whole Scene** if you want the rig to control exposure and colour.

Known engine limits:

- Only three lighting channels exist, and all rigs share them.
- Translucent materials only respect channels with forward shading.
- The sky light ignores channels.

## Portrait looks for MetaHumans

The **Portrait** category is designed for digital humans:

- **Soft sources at portrait distance.** Area lights are sized and placed like a real set: a 1–1.6 m soft box about 1.5 m from the face, with barn doors controlling spill. Soft rect sources give skin its broad, soft highlight. Hard spots are kept for effects (blinds, low sun).
- **Real lighting ratios.** 2:1 high key, 3–4:1 portrait, 8:1 and higher for drama. **Fill level** changes the ratio of any look, and the panel shows it.
- **Hair and rim lights** on every look, so dark hair and shoulders separate from the background.
- **Eye light.** A small specular-only light near the lens (Diffuse 0, Specular 1) puts a catchlight in the eyes and a sheen on the skin without flattening the face. Any light can become one: set **Diffuse** to 0 in Light Studio.
- **Hair shadows.** Rig lights that cast shadows also cast **deep shadows** for grooms. Without them strand hair glows under the light instead of shading itself.

The looks:

- **Classic setups:** Studio Portrait, Loop, Rembrandt Portrait, Split Portrait, Butterfly / Paramount, Beauty Clamshell.
- **Productions:** Magazine Editorial, Cinematic Close-Up (short light), Podcast Host (mirror it for the guest), High-Key Beauty, Low-Key Drama, Window Daylight, Ring Light, Teal & Orange.
- **Moods:** Fireside, Moonlight Portrait, Tungsten Noir, Red Lantern, Rooftop Dusk, Downtown Night, Underpass Sodium, Horror Under-Light. These are in the spirit of the classic character-lighting sets (fire, moon, tungsten, lantern, night city).

**Placement follows the shot.** For a character the rig sizes its layout to the framing: light distances and source sizes follow how much of the character the camera sees. A close-up gets lights at portrait distance; a full-body wide shot moves them back so the light falls off evenly from head to feet. Press **Refine to Subject** after changing the shot size.

## Light linking: what the engine can and cannot do

Unreal Engine lights affect primitives that share a **lighting channel**. CINEFX uses three channels:

- channel 0: the world;
- channel 1: the subject;
- channel 2: the background.

A *Subject Only* light moves to channel 1, and the subject's primitives join channel 1. Background works the same way with channel 2. Every change is recorded and restored when you turn linking off or delete the rig.

Limitations:

- Only three channels exist, and every rig in the level shares them.
- **Sky lights and Lumen or baked global illumination ignore channels.** Bounce light still reaches everything.
- Directional lights respect channels only for direct lighting.
- Exclusions apply only to linked lights. A light set to *All* lights everything.
- Channels are set per primitive. All meshes of a subject actor, including attachments, switch together.

## Gobos

A gobo is a light function. `M_CineFXGobo` is a light-function material, and each light gets its own instance. As a result, the pattern lights every surface in 3D, shows in volumetric fog, and renders in MRQ.

- Light functions are monochrome, so **Tint** multiplies the light colour.
- Spot and rect lights project across their cone or barn doors.
- Point lights project spherically.
- Directional lights tile the pattern across the world every **World size** centimetres. This suits sun through leaves or windows.
- The numeric gobo values are keyable in Sequencer as `Gobo.*` on the light's control component.

**Custom gobos.** Import PNG, JPG, TGA, EXR or BMP files. Use white for light and black for shadow. Square power-of-two images (512 to 2048) work best. Validation warns about non-power-of-two sizes, very large files and low contrast, and rejects files it cannot decode. Imported gobos are saved to `/Game/CineFX/Gobos` with gobo settings (sRGB, wrap, mipmaps) and appear in the **Personal** category.

## Studio fixtures, not level lights

Built-in looks light a character the way a studio does: with soft boxes, fresnels, spots, LED panels and practical lamps placed around the subject. They never add a level-wide light:

- **Sun.** Natural looks (Golden Hour, Sunset, Dappled, Forest, Desert Noon and others) fake the sun with a distant, narrow, hard spot. It keeps the sun's angle, colour and gobo, and gives near-parallel shadows, but lights only the subject and its surroundings. A real Directional light would light the whole level and fight the level's own sun with double shadows.
- **Sky.** The sky is a large, soft overhead box. An extra Sky Light would clash with the level's own.

You can still add a Directional or Sky light by hand in Light Studio. Practical lamps can show a glowing bulb mesh with **Show bulb mesh** (Light Studio, practical lights only), which is off by default.

## Studio light levels

New rigs use **studio light levels**: small light values, with a key of about 2 to 5 cd instead of hundreds. Each rig also adds its own post-process volume, set to **Exposure: Metered to Key**, which exposes for those values. A look keeps its key, fill and rim ratios at any level, so the light values themselves are small and easy to read.

- **Studio light levels (small values)** (Director → Adjust): turn it off to use real-world light levels (hundreds of candela) with the rig's own exposure.
- **Exposure: Level / Camera** always uses real-world levels, matched to your level's exposure, and adds no volume.
- The header shows the key light's actual intensity, for example `key 0.8 lux (4.2 cd)`.
- Rigs saved with an earlier version, which use real-world values, are converted to studio levels when the level loads.

## Exposure & Environment

This card in the Director controls exposure and the post-process settings that affect lighting. It uses a post-process volume owned by the rig (`<rig>_Exposure`, in the rig's Outliner folder). The volume is unbound and has a high priority, its weight follows **Rig On** and shot switching, and it is deleted with the rig. The level's own volumes are never edited.

| Control | What it does |
|---|---|
| **Exposure: Level / Camera** | The level's volumes and the camera decide exposure, and the rig adapts its real-world key level to them (see Exposure matching). No volume is created unless you change an environment value below. |
| **Exposure: Metered to Key** | The default. The rig sets a manual exposure from its own key, so a look reads correctly in any level at studio or real-world light levels. Looks keep their relative brightness, so moonlight stays darker than daylight. |
| **Exposure: Manual EV / Auto Range** | A fixed EV100, or auto exposure limited to a min/max EV range. |
| **Compensation** | Stops brighter (+) or darker (−), in every rig-controlled mode. Keyable. |
| **Meter Now** | Switches to Manual EV at the metered value, as a starting point. |
| **White-balance to the key / White balance** | Makes the key light's colour temperature read as neutral, or sets the white balance by hand (6500 K = neutral). |
| **Highlight / Shadow contrast** | Local exposure. Below 1 holds back bright highlights or lifts deep shadows. |
| **Bloom, Lens flares, Bounce light (GI)** | The glow around bright lights, flare strength, and the strength of bounced Lumen light. |

A value left at its default does not override the level. Only the values you change are written to the volume. Exposure, compensation, white balance, contrast, bloom, flares and bounce light are keyable in Sequencer and are applied in Movie Render Queue.

## Exposure matching

This applies in **Exposure: Level / Camera** mode. Presets are written around an 800 lux interior key. What that looks like depends on the camera's exposure. A scene whose auto exposure tops out at EV 5 can only expose around 40 to 100 lux, so 800 lux renders as white. **Match camera exposure** is on by default (in **Director > Adjust**, and `bMatchExposure` on the rig). It reads the exposure the camera will actually see:

- The default post-process settings.
- Every enabled Post Process Volume that is unbound or contains the camera, blended by priority.
- The camera's own post-process settings.

It honours manual exposure (aperture, shutter and ISO, or EV bias) and the auto-exposure Min/Max range, in both the legacy and the extended-luminance range modes.

The key is then metered about 1.5 stops under mid-grey. This leaves headroom for skin and light props, and for the fill and rim lights that add to the key. Each preset's brightness relative to the others is kept: a candle look stays darker than a daylight look.

- If the preset's key already exposes correctly, it is used unchanged.
- If the preset keeps the scene lights but they are already brighter than the metered key, the rig switches to **Dim** scene lights so they sit under the key. Dim is non-destructive: the original intensities return when the rig is deleted or the mode changes. With matching off, the rig instead raises its key above the scene lights.
- **Match Now** re-meters an existing rig after you change the camera or a volume. The status line shows the EV range it found.
- Turn the option off to use the preset's absolute lux, for example when you light physically for a fixed exposure.

## Quality and rendering

| Level | Use |
|---|---|
| Draft | Fastest blocking. No shadows on fills, no volumetrics, small shadow resolution. |
| Preview | The default in the viewport. |
| High | Soft area shadows and contact shadows. |
| Cinematic | Highest shadow resolution, volumetric shadows and full specular. Used automatically for Movie Render Queue renders. |

Each rig has a **viewport quality** and a **final quality**. The final quality is switched on automatically while Movie Render Queue renders, and switched back afterwards.

## Animation

Rig lights are normal light actors, so you can add them to Sequencer and key anything.

**Light Studio → Animate** writes ready-made keyframes at the playhead into the open Level Sequence. The presets are Fade In, Fade Out, Pulse, Blink, Flicker Burst, Warm → Cool, Gobo Spin, Gobo Drift, Orbit 90°, Push In and Volumetric Swell. Choose Smooth, Linear or Step easing. The light and its control component are bound to the sequence automatically.

The rig's **Rig On** and **Master dimmer** are keyable (**Key Rig State**). Procedural flicker, gobo rotation, scroll and wind sway, and light orbit are deterministic, so scrubbing and re-rendering give identical frames.

## Python

```python
import cinefx
rig = cinefx.light_selection("rembrandt")             # light the selected actors
cinefx.light_director(rig, "rim")                      # add a rim light opposite the key
i = cinefx.add_light(rig, "effect", "spot", azimuth=60, elevation=30)
cinefx.set_gobo(rig, i, "VenetianBlinds", rotation=12, contrast=1.4)
cinefx.set_ies(rig, 0, "Fresnel")
cinefx.light_variation(rig, "cool")
cinefx.save_light_rig(rig, "HeroCloseUp", note="director pass")
cinefx.apply_light_rig_asset("/Game/CineFX/LightRigs/LR_HeroCloseUp", [other_actor])

# Character-only lighting and the portrait tools (plain unreal API)
L = unreal.CineFXLightingLibrary
rig = L.create_light_rig(world, [metahuman], camera, "portrait.podcast")   # Character Only by default on characters
rig.set_scope(unreal.CineFXLightScope.CHARACTER_ISOLATED)                  # or CHARACTER / SCENE
rig.mirror_look()                                                          # key to the other side (the guest)
rig.set_editor_property("fill_level", 0.5); rig.apply_all()                # one stop more contrast
print(rig.get_lighting_ratio())                                            # e.g. 7.1 (7:1)
L.set_new_rig_character_scope(unreal.CineFXLightScope.SCENE)               # default for new rigs on characters
```

The full API is in `unreal.CineFXLightingLibrary` (runtime: presets, rigs, director, variations, gobo and IES libraries, flicker) and `unreal.CineFXLightingEditorLibrary` (editor: imports, rig assets, Sequencer, captures, the panel).

## Content

| Path | Contents |
|---|---|
| `/CineFX/Lighting/Gobos/<Category>/T_Gobo_*` | 51 procedurally generated gobo textures (1024²). Regenerate them with `Tools/gen_gobos.py`. |
| `/CineFX/Lighting/IES/IES_*` | 16 LM-63 photometric profiles. Regenerate them with `Tools/gen_ies.py`. |
| `/CineFX/Lighting/Materials/M_CineFXGobo` | The gobo light-function material. `M_CineFXBulb` is the practical bulb material. |
| `/Game/CineFX/Gobos`, `/Game/CineFX/IES`, `/Game/CineFX/LightRigs` | Your personal gobos, IES collections and Lighting Rig assets. |
| `Saved/CineFX/LightingPresets/*.json` | Your custom presets. |

`Tools/build_lighting_content.py` rebuilds the plugin's lighting content inside the editor.
