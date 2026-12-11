# CINEFX User Guide

## Concepts

**Stack.** `CineFX Stack` is a component that you add to any camera actor: a Cine Camera, a Camera Actor, a Camera Rig actor or your own Blueprint. The `CineFX Camera` actor is a Cine Camera that already has a stack.

**Layers.** Each effect is a layer component next to the stack. Layers run in stack order, from top to bottom. There are three kinds:

| Kind | Examples | What it changes |
|---|---|---|
| Image layers | lens, distortion, light, film, color | GPU passes on the rendered image, plus engine post-process values written into the view's final settings |
| Camera layers | moves, focus and time | The camera itself: its transform, focal length, focus distance, aperture and time dilation |
| Hybrid | Crash Zoom, Whip Pan | A camera move plus motion streaks |

**Non-destructive.** CINEFX never writes into the camera's own post-process settings. Camera layers record the camera's *rest pose* and put it back before the level is saved. Disabling a layer or the whole stack returns the original image and camera.

## CINEFX Studio

Open it with **Window → CINEFX Studio** or the **CINEFX** toolbar button.

### Header

| Control | What it does |
|---|---|
| Target pill | The camera the Studio edits. It follows your viewport selection; tick **Lock** to pin it. |
| New CINEFX Camera | Spawns a CINEFX Camera at the current view and pilots it, so the viewport looks through it live. |
| Pilot Camera | Locks the active viewport to the target, or releases it. |
| Effects On / Bypassed | Master enable for the stack. |
| MASTER | Scales every layer. It is keyable on the stack in Sequencer. |
| Before / After | A split-screen wipe. The left side shows the untouched image. The number next to it sets the wipe position. |
| VIEWPORT / RENDER | Quality for the viewport and game, and quality used automatically during Movie Render Queue renders. |
| Undo / Redo | The editor transaction history. Every Studio action is undoable. |

### Effect library (left)

- **Search** matches names, keywords, descriptions and categories. For example: `anamorphic`, `vhs`, `rack`, `35mm`, `glitch`.
- **Star** an effect to pin it into **Favorites**. Favorites are saved per user.
- To **add** an effect, double-click it, click **+**, or **drag** it onto the stack. When you drop between two layers, it is inserted there.
- If no camera is targeted, adding an effect creates a CINEFX Camera for you.

### Effect stack (center)

Each row has a drag grip, an enable (eye) button, the category color, the name, **intensity** (0–1), **blend mode**, up/down, duplicate, reset and delete.

- **Drag rows** to reorder them.
- **Right-click** a layer for these options:
  - **Create Variation**: duplicates the layer and varies its keyable parameters by up to ±20%.
  - **Animate in Sequencer**: binds the layer in the open Level Sequence and keys its intensity.
  - **Copy Layer** / **Paste Layer Settings**.
  - **Reset to Library Look**.
- Header buttons:
  - **Copy stack**: puts the stack on the clipboard as JSON.
  - **Paste**: appends a stack, or pastes a single layer.
  - **Reset All**.
  - **Clear**.
- Footer buttons:
  - **Play Camera Moves**: previews moves, focus pulls and time effects in the editor.
  - **Bake to Sequencer**: turns camera layers into transform, focal length, focus and aperture keys.
  - **Apply to Selected Cameras**.
- **Keyboard:**

  | Keys | Action |
  |---|---|
  | `Del` | Delete the layer |
  | `Ctrl+D` | Duplicate the layer |
  | `Ctrl+C` / `Ctrl+V` | Copy or paste the layer |
  | `Ctrl+Shift+C` | Copy the stack |
  | `Tab` | Flip A/B |

### Parameters (right)

This is the standard Unreal details panel for the selected layer. With no layer selected it shows the stack's settings.

- Right-click any value to **Reset to Default**, **Copy** or **Paste** it.
- Values with a key icon can be keyed directly into Sequencer.
- The **Mask** section limits a layer to part of the frame: radial, linear, box, a depth range or a luminance range. It has feather and invert controls.

