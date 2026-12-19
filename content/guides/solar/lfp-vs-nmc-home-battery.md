---
title: "LFP vs NMC Home Batteries: Energy Density, Cycle Life and Thermal Runaway"
slug: "lfp-vs-nmc-home-battery"
date: 2026-12-19T09:02:00+06:00
lastmod: 2026-12-19
label: "LFP vs NMC"
description: "LFP vs NMC for a home battery: energy per kg, cycle life, thermal runaway temperatures, cold charging, cost and how to find the chemistry on a datasheet."
image: "/social/2026-12-19-lfp-vs-nmc-home-battery/banner.jpg"
tags: ["LFP vs NMC", "LiFePO4", "NMC battery", "thermal runaway", "home battery safety", "battery energy density", "battery cycle life", "UL 9540A", "PAS 63100", "home energy storage"]
answer: "Both are lithium-ion. **NMC** (nickel manganese cobalt) stores more energy per kg, about **150–220 Wh/kg** at cell level against **90–120 Wh/kg** for **LFP** (lithium iron phosphate), which is why cars use it. In a house, weight hardly matters, and LFP wins on what does: **more cycles**, a **much milder thermal runaway** (about 410–440 °C peak in lab tests against 800 °C or more for nickel-rich cells), and a **lower price** (BloombergNEF 2025: LFP packs averaged $81/kWh against $128/kWh for NMC). Most home batteries sold today are LFP."
takeaways:
  - "NMC: more energy per kg. LFP: more cycles, safer failure, cheaper. In a house, LFP wins."
  - "Cell voltage: LFP about 3.2 V, NMC about 3.6–3.7 V. Don't mix them on one charger profile."
  - "Lab tests: LFP 18650 cells peaked near 408 °C in thermal runaway, NMC 18650 cells at 805–960 °C."
  - "Nickel-rich cathodes release oxygen at lower temperatures as nickel content rises."
  - "LFP is safer, not safe. UL says no lithium-ion ESS it tested met the cell-level criteria for habitable rooms."
  - "LFP home datasheets: 6000+ cycles is common (Pylontech, Enphase). Check cycles to what end capacity."
  - "Many datasheets only say 'lithium-ion'. Ask for the chemistry in writing."
faq:
  - q: "Is LFP safer than NMC?"
    a: "Yes, in the sense that when an LFP cell does go into thermal runaway, it gets far less hot and releases less gas. A 2020 study measured peaks of about 408 °C for LFP 18650 cells against 805–960 °C for NMC 18650 cells. But LFP can still overheat, vent flammable gas and catch fire, so the same location rules apply to both."
  - q: "Why do electric cars use NMC if LFP is safer?"
    a: "Energy per kg. NMC cells store roughly 150–220 Wh/kg against 90–120 Wh/kg for LFP (Battery University's figures), which means more range for the same weight. In a home battery on a wall or floor, a few extra kg don't matter, so LFP's advantages count for more."
  - q: "Which lasts longer, LFP or NMC?"
    a: "Usually LFP. Current LFP home batteries quote 6000 cycles or more (Pylontech >6000 at 80 % DoD; Enphase IQ Battery 5P 6000 cycles to 60 % capacity). NMC home units tend to give a warranty by energy throughput instead, for example LG's RESU Prime: 10 years, 70 % capacity, 32 MWh for the 10H. Compare the end capacity and throughput, not just the cycle number."
  - q: "How do I know which chemistry my battery is?"
    a: "Look in the datasheet, the safety datasheet (SDS) or the installation manual for 'LiFePO4', 'LFP', 'NMC' or 'NCM'. Some big brands only write 'lithium-ion'. In that case, ask the supplier to confirm the cell chemistry in writing before you buy."
  - q: "Can LFP batteries be charged below freezing?"
    a: "It depends on the product, not just the chemistry. Pylontech's LFP modules charge from 0 °C; Enphase's LFP IQ Battery 5P from −20 °C with built-in heating management; LG's RESU Prime from −10 °C. Follow the datasheet, and keep the battery in a space that stays inside its charge range."
  - q: "Does PAS 63100 or the NEC treat LFP differently from NMC?"
    a: "No. PAS 63100:2024 in the UK and the IRC/NFPA 855 rules in the US apply the same limits to any lithium-ion home battery: no batteries in bedrooms, escape routes or lofts (UK), 20 kWh per unit, and listing to UL 9540 (US). The chemistry changes the risk, not the rule."
  - q: "Is a cobalt-free battery better for the environment?"
    a: "LFP contains no nickel or cobalt, which avoids the supply-chain concerns around cobalt mining. The EU Batteries Regulation sets recycled-content targets from 2031 for cobalt, nickel and lithium in industrial batteries over 2 kWh, so both chemistries are covered by recycling rules."
