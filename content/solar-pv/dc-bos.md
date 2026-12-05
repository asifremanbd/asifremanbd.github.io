---
title: "DC wiring & BOS: MC4, solar cable, crimping, installation"
weight: 6
date: 2026-12-05
description: "MC4 connectors, PV cable (EN 50618 / H1Z2Z2-K), typical cable sizes, crimping, and installation rules for the DC side."
days: ["Day 5"]
tags: ["solar PV", "MC4", "solar cable", "H1Z2Z2-K", "BOS"]
---

## Quick reference

- **Wire** = one insulated conductor. **Cable** = one or more insulated cores inside an outer sheath.
- **PV cable** to EN 50618 / IEC 62930 (type **H1Z2Z2-K**): tinned fine-strand copper, double insulated, UV and ozone resistant, halogen-free, **1.5 kV DC**, ambient **−40 °C to +90 °C**, conductor up to **120 °C**.
- Copper, not aluminium, on the DC side of small/medium systems: better conductivity and crimp reliability.
- **MC4**: the standard PV plug. Two genders that only mate with each other, so a string is built by joining one module's + lead to the next module's − lead.
- Use **matching brand** MC4 halves and the correct crimp tool. Mixing brands ("cross-mating") is a known fire cause and voids certification.

<p class="bn">বাংলা: সোলার কেবল = H1Z2Z2-K (EN 50618), UV-রোধী, হ্যালোজেন-ফ্রি, 1500 V DC। MC4 একই ব্র্যান্ডের জোড়া আর সঠিক ক্রিম্প টুল দিয়ে লাগান।</p>

## Typical cable sizes (starting points, always calculate)

| Run | Typical size (Cu) | How to confirm |
|---|---|---|
| Module string → inverter (DC) | 4–6 mm² (residential), up to 10–16 mm² for long/large | Current rating + voltage drop ≤ 1–3 % |
| Battery ↔ inverter (48 V) | 25–70 mm² for 3–8 kW | Current = P ÷ V is high; size to current and fuse |
| AC output | 2.5–10 mm² (residential) | Breaker rating, voltage drop |
| Earthing / bonding | 6–16 mm² | Local code (BNBC/IEC 60364) |

Voltage drop: <span style="font-family:monospace">Vd = 2 × L × I × R(Ω/km) ÷ 1000</span>. For 1.5 mm² class-5 tinned copper, R ≈ 13.7 Ω/km at 20 °C.

## Worked example: battery cable

5 kW inverter on 48 V: I = 5000 ÷ 48 ≈ **104 A** (more at low battery voltage, ~120 A at 42 V). A 1.5 mm² cable is rated ~30 A, so this needs roughly **25–35 mm²** copper, plus a correctly rated DC fuse/breaker at the battery.

<p class="fix"><strong>Class corrections:</strong> (1) Solar cable temperature range was stated as −40 to 100 °C. EN 50618 datasheets give <strong>−40 to +90 °C ambient, 120 °C max at the conductor</strong>. (2) Battery cable size was given as "16 to 15 mm²" (garbled). At 48 V, inverter currents of 60–170 A need roughly 16–70 mm²; calculate it. (3) "Thin end = male, thick end = female" and "male on the positive side" are not universal: brands name the housing and the metal pin differently. Check the module's polarity label and confirm with a multimeter before connecting.</p>

## Crimping and connecting

1. Cut square, strip insulation to the length printed on the connector datasheet (≈ 7 mm for MC4).
2. Crimp the metal contact with the **matching crimp tool die**. A good crimp cannot be pulled off by hand.
3. Push the contact into the housing until it clicks; tighten the gland nut with the spanner.
4. Check polarity with a meter: red probe on + reads positive voltage.
5. Use Y-branch connectors to parallel strings, only where the design allows (fusing above 2 strings).

## Installation rules

- Never short + and −. Never disconnect MC4s **under load** (switch off the DC isolator first).
- Keep DC runs short (less voltage drop); keep + and − cables together (less inductive loop, less lightning pickup).
- Leave airflow under modules. Earth frames and structure; add SPDs on DC and AC.
- Clip cables off the roof surface; no cable hanging loose or rubbing on sharp edges.

## Checklist

<ul class="check">
<li>PV cable is EN 50618 / IEC 62930 marked (H1Z2Z2-K or PV1-F equivalent).</li>
<li>Cable sized for current and voltage drop, not by habit.</li>
<li>Same-brand MC4 pairs, crimped with the right tool.</li>
<li>Polarity verified with a meter at every string.</li>
<li>DC isolator, fuses and SPDs in place; frames earthed.</li>
</ul>

## Sources

- EN 50618 / IEC 62930 PV cable datasheets: [Lapp H1Z2Z2-K](https://products.lappgroup.com/online-catalogue/power-and-control-cables/special-applications/photovoltaic/solar-cable-h1z2z2-k.html), [Helukabel SOLARFLEX-X](https://shop.helukabel.com/us-en/solarflex-x-h1z2z2-k-m713529).
- IEC 62852: connectors for DC application in PV systems; Stäubli MC4 assembly instructions.
- IEC 60364-7-712: PV installations.
