# Camera Follow & Shot Bank

The CINEFX follow camera is a procedural camera operator. Give it one or more characters and it keeps them framed. It uses a standard shot size, composes to a chosen screen position with room in front of the face, eases its moves and keeps focus on the eyes. It works live in the editor viewport, while scrubbing Sequencer, in Play, and in Movie Render Queue.

It is a component, **CINEFX Follow Camera**, that you can add to any camera: a CINEFX Camera, a Cine Camera, or a plain Camera actor.

## Quick start

1. Select a character in the level. To set up a dialogue, select two.
2. Start the follow one of three ways:
   - Right-click the character and choose **CINEFX → Follow with a CINEFX Camera**.
   - In the toolbar, choose **CINEFX Actions → Follow Selected Character**.
   - Open **Window → CINEFX Lighting → Camera Follow** and click **Follow Selected Character**.
3. The new camera is piloted, so you look through it. Play, scrub Sequencer or move the character: the framing holds.
4. **To recompose**, fly the piloted view or move the camera with the gizmo. The follow keeps the new framing: its angle, distance and screen position.

If a camera is selected or piloted, **Follow Selected Character** uses that camera instead of creating one.

## Follow modes

| Mode | What the camera does | Use it for |
|---|---|---|
| **Tripod** | Stays where it stands. It pans and tilts, and zooms when a shot size is set. | An operator on sticks, a podcast or interview camera, a wide master. |
| **Track** | Travels with the subject and keeps its offset in the world. | Walk-and-talks, tracking shots, following a character through a set. |
| **Locked to Character** | Keeps its angle on the face and swings round with the character when they turn. | Close-ups that must always see the face. |
| **Orbit** | Locked to the character while slowly circling them (Orbit speed, °/s). | Hero reveals, turntables, music videos. |
| **Over the Shoulder** | Sits behind the second target's shoulder and frames the first. | Dialogue coverage and reverses. |

## Shot sizes

Shot sizes scale to the character's measured height, so a child and an adult get the same framing.

| Size | Frame height for a 175 cm person | Shows |
|---|---|---|
| Extreme Close-Up | 16 cm | Eyes to mouth |
| Close-Up | 36 cm | Head, a hint of shoulders |
| Medium Close-Up | 58 cm | Chest up: the interview / podcast shot |
| Medium | 90 cm | Waist up |
| Cowboy | 128 cm | Mid-thigh up |
| Full Body | 225 cm | Head to toe with room |
| Wide | 480 cm | The character in their surroundings |

**Reach it by** sets how the camera gets to the size:
- **Auto:** Tripod and Over-the-Shoulder cameras zoom the lens; moving cameras change their distance.
- **Move the camera:** always change distance.
- **Zoom the lens:** always change focal length and keep the distance.

**Custom (keep current)** keeps whatever distance you set by hand. Moving the camera yourself switches to Custom automatically.

## Composition

- **Screen position:** where the tracked point (the eyes, by default) sits on screen. The default (0.5, 0.36) puts the eyes on the upper third with natural headroom. The **Left third**, **Centre** and **Right third** buttons set it in one click.
- **Look room:** extra space in front of the face, on the side the character looks toward. It is applied automatically as they turn.
- **Dead zone:** how far the subject may drift before the camera reacts. 0 keeps the subject glued in place. 0.05–0.1 gives the calm, human feel of an operator who doesn't chase every breath.
- **Track the:** eyes (default), head, chest, hips or bounds centre. A socket or bone can be set per target in the Details panel.
- **Keep everyone in frame:** with several targets, the camera backs off until all of them fit. Each target has a **Weight** for how much of the framing it gets.

## Motion and focus

- **Move damping:** how smoothly the camera body follows. It keeps pace with a steadily moving subject and eases starts, stops and turns.
- **Pan / tilt damping:** how smoothly it re-frames. **Zoom damping** does the same for zooms.
- **Look-ahead:** leads a moving subject so they walk into the frame. It is capped to a small share of the frame.
- **Avoid walls:** pulls the camera in front of anything between it and the subject.
- **Handheld:** subtle operator sway. It is computed from time, so every render of the shot is identical.
- **Focus on the eyes:** Cine cameras pull focus to the primary character's eyes every frame (MetaHuman eye bones are used when present). **Focus pull** sets how fast.

## Shot bank

**Create Shot Bank** builds standard coverage in one click, and every camera follows.

- **One character:** Wide (24 mm), Medium (35 mm), Close-Up (85 mm, locked to the face) and Profile.
- **Two characters:** adds a Two-Shot square-on to the line between them, plus both Over-the-Shoulder reverses (OTS_A and OTS_B).

Because the cameras follow, the coverage survives changes to the blocking. **Add Cameras to Sequencer** cuts between them in the open Level Sequence, starting at the playhead, for **Seconds per shot** each. That gives you an instant previs edit to trim.

## Lighting and the follow camera

On the Camera Follow page, **Light for this Camera** makes the selected lighting rig camera-aware of the follow camera, so the key and rim stay right for the shot as it moves.

## Sequencer and rendering

- The follow runs after animation and Sequencer have placed the character, so it frames the pose that is rendered.
- **Following** is keyable. Key it off to hand the camera back to its own transform keys, for example at the end of a crane move.
- Don't key the transform of a camera while it is following: the follow overrides it, and in the editor a keyed transform counts as you moving the camera.
- Movie Render Queue renders the follow exactly as previewed. The camera snaps to its framing on the first frame, and warm-up frames let the damping settle.

## Python

```python
import cinefx
cam = cinefx.follow(shot="mcu", mode="track", angle=25, lens=50)   # follows the selection
cinefx.frame(cam, x=0.36, dead_zone=0.08, handheld=0.4)            # left third, calm operator, slight sway
cams = cinefx.shot_bank()                                          # coverage for the selection
cinefx.follow_with(existing_camera, shot="cu", mode="locked")
cinefx.stop_following(cam)
```

The same functions are in Blueprint under **CINEFX | Camera**: `Follow Actors`, `Create Follow Camera`, `Create Shot Bank`, `Get Follow Component` and `Stop Following`. Every property of the component is Blueprint read/write.
