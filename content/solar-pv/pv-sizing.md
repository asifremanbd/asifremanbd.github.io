---
title: "PV sizing: from daily load to kWp"
weight: 7
date: 2026-12-05
description: "Size a PV array from daily energy demand using PSH and performance ratio, with a cross-check from Global Solar Atlas PVOUT."
days: ["Day 6"]
tags: ["solar PV", "PV sizing", "performance ratio", "PSH"]
---

## Quick reference

- **Ideal daily output** = kWp × PSH. **Real** = kWp × PSH × PR.
- **PR** (performance ratio) = share of the STC rating you actually get after losses. Typical **0.75–0.85**; hot, dusty sites sit at the low end.
- Losses inside PR: module temperature (largest in Bangladesh), inverter, DC/AC cabling, soiling, mismatch, minor shading, availability.
- Lower PR → bigger array → higher cost. A pessimistic PR is safer for a client promise.
- This is a **preliminary** size. Final design also checks roof area, shading, string fit and the load profile (and battery, if off-grid).

<p class="bn">বাংলা: kWp = দৈনিক চাহিদা ÷ (PSH × PR)। PR সাধারণত 0.75–0.80 ধরুন। GSA-র PVOUT দিয়ে উল্টো দিক থেকে যাচাই করুন।</p>

## Formulas

<div class="fx">kWp      = E_day ÷ (PSH × PR)
E_day    = kWp × PSH × PR
Panels   = ceil( kWp ÷ module kW )
Cross-check with GSA: kWp = E_day ÷ PVOUT       (PVOUT already includes GSA's own loss model)
Implied PR of GSA = PVOUT ÷ GTI</div>

## Worked example: 76 kWh/day, Basabo, Dhaka

GTI = 4.782 kWh/m²/day → PSH 4.78; PVOUT 3.802 kWh/kWp/day.

| Method | Calculation | Result |
|---|---|---|
| PR 0.75 (conservative) | 76 ÷ (4.782 × 0.75) | **21.2 kWp** → 39 × 550 W = 21.45 kWp |
| PR 0.80 | 76 ÷ (4.782 × 0.80) | 19.9 kWp |
| GSA PVOUT | 76 ÷ 3.802 | 20.0 kWp (GSA's implied PR = 0.795) |
| Wrong: GHI as PSH | 76 ÷ (4.493 × 0.75) | 22.6 kWp (≈ 6 % oversize) |

Check: 21.45 × 4.782 × 0.75 = 76.9 kWh/day ✓ → about 28,000 kWh/year. Module area ≈ 39 × 2.58 m² ≈ 101 m², plus row gaps.

Class version (generic PSH 5): 76 ÷ (5 × 0.8) = **19 kWp**; PR 1.0 → 15.2 kWp; PR 0.7 → 21.7 kWp.

## Checklist

<ul class="check">
<li>Daily kWh from bills or a load list (average and worst month).</li>
<li>PSH from GTI for the actual tilt/azimuth.</li>
<li>PR chosen and justified (0.75 for hot/dusty unless modelled).</li>
<li>Cross-checked against GSA PVOUT or PVGIS.</li>
<li>Roof area fits modules plus row spacing.</li>
</ul>

## Sources

- [Global Solar Atlas](https://globalsolaratlas.info) — PVOUT and GTI.
- IEC 61724-1: PV system performance monitoring (definition of performance ratio).
