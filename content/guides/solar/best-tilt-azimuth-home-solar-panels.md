---
title: "Best Tilt and Azimuth for Home Solar Panels (UK, EU, GCC, US)"
slug: "best-tilt-azimuth-home-solar-panels"
date: 2026-12-08T17:40:00+06:00
lastmod: 2026-12-08
label: "array layout"
description: "Which angle and direction to point home solar panels in the UK, Europe, the Gulf and the US, how much a non-ideal roof really loses, and how to check it in PVGIS."
image: "/social/2026-12-08-best-tilt-azimuth-home-solar-panels/banner.jpg"
tags: ["solar panel tilt angle", "solar panel azimuth", "solar panel orientation", "east west solar", "PVGIS", "optimum tilt", "home solar design"]
answer: "For the most energy over a year, face the panels **towards the equator** (true south in the northern hemisphere) and tilt them **somewhat below your latitude** in cloudy climates and **close to latitude** in sunny, low-latitude ones: roughly **35–40° in the UK and northern Europe, 30–35° in southern Europe, 20–25° in the Gulf**. The yield curve is flat near the optimum, so an existing roof pitch within about ±10° costs only a few percent. **East or west roofs** in the UK give about 80 % of a south roof; **north** about 55–60 %. Always confirm with PVGIS or Global Solar Atlas for the exact site."
takeaways:
  - "Face the equator: true south in the UK, Europe, the Gulf and the US. Use true south, not the compass needle."
  - "Optimum annual tilt is below latitude in cloudy climates (UK and northern Europe about 35–40°) and close to latitude in sunny low-latitude ones (Gulf about 23°)."
  - "Near the optimum the curve is flat. ±10° of tilt costs about 1–2 %. Don't build heavy frames on a pitched roof to gain a degree or two."
  - "East or west in the UK: about 80 % of south (PVGIS). East-west splits spread output over the day and suit self-consumption."
  - "North-facing in the UK: about 55–60 % of south. Usually the last roof to use."
  - "Flat roofs: a low tilt (10–15°) often beats the optimum, because rows can sit closer and wind loads are lower."
  - "Check the convention: PVGIS uses 0° = south, −90° = east; Global Solar Atlas and most compasses use 180° = south."
faq:
  - q: "What is the best angle for solar panels in the UK?"
    a: "For maximum annual yield on a south-facing array, about 35–40°. PVGIS gives 38° for Berlin (52.5° N), a similar latitude and climate. Most UK pitched roofs are 30–45°, which is close enough: mount the panels flush with the roof."
  - q: "Is east-west better than south?"
    a: "South gives more total energy. East-west gives a flatter daily profile: more in the morning and evening, less at noon. In the UK, PVGIS puts an east or west array at roughly 80 % of a south one. If most of the energy is used at home in the morning and evening, or the export tariff is low, an east-west split can be worth it."
  - q: "Should I adjust my panels for summer and winter?"
    a: "On a house, rarely. Seasonal adjustment gains only a few percent (studies in the UAE found about 18 % more than a flat surface for twice-yearly adjustment against about 20 % for monthly adjustment, so most of the gain comes from a good fixed tilt). Fixed mounting is cheaper, safer and needs no maintenance visits."
  - q: "What does azimuth mean for solar panels?"
    a: "The compass direction the panel faces. In the usual convention, north is 0°, east 90°, south 180° and west 270°. PVGIS uses a different one: 0° is south, −90° east, +90° west. The solar azimuth is the sun's direction, which changes through the day; the module azimuth is fixed."
  - q: "Do flat panels work?"
    a: "Yes, but they lose some yield at higher latitudes (in my clear-sky model check, a flat panel gave about 80 % of the optimum in Madrid and 90 % in Dubai) and they stay dirty, because rain does not run off. Many module installation manuals ask for a minimum tilt for self-cleaning; check yours."
  - q: "Is magnetic south the same as true south?"
    a: "No. A compass points to magnetic south, which differs from true south by the local magnetic declination. Look up the declination for the site (NOAA's online calculator) or read the roof's bearing from satellite imagery, which is aligned to true north."
  - q: "What tilt is best in the Gulf (UAE, Qatar, Saudi)?"
    a: "For a fixed south-facing array, around 20–25°. A study for the UAE puts the yearly optimum at about 23° for most of the emirates. Dust also matters: a moderate tilt sheds sand and condensation better than a near-flat array."
