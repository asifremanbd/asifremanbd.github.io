---
title: "Home Battery Chemistries Compared: Lead-Acid, Lithium, Nickel and Flow"
slug: "home-battery-chemistries-compared"
date: 2026-12-18T09:02:00+06:00
lastmod: 2026-12-18
label: "battery chemistries"
description: "Lead-acid vs LiFePO4 vs nickel-iron vs vanadium flow for a home: cycles at each DoD, space, weight, efficiency, maintenance, safety and when each makes sense."
image: "/social/2026-12-18-home-battery-chemistries-compared/banner.jpg"
tags: ["home battery chemistry", "lead-acid vs lithium", "LiFePO4", "LFP vs NMC", "nickel-iron battery", "flow battery", "vanadium redox", "battery cycle life", "AGM vs gel", "solar battery comparison"]
answer: "For almost every home today the answer is **lithium iron phosphate (LiFePO4, LFP)**: thousands of cycles at deep discharge, about a **third of the weight and space** of lead-acid for the same usable energy, no maintenance, and a much lower fire risk than other lithium types. **Lead-acid** (AGM, gel, flooded) is cheapest to buy but gives only a few hundred cycles at 50 % DoD. **Nickel-iron** lasts decades but is heavy, needs watering and wastes energy. **Flow batteries** last the longest of all but are too big for a house."
takeaways:
  - "Default for a home: LiFePO4 (LFP). Long life, light, maintenance-free, lower fire risk."
  - "Lead-acid AGM: about 400–600 cycles at 50 % DoD. Gel: about 300–500 (Victron, 2026)."
  - "Victron LFP: about 2500 cycles at 80 % DoD and 5000 at 50 % DoD."
  - "Lithium needs about a third of the space and weight of lead-acid for the same usable energy."
  - "Nickel-iron: 11,000 cycles claimed, but 1.2 V cells, watering and low efficiency."
  - "Vanadium flow: >20,000 cycles, but 15–25 Wh per litre of electrolyte. Grid scale, not homes."
  - "Compare cost per kWh delivered over life, not price per kWh of capacity."
faq:
  - q: "Which battery is best for home solar?"
    a: "For most homes, LiFePO4 (LFP). It gives thousands of cycles at 80 % DoD, needs no maintenance, fits in a small space and has a much lower thermal runaway risk than cobalt-based lithium (NMC). Lead-acid only wins on purchase price and on very occasional backup use."
  - q: "Is lead-acid still worth it?"
    a: "For a battery that sits full and is rarely used, such as backup for a few outages a year, sealed lead-acid can be fine and cheap. For daily solar cycling, its few hundred deep cycles make it the more expensive choice over the system's life."
  - q: "What is the difference between LFP and NMC?"
    a: "Both are lithium-ion. LFP uses lithium iron phosphate in the positive electrode: lower energy density but longer cycle life and much better thermal stability. NMC uses nickel, manganese and cobalt: more energy per kg, which suits cars, but a higher risk of thermal runaway. Most home batteries now use LFP."
  - q: "Are nickel-iron batteries good for off-grid homes?"
    a: "They're very durable, but they need distilled water top-ups, have low efficiency (80 % from one manufacturer, under 65 % in other sources), high self-discharge and a 1.2 V cell, so a 48 V bank needs 40 cells. For most off-grid homes, LFP is simpler today."
  - q: "Can I put a flow battery in my house?"
    a: "In principle there are small units, but the energy density is very low (about 15–25 Wh per litre of electrolyte) and it needs pumps and tanks. They're built for commercial and grid storage. I haven't seen one make sense in a normal home."
  - q: "Are nickel-cadmium batteries banned?"
    a: "In the EU, portable batteries may not contain more than 0.002 % cadmium by weight under the Batteries Regulation (EU) 2023/1542, Annex I, with limited exemptions. Industrial NiCd batteries are not covered by that limit. Cadmium is toxic, so recycling is mandatory."
  - q: "How long does a home battery last?"
    a: "It depends on the chemistry, the DoD you use and the temperature. Lead-acid: a few hundred to a couple of thousand cycles. LFP: thousands. Check the warranty, which usually gives years and a minimum capacity at the end (for example 70–80 % after 10 years)."
