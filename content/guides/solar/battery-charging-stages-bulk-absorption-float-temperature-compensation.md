---
title: "Bulk, Absorption and Float: Battery Charging Stages and What to Set"
slug: "battery-charging-stages-bulk-absorption-float-temperature-compensation"
date: 2026-12-21T09:02:00+06:00
lastmod: 2026-12-21
label: "charging stages"
description: "The battery charging stages explained: bulk, absorption, float and equalise, the voltages and currents to set, and temperature compensation with examples."
image: "/social/2026-12-21-battery-charging-stages-bulk-absorption-float-temperature-compensation/banner.jpg"
tags: ["battery charging stages", "bulk absorption float", "absorption voltage", "float voltage", "temperature compensation", "charge controller settings", "maximum charge current", "LiFePO4 charging", "AGM charging", "hybrid inverter settings"]
answer: "A solar battery charges in stages. **Bulk**: full current, voltage rises. **Absorption**: voltage is held constant and the current falls until the battery is full. **Float**: a lower voltage keeps it full. You set four things: **maximum charge current, absorption voltage, float voltage and temperature compensation**, all from the battery's datasheet. For a 12 V lead-acid battery, absorption is typically 14.1–14.7 V and float 13.5–13.8 V at 25 °C. For lithium (LFP), let the BMS control the charger if it can, switch temperature compensation off, and never charge below the battery's minimum temperature."
takeaways:
  - "Bulk = constant current. Absorption = constant voltage. Float = keep it full."
  - "Bulk ends when the absorption voltage is reached, not at a fixed percentage."
  - "Lead-acid charge current is limited: Trojan gives 10–13 % of C20 for flooded and gel, 20 % for AGM."
  - "Lead-acid needs temperature compensation: Trojan −5 mV per cell per °C from 25 °C."
  - "Lithium: temperature compensation off, equalise off."
  - "LFP and cold: one maker stops charging at 5 °C, another at 0 °C with reduced current above it."
  - "The sensor belongs on the battery, not on the charger."
faq:
  - q: "What is the difference between bulk and absorption?"
    a: "In bulk the charger gives its maximum current and the battery voltage rises. When the voltage reaches the absorption setting, the charger holds it there and the current falls by itself as the battery fills. Bulk does most of the work; absorption finishes it."
  - q: "What absorption voltage should I set for a 12 V battery?"
    a: "At 25 °C: about 14.7 V for a Trojan flooded battery and 14.4 V for its AGM. Victron's presets run from 14.1 V for some gel batteries to 14.4 V by default and 14.2 V for LFP. Always use the value for your model. For 24 V multiply by two, for 48 V by four."
  - q: "How long should absorption last?"
    a: "Until the current has fallen to the maker's end value, or a maximum time is reached. Trojan gives at most 4 hours for flooded and 2 hours for AGM. Victron's solar chargers choose 1 to 6 hours depending on how low the battery was in the morning."
  - q: "Do lithium batteries need float?"
    a: "Not to stay full in the way lead-acid does. Some makers disable float, others give a low value such as 13.5 V per 12.8 V battery so that the solar can carry the loads during the day. Follow the battery manual."
  - q: "What is temperature compensation?"
    a: "A warm lead-acid battery needs a lower charge voltage and a cold one needs a higher voltage. The charger corrects the setting automatically if it knows the battery temperature. Lithium batteries don't use it."
  - q: "Can I charge a lithium battery below freezing?"
    a: "No, unless it has its own heater and the maker allows it. Rolls says not to charge at 0 °C or colder. Victron sets the limit at 5 °C for its lithium batteries."
  - q: "Why does my solar battery never reach float?"
    a: "The loads use the solar before the battery is full, the array is too small, or absorption starts too late in the day. For lead-acid that's harmful, because it sulphates. Reduce the evening load, add panels, or charge from the grid now and then."
