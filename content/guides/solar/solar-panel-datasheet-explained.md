---
title: "Solar Panel Datasheet Explained: Voc, Isc, Vmp, Imp and STC"
slug: "solar-panel-datasheet-explained"
date: 2026-12-06T17:40:00+06:00
lastmod: 2026-12-06
label: "pv modules"
description: "How to read a solar panel datasheet: STC, Pmax, Voc, Isc, Vmp, Imp, temperature coefficients and the limits that decide your string and inverter design."
image: "/social/2026-12-06-solar-panel-datasheet-explained/banner.jpg"
tags: ["solar panel datasheet", "Voc", "Isc", "Vmp", "Imp", "STC", "PV module", "string design"]
answer: "A datasheet gives the panel's behaviour at **STC** (1000 W/m², 25 °C cell, AM 1.5). **Voc** is the highest voltage (no load), **Isc** the highest current (short-circuited), and **Vmp × Imp = Pmax** is the working point the inverter tracks. For design you correct Voc for the coldest day (string voltage limit), use 1.25 × Isc for cables and fuses, and check Vmp on the hottest day against the inverter's MPPT range."
takeaways:
  - "STC = 1000 W/m², 25 °C **cell** temperature, air mass 1.5. A lab condition, not a sunny roof."
  - "Voc = open-circuit voltage (no load); Isc = short-circuit current (no voltage)."
  - "Vmp × Imp = Pmax: the maximum power point the inverter's MPPT tracks."
  - "Voc rises in the cold: correct it to the lowest site temperature before adding up a string."
  - "Cable, fuse and inverter-input current checks use **1.25 × Isc** (IEC 60364-7-712, NEC 690.8)."
  - "Read the temperature coefficients, NMOT/NOCT, max system voltage and max series fuse, not just the watts."
  - "Bifacial panels list a higher current at BNPI (rear-side gain); use it when you check inverter input current."
faq:
  - q: "Why does my panel never reach its rated wattage?"
    a: "Because STC rarely happens on a roof. Real irradiance is often below 1000 W/m², and in sunshine the cells run 20–40 °C above the air, which cuts power by roughly 0.3–0.4 % per °C. A 440 W panel delivering 360–390 W at noon is normal."
  - q: "Is it dangerous to short-circuit a solar panel?"
    a: "The current is limited to about Isc, which the panel can carry, so the module itself is not damaged. The danger is the DC arc when the short is opened under load, and the shock risk from the string voltage. Never disconnect MC4 connectors under load."
  - q: "Which value do I use for the inverter's maximum input voltage?"
    a: "Voc of the whole string corrected to the coldest expected cell temperature (early morning in winter), using the datasheet's Voc temperature coefficient. Never the STC Voc, and never Vmp."
  - q: "What is the difference between NOCT and NMOT?"
    a: "Both describe how hot the module runs at 800 W/m², 20 °C air and 1 m/s wind on an open rack. NOCT was measured with the module open-circuit; NMOT (IEC 61215:2016 onward) with the module delivering power, which is closer to real operation and usually a little lower."
  - q: "What does power tolerance 0/+3 % mean?"
    a: "Every module measured at the factory delivers at least its label power and up to 3 % more. Avoid modules with negative tolerance (for example −3/+3 %) for strings, because mismatched modules drag the string down."
  - q: "Do I need the maximum series fuse rating?"
    a: "Yes, when strings are connected in parallel. If three or more strings are paralleled, a fault in one string can receive current from the others; string fuses must be rated no higher than the module's maximum series fuse value."
sources:
  - "IEC 61215-1/-2 (design qualification; STC per IEC 60904-3; NMOT test MQT 05 in IEC 61215-2:2016) and IEC 61730-1/-2 (module safety)."
  - "EN 50380: marking and documentation requirements for PV modules (what a datasheet must state)."
  - "IEC 60364-7-712 / BS 7671:2018+A2:2022 Section 712: PV installations (maximum current based on 1.25 × Isc STC, maximum voltage corrected for the lowest temperature)."
  - "NFPA 70 (NEC) 2023: 690.7 (maximum PV system voltage, temperature correction, 600 V limit for one- and two-family dwellings), 690.8(A) and (B) (125 % of Isc; conductors at 125 % of that)."
  - "JinkoSolar Tiger Neo JKM425-450N-54HL4R-BDB datasheet (F3, EN): 440 W values used in the examples."
  - "Mike Holt, 'NEC requirements for solar, part 2', EC&M (July 2024)."
---

## The curve behind the numbers

