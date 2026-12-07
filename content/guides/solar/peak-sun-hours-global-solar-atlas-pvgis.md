---
title: "Peak Sun Hours: How to Get PSH from Global Solar Atlas or PVGIS"
slug: "peak-sun-hours-global-solar-atlas-pvgis"
date: 2026-12-07T22:10:00+06:00
lastmod: 2026-12-07
label: "solar resource"
description: "What peak sun hours really mean, how to read PSH for your roof from Global Solar Atlas and PVGIS, and how to turn it into kWp for a home solar system."
image: "/social/2026-12-07-peak-sun-hours-global-solar-atlas-pvgis/banner.jpg"
tags: ["peak sun hours", "PSH", "Global Solar Atlas", "PVGIS", "PVOUT", "solar sizing", "performance ratio", "home solar"]
answer: "**Peak sun hours (PSH)** are the day's solar energy on your panels expressed as hours of full 1000 W/m² sun: **PSH = daily irradiation on the module plane (kWh/m²/day) ÷ 1 kW/m²**. Get it from **Global Solar Atlas** (GTI at the optimum angle, per day) or from **PVGIS** (in-plane irradiation for your exact tilt and azimuth, monthly or yearly ÷ days). Then **kWp = daily kWh ÷ (PSH × performance ratio)**, with PR typically 0.75–0.85."
takeaways:
  - "PSH is not hours of daylight. It is daily irradiation in kWh/m² on the panel plane, divided by 1 kW/m²."
  - "Always say which plane: horizontal PSH (from GHI) is lower than tilted PSH (from GTI) at most latitudes."
  - "Global Solar Atlas: click the site, read GTI opta in kWh/m²/day. That number is the PSH at the optimum tilt."
  - "PVGIS: enter your real tilt and azimuth; monthly in-plane irradiation ÷ days in month = PSH for that month."
  - "kWp = daily kWh ÷ (PSH × PR). PR 0.75–0.85 covers heat, inverter, cable, dust and mismatch losses."
  - "Global Solar Atlas PVOUT already includes losses: kWp = daily kWh ÷ PVOUT. Don't apply PR twice."
  - "Grid-tie: use the annual average. Off-grid or backup: use the worst month."
faq:
  - q: "Is peak sun hours the same as hours of sunshine?"
    a: "No. A summer day in the UK can have 16 hours of daylight but only 4–5 peak sun hours, because most of those hours the sun is well below 1000 W/m². PSH squeezes the day's energy into equivalent hours of full-strength sun."
  - q: "How many peak sun hours does my location get?"
    a: "Look it up rather than using a country average. In Global Solar Atlas, click your site and read GTI at the optimum angle in kWh/m²/day. In PVGIS, run the grid-connected tool with your roof's tilt and azimuth and divide the in-plane irradiation by the number of days."
  - q: "Which is more accurate, Global Solar Atlas or PVGIS?"
    a: "Both use satellite-derived long-term data and agree closely in most places. PVGIS (European Commission JRC) lets you set tilt, azimuth, losses and database, and gives monthly tables; it covers Europe, Africa, most of Asia and the Americas. Global Solar Atlas (Solargis data for the World Bank) covers the whole world on one map and is quickest for a first look."
  - q: "What performance ratio should I use?"
    a: "0.75–0.80 is a safe design value for a hot climate or a roof with little ventilation, 0.80–0.85 for a cool climate with a well-ventilated array and a modern inverter. PVGIS's default 14 % system loss corresponds to about 0.86 before temperature losses, which PVGIS calculates separately."
  - q: "Why does my PVGIS azimuth not match Global Solar Atlas?"
    a: "Different conventions. PVGIS uses 0° = south, −90° = east, +90° = west. Global Solar Atlas uses compass bearings, so south is 180°. Enter the wrong convention and you model a north-facing roof."
  - q: "Should I use the annual or the worst-month PSH?"
    a: "For a grid-connected system, the annual average, because the grid absorbs seasonal swings. For an off-grid system, or a battery system that must cover a load in winter, use the lowest month on the real tilt."