sources:
  - "Trojan Battery, [User's guide](https://cdn.shopify.com/s/files/1/0656/3128/9563/files/Trojan_User_Guide.pdf), section 5: charge currents, 2.45 / 2.40 V per cell absorption, 2.25 V per cell float, 2.70 V per cell equalise, −5 mV per cell per °C from 25 °C, no charging above 50 °C."
  - "Victron Energy, [SmartSolar MPPT 100/30 and 100/50 manual, configuration](https://www.victronenergy.com/media/pg/Manual_SmartSolar_MPPT_100-30__100-50/en/configuration-and-settings.html) and [features](https://www.victronenergy.com/media/pg/Manual_SmartSolar_MPPT_100-30__100-50/en/features.html): stage definitions, preset table, −16 / −32 mV per °C, adaptive absorption, compensation range 6 to 40 °C."
  - "Victron Energy, [Lithium Battery Smart manual, operation](https://www.victronenergy.com/media/pg/Lithium_Battery_Smart/en/operation.html): 14.2 V absorption, 13.5 V float, 0.5C recommended charge current, charging from +5 to +50 °C, at least 2 hours of absorption a month."
  - "Rolls Battery, [12 V and 24 V LFP operating manual](https://cdn.shopify.com/s/files/1/0782/2077/files/ROLLS-12V-24V-LFP-OPERATING-MANUAL.pdf): charge current by temperature, two-stage charging, compensation off, equalisation never."
  - "Morningstar, [LFP custom settings](https://www.morningstarcorp.com/wp-content/uploads/technical-doc-lithium-iron-phosphate-battery-custom-settings.pdf) (2024): 54.4 to 56.8 V absorption for 16 cells, compensation disabled, low-temperature foldback."
  - "Morningstar, [Trojan Trillium compatibility](https://www.morningstarcorp.com/wp-content/uploads/2019/01/morningstar-trojan-battery-compatibility-technote.pdf): float and equalise not enabled for this lithium battery."
  - "SELECT, [BS 7671 Amendment 4: what's new](https://select.org.uk/common/uploaded%20files/Technical/FreeDownloads/2026_Amendment_4_Whats_New.pdf), 2026: new Chapter 57 for stationary secondary batteries."
---

## The picture: voltage and current through the day

<figure class="dg"><svg viewBox="0 0 760 600" role="img" aria-label="Charging graph with three stages. In bulk, current is constant and high while voltage rises. In absorption, highlighted, voltage is held constant and current falls. In float, voltage drops to a lower constant level and current is very small. Below, the setting that controls each stage: maximum charge current for bulk, absorption voltage and time for absorption, float voltage for float." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="600" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">One charge, three stages</text>
<g><rect x="70" y="70" width="240" height="330" fill="#fff"/><rect x="310" y="70" width="220" height="330" fill="#FFB020" fill-opacity="0.35"/><rect x="530" y="70" width="190" height="330" fill="#fff"/></g>
<g fill="#0F1B2D" text-anchor="middle" font-size="18" font-weight="800"><text x="190" y="98">1. Bulk</text><text x="420" y="98">2. Absorption</text><text x="625" y="98">3. Float</text></g>
<g stroke="#0F1B2D" stroke-width="2" stroke-dasharray="6 6"><path d="M310 70 V400"/><path d="M530 70 V400"/></g>
<path d="M70 70 V400 H720" fill="none" stroke="#0F1B2D" stroke-width="4" stroke-linecap="round"/>
<path d="M72 290 C 130 235, 230 205, 310 145 H530 C 545 145, 545 200, 562 200 H718" fill="none" stroke="#0F1B2D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M72 250 H310 C 350 330, 430 370, 530 376 L 562 386 H718" fill="none" stroke="#5B93EE" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="12 9"/>
<g font-size="15" font-weight="700"><text x="420" y="134" text-anchor="middle" fill="#0F1B2D">Voltage held</text><text x="632" y="188" text-anchor="middle" fill="#0F1B2D">Lower voltage</text><text x="236" y="180" text-anchor="end" fill="#0F1B2D">Voltage rises</text><text x="100" y="334" fill="#0F1B2D">Current at the limit</text><text x="440" y="336" fill="#0F1B2D">Current</text><text x="440" y="354" fill="#0F1B2D">falls</text><text x="640" y="372" text-anchor="middle" fill="#0F1B2D">Almost none</text></g>
<path d="M160 318 V258" stroke="#0F1B2D" stroke-width="2" fill="none"/>
<g stroke-width="5" stroke-linecap="round" fill="none"><path d="M80 428 H120" stroke="#0F1B2D"/><path d="M220 428 H262" stroke="#5B93EE" stroke-dasharray="12 9"/></g><g fill="#0F1B2D" font-size="14"><text x="130" y="433">Voltage</text><text x="272" y="433">Current</text><text x="720" y="433" text-anchor="end">Time →</text></g>
<g fill="#fff" stroke="#0F1B2D" stroke-width="3"><rect x="40" y="456" width="216" height="116" rx="12"/><rect x="504" y="456" width="216" height="116" rx="12"/></g><rect x="272" y="456" width="216" height="116" rx="12" fill="#FFB020" stroke="#0F1B2D" stroke-width="3"/>
<g fill="#0F1B2D" text-anchor="middle"><g font-size="16" font-weight="800"><text x="148" y="486">You set</text><text x="380" y="486">You set</text><text x="612" y="486">You set</text></g><g font-size="15"><text x="148" y="516">Maximum charge</text><text x="148" y="538">current</text><text x="380" y="516">Absorption voltage</text><text x="380" y="538">and maximum time</text><text x="612" y="516">Float voltage</text><text x="612" y="538">(LFP: see manual)</text></g></g>
</svg><figcaption>A simplified charge curve. On a cloudy day the solar gives less than the current limit, so bulk takes longer.</figcaption></figure>