sources:
  - "Battery University, [BU-216: Summary table of lithium-based batteries](https://batteryuniversity.com/article/bu-216-summary-table-of-lithium-based-batteries): nominal voltages, specific energy (LFP 90–120 Wh/kg, NMC 150–220 Wh/kg) and typical thermal runaway temperatures. Secondary, not peer-reviewed."
  - "Tang et al., Applied Thermal Engineering 179 (2020), [open access](https://pmc.ncbi.nlm.nih.gov/articles/PMC8381773): thermal runaway peak temperature LFP 18650 about 408 °C, NMC 18650 805–960 °C."
  - "Golubkov et al., [Thermal runaway of commercial 18650 Li-ion batteries with LFP and NCA cathodes](https://pubs.rsc.org/en/content/articlehtml/2015/ra/c5ra05897j), RSC Advances, 2015: self-heating onset about 140 °C for both, peak about 440 °C (LFP) vs about 911 °C average (NCA), gas volume up to 7.1 L for NCA."
  - "Frontiers in Energy Research, 2019, [review of thermal runaway](https://frontiersin.org/articles/10.3389/fenrg.2019.00065/pdf), citing Bak et al. 2014: higher nickel content gives lower oxygen-release onset temperature (about 250 °C for NCM433 to about 150 °C for NCM811)."
  - "BloombergNEF, [Lithium-ion battery pack prices fall to $108 per kilowatt-hour](https://about.bnef.com/insights/clean-energy/lithium-ion-battery-pack-prices-fall-to-108-per-kilowatt-hour), 2025 survey: LFP packs $81/kWh, NMC packs $128/kWh, stationary storage $70/kWh."
  - "UL, [Q&A: marking energy storage systems for residential use](https://ul.com/news/qa-marking-energy-storage-systems-residential-use): UL 9540 listing, 20 kWh per unit, UL 9540A cell-level criteria for habitable spaces not met by any lithium-ion ESS tested."
  - "BSI, [PAS 63100:2024](https://bsigroup.com/siteassets/pdf/en/insights-and-media/insights/brochures/pas-63100-2024.pdf) overview: 20 kWh per enclosure, prohibited locations, lithium-ion enclosures to BS EN IEC 62485-5."
  - "IEC 62619:2022, [Safety requirements for secondary lithium cells and batteries for use in industrial applications](https://webstore.iec.ch/publication/64073)."
  - "Regulation (EU) 2023/1542, [Article 8](https://eur-lex.europa.eu/eli/reg/2023/1542/2023-07-28/eng): minimum recycled content from 18 August 2031 (cobalt 16 %, lithium 6 %, nickel 6 %, lead 85 %)."
  - "Datasheets: [Pylontech US2000B](https://res.cloudinary.com/gpceurope/image/upload/v1601369561/zxstb4isac78n6jf4v3b.pdf) (LFP, >6000 cycles at 80 % DoD, 25 °C) and [US5000](https://portal.segen.co.uk/reseller/docs/US5000%20spec.pdf) (charging 0–55 °C); [Enphase IQ Battery 5P](https://www.goodenergy.co.uk/wp-content/uploads/2025/04/Enphase-IQ-battery-datasheet.pdf) (LFP, 15 years or 6000 cycles to 60 %); [BYD Battery-Box HVS](https://bydbatterybox.com/uploads/downloads/241212_Datasheet_Battery-Box%20HVS_V1.4_EN-675a34b4e7bfb.pdf) (LiFePO4); [GivEnergy All in One](https://givenergy.com/au/wp-content/uploads/sites/7/2025/05/All-in-One-Datasheet-AUS-Oct-2023.pdf) (LiFePO4); [sonnenBatterie 10 performance](https://shop.krannich-solar.com/en-de/product-downloads/0164253/sonnenBatterie-10-performance-10p-44/Datasheet-EN.pdf) (LFP); [SolarEdge Home Battery safety datasheet](https://knowledge-center.solaredge.com/sites/kc/files/se-home-battery-safety-datasheet-pb.pdf) (NMC); [LG RESU Prime warranty](https://downloads.osw.energy/au/downloads/1246/docs/LG%20Energy%20Solution%20Warranty%20Document%20-%20G3%20RESU10-16H%20PRIME.pdf) (10 years, 70 %, 32 / 54 MWh)."
  - "US CPSC recalls of LG Energy Solution RESU 10H home batteries: [August 2021](https://cpsc.gov/Recalls/2021/LG-Energy-Solution-Michigan-Recalls-Home-Energy-Storage-Batteries-Due-to-Fire-Hazard-0) (about 10,000 units) and [October 2022](https://www.cpsc.gov/Recalls/2023/LG-Energy-Solution-Michigan-Recalls-Home-Energy-Storage-Batteries-Due-to-Fire-Hazard-Recall-Alert) (about 11,500 units)."
