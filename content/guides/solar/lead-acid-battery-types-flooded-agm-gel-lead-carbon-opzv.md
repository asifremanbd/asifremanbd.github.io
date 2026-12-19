---
title: "Lead-Acid Battery Types for Solar: Flooded, AGM, Gel, Lead-Carbon, OPzS and OPzV"
slug: "lead-acid-battery-types-flooded-agm-gel-lead-carbon-opzv"
date: 2026-12-19T09:01:00+06:00
lastmod: 2026-12-19
label: "lead-acid types"
description: "Flooded vs AGM vs gel vs lead-carbon vs OPzS/OPzV for home solar: cycle life, design life, charging, equalising, ventilation and when each one makes sense."
image: "/social/2026-12-19-lead-acid-battery-types-flooded-agm-gel-lead-carbon-opzv/banner.jpg"
tags: ["lead-acid battery types", "AGM vs gel", "flooded lead-acid", "lead-carbon battery", "OPzV", "OPzS", "VRLA", "equalisation", "battery room ventilation", "IEC 62485-2"]
answer: "Lead-acid comes in two families: **vented (flooded)**, which you top up with water and can equalise, and **valve-regulated (VRLA, sealed)**: **AGM** (acid held in a glass mat) and **gel**. **Lead-carbon** adds carbon to the negative plate so it copes better with partial charge. **OPzS** (vented) and **OPzV** (sealed gel) are stationary tubular-plate cells with about **20-year design lives** and the most cycles of any lead-acid. For a home that cycles daily, OPzV or lead-carbon are the only lead-acid types worth considering; AGM suits backup that rarely cycles."
takeaways:
  - "Two families: vented (flooded, OPzS) need water and ventilation; VRLA (AGM, gel, OPzV) are sealed."
  - "AGM handles short, very high currents better than gel (Victron). Gel lasts longer on float: 12 vs 7–10 years."
  - "Victron AGM: 400 / 600 / 1500 cycles at 80 / 50 / 30 % DoD. Gel: 500 / 750 / 1800."
  - "Lead-carbon resists sulphation at partial charge: Leoch LRC 12 V ≥3200 cycles at 60 % DoD."
  - "OPzV tubular gel: about 1350 cycles at 80 % DoD and 20-year design life at 20 °C (maker figures)."
  - "Only flooded batteries are equalised: Trojan 2.70 V/cell, Rolls 2.58 V/cell. Never AGM or gel."
  - "Ventilation by IEC 62485-2: Q = 0.05 × n × Igas × Crt × 10⁻³ m³/h."
faq:
  - q: "Which is better for solar, AGM or gel?"
    a: "For daily cycling, gel usually lasts longer: Victron's datasheet gives gel 750 cycles at 50 % DoD against 600 for AGM, and 12 years float life against 7–10. AGM is better for short, very high currents, such as an inverter's surge, and charges a bit faster. Both are sealed and maintenance-free."
  - q: "What does VRLA mean?"
    a: "Valve-regulated lead-acid. The battery is sealed, and a one-way valve only opens to release gas if the internal pressure gets too high. The oxygen made during charging recombines inside, so you don't add water. AGM, gel and OPzV are all VRLA."
  - q: "What is the difference between OPzS and OPzV?"
    a: "Both are stationary 2 V cells with tubular positive plates, built for long life. OPzS is the vented (flooded) version, dimensioned to DIN 40736-1; it needs watering and ventilation. OPzV is the valve-regulated gel version, dimensioned to DIN 40742; it's sealed. EnerSys gives both a 20-year design life at 20 °C."
  - q: "Is a lead-carbon battery the same as lithium?"
    a: "No. It's lead-acid with a lead-carbon composite in the negative plate. That reduces sulphation when the battery sits part-charged, which is normal in solar, so it lasts longer than ordinary AGM. It's still heavy and still lead-acid."
  - q: "Can I equalise an AGM or gel battery?"
    a: "No. Trojan and Rolls both say sealed AGM and gel batteries should never be equalised. Equalising is a controlled overcharge for flooded batteries only, done at the maker's voltage after a full charge."
  - q: "Does a sealed lead-acid battery need ventilation?"
    a: "Yes, but less than a flooded one. IEC 62485-2 gives a gas current of 1 mA/Ah on float for VRLA against 5 mA/Ah for vented cells, and 8 vs 20 mA/Ah on boost charge. Sealed doesn't mean gas-free."
  - q: "How long does a lead-acid solar battery last?"
    a: "It depends on the type and how deep you cycle it. At 50 % DoD, Victron gives AGM 400–600 cycles and gel 300–500 in its general guide; good OPzV and lead-carbon reach a few thousand. Heat shortens all of them."
