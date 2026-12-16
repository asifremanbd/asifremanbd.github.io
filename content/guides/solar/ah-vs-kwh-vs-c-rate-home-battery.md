---
title: "Ah vs kWh vs C-Rate: How to Read a Home Battery's Real Capacity"
slug: "ah-vs-kwh-vs-c-rate-home-battery"
date: 2026-12-15T09:02:00+06:00
lastmod: 2026-12-15
label: "battery capacity"
description: "Ah, kWh and C-rate explained for home batteries: how to convert them, what the battery can really deliver, and why heat slows down charging."
image: "/social/2026-12-15-ah-vs-kwh-vs-c-rate-home-battery/banner.jpg"
tags: ["Ah to kWh", "C-rate", "battery capacity", "usable kWh", "depth of discharge", "C10 C20", "LiFePO4", "lead-acid battery", "IEC 62620", "home battery"]
answer: "**kWh** tells you how much energy a battery holds, **Ah** tells you how much charge, and **C-rate** tells you how fast you can use it. To convert: **kWh = V × Ah ÷ 1000**, so a 48 V, 100 Ah battery holds 4.8 kWh, while a 12 V, 100 Ah battery holds only 1.2 kWh. **C-rate = current ÷ Ah**: 50 A from a 100 Ah battery is 0.5C, which empties it in about 2 hours. Compare batteries by **usable kWh** and **continuous kW**, never by Ah alone."
takeaways:
  - "kWh = V × Ah ÷ 1000. Ah without a voltage tells you nothing about energy."
  - "C-rate = amps ÷ Ah = kW ÷ kWh. 1C empties the battery in 1 hour, 0.5C in 2 hours, 0.2C in 5 hours."
  - "Usable kWh = nominal kWh × depth of discharge. A 4.8 kWh module at 95 % gives 4.56 kWh."
  - "The battery has two limits: how long (kWh) and how hard (kW). Check both."
  - "Lead-acid shrinks at high current: one 100 Ah AGM battery gives only 82 Ah over 5 hours."
  - "Heat and cold slow charging. One 5.12 kWh LFP module's recommended charging current drops from 50 A to 20 A above 35 °C."
  - "Always read the small print: C5, C10 or C20, and at what temperature."
faq:
  - q: "How do I convert Ah to kWh?"
    a: "Multiply by the battery's nominal voltage and divide by 1000. 100 Ah at 51.2 V is 5.12 kWh. 100 Ah at 12 V is 1.2 kWh. To go back, divide the kWh by the voltage and multiply by 1000."
  - q: "What does 0.5C mean on a battery datasheet?"
    a: "A current of half the capacity figure. For a 100 Ah battery, 0.5C is 50 A; for a 200 Ah battery it is 100 A. At 0.5C a full battery lasts about two hours. Datasheets usually give separate C-rates for charging, for continuous discharging and for short peaks."
  - q: "Is a 200 Ah battery bigger than a 100 Ah battery?"
    a: "Only if the voltage is the same. A 12 V, 200 Ah battery holds 2.4 kWh. A 48 V, 100 Ah battery holds 4.8 kWh, twice as much. Compare in kWh."
  - q: "What do C10 and C20 mean on a lead-acid battery?"
    a: "The number of hours used to measure the capacity. C20 means the battery was emptied in 20 hours at a gentle current. C10 means 10 hours, so the current is higher and the Ah figure is lower. Compare two lead-acid batteries only at the same hour rate. Note that C10 here is a capacity, while 0.1C is a current."
  - q: "Why does my 10 kWh battery give less than 10 kWh?"
    a: "Three things reduce it. The battery keeps a reserve (depth of discharge), the inverter loses some energy turning DC into AC, and the capacity falls with age. With 95 % depth of discharge and a 95 % efficient inverter, a new 10 kWh battery gives about 9 kWh at the socket."
  - q: "Is a higher C-rate battery better?"
    a: "It's better when you need a lot of power from a small battery. Most home batteries run between 0.2C and 0.5C, so the difference matters mainly for backup with large loads. Running gently also helps battery life: one maker rates the same module at over 6000 cycles at 0.5C and 80 % discharge, but over 3500 at 1C and full discharge."
