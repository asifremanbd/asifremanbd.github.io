---
title: "GHI vs GTI vs DNI vs DHI: Which Irradiance to Use for a Home Solar Design"
slug: "ghi-gti-dni-dhi-irradiance-explained"
date: 2026-12-07T17:40:00+06:00
lastmod: 2026-12-07
label: "solar resource"
description: "GHI, GTI, DNI and DHI explained for home solar: what each measures, how they relate, and why rooftop PV is sized on GTI (plane-of-array) irradiation."
image: "/social/2026-12-07-ghi-gti-dni-dhi-irradiance-explained/banner.jpg"
tags: ["GHI", "GTI", "DNI", "DHI", "irradiance", "irradiation", "plane of array", "Global Solar Atlas", "PVGIS", "PV design"]
answer: "**GHI** is all the sunlight landing on a flat, horizontal surface; **DNI** is the direct beam from the sun's disc, measured facing the sun; **DHI** is the scattered light from the rest of the sky on a horizontal surface; **GTI** is the total that lands on a tilted surface, such as your panels. For a fixed rooftop PV system, design with **GTI at the actual tilt and azimuth** (plane-of-array irradiation). GHI is the starting point the tools convert from; DNI matters for trackers and concentrators, DHI for cloudy climates and shaded or steep roofs."
takeaways:
  - "Irradiance is power (W/m²). Irradiation is energy over time (kWh/m² per day or year). Sizing uses irradiation."
  - "GHI = DNI × cos(zenith angle) + DHI."
  - "GTI = beam + sky diffuse + ground-reflected light on the tilted plane. It is what your modules actually receive."
  - "Size fixed rooftop PV on GTI at the real tilt and orientation, not on GHI."
  - "Tilting toward the equator gains most at mid and high latitudes and little near the tropics."
  - "In cloudy or hazy climates half or more of the light is diffuse, so DHI keeps output going on overcast days."
  - "DNI matters for trackers and concentrating systems; for fixed home PV it is only one input to GTI."
faq:
  - q: "Which irradiance value should I use to size my solar panels?"
    a: "Use global tilted irradiation (GTI, also called plane-of-array or in-plane irradiation) at your roof's tilt and azimuth, as a daily or annual total in kWh/m². Global Solar Atlas gives GTI at the optimum angle; PVGIS calculates it for any tilt and azimuth you enter."
  - q: "Why is GTI higher than GHI?"
    a: "A surface tilted toward the equator faces the sun more squarely for most of the year, so the direct beam strikes it at a smaller angle. The gain is largest at high latitudes (and in winter) and small near the equator, where the sun is already high."
  - q: "Do solar panels work on cloudy days?"
    a: "Yes, from diffuse light (DHI). Output drops a lot, typically to 10–25 % of a clear day under heavy cloud, but in climates such as the UK diffuse light makes up a large share of the yearly total."
  - q: "What is the difference between irradiance and irradiation?"
    a: "Irradiance is the instantaneous power per square metre (W/m²), like speed. Irradiation is the energy collected over a period (Wh/m² or kWh/m²), like distance. A datasheet's STC rating uses irradiance (1000 W/m²); yield estimates use irradiation."
  - q: "Is DNI important for rooftop solar?"
    a: "Only indirectly. DNI is used by the models that convert GHI into GTI, and it decides how much a tracker could gain. Concentrating solar power needs high DNI; flat-plate PV also uses diffuse light, so it works well where DNI is modest."
  - q: "What is albedo and does it matter?"
    a: "Albedo is the fraction of light the ground reflects (about 0.2 for grass or soil, higher for white roofs, sand or snow). It adds a little to GTI on steep tilts and matters much more for bifacial modules, whose rear side relies on reflected light."