Filling a battery is like filling a glass from a tap. At first you open the tap fully. Near the top you slow down, or it spills. When it's full, you only replace what evaporates. Those are bulk, absorption and float.

## The stages in detail

**Bulk.** The charger gives as much current as it can, up to the limit you set. The battery voltage rises. Bulk ends when the voltage reaches the absorption setting. With solar, the "constant" current changes with every cloud.

**Absorption.** The charger holds the voltage. The battery accepts less and less current. The stage ends when the current falls to a small value, the **tail current**, or when a maximum time has passed.

**Float.** The charger lowers the voltage to a level that keeps the battery full without overcharging it. During the day the solar can still carry the loads.

**Equalise.** A controlled overcharge for flooded lead-acid only. It's off by default on Victron's solar chargers, and it should stay off for AGM, gel and lithium. The full procedure is in the [flooded battery care guide](/guides/solar/flooded-lead-acid-battery-care-watering-hydrometer-equalisation/).

After float, if the voltage drops far enough because of a load, the charger starts bulk again. This is called **re-bulk**.

## What to set: voltages

Values for a 12 V battery at 25 °C. For 24 V multiply by two, for 48 V by four.

| Battery | Absorption | Float | Source |
|---|---|---|---|
| Flooded | 14.7 V (2.45 V per cell) | 13.5 V (2.25 V per cell) | Trojan |
| AGM | 14.4 V (2.40 V per cell) | 13.5 V (2.25 V per cell) | Trojan |
| Gel, long life | 14.1 V | 13.8 V | Victron preset |
| Gel, AGM, default preset | 14.4 V | 13.8 V | Victron preset |
| LFP | 14.2 V | 13.5 V | Victron |
| LFP | 14.6 V (14.0–14.6 V accepted) | Not used in the two-stage profile | Rolls |

Two makers, two LFP values, both correct for their own battery. For a 16-cell, 51.2 V lithium battery, Morningstar's presets run from 54.4 V to 56.8 V. Don't copy a setting from a forum. Copy it from the manual.

## What to set: maximum charge current

Too much current heats a lead-acid battery and makes it gas. The limit is given as a part of the 20-hour capacity, **C20**:

| Battery | Maximum charge current | For 200 Ah |
|---|---|---|
| Flooded (Trojan) | 10–13 % of C20 | 20–26 A |
| Gel (Trojan) | 10–13 % of C20 | 20–26 A |
| AGM (Trojan) | 20 % of C20 | 40 A |
| LFP (Victron) | 0.5C recommended | 100 A |