sources:
  - "IEC 62620:2014 (+AMD1:2023), secondary lithium cells and batteries for industrial applications, [preview](https://cdn.standards.iteh.ai/samples/17079/528b2c4472ab4c61b248290e9dc21eaf/IEC-62620-2014.pdf): 3.5 rated capacity (Cn declared by the manufacturer; n = 5 for E, M and H types); 5.2 discharge-rate types (E up to 0.5 It, M up to 3.5 It, H up to and above 7 It)."
  - "Battery University, [BU-402: What is C-rate?](https://batteryuniversity.com/article/what-is-the-c-rate): C-rate and discharge time table; lead-acid rated at low C-rates."
  - "Pylontech US5000 datasheet (via [Segen](https://portal.segen.co.uk/reseller/docs/US5000%20spec.pdf)): 4800 Wh nominal, 4560 Wh usable, 95 % DoD, 50 A recommended, 100 A maximum continuous. A [second distributor copy](https://cdn.shopify.com/s/files/1/0628/8041/5974/files/Pylontech_US5000_Datasheet_Intelligent_Controls.pdf) states 80 A recommended."
  - "Rolls, [S48-100LFP ESS HE datasheet](https://www.rollsbattery.com/battery/s48-100lfp-ess-he/?pdf=28530) (June 2026): 51.2 V, 100 Ah, 5.12 kWh; charge current by temperature; cycle life at two conditions."
  - "Victron Energy, [AGM Super Cycle datasheet](https://nomadicsupply.com/wp-content/uploads/2026/05/victron-datasheet-agm-super-cycle-battery-en.pdf): 12 V, 100 Ah (C20), 90 Ah (C10), 82 Ah (C5)."
  - "Victron Energy, [GEL and AGM batteries datasheet](https://www.victronenergy.com/upload/documents/Datasheet-GEL-and-AGM-Batteries-DE.pdf) (German), Table 1: effective capacity against discharge time."
  - "Victron Energy, [Battery capacity and Peukert exponent](https://www.victronenergy.com/media/pg/Lynx_Shunt_VE.Can_-_M10/en/battery-capacity-and-peukert-exponent.html)."
  - "BSI, [PAS 63100:2024](https://bsigroup.com/siteassets/pdf/en/insights-and-media/insights/brochures/pas-63100-2024.pdf), clause 6.1.3: no more than 20 kWh in a single enclosure. BS 7671:2018+A4:2026, Chapter 57."
  - "Regulation (EU) 2023/1542 on batteries, Article 10 and Annex IV; ZVEI, [Information sheet 100-3](https://zvei.org/fileadmin/user_upload/Presse_und_Medien/Publikationen/2024/Juli/Batterien/Info_sheet_100-3._Article_10_industrial_batteries__final__en.pdf) (July 2024): rated capacity in Ah, power, internal resistance, round-trip efficiency, expected lifetime."
  - "NFPA 70 (NEC) 2023, 706.1: Article 706 applies to energy storage systems above 1 kWh, via [EC&M](https://www.ecmweb.com/national-electrical-code/article/21281761/top-changes-in-the-2023-nec-for-energy-storage-systems)."
---

## Three numbers, one water tank