sources:
  - "ISO 9488: Solar energy vocabulary (direct, diffuse, global irradiance and irradiation)."
  - "IEC 61724-1:2021: Photovoltaic system performance monitoring, in-plane (POA) and global horizontal irradiance measurement; ISO 9060 pyranometer and pyrheliometer classes."
  - "Penn State EME 812, 2.1 Available solar radiation and how it is measured: GHI = DNI × cos θz + DHI."
  - "European Commission JRC, PVGIS 5.3 user manual and Monthly radiation tool: H(h)_m, H(i_opt)_m, H(i)_m, Hb(n)_m, Kd (diffuse to global ratio); PVGIS data sources and calculation methods (beam, diffuse, reflected components)."
  - "Solargis knowledge base: Prospect map layers and glossary (GHI, DNI, DIF, GTI opta, OPTA, PVOUT); World Bank / ESMAP Global Solar Atlas data catalogue."
  - "PVGIS 5.3 (SARAH-3, 2005–2023) horizontal irradiation as compiled by SurgePV: London about 1,070 and Madrid about 1,779 kWh/m² per year."
  - "MCS MIS 3002 (UK): PV yield estimation method using location, orientation and pitch."
---

## Four numbers, one sky

<figure class="dg"><svg viewBox="0 0 760 540" role="img" aria-label="Sun with direct beam DNI, diffuse sky light DHI, horizontal surface receiving GHI and tilted solar panel receiving GTI including ground-reflected light" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="540" fill="#EEF3FA" rx="18"/>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
<circle cx="110" cy="100" r="46" fill="#FFB020"/>
<path d="M330 70 q20 -30 50 -14 q22 -26 56 -6 q34 -4 34 26 q0 26 -34 26 h-96 q-30 0 -30 -20 q0 -18 20 -12z" fill="#fff"/>
<rect x="40" y="380" width="250" height="18" rx="4" fill="#fff"/>
<path d="M440 400 L640 290 L660 322 L460 432 Z" fill="#9CC2FF"/>
<path d="M550 380 V440 M620 342 V440"/>
<path d="M20 440 H740"/>
</g>
<g fill="none" stroke="#0F1B2D" stroke-width="4" stroke-linecap="round">
<path d="M150 130 L520 340" stroke="#FFB020" stroke-width="7"/>
<path d="M150 130 L180 365" stroke="#FFB020" stroke-width="7"/>
<path d="M510 326 L522 342 L502 344" stroke="#FFB020" stroke-width="6"/>
<path d="M170 352 L180 368 L190 352" stroke="#FFB020" stroke-width="6"/>
<path d="M360 112 L250 360" stroke-dasharray="8 9"/>
<path d="M420 112 L600 300" stroke-dasharray="8 9"/>
<path d="M440 112 L560 316" stroke-dasharray="8 9"/>
<path d="M330 112 L110 360" stroke-dasharray="8 9"/>
<path d="M700 438 L640 345" stroke-dasharray="4 8"/>
</g>
<g fill="#0F1B2D" font-size="15">
<text x="80" y="185" font-weight="800" font-size="19">DNI</text>
<text x="80" y="205">direct beam,</text><text x="80" y="223">facing the sun</text>
<text x="490" y="60" font-weight="800" font-size="19">DHI</text>
<text x="490" y="80">diffuse light from</text><text x="490" y="98">the whole sky</text>
<text x="40" y="425" font-weight="800" font-size="19">GHI</text>
<text x="88" y="425">= DNI × cos θz + DHI</text>
<text x="40" y="470">on a horizontal surface</text>
<text x="456" y="478" font-weight="800" font-size="19">GTI</text>
<text x="504" y="478">= beam + diffuse + reflected</text>
<text x="456" y="500">on the tilted panel: design with this</text>
<text x="672" y="372" font-size="13">ground</text><text x="672" y="388" font-size="13">reflected</text>
</g>
</svg><figcaption>The panel sees GTI. GHI, DNI and DHI are the building blocks the tools use to calculate it.</figcaption></figure>

## First: irradiance vs irradiation

Two words that get swapped all the time:

