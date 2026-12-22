---
title: "How to Read a Home Battery Datasheet: C20, Charge Limits, SoC Table, Temperature and Cycles"
slug: "how-to-read-home-battery-datasheet"
date: 2026-12-22T09:01:00+06:00
lastmod: 2026-12-22
label: "battery datasheet"
description: "Read a solar battery datasheet line by line: C5/C20/C100 capacity, charge current and voltages, SoC table, charge vs discharge temperature, peak current, cycles."
image: "/social/2026-12-22-how-to-read-home-battery-datasheet/banner.jpg"
tags: ["battery datasheet", "C20 capacity", "C100 capacity", "maximum charge current", "SoC voltage table", "battery peak current", "charge temperature range", "cycle life DoD", "battery warranty throughput", "IEC 62619", "Pylontech US5000", "AGM datasheet"]
answer: "Read a battery datasheet in six blocks: **capacity and the rate it was measured at** (a lead-acid battery gives more Ah at C100 than at C20, so compare at the same rate), **usable energy** (kWh × allowed DoD), **currents** (recommended, maximum continuous and peak with its duration), **charge voltages**, **temperature** (charging range is narrower than discharging, often 0 or +5 °C minimum for lithium), and **life** (cycles at a stated DoD and temperature, and the warranty's years, throughput and end capacity). Then check the **certificates**: IEC 62619 for lithium safety and UN 38.3 for transport as a minimum."
takeaways:
  - "Capacity always has a rate. Trojan SAGM 12 205: 174 Ah at C10, 205 Ah at C20, 216 Ah at C100."
  - "Compare batteries at C20 for lead-acid. Lithium hardly changes with rate."
  - "Usable kWh = nominal kWh × allowed DoD. Pylontech US5000: 4.8 kWh nominal, 4.56 kWh usable."
  - "Design with the recommended current, not the maximum. Peak current always has a time limit."
  - "Charging temperature is narrower than discharging: Victron LFP charges only from +5 °C."
  - "Cycles mean nothing without DoD, temperature and end capacity."
  - "Warranty = years AND throughput AND end capacity (Tesla: 10 years, 70–80 %)."
  - "Certificates for lithium: IEC 62619, UN 38.3; US: UL 1973 and UL 9540."
faq:
  - q: "What does C20 mean on a battery?"
    a: "The capacity in Ah when the battery is discharged evenly over 20 hours to a stated end voltage at 25 °C. A 205 Ah C20 battery delivers about 10.25 A for 20 hours. At a faster rate (C10, C5) it delivers fewer Ah; at a slower rate (C100) more."
  - q: "Why is C100 higher than C20?"
    a: "Lead-acid loses usable capacity at high current (the Peukert effect). Discharged slowly over 100 hours, the same Trojan AGM gives 216 Ah instead of 205 Ah. Solar battery sellers like C100 because it's the bigger number. Victron says a 100 Ah C20 lead-acid battery may give only 56 Ah at C2."
  - q: "Do lithium batteries have the same rate effect?"
    a: "Much less. Victron recommends a Peukert exponent of about 1.01 for lithium, against about 1.25 for lead-acid. That's one reason a 100 Ah lithium battery replaces more than a 100 Ah lead-acid one."
  - q: "What is the difference between recommended and maximum current?"
    a: "Maximum is what the BMS allows before it trips. Recommended is what gives the rated cycle life. Victron's 12.8 V 200 Ah Smart battery allows 200 A but recommends 100 A discharge and 50 A charge. Size the inverter and cables to the maximum, the daily use to the recommended."
  - q: "Can I charge a lithium battery below freezing?"
    a: "Only if the datasheet allows it. Pylontech US5000 charges from 0 °C, Victron's lithium only from +5 °C, and both discharge to colder temperatures. BYD's LVS derates charging between −10 and +5 °C. Check the charge range, not the operating range."
  - q: "Is a 6,000-cycle battery better than a 3,000-cycle one?"
    a: "Not necessarily. Check the DoD (80 % or 100 %?), the temperature (25 °C?), and the end capacity (60, 70 or 80 %?). Victron's LFP gives 2,500 cycles at 80 % DoD but 5,000 at 50 %. Two Pylontech US-series sheets say more than 6,000 and more than 8,000. The warranty is what the maker actually guarantees."
  - q: "Which certificates should a home battery have?"
    a: "For lithium: IEC 62619 (safety), often IEC 62620 or IEC 63056, and UN 38.3 for transport. In the US, UL 1973 for the battery and UL 9540 for the system, with UL 9540A fire test data. In Germany VDE-AR-E 2510-50 is common. Ask for the certificate itself, not the logo."
