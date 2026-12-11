# CINEFX Effect Reference

Every entry below is a working effect in the CINEFX library (185 total). Add any of them from the CINEFX Studio library (double-click or drag), from Blueprint (`Add Effect`) or Python (`cinefx.add_effect(cam, "<name or id>")`).

The **Id** is stable and safe to use in scripts and preset files. This file is generated from `CineFXLibrary.cpp`.

## Lens (29)

| Effect | Id | What it does |
|---|---|---|
| Fisheye Lens | `lens.fisheye` | Equidistant fisheye projection with optional circular image. |
| Circular Fisheye | `lens.fisheye.circular` | Full circular fisheye with black surround. |
| Anamorphic Lens | `lens.anamorphic` | Anamorphic squeeze, horizontal barrel and oval geometry. |
| Wide Angle Lens | `lens.wide` | Rectilinear wide-angle stretch with mild barrel. |
| Barrel Distortion | `lens.barrel` | Classic barrel distortion (Brown-Conrady). |
| Pincushion Distortion | `lens.pincushion` | Pincushion distortion typical of long zooms. |
| Lens Warp | `lens.warp` | Mustache distortion: barrel center, pincushion edges. |
| Spherical Lens | `lens.spherical` | Spherical projection with soft roll-off at the edges. |
| Telephoto Compression | `lens.telephoto` | Depth-aware background magnification that flattens perspective. |
| Tilt-Shift Lens | `lens.tiltshift` | Miniature-world tilt-shift band with saturation boost. |
| Macro Lens | `lens.macro` | Razor-thin macro focus with strong falloff. |
| Chromatic Aberration | `lens.chromatic` | Spectral lateral color fringing toward the frame edges. |
| Lens Vignette | `lens.vignette` | Natural cos^4 lens falloff. |
| Lens Breathing | `lens.breathing` | Image scale shift as focus racks (lens breathing), shown on a looping pull. |
| Cinematic Lens Flare | `lens.flare` | Ghosts and halo generated from the actual bright sources in frame. |
| Anamorphic Flare | `lens.anamorphicflare` | Horizontal blue streak with stretched ghosts. |
| Anamorphic Streaks | `lens.anamorphicstreaks` | Long horizontal streaks from highlights. |
| Star Filter | `lens.starfilter` | Cross-screen star filter streaks. |
| Lens Dirt | `lens.dirt` | Dirt specks lit by bright sources (procedural or texture). |
| Lens Smudges | `lens.smudges` | Greasy smears that catch and spread highlights. |
| Lens Glare | `lens.glare` | Veiling glare and halo around strong lights. |
| Bloom | `lens.bloom` | Energy-conserving HDR bloom (also drives engine bloom). |
| Halation | `lens.halation` | Red-orange film halation around highlights. |
| Soft Focus | `lens.softfocus` | Dreamy soft-focus lens: sharp core with a soft overlay. |
| Diffusion Filter | `lens.diffusion` | Pro-Mist style diffusion: lifted blacks and blooming highlights. |
| Gate Distortion | `lens.gate` | Film gate weave and registration jitter. |
| Edge Softness | `lens.edgesoftness` | Corners go soft like a vintage or fast lens wide open. |
| Bokeh | `lens.bokeh` | Physically based bokeh depth of field with polygonal aperture and cat-eye. |
| Vintage Glass | `lens.vintage` | Uncoated vintage glass: strong fringing on both axes. |

## Focus & Depth (14)

| Effect | Id | What it does |
|---|---|---|
| Manual Focus | `focus.manual` | Keyable focus distance and aperture driving the physical camera's depth of field. |
| Shallow Focus | `focus.shallow` | Wide-open aperture: subject sharp, everything else melts. |
| Deep Focus | `focus.deep` | Hyperfocal focus at a small aperture: everything sharp (Citizen Kane). |
| Rack Focus | `focus.rack` | Shift focus between marks (distances or actors) with eased transitions. |
| Focus Pull | `focus.pull` | Smooth follow-focus pull from near to far (interpolated in diopters). |
| Focus Tracking | `focus.tracking` | Keeps a target actor in focus as it moves. |
| Auto Focus | `focus.auto` | Center-point autofocus with smoothing, like a camera's AF. |
| Bokeh Controls | `focus.bokeh` | Shape the bokeh: blade count, rotation, cat-eye, squeeze and highlight boost. |
| Split Diopter | `focus.splitdiopter` | Two focus planes split across the frame (De Palma). |
| Defocus Blur | `focus.defocus` | Whole-frame lens defocus with real bokeh. |
| Tilt-Shift Focus | `focus.tiltshift` | Angled plane of focus without the miniature grade. |
| Focus Breathing | `focus.breathing` | Image scale follows focus distance, like real cine primes. |
| Background Blur | `focus.background` | Blurs everything behind the focus plane (works with any camera). |
| Cinematic Background Blur | `focus.cinematicbg` | Depth-ramped background blur with bokeh. |

