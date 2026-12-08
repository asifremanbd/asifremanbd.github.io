---
title: "Solar Panel Row Spacing: How Far Apart Should the Rows Be?"
slug: "solar-panel-row-spacing"
date: 2026-12-08T22:10:00+06:00
lastmod: 2026-12-08
label: "array layout"
description: "How to calculate the gap between solar panel rows on a flat roof so one row doesn't shade the next, with worked examples for the UK, Spain, Dubai and the US."
image: "/social/2026-12-08-solar-panel-row-spacing/banner.jpg"
tags: ["solar row spacing", "inter-row spacing", "solar panel shading", "flat roof solar", "ground coverage ratio", "sun elevation", "winter solstice"]
answer: "Row spacing is set by the shadow of one row at the **lowest sun you design for**, usually the winter solstice. With row width **W**, tilt **β**, sun elevation **α** and the sun's angle from due south **γ**: height **H = W sin β**, shadow gap **G = H × cos γ ÷ tan α**, and row pitch **P = W cos β + G**. For a 1.13 m landscape row at 15° in London, that is about **2.2 m** front-to-front at winter noon; for a 1.72 m portrait row at 20° in Dubai, about **2.3–2.5 m**. Lower tilt cuts the spacing far more than it cuts the yield."
takeaways:
  - "Pick the design condition first: winter solstice, and a shade-free window such as 10:00–14:00 (or 9:00–15:00 in sunny low latitudes)."
  - "H = W × sin β. Gap G = H × cos γ ÷ tan α. Pitch P = W × cos β + G."
  - "Winter noon sun elevation (northern hemisphere): α = 90° − latitude − 23.44°."
  - "The gap per metre of row height grows fast with latitude: about 1.1 m in Dubai, 2.0 m in Madrid, 3.7 m in London at winter noon."
  - "Lower tilt = shorter shadow. On a UK flat roof, 10–15° racks get far more panels on the roof for a small loss per panel."
  - "The \"3 × panel length\" rule is only a rough figure for steep tilts at high latitude. In the Gulf it wastes half the roof."
  - "Check parapets, water tanks and stair cores the same way: their shadow uses the same formula."
faq:
  - q: "What is the rule of thumb for solar row spacing?"
    a: "There isn't a safe single one. The gap behind a row is roughly its raised height multiplied by a factor that depends on latitude: about 1.1 in Dubai, 2.0 in Madrid and 3.7 in London at winter noon. Calculate it with the formula for your latitude, tilt and design hours."
  - q: "Why design for the winter solstice?"
    a: "It is the day the noon sun is lowest, so shadows are longest. Rows spaced for the solstice are shade-free at that hour for the rest of the year. At high latitudes some winter shading is accepted, because December produces little energy anyway."
  - q: "Is noon the worst time of day?"
    a: "No. Morning and afternoon sun is lower, so shadows are longer, even though the sun is no longer straight behind the rows. In London a row spaced for winter noon is shaded at 10:00. Choose the window you want shade-free (for example 10:00–14:00) and check the lowest sun in that window, using the azimuth correction."
  - q: "What is ground coverage ratio (GCR)?"
    a: "The row width divided by the row pitch, GCR = W ÷ P. A GCR of 0.5 means half the roof's depth is covered by panels. Higher GCR fits more panels but means more row-to-row shading."
  - q: "Does the panel's mounting height above the roof change the spacing?"
    a: "Not between identical rows: what matters is the height of the top edge above the bottom edge of the next row, which is W sin β. It does matter for obstacles such as a parapet, whose shadow must clear the lowest edge of the first row."
  - q: "Should I mount panels portrait or landscape on a flat roof?"
    a: "Landscape rows are lower, so they cast shorter shadows and need less wind ballast. Portrait rows have fewer, longer rows. Run both layouts in the design tool and compare total annual kWh for the roof, not per panel."
  - q: "What about east-west racks?"
    a: "Low-tilt east-west tents face away from each other, so they barely shade one another and need only a maintenance walkway between them. They give less energy per panel but often more per square metre of roof."