sources:
  - "Trojan Battery, [SAGM 12 205 datasheet](https://a1solarstore.com/var/attachments/product/3630/SAGM_12_205_AGM_DS.pdf) (reseller copy): 174 / 205 / 216 Ah at 10 / 20 / 100 h, 14.40 V absorption, 13.50 V float, 20 % of C20 charge current, SoC voltage table, −20 to +50 °C, self-discharge under 3 % per month."
  - "Victron Energy, [AGM Super Cycle datasheet](https://nomadicsupply.com/wp-content/uploads/2026/05/victron-datasheet-agm-super-cycle-battery-en.pdf) (reseller copy): C5 / C10 / C20, cycles at 100 / 60 / 40 % DoD."
  - "Victron Energy, [Gel and AGM batteries datasheet](https://cdn.enf.com.cn/z/pp/2024/5/b197812zjav6pudd/datasheet-gel-and-agm-batteries-en.pdf) (mirror): capacity vs discharge time, self-discharge, float life by temperature."
  - "Victron Energy, [Lithium Battery Smart 12.8 V and 25.6 V datasheet](https://www.victronenergy.com/upload/documents/Datasheet-12,8-&-25,6-Volt-Lithium-Iron-Phosphate-Batteries-Smart-EN.pdf): currents, +5 to +50 °C charge, −20 to +50 °C discharge, 2500 / 3000 / 5000 cycles at 80 / 70 / 50 % DoD, external BMS."
  - "Pylontech, [US5000 specification](https://portal.segen.co.uk/reseller/docs/US5000%20spec.pdf): 4800 / 4560 Wh, 95 % DoD, 50 A recommended, 100 A max, peak 120 A 15 min and 200 A 15 s, charge 0–55 °C, discharge −10–55 °C, over 6000 cycles, IEC 62619, UN38.3, UL 1973. And the [US series sheet 2025](https://pylonwebs3.s3.amazonaws.com/upload_us/2025/01/15/US%20Series%20%282%29_20250115115821A712.pdf) (over 8000 cycles)."
  - "BYD, [Battery-Box Premium LVS datasheet V1.0](https://bydbatterybox.com/uploads/downloads/BBOX_LVS_Datasheet_EN_V1.0_240626_L-668f94bd814fd.pdf) (2024): 100 % DoD, peak 5 s, charge derating −10 to +5 °C, 10-year warranty."
  - "Tesla, [Powerwall warranty (EMEA)](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/General/Warranty/en-emea/Powerwall-Warranty-EN.pdf): 10 years, 80 % or 70 % by country, 37.8 MWh limit outside self-consumption and backup."
  - "Victron Energy, [Battery capacity and Peukert exponent](https://www.victronenergy.com/media/pg/BMV-712_Smart/en/battery-capacity-and-peukert-exponent.html) and [SmartShunt configuration](https://www.victronenergy.com/media/pg/SmartShunt/en/configuration.html) (lithium 1.01)."
  - "IEC webstore: [IEC 61427-1](https://webstore.iec.ch/publication/5449), [IEC 62619:2022](https://webstore.iec.ch/publication/64073), [IEC 62620](https://webstore.iec.ch/publication/7268), [IEC 61056-1](https://webstore.iec.ch/publication/4371), [IEC 60896-21](https://webstore.iec.ch/publication/3850)."
  - "Tesla, [Safety standards for lithium-ion ESS](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/General/Compliance/SafetyStandardsLithiumIonElectrochemical/en-us/GUID-560D61B5-326B-486A-830C-AEEB0A15BE3A.html) (UL 1973, UL 9540) and [UL 9540A](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/General/Compliance/SafetyStandardsLithiumIonElectrochemical/en-us/GUID-2927B686-2691-4A8F-9643-D57B21F9AB61.html). Intertek, [UN 38.3 testing](https://intertek.com/batteries/un-38-3-testing)."
---

## The six blocks of every battery datasheet