## Camera Movement (33)

| Effect | Id | What it does |
|---|---|---|
| Dolly In | `move.dollyin` | Camera travels toward the subject. |
| Dolly Out | `move.dollyout` | Camera travels away from the subject. |
| Truck Left | `move.truckleft` | Lateral move to camera left. |
| Truck Right | `move.truckright` | Lateral move to camera right. |
| Pedestal Up | `move.pedestalup` | Vertical rise without tilting. |
| Pedestal Down | `move.pedestaldown` | Vertical descent without tilting. |
| Pan Left | `move.panleft` | Horizontal rotation to the left. |
| Pan Right | `move.panright` | Horizontal rotation to the right. |
| Tilt Up | `move.tiltup` | Vertical rotation upward. |
| Tilt Down | `move.tiltdown` | Vertical rotation downward. |
| Dutch Angle Roll | `move.dutch` | Roll into a canted dutch angle. |
| Zoom In | `move.zoomin` | Optical zoom by changing focal length. |
| Zoom Out | `move.zoomout` | Optical zoom out. |
| Dolly Zoom (Vertigo) | `move.dollyzoom` | Dolly and zoom in opposite directions: subject size holds, background warps. |
| Orbit | `move.orbit` | Circle the subject (or a pivot in front of the lens). |
| Arc Shot | `move.arc` | Partial orbit with a gentle rise, keeping the subject framed. |
| Crane Up | `move.craneup` | Rise on a crane while tilting to hold the subject. |
| Crane Down | `move.cranedown` | Descend on a crane toward the subject. |
| Push In | `move.pushin` | Slow dramatic push combining dolly and subtle zoom. |
| Pull Back Reveal | `move.reveal` | Pull back and rise to reveal the environment. |
| Whip Pan | `move.whippan` | Very fast pan with directional motion streaks. |
| Crash Zoom | `move.crashzoom` | Sudden fast zoom with zoom blur. |
| Handheld Camera | `move.handheld` | Organic handheld drift and breathing. |
| Steadicam Float | `move.steadicam` | Slow floating motion of a stabilized rig. |
| Camera Shake | `move.shake` | Aggressive shake for impacts, explosions and action. |
| Drone Flyover | `move.drone` | Sweeping aerial forward glide with rise and tilt down. |
| Spiral | `move.spiral` | Orbit while closing in and rising. |
| Tracking Shot | `move.tracking` | Follows a subject actor keeping the framing, with smoothing. |
| Subject Lock | `move.lookat` | Keeps the camera aimed at a subject with operator-like smoothing. |
| Motion Path | `move.path` | Travels along any spline in the level. |
| Rig Rail Move | `move.rail` | Drives a Camera Rig Rail from start to end position. |
| Rig Crane Move | `move.cranerig` | Animates a Camera Rig Crane's pitch, yaw and arm length. |
| Custom Move | `move.custom` | Blend between a start and end camera-local transform and zoom. |

## Motion & Time (21)

| Effect | Id | What it does |
|---|---|---|
| Slow Motion | `time.slowmo` | Slows world time with an eased ramp. |
| Speed Ramp | `time.ramp` | Eased ramp between two playback speeds. |
| Time Remapping | `time.remap` | Key Time Scale in Sequencer for arbitrary speed curves. |
| Time Freeze | `time.freeze` | Stops world time while cameras keep moving. |
| Bullet Time | `time.bullet` | Near-frozen time with an orbiting camera. |
| Fast Motion | `time.fast` | Undercranked fast motion. |
| Ghosting Trails | `temporal.ghost` | Moving objects leave fading ghost trails. |
| Echo Motion | `temporal.echo` | Discrete delayed copies of the image (step-printing echoes). |
| Long Exposure | `temporal.longexposure` | Accumulates light over seconds like a long photographic exposure. |
| Light Trails | `temporal.lighttrails` | Only bright lights leave streaking trails. |
| Shutter Drag | `temporal.shutterdrag` | Slow-shutter smear with a sharp current frame (Wong Kar-wai). |
| Temporal Smear | `temporal.smear` | Motion-vector guided smear along movement. |
| Frame Blending | `temporal.frameblend` | Blends consecutive frames for a softer cadence. |
| Optical Flow Blending | `temporal.opticalflow` | Motion-compensated frame blending using scene velocity. |
| Freeze Frame | `temporal.freezeframe` | Holds the image (key Frozen in Sequencer). |
| Frame Stutter | `temporal.stutter` | Reduced, choppy frame rate (on twos / threes) with optional jitter. |
| Cinematic Motion Blur | `blur.cinematic` | Film shutter-angle motion blur via the engine. |
| Directional Blur | `blur.directional` | Linear blur in a chosen direction. |
| Radial Blur | `blur.radial` | Rotational spin blur around a center. |
| Zoom Blur | `blur.zoom` | Radial zoom blur from a center point. |
| Velocity Streaks | `blur.velocity` | Exaggerated streaks along per-pixel motion. |