Some AGM batteries allow more than 20 %. The datasheet decides. If the bank has two strings in parallel, use the total Ah.

The limit belongs to the **battery**, but several chargers can feed it: the solar controller, the inverter-charger from the grid, a generator. Their currents add up. Set the total, not each one.

## What to set: absorption time

- **Trojan:** up to 4 hours for flooded, up to 2 hours for AGM.
- **Victron lithium:** 2 hours. For balancing, at least 2 hours a month.
- **Victron solar chargers, adaptive mode:** they look at the battery voltage in the morning.

| 12 V battery voltage at the start | Maximum absorption |
|---|---|
| Below 11.9 V | 6 hours |
| 11.9–12.2 V | 4 hours |
| 12.2–12.6 V | 2 hours |
| Above 12.6 V | 1 hour |

The idea is simple: a battery that was deeply discharged needs longer.

## Temperature compensation

Lead-acid chemistry speeds up with heat. The same 14.7 V that's right at 25 °C is an overcharge at 40 °C and too little at 5 °C.

<pre class="fx">V = V25 − k × cells × (T − 25)

V25   = voltage from the datasheet at 25 °C
k     = 0.005 V per cell per °C  (Trojan)
cells = 6 for 12 V, 12 for 24 V, 24 for 48 V
T     = battery temperature, °C</pre>

For a 48 V flooded bank with 58.8 V absorption:

| Battery temperature | Correction | Set by the charger |
|---|---|---|
| 5 °C | +2.4 V | 61.2 V |
| 15 °C | +1.2 V | 60.0 V |
| 25 °C | 0 | 58.8 V |
| 35 °C | −1.2 V | 57.6 V |
| 40 °C | −1.8 V | 57.0 V |

Three traps:

1. **The coefficient is per cell or per battery.** Victron's default is −16 mV per °C for a 12 V battery and −32 mV for 24 V, for the whole battery. Trojan's −5 mV is per cell, which is −30 mV for a 12 V battery. The two aren't equal, so enter your battery maker's value in the charger's own unit.
2. **The decimal point.** 0.005 V typed as 0.05 V moves a 48 V bank by 18 V at 40 °C. If the result looks strange, it is.
3. **The sensor.** The charger's internal sensor measures the charger's room. Put a sensor on the battery.

**Lithium: compensation off.** Set 0 mV per °C. Rolls, Victron and Morningstar all say so.

## Lithium and temperature: current, not voltage

For LFP, temperature changes the allowed current instead. Rolls gives:

| Cell temperature | Maximum charge current |
|---|---|
| 0 °C or colder | Do not charge |
| 0–5 °C | 0.1C |
| 5–10 °C | 0.2C |
| 10–35 °C | 0.5C |
| 35–50 °C | 0.2C |
| Above 50 °C | Do not charge |

Victron is stricter: its lithium batteries are charged only from +5 to +50 °C, and it warns of permanent cell damage below 5 °C.

In a modern home system the battery's BMS sends the allowed voltage and current to the inverter through a CAN or RS485 cable, and all of this happens by itself. Then your job is to check that the cable works and the right battery is selected. Read [cut-off and SoC limits](/guides/solar/battery-low-voltage-cut-off-soc-limits/) for the discharge side.

## Worked examples

### 1. Apartment: 12 V, 200 Ah AGM for backup

Room at 25 °C, values from Trojan's AGM table.

<pre class="fx">Maximum current   20 % × 200 Ah     = 40 A
Absorption        2.40 V × 6 cells  = 14.4 V, 2 hours at most
Float             2.25 V × 6 cells  = 13.5 V</pre>

The battery spends its life in float, so the float voltage matters more here than anything else.

### 2. Two-storey house: 10.24 kWh lithium in a garage

51.2 V, 200 Ah. Winter mornings are 3 °C.