sources:
  - "Inter-row spacing geometry: H = W sin β, B = W cos β, G = H cos γ / tan α, P = B + G; noon altitude α = 90° − |latitude − declination|, declination −23.44° at the December solstice (SurgePV, 'Inter-row spacing for solar panels', November 2026, with SAM and PVsyst profile-angle definitions)."
  - "NREL System Advisor Model (SAM): ground coverage ratio, row spacing = row side length ÷ GCR. PVsyst: shading limit (profile) angle tan p = tan α / cos γ."
  - "pvlib-python solar position (author's calculation for 21 December 2026, solar time): London 51.5° N noon 15.1°, 10:00 10.6° at 28° from south; Madrid 40.4° N noon 26.2°, 10:00 20.4°; Dubai 25.2° N noon 41.4°, 10:00 33.4°, 09:00 24.8° at 45.5° from south; Phoenix 33.45° N 10:00 26.3°."
  - "European Commission JRC, PVGIS 5.3 user manual: horizon file input and calculated horizon for far shading."
  - "IEC 62548-1: PV array design requirements; IEC 61215 / IEC 61730 and the module manufacturer's installation manual (allowed mounting, clamp zones)."
  - "Planning Portal (England), permitted development for solar on flat roofs: highest part of the PV equipment not more than 600 mm above the highest part of the roof (updated 27 August 2026)."
  - "BS EN 1991-1-4 (Eurocode 1) wind actions; MCS MIS 3002 (UK) installation and shading assessment."
  - "International Fire Code 1205 and International Residential Code R324 (as adopted locally): rooftop PV access pathways and setbacks."
---

## The geometry in one drawing

<figure class="dg"><svg viewBox="0 0 760 460" role="img" aria-label="Side view of two tilted solar panel rows on a flat roof: row width W at tilt beta gives height H and depth B; the sun ray at elevation alpha over the top of the front row sets the shadow gap G; row pitch P equals B plus G" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="460" fill="#EEF3FA" rx="18"/>
<g stroke="#0F1B2D" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M30 360 H730" stroke-width="4"/>
<path d="M80 360 L290 270" stroke-width="12" stroke="#9CC2FF"/>
<path d="M80 360 L290 270" stroke-width="3"/>
<path d="M500 360 L710 270" stroke-width="12" stroke="#9CC2FF"/>
<path d="M500 360 L710 270" stroke-width="3"/>
<path d="M290 270 V360" stroke-width="3" stroke-dasharray="6 7"/>
<path d="M710 270 V360" stroke-width="3" stroke-dasharray="6 7"/>
<path d="M60 150 L500 360" stroke="#FFB020" stroke-width="5"/>
<path d="M130 360 A50 50 0 0 0 126 340" stroke-width="3"/>
<path d="M440 360 A60 60 0 0 0 446 334" stroke-width="3"/>
</g>
<circle cx="60" cy="150" r="26" fill="#FFB020" stroke="#0F1B2D" stroke-width="3"/>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M80 392 H290"/><path d="M80 384 V400"/><path d="M290 384 V400"/>
<path d="M290 392 H500"/><path d="M500 384 V400"/>
<path d="M80 426 H500"/><path d="M80 418 V434"/><path d="M500 418 V434"/>
</g>
<g fill="#0F1B2D" font-size="16" text-anchor="middle">
<text x="168" y="296" font-weight="800">W</text>
<text x="146" y="350" font-size="15">β</text>
<text x="314" y="320" font-weight="800">H</text>
<text x="185" y="386" font-size="15">B = W cos β</text>
<text x="395" y="386" font-size="15">G = H cos γ ÷ tan α</text>
<text x="290" y="452" font-weight="800">P = B + G (row pitch)</text>
<text x="424" y="350" font-size="15">α</text>
<text x="120" y="120" font-size="15" text-anchor="start">lowest design sun</text>
<text x="604" y="300" font-size="15">next row</text>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round">
<rect x="470" y="40" width="260" height="150" rx="14" fill="#fff"/>
</g>
<g fill="#0F1B2D" font-size="15">
<text x="490" y="72" font-weight="800" font-size="17">Formulas</text>
<text x="490" y="98">H = W × sin β</text>
<text x="490" y="122">G = H × cos γ ÷ tan α</text>
<text x="490" y="146">P = W × cos β + G</text>
<text x="490" y="172" font-size="13">winter noon: α = 90° − lat − 23.44°</text>
</g>
</svg><figcaption>The shadow of the front row's top edge must land at or before the bottom edge of the next row at the lowest sun you design for.</figcaption></figure>

## Why rows shade each other

On a pitched roof the panels lie flush and row spacing never comes up. On a **flat roof** (common on apartments, Gulf villas and modern extensions) or on the ground, panels sit on racks tilted towards the sun, one row behind another. When the sun is low, the front row's shadow falls on the bottom of the row behind.

