# Rendering CINEFX with Movie Render Queue

CINEFX renders through a scene view extension. The editor viewport, PIE, packaged games and Movie Render Queue all use the same render path, so the effects need no extra setup in Movie Render Queue.

## What happens during a render

1. The `CineFXMovieRender` module detects a Movie Pipeline in the *Producing Frames* state. This works with both the legacy pipeline and the graph-based pipeline.
2. Each stack switches from its **Viewport Quality** to its **Final Render Quality**, which defaults to Ultra.
3. The random seeds for grain, dust, scratches, flicker, glitches and stutter come from the **output frame number**. As a result:
   - re-rendering a frame gives the same pixels;
   - every temporal sub-sample of one output frame uses the same grain, so accumulation averages motion and not grain;
   - grain still changes at the stack's **Film Frame Rate**, which is 24 by default. A 48 fps render therefore holds each grain pattern for two frames, as real 24 fps film would.
4. Camera moves are evaluated analytically from the sequence time. This is why sub-frame motion blur matches the camera path exactly.

## Recommended settings

| Setting | Recommendation |
|---|---|
| Anti-aliasing | Temporal or spatial sample count ≥ 4 for clean motion streaks and distortion edges. CINEFX history-based effects (echo, ghosting, trails) reset per shot. |
| Warm-up frames | ≥ 8 engine warm-up frames when using trails, ghosting or light leaks that accumulate over time. |
| Camera | Use a Camera Cut track that points at the CINEFX camera. |
| Stack → Time Source | *World Time* is fine for most shots. Use *Manual* plus a linear key on **Manual Time** if a shot must line up exactly with other renders. |

## Viewport-only stacks

Tick **Viewport Only** in the stack's Preview settings to keep a look-dev stack out of final renders.

## Limitations

- **High Resolution tiling**: in the *High Resolution* setting, screen-space effects (vignette, distortion, lens flares, chromatic aberration) are evaluated per tile. Render without tiling, or turn off edge-dependent layers on tiled renders.
- **Path Tracer**: image layers apply on top of the path-traced result. Depth-based layers (depth masks, fog, telephoto compression) use the path tracer's depth buffer and work as usual.
- Camera **Time** layers set the world's time dilation in games. In Movie Render Queue, the render's own time step takes priority over them. To retime a render, use Sequencer's play rate or a Time Warp track.