## Reality Bending (21)

| Effect | Id | What it does |
|---|---|---|
| Liquid Warp | `dist.liquid` | Flowing, melting liquid distortion. |
| Wave Distortion | `dist.wave` | Sine-wave displacement with direction, frequency and speed. |
| Ripple Distortion | `dist.ripple` | Concentric water ripples from a center. |
| Heat Haze | `dist.heat` | Shimmering rising heat, masked to the lower frame by default. |
| Glass Distortion | `dist.glass` | Looking through textured / reeded glass. |
| Mirror Effect | `dist.mirror` | Mirror the frame left-right, top-bottom or four ways. |
| Kaleidoscope | `dist.kaleido` | Rotating kaleidoscope segments. |
| Shockwave | `dist.shockwave` | Expanding refractive shock ring (key Progress to trigger). |
| Bulge | `dist.bulge` | Radial bulge from a center. |
| Pinch | `dist.pinch` | Radial pinch toward a center. |
| Gravity Lens | `dist.gravity` | Strong localized space-bending lens (black hole). |
| Tunnel Vision | `dist.tunnel` | Edges stretch inward and darken (panic, adrenaline). |
| Swirl | `dist.swirl` | Twisting vortex around a center. |
| Displacement Mapping | `dist.displace` | Offset the image with a texture (RG) or animated noise. |
| Perspective Warp | `dist.perspective` | Keystone / perspective tilt of the image plane. |
| Fractal Distortion | `dist.fractal` | Recursive domain-warped fractal distortion. |
| Frame Offset | `dist.offset` | Static or keyed frame offset and rotation. |
| Drunk Vision | `dist.drunk` | Slow swaying warp with double vision. |
| Digital Glitch | `dist.glitch` | Block displacement, RGB shift and line tearing. |
| Pixel Sorting | `dist.pixelsort` | Brightness-threshold pixel sorting streaks. |
| Signal Interference | `dist.signal` | Rolling bars, sync loss and broadcast interference. |

## Light & Atmosphere (19)

| Effect | Id | What it does |
|---|---|---|
| God Rays | `light.godrays` | Screen-space crepuscular rays from the scene sun, occluded by geometry. |
| Volumetric Light Rays | `light.volumetric` | Long dense shafts through participating media. |
| Dust Light Rays | `light.dustrays` | Rays with drifting dust motes. |
| Light Leak | `light.leak` | Organic warm light leaking across the frame. |
| Exposure Flash | `light.flash` | Bright exposure flash (keyable trigger or automatic interval). |
| Film Burn | `light.burn` | Burning-through film transition with hot edges. |
| Light Flicker | `light.flicker` | Irregular light intensity flicker. |
| Candle Flicker | `light.candle` | Soft warm firelight breathing. |
| Strobe | `light.strobe` | Rhythmic strobe light. |
| Exposure Pulse | `light.pulse` | Beat-like exposure pulses. |
| Atmospheric Fog | `light.fog` | Depth fog that scatters toward the sun direction. |
| Backlight Haze | `light.backhaze` | Haze that blooms when shooting into the light. |
| Drifting Mist | `light.mist` | Animated drifting mist layers. |
| Glow | `light.glow` | Soft glow from bright areas. |
| Neon Glow | `light.neon` | Saturated neon glow around colored lights. |
| Highlight Diffusion | `light.highlightdiffusion` | Diffuses only the highlights, preserving shadow contrast. |
| Haze Glow | `light.hazeglow` | Wide warm veiling glow. |
| Sun Glare | `light.sunglare` | Starburst glare tracking the scene sun. |
| Light Bloom | `light.bloom` | Wide luminous bloom. |