---

## The picture: the trade-off in one chart

<figure class="dg"><svg viewBox="0 0 760 620" role="img" aria-label="Side-by-side comparison of LFP and NMC. Cell voltage: LFP about 3.2 volts, NMC about 3.6 to 3.7 volts. Energy per kilogram: LFP 90 to 120 watt-hours per kilogram, NMC 150 to 220. Thermal runaway peak temperature in lab tests: LFP about 408 degrees Celsius, NMC 805 to 960 degrees, shown as bars to scale. Pack price 2025: LFP 81 dollars per kilowatt-hour, NMC 128. Verdict, highlighted: for a home, LFP." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="620" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">LFP vs NMC: what a home cares about</text>
<g fill="#0F1B2D" font-size="15" font-weight="700">
<text x="290" y="92" text-anchor="middle">LFP</text><text x="560" y="92" text-anchor="middle">NMC</text>
<text x="40" y="132">Cell voltage</text><text x="40" y="192">Energy per kg (cell)</text><text x="40" y="252">Pack price, 2025</text>
<text x="40" y="320">Thermal runaway peak</text><text x="40" y="340" font-weight="400" font-size="13">18650 cells, lab tests</text>
</g>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="200" y="106" width="180" height="40" rx="8" fill="#fff"/><rect x="470" y="106" width="180" height="40" rx="8" fill="#fff"/>
<rect x="200" y="166" width="180" height="40" rx="8" fill="#fff"/><rect x="470" y="166" width="180" height="40" rx="8" fill="#9CC2FF"/>
<rect x="200" y="226" width="180" height="40" rx="8" fill="#9CC2FF"/><rect x="470" y="226" width="180" height="40" rx="8" fill="#fff"/>
<rect x="200" y="366" width="184" height="30" rx="6" fill="#9CC2FF"/>
<rect x="200" y="410" width="432" height="30" rx="6" fill="#fff"/>
<rect x="110" y="490" width="540" height="80" rx="12" fill="#FFB020"/>
</g>
<g fill="#0F1B2D" font-size="15" text-anchor="middle">
<text x="290" y="132">≈ 3.2 V</text><text x="560" y="132">≈ 3.6–3.7 V</text>
<text x="290" y="192">90–120 Wh/kg</text><text x="560" y="192" font-weight="700">150–220 Wh/kg</text>
<text x="290" y="252" font-weight="700">$81 / kWh</text><text x="560" y="252">$128 / kWh</text>
</g>
<g fill="#0F1B2D" font-size="14">
<text x="40" y="386" font-weight="700">LFP</text><text x="396" y="386">≈ 408 °C</text>
<text x="40" y="430" font-weight="700">NMC</text><text x="644" y="430">805–960 °C</text>
<text x="40" y="466" font-size="13">Bars to scale (Tang et al., 2020). Blue = the better value.</text>
</g>
<g fill="#0F1B2D" text-anchor="middle">
<text x="380" y="524" font-size="18" font-weight="800">For a home: LFP</text>
<text x="380" y="550" font-size="13">more cycles, milder failure, cheaper. Weight hardly matters on a wall.</text>
</g>
</svg><figcaption>NMC wins only on energy per kg, which matters in a car and hardly at all in a garage or plant room.</figcaption></figure>

