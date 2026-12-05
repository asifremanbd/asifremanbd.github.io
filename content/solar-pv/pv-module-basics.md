---
title: "PV module basics: nameplate, STC and temperature"
weight: 1
date: 2026-12-05
description: "Pmax, Voc, Isc, Vmp, Imp, STC, temperature coefficients, how to measure a panel, bypass diodes and half-cut cells."
days: ["Day 3", "Day 5", "Day 6"]
tags: ["solar PV", "PV module", "STC"]
---

## Quick reference

- **STC** (Standard Test Conditions): 1000 W/m² irradiance, 25 °C cell temperature, AM 1.5 spectrum. Every nameplate value is at STC.
- **Pmax = Vmp × Imp.** Example: 18.9 V × 5.29 A ≈ 100 W.
- **Voc** = voltage with no load (current 0). **Isc** = current with terminals shorted (voltage 0). Voc > Vmp, Isc > Imp.
- **Temperature:** hotter panel → lower voltage → lower power. Colder → higher voltage. Current rises very slightly with heat.
- A datasheet gives three temperature coefficients: **Pmax** (≈ −0.29 to −0.40 %/°C), **Voc** (≈ −0.25 to −0.30 %/°C), **Isc** (≈ +0.04 to +0.05 %/°C).
- Real cells run 20–35 °C above air temperature in sun. Leave airflow under rooftop panels.

<p class="bn">বাংলা: নেমপ্লেটের সব মান STC-তে (1000 W/m², 25 °C)। গরমে ভোল্টেজ আর পাওয়ার কমে, ঠান্ডায় ভোল্টেজ বাড়ে, তাই স্ট্রিং ডিজাইন ঠান্ডার Voc দিয়ে করতে হয়।</p>

## Formulas

<div class="fx">P = V × I
P(T) = Pmax × [1 + γ × (Tcell − 25)]      γ = Pmax coefficient, as a decimal (−0.35 %/°C → −0.0035)
Tcell ≈ Tair + (NOCT − 20) / 800 × G     NOCT ≈ 42–45 °C, G in W/m²</div>

## Worked example

550 W panel, γ = −0.35 %/°C, Dhaka summer afternoon: air 35 °C, G = 800 W/m², NOCT 44 °C.

- Tcell ≈ 35 + (44 − 20)/800 × 800 = **59 °C**
- Power factor = 1 + (−0.0035 × 34) = 0.881 → at STC irradiance it would give 0.881 × 550 ≈ **485 W**; at 800 W/m² ≈ 0.8 × 485 ≈ **388 W**.

## Measuring a panel with a multimeter

- Black probe always in **COM**. Voltage → **V/Ω** port, meter **in parallel**.
- Current → **10 A (fused)** port for panels, meter **in series with a load** (bulb, resistor). Without a load you are measuring Isc, not operating current.
- Lead colours: red = +, black/blue = −. Some small panels have a third (green) centre-tap lead at half voltage.

## Junction box and bypass diodes

- The junction box holds the output terminals and the **bypass diodes**, wired in parallel (reverse-biased) across groups of cells, typically **3 diodes per module** (one per ~20–24 cells).
- The **stripe on a diode marks the cathode (N side)**.
- When a cell group is shaded, its diode conducts and the string current flows around it. This prevents hot-spots; it does not add power.

## Half-cut cells

- Cells are laser-cut in half, and the module is wired as two halves in parallel (split junction box).
- Each half carries **half the current**, so resistive (I²R) loss in the ribbons drops to about a quarter. The module runs cooler and slightly more efficiently.
- If the bottom half is shaded, the top half keeps working. Fewer hot-spots.
- Purpose: lower losses and better shade tolerance, not "more watts from the same cells".

<p class="fix"><strong>Class correction:</strong> the IP rating of a junction box was given as "minimum IP67, IP78 even better". <strong>IP78 does not exist</strong>: the first digit (dust) only goes to 6. Look for IP67 or IP68 (IEC 62790 requires at least IP65 for PV junction boxes).</p>

## Checklist

<ul class="check">
<li>Read Pmax, Voc, Isc, Vmp, Imp and all three temperature coefficients from the datasheet.</li>
<li>Note the coefficients as decimals before calculating.</li>
<li>Confirm junction box is IP67/IP68 and has bypass diodes.</li>
<li>Allow ventilation gap under rooftop panels.</li>
<li>Measure current only in series through a load, using the 10 A port.</li>
</ul>

## Sources

- IEC 60904-3 (STC reference spectrum); IEC 61215 (module qualification).
- [IEC — IP ratings explained (IEC 60529)](https://www.iec.ch/ip-ratings)
- IEC 62790: junction boxes for PV modules.
- Any tier-1 module datasheet (LONGi, Jinko, Trina) for typical temperature coefficients.