<figure class="dg"><svg viewBox="0 0 760 500" role="img" aria-label="Current-voltage and power-voltage curve of a 440 W solar panel showing Isc, Voc and the maximum power point at Vmp and Imp" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="500" fill="#EEF3FA" rx="18"/>
<rect x="90" y="70" width="600" height="330" fill="#fff" rx="8"/>
<g stroke="#0F1B2D" stroke-width="3" fill="none" stroke-linecap="round">
<line x1="90" y1="70" x2="90" y2="400"/><line x1="90" y1="400" x2="700" y2="400"/>
</g>
<path d="M90 400 L447 155 C 510 118, 545 87, 568 87 C 610 87, 642 220, 659 400" fill="none" stroke="#9CC2FF" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 8"/>
<path d="M90 102 L450 106 C 530 109, 556 112, 568 119 C 600 150, 640 300, 659 400" fill="none" stroke="#0F1B2D" stroke-width="5" stroke-linecap="round"/>
<path d="M568 119 V400 M90 119 H568" stroke="#0F1B2D" stroke-width="2" stroke-dasharray="6 6" fill="none"/>
<circle cx="568" cy="119" r="13" fill="#FFB020" stroke="#0F1B2D" stroke-width="3"/>
<circle cx="90" cy="102" r="8" fill="#fff" stroke="#0F1B2D" stroke-width="3"/>
<circle cx="659" cy="400" r="8" fill="#fff" stroke="#0F1B2D" stroke-width="3"/>
<g fill="#0F1B2D" font-size="15">
<text x="104" y="95" font-weight="700">Isc 13.98 A</text>
<text x="640" y="430" font-weight="700" text-anchor="middle">Voc 39.83 V</text>
<text x="555" y="430" text-anchor="end">Vmp 33.44 V</text>
<text x="20" y="124" font-weight="700">Imp</text><text x="20" y="142">13.16 A</text>
<text x="470" y="62" font-weight="800">MPP = 440 W</text>
<text x="180" y="140">Current (solid)</text>
<text x="340" y="300" fill="#3D4B5E">Power (dashed)</text>
<text x="390" y="470" text-anchor="middle" font-weight="700">Voltage →</text>
<text x="30" y="250" transform="rotate(-90 30 250)" text-anchor="middle" font-weight="700">Current / Power →</text>
</g>
</svg><figcaption>A 440 W module at STC: the inverter holds it at the yellow point. Values from a JinkoSolar Tiger Neo 54-cell datasheet.</figcaption></figure>

A panel is a current source whose voltage collapses near Voc. Plot current against voltage and you get the **I-V curve**: flat at Isc on the left, falling steeply to Voc on the right. Multiply current by voltage at every point and you get the power curve, which peaks at one point, the **maximum power point (MPP)**. The inverter's MPP tracker keeps searching for that point as sun and temperature change.

## The five numbers at STC

STC (Standard Test Conditions, IEC 60904-3 / IEC 61215) is 1000 W/m² irradiance, **25 °C cell temperature** and an air-mass 1.5 spectrum. Everything in the main electrical table refers to it.

| Symbol | Meaning | 440 W example | What you use it for |
|---|---|---|---|
| **Pmax** | Power at the maximum power point | 440 W | System size in kWp |
| **Vmp** | Voltage at MPP | 33.44 V | MPPT voltage window (hot day) |
| **Imp** | Current at MPP | 13.16 A | Normal operating current |
| **Voc** | Open-circuit voltage (no load) | 39.83 V | Max string voltage (cold day) |
| **Isc** | Short-circuit current | 13.98 A | Cable, fuse, inverter input limits |

Check: Vmp × Imp = 33.44 × 13.16 = 440 W. Module efficiency on this sheet is 22.02 %: 440 W ÷ (1.762 m × 1.134 m × 1000 W/m²).

You can see Voc and Isc for yourself with a multimeter: voltage across the disconnected panel reads close to Voc, and a DC clamp on a shorted panel reads close to Isc. The working values (Vmp, Imp) only appear with a load, which is why a "no-load" reading always looks better than real operation.

## The rest of the datasheet

| Datasheet line | Example (Tiger Neo 440) | Why it matters |
|---|---|---|
| Temperature coefficient of Pmax | −0.29 %/°C | Power lost per °C above 25 °C cell |
| Temperature coefficient of Voc | −0.25 %/°C | Voc rises this much per °C **below** 25 °C |
| Temperature coefficient of Isc | +0.045 %/°C | Small increase in current when hot |
| NMOT / NOCT | on many sheets, around 41–45 °C | How hot the cells run in real sun |
| Power tolerance | 0 to +3 % | Never below label power |
| Maximum system voltage | 1500 V DC (IEC) | Limit of the module's insulation |
| Maximum series fuse rating | 30 A | Max fuse when strings are paralleled |
| Operating temperature | −40 to +70 °C | Ambient limits |
| Mechanical load | 6000 Pa front / 4000 Pa rear (test load) | Snow and wind design |
| Bifacial (BNPI) values | 485 W, Isc 15.40 A | Extra current from rear-side light |
| Certificates | IEC 61215, IEC 61730, IEC 61701 (salt mist), IEC 62716 (ammonia) | Market access and durability |

## How to use it in a design