<figure class="dg"><svg viewBox="0 0 760 560" role="img" aria-label="A water tank compared with a battery. The amount of water in the tank is energy in kilowatt-hours: 48 volts times 100 amp-hours is 4.8 kilowatt-hours. The size of the tap, highlighted, is the C-rate: how fast the tank can empty. Below, a scale shows discharge time for a 100 amp-hour battery: 0.1C is 10 amps and 10 hours, 0.2C is 20 amps and 5 hours, 0.5C is 50 amps and 2 hours, 1C is 100 amps and 1 hour." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="560" fill="#EEF3FA" rx="18"/>
<text x="40" y="48" fill="#0F1B2D" font-size="20" font-weight="800">How much, and how fast</text>
<rect x="60" y="80" width="250" height="210" rx="14" fill="#fff" stroke="#0F1B2D" stroke-width="4"/>
<path d="M62 122 Q93 108 124 122 T186 122 T248 122 T308 122 V276 Q308 288 296 288 H74 Q62 288 62 276 Z" fill="#9CC2FF"/>
<rect x="60" y="80" width="250" height="210" rx="14" fill="none" stroke="#0F1B2D" stroke-width="4"/>
<g fill="#0F1B2D" text-anchor="middle"><text x="185" y="180" font-size="30" font-weight="800">4.8 kWh</text><text x="185" y="210" font-size="15">48 V × 100 Ah ÷ 1000</text><text x="185" y="236" font-size="15">the water in the tank</text></g>
<rect x="312" y="236" width="86" height="34" fill="#FFB020" stroke="#0F1B2D" stroke-width="4"/>
<path d="M355 236 V212 M335 212 H375" stroke="#0F1B2D" stroke-width="5" stroke-linecap="round"/>
<path d="M416 253 H452 M444 245 L453 253 L444 261" stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" fill="none"/>
<g fill="#0F1B2D"><text x="470" y="118" font-size="17" font-weight="800">Ah = charge</text><text x="470" y="142" font-size="15">needs a voltage to mean energy</text>
<text x="470" y="180" font-size="17" font-weight="800">kWh = energy</text><text x="470" y="204" font-size="15">how long the lights stay on</text>
<text x="470" y="248" font-size="17" font-weight="800">C-rate = size of the tap</text><text x="470" y="272" font-size="15">how hard you can pull</text></g>
<text x="40" y="342" fill="#0F1B2D" font-size="17" font-weight="800">The same 100 Ah battery, four speeds</text>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="150" y="360" width="460" height="34" rx="6" fill="#9CC2FF"/><rect x="150" y="406" width="230" height="34" rx="6" fill="#9CC2FF"/><rect x="150" y="452" width="92" height="34" rx="6" fill="#FFB020"/><rect x="150" y="498" width="46" height="34" rx="6" fill="#9CC2FF"/>
</g>
<g fill="#0F1B2D" font-size="17" font-weight="800"><text x="134" y="383" text-anchor="end">0.1C</text><text x="134" y="429" text-anchor="end">0.2C</text><text x="134" y="475" text-anchor="end">0.5C</text><text x="134" y="521" text-anchor="end">1C</text></g>
<g fill="#0F1B2D" font-size="15"><text x="624" y="383">10 A · 10 h</text><text x="394" y="429">20 A · 5 h</text><text x="256" y="475">50 A · 2 h, a common rate for home LFP</text><text x="210" y="521">100 A · 1 h</text></g>
</svg><figcaption>Ah and kWh describe the tank. The C-rate describes the tap. A big tank with a small tap still can't run the oven.</figcaption></figure>

Battery labels mix three different questions:

- **Ah (amp-hours)** is charge: how many amps for how many hours. 100 Ah could be 10 A for 10 hours.
- **kWh (kilowatt-hours)** is energy: the number your electricity meter uses, and the one that tells you how long the house can run.
- **C-rate** is speed: the current compared with the battery's size.

## The conversions

<pre class="fx">kWh      = V × Ah ÷ 1000
Ah       = kWh × 1000 ÷ V
C-rate   = I ÷ Ah  =  kW ÷ kWh           (the same ratio both ways)
Hours    ≈ 1 ÷ C-rate                    (full to empty, ideal battery)
Max kW   = V × max continuous A ÷ 1000</pre>

### Why Ah alone misleads