sources:
  - "European Commission JRC, PVGIS 5.3 user manual: databases PVGIS-SARAH3 (2005–2023, about 5 km), PVGIS-ERA5 (2005–2023, worldwide), NSRDB (Americas); default system loss 14 %; optimise slope (and azimuth) option."
  - "European Commission JRC, PVGIS Monthly radiation tool: H(h)_m, H(i_opt)_m, H(i)_m, Hb(n)_m, Kd."
  - "Solargis knowledge base, Prospect map layers: PVOUT reference system (1 kWp, ground-mounted, optimum tilt, soiling 3.5 %, conversion losses 7.5 %); glossary (GTI opta, OPTA)."
  - "World Bank / ESMAP, Global Solar Atlas data catalogue: long-term average daily and yearly totals; resolution of GHI, DIF, GTI, DNI, PVOUT, OPTA layers."
  - "PVGIS 5.3 (SARAH-3, 2005–2023) horizontal irradiation as compiled by SurgePV: London about 1,070, Madrid about 1,779 kWh/m² per year."
  - "IEC 61724-1:2021: performance ratio definition for PV systems."
  - "MCS MIS 3002 (UK): PV yield estimate method."
---

## What a peak sun hour is

<figure class="dg"><svg viewBox="0 0 760 540" role="img" aria-label="A day's irradiance curve on the panel plane compared with a rectangle of 1000 watts per square metre of equal area: the rectangle's width is the peak sun hours" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="540" fill="#EEF3FA" rx="18"/>
<rect x="60" y="40" width="640" height="400" rx="14" fill="#fff" stroke="#0F1B2D" stroke-width="3"/>
<rect x="252" y="100" width="257" height="270" fill="#FFB020" stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round"/>
<path d="M110 370 C200 370 240 150 380 130 C520 150 560 370 650 370 Z" fill="#9CC2FF" fill-opacity="0.85" stroke="#0F1B2D" stroke-width="4" stroke-linejoin="round"/>
<g fill="none" stroke="#0F1B2D" stroke-width="3" stroke-linecap="round">
<path d="M100 370 H670"/><path d="M100 370 V70"/>
<path d="M100 100 H680" stroke-dasharray="6 8"/>
<path d="M252 398 H509"/><path d="M252 390 V406 M509 390 V406"/>
</g>
<g fill="#0F1B2D" font-size="15">
<text x="110" y="92" font-weight="700">1000 W/m²</text>
<text x="380" y="428" text-anchor="middle" font-weight="800" font-size="17">PSH (equivalent hours at 1000 W/m²)</text>
<text x="112" y="392">sunrise</text><text x="606" y="392">sunset</text>
<text x="610" y="200" text-anchor="middle">real sun on</text><text x="610" y="218" text-anchor="middle">the panel</text>
<text x="380" y="300" text-anchor="middle" font-weight="700">same area</text>
<text x="380" y="320" text-anchor="middle" font-weight="700">= same kWh/m²</text>
</g>
<g fill="#0F1B2D" font-size="16" text-anchor="middle">
<text x="380" y="482" font-weight="800" font-size="18">PSH = daily irradiation on the panel (kWh/m²/day) ÷ 1 kW/m²</text>
<text x="380" y="510">kWp = daily kWh ÷ (PSH × PR)</text>
</g>
</svg><figcaption>Squash the day's sunlight into a block of full 1000 W/m² sun: its width is the peak sun hours.</figcaption></figure>

Module power is rated at 1000 W/m² (STC, see [solar panel datasheet explained](/guides/solar/solar-panel-datasheet-explained/)). The sun only reaches that level around midday on clear days. Peak sun hours turn the whole day's varying sunlight into the equivalent number of hours at exactly 1000 W/m²:

<div class="fx">PSH (h/day) = H (kWh/m²/day) ÷ 1 kW/m²
4.78 kWh/m²/day on the panel plane  →  4.78 peak sun hours
Ideal daily energy = kWp × PSH       Real daily energy = kWp × PSH × PR</div>

Because 1 kW/m² × 1 h = 1 kWh/m², the number is the same; only the unit changes. The catch is the **plane**: PSH from horizontal irradiation (GHI) and PSH from irradiation on the tilted panel (GTI) are different numbers. For sizing, use the panel plane. If you are unsure what GHI and GTI are, read [GHI vs GTI vs DNI vs DHI](/guides/solar/ghi-gti-dni-dhi-irradiance-explained/) first.

