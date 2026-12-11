# Installing CINEFX

## Requirements

- Unreal Engine **5.8** on Windows 64-bit, with DX12 SM6 or Vulkan SM6. Download the zip that matches your engine version.
- These engine plugins, which CINEFX enables for you: **Movie Render Queue**, **Level Sequence Editor** and **Python Editor Script Plugin**.
- No compiler is needed. CINEFX ships ready to run and works in both Blueprint and C++ projects.

## Option A: project plugin (recommended)

1. Close the editor.
2. Unzip, then copy the `CineFX` folder to `<YourProject>/Plugins/CineFX/`. Create the `Plugins` folder if it does not exist.
3. Open the project.
4. Check that **Edit → Plugins → Virtual Production → CINEFX** is enabled.
5. Open **Window → CINEFX Studio**. Your 2-day free trial starts now. When you buy, activate your key in **Window → CINEFX License**. See [License.md](License.md).

## Option B: engine plugin

Copy the folder to `<UE_5.x>/Engine/Plugins/Marketplace/CineFX/`. CINEFX then appears in every project.

## Packaging games

Games packaged with CINEFX include its runtime with no license check. Packaging a game works the same as with any other plugin.

## First run

- The first time a CINEFX camera renders, the engine compiles the CINEFX shaders: 6 compute shader files with quality permutations. This takes a few seconds to a minute and happens once per shader platform. It is then stored in the Derived Data Cache.
- Profiles you save are created in `/Game/CineFX/Profiles` by default. Preset thumbnails are stored in `<Project>/Saved/CineFX/Thumbnails`.

## Uninstalling

Delete `Plugins/CineFX`. Cameras keep their `CineFX Stack` and layer components as unknown components until you remove them. The engine camera settings themselves were never modified, so removing the components restores the original image.