## Film & Vintage (20)

| Effect | Id | What it does |
|---|---|---|
| Film Grain | `film.grain` | Luminance-responsive film grain, refreshed at film frame rate. |
| 35mm Modern | `film.35modern` | Clean modern negative stock. |
| 35mm Vintage | `film.35vintage` | Faded vintage release print. |
| 16mm Film | `film.16mm` | Heavier grain, weave and character. |
| Super 8 | `film.super8` | Home-movie Super 8 with gate and jitter. |
| 8mm Film | `film.8mm` | Regular 8mm: very coarse and unstable. |
| Old Film Projector | `film.projector` | Worn projector print: scratches, dust, flicker. |
| Film Scratches | `film.scratches` | Vertical emulsion scratches. |
| Dust & Hair | `film.dust` | Dust specks and hairs on the print. |
| Film Flicker | `film.flicker` | Projector brightness flicker. |
| Gate Weave | `film.weave` | Slow lateral film weave in the gate. |
| Frame Jitter | `film.jitter` | Per-frame registration jitter. |
| Frame Instability | `film.instability` | Occasional frame slips and pulsing. |
| Vintage Color Bleed | `film.bleed` | Soft chroma smearing of old color processes. |
| Film Halation | `film.halation` | Red halo from light scattering in the film base. |
| Film Gate | `film.gate` | Visible rounded film gate edges. |
| VHS Look | `film.vhs` | Tape chroma bleed, tracking noise, wobble and line jitter. |
| Analog Noise | `film.analognoise` | Analog video noise and snow. |
| CRT Look | `film.crt` | Curved CRT tube with shadow mask and scanlines. |
| CRT Scanlines | `film.scanlines` | Scanline overlay only. |

## Color & Treatment (28)

| Effect | Id | What it does |
|---|---|---|
| Oval Vignette | `matte.oval` | Oval vignette following frame aspect. |
| Rectangular Vignette | `matte.rect` | Soft rectangular edge darkening. |
| Tunnel Vignette | `matte.tunnel` | Narrow dark tunnel with edge pull. |
| Letterbox 2.39:1 | `matte.239` | Scope aspect ratio matte. |
| Letterbox 1.85:1 | `matte.185` | Flat theatrical aspect ratio matte. |
| Pillarbox 4:3 | `matte.43` | Academy / TV 4:3 pillarbox. |
| Teal and Orange | `color.tealorange` | Blockbuster complementary grade: teal shadows, warm skin. |
| Bleach Bypass | `color.bleach` | Silver retention: desaturated, high contrast, gritty. |
| Cross Processing | `color.cross` | Slide film in C-41: shifted curves, punchy color. |
| Desaturated Cinema | `color.desat` | Muted, cool, restrained palette. |
| Black and White | `color.bw` | Monochrome with lens filter channel mix. |
| Sepia | `color.sepia` | Warm toned monochrome. |
| Technicolor-Inspired | `color.technicolor` | Three-strip dye-transfer saturation. |
| Split Toning | `color.split` | Different hues in shadows and highlights. |
| Color Isolation | `color.isolate` | Keep one hue, desaturate the rest (Sin City). |
| Infrared | `color.infrared` | False-color infrared: white foliage, dark skies. |
| Night Vision | `color.nightvision` | Image intensifier: green phosphor, noise, vignette. |
| Thermal Vision | `color.thermal` | Thermal camera palettes (ironbow, rainbow, white hot). |
| Monochrome Tint | `color.monotint` | Single-color tinted monochrome. |
| High Contrast | `color.highcontrast` | Punchy contrast with deep blacks. |
| Faded Film | `color.faded` | Lifted blacks, soft highlights, gentle color. |
| Lifted Blacks | `color.lifted` | Matte black floor. |
| Crushed Blacks | `color.crushed` | Inky, crushed shadows. |
| Color Temperature Shift | `color.temperature` | Warm / cool white balance shift. |
| Shadow and Highlight Tint | `color.shadowhigh` | Independent shadow and highlight tints. |
| Retro Film Grade | `color.retro` | Warm 70s print grade with green shadows. |
| Posterize | `color.posterize` | Reduced tonal levels. |
| Custom Grade | `color.custom` | Lift / gamma / gain, temperature, tint, saturation, contrast. |