<figure class="dg"><svg viewBox="0 0 760 620" role="img" aria-label="A battery datasheet split into six blocks, read in order. One, capacity and the rate it was measured at, such as C20. Two, usable energy, which is kWh times allowed depth of discharge. Three, currents: recommended, maximum and peak with a time. Four, charge voltages and limits. Five, temperature, highlighted, because the charging range is narrower than the discharging range. Six, life: cycles at a stated DoD, and the warranty. A bar at the bottom says to check certificates: IEC 62619 and UN 38.3." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="620" fill="#EEF3FA" rx="18"/>
<text x="40" y="48" fill="#0F1B2D" font-size="22" font-weight="800">Read it in this order</text>
<g stroke="#0F1B2D" stroke-width="3" fill="#fff"><rect x="40" y="72" width="330" height="140" rx="14"/><rect x="390" y="72" width="330" height="140" rx="14"/><rect x="40" y="228" width="330" height="140" rx="14"/><rect x="390" y="228" width="330" height="140" rx="14"/><rect x="390" y="384" width="330" height="140" rx="14"/></g>
<rect x="40" y="384" width="330" height="140" rx="14" fill="#FFB020" stroke="#0F1B2D" stroke-width="3"/>
<g fill="#0F1B2D"><circle cx="80" cy="110" r="22"/><circle cx="430" cy="110" r="22"/><circle cx="80" cy="266" r="22"/><circle cx="430" cy="266" r="22"/><circle cx="80" cy="422" r="22"/><circle cx="430" cy="422" r="22"/></g>
<g fill="#FFB020" font-size="20" font-weight="800" text-anchor="middle"><text x="80" y="117">1</text><text x="430" y="117">2</text><text x="80" y="273">3</text><text x="430" y="273">4</text><text x="80" y="429">5</text><text x="430" y="429">6</text></g>
<g fill="#0F1B2D" font-size="19" font-weight="800"><text x="116" y="117">Capacity + rate</text><text x="466" y="117">Usable energy</text><text x="116" y="273">Currents</text><text x="466" y="273">Charge settings</text><text x="116" y="429">Temperature</text><text x="466" y="429">Life + warranty</text></g>
<g fill="#0F1B2D" font-size="15"><text x="60" y="156">205 Ah at C20, 216 Ah at C100.</text><text x="60" y="182">Compare at the same rate.</text>
<text x="410" y="156">kWh × allowed DoD.</text><text x="410" y="182">4.8 kWh × 95 % = 4.56 kWh</text>
<text x="60" y="312">Recommended for daily use,</text><text x="60" y="338">maximum and peak (with time).</text>
<text x="410" y="312">Max charge current,</text><text x="410" y="338">absorption, float, cut-off.</text>
<text x="60" y="468" font-weight="700">Charge range is narrower</text><text x="60" y="494" font-weight="700">than discharge range.</text>
<text x="410" y="468">Cycles at DoD, °C, end %.</text><text x="410" y="494">Years + MWh + end capacity.</text></g>
<rect x="40" y="544" width="680" height="54" rx="14" fill="#0F1B2D"/>
<text x="380" y="578" text-anchor="middle" fill="#fff" font-size="17" font-weight="700">Then the certificates: IEC 62619 (lithium safety) + UN 38.3 (transport)</text>
</svg><figcaption>The same six blocks appear on every datasheet, from a 12 V AGM to a 51.2 V rack battery. The temperature block is the one people skip.</figcaption></figure>

A battery datasheet is one or two pages of numbers. Every number has a condition next to it: a rate, a temperature, a depth of discharge, a time. **A number without its condition is advertising.** Most bad battery decisions come from comparing two numbers measured under different conditions.

For a homeowner, the six blocks answer: how much energy can I really use, how fast, in what weather, and for how long. For an electrician, they give the inverter settings, the cable and fuse sizes and the installation location.

## Block 1: capacity and its rate

Lead-acid capacity depends on how fast you take it out. The Trojan SAGM 12 205, a 12 V solar AGM, is a good example:

| Rate | Discharge time | Capacity |
|---|---|---|
| C10 | 10 hours | 174 Ah |
| C20 | 20 hours | 205 Ah |
| C100 | 100 hours | 216 Ah |

The battery is called "205" after C20. Another brand can sell the same size of battery as "216 Ah" by quoting C100. **Always compare lead-acid at C20**, the rate used for charge-current limits too. If the sheet gives only C100, ask for C20.

Victron's general AGM table shows how steep it gets: at a 5-hour rate an AGM gives 85 % of its C20 capacity, at 1 hour 65 %, at 10 minutes 38 %. A battery feeding a 3 kW kettle through an inverter is working at a very fast rate.

**Lithium (LFP)** hardly changes with rate. Victron recommends a Peukert exponent of 1.01 for lithium and about 1.25 for lead-acid. That's why the C-rating is less important on a lithium datasheet. More about rates in [Ah vs kWh vs C-rate](/guides/solar/ah-vs-kwh-vs-c-rate-home-battery/).

## Block 2: usable energy

<pre class="fx">Energy (kWh)  = V nominal × Ah ÷ 1000
Usable (kWh)  = Energy × allowed DoD</pre>