### Presets (bottom center)

- The cards show the built-in presets, your **profile assets** and any **imported** JSON files. Cards display a captured thumbnail when one exists and a gradient otherwise.
- Double-click a card to **apply** it, which replaces the stack. Right-click for:
  - **Add on Top of Stack**
  - **Apply to Selected Cameras**
  - **Load into Slot A/B**
  - **Capture Thumbnail**
  - **Export to JSON**
  - **Save as Profile Asset**
  - **Browse to Asset**
- Header icons:
  - **Save profile**: saves the current stack as a `CineFX Profile` asset with a viewport thumbnail.
  - **Import JSON**.
  - **Export JSON**.
  - **Capture thumbnail**: captures a thumbnail for the selected card.
- The star on a card makes it a favorite. Favorites are listed first, and the star toggle above the grid shows favorites only.

### A/B comparison

1. Build look A and click **Store A**.
2. Change the stack (or apply another preset) and click **Store B**.
3. Click **A** / **B**, the swap button, or press `Tab` to flip between the two looks on the live camera.

## Camera layers

| Setting | Meaning |
|---|---|
| Source: Automatic | Plays over **Duration** seconds after **Start Delay**, with **Loop Mode** (Once, Loop, Ping-Pong) and **Easing**. |
| Source: Keyed | Uses the **Progress** value (0–1). Key it in Sequencer for exact timing. |
| Ignore Time Dilation | Keeps moves at real speed during slow motion. |

Move types:

- Dolly, Truck, Pedestal, Pan, Tilt, Roll, Zoom, Dolly Zoom, Orbit, Arc, Crane, Push In, Pull Back Reveal, Whip Pan, Crash Zoom, Handheld, Drone Flyover, Spiral and Tracking.
- **Look At** and **Follow Path** use a spline actor.
- **Rail Rig** and **Crane Rig** drive Camera Rig Rail and Crane actors.
- **Custom** interpolates between start and end transforms.

Focus modes:

- Manual, Shallow, Deep (hyperfocal) and Background Blur.
- **Rack Focus**: a list of timed keys.
- **Focus Pull**: interpolation in diopters, as a focus puller works.
- **Tracking**: follows a subject.
- **Auto Focus**: traces from the screen center.
- **Focus Breathing**: changes the field of view with focus distance.

## Sequencer

- Every keyable value appears when you add a layer component's track. Click the key icons in the parameter panel, or use **Animate in Sequencer**.
- For frame-exact scrubbing of grain and noise, set the stack's **Time Source** to **Manual** and key **Manual Time** linearly.
- **Bake to Sequencer** turns procedural camera moves into editable keys and then disables the baked layers.

## Blueprint

Every stack function is Blueprint-callable, along with the `CineFX` function library: Add Effect, Apply Preset, Spawn CineFX Camera, Export/Import Preset File, Apply Stack To Cameras and Set Global Quality. See [Scripting.md](Scripting.md).

## Profiles

A `CineFX Profile` is a data asset that holds a stack snapshot. Create one in either of these ways:

- the Studio's save button;
- **Content Browser → Add → CINEFX → CINEFX Profile**. It captures the selected camera's stack.

Assign a profile to a stack's **Profile** field and tick **Apply Profile On Begin Play** to load a look at runtime.

## Quality tiers

| Tier | Use |
|---|---|
| Draft | Fastest. Use for blocking and scrubbing on slower GPUs. |
| Preview | Balanced. This is the viewport default. |
| Cinematic | High sample counts. |
| Ultra | Highest sample counts. This is the render default. |

To force a tier on every stack, use the console command `r.CineFX.QualityOverride 0-3`, or **Set Global Quality** in Blueprint. `-1` restores each stack's own tier. `r.CineFX.Enable 0` turns CINEFX off globally.