| Battery | Ah | Nominal energy |
|---|---|---|
| 12 V lead-acid | 150 Ah | 1.8 kWh |
| 24 V | 150 Ah | 3.6 kWh |
| 48 V lithium | 100 Ah | 4.8 kWh |
| 51.2 V lithium | 100 Ah | 5.12 kWh |
| 307 V high-voltage tower | about 54 Ah | 16.6 kWh |

The battery with the smallest Ah figure holds the most energy. That's because its voltage is far higher. See [which battery voltage to choose](/guides/solar/home-battery-voltage-12v-24v-48v-high-voltage/).

### C-rate and time

| C-rate | Current, 100 Ah battery | Power at 48 V | Full to empty |
|---|---|---|---|
| 0.1C (C/10) | 10 A | 0.48 kW | 10 h |
| 0.2C (C/5) | 20 A | 0.96 kW | 5 h |
| 0.5C (C/2) | 50 A | 2.4 kW | 2 h |
| 1C | 100 A | 4.8 kW | 1 h |

## Nominal, usable, delivered

Three kWh figures describe the same battery. Salespeople like the first one, but your house only gets the third.

<pre class="fx">Nominal     48 V × 100 Ah            = 4.80 kWh
Usable      4.80 × 95 % DoD          = 4.56 kWh
Delivered   4.56 × 95 % inverter     = 4.33 kWh at the socket</pre>

**Depth of discharge (DoD)** is the share of the capacity you're allowed to use. Here the maker allows 95 %. Lead-acid is usually planned at about 50 % to protect its life, so a 100 Ah lead-acid battery behaves like 50 Ah. See [DoD, SoC and cycle life](/guides/solar/dod-soc-battery-cycle-life/). Some high-voltage makers print usable energy directly on the label, so check which figure you're reading before you multiply again.

## The small print: at which rate?

Capacity depends on how fast you measure it. That is why good datasheets add a number after the C.

**Lead-acid** loses a lot at high current. One 12 V AGM battery, three honest labels:

| Discharge time | Capacity |
|---|---|
| 20 hours (C20) | 100 Ah |
| 10 hours (C10) | 90 Ah |
| 5 hours (C5) | 82 Ah |

It gets worse for short outages. Victron's table for its AGM deep-cycle range gives 78 % of the 20-hour capacity over 3 hours and 65 % over 1 hour. This is called the Peukert effect.

**Lithium** is much less affected. IEC 62620 bases the rated capacity of most industrial lithium batteries on a **5-hour** discharge, and the maker declares the value. So a lithium "100 Ah" and a lead-acid "100 Ah (C20)" are not measured the same way.

Note the two notations: **C10** is a capacity measured over 10 hours. **0.1C** (or C/10) is a current. They look alike and get mixed up all the time.

## Worked examples

### 1. Apartment: 300 W of lights, fans and router

Compare a 12 V, 100 Ah lead-acid battery with a 48 V, 100 Ah lithium one. Both are "100 Ah". I use a small inverter with 90 % efficiency.

<pre class="fx">Lead-acid   1.2 kWh × 50 % × 0.90 = 0.54 kWh → 0.54 ÷ 0.3 = 1.8 h
Lithium     4.8 kWh × 95 % × 0.90 = 4.10 kWh → 4.10 ÷ 0.3 = 13.7 h</pre>

The Ah figure is the same, but the lithium battery runs the load more than seven times longer.

### 2. House: 5 kW of backup load

One 48 V, 100 Ah module holds 4.8 kWh, and the load is 5 kW. Is one enough?

<pre class="fx">DC power     5 ÷ 0.95            = 5.26 kW
Current      5260 ÷ 48           = 110 A = 1.1C → above the 100 A limit
Two modules  110 ÷ 2             = 55 A each = 0.55C → OK
Run time     2 × 4.56 × 0.95 ÷ 5 = 1.7 h</pre>