sources:
  - "Victron Energy, [Types of lead-acid batteries](https://www.victronenergy.com/knowledge-articles/2026/8/10/types-of-lead-acid-batteries), August 2026: cycles at 10–20 %, 50 % and 80 % DoD for flooded, gel and AGM."
  - "Victron Energy, [RV battery types](https://www.victronenergy.com/knowledge-articles/2026/10/26/rv-battery-types), October 2026: lithium about a third of the space and weight for the same usable capacity, no charging below +5 °C on most, lead-carbon broadly comparable to gel."
  - "Victron Energy, Lithium Battery Smart / Lithium NG datasheets: LFP cycle life 2500 / 3000 / 5000 cycles at 80 / 70 / 50 % DoD (to 80 % capacity)."
  - "Iron Edison, [Nickel iron data sheet](https://communityarchive.victronenergy.com/storage/attachments/iron-edison-nickel-iron-data-sheet-2018.pdf), 2017–2018: 11,000 cycles at 80 % DoD, efficiency 80 %, self-discharge 1 % per day, 1.2 V per cell, −30 to +60 °C, electrolyte refresh every 7–10 years."
  - "Wikipedia, [Nickel–iron battery](https://en.wikipedia.org/wiki/Nickel%E2%80%93iron_battery) (secondary): 19–25 Wh/kg, 30 Wh/L, efficiency under 65 %."
  - "Battery Design, [Vanadium redox flow battery](https://www.batterydesign.net/chemistry/vanadium-redox-flow-battery-vrfb/): 15–25 Wh/L electrolyte, 65–80 % round-trip AC efficiency at system level, >20,000 cycles, >20 years, non-flammable aqueous electrolyte."
  - "Regulation (EU) 2023/1542 on batteries and waste batteries, [consolidated text](https://eur-lex.europa.eu/eli/reg/2023/1542), Annex I (restriction of cadmium and mercury)."
  - "IEC 62619 (safety of industrial lithium cells and batteries) and IEC 62620 (performance), IEC 60896-21/-22 (valve-regulated lead-acid). Titles and scope only."
---

## The picture: which chemistry fits which home

<figure class="dg"><svg viewBox="0 0 760 660" role="img" aria-label="Decision flowchart. Start: battery for a home. Question 1: cycled daily with solar? If no, rare backup only: sealed lead-acid AGM can be fine. If yes, question 2: indoor space and weight limited? Yes or no both lead to LiFePO4 LFP as the default, highlighted. Side notes: nickel-iron only for off-grid owners who accept watering and losses; flow batteries are for commercial and grid storage. Below: a bar chart of cycles at about 50 percent depth of discharge: AGM about 500, gel about 400, LFP about 5000, nickel-iron 11000 at 80 percent, flow over 20000." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="660" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">Choosing a home battery</text>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="270" y="66" width="220" height="48" rx="24" fill="#fff"/>
<rect x="230" y="140" width="300" height="56" rx="10" fill="#9CC2FF"/>
<rect x="40" y="232" width="250" height="70" rx="10" fill="#fff"/>
<rect x="400" y="232" width="320" height="70" rx="10" fill="#FFB020"/>
<rect x="40" y="330" width="330" height="58" rx="10" fill="#fff"/>
<rect x="390" y="330" width="330" height="58" rx="10" fill="#fff"/>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M380 114 V136"/><path d="M300 196 L190 228"/><path d="M460 196 L560 228"/>
</g>
<g fill="#0F1B2D" font-size="15" font-weight="700" text-anchor="middle">
<text x="380" y="95">Battery for a home</text>
<text x="380" y="174">Cycled every day with solar?</text>
<text x="160" y="210" font-size="13">no, backup only</text><text x="548" y="214" font-size="13">yes</text>
<text x="165" y="262">Sealed lead-acid (AGM)</text><text x="165" y="284" font-weight="400" font-size="13">cheap, kept full, rarely cycled</text>
<text x="560" y="262">LiFePO4 (LFP): the default</text><text x="560" y="284" font-weight="400" font-size="13">thousands of cycles, 1/3 the space</text>
<text x="205" y="356">Nickel-iron</text><text x="205" y="376" font-weight="400" font-size="13">off-grid only, watering, ~80 % or less efficient</text>
<text x="555" y="356">Vanadium flow</text><text x="555" y="376" font-weight="400" font-size="13">commercial / grid, 15–25 Wh/L</text>
</g>
<text x="40" y="436" fill="#0F1B2D" font-size="20" font-weight="800">Cycles before ~80 % capacity (manufacturer figures)</text>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="200" y="458" width="14" height="28" rx="4" fill="#9CC2FF"/>
<rect x="200" y="498" width="11" height="28" rx="4" fill="#9CC2FF"/>
<rect x="200" y="538" width="125" height="28" rx="4" fill="#FFB020"/>
<rect x="200" y="578" width="275" height="28" rx="4" fill="#9CC2FF"/>
<rect x="200" y="618" width="500" height="28" rx="4" fill="#9CC2FF"/>
</g>
<g fill="#0F1B2D" font-size="15" font-weight="700">
<text x="40" y="478">AGM, 50 %</text><text x="40" y="518">Gel, 50 %</text><text x="40" y="558">LFP, 50 %</text><text x="40" y="598">NiFe, 80 %</text><text x="40" y="638">Flow</text>
<text x="226" y="478" font-weight="400">400–600</text><text x="222" y="518" font-weight="400">300–500</text><text x="336" y="558">≈ 5000</text><text x="486" y="598" font-weight="400">11,000 (claimed)</text><text x="560" y="638" fill="#0F1B2D" font-weight="400">&gt; 20,000</text>
</g>
</svg><figcaption>Bar lengths are to scale. The yellow one is what I specify for nearly every home: the others win only in special cases.</figcaption></figure>

