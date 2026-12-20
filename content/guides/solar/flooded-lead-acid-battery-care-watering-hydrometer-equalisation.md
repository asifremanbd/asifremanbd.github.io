---
title: "Flooded Lead-Acid Battery Care: Watering, Hydrometer State of Charge and Equalisation"
slug: "flooded-lead-acid-battery-care-watering-hydrometer-equalisation"
date: 2026-12-20T09:01:00+06:00
lastmod: 2026-12-20
label: "flooded battery care"
description: "Look after a flooded lead-acid solar battery: when to add water, reading a hydrometer with temperature correction, and how and when to equalise safely."
image: "/social/2026-12-20-flooded-lead-acid-battery-care-watering-hydrometer-equalisation/banner.jpg"
tags: ["flooded lead-acid maintenance", "battery watering", "hydrometer", "specific gravity", "state of charge", "equalisation", "equalize battery", "Trojan", "Rolls battery", "battery room safety"]
answer: "A flooded battery needs three things. **Water**: distilled water, added after a full charge to about 3 mm (1/8 in) below the fill well, checked monthly at first. **Hydrometer readings**: specific gravity tells you the real state of charge, about **1.277 full and 1.172 at 50 %** on Trojan's table at 26.7 °C, corrected for temperature. **Equalisation**: a controlled overcharge, only for flooded batteries, at the maker's voltage (Trojan 2.70 V per cell), done when the cells differ by more than 0.030 after a full charge, and stopped when the readings stop rising."
takeaways:
  - "Add distilled water after a full charge; before charging only if the plates are exposed."
  - "Fill to about 3 mm (1/8 in) below the fill well (Trojan). Never add acid."
  - "Trojan SG at 26.7 °C: 1.277 = 100 %, 1.238 = 80 %, 1.172 = 50 %."
  - "Correct SG for temperature: ±0.004 per 10 °F (5.6 °C) from 80 °F (Trojan)."
  - "Equalise when cells differ by more than 0.030 after a full charge. Flooded only."
  - "Trojan equalises at 2.70 V/cell (16.2 V per 12 V); Rolls at 2.6–2.65 V/cell."
  - "Stop equalising when SG stops rising. Disconnect loads; 48 V banks reach about 63–65 V."
faq:
  - q: "Should I add water before or after charging?"
    a: "After. The electrolyte expands and rises during charging, so water added before can overflow and carry acid out of the cell. The only exception is when the plates are exposed: then add just enough to cover them, charge fully, and top up to the correct level afterwards (Trojan, Crown)."
  - q: "How often does a flooded solar battery need water?"
    a: "Trojan suggests checking monthly until you learn how fast your bank uses water. Rolls says its Series 4000/4500 typically need water every 30–60 days and Series 5000 every 60–90 days. A bank that needs water much more often is probably being charged at too high a voltage."
  - q: "Can I use tap water in a battery?"
    a: "No. Use distilled or deionised water. Minerals in tap water contaminate the electrolyte and shorten the battery's life. Rolls also accepts reverse-osmosis water with pH 7 or below and under 5 ppm dissolved solids."
  - q: "What specific gravity means a battery is fully charged?"
    a: "On Trojan's table, 1.277 at 80 °F (26.7 °C). Rolls gives 1.255–1.275 at 25 °C for most models, and its FS models read about 1.280. Use the figure for your battery from its maker."
  - q: "How often should I equalise?"
    a: "When the specific gravity spread between cells is more than 0.030 after a full charge, or when a fully charged battery reads low. Trojan's user guide also suggests every 30 days; Rolls warns against frequent equalising of healthy batteries and gives 60–180 days for corrective equalisation."
  - q: "Can I equalise AGM, gel or lithium batteries?"
    a: "No. Trojan says AGM and gel batteries should never be equalised. Lithium batteries have a BMS and balancing of their own; an equalise voltage would trip the BMS or damage the cells."
  - q: "When is a cell bad?"
    a: "If one cell still reads well below the others after a full charge and an equalise, it's failing. Crown says a spread of more than 0.050 between the highest and lowest cells means the battery should be replaced."
