# Render: visual note

**Look.** Clear sunny afternoon. Sun at about 38 degrees elevation from the south-west, warm white (#fff0d6, intensity 3.3).
Deep blue zenith (#2a66d9) fading to a pale hazy horizon (#c4d8ea), with sparse drifting cumulus. Shade is lit by the
sky environment map (0.5) plus a hemisphere light with a grass-green bounce (#5f6e3c, 0.4). ACES Filmic, exposure 0.95.
All values are in `look.ts`.

**Fog.** Linear fog from 300 m to 2400 m in the exact horizon color, so distant geometry melts into the sky.

**Shadows.** PCF soft shadows from one sun. The shadow box follows the focus, leads it along the direction of travel and
snaps to whole texels (kit `shadowFrame`). Box size and texel size per tier:
high is 120 m on a 4096 map (2.9 cm), medium is 100 m on 2048 (4.9 cm), low is 80 m on 1024 (7.8 cm).

**Post** (medium and high only). MSAA x4 half-float target, then bloom (threshold 2.5 HDR, strength 0.32), then the
look pass, then OutputPass. The look pass adds heat shimmer on distant ground-level pixels (selected by depth),
a radial speed blur at the screen edges from 45 to 90 m/s of focus speed, and a vignette (0.26).

**For other agents.**
- Brake lights, start lights and any other glowing part: `emissiveIntensity` >= 4 so it crosses the bloom threshold.
  Sunlit paint stays near 1 and does not bloom.
- Road paint and decals: the camera near plane is 0.05 m, so depth precision is coarse far away. Lift decals at least
  0.02 m and use `polygonOffset` (-2, -4), as the skid marks do.

**Effects** (`effects.ts`). Three draw calls: puffs (tire smoke #e4e3df, grass dust #8d8158 to #77794a), sparks
(#fff1c2 to #ff7a1e, additive HDR, these bloom) and skid marks (#121212, alpha 0.25-0.7, 2000-segment ring).
Caps: 1024 puffs, 384 sparks, 2000 skid segments. Particles are seeded (`createEffects(scene, seed)`), so a replay with
the same inputs and seed reproduces them.

**Assets.** No texture or mesh files are generated. Smoke, sparks and skid tread are drawn procedurally in shaders, so
the asset manifest has nothing to record.
