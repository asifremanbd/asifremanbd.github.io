---
title: "Series, parallel and shading"
weight: 4
date: 2026-12-05
description: "How series and parallel wiring change voltage and current, why one shaded panel drags a string down, hot-spots, bypass diodes and the grid-tie system flow."
days: ["Day 3"]
tags: ["solar PV", "series", "parallel", "shading", "bypass diode"]
---

## Quick reference

- **Series** (+ to −): voltages add, current stays the same. Builds a **string**.
- **Parallel** (+ to +, − to −): current adds, voltage stays the same. Combines **strings**.
- Power is the same either way (ignoring losses): 3 × (40 V, 10 A) = 120 V × 10 A or 40 V × 30 A = **1200 W**.
- Residential: mostly series strings into the inverter's MPPT. Large plants: series strings, then strings in parallel.
- **Never mix** module types, wattages or orientations in one string.

<p class="bn">বাংলা: সিরিজে ভোল্টেজ যোগ হয়, প্যারালালে কারেন্ট যোগ হয়। পাওয়ার একই থাকে। সিরিজ দিয়ে স্ট্রিং, প্যারালাল দিয়ে স্ট্রিং একত্র।</p>

## Shading, hot-spots, bypass diodes

- In a series string every module carries the **same current**, so the weakest (shaded) module limits the string.
- A shaded cell becomes a load: it heats up (**hot-spot**) and can crack glass or burn the backsheet.
- **Bypass diodes** route current around the shaded cell group. They protect the module and save most of the string's output; they do not raise voltage.
- Class example: 9 modules, partial shade. With bypass diodes the string keeps ~8 A → **2340 W**. Without them current collapses to ~1 A → **325 W**.
- Sources of shade: trees, tanks, parapets, neighbouring buildings, bird droppings, dust. **Site survey comes first.**
- Remedies: avoid the shade, split shaded areas onto a separate MPPT, half-cut modules, or module-level optimisers / micro-inverters.

## Grid-tie system flow

<div class="fx">PV modules → strings → DC combiner box (fuses, SPD) → DC isolator → grid-tie inverter
→ AC distribution board (breaker, SPD) → loads → bidirectional/net meter → grid</div>

Multiple strings give more capacity, easier maintenance (isolate one string) and better yield when roof faces differ (one string per face per MPPT).

## Worked example (class): 4.5 kW load

- Size to 5 kW with margin → 5000 ÷ 250 W = **20 modules**.
- Inverter DC input 250 V, module 25 V → 10 in series → **10S × 2P** = 250 V, 2 × 10 A = 20 A.
- Battery bank must match the inverter voltage (24/48/96/192 V), not just the kWh.

<p class="fix"><strong>Class corrections:</strong> (1) "250 V ÷ 25 V = 10 in series" uses nominal voltages. Real string design uses the inverter's MPPT range and the module's <em>cold Voc</em> and <em>hot Vmp</em>; see <a href="../string-design/">String design</a>. (2) The battery count "2.5 kWh ÷ 120 Wh = 21 batteries" ignores voltage: for a 48 V bank, 12 V batteries come in groups of 4 in series, so 21 is impossible (it would be 4S × 6P = 24). In practice use larger batteries, and include DoD; see <a href="../battery-basics/">Battery basics</a>.</p>

## Mounting structure

- Hot-dip galvanised steel or anodised aluminium. Types: rooftop, ground, carport, floating, tracker.
- Design for **wind load**, structure weight on the roof, corrosion, and the chosen tilt.

## Common mistakes

- Mixed modules in a string; inverter voltage limit exceeded in winter; wrong cable or fuse size.
- Partial shading, wrong tilt/orientation, loose MC4s, poor earthing, weak mounting.

## Checklist

<ul class="check">
<li>Shade survey of the roof across the year before placing any module.</li>
<li>One string = same module model, same tilt, same azimuth.</li>
<li>Different roof faces → different MPPT inputs.</li>
<li>Battery bank voltage matches inverter; battery count fits the series/parallel pattern.</li>
<li>Combiner fuses and SPDs sized per string.</li>
</ul>

## Sources

- IEC 62548-1: design requirements for PV arrays.
- Module datasheets (bypass diode count, half-cut layout).