sources:
  - "Victron Energy, [Types of lead-acid batteries](https://www.victronenergy.com/knowledge-articles/2026/8/10/types-of-lead-acid-batteries), 10 August 2026: AGM more suitable for very high short-time currents, gel more sensitive to overcharging; approximate cycles at 10–20 / 50 / 80 % DoD."
  - "Victron Energy, Datasheet GEL and AGM batteries (read from a [distributor copy](https://cdn.enf.com.cn/z/pp/2024/5/b197812zjav6pudd/datasheet-gel-and-agm-batteries-en.pdf)): cycles at 80 / 50 / 30 % DoD, float design life, charge voltages, self-discharge < 2 % per month at 20 °C."
  - "Victron Energy, [Lead carbon battery datasheet](https://www.victronenergy.fr/upload/documents/Datasheet-Lead-carbon-battery-EN.pdf): negative plate lead-carbon composite, less sulphation at partial state of charge, ≥500 cycles at 100 % DoD, ≥1000 at 60 %, ≥1400 at 40 %."
  - "Leoch, [Lead-carbon battery LRC series](https://download.leoch.com/Network%20Power%20Battery/Leoch%20Lead-Carbon%20Battery%20LRC%20Series.pdf): 2 V ≥4000 and 12 V ≥3200 cycles at 60 % DoD, 25 °C; design life 15 years at 25 °C."
  - "EnerSys, [PowerSafe OPzV datasheet](https://www.enersys.com/4ae6ed/globalassets/documents/product-documentation/powersafe/opzv/emea/en-rs-emea-powersafe-opzv.pdf), 2026: DIN 40742, 20-year design life at 20 °C, float 2.25 V/cell, IEC 60896-21/-22. [PowerSafe OPzS](https://enersys.com/en/products/batteries/powersafe/powersafe-opzs): 20-year service life at 20 °C."
  - "Hoppecke, [sun|power VR L brochure](https://cdn.shopify.com/s/files/1/0526/3917/0722/files/sun_power_vrl_brochure_en.pdf), 01/2021: OPzV-type cycle life at 20 / 50 / 80 % DoD. [OPzS solar.power](https://cdn.shopify.com/s/files/1/0678/0731/4206/files/OPzS_solar.power.pdf): dimensions to DIN 40736-1."
  - "Trojan Battery, [Battery maintenance](https://www.trojanbattery.com/battery-maintenance) and Users Guide 2023005: equalise at 2.70 V/cell (16.2 V per 12 V), never equalise AGM or gel, specific gravity 1.277 fully charged."
  - "Rolls Battery, [User manual](https://surrette.com/wp-content/uploads/2019/11/Rolls-Battery-User-Manual.pdf): equalise at 2.58 V/cell for 2 hours, sealed AGM/gel should not be equalised."
  - "Hoppecke installation manuals (V1.4, 09.2018) for [vented](https://www.hoppecke.com/fileadmin/Redakteur/Hoppecke-Main/Products/Downloads/Montagehandbuch_geschl_EN_final.pdf) and [valve-regulated](https://www.hoppecke.com/fileadmin/Redakteur/Hoppecke-Main/Products/Downloads/Montagehandbuch_verschl_EN_final.pdf) batteries, extract from IEC 62485-2: Igas values and the ventilation formula."
  - "IEC 61427-1:2013, [Secondary cells and batteries for renewable energy storage, Part 1: Photovoltaic off-grid application](https://webstore.iec.ch/publication/5449)."
  - "SELECT, [BS 7671 Amendment 4: what's new](https://select.org.uk/common/uploaded%20files/Technical/FreeDownloads/2026_Amendment_4_Whats_New.pdf), 2026: new Chapter 57 for stationary secondary batteries."
  - "EC&M, [Top changes in the 2023 NEC for energy storage systems](https://ecmweb.com/national-electrical-code/article/21281761/top-changes-in-the-2023-nec-for-energy-storage-systems): Article 706 for ESS over 1 kWh, stationary standby batteries under Article 480."
---

## The picture: the lead-acid family tree

