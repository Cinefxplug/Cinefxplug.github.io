# Scripting CINEFX (Python and Blueprint)

The whole plugin is scriptable. The Studio uses the same functions described here, so a script builds exactly the same stack as the UI does.

## Python helpers (`Content/Python/cinefx.py`)

Python can import the plugin's `Content/Python` folder automatically:

```python
import cinefx

cinefx.list_effects("film")                     # ids and names in a category
cinefx.list_presets()

cam = cinefx.create_camera(preset="Epic Cinema", label="Hero")
cinefx.add_effect(cam, "Rack Focus")
cinefx.add_effect(cam, "film.grain", intensity=0.5)
cinefx.apply_preset(cam, "Vintage Film", append=True)
cinefx.set_quality(cam, viewport="draft", final="ultra")

cinefx.export_stack(cam, "D:/Looks/Hero.json")
cinefx.import_stack(cam, "D:/Looks/Hero.json")
cinefx.export_all_presets("D:/Looks/BuiltIn")

seq = cinefx.create_shot_sequence(cam, "Hero_Shot", seconds=8)
cinefx.render_with_mrq(seq, output_dir="D:/Renders/Hero")
```

`cinefx_demo.build()` lays out one camera for each of the nine required presets, plus an orbiting hero camera.

## Raw API

| Python | Blueprint | Notes |
|---|---|---|
| `unreal.CineFXBlueprintLibrary.get_or_add_stack(actor, create)` | Get Or Add Stack | |
| `...add_effect(actor, "Anamorphic Lens")` | Add Effect | id or display name |
| `...apply_preset(actor, "Music Video", append)` | Apply Preset | built-in presets |
| `...get_effect_library()` / `get_effects_in_category(cat)` | Get Effect Library | `CineFXEffectInfo` structs |
| `...stack_to_json(stack, name)` / `apply_json_to_stack(stack, json, append)` | Stack To Json / Apply Json To Stack | |
| `...export_preset_file` / `import_preset_file` | Export / Import Preset File | |
| `...apply_stack_to_cameras(stack, [actors])` | Apply Stack To Cameras | |
| `...spawn_cine_fx_camera(world_ctx, transform, preset)` | Spawn CineFX Camera | |
| `...set_global_quality(world_ctx, viewport, final)` | Set Global Quality | |
| `stack.add_layer(cls)`, `remove_layer`, `duplicate_layer`, `move_layer`, `set_layer_index`, `clear_stack`, `reset_all_layers` | same | stack editing |
| `stack.capture_snapshot()`, `apply_snapshot(snap, append)`, `apply_profile()`, `copy_stack_to([actors])` | same | |
| `stack.play_camera_preview()`, `stop_camera_preview()`, `restart_camera_moves()` | same | camera layers |

Layer properties use the standard `set_editor_property` / `get_editor_property` calls:

```python
layer = cinefx.add_effect(cam, "Film Grain")
layer.set_editor_property("intensity", 0.7)
layer.set_editor_property("blend_mode", unreal.CineFXBlendMode.OVERLAY)
mask = layer.get_editor_property("mask")
mask.set_editor_property("type", unreal.CineFXMaskType.RADIAL)
layer.set_editor_property("mask", mask)
```

## Preset JSON format

```json
{
  "format": "cinefx-stack",
  "version": 1,
  "name": "My Look",
  "description": "...",
  "accentA": { "r": 0.9, "g": 0.55, "b": 0.2, "a": 1 },
  "accentB": { "r": 0.1, "g": 0.3, "b": 0.4, "a": 1 },
  "layers": [
    {
      "layerClass": "/Script/CineFX.CineFXFilmLayer",
      "libraryId": "film.grain",
      "properties": { "Intensity": "0.600000", "GrainSize": "1.400000" }
    }
  ]
}
```

Property values use Unreal's text export format. Unknown property names are ignored, so preset files remain loadable after an upgrade.

## Lighting

The lighting system has its own Python and Blueprint API:

- `unreal.CineFXLightingLibrary` (runtime): presets, `create_light_rig`, `run_director_task`, `make_variation`, gobo and IES libraries, `evaluate_flicker`, and JSON import and export.
- `unreal.CineFXLightingEditorLibrary` (editor): gobo and IES import, text gobos, Lighting Rig assets, Sequencer animation presets, shot import and bake, view captures, and `open_lighting_panel`.

The `cinefx` module wraps both. Examples:

- `cinefx.light_selection("rembrandt")`
- `cinefx.set_gobo(rig, 0, "TreeBranches")`
- `cinefx.save_light_rig(rig, "Hero")`

See [Lighting.md](Lighting.md#python) for the full list.
