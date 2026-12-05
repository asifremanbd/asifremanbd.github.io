---
title: "String design: cold Voc, hot Vmp and inverter limits"
weight: 5
date: 2026-12-05
description: "How many modules per string: the cold-weather Voc check against the inverter maximum, the hot Vmp check against the MPPT window, and current limits."
days: ["Day 3", "Day 6"]
tags: ["solar PV", "string sizing", "Voc", "inverter", "MPPT"]
---

## Quick reference

- Module voltage **rises in the cold**. Size the string so that **cold Voc × modules < inverter max DC voltage**. Exceeding it can destroy the inverter.
- Module voltage **falls in the heat**. Make sure **hot Vmp × modules > inverter MPPT minimum**, or the inverter stops tracking on summer afternoons.
- String current (Isc, with a safety factor) must fit the inverter's **max input/short-circuit current per MPPT**.
- Use STC Voc only and you fall into the "hidden trap": the string looks fine on paper and fails on the coldest morning.

<p class="bn">বাংলা: ঠান্ডায় ভোল্টেজ বাড়ে, তাই সর্বোচ্চ মডিউল সংখ্যা ঠিক হয় ঠান্ডার Voc দিয়ে। গরমে ভোল্টেজ কমে, তাই সর্বনিম্ন সংখ্যা ঠিক হয় গরমের Vmp দিয়ে।</p>

## Formulas

<div class="fx">Voc,cold = Voc,STC × [1 + βVoc × (Tmin − 25)]        βVoc as a decimal, negative (−0.36 %/°C → −0.0036)
N_max    = floor( Vdc,max ÷ Voc,cold )
Vmp,hot  = Vmp,STC × [1 + βVmp × (Tcell,max − 25)]    Tcell,max ≈ Tair,max + 30 °C
N_min    = ceil( V_MPPT,min ÷ Vmp,hot )
Current  : Isc × 1.25 ≤ inverter max Isc per MPPT    (NEC 690.8 factor; check IEC 62548 / local code)</div>

## Worked example (class): 600 V inverter

Module: Voc 36.9 V, βVoc −0.36 %/°C, site Tmin −2 °C.

- ΔT = −2 − 25 = −27 °C → factor 1 + (−0.0036 × −27) = 1.0972
- Voc,cold = 36.9 × 1.0972 = **40.5 V**
- N_max = 600 ÷ 40.5 = 14.8 → **14 modules (567 V)**. 15 would give 607 V: not allowed.
- Trap: with STC Voc, 15 × 36.9 = 553.5 V "looks fine".

## Bangladesh version

Air temperatures rarely go below **~5 °C** (northern districts have recorded about 3 °C on record-cold nights). With Tmin = 3 °C the same module gives Voc,cold = 36.9 × [1 + (−0.0036 × −22)] = **39.8 V** → 600 ÷ 39.8 = 15.07 → **15 modules (597 V)**. That is within 0.5 % of the limit, so many designers keep a 2–3 % margin and choose 14. Always use the site's **record low**, not the average winter.

Hot side, Dhaka: Tair,max ≈ 40 °C → Tcell ≈ 70 °C. For Vmp 30.5 V, βVmp −0.35 %/°C: Vmp,hot = 30.5 × (1 − 0.0035 × 45) = **25.7 V**. With MPPT min 200 V → N_min = 200 ÷ 25.7 = 7.8 → **8 modules**.

<p class="fix"><strong>Class corrections:</strong> (1) The formula was written as (1 + β × (25 − Tmin)). That only works if β is entered as a positive number. Write it as β × (Tmin − 25) with β negative, so the sign is never ambiguous. (2) Entering 0.36 instead of 0.0036 is the most common error: the result becomes nonsense. (3) The class only checked the cold limit. A complete design also checks hot Vmp against the MPPT minimum and string current against the inverter input current.</p>

## Checklist

<ul class="check">
<li>Get Vdc,max, MPPT range, number of MPPTs and max input current from the inverter datasheet.</li>
<li>Get Voc, Vmp, Isc, βVoc, βVmp (or βPmax) from the module datasheet.</li>
<li>Use the site's record low air temperature for Tmin.</li>
<li>N_min ≤ modules per string ≤ N_max.</li>
<li>Strings in parallel on one MPPT: same length, same orientation.</li>
<li>Isc × 1.25 within inverter MPPT current limit.</li>
</ul>

## Sources

- NEC 2023 Article 690.7 (maximum PV system voltage) and 690.8 (circuit current).
- IEC 62548-1: PV array design requirements (voltage and current ratings).
- Inverter manufacturer string-sizing tools (SMA Sunny Design, Huawei, Growatt) — use them to double-check.