## The concept: same family, different positive electrode

Both batteries move lithium ions between a graphite negative electrode and a positive electrode. The positive material gives the chemistry its name:

- **LFP (LiFePO₄, lithium iron phosphate).** An olivine structure that holds its oxygen tightly. Cell voltage about 3.2 V, so 16 cells make a 51.2 V "48 V" battery. Lower energy per kg, very long cycle life, no nickel or cobalt.
- **NMC (or NCM: lithium nickel manganese cobalt oxide).** A layered oxide. Cell voltage about 3.6–3.7 V. More energy per kg and per litre, which matters for cars and phones. The more nickel in the mix, the more energy, and the lower the temperature at which the charged cathode starts to release oxygen (from about 250 °C for NCM433 down to about 150 °C for NCM811, per Bak et al.).

For a homeowner: both need a battery management system (BMS), both are "lithium", and both can fail. The difference is how violently they fail when they do. For an electrician: they have different voltages per cell, different charge profiles and different cold-charging limits, so the inverter must be set for the exact battery.

## Thermal runaway: what the tests show

Thermal runaway is a chain reaction: heat breaks down materials inside the cell, which releases more heat, until the cell vents gas and can catch fire. It can start from overcharge, an internal short, crushing or external heat.

| Measure | LFP | Nickel-based (NMC / NCA) | Source |
|---|---|---|---|
| Self-heating onset, fully charged 18650 | ≈ 140 °C | ≈ 139 °C (NCA) | Golubkov et al., 2015 |
| Peak temperature in runaway | ≈ 440 °C | ≈ 911 °C average, up to 1075 °C (NCA) | Golubkov et al., 2015 |
| Peak temperature in runaway | ≈ 408 °C | 805–960 °C (NMC) | Tang et al., 2020 |
| Gas released | lower | up to ≈ 7.1 L per cell (NCA) | Golubkov et al., 2015 |
| Typical runaway temperature (summary) | 270 °C | 210 °C | Battery University BU-216 |

Two points matter for design. First, the onset of self-heating can be about the same: LFP is not immune, it just runs away less violently. Second, the gas from any lithium cell is flammable. That's why the location and enclosure rules don't relax for LFP, and why UL reports that no lithium-ion ESS it has tested met the UL 9540A cell-level criteria that would allow installation in habitable rooms in the US.

## Cycle life and warranty

<div style="overflow-x:auto">

| Product (chemistry) | What the maker states |
|---|---|
| Pylontech US2000B (LFP) | > 6000 cycles at 80 % DoD, 25 °C |
| Enphase IQ Battery 5P (LFP) | 15 years or 6000 cycles, above 60 % capacity |
| sonnenBatterie 10 performance (LFP) | 10 years / 10,000 cycles, terms apply |
| BYD Battery-Box HVS (LFP) | 10-year warranty |
| GivEnergy All in One (LFP) | 10-year warranty |
| LG RESU 10H Prime (lithium-ion; chemistry not named on datasheet) | 10 years, 70 % capacity, 32 MWh throughput |
| SolarEdge Home Battery 400 V (NMC, per its safety datasheet) | 10-year warranty |

</div>

Compare like with like: cycles to what end capacity (60 %, 70 % or 80 %), at what DoD and temperature, and whether a throughput cap ends the warranty first. A 10 kWh battery with a 32 MWh cap is covered for about 3200 full cycles, whatever the years say.

## Worked examples

### 1. Apartment: a battery in a utility cupboard

The battery has to fit a small, indoor space next to living rooms. NMC would save a few kg, but the space limit is volume and location, not weight. I'd choose LFP for its milder failure mode, then check PAS 63100 (UK) or the local fire code for whether that cupboard is allowed at all. See [where to put a home battery](/guides/solar/battery-storage-self-discharge-where-to-put-home-battery/).

### 2. Two-storey house: comparing two quotes

