---
title: "Solar geometry: sun path, tilt, azimuth and row spacing"
weight: 3
date: 2026-12-05
description: "Tilt, azimuth and elevation angles for Bangladesh, the noon-elevation formula, orientation losses, and how to calculate row spacing without shading."
days: ["Day 3", "Day 4", "Day 6"]
tags: ["solar PV", "tilt angle", "azimuth", "row spacing", "sun path"]
---

## Quick reference

- The sun path changes with the seasons because Earth's axis is tilted **23.44°**. Summer: high sun, short shadows. Winter: low sun, long shadows.
- **Tilt (β):** angle between panel and ground. Bangladesh (20.5–26.5° N): fixed tilt **≈ 20–25°**; Dhaka GSA optimum = **23°**.
- **Azimuth:** direction the panel faces, clockwise from true north (N 0°, E 90°, **S 180°**, W 270°). Bangladesh → **true south, 180°**.
- **Module azimuth** is fixed; **solar azimuth** moves all day. Output peaks when they line up (noon for a south-facing panel).
- **Elevation (α):** sun's height above the horizon. Lowest at winter noon, which drives shading design.
- Design order: sun path → tilt → azimuth → shade analysis → structure.

<p class="bn">বাংলা: বাংলাদেশে প্যানেল ট্রু সাউথে (180°), টিল্ট প্রায় অক্ষাংশের সমান (20–25°)। শীতে সূর্য সবচেয়ে নিচু, তাই রো স্পেসিং শীতের হিসাবে করতে হয়।</p>

## Formulas

<div class="fx">Declination   δ = 23.45° × sin[360/365 × (284 + n)]       n = day of year
Noon elevation α = 90° − φ + δ                             φ = latitude
Any hour      sin α = sin φ·sin δ + cos φ·cos δ·cos h      h = 15° per hour from noon
Tilt rules    φ < 25°: β ≈ 0.87 × φ      25–50°: β ≈ 0.76 × φ + 3.1°
Row spacing   h_p = L·sin β,   D = L·cos β + h_p·cos γ / tan α     (γ = sun azimuth from south; 0 at noon)</div>

| Dhaka (φ = 23.74°) | δ | Noon elevation |
|---|---|---|
| Equinox (21 Mar / 23 Sep) | 0° | 66.3° |
| Summer solstice (21 Jun) | +23.44° | 89.7° |
| Winter solstice (21 Dec) | −23.44° | **42.8°** |

## Worked example: row spacing in Dhaka

Panel length L = 2.28 m (550 W module, portrait), β = 23°.

- Back-edge height h_p = 2.28 × sin 23° = **0.89 m**; horizontal footprint 2.28 × cos 23° = 2.10 m.
- **Winter-noon only:** shadow = 0.89 ÷ tan 42.8° = 0.96 m → pitch D = **3.06 m (1.34 × L)**.
- **Shade-free 9 am–3 pm on 21 Dec:** at 9 am α = 25.7°, γ = 46° → shadow along N–S = 0.89 × cos 46° ÷ tan 25.7° = 1.29 m → pitch D = **3.38 m (≈ 1.5 × L)**.

Class example (Mohakhali): L = 31 in, β = 23.8°, α = 42.76° → h = 12.53 in, shadow 13.53 in, D = **41.9 in**. Same method, winter-noon basis.

## Orientation losses (rule of thumb for Bangladesh)

| Facing | Approx. annual loss vs true south |
|---|---|
| SE / SW | 1–5 % |
| E / W | 10–20 % |
| NE / NW | 20–30 % |
| N | 30–40 % — avoid |

Treat these as rough; for a real roof, model the exact tilt and azimuth in PVGIS or Global Solar Atlas.

<p class="fix"><strong>Class corrections:</strong> (1) The 25–50° tilt rule was given as "0.7 × latitude + 31". The published rule is <strong>0.76 × latitude + 3.1°</strong> (Jacobson & Jadhav, 2018). For Dhaka (below 25°) the 0.87 × φ rule gives 20.7°, while GSA's site optimum is 23°: prefer the tool's value. (2) "Row spacing ≈ 3 × panel length" is far too conservative for Bangladesh. The calculation above gives 1.3–1.5 × L. Use the formula.</p>

## Checklist

<ul class="check">
<li>Confirm true south on site (compass + Google Maps). Magnetic declination in Bangladesh is near 0°.</li>
<li>Take tilt from GSA/PVGIS OPTA; fixed roof systems stay at one tilt all year.</li>
<li>Check obstacles to the south (water tank, parapet, trees, taller buildings) with shadow = h ÷ tan α at winter low sun.</li>
<li>Calculate row pitch for the design window (e.g. 9 am–3 pm on 21 Dec), not a rule of thumb.</li>
<li>Avoid north-facing planes; model E/W roofs before quoting yield.</li>
</ul>

## Sources

- Jacobson & Jadhav (2018), "World estimates of PV optimal tilt angles and ratios of sunlight incident upon tilted and tracked PV panels relative to horizontal panels", *Solar Energy* 169.
- [NOAA solar calculator](https://gml.noaa.gov/grad/solcalc/) for sun position.
- [University of Oregon sun path chart program](http://solardata.uoregon.edu/SunChartProgram.html).
- [Global Solar Atlas](https://globalsolaratlas.info) (OPTA values).