sources:
  - "Trojan Battery, [Battery maintenance](https://www.trojanbattery.com/battery-maintenance): watering after charging, 1/8 in below the fill well, SG and voltage vs state of charge table at 80 °F, ±0.004 per 10 °F correction, equalise at 0.030 spread, stop when SG stops rising, PPE, terminal torque."
  - "Trojan Battery, [User's Guide 2023005 (Flooded, AES, AGM, Gel)](https://www.continentalbattery.com/assets/Trojan_2023005_Users_Guide_FLOODED_AES_AGM_GEL_WEB.pdf) (dealer-hosted copy): equalise 2.70 V/cell for 2–4 hours, every 30 days or when SG is below 1.235 or spread above 0.030; AGM and gel never equalised; rest 6–24 h before voltage readings."
  - "Trojan Battery, [FAQs](https://www.trojanbattery.com/resources/faqs): rest at least 1 hour before SG readings, full charge 1.277 or more."
  - "Rolls Battery, [User manual](https://surrette.com/wp-content/uploads/2019/11/Rolls-Battery-User-Manual.pdf): water 6–13 mm below the vent tube, watering intervals by series, SG ranges at 25 °C, ±0.003 per 5 °C correction, baking soda 100 g per litre, hydrogen above 2.25 V/cell."
  - "Rolls Battery, [Corrective equalization](https://support.rollsbattery.com/en/support/solutions/articles/430): 5–10 % of C/20, complete when SG holds for 45–60 min, stop above 46 °C, 60–180 days. [Charge settings](https://support.rollsbattery.com/en/support/solutions/articles/237882): equalise 2.6–2.65 V/cell."
  - "Crown Battery, [Safety first](https://www.crownbattery.com/hubfs/Downloads/Safety.First.Marine-%26-RV-Batteries.pdf): water after charging, more than 0.050 spread means replace."
  - "Victron Energy, [MultiPlus-II operation](https://www.victronenergy.com/media/pg/MultiPlus-II_230V/en/operation.html): equalisation voltage is higher than most DC loads can cope with; disconnect them."
  - "IEC 62485-2:2010, [Safety requirements for secondary batteries and battery installations, Part 2: Stationary batteries](https://webstore.iec.ch/en/publication/7091)."
  - "SELECT, [BS 7671 Amendment 4: what's new](https://select.org.uk/common/uploaded%20files/Technical/FreeDownloads/2026_Amendment_4_Whats_New.pdf), 2026: new Chapter 57 for stationary secondary batteries."
---

## The picture: the flooded battery maintenance cycle

<figure class="dg"><svg viewBox="0 0 760 640" role="img" aria-label="Maintenance cycle for a flooded lead-acid battery. Step one, charge fully. Step two, rest at least one hour, then read every cell with a hydrometer and correct for temperature. Decision: is the spread between cells more than 0.030? If no, step three, top up with distilled water to 3 millimetres below the fill well, and repeat next month. If yes, highlighted, equalise at the maker's voltage, for example Trojan 2.70 volts per cell, with loads disconnected, reading specific gravity every hour and stopping when it stops rising. Then top up the water. A side note says if one cell is still more than 0.050 below the others, replace the battery." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="640" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">Flooded battery care: one monthly loop</text>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="230" y="72" width="300" height="52" rx="26" fill="#9CC2FF"/>
<rect x="190" y="156" width="380" height="64" rx="10" fill="#fff"/>
<path d="M380 252 L520 306 L380 360 L240 306 Z" fill="#fff"/>
<rect x="40" y="400" width="300" height="90" rx="10" fill="#fff"/>
<rect x="420" y="400" width="300" height="110" rx="10" fill="#FFB020"/>
<rect x="40" y="540" width="680" height="64" rx="10" fill="#fff" stroke-dasharray="8 6"/>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M380 124 V152"/><path d="M380 220 V248"/>
<path d="M240 306 H190 V396"/><path d="M520 306 H570 V396"/>
<path d="M420 455 H344"/>
<path d="M40 445 H24 V98 H226"/>
</g>
<g fill="#0F1B2D" font-size="15" font-weight="700" text-anchor="middle">
<text x="380" y="104">1. Charge fully</text>
<text x="380" y="184">2. Rest ≥ 1 h, read every cell</text>
<text x="380" y="206" font-size="13" font-weight="400">hydrometer, corrected to 26.7 °C (80 °F)</text>
<text x="380" y="302">Spread between cells</text><text x="380" y="322">&gt; 0.030?</text>
<text x="210" y="298" font-size="13">No</text><text x="550" y="298" font-size="13">Yes</text>
<text x="190" y="430">3. Top up water</text>
<text x="190" y="452" font-size="13" font-weight="400">distilled, after charging,</text>
<text x="190" y="472" font-size="13" font-weight="400">3 mm below the fill well</text>
<text x="570" y="428">Equalise (flooded only)</text>
<text x="570" y="452" font-size="13" font-weight="400">maker's voltage, e.g. 2.70 V/cell</text>
<text x="570" y="472" font-size="13" font-weight="400">loads off, read SG every hour,</text>
<text x="570" y="492" font-size="13" font-weight="400">stop when it stops rising</text>
<text x="380" y="568">Still one cell &gt; 0.050 below the others after equalising?</text>
<text x="380" y="590" font-size="13" font-weight="400">That cell is failing: plan to replace the battery (Crown)</text>
</g>
<text x="44" y="300" fill="#0F1B2D" font-size="12" transform="rotate(-90 44 300)">next month</text>
</svg><figcaption>The yellow box is the step people get wrong: equalising is a deliberate overcharge, only for flooded cells, and only when the readings say it's needed.</figcaption></figure>