## The concept: four families

Every battery is two electrodes in an electrolyte. What they're made of decides how many times you can cycle it, how heavy it is, how it fails and what it costs.

- **Lead-acid.** Lead and lead dioxide plates in sulphuric acid, 2 V per cell. Flooded (liquid, vented, needs water), and sealed valve-regulated types: AGM (acid held in a glass mat) and gel (acid in a gel). Cheapest per kWh of capacity. Heavy, and only a fraction of the capacity should be used each cycle.
- **Lithium-ion.** Lithium ions move between a graphite negative and a metal-oxide positive. The positive material names the type: **LFP** (lithium iron phosphate, about 3.2 V per cell) for homes; **NMC** (nickel manganese cobalt) for cars and some older home units. Light, compact, deep cycles, but it needs a BMS.
- **Nickel.** Nickel-iron (NiFe) and nickel-cadmium (NiCd), alkaline electrolyte, 1.2 V per cell. Extremely tough and long-lived, but low efficiency, high self-discharge, and NiCd contains toxic cadmium.
- **Flow.** Liquid electrolytes in two tanks, pumped through a cell stack. Energy is in the tanks, power is in the stack. Vanadium redox is the main type. Very long life, non-flammable, but bulky.

For a homeowner: the chemistry decides how long you'll keep the battery and how much space it takes. For an electrician: it decides the charge settings, the protection, the ventilation and the location rules.

## How to compare them

<pre class="fx">Usable kWh       = rated kWh × allowed DoD
Lifetime kWh     ≈ usable kWh × cycles at that DoD
Cost per kWh out ≈ battery price ÷ lifetime kWh</pre>

<div style="overflow-x:auto">

| | Lead-acid (AGM) | Lead-acid (gel) | LiFePO4 (LFP) | Nickel-iron | Vanadium flow |
|---|---|---|---|---|---|
| Cycles at 50 % DoD | 400–600 | 300–500 | ≈ 5000 | – | – |
| Cycles at 80 % DoD | 200–300 | 150–250 | ≈ 2500 | 11,000 (claimed) | > 20,000 |
| Normal DoD for daily use | 50 % or less | 50 % or less | 80 % or more | 80 % | Near full |
| Space and weight | Baseline | Baseline | ≈ 1/3 of lead-acid | Heavier than lead-acid per kWh | Very large: 15–25 Wh/L |
| Round-trip efficiency | Lower than LFP | Lower than LFP | Highest of these | 80 % (maker), under 65 % (other sources) | 65–80 % (system) |
| Maintenance | None (sealed) | None (sealed) | None, BMS required | Water top-ups, electrolyte change 7–10 yr | Pumps, tanks |
| Self-discharge | < 2 % / month at 20 °C | < 2 % / month at 20 °C | 2–3 % / month at 25 °C | 1 % / day (maker) | – |
| Main risk | Hydrogen if overcharged | Overcharge | Thermal runaway (low for LFP) | Hydrogen gassing | Electrolyte leaks |

</div>

Lead-acid and LFP figures: Victron. Nickel-iron: Iron Edison datasheet. Flow: battery-design references. Treat all of them as typical. Your battery's datasheet wins.

Flooded deep-cycle (traction) batteries do a little better than AGM: Victron gives 500–800 cycles at 50 % DoD, if they're watered and equalised.

## Worked examples

### 1. Apartment: 5 kWh usable, cycled every day

<pre class="fx">AGM at 50 % DoD: 5 ÷ 0.5 = 10 kWh rated, ≈ 500 cycles ≈ 1.4 years
LFP at 80 % DoD: 5 ÷ 0.8 = 6.25 kWh rated, ≈ 2500 cycles ≈ 7 years</pre>

The AGM bank needs to be twice the rated size, weighs about three times as much, and is worn out in under two years of daily cycling. Even at a lower price per kWh, it costs more per kWh delivered. Weight matters too: at roughly 0.29 kg per Ah for a 12 V AGM block, 10 kWh is about 240 kg of batteries.

### 2. Two-storey house: backup only, a few outages a year

The battery sits full on float and cycles maybe ten times a year. Here cycle life hardly matters and float life does. A sealed AGM bank sized for the backup hours, kept in a cool room, is a fair budget choice. If the owner later adds time-of-use tariff cycling, it becomes the wrong battery overnight. I mention that before they buy.

