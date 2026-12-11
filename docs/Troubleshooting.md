# Troubleshooting CINEFX

### I don't see any effect in the viewport

1. The viewport must **look through** the camera. Click **Pilot Camera** in the Studio, or use the Sequencer camera-cut view. A stack renders only for the camera it is on; the free editor camera never shows it.
2. Check **Effects On** in the Studio header, the layer's eye icon, its **Intensity**, and **Master** intensity.
3. Run `r.CineFX.Enable` in the console. It must be `1`.
4. The viewport must be **Realtime** (`Ctrl+R`). Piloting turns this on.
5. The stack's **Preview In Editor** option must be enabled.

### Camera moves don't play in the editor

Automatic moves only animate in the editor after you click **Play Camera Moves**. This keeps the camera from drifting while you work. They always play in PIE, in games and in Movie Render Queue. To time a move precisely, set **Source** to **Keyed** and key **Progress**.

### My camera moved / its focus changed after using a camera layer

Camera layers record the camera's rest pose and restore it when stopped, disabled, deleted or saved. If you moved the camera while a move was playing, the new position becomes the rest pose. Click **Stop Preview** to return to it, or use Undo.

### The render does not match the viewport

- Compare the **Viewport** and **Render** quality tiers. They are separate on purpose; set both to the same tier when checking a match.
- If **Viewport Only** is ticked, the stack is skipped in renders.
- High-resolution tiling splits screen-space effects per tile. See [MovieRenderQueue.md](MovieRenderQueue.md).
- Time-based noise follows the output frame number in renders and wall time in the viewport. Use **Time Source → Manual** if both must match exactly.

### Grain or flicker looks smeared in renders

Movie Render Queue's temporal sub-samples share one grain seed per output frame, so grain should stay sharp. If it smears, check that **Film Frame Rate** is not 0. At 0, grain refreshes on every sub-sample.

### Shader compile errors on first launch

Delete `<Project>/DerivedDataCache` and `<Project>/Intermediate/ShaderAutogen`, then restart. Include the `LogShaderCompilers` lines from `Saved/Logs/<Project>.log` when you report an issue. CINEFX needs Shader Model 6 (DX12, Vulkan SM6 or Metal SM6).

### "Bake to Sequencer" says there is no sequence

Open the Level Sequence in Sequencer first. The bake writes into the sequence that is currently focused, at its display rate.

### Performance

- Use **Draft** quality while blocking.
- Atmosphere, ghosting, trails and bokeh layers are the most expensive.
- `stat gpu` lists CINEFX passes under `CineFX`.
- Set `r.CineFX.QualityOverride 0` to drop every stack to Draft temporarily.

### Python: `module 'unreal' has no attribute 'CineFXBlueprintLibrary'`

The plugin is not loaded. Enable it in **Edit → Plugins** and restart the editor.