<figure class="dg"><svg viewBox="0 0 760 640" role="img" aria-label="Family tree. Lead-acid splits into vented (flooded) and valve-regulated (VRLA, sealed). Vented: flooded flat-plate deep-cycle (water top-ups, equalise) and OPzS tubular (2 V cells, 20-year design life). VRLA: AGM (best for high short currents, 7 to 10 years float), gel (12 years float, better at deep cycles), OPzV tubular gel (highlighted, 20-year design life, about 1350 cycles at 80 percent depth of discharge). Lead-carbon is shown as a negative-plate upgrade that can come in either family. Bottom: only vented batteries are watered and equalised; all lead-acid needs ventilation." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="640" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">Lead-acid: two families, six types</text>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="280" y="68" width="200" height="48" rx="24" fill="#fff"/>
<rect x="40" y="160" width="300" height="56" rx="10" fill="#9CC2FF"/>
<rect x="420" y="160" width="300" height="56" rx="10" fill="#9CC2FF"/>
<rect x="40" y="260" width="300" height="80" rx="10" fill="#fff"/>
<rect x="40" y="360" width="300" height="80" rx="10" fill="#fff"/>
<rect x="420" y="250" width="300" height="70" rx="10" fill="#fff"/>
<rect x="420" y="336" width="300" height="70" rx="10" fill="#fff"/>
<rect x="420" y="422" width="300" height="80" rx="10" fill="#FFB020"/>
<rect x="40" y="470" width="300" height="70" rx="10" fill="#fff" stroke-dasharray="8 6"/>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M340 116 L200 156"/><path d="M420 116 L560 156"/>
<path d="M190 216 V256"/><path d="M190 340 V356"/><path d="M570 216 V246"/><path d="M570 320 V332"/><path d="M570 406 V418"/>
</g>
<g fill="#0F1B2D" font-size="15" font-weight="700" text-anchor="middle">
<text x="380" y="97">Lead-acid, 2 V per cell</text>
<text x="190" y="194">Vented (flooded)</text>
<text x="570" y="194">Valve-regulated (VRLA)</text>
<text x="190" y="290">Flooded deep-cycle</text><text x="190" y="312" font-weight="400" font-size="13">flat plates, water top-ups,</text><text x="190" y="330" font-weight="400" font-size="13">equalise at the maker's voltage</text>
<text x="190" y="390">OPzS</text><text x="190" y="412" font-weight="400" font-size="13">tubular 2 V cells, DIN 40736-1</text><text x="190" y="430" font-weight="400" font-size="13">20-year design life at 20 °C</text>
<text x="570" y="278">AGM</text><text x="570" y="302" font-weight="400" font-size="13">high short currents, 7–10 yr float</text>
<text x="570" y="364">Gel</text><text x="570" y="388" font-weight="400" font-size="13">deeper cycles, 12 yr float</text>
<text x="570" y="452">OPzV (tubular gel)</text><text x="570" y="474" font-weight="400" font-size="13">DIN 40742, 20 yr design life</text><text x="570" y="492" font-weight="400" font-size="13">≈ 1350 cycles at 80 % DoD</text>
<text x="190" y="500">+ Lead-carbon</text><text x="190" y="522" font-weight="400" font-size="13">carbon in the negative plate</text>
</g>
<g fill="#0F1B2D" font-size="13">
<text x="40" y="580" font-weight="700">Only vented types are watered and equalised.</text>
<text x="40" y="604">All lead-acid gives off hydrogen when charging: ventilate by IEC 62485-2.</text>
</g>
</svg><figcaption>Lead-carbon is an upgrade to the negative plate rather than a separate family; makers sell it in sealed and vented forms. The yellow box is the lead-acid type I'd consider for a home that cycles every day.</figcaption></figure>

## The concept: what's inside, and why it matters

Every lead-acid cell has a positive plate of lead dioxide (PbO₂) and a negative plate of lead (Pb) in dilute sulphuric acid, giving about 2 V per cell. Six cells in series make a 12 V block. What changes between the types is how the acid is held, how the plates are built, and what happens to the gas made while charging.

- **Flooded (vented).** Liquid acid, removable vent caps. Charging splits some water into hydrogen and oxygen, which escape, so you top up with distilled water. Cheapest, tolerant of abuse, but needs maintenance and a ventilated space.
- **AGM (absorbent glass mat).** The acid is soaked into glass-fibre mats between the plates. It isn't "dry": the acid is still liquid, just held in place. Sealed, with a valve.
- **Gel.** The acid is mixed with silica into a gel. Sealed, charges more slowly and is more sensitive to overcharging than AGM, but usually lasts longer.
- **Lead-carbon.** The negative plate uses a lead-carbon composite. Its job is to reduce sulphation (hard sulphate crystals on the plates) when the battery spends days part-charged, which is exactly how a solar battery lives in winter.
- **OPzS and OPzV.** German type designations for stationary cells with **tubular positive plates**: the active material sits in porous tubes, so it doesn't shed as the battery cycles. OPzS is the vented version, OPzV the sealed gel version. Usually 2 V cells, big, heavy and long-lived.