sources:
  - "European Commission JRC, PVGIS 5.3 user manual: azimuth relative to south (−90° east, 0° south, +90° west); 'optimize slope (and maybe azimuth)' option assumes fixed angles all year; calculated horizon default; 14 % default system loss."
  - "A. Juaidi, 'Estimating the optimum tilt angles for south-facing surfaces in the United Arab Emirates', SEEP 2019: yearly optimum about 23° for most emirates; monthly adjustment about 20 %, semi-annual about 18 % more than a horizontal surface."
  - "Energies 13(23):6422 (2020), optimum tilt study with PVGIS reference values: Berlin 52.52° N 38°, Copenhagen 55.69° N 40°; optimum tilt ≥ latitude up to about 30° latitude, then increasingly below latitude."
  - "Sunsave, PVGIS calculation (June 2026), 4.9 kWp at 35°, Dunsop Bridge, UK: south 4,513, west 3,693, east 3,619, north 2,576 kWh/year."
  - "pvlib-python clear-sky (Ineichen) and Perez transposition model, author's calculation for Dubai, Phoenix and Madrid: sensitivity of annual plane-of-array irradiation to tilt and azimuth (upper bound of losses; real skies are more diffuse)."
  - "Planning Portal (England), solar panels on houses, permitted development (updated 27 August 2026, transitional period to 27 August 2027): pitched roof ≤ 200 mm from the slope and not above the highest part of the roof; flat roof ≤ 600 mm above the highest part of the roof."
  - "IEC 62548-1: design requirements for PV arrays; IEC 61215 / IEC 61730 module qualification and installation per manufacturer's manual."
  - "MCS MIS 3002 (UK): PV installation standard and yield estimate method; BS EN 1991-1-4: wind actions."
  - "NFPA 70 (NEC) 2023 Article 690; International Residential Code R324 (rooftop PV, roof access pathways, as adopted locally)."
---

## The short answer in one picture

<figure class="dg"><svg viewBox="0 0 760 560" role="img" aria-label="Compass rose showing annual yield by roof direction for a UK house: south 100 percent, south-east and south-west about 95 percent, east and west about 80 percent, north about 57 percent; plus typical optimum tilt by region" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="560" fill="#EEF3FA" rx="18"/>
<text x="210" y="44" text-anchor="middle" font-size="18" font-weight="800" fill="#0F1B2D">Direction (UK, PVGIS)</text>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
<circle cx="210" cy="290" r="180" fill="#fff"/>
<circle cx="210" cy="290" r="120" fill="#EEF3FA"/>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M210 110 V470"/><path d="M30 290 H390"/>
</g>
<g stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
<path d="M210 290 L210 405" stroke="#FFB020" stroke-width="10"/>
<path d="M210 290 L300 380" stroke="#9CC2FF" stroke-width="8"/>
<path d="M210 290 L120 380" stroke="#9CC2FF" stroke-width="8"/>
</g>
<circle cx="210" cy="290" r="10" fill="#0F1B2D"/>
<g fill="#0F1B2D" font-size="15" text-anchor="middle">
<text x="210" y="102" font-weight="800">N</text>
<text x="210" y="492" font-weight="800">S</text>
<text x="398" y="296" font-weight="800" text-anchor="start">W</text>
<text x="12" y="296" font-weight="800" text-anchor="start">E</text>
<text x="210" y="140" font-weight="800" font-size="17">≈ 57 %</text>
<text x="210" y="160" font-size="13">north</text>
<text x="66" y="250" font-weight="800" font-size="17">≈ 80 %</text>
<text x="66" y="270" font-size="13">east</text>
<text x="354" y="250" font-weight="800" font-size="17">≈ 82 %</text>
<text x="354" y="270" font-size="13">west</text>
<text x="56" y="470" font-weight="800" font-size="16">SE ≈ 95 %</text>
<text x="364" y="470" font-weight="800" font-size="16">SW ≈ 95 %</text>
<text x="210" y="432" font-weight="800" font-size="18">100 % south</text>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
<rect x="450" y="70" width="280" height="430" rx="14" fill="#fff"/>
<rect x="466" y="134" width="248" height="58" rx="10" fill="#9CC2FF"/>
<rect x="466" y="206" width="248" height="58" rx="10" fill="#9CC2FF"/>
<rect x="466" y="278" width="248" height="58" rx="10" fill="#FFB020"/>
<rect x="466" y="350" width="248" height="58" rx="10" fill="#9CC2FF"/>
</g>
<g fill="#0F1B2D" text-anchor="middle">
<text x="590" y="108" font-size="18" font-weight="800">Optimum fixed tilt</text>
<text x="590" y="160" font-size="16" font-weight="800">UK / N. Europe</text>
<text x="590" y="181" font-size="14">35–40° (lat 50–56° N)</text>
<text x="590" y="232" font-size="16" font-weight="800">Southern Europe / US</text>
<text x="590" y="253" font-size="14">30–35° (lat 33–42° N)</text>
<text x="590" y="304" font-size="16" font-weight="800">Gulf (GCC)</text>
<text x="590" y="325" font-size="14">≈ 23° (lat 24–26° N)</text>
<text x="590" y="376" font-size="16" font-weight="800">Flat roof racks</text>
<text x="590" y="397" font-size="14">10–15° to pack rows</text>
<text x="590" y="440" font-size="13">±10° from optimum ≈ 1–2 % loss</text>
<text x="590" y="462" font-size="13">confirm in PVGIS for the site</text>
</g>
</svg><figcaption>Direction matters more than tilt. East, west and north are from a UK PVGIS run at 35° tilt; south-east and south-west are from my clear-sky model check (about 92–95 %).</figcaption></figure>