| Battery | Nominal | Allowed DoD | Usable |
|---|---|---|---|
| Trojan SAGM 12 205 | 12 V × 205 Ah = 2.46 kWh | 50 % for long life | about 1.23 kWh |
| Victron 12.8 V 200 Ah Smart | 2.56 kWh | 80 % for 2,500 cycles | about 2.05 kWh |
| Pylontech US5000 | 4.8 kWh | 95 % (stated) | 4.56 kWh (stated) |
| BYD LVS (per 4 kWh module) | 4 kWh | 100 % (stated) | 4 kWh |

Some makers state usable energy, some only nominal. Put all of them on the same line before you compare prices. The full method is in [DoD, SoC and cycle life](/guides/solar/dod-soc-battery-cycle-life/).

## Block 3: currents

Three numbers, three jobs:

| Current | Pylontech US5000 | Victron 12.8 V 200 Ah | What it's for |
|---|---|---|---|
| Recommended | 50 A | 100 A discharge, 50 A charge | Daily design: gives the rated life |
| Maximum continuous | 100 A | 200 A | Inverter size, cable and fuse size |
| Peak | 120 A for 15 min, 200 A for 15 s | Not stated on the sheet | Motor starts, kettles, inrush |

**A peak current without a time is meaningless.** BYD gives its peak as 5 seconds; Pylontech gives two levels with two times. A pump that takes 3 s to start fits inside both. A heater that runs for 20 minutes fits inside neither.

For lithium, the BMS enforces these limits. If the inverter asks for more, the BMS disconnects the battery and the house goes dark.

## Block 4: charge settings

The sheet gives what you type into the inverter or charge controller:

- **Maximum charge current**: Trojan SAGM: 20 % of C20, which is 41 A for 205 Ah.
- **Absorption voltage**: Trojan SAGM 14.40 V (2.40 V per cell). Victron LFP 14.2 V (range 14.0–14.4 V).
- **Float voltage**: Trojan SAGM 13.50 V. Victron LFP 13.5 V.
- **Temperature compensation** for lead-acid. Victron AGM Super Cycle: −4 mV per cell per °C from 25 °C.
- **Cut-off**: for lithium, the BMS limits (Victron: load cut below 2.8 V per cell, charge stop above 3.75 V per cell).

How to set them is in [charging stages](/guides/solar/battery-charging-stages-bulk-absorption-float-temperature-compensation/) and [cut-off and SoC limits](/guides/solar/battery-low-voltage-cut-off-soc-limits/).

### The SoC voltage table

Lead-acid datasheets often give open-circuit voltage against state of charge. Trojan SAGM 12 V:

| SoC | Voltage at rest |
|---|---|
| 100 % | 12.84 V |
| 75 % | 12.54 V |
| 50 % | 12.24 V |
| 25 % | 11.94 V |
| 0 % | 11.64 V |

Two rules: the battery must have **rested** for hours with no charge or load, and 0 % is not a target. Lithium sheets rarely give this table, because LFP voltage is almost flat over most of its range; use the BMS's SoC instead.

## Block 5: temperature

The block people skip, and the one that causes winter callouts.

| Battery | Charge | Discharge |
|---|---|---|
| Trojan SAGM (AGM) | Operating −20 to +50 °C; keep SoC above 60 % below 0 °C | |
| Victron Lithium Smart | **+5 to +50 °C** | −20 to +50 °C |
| Pylontech US5000 | **0 to 55 °C** | −10 to 55 °C |
| BYD LVS | Derated between −10 and +5 °C | −10 to +50 °C |

A battery in an unheated garage at 2 °C can power the house all night and then refuse to charge from the solar in the morning. The datasheet told you so.

Heat matters for life, not for safety limits alone: Victron's AGM float life is 7–10 years at 20 °C, 4 years at 30 °C and 2 years at 40 °C. In the Gulf, the battery room temperature is a design decision.

**Self-discharge** is in this block too: Trojan AGM under 3 % per month, Victron AGM under 2 % per month at 20 °C, doubling with every 10 °C.

## Block 6: life and warranty

A cycle number needs three conditions: **DoD, temperature and end capacity**.

| Battery | Cycles | Conditions |
|---|---|---|
| Victron AGM Super Cycle | 300 / 700 / 1,000 | 100 / 60 / 40 % DoD |
| Victron Lithium Smart | 2,500 / 3,000 / 5,000 | 80 / 70 / 50 % DoD, to 80 % capacity |
| Pylontech US5000 | over 6,000 | 25 °C (another US-series sheet says over 8,000) |