- **Irradiance** is power on a surface, in **W/m²**. Clear midday sun is around 1000 W/m², which is why the module datasheet's Standard Test Conditions use 1000 W/m² (see [solar panel datasheet explained](/guides/solar/solar-panel-datasheet-explained/)).
- **Irradiation** is that power added up over time, in **Wh/m² or kWh/m²** per day, month or year. Solar maps give irradiation, and sizing uses irradiation.

GHI, DNI, DHI and GTI can each be quoted either way. A map that says "GHI 1,070" means 1,070 kWh/m² per year of irradiation; a monitoring sensor that says "GHI 640" means 640 W/m² right now.

## The four components

### DNI: direct normal irradiance

The beam coming straight from the sun's disc, measured on a surface that **faces the sun** (normal to the rays). A pyrheliometer on a sun tracker measures it. Clear, dry, high-altitude sites have high DNI; dust, humidity and cloud scatter the beam and lower it.

### DHI: diffuse horizontal irradiance

Sunlight scattered by air molecules, aerosols and clouds, arriving from the whole sky dome, measured on a horizontal surface with the sun's disc shaded out. Global Solar Atlas calls it **DIF**. On an overcast day almost all the light is diffuse, which is why panels still produce something.

### GHI: global horizontal irradiance

Everything landing on a flat horizontal surface: the direct beam (projected onto the horizontal) plus the diffuse light.

<div class="fx">GHI = DNI × cos θz + DHI
θz = solar zenith angle (0° when the sun is overhead)</div>

GHI is the value most widely measured and mapped. It is the starting point, but your panels are not horizontal.

### GTI: global tilted irradiance (plane of array)

Everything landing on a tilted surface with a given **tilt and azimuth**: the beam at its angle of incidence, the part of the sky diffuse that surface can see, and light reflected from the ground in front of it.

<div class="fx">GTI = DNI × cos θi + diffuse on the tilted plane + GHI × albedo × (1 − cos β) ÷ 2
θi = angle between the sun's rays and the panel's normal · β = panel tilt
albedo ≈ 0.2 for grass/soil, higher for white roofs, sand, snow</div>

Tools like PVGIS and Global Solar Atlas convert GHI to GTI with transposition models, using DNI and DHI. In monitoring standards (IEC 61724-1) this is the **plane-of-array (POA) irradiance**, measured with a pyranometer or reference cell mounted at the module tilt.

## Which one to use, and when