<pre class="fx">Normal limit   0.5C = 100 A       about 5.1 kW
At 3 °C        0.1C = 20 A        about 1.0 kW  (Rolls limits)
At 3 °C        0 A                no charging   (Victron limits)</pre>

A 6 kW solar array can be limited by the battery on a sunny winter morning. Move the battery indoors, choose a model with a heater, or let KNX use the power for hot water until the battery is warm.

### 3. Villa in the Gulf: 48 V, 600 Ah flooded bank at 40 °C

<pre class="fx">Maximum current   13 % × 600 Ah             = 78 A
Absorption        58.8 − 0.005 × 24 × 15    = 57.0 V
Charging power    78 A × 57.0 V             = 4.4 kW</pre>

If the solar array is 8 kW, the controller must be limited to 78 A. Without compensation the bank gets 58.8 V every day, 1.8 V too much. It gasses, uses water and ages early. Cooling the room helps more than any setting.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 62485-2 covers safety and ventilation of stationary batteries; charging gas depends on the charge voltage. Charge settings: from the maker. |
| **UK** | BS 7671:2018+A4:2026, Chapter 57 for stationary batteries. Charge voltages: not specified in the summaries I read. |
| **EU** | EN IEC 62485-2. Charge settings: from the maker. |
| **GCC** | No charge-setting rule found. Heat is the design problem: use a battery temperature sensor. Check with the local authority. |
| **US** | NEC Articles 480 and 706. Charge settings: follow the listing and the instructions. |
| **Bangladesh** | Not specified in the documents I could verify. Many IPS units have a fixed charge voltage: check it with a multimeter against the battery label. |

## In a KNX smart home

- **Use the surplus.** In absorption the battery takes less and less, so solar power is left over. Read the charge stage or the battery power over Modbus and switch on the water heater or pool pump.
- **Watch the temperature.** A KNX sensor in the battery space can start a fan or send a warning. The charger's own sensor on the battery must stay.
- **Ventilate at the right time.** For lead-acid, run the extract fan during absorption and equalise.
- **Send a "not full" message.** If a lead-acid bank hasn't reached float for a week, tell the owner. For lithium, warn if it hasn't been at 100 % for a month.
- **Don't write charge voltages from KNX.** Read them, show them, but leave control to the charger and the BMS.

## Common mistakes

- Choosing the "lead-acid" preset for a lithium battery, or the other way round.
- Leaving temperature compensation on for lithium.
- Measuring the charger's temperature instead of the battery's.
- Setting the current limit on each charger and forgetting that they add up.
- Using the 100-hour capacity (C100) for the current limit instead of C20.
- Leaving automatic equalise on after changing from flooded to AGM.
- Setting float too high in a hot room.
- Expecting a small array to finish absorption in December.

## Designer's checklist

<ul class="check">
<li>Battery model and manual on file; charge table copied into the project.</li>
<li>Maximum charge current calculated from C20 or C-rate, for all chargers together.</li>
<li>Absorption, float and time entered and photographed.</li>
<li>Temperature compensation: maker's value for lead-acid, zero for lithium.</li>
<li>Temperature sensor fixed to the battery.</li>
<li>Low-temperature charging stop confirmed for lithium.</li>
<li>Equalise disabled, unless the battery is flooded and the maker allows it.</li>
<li>BMS communication tested where available.</li>
<li>Voltage at the battery terminals checked with a multimeter in absorption.</li>
</ul>

## How I handle this on a remote project

The charge settings are one table in the design file: battery, current limit, absorption, float, compensation, minimum temperature, and the page of the manual where each value comes from. The electrician enters them, sends me photos, and measures the battery terminals during the first absorption. If the inverter shows 57.6 V and the battery 56.9 V, we look for a cable problem before we touch the settings.

Next: [battery balancers for 12 V batteries in series](/guides/solar/battery-balancer-12v-batteries-in-series/) and [lead-acid battery types](/guides/solar/lead-acid-battery-types-flooded-agm-gel-lead-carbon-opzv/). New to C20 and C-rate? Start with [Ah vs kWh vs C-rate](/guides/solar/ah-vs-kwh-vs-c-rate-home-battery/).