### 3. Villa, off-grid farmhouse or hot climate

A 20 kWh LFP system covers most villas. Where people ask about nickel-iron for a "battery that lasts forever", I do the numbers: at 1.2 V per cell, a 48 V bank is 40 cells; it needs watering; and at 80 % efficiency (or less) a fifth of the solar energy is lost every cycle, so the PV array has to be bigger. Flow batteries are the same story at a bigger scale: excellent for a solar farm, impractical in a plant room.

## LFP vs NMC in one paragraph

Both are lithium-ion, both need a BMS. NMC packs more energy into each kg, which is why cars use it. LFP gives up some density for a more stable positive electrode: it releases far less energy and oxygen when abused, so thermal runaway is much less likely and less violent. Much lower risk is not zero risk, which is why the location rules in the [battery location guide](/guides/solar/battery-storage-self-discharge-where-to-put-home-battery/) apply to LFP too.

## Regional rules

| Region | What applies to the chemistry choice |
|---|---|
| **IEC** | IEC 62619 (safety) and IEC 62620 (performance) for lithium cells and batteries in stationary use; IEC 60896-21/-22 for valve-regulated lead-acid; IEC 62485-2 / -5 for installation. No chemistry is required or banned. |
| **UK** | BS 7671:2018+A4:2026 Chapter 57 and PAS 63100:2024 apply to the installation, whatever the chemistry. MCS-certified installs need products on the MCS list. |
| **EU** | Batteries Regulation (EU) 2023/1542: cadmium limit for portable batteries (Annex I), carbon footprint, labelling and battery passport rules phasing in for larger batteries. |
| **GCC** | Not specified as a chemistry rule. Use products on the utility's approved list (e.g. DEWA's DRRG equipment list in Dubai). Check with the local authority. |
| **US** | UL 9540 (system) and UL 1973 (battery) listings; NFPA 855 and IRC R328 for residential limits; NEC 2023 Article 706. |
| **Bangladesh** | Not specified. Lead-acid is still common and cheap; check the warranty and dealer carefully. |

## In a KNX smart home

- **LFP talks, lead-acid doesn't.** A lithium BMS reports SoC, cell temperatures and alarms over CAN or Modbus. With a Modbus–KNX gateway (or through the hybrid inverter), that data reaches the KNX visualisation and can drive load shedding. Lead-acid usually needs a separate battery monitor for a true SoC.
- **Load shedding by SoC.** With LFP's accurate SoC, KNX can switch off the water heater or EV charger at, say, 40 % and keep lighting and the network alive.
- **Room temperature.** Whatever the chemistry, a KNX temperature sensor in the battery room is cheap insurance. Lead-acid life drops in heat; LFP shouldn't be charged below about +5 °C.
- **Ventilation.** Flooded lead-acid and nickel-iron give off hydrogen when charging. Their room needs ventilation sized for it. KNX can run the fan during charging.

## Common mistakes

- Comparing price per kWh of capacity instead of per kWh delivered.
- Using a lead-acid bank at 80 % DoD every day.
- Assuming "lithium" means LFP. Check the datasheet for the cathode.
- Mixing chemistries, or old and new batteries, in one bank.
- Charging LFP with lead-acid settings (equalise, high absorption).
- Buying nickel-iron for longevity without planning for watering and losses.
- Ignoring weight: a 10 kWh lead-acid bank can weigh several hundred kg.

## Designer's checklist

<ul class="check">
<li>Daily cycling or backup only? Write it down first.</li>
<li>Usable kWh, DoD and cycle life from the actual datasheet.</li>
<li>Cost per kWh delivered over the warranty compared.</li>
<li>Weight and floor loading checked for lead-acid.</li>
<li>Cathode chemistry confirmed (LFP or NMC).</li>
<li>Charge settings matched to the chemistry in the inverter.</li>
<li>BMS communication to the inverter and KNX confirmed.</li>
<li>Ventilation for gassing chemistries.</li>
<li>Location rules checked (PAS 63100, R328).</li>
</ul>

## How I handle this on a remote project

The chemistry is chosen in the master blueprint, together with the [battery voltage](/guides/solar/home-battery-voltage-12v-24v-48v-high-voltage/) and the [backup hours](/guides/solar/how-to-size-home-battery-backup-hours/). The BOQ gives two battery brands with the same chemistry, so the client compares like with like. At commissioning I check the inverter's charge profile and the BMS link before the first full cycle.

For the lead-acid side, see [deep-cycle vs starter batteries](/guides/solar/deep-cycle-vs-starter-battery-fake-solar-battery/); for the life numbers, [DoD, SoC and cycle life](/guides/solar/dod-soc-battery-cycle-life/).