| Task | Use |
|---|---|
| Sizing fixed rooftop PV (kWp from daily kWh) | **GTI** at the actual tilt and azimuth, in kWh/m²/day |
| Comparing sites quickly | GHI (or the tool's specific yield) |
| Choosing tilt and orientation | GTI for several tilt/azimuth options; GSA's optimum angle (OPTA) |
| Trackers, concentrating solar | DNI |
| Cloudy climates, east–west or steep roofs, bifacial | Check DHI share and albedo; they change GTI more |
| Checking a running system | POA irradiance from a sensor at module tilt vs actual output |

The habit to break is sizing on GHI. It undercounts what a well-tilted array receives at mid and high latitudes and overcounts what a poorly oriented one gets.

## Worked examples

**London, south-facing pitched roof.** PVGIS (SARAH-3, 2005–2023) gives about **1,070 kWh/m² per year** on the horizontal. Diffuse light is roughly half of that over the year. Tilting toward the south raises the in-plane total noticeably, because the sun is low for much of the year. A north-east-facing roof receives less than the horizontal value. Run PVGIS with the real pitch and azimuth; a roof can easily differ by 20–30 % from the best orientation.

**Madrid, low-pitch roof.** About **1,779 kWh/m² per year** horizontal. Higher DNI, lower diffuse share than London. Tilt still helps, but less than in London because the sun is higher.

**Dhaka area, flat roof with racks (Global Solar Atlas).** Daily averages: GHI 4.49, DNI 2.66, DIF 2.62 and GTI at the optimum 23° tilt 4.78 kWh/m²/day. The diffuse share is about **58 %** of GHI (haze and monsoon cloud), and tilting gains only about **6 %** over horizontal because the site is near the tropics. Design on 4.78, not 4.49.

**GCC villa, flat roof.** Very high annual GHI, but dust and humidity scatter more of the beam than many expect, and the air temperature cuts module output (see [temperature coefficients and NOCT](/guides/solar/solar-panel-temperature-coefficient-noct/)). Use the site's GTI from Global Solar Atlas or PVGIS; low tilts (around 10–25°) are common for wind load and self-cleaning, and the GTI loss against the optimum is small at these latitudes.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | No installation standard prescribes which irradiance dataset to use. Vocabulary: ISO 9488. Measurement: IEC 61724-1 (POA and GHI sensors for monitoring), ISO 9060 (pyranometer classes). Energy rating: IEC 61853. |
| **UK** | BS 7671 Section 712 covers electrical safety, not yield. MCS MIS 3002 sets the yield estimate method for MCS-certified systems using location, orientation and pitch. |
| **EU** | Not specified in HD 60364-7-712. PVGIS (European Commission JRC) is the reference free tool and is used in many national subsidy and permitting processes; check the national scheme. |
| **GCC** | Not specified in the wiring regulations. Utility rooftop solar schemes (for example DEWA Shams Dubai) approve the design and connection; yield data source is the designer's choice. Check with the local authority. |
| **US** | NEC Article 690 is silent on irradiance. NREL's NSRDB and PVWatts are the usual data sources; PVGIS uses NSRDB for the Americas. |
| **Bangladesh** | BNBC 2020 does not specify an irradiance dataset. Global Solar Atlas and PVGIS (SARAH-3 covers the region) are used in practice; check net-metering rules with the utility. |

## In a KNX smart home

- **Weather stations measure something else.** Most KNX weather stations report brightness in **lux** for blinds and lighting. Lux is not W/m² and does not convert reliably. If you want an irradiance value, use a station or sensor that states global radiation in W/m², or a reference cell on the inverter's Modbus.
- **Expected vs actual.** With a POA irradiance value and the array's kWp, the logic engine (or the inverter platform) can compare expected and actual power and raise an alarm on soiling, a tripped string or a shading change.
- **Diffuse-heavy days and load control.** On overcast days the output is low but steady. Load-shifting rules in KNX (water heater, pool pump, EV) should follow measured PV surplus from the energy meter, not a forecast based on clear-sky DNI.
- **Integration path.** Hybrid inverters usually expose power and energy over Modbus TCP; a Modbus–KNX gateway puts it on the bus for the visualisation and logic.

## Common mistakes

- Sizing on GHI or on "sun hours" from a weather website instead of GTI at the real orientation.
- Mixing W/m² and kWh/m²/day in one calculation.
- Using the optimum-angle GTI from a map for a roof that faces east or west.
- Ignoring diffuse light in cloudy climates and assuming east–west roofs are useless.
- Treating a KNX lux value as solar irradiance.
- Taking one year's data instead of a long-term average.

## Designer's checklist

<ul class="check">
<li>Site coordinates entered precisely (roof, not town centre).</li>
<li>GTI taken at the actual tilt and azimuth of each roof face.</li>
<li>Units checked: kWh/m²/day for sizing, W/m² for instantaneous checks.</li>
<li>Long-term average dataset noted (tool, database, period).</li>
<li>Diffuse share noted for cloudy sites; albedo set for bifacial or steep arrays.</li>
<li>Monitoring plan: POA sensor or reference cell if performance alarms are wanted.</li>
</ul>

## How I handle this on a remote project

In the scope and master-blueprint phase I pull the site's long-term GTI for each usable roof face and put it in the design basis, so the kWp, the string layout and the yield promise all rest on the same number. That figure then feeds the [peak sun hours calculation](/guides/solar/peak-sun-hours-global-solar-atlas-pvgis/) and the BOQ.