## Getting PSH from Global Solar Atlas

Global Solar Atlas (globalsolaratlas.info) is run for the World Bank / ESMAP with Solargis data. It is the fastest way to a first number anywhere in the world.

1. Search the address or click the roof on the map. Zoom in; the data is about 250 m resolution for irradiation.
2. The site panel lists **PVOUT**, **DNI**, **GHI**, **DIF**, **GTI opta**, **OPTA** and **TEMP**. Switch the units to **per day** (kWh/m²/day).
3. **GTI opta** is the global tilted irradiation at the optimum tilt, facing the equator. That value is your PSH for a well-oriented array. **OPTA** gives the tilt and azimuth it assumes (azimuth as a compass bearing, 180° = south in the northern hemisphere).
4. For a different tilt or orientation, open the energy yield calculator, pick a small residential rooftop configuration and set the real tilt and azimuth. The monthly chart shows the seasonal swing.

**About PVOUT.** PVOUT is the specific yield in kWh per kWp per day (or year) of a reference system: ground-mounted, optimum tilt, with 3.5 % soiling and 7.5 % conversion losses already deducted. So:

<div class="fx">kWp = daily kWh ÷ (GTI opta × PR)       or       kWp = daily kWh ÷ PVOUT
Do not multiply PVOUT by PR again: the losses are already in it.</div>

A rooftop array with little air gap runs hotter than PVOUT's free-standing reference, so in hot climates keep a little margin.

## Getting PSH from PVGIS

PVGIS (European Commission JRC, current version 5.3) gives more control: your exact tilt, azimuth, losses and database.

1. Open the PVGIS tool and set the location.
2. **Grid-connected PV** tab. Radiation database: PVGIS-SARAH3 for Europe, Africa and most of Asia; PVGIS-ERA5 elsewhere; NSRDB is the default for the Americas.
3. Installed peak power: **1 kWp** (results become specific yield). System loss: default 14 %.
4. Mounting: set the **slope** (tilt) and **azimuth**. PVGIS uses **0° = south, −90° = east, +90° = west**. Or tick the option to optimise the slope (and azimuth).
5. Results: yearly in-plane irradiation (kWh/m²) and yearly PV energy (kWh per kWp), plus monthly values.
6. For monthly PSH, use the **Monthly radiation** tab with your inclination: H(i)_m is the monthly irradiation on that plane. Divide by the days in the month.

<div class="fx">Annual PSH  = yearly in-plane irradiation ÷ 365
Monthly PSH = H(i)_m ÷ days in that month
Worst-month PSH = the lowest monthly value on your real tilt</div>

## Which PSH to design with

| System | PSH to use | Why |
|---|---|---|
| Grid-tie | Annual average on the real tilt and azimuth | The grid absorbs seasonal swings |
| Hybrid with battery, grid available | Annual average for kWp; check winter months for self-consumption targets | Battery covers evenings, grid covers shortfall |
| Off-grid or must-run backup | Worst month on the real tilt | The system has to work in the darkest month |
| Several roof faces | PSH per face, kWp split accordingly | East and west faces can differ by a lot |

## Worked examples

**Dhaka-area villa, flat roof, hybrid system, 15 kWh/day to cover.** Global Solar Atlas: GTI opta 4.78 kWh/m²/day at 23° tilt, PVOUT 3.80 kWh/kWp/day.

<div class="fx">With PR 0.75:  kWp = 15 ÷ (4.78 × 0.75) = 4.18 kWp  →  8 × 550 W = 4.4 kWp
With PVOUT:     kWp = 15 ÷ 3.80 = 3.95 kWp
PVOUT ÷ GTI = 3.80 ÷ 4.78 ≈ 0.80, the losses already inside PVOUT</div>

The 4.4 kWp choice leaves margin for heat on a rooftop and monsoon months.

**London house, grid-tie, 3,500 kWh/year target.** PVGIS horizontal irradiation about 1,070 kWh/m²/year, so horizontal PSH = 1,070 ÷ 365 ≈ 2.9. That is a lower bound for a south-facing pitched roof, which receives more in-plane. Quick check on the horizontal value: 3,500 ÷ 365 = 9.6 kWh/day ÷ (2.9 × 0.85) ≈ 3.9 kWp. Then run PVGIS with the real pitch and azimuth: on a good south roof the in-plane PSH is higher and the kWp comes down; on an east–west split roof it may not.