## Tilt and azimuth: the two angles

**Tilt** (also called slope, inclination, β) is the angle between the panel and the horizontal: 0° is flat, 90° is vertical. **Azimuth** (orientation, aspect) is the direction the panel faces. In the compass convention used by Global Solar Atlas and most design tools, north is 0°, east 90°, **south 180°** and west 270°.

Two points cause most of the confusion:

- **PVGIS uses a different azimuth convention.** Its azimuth is measured from due south: **0° = south, −90° = east, +90° = west**. Type 180 into PVGIS and you have modelled a north-facing roof.
- **Module azimuth vs solar azimuth.** The module azimuth is fixed by the roof. The solar azimuth is where the sun is, and it sweeps from east to west during the day. The design question is how well the fixed module direction catches that moving sun over a year.

## Why the optimum tilt is not simply "latitude"

A panel collects the most direct sunlight when it faces the sun squarely. Averaged over a year, the sun's noon height at latitude φ is roughly 90° − φ, so a tilt equal to latitude points the panel at the average noon sun. That is the origin of the old "tilt = latitude" rule.

Real skies change the answer:

- **Diffuse light.** Under cloud, much of the light comes from the whole sky dome, which a flatter panel sees better. Cloudy, high-latitude climates therefore have optimum tilts **below latitude**. PVGIS gives **38° for Berlin (52.5° N)** and **40° for Copenhagen (55.7° N)**, 15° below latitude.
- **Summer weighting.** Most annual energy at high latitudes arrives in the long summer days, when the sun is high. That also pulls the optimum lower.
- **Low latitudes.** Near the tropics the optimum is close to latitude: a study for the UAE puts the yearly optimum at **about 23°** for most of the emirates (latitude 24–26° N).