One module fails on **power**, not on energy. The second one fixes the power and doubles the time. Copies of this module's datasheet recommend 50 A or 80 A depending on the version, so confirm the figure for the exact unit you buy.

### 3. Villa in the Gulf: battery in a hot garage

Three 51.2 V, 100 Ah modules hold 15.4 kWh. At midday the solar surplus is 6 kW. The datasheet recommends 50 A of charging per module between 10 and 35 °C, but only 20 A between 35 and 50 °C.

<pre class="fx">At 25 °C   3 × 50 A × 51.2 V = 7.7 kW → takes all 6 kW
At 40 °C   3 × 20 A × 51.2 V = 3.1 kW → about half the surplus</pre>

The rest of the 6 kW is exported or lost.

The battery didn't get smaller. The tap did. An air-conditioned utility room is worth more here than a fourth module.

## How to read a datasheet in one minute

1. Find the **nominal voltage** and **Ah**, and multiply them.
2. Find the **usable energy** or DoD.
3. Find the **maximum continuous** current for charging and for discharging. Ignore the peak: it lasts seconds or minutes.
4. Convert that current to kW and compare it with your inverter.
5. Check the **temperature** conditions of both.
6. Check the **cycle life** conditions: DoD, C-rate, temperature and end-of-life percentage.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 62620: rated capacity declared by the maker, on a 5-hour basis for E, M and H types; performance types by discharge rate. IEC 62619 covers safety. |
| **UK** | BS 7671:2018+A4:2026, Chapter 57, and PAS 63100:2024, which limits each enclosure to 20 kWh. That's a limit on stored energy, so calculate it in kWh. |
| **EU** | Battery Regulation (EU) 2023/1542, Article 10: performance and durability data for industrial batteries, including rated capacity in Ah, power and round-trip efficiency. Useful when you compare brands. |
| **GCC** | No residential rule on battery capacity or C-rate verified. Use the high-temperature figures of the datasheet and check with the local authority. |
| **US** | NEC Article 706 applies above 1 kWh. C-rate is not specified; follow the listing and the manual. |
| **Bangladesh** | Not specified in the documents I could verify. Ask sellers to state the hour rate (C10 or C20) for lead-acid batteries. |

## In a KNX smart home

- **Show hours, not percent.** "62 %" means little to a homeowner. With the state of charge and the present load, KNX logic can display "about 5 hours left".
- **Protect the tap.** Give the backup board a kW limit from the battery's continuous rating. When the load gets close, KNX switches off the least important circuits first.
- **Charge at the right time.** Start the water heater or pool pump when the battery reaches its charging limit, so the rest of the solar power is used at home.
- **Watch the temperature.** A KNX sensor beside the battery can start ventilation before the charging current is reduced.

## Common mistakes

- Comparing two batteries by Ah when their voltages differ.
- Multiplying usable kWh by the DoD again.
- Sizing for hours and forgetting the kW limit.
- Using the peak current as if it were continuous.
- Comparing a C20 lead-acid figure with a C10 one.
- Reading C10 as a current, or 0.1C as a capacity.
- Ignoring the charging limit in a hot garage or a cold outbuilding.

## Designer's checklist

<ul class="check">
<li>Nominal, usable and delivered kWh written as three separate figures.</li>
<li>Continuous charge and discharge current converted to kW.</li>
<li>C-rate at the largest backup load below the maker's continuous limit.</li>
<li>Hour rate (C5, C10, C20) noted for every lead-acid battery.</li>
<li>Derating at the real room temperature checked, for charging and discharging.</li>
<li>PV surplus compared with the maximum charging power.</li>
<li>Cycle-life conditions compared like for like.</li>
</ul>

## How I handle this on a remote project

In the scope stage I ask two questions: what must stay on, and for how long. The first gives the kW and the second gives the kWh. My BOQ then lists nominal kWh, usable kWh and continuous kW for both brand options, so the client compares like with like. At commissioning I check the real charge and discharge power against those figures and set the KNX load limits to match.