For a homeowner: the type decides whether you'll be topping up water, how long the bank lasts and where it can go. For an electrician: it decides the charge voltages, whether equalising is allowed, and how much ventilation the room needs.

## How they compare

<div style="overflow-x:auto">

| | Flooded deep-cycle | AGM | Gel | Lead-carbon | OPzS | OPzV |
|---|---|---|---|---|---|---|
| Sealed? | No | Yes (VRLA) | Yes (VRLA) | Usually yes | No | Yes (VRLA) |
| Cycles at 50 % DoD | 500–800 (Victron); Rolls S6 L16 ≈ 1995 | 600 (Victron datasheet) | 750 (Victron datasheet) | ≥1000 at 60 % (Victron); ≥3200 at 60 % (Leoch 12 V) | check datasheet | ≈ 2565 (Hoppecke) |
| Cycles at 80 % DoD | 300–500 (Victron) | 400 | 500 | – | check datasheet | ≈ 1350 (Hoppecke) |
| Design / float life | Maker-specific | 7–10 yr at 20 °C | 12 yr at 20 °C | 15 yr at 25 °C (Leoch) | 20 yr at 20 °C (EnerSys) | 20 yr at 20 °C (EnerSys) |
| Water top-ups | Yes | No | No | No (sealed) | Yes | No |
| Equalise? | Yes, maker's voltage | Never | Never | Per maker | Per maker | Per maker |
| Short, very high currents | – | Better than gel (Victron) | Lower than AGM | – | – | – |
| Gas on float (IEC 62485-2) | 5 mA/Ah | 1 mA/Ah | 1 mA/Ah | 1 mA/Ah if VRLA | 5 mA/Ah | 1 mA/Ah |

</div>

Cycle figures are manufacturer figures under their own test conditions; your battery's datasheet wins. The Victron 50 % figures for AGM and gel come from its datasheet; its 2026 general guide gives a lower, more cautious range (AGM 400–600, gel 300–500).

### Charging voltages (12 V block at 20–25 °C, typical)

<pre class="fx">AGM absorption   14.2–14.6 V   float 13.5–13.8 V  (Victron)
Gel absorption   14.1–14.4 V   float 13.5–13.8 V  (Victron)
Flooded absorb   2.45 V/cell = 14.7 V, float 2.25 V/cell = 13.5 V (Trojan)
Equalise (flooded only): Trojan 2.70 V/cell = 16.2 V
                         Rolls  2.58 V/cell = 15.5 V</pre>

Set the inverter or charge controller to the battery maker's values, not to a generic "lead-acid" preset. A 16 V equalise on a gel bank destroys it.

### Ventilation

IEC 62485-2 gives the airflow needed to keep hydrogen well below the explosive limit:

<pre class="fx">Q = 0.05 × n × Igas × Crt × 10⁻³   (m³/h)
A = 28 × Q                         (cm², inlet and outlet)

n    = number of cells
Igas = gas current, mA per Ah:
       vented: 5 float / 20 boost
       VRLA:   1 float / 8 boost
Crt  = rated capacity, Ah</pre>

## Worked examples

### 1. Apartment: backup for lights and router

A 12 V 200 Ah AGM bank (two 100 Ah blocks in parallel) behind a small inverter, kept full and used during the odd outage. AGM is the right lead-acid here: it's sealed, handles the inverter's surge well, and cycle life hardly matters when it cycles a few times a year. Ventilation is small: Q = 0.05 × 6 × 1 × 200 × 10⁻³ = 0.06 m³/h on float; size it for the boost current if the charger boosts.

### 2. Two-storey house: daily solar cycling, budget is tight

The owner wants lead-acid for price. At 50 % DoD every day, AGM at about 600 cycles lasts under two years. Lead-carbon (12 V blocks rated ≥3200 cycles at 60 % DoD, Leoch) or gel is the minimum. Before buying, I compare cost per kWh delivered against LFP, as in the [chemistries guide](/guides/solar/home-battery-chemistries-compared/). In most cases LFP wins.

### 3. Villa or off-grid house with a battery room: 48 V OPzS vs OPzV