<div class="fx">Cold Voc   = Voc × (1 + βVoc × (Tmin − 25))        βVoc as a decimal, e.g. −0.0025
Hot Vmp    ≈ Vmp × (1 + γ × (Tcell,max − 25))       γ = Pmax coefficient (approximation)
Max current = 1.25 × Isc   (IEC 60364-7-712, NEC 690.8(A))
String Voc(cold) ≤ inverter max DC input voltage
String Vmp(hot)  ≥ inverter MPPT minimum voltage</div>

Example with the 440 W module at −10 °C: 39.83 × (1 + (−0.0025) × (−35)) = 39.83 × 1.0875 = **43.32 V** per module. Ten in series: 433 V, not the 398 V you get from STC. On a hot day with cells at 70 °C: 33.44 × (1 − 0.0029 × 45) ≈ **29.1 V** per module. Some datasheets give a separate Vmp coefficient; use it when available. How hot the cells actually get is covered in [how heat reduces solar panel output](/guides/solar/solar-panel-temperature-coefficient-noct/).

## Worked examples

**Apartment (shared roof, microinverters).** Two 440 W modules per microinverter. Check the micro's maximum DC input voltage (often around 60 V) against cold Voc 43.3 V, and its maximum input current against 1.25 × 13.98 = 17.5 A per input. Many micros clip above their rated input current rather than fail, but the datasheet states the limit.

**Two-storey house, UK (one string, single-phase inverter).** 10 × 440 W = 4.4 kWp. Tmin −10 °C: string Voc 433 V, inside a 600 V input with margin. Hot Vmp 10 × 29.1 = 291 V, well above a typical 80–120 V MPPT minimum. Current 17.5 A, which must be below the inverter's maximum short-circuit input current per MPPT.

**Villa, GCC (two strings, three-phase hybrid inverter).** 2 × 14 × 440 W = 12.3 kWp. Tmin 5 °C: 39.83 × 1.05 = 41.8 V × 14 = 585 V (fine for a 1000 V inverter). Hot cells at 76 °C: 33.44 × (1 − 0.0029 × 51) ≈ 28.5 V × 14 = 399 V, inside the MPPT window. These are bifacial: use the BNPI current (15.40 A × 1.25 = 19.3 A) for the input current check.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 61215 (performance, STC, NMOT), IEC 61730 (safety, max system voltage, series fuse), IEC 60364-7-712 (installation: maximum current from 1.25 × Isc STC, maximum voltage at the lowest temperature). |
| **UK** | BS 7671:2018+A2:2022 Section 712 (IEC text). Modules and installer MCS-certified for Smart Export Guarantee eligibility. |
| **EU** | HD 60364-7-712; modules CE-marked against EN IEC 61730; datasheet content per EN 50380. |
| **GCC** | Utility net-metering schemes (e.g. DEWA Shams Dubai) accept only modules on the authority's approved equipment list, IEC 61215/61730 certified. Check the current list with the local authority. |
| **US** | NEC 2023: 690.7 maximum voltage = sum of series Voc corrected to the lowest expected ambient temperature (manufacturer coefficient or Table 690.7(A)); **600 V** limit for one- and two-family dwellings. 690.8: circuit current = 125 % of Isc, conductors sized at 125 % of that. Modules listed to UL 61730. |
| **Bangladesh** | BNBC 2020 Part 8 side note: follows IEC practice; net-metering equipment rules sit with SREDA. Check with the local authority. |

## In a KNX smart home

- **Pmax sets expectations, the meter sets the logic.** For PV-surplus automation (hot water, EV charging, pool pump) the KNX logic should use the measured export from an energy meter or the inverter over Modbus TCP / SunSpec, not the panel's label watts.
- **Yield alarm.** A simple KNX/visualisation rule comparing today's yield with the expected kWh (kWp × peak sun hours × performance ratio) flags a tripped string or failed inverter within a day.
- **Keep the datasheet in the O&M pack.** Voc, Isc and coefficients are what a service electrician needs to check strings with a meter years later.

## Common mistakes

- Adding up STC Voc for the string and forgetting the cold-morning rise.
- Using Imp instead of 1.25 × Isc for cables and inverter input.
- Ignoring bifacial gain in the current check.
- Mixing modules of different Imp in one string: the string runs at the lowest current.
- Measuring "no-load" voltage and thinking it is the working voltage.

## Designer's checklist

<ul class="check">
<li>Datasheet revision saved with the design (values change between revisions).</li>
<li>Cold Voc at the site's record low, per module and per string, below inverter and module max voltage.</li>
<li>Hot Vmp per string above the MPPT minimum.</li>
<li>1.25 × Isc (or bifacial Isc) below inverter max input current per MPPT; cables sized for it.</li>
<li>String fuses (if three or more strings in parallel) ≤ max series fuse rating.</li>
<li>Certificates match the market (MCS, approved lists, UL 61730).</li>
</ul>

## How I handle this on a remote project

In the scope phase I fix the module and inverter pair, and the BOQ offers two brand options that both pass the voltage and current checks above. The per-floor and roof drawings show each string with its module count and calculated cold Voc, so the installer can verify every string with a meter before the inverter is switched on.
