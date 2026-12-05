---
title: "Solar resource: GHI, DNI, DHI, GTI and peak sun hours"
weight: 2
date: 2026-12-05
description: "What each irradiance term means, why GTI beats GHI for tilted arrays, how to get the numbers from Global Solar Atlas, and how PSH is calculated."
days: ["Day 6"]
tags: ["solar PV", "GHI", "GTI", "PSH", "Global Solar Atlas"]
---

## Quick reference

- **Irradiance** = power per area, **W/m²** (instant). **Irradiation** = energy per area, **kWh/m²** per day or year.
- **GHI** – global horizontal: all sunlight on a flat surface.
- **DNI** – direct normal: beam from the sun's disc, on a surface facing the sun.
- **DHI** (Global Solar Atlas calls it **DIF**) – diffuse horizontal: sky light scattered by cloud, haze, dust.
- **GTI** – global tilted: everything that lands on *your* tilted, oriented panel. **Use GTI for energy estimates.**
- **PSH** (peak sun hours) = daily irradiation on the panel ÷ 1 kW/m². It is an energy equivalent, not clock hours.
- Diffuse light still produces power on cloudy days. In Dhaka, more than half the annual light is diffuse.

<p class="bn">বাংলা: GHI = সমতলে মোট আলো, DNI = সূর্য থেকে সরাসরি, DHI = ছড়ানো আলো, GTI = হেলানো প্যানেলে আসা আলো। PSH = GTI ÷ 1 kW/m²। ডিজাইনে GTI ব্যবহার করুন, GHI নয়।</p>

## Formulas

<div class="fx">GHI = DNI · cos(θz) + DHI                          (instantaneous; θz = sun's zenith angle)
GTI = DNI·cos(θi) + DHI·(1 + cos β)/2 + GHI·ρ·(1 − cos β)/2
       beam          sky diffuse          ground-reflected (ρ ≈ 0.2)
Kd  = DHI ÷ GHI                                     diffuse fraction
PSH (h/day) = GTI (kWh/m²/day) ÷ 1 kW/m²
Daily value = annual value ÷ 365</div>

## Worked example: Basabo, Dhaka (23.74° N, 90.43° E)

From [Global Solar Atlas](https://globalsolaratlas.info), "Per day" mode:

| Parameter | Value |
|---|---|
| GHI | 4.493 kWh/m²/day |
| DNI | 2.660 kWh/m²/day |
| DIF (DHI) | 2.615 kWh/m²/day |
| GTI at optimum angle | 4.782 kWh/m²/day |
| OPTA (optimum tilt/azimuth) | 23° / 180° |
| PVOUT | 3.802 kWh/kWp/day |

- **PSH = 4.782 ÷ 1 = 4.78 h/day**
- Kd = 2.615 ÷ 4.493 = **0.58** → 58 % diffuse (humidity, haze, monsoon cloud).
- GTI ÷ GHI = **1.064** → tilting to 23° gains 6.4 %. The gain is small because diffuse light does not care much about tilt.
- Sanity check: GHI − DHI = 1.88, less than DNI (2.66). Consistent.

## Why GTI beats GHI (the Day 6 challenge)

Panels are tilted toward the sun, so the direct beam hits them more squarely than it hits flat ground, especially in winter when the sun is low. GTI includes tilt, azimuth, sky diffuse and ground reflection for that exact surface. Sizing from GHI under-estimates yield; for the Dhaka example it would over-size the array by about 6 %.

## Getting site data (Global Solar Atlas workflow)

1. Search or click the location.
2. Switch the panel from **Per year** to **Per day**.
3. Read GHI, DNI, DIF, GTI opta, OPTA, PVOUT, TEMP.
4. For a non-optimal tilt or azimuth (real roofs), use the **Detail → PV system** tab or [PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/).

## Checklist

<ul class="check">
<li>Pull GHI, DNI, DHI, GTI and OPTA for the exact site, not just the city.</li>
<li>Confirm units: per day vs per year.</li>
<li>Use GTI for the actual tilt and azimuth of the roof, not only the optimum.</li>
<li>Calculate PSH from GTI.</li>
<li>Note air temperature (TEMP) for later temperature-loss and string checks.</li>
</ul>

## Sources

- [Global Solar Atlas](https://globalsolaratlas.info) (World Bank / Solargis).
- [PVGIS, EU Joint Research Centre](https://re.jrc.ec.europa.eu/pvg_tools/en/).
- Duffie & Beckman, *Solar Engineering of Thermal Processes*, ch. 2 (tilted-surface model).