A 48 V bank is 24 cells of 2 V. Say 600 Ah.

<pre class="fx">OPzS (vented), boost: Q = 0.05 × 24 × 20 × 600 × 10⁻³ = 14.4 m³/h
                      A = 28 × 14.4 ≈ 403 cm² in and out
OPzV (VRLA),  boost: Q = 0.05 × 24 × 8 × 600 × 10⁻³  = 5.8 m³/h
                      A = 28 × 5.8  ≈ 161 cm² in and out</pre>

OPzS gives similar life but needs watering, acid-resistant floors and more air. OPzV is sealed and needs less than half the ventilation. For a villa plant room I'd choose OPzV if the client insists on lead-acid.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 61427-1:2013 (batteries for PV off-grid use); IEC 60896-21/-22 (VRLA stationary batteries, cited on OPzV datasheets); IEC 62485-2 (installation and ventilation of stationary batteries). |
| **UK** | BS 7671:2018+A4:2026 Chapter 57 (stationary secondary batteries) and PAS 63100:2024 for domestic battery installations. BS EN IEC 62485-2 for ventilation. |
| **EU** | EN IEC 62485-2 adopted. Batteries Regulation (EU) 2023/1542: from 18 August 2031, industrial batteries over 2 kWh need at least 85 % recycled lead. |
| **GCC** | Not specified as a lead-acid rule. Utilities' approved equipment lists and the authority's fire code apply. Check with the local authority. |
| **US** | NEC 2023: Article 706 for energy storage systems over 1 kWh; Article 480 for stationary standby batteries, with ventilation suited to the battery technology (480.10). |
| **Bangladesh** | Not specified. Flooded and tubular batteries are common; place them in a ventilated space away from sparks. |

## In a KNX smart home

- **Run the fan from KNX.** A battery-room fan on a KNX switch actuator, triggered by the charger's boost state (through a binary input or the inverter's Modbus data), plus a hydrogen detector on a KNX binary input as an alarm.
- **Temperature.** A KNX temperature sensor in the battery room. Heat shortens lead-acid life fast (Victron AGM float life: 7–10 years at 20 °C, 4 at 30 °C, 2 at 40 °C), and the charger needs temperature compensation (Victron OPzS: −0.004 V per cell per °C outside 15–25 °C).
- **State of charge.** Lead-acid has no BMS to report SoC. Fit a shunt-based battery monitor and bring its data into the visualisation through a Modbus or MQTT gateway, so KNX can shed loads before the cut-off described in the [low-voltage cut-off guide](/guides/solar/battery-low-voltage-cut-off-soc-limits/).
- **Maintenance reminder.** For flooded banks, a timer in the KNX logic can remind the owner to check water levels.

## Common mistakes

- Equalising a sealed AGM or gel battery.
- Using one "lead-acid" charge profile for every type.
- Calling AGM "dry" and putting it in a sealed cupboard with no ventilation.
- Buying AGM for daily solar cycling at 50 % DoD.
- Mixing types, ages or capacities in one bank.
- Ignoring the weight: OPzS and OPzV banks often need a floor-loading check.
- Leaving a lead-acid bank part-charged for weeks (sulphation), unless it's lead-carbon designed for it, and even then follow the maker's recovery charge.

## Designer's checklist

<ul class="check">
<li>Duty written down: backup only or daily cycling.</li>
<li>Type chosen to match: AGM for backup, gel, lead-carbon or OPzV for cycling.</li>
<li>Cycle life at the planned DoD taken from the actual datasheet.</li>
<li>Charge, float and (flooded only) equalise voltages set from the maker's manual.</li>
<li>Temperature compensation enabled and a sensor fitted.</li>
<li>Ventilation calculated with IEC 62485-2 for the boost current.</li>
<li>Floor loading, acid spill protection (vented) and access for maintenance.</li>
<li>Location rules checked (PAS 63100, NEC 480/706).</li>
</ul>

## How I handle this on a remote project

If the client wants lead-acid, the master blueprint records why and which type, and the BOQ gives two makers of the same type so the charge profile doesn't change. The per-floor drawings show the battery room's ventilation openings and fan, and at commissioning I check the charger's settings against the battery datasheet before the first full charge.

Related: [deep-cycle vs starter batteries](/guides/solar/deep-cycle-vs-starter-battery-fake-solar-battery/), [DoD, SoC and cycle life](/guides/solar/dod-soc-battery-cycle-life/), [where to put a home battery](/guides/solar/battery-storage-self-discharge-where-to-put-home-battery/).