The **warranty** is the number the maker will pay for. Tesla's Powerwall warranty in EMEA: 10 years, at least 80 % capacity at the end in the UK, Germany, France and others, 70 % in Italy, Spain and others. Unlimited cycles for self-consumption and backup, but a 37.8 MWh throughput limit for any other use. BYD's LVS sheet says 10 years. Ask for the full warranty document: the throughput and end-capacity terms are usually not on the datasheet.

## Worked examples

### 1. Apartment: comparing two 12 V AGM quotes

Quote A: "220 Ah" at a lower price. Quote B: Trojan SAGM 12 205 at 205 Ah (C20). Ask A for its C20 figure. If "220 Ah" is C100, A is only 2 % bigger than B (216 Ah at C100), not 7 %, and the price difference may be gone. Then compare price per **usable** kWh at 50 % DoD.

### 2. Two-storey house: three Pylontech US5000 with a 5 kW inverter

<pre class="fx">Usable energy      3 × 4.56 kWh            = 13.7 kWh
Recommended        3 × 50 A × 48 V         = 7.2 kW  ✓ 5 kW inverter
Maximum            3 × 100 A               = 300 A
Charge minimum     0 °C   → garage needs a check in winter</pre>

The inverter is within the recommended current. Cables and fuses are sized to the inverter's DC current, not the 300 A.

### 3. Villa in the Gulf: battery room at 35 °C

Lithium is within its range (Pylontech charges up to 55 °C). A lead-acid bank would lose most of its float life (4 years at 30 °C, 2 at 40 °C). The datasheet makes the case for LFP plus a ventilated, shaded room.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 61427-1 (batteries for PV off-grid), IEC 62619 (lithium safety, stationary), IEC 62620 (lithium performance and marking), IEC 61056-1 (general VRLA), IEC 60896-21 (stationary VRLA tests). UN 38.3 for transport. |
| **UK** | BS 7671:2018+A4:2026 Chapter 57 for stationary batteries; PAS 63100 for home battery location. Datasheet content: not specified. |
| **EU** | EN IEC 62619. Germany: VDE-AR-E 2510-50 commonly listed. EU Battery Regulation labelling: check with the supplier. |
| **GCC** | No datasheet rule found. Check with the local authority (DEWA, Abu Dhabi DoE) for approved battery lists. Temperature range is the critical line. |
| **US** | UL 1973 (battery), UL 9540 (system), UL 9540A (fire test). NEC Article 706. |
| **Bangladesh** | Not specified in the documents I could verify. Ask for the IEC 62619 certificate for lithium. |

## In a KNX smart home

- **Read, don't write.** Modbus or the inverter gateway gives SoC, power and temperature to KNX. The charge limits stay in the BMS and inverter.
- **Use the temperature block.** A KNX temperature sensor near the battery can warn before the room reaches the charge limit, or switch on a heater or fan.
- **Use the current block.** Load shedding in KNX (water heater, EV charger, pool pump) keeps the battery under its recommended current during backup.
- **Show usable energy, not nominal.** The visualisation should show the kWh the owner can really use, from block 2.

## Common mistakes

- Comparing a C100 rating with a C20 rating.
- Using the maximum current as the daily design current.
- Quoting a peak current without its time.
- Reading the discharge temperature range and assuming it's the charging range.
- Believing a cycle number with no DoD or end capacity.
- Treating the datasheet as the warranty.
- Copying absorption and float from one brand's sheet to another brand's battery.
- Accepting a "CE" logo as a safety certificate for lithium.

## Designer's checklist

<ul class="check">
<li>Datasheet and warranty document for the exact model and version on file.</li>
<li>Capacity compared at the same rate (C20 for lead-acid).</li>
<li>Usable kWh calculated with the allowed DoD.</li>
<li>Recommended, maximum and peak current (with time) checked against the inverter and loads.</li>
<li>Charge current, absorption, float and compensation copied into the settings table.</li>
<li>Charging temperature range checked against the coldest and hottest battery location.</li>
<li>Cycles and warranty terms noted with DoD, years, throughput and end capacity.</li>
<li>Certificates seen: IEC 62619 and UN 38.3 for lithium (UL 1973 / UL 9540 in the US).</li>
</ul>

## How I handle this on a remote project

In the BOQ, each battery option gets one line per datasheet block: usable kWh, recommended and maximum current, charge temperature, cycles and warranty. The client sees two brands side by side on the same conditions. The settings table that the electrician enters at commissioning comes from block 4.

Related: [home battery cost per cycle](/guides/solar/home-battery-cost-per-cycle-per-kwh/), [LFP vs NMC](/guides/solar/lfp-vs-nmc-home-battery/) and [how to size a home battery](/guides/solar/how-to-size-home-battery-backup-hours/).