That matters more than the shaded area suggests. Panels in a string are in series, so a shadow across the bottom cells of one row pulls down the current of the whole string until the bypass diodes kick in. The bypass-diode sections in most modules run along the long side. In **landscape**, a shadow along the bottom edge covers one section, its diode bypasses it and the rest of the module keeps working; in **portrait**, the same shadow touches the bottom cells of every section and can drag the whole module down. Either way, a shadow you could have designed out costs energy every winter day.

The design job is to decide **when** you want the rows completely shade-free, and space them for that.

## How to calculate row spacing

### 1. Choose the design condition

- **Date:** the winter solstice (about 21 December in the northern hemisphere), when the sun is lowest.
- **Time window:** solar noon only (minimum spacing), 10:00–14:00 solar time (a common compromise), or 9:00–15:00 (sunny low latitudes, where morning sun is valuable).

At high latitudes a fully shade-free winter is not realistic: in London the sun is only 5° above the horizon at 09:00 on 21 December. December produces little energy there, so designers accept some winter shading and space for noon or a narrow midday window.

### 2. Find the sun's position

At **solar noon** on the winter solstice, in the northern hemisphere:

<div class="fx">α_noon = 90° − latitude − 23.44°        γ = 0 (sun due south)
London 51.5° N → 15.1°     Madrid 40.4° N → 26.2°
Phoenix 33.45° N → 33.1°   Dubai 25.2° N → 41.4°</div>

For other hours, read elevation and azimuth from a sun-path chart, PVGIS, NOAA's solar calculator or the design software. **γ** is the angle between the sun's azimuth and the direction the rows face (for south-facing rows, γ = sun azimuth − 180°).

### 3. Apply the formulas

<div class="fx">H = W × sin β               (raised height of the row)
B = W × cos β               (depth the row takes up)
G = H × cos γ ÷ tan α        (clear gap behind the row)
P = B + G                   (row pitch, front edge to front edge)
GCR = W ÷ P                 (ground coverage ratio)</div>

The **cos γ** term matters: in the morning the sun is lower (longer shadow) but it is also off to the side, so the shadow falls at an angle and its north-south length is shorter than the raw shadow. The worst case in a 10:00–14:00 window is still at the window's edges, not at noon.

### How fast the gap grows with latitude

The gap per metre of row height is 1 ÷ tan α at winter noon:

| Location | Winter noon α | Gap per metre of H |
|---|---|---|
| Dubai, 25° N | 41° | 1.1 m |
| Phoenix, 33° N | 33° | 1.5 m |
| Madrid, 40° N | 26° | 2.0 m |
| London, 51.5° N | 15° | 3.7 m |

That is why the classic "space rows at 3 × panel length" rule is only a rough figure for steep racks at high latitudes, and very wasteful in the Gulf.

## Worked examples

Module used in all examples: a typical 108 half-cell module, **1722 × 1134 mm**.

**London, flat roof, landscape rows (W = 1.134 m) at 15°.**

<div class="fx">H = 1.134 × sin 15° = 0.294 m      B = 1.134 × cos 15° = 1.095 m
Winter noon (α 15.1°, γ 0):   G = 0.294 ÷ tan 15.1° = 1.09 m  →  P = 2.18 m
10:00 solar (α 10.6°, γ 28°): G = 0.294 × 0.884 ÷ tan 10.6° = 1.39 m  →  P = 2.48 m
Same rows at 30°: H = 0.567 m → noon P = 3.08 m
Same rows at 10°: H = 0.197 m → noon P = 1.85 m</div>

Going from 30° to 15° shrinks the pitch from 3.08 m to 2.18 m, so the same roof takes about 40 % more rows, while each panel gives up only a few percent of annual yield. The lower rack is also kinder to the flat-roof height limit (600 mm above the roof for permitted development in England) and to wind loads.

**Madrid, flat roof, portrait rows (W = 1.722 m) at 30°.**

<div class="fx">H = 0.861 m   B = 1.491 m
Winter noon (α 26.2°):           G = 1.75 m  →  P = 3.24 m  (GCR 0.53)
10:00 solar (α 20.4°, γ 29°):    G = 2.02 m  →  P = 3.51 m  (GCR 0.49)</div>

**Dubai villa, flat roof, portrait rows (W = 1.722 m) at 20°.**

<div class="fx">H = 0.589 m   B = 1.618 m
Winter noon (α 41.4°):           G = 0.67 m  →  P = 2.29 m  (GCR 0.75)
09:00 solar (α 24.8°, γ 45.5°):  G = 0.90 m  →  P = 2.51 m  (GCR 0.69)</div>