## The concept: why flooded batteries need looking after

A flooded (vented) lead-acid cell holds liquid dilute sulphuric acid around its plates. Charging, especially near the end, splits some of the water into hydrogen and oxygen, which escape through the vent caps. Three problems follow:

- **Water loss.** The level falls and the acid gets stronger. If the plates are exposed to air they're damaged for good.
- **Stratification.** Heavier acid sinks to the bottom of the cell, so the bottom of the plates works harder and corrodes faster.
- **Sulphation and imbalance.** Cells that sit part-charged grow hard lead sulphate crystals, and over time some cells fall behind the others.

Watering fixes the first. A periodic controlled overcharge, **equalisation**, stirs the acid with gas bubbles and breaks down soft sulphate, fixing the other two. The hydrometer tells you which is needed.

For a homeowner: most new home systems use sealed or lithium batteries, so you'll meet a flooded bank in an off-grid house, a farm, an older backup system or a battery room with OPzS cells. For an electrician: the charge settings in the inverter decide how much water the bank uses and whether equalising happens automatically, so check them on day one. For the wider choice of battery, see the [lead-acid types guide](/guides/solar/lead-acid-battery-types-flooded-agm-gel-lead-carbon-opzv/).

## How to do it

### 1. Watering

- **When:** after a full charge. Before charging only if the plates are exposed, and then only enough to cover them.
- **Level:** Trojan: 1/8 in (about 3 mm) below the bottom of the fill well. Rolls: 6–13 mm below the vent tube. Some models have a maximum-level mark: use it.
- **What:** distilled or deionised water. Never tap water, never acid.
- **How often:** monthly to start with (Trojan), then at the interval your bank needs. Rolls Series 4000/4500 typically need water every 30–60 days.

### 2. Reading a hydrometer