**Madrid apartment block roof share, grid-tie.** Horizontal about 1,779 kWh/m²/year, PSH ≈ 4.9 horizontal before tilt gain. A 3 kWp share on a low-tilt roof gives roughly 3 × 4.9 × 0.8 ≈ 11.8 kWh/day as an annual average, more in summer, much less in December. Confirm with PVGIS for the actual tilt.

**Off-grid cabin, worst month.** Take PVGIS monthly H(i)_m on the real tilt, find the lowest month, divide by its days. If that is a third of the annual average (common at high latitudes in winter), the array has to be three times bigger, or the design should rely on a generator in winter. This is where steep tilts pay off.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | No standard fixes how to obtain PSH. IEC 61724-1 defines performance ratio and in-plane irradiation for monitoring. Electrical design of the array follows IEC 60364-7-712. |
| **UK** | MCS MIS 3002 sets the yield estimate method for MCS-certified systems (based on location, pitch and orientation); PVGIS is a common cross-check. BS 7671 Section 712 covers safety, not yield. |
| **EU** | Not specified in HD 60364-7-712. PVGIS is the reference free tool and is widely accepted for subsidy and permit applications; check the national scheme. |
| **GCC** | Not specified in the wiring regulations. Utility rooftop schemes (for example DEWA Shams Dubai) approve the design and connection; Global Solar Atlas and PVGIS (ERA5 or SARAH3 where covered) are common data sources. Check with the local authority. |
| **US** | NEC Article 690 is silent on yield. NREL NSRDB and PVWatts are the usual sources; PVGIS uses NSRDB for the Americas. |
| **Bangladesh** | BNBC 2020 does not specify a method. Global Solar Atlas and PVGIS (SARAH3 covers the country) are used in practice; check net-metering requirements with the utility. |

## In a KNX smart home

- **Use PSH to size, the meter to control.** PSH is a design average. Day-to-day load shifting in KNX (water heater, pool pump, EV charger) should run on measured PV surplus from a KNX energy meter or the inverter's Modbus data, not on an average.
- **Seasonal scenes.** The monthly PSH table tells you when surplus is realistic. In winter months with low PSH, rules that wait for "surplus above 2 kW" may never fire; set seasonal thresholds or time windows in the logic.
- **Battery reserve.** For backup design, the worst-month PSH decides how fast the battery refills after an outage. Program the KNX visualisation to show state of charge and expected recharge, so the homeowner knows what to expect in winter.
- **Performance check.** Compare monthly yield against PVGIS or Global Solar Atlas monthly values. A steady shortfall points to soiling, shading or a fault worth a call.

## Common mistakes

- Reading "sunshine hours" from a weather site and calling it PSH.
- Using horizontal PSH for a tilted array (or optimum-tilt PSH for an east-facing roof).
- Multiplying PVOUT by a performance ratio again.
- Entering a compass azimuth (180°) in PVGIS, which models a north-facing roof.
- Sizing an off-grid system on the annual average.
- Using a single country figure for a whole country with very different climates.

## Designer's checklist

<ul class="check">
<li>Coordinates of the actual roof used.</li>
<li>Plane stated: PSH from GTI at real tilt and azimuth.</li>
<li>Tool, database and period recorded (for example PVGIS 5.3, SARAH3, 2005–2023).</li>
<li>Azimuth convention checked (PVGIS 0° = south; GSA 180° = south).</li>
<li>PR chosen and justified for climate and mounting; not applied on top of PVOUT.</li>
<li>Annual PSH for grid-tie; worst-month PSH for off-grid or backup.</li>
<li>Per-face PSH where the array is split over several roofs.</li>
</ul>

## How I handle this on a remote project

In the master blueprint the design basis states PSH per roof face, the tool and dataset, and the PR, so the client can check the yield promise. The BOQ then gives the kWp and module count for both brand options, and after commissioning the KNX visualisation tracks monthly yield against the same figures.
