---
title: "Battery life: DoD, SoC, cycle life and storage"
weight: 9
date: 2026-12-05
description: "Cycle life, depth of discharge vs state of charge, voltage curves and low-voltage cut-off, deep-cycle vs starter batteries, energy density, self-discharge and shelf life."
days: ["Day 8"]
tags: ["solar PV", "battery", "DoD", "cycle life", "deep cycle"]
---

## Quick reference

- **Cycle** = one full discharge + recharge. Partial cycles add up (two 50 % discharges ≈ one full **equivalent cycle**).
- **Cycle life** = number of cycles until capacity falls to **80 %** of new (some makers use 70 %). 100 Ah → 80 Ah after 1000 cycles = 1000-cycle life.
- **DoD** (depth of discharge) = % used. **SoC** (state of charge) = % left. **DoD + SoC = 100 %.**
- Shallower DoD → more cycles. Rated cycle life is only valid at the stated DoD and temperature.
- Typical design DoD: **lead-acid 50 %**, **LiFePO₄ 80–90 %**.
- Usable energy = capacity × DoD: 8 kWh × 75 % = **6 kWh** usable; 2 kWh (25 % SoC) stays in reserve.
- Occasionally going deeper is not instant damage; doing it routinely shortens life.

<p class="bn">বাংলা: DoD = কতটা ব্যবহার করলাম, SoC = কতটা বাকি। লেড-এসিড 50%, লিথিয়াম 80% পর্যন্ত ব্যবহার করুন। কম ডিসচার্জ = বেশি সাইকেল।</p>

## Voltage, SoC and low-voltage cut-off

| 12 V AGM (resting) | ≈ SoC |
|---|---|
| 12.8–12.9 V | 100 % |
| 12.2 V | 50 % — design floor |
| 11.8 V | ~20 % |
| 10.5 V (under load) | 0 % — never below |

- LiFePO₄ voltage is almost flat from ~90 % to ~20 % SoC (≈ 3.2–3.3 V per cell), then drops fast. Voltage alone is a poor SoC gauge for lithium; use the BMS / shunt.
- Set the inverter's **low-voltage disconnect** (or BMS SoC cut-off) at ~50 % for lead-acid and ~10–20 % for LiFePO₄. Allow deeper only for emergencies.

## Deep-cycle vs starter battery

| | Starter (car) | Deep-cycle (solar) |
|---|---|---|
| Job | Very high current for seconds | Steady current for hours |
| Plates | **Many thin plates** (max surface area) | **Fewer, thick, dense plates** |
| Tolerates deep discharge | No | Yes |
| Weight / price (same Ah) | Lighter, cheaper | Heavier, dearer |

Never use car batteries in a solar system. **Fake "solar" batteries** exist: a starter battery weighted with stone or concrete. Buy from authorised dealers, check weight against the datasheet, warranty and cycle rating.

<p class="fix"><strong>Class corrections:</strong> (1) The plate description was mixed up in class ("thin/thick" swapped). Correct: <strong>starter = thin plates, deep-cycle = thick plates</strong>. (2) The deep-cycle definition was read as "until 15 % discharged"; it should be "until about 80 % discharged" (i.e. designed for deep discharge). (3) "Nominal voltage 4 V / 4.5 V" for a lithium cell: LiFePO₄ is 3.2 V nominal, NMC is 3.6–3.7 V, full charge 3.65 V and 4.2 V respectively.</p>

## Energy density

- **Specific** energy = Wh/kg → weight. **Volumetric** energy density = Wh/L → size.
- Typical: lead-acid **30–40 Wh/kg, 60–100 Wh/L**; LiFePO₄ **90–160 Wh/kg**; NMC Li-ion **150–250 Wh/kg, 250–650 Wh/L**.
- Example: store 2000 Wh. Lead-acid at 100 Wh/L → **20 L**. Li-ion at 400 Wh/L → **5 L**.
- Homework answer: up the Y-axis (more Wh/kg) → fewer kg for the same Wh → **lighter**. Right on the X-axis (more Wh/L) → fewer litres → **smaller**.

## Self-discharge, shelf life, calendar life

- **Self-discharge**: internal reactions drain charge even when disconnected. Roughly **doubles for every ~10 °C** rise. Class graph: 100 → 60 % in ~8 months at 40 °C, ~15 months at 30 °C, ~24 months at 20 °C.
- Typical per month at 20 °C: lead-acid 3–5 %, Li-ion 1–3 %, NiCd 10–20 %.
- **Shelf life**: how long it can sit before it needs recharging or is damaged. Lead-acid must be topped up every **~6 months** (sulfation); store lithium at **40–60 % SoC**, cool.
- **Calendar life**: total age-based life from manufacture, cycled or not; heat shortens it.
- Store batteries cool, dry, ventilated; never leave lead-acid discharged.

## Checklist

<ul class="check">
<li>Cycle life quoted at what DoD and temperature?</li>
<li>Design DoD: 50 % lead-acid, 80–90 % LiFePO₄.</li>
<li>Low-voltage / SoC cut-off set in the inverter or BMS.</li>
<li>Deep-cycle (or LiFePO₄) battery from an authorised dealer; weight matches datasheet.</li>
<li>Battery room cool and ventilated (lead-acid gives off hydrogen when charging).</li>
</ul>

## Sources

- [Battery University — BU-808: How to prolong lithium-based batteries](https://batteryuniversity.com/article/bu-808-how-to-prolong-lithium-based-batteries)
- [Battery University — BU-802b: Self-discharge](https://batteryuniversity.com/article/bu-802b-what-does-elevated-self-discharge-do)
- [Victron Energy — Energy Unlimited](https://www.victronenergy.com/media/pg/Energy_Unlimited/en/index-en.html) (lead-acid voltage vs SoC, deep-cycle construction).
- Next class (Day 9) covers chemistries; AGM = **Absorbent Glass Mat**.