Linear rules of thumb, such as 0.87 × latitude below 25° and 0.76 × latitude + 3.1° above it, are fine for sunny sites but overshoot in cloudy northern Europe (they give about 42° for Berlin against PVGIS's 38°). Use them only as a starting point; use **PVGIS** (Europe, Africa, Asia, Americas) or **Global Solar Atlas** (worldwide, OPTA layer) for the real number.

## How much a non-ideal roof costs

The good news for homeowners: **the yield curve is flat near the optimum**.

<div class="fx">Tilt ±10° from the optimum  →  about 1–2 % less per year
Flat (0°) instead of optimum  →  about 10 % less (Dubai) to 20 % less (Madrid)
Azimuth 45° off south (SE/SW)  →  about 5–8 % less
Azimuth 90° off south (E/W)    →  about 15–27 % less
(pvlib clear-sky check for Dubai, Phoenix, Madrid; UK E/W from PVGIS ≈ 20 %)</div>

The clear-sky figures are an upper bound: a clear sky is all beam light, which is the most sensitive to direction. Under real, partly cloudy skies the losses are smaller for tilt and similar for azimuth.

For the UK, a PVGIS run for a 4.9 kWp array at 35° tilt gives:

| Roof faces | Annual yield | vs south |
|---|---|---|
| South | 4,513 kWh | 100 % |
| West | 3,693 kWh | 82 % |
| East | 3,619 kWh | 80 % |
| North | 2,576 kWh | 57 % |

So the order of priority on a house is: **use the south roof first, then south-east/south-west, then east/west, and north last**, and mount flush with the existing pitch unless the roof is flat.

### East-west arrays

An east-west split (half the panels on each slope, or tent-shaped racks on a flat roof) loses total energy but changes the shape of the day: a morning peak from the east side and an afternoon peak from the west. That suits homes that use energy in the morning and evening, low export tariffs, and inverters that would otherwise clip at noon. On a flat roof, low-tilt east-west racks also pack very densely, with almost no row spacing, so the **total** energy from the roof can be higher than from spaced south-facing rows.

## Worked examples

**UK semi-detached, 35° roof facing south-west (225°).** Mount flush. In PVGIS enter slope 35°, azimuth 45° (PVGIS convention). Expect roughly 95 % of a perfect south array. Building a frame to turn the panels south would add wind load, planning risk (the panels must not project more than 200 mm from the slope to stay within permitted development in England) and cost, for a few percent.

**Two-storey house in Madrid, flat roof.** PVGIS optimum is in the low-to-mid 30s, but rows at 30–35° need wide spacing. A 15° rack gives up only a few percent per panel and lets you fit more rows. Compare both layouts in PVGIS per kWh of the whole roof, not per panel. See [row spacing](/guides/solar/solar-panel-row-spacing/).

**Villa in Dubai, flat roof.** Face true south at 20–25°. Steeper adds little; flatter collects dust and loses on winter mornings. Keep panels above the parapet's shadow line.

**House in Phoenix (33° N).** On a common 4:12 to 6:12 pitched roof (18–27°), south or west faces both work. West-facing panels give more late-afternoon output, which can be valuable under time-of-use tariffs; model both in NREL PVWatts.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | No tilt or azimuth requirement. IEC 62548-1 sets PV array design requirements; IEC 61215 and IEC 61730 qualify modules, and the module manufacturer's installation manual sets allowed mounting orientations, clamp zones and any minimum tilt. |
| **UK** | England permitted development (updated 27 August 2026, transitional period to 27 August 2027): on a pitched roof, panels must not project more than 200 mm from the slope or sit above the highest part of the roof (excluding the chimney); on a flat roof, not more than 600 mm above the highest part of the roof; extra limits for listed buildings and designated land. Scotland, Wales and Northern Ireland have their own rules. MCS MIS 3002 for installation and yield estimates; BS EN 1991-1-4 for wind loads. |
| **EU** | No EU-wide tilt rule. Planning, fire and structural requirements are national or local; check the building authority. |
| **GCC** | Tilt and azimuth are not specified by the electricity regulations; utility schemes (for example DEWA Shams Dubai, KAHRAMAA, Saudi small-scale PV) set connection and equipment rules. Structural, wind and roof access requirements: check with the local authority. |
| **US** | NEC 2023 Article 690 covers the electrics, not the angle. The International Residential Code R324 and the fire code (as adopted locally) set roof access pathways and setbacks that limit where panels can go; check with the AHJ. |
| **Bangladesh** | Not specified in BNBC 2020. A fixed tilt of about 20–25° facing true south suits the country's 20–26° N latitude; check net-metering rules with the utility. |

## In a KNX smart home

- **Orientation drives the automation logic.** An east-west array gives a broad surplus from mid-morning to late afternoon; a south array gives a strong noon peak. Set KNX surplus thresholds for the water heater, EV charger or pool pump accordingly.
- **One MPPT per orientation.** Strings on different roof faces must go to separate MPPT inputs. Mixing an east and a west string on one MPPT costs energy. The [datasheet guide](/guides/solar/solar-panel-datasheet-explained/) covers the voltage and current checks per string.
- **Visualise per roof face.** If the inverter reports per-MPPT power over Modbus or a KNX gateway, show each orientation separately in the visualisation; a dirty or shaded face then stands out.
- **Weather station data.** A KNX weather station's light sensors (east, south, west) help explain why yield differs by face and can confirm shading at certain times.

## Common mistakes

- Entering a compass bearing (180°) into PVGIS, which expects 0° for south.
- Using a magnetic compass reading without correcting for declination.
- Tilting panels up on a pitched roof to "get the perfect angle", adding wind load for a 1–2 % gain.
- Using a flat roof at full optimum tilt, then losing more to row shading than the tilt gained.
- Writing off an east or west roof that would still give about 80 % of a south one.
- Putting two orientations on one MPPT input.

## Designer's checklist

<ul class="check">
<li>Each roof face's true azimuth measured from satellite imagery or a declination-corrected compass.</li>
<li>Roof pitch measured, not assumed.</li>
<li>PVGIS or Global Solar Atlas run for each face, with the correct azimuth convention and horizon.</li>
<li>Flat roof: tilt chosen by comparing energy per roof area, not per panel.</li>
<li>Planning limits checked (projection, height, listed building or designated area).</li>
<li>Module manual checked for allowed mounting and any minimum tilt.</li>
<li>One MPPT input per orientation in the inverter selection.</li>
<li>Expected yield per face recorded in the design basis.</li>
</ul>

## How I handle this on a remote project

In the master blueprint each usable roof face gets its azimuth, pitch and PVGIS yield, so the client sees what each face is worth before choosing panels. The BOQ then sizes the array per face with two brand options, and the per-floor drawings show the module layout and which strings go to which MPPT. Related: [peak sun hours from PVGIS](/guides/solar/peak-sun-hours-global-solar-atlas-pvgis/) and [GHI vs GTI](/guides/solar/ghi-gti-dni-dhi-irradiance-explained/).