Charge fully, let the battery rest (at least 1 hour per Trojan's FAQ; longer is better), then draw electrolyte from each cell, read the float at eye level and return the sample to the same cell. Correct for temperature:

<pre class="fx">SG corrected = SG read + 0.004 × (T°F − 80) / 10
(Trojan; in °C: about 0.0007 per °C from 26.7 °C)

Rolls: ±0.003 per 5 °C from 25 °C</pre>

**Trojan state-of-charge table (12 V battery, 80 °F / 26.7 °C):**

| State of charge | Specific gravity | Open-circuit voltage (12 V) |
|---|---|---|
| 100 % | 1.277 | 12.73 V |
| 90 % | 1.258 | 12.62 V |
| 80 % | 1.238 | 12.50 V |
| 70 % | 1.217 | 12.37 V |
| 60 % | 1.195 | 12.27 V |
| 50 % | 1.172 | 12.10 V |
| 40 % | 1.148 | 11.89 V |
| 30 % | 1.124 | 11.81 V |
| 20 % | 1.098 | 11.66 V |
| 10 % | 1.073 | 11.51 V |

Other makers differ. Rolls gives 1.255–1.275 for full charge at 25 °C on most models and about 1.280 on its FS models. Use your battery's table.

### 3. Equalising

<pre class="fx">When:  SG spread &gt; 0.030 after a full charge
       (Trojan, Rolls 0.025–0.030)
Volts: Trojan 2.70 V/cell = 16.2 V per 12 V
       Rolls  2.6–2.65 V/cell ≈ 15.6–15.9 V per 12 V
How:   from full charge, water topped up first,
       low current (Rolls: 5–10 % of C/20),
       read SG every hour, stop when it stops rising
       (Rolls: holds steady 45–60 min)
Stop:  cells above 46 °C (Rolls)</pre>

Equalisation is never for AGM, gel or lithium batteries.

## Worked examples

### 1. Reading a cold battery shed

A 12 V Trojan block reads 1.250 on a hydrometer, electrolyte at 15 °C (59 °F).

<pre class="fx">Correction = 0.004 × (59 − 80) / 10 = −0.0084
SG corrected = 1.250 − 0.008 = 1.242  → about 80 %</pre>

If this is just after a full charge, the battery isn't reaching full: check the absorption voltage and time, then consider an equalise.

### 2. A 48 V off-grid house bank

24 cells of 2 V. After a full charge the readings run from 1.272 to 1.236: a spread of 0.036, above 0.030.

<pre class="fx">Equalise at Trojan 2.70 V/cell: 24 × 2.70 = 64.8 V
Equalise at Rolls 2.6–2.65:      24 × 2.6  = 62.4 V
                                 24 × 2.65 = 63.6 V</pre>

Check the inverter's maximum DC voltage and every DC load on the bus (DC-DC converters, DC lights, monitoring) before you start. Victron's MultiPlus-II manual says equalisation voltage is higher than most DC loads can take and they must be disconnected.

### 3. Villa backup room with OPzS cells

OPzS cells are flooded, so the same rules apply, but they float most of the time and use little water. Follow the cell maker's manual for top-up intervals and whether equalising is recommended at all. The ventilation sizing is in the [lead-acid types guide](/guides/solar/lead-acid-battery-types-flooded-agm-gel-lead-carbon-opzv/).

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 62485-2:2010 (stationary battery installations: electrical, gas and electrolyte hazards, ventilation). IEC 61427-1 for PV off-grid batteries. Maintenance intervals: not specified; follow the battery maker. |
| **UK** | BS 7671:2018+A4:2026 Chapter 57 (stationary secondary batteries), BS EN IEC 62485-2 for ventilation and safety. Watering and equalising: not specified; follow the maker. |
| **EU** | EN IEC 62485-2. National workplace safety rules apply to battery rooms; for homes, not specified beyond the standard. |
| **GCC** | Not specified as a battery-maintenance rule. Utility and civil defence approvals apply to battery rooms. Check with the local authority. |
| **US** | NEC 2023 Article 480 (stationary standby batteries, ventilation 480.10) and Article 706 (energy storage systems over 1 kWh). Maintenance: follow the maker. |
| **Bangladesh** | Not specified. Flooded tubular batteries are common in home inverter (IPS) systems: keep them ventilated, away from sparks, and watered with distilled water. |

## In a KNX smart home

- **Reminders.** A KNX logic module or visualisation timer can prompt the owner to check water levels monthly and log the date.
- **Battery room fan.** Run the extract fan from a KNX switch actuator, forced on whenever the charger is in absorption or equalise (read from the inverter over Modbus or a binary input), with a hydrogen detector on a binary input as an alarm.
- **Temperature.** A KNX temperature sensor in the battery room gives the hydrometer correction and warns if the room gets hot during an equalise.
- **Load shedding during equalise.** Use KNX to switch off DC-side loads or non-essential AC circuits before a scheduled equalise, and back on when it ends.
- **State of charge.** Flooded batteries have no BMS. A shunt battery monitor brought into the visualisation through a Modbus gateway gives a daily SoC; the hydrometer remains the monthly reference. See the [low-voltage cut-off guide](/guides/solar/battery-low-voltage-cut-off-soc-limits/).

## Common mistakes

- Topping up before charging, then mopping acid off the battery top.
- Using tap water, or "topping up" with acid.
- Reading the hydrometer straight after charging or without temperature correction.
- Leaving automatic equalise switched on for a sealed AGM or gel bank.
- Equalising with the inverter's DC loads and electronics still connected.
- Equalising every week "to be safe": it costs water and plate life.
- Ignoring one cell that stays low; it drags the whole string down.

## Designer's checklist

<ul class="check">
<li>Battery type confirmed as flooded (vented) before enabling equalise.</li>
<li>Charge, float and equalise voltages entered from the maker's manual.</li>
<li>Temperature sensor fitted and compensation enabled.</li>
<li>Access to every vent cap, with a light and enough headroom.</li>
<li>Distilled water, hydrometer, goggles, gloves and baking-soda solution kept by the bank.</li>
<li>Ventilation calculated for the equalise or boost current (IEC 62485-2).</li>
<li>DC loads that can't take the equalise voltage identified and switchable.</li>
<li>Owner given a simple monthly log: date, water added, SG per cell.</li>
</ul>

## How I handle this on a remote project

When a client keeps a flooded bank, the master blueprint records the maintenance routine and who does it. The BOQ includes a watering kit, hydrometer and room sensors, and the drawings show the fan and detector. At commissioning I set the charger from the battery datasheet and set up the KNX reminders and fan logic in ETS.

Related: [deep-cycle vs starter batteries](/guides/solar/deep-cycle-vs-starter-battery-fake-solar-battery/), [where to put a home battery](/guides/solar/battery-storage-self-discharge-where-to-put-home-battery/), [DoD, SoC and cycle life](/guides/solar/dod-soc-battery-cycle-life/).