Quote A: 10 kWh "lithium-ion", 10-year warranty. Quote B: 10 kWh LFP, 6000 cycles to 70 %. Before comparing prices, ask quote A for the cell chemistry and the throughput cap in writing. If A turns out to be NMC with a 70 % / 30 MWh warranty, B gives about twice the guaranteed lifetime energy.

<pre class="fx">A: 30 MWh ÷ 10 kWh ≈ 3000 full cycles covered
B: 6000 cycles × 10 kWh ≈ 60 MWh (check B's throughput cap)</pre>

### 3. Villa in a hot climate, battery in an unconditioned garage

Garage temperatures in the Gulf can exceed the charge range of some batteries. LFP's better thermal stability helps, but the datasheet's operating range decides. Check the upper charge limit, provide shade and ventilation or cooling, and add a temperature sensor so the system can alarm before the BMS derates.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 62619:2022 (safety of industrial lithium cells and batteries, including energy storage); IEC 62620 (performance); IEC 62485-5 (safe installation of stationary lithium-ion batteries). None of them bans either chemistry. |
| **UK** | BS 7671:2018+A4:2026 Chapter 57 and PAS 63100:2024: same rules for any lithium-ion chemistry (20 kWh per enclosure, no bedrooms, escape routes or lofts). |
| **EU** | Batteries Regulation (EU) 2023/1542: recycled-content targets from 18 August 2031 (cobalt 16 %, lithium 6 %, nickel 6 %) for industrial batteries over 2 kWh, among others; battery passport and labelling phasing in. |
| **GCC** | Not specified by chemistry. Use products on the utility's approved list and follow the civil defence rules for the location. Check with the local authority. |
| **US** | UL 9540 (system) and UL 1973 (battery) listing; UL 9540A fire test; NFPA 855 and IRC R328 location and size limits; NEC 2023 Article 706. No difference by chemistry. |
| **Bangladesh** | Not specified. Ask for the chemistry and the cell maker in writing; many low-cost packs don't state it. |

## In a KNX smart home

- **The BMS data is the same.** Both chemistries report SoC, cell temperatures and alarms over CAN or Modbus. Bring it into KNX through the inverter or a Modbus–KNX gateway.
- **Temperature alarm.** A KNX temperature sensor near the battery, with an alarm threshold below the datasheet's maximum, gives early warning on both chemistries. In a garage, it can also start a fan.
- **Smoke and heat detection.** Put the battery space on the fire alarm system, and send its alarm to KNX so the visualisation shows it and the system can switch off the battery's charging sources.
- **Load shedding by SoC** works the same way for both. The SoC thresholds go in the KNX logic, as in the [cut-off guide](/guides/solar/battery-low-voltage-cut-off-soc-limits/).

## Common mistakes

- Accepting "lithium-ion" without the chemistry in writing.
- Comparing cycle numbers without the end capacity, DoD and temperature behind them.
- Assuming LFP can go anywhere because it's "safe".
- Using an LFP charge profile on an NMC battery, or the other way round.
- Ignoring the cold-charging limit in an unheated garage.
- Ignoring the warranty throughput cap.

## Designer's checklist

<ul class="check">
<li>Chemistry confirmed from the datasheet or SDS (LFP, NMC, NCA).</li>
<li>Cycles, end capacity and throughput cap compared on the same basis.</li>
<li>Operating and charge temperature range checked against the location.</li>
<li>Location rules checked: PAS 63100 / IRC R328 / local fire code.</li>
<li>System listed or tested to the local standard (UL 9540, IEC 62619).</li>
<li>Inverter set to the battery maker's profile, with BMS communication.</li>
<li>Temperature, smoke or heat alarm linked to KNX.</li>
</ul>

## How I handle this on a remote project

In the master blueprint I specify LFP by default and record the reason. The BOQ lists two battery brands with the same chemistry and checks both against the location rules for that country. During commissioning I confirm the BMS link, the charge profile and the temperature alarms before the battery is put into daily cycling.

Related: [home battery chemistries compared](/guides/solar/home-battery-chemistries-compared/), [Ah vs kWh vs C-rate](/guides/solar/ah-vs-kwh-vs-c-rate-home-battery/), [home battery voltage](/guides/solar/home-battery-voltage-12v-24v-48v-high-voltage/).
