---
title: "Battery basics: voltage, Ah vs Wh, C-rate and backup sizing"
weight: 8
date: 2026-12-05
description: "Why solar systems need batteries, choosing bank voltage, converting Ah to Wh, C-rate, and sizing a battery for a backup period."
days: ["Day 7"]
tags: ["solar PV", "battery", "C-rate", "battery sizing"]
---

## Quick reference

- Batteries shift energy in time: solar peaks at noon, household demand peaks **7–10 pm**. They also cover outages (load-shedding).
- In off-grid/hybrid systems the battery is often the largest single cost (the class quoted ~40 %; it varies widely).
- **Bank voltage:** 12 V (small DC), 24 V (small), **48 V (most common for home inverters)**, high-voltage stacks (100–500 V) for larger hybrids. The inverter decides.
- Higher voltage → lower current for the same power → thinner cable, smaller fuses, lower loss. 2400 W: 12 V = 200 A, 24 V = 100 A, **48 V = 50 A**.
- **Ah** is charge, **Wh** is energy. Always convert: **Wh = V × Ah**.
- **C-rate** = current ÷ capacity. 100 Ah at 1C = 100 A; C/10 = 10 A. Use the datasheet's **max continuous current**, not a rule of thumb.

<p class="bn">বাংলা: Ah দিয়ে শক্তি বোঝা যায় না, Wh = V × Ah। বেশি ভোল্টেজ = কম কারেন্ট = চিকন কেবল। C-rate = কারেন্ট ÷ Ah।</p>

## Formulas

<div class="fx">E (Wh)        = P (W) × t (h)
I (A)         = P ÷ V
E (Wh)        = V × Ah
C-rate        = I ÷ Ah
Required Ah   = E_load ÷ (V × DoD × η_inverter)</div>

Examples: 12 V 150 Ah = 1.8 kWh; 24 V 150 Ah = 3.6 kWh; 48 V 150 Ah = 7.2 kWh; 24 V 200 Ah = 4.8 kWh.

## Worked example (class assignment): 2.5 kW for 3 h on 48 V

- Energy: 2.5 kW × 3 h = **7.5 kWh**
- Current: 2500 ÷ 48 = **52 A**
- Raw Ah: 7500 ÷ 48 = 156 Ah (this ignores DoD and losses)
- Class method (÷ 0.8): 7.5 ÷ 0.8 = 9.4 kWh → **195 Ah**
- Better method, LiFePO₄ (DoD 0.8, inverter η 0.95): 7.5 ÷ (0.8 × 0.95) = **9.9 kWh** → 9870 ÷ 48 = 206 Ah → choose **51.2 V 200 Ah (10.2 kWh)**.
- Lead-acid (DoD 0.5): 7.5 ÷ (0.5 × 0.95) = 15.8 kWh → **≈ 330 Ah at 48 V**.
- C-rate check: 52 A on 200 Ah = **0.26C** — comfortable for LiFePO₄ and fine for lead-acid.

<p class="fix"><strong>Class correction:</strong> the "0.8 performance ratio" used for battery sizing mixes up two things. For batteries, divide by <strong>DoD</strong> (how much you may use) and by <strong>inverter efficiency</strong> (losses), and add an ageing margin. Lead-acid needs about twice the nameplate capacity of LiFePO₄ for the same backup.</p>

## Charging voltage and panel choice

- Nominal voltage names the battery; charging voltage is higher (12 V lead-acid ≈ 14.4 V absorption; 12.8 V LiFePO₄ ≈ 14.2–14.6 V).
- With a **PWM** controller, a 12 V battery needs a "12 V" panel (36 cells, Vmp ≈ 17–18 V); 24 V needs Vmp ≈ 34–36 V.
- With an **MPPT** controller, panel voltage can be much higher: size from the controller's PV input range and cold Voc instead.

## Checklist

<ul class="check">
<li>Backup energy in kWh = load kW × hours (or a load list).</li>
<li>Bank voltage = inverter's battery voltage.</li>
<li>Divide by DoD and inverter efficiency; add 10–20 % ageing margin.</li>
<li>Check discharge current against the battery's max continuous current (and BMS limit for lithium).</li>
<li>Cable and fuse sized for the DC current.</li>
</ul>

## Sources

- [Battery University — BU-402: What is C-rate?](https://batteryuniversity.com/article/bu-402-what-is-c-rate)
- [Victron Energy — Energy Unlimited](https://www.victronenergy.com/media/pg/Energy_Unlimited/en/index-en.html) (battery bank design, charging voltages).
- Manufacturer datasheets (Pylontech, BYD, Victron, Trojan) for DoD and current limits.