In Dubai you can afford the full 9:00–15:00 window for only 22 cm more per row. Leave a walkway for panel cleaning; in dusty climates it is used often.

**Parapet check, Dubai.** A 1.0 m parapet on the south side at 09:00 on 21 December casts a shadow 1.0 × cos 45.5° ÷ tan 24.8° ≈ **1.5 m** into the roof. The first row's bottom edge must start at least that far from the parapet (less the height of the row's bottom edge above the roof). Water tanks, stair cores and AC units are checked the same way.

**Phoenix, ground mount, portrait at 25°, 10:00–14:00.** H = 0.728 m; at 10:00 the sun is at 26.3°, 31° from south: G = 1.26 m, P = 2.82 m.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | No row-spacing rule. IEC 62548-1 covers PV array design (electrical); module installation manuals set allowed mounting and clamp zones; structural and wind design follow the local building code. |
| **UK** | No spacing rule. England permitted development: flat-roof PV no more than 600 mm above the highest part of the roof (updated 27 August 2026, transitional period to 27 August 2027); extra limits on designated land. Wind and ballast design to BS EN 1991-1-4; MCS MIS 3002 shading assessment for yield estimates. |
| **EU** | No EU-wide spacing rule. National building, fire-access and structural rules apply; check the building authority. |
| **GCC** | Not specified in the electricity regulations. Roof access, fire and structural requirements for rooftop PV: check with the local authority and the utility scheme (for example DEWA Shams Dubai). |
| **US** | Not specified in NEC 2023. The International Fire Code 1205 and International Residential Code R324, as adopted locally, require roof access pathways and setbacks that reduce the usable roof; check with the AHJ. |
| **Bangladesh** | Not specified in BNBC 2020. At 23.8° N (Dhaka) the winter-noon sun is about 43° high, so the gap behind a row is roughly 1.1 × its raised height. |

## In a KNX smart home

- **Flat-roof plant space competes with PV.** On Gulf villas the roof also carries AC condensers, water tanks and sometimes the KNX weather station. Fix their positions early and run the parapet-style shadow check for each.
- **Keep the weather station clear.** A KNX weather station used for blinds and PV surplus logic must not sit in a panel row's shadow, or its light readings will mislead the automation.
- **Watch the winter curve.** If the inverter reports per-string or per-MPPT power to the visualisation, a sharp drop on winter mornings that disappears by spring is the signature of row shading. It is useful evidence when tuning the layout of a future extension.
- **Optimisers are not a substitute for spacing.** Module-level optimisers or microinverters reduce the string-level penalty of partial shade but do not recover the light the shaded cells lost.

## Common mistakes

- Spacing for winter noon and assuming the rows are shade-free all day.
- Leaving out cos γ, or using it for noon (where it is 1) and forgetting the morning and afternoon.
- Using latitude where the formula needs sun elevation, or tilt where it needs latitude.
- Copying a "3 × panel length" rule from a high-latitude project to a Gulf roof.
- Choosing the optimum tilt for a single panel on a flat roof, then losing more to row shading than the tilt gained.
- Forgetting the parapet, water tank or stair core.
- No maintenance walkway, so panels can't be cleaned.

## Designer's checklist

<ul class="check">
<li>Design date and shade-free time window agreed and written in the design basis.</li>
<li>Sun elevation and azimuth taken for the window's edges, not just noon.</li>
<li>Row width (portrait or landscape), tilt and raised height recorded.</li>
<li>Pitch calculated with cos γ; GCR noted.</li>
<li>Lower tilt options compared by total annual kWh for the roof.</li>
<li>Obstacles (parapet, tanks, plant, stair core) checked with the same formula.</li>
<li>Walkways for cleaning and maintenance; fire-access setbacks where required.</li>
<li>Height above roof checked against planning limits; ballast and wind load confirmed by the structural engineer.</li>
<li>Final layout verified with a 3D shading tool (PVsyst, HelioScope or similar).</li>
</ul>

## How I handle this on a remote project

For flat roofs the master blueprint compares two or three tilt and orientation options by total roof yield, with row pitch and module count for each. The chosen layout goes on the roof drawing with dimensions the installer can set out with a tape, including parapet clearances and walkways. Related: [best tilt and azimuth](/guides/solar/best-tilt-azimuth-home-solar-panels/) and [GHI vs GTI](/guides/solar/ghi-gti-dni-dhi-irradiance-explained/).
