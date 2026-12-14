---
title: "Grid-Tie vs Hybrid Home Solar Layout: Combiner, Isolators, Inverter, Meter and Battery"
slug: "grid-tie-vs-hybrid-solar-layout"
date: 2026-12-13T09:02:00+06:00
lastmod: 2026-12-13
label: "system layout"
description: "What goes between the panels and the grid in a grid-tie and a hybrid home solar system: combiner, DC and AC isolators, inverter, meter, battery, backup."
image: "/social/2026-12-13-grid-tie-vs-hybrid-solar-layout/banner.jpg"
tags: ["grid-tie inverter", "hybrid inverter", "DC isolator", "combiner box", "string fuses", "bidirectional meter", "backup EPS", "anti-islanding", "BS 7671 Chapter 57", "NEC 690.12"]
answer: "A **grid-tie** system runs panels → strings (combiner with fuses only when 3 or more strings are paralleled) → **DC isolator** → inverter → **AC isolator** → its own breaker in the consumer unit → **bidirectional meter** → grid. It **switches off in a power cut** (anti-islanding). A **hybrid** system adds a **battery port** and a **backup (EPS) output** feeding a separate backup board, plus a CT or smart meter on the incomer. In backup mode it must disconnect from the grid, **neutral included**, and create its own neutral-earth bond. Choose grid-tie to cut bills; choose hybrid when the home needs power during outages or wants to store midday solar for the evening."
takeaways:
  - "Grid-tie = lowest cost, no backup: the inverter must stop within seconds of a grid failure (anti-islanding, IEC 62116)."
  - "Hybrid = grid-tie + battery + a backup output that keeps chosen circuits alive in a power cut."
  - "Isolation both sides of the inverter: a DC switch-disconnector and an AC isolator, labelled. Many inverters have the DC one built in."
  - "String fuses only when 3 or more strings run in parallel; 1 or 2 strings need none (IEC 60364-7-712:2017 rule)."
  - "Backup circuits go on a separate board: lighting, KNX power supply, router, fridge, pumps. Not the AC or the oven."
  - "In island mode the neutral is switched too, and an N-E bond relay plus an earth electrode keep the RCDs working (IET EESS Code of Practice)."
  - "The meter must read both ways; a CT on the incomer tells the hybrid inverter what the house is importing."
  - "UK batteries now fall under BS 7671 Chapter 57 (A4:2026) and PAS 63100 for homes."
faq:
  - q: "Does a grid-tie solar system work during a power cut?"
    a: "No. A grid-tie inverter must detect the loss of the grid and stop feeding within seconds, so it can't energise a line that utility staff are working on. IEC 62116 is the test for this. During the day, with full sun, the house still goes dark. A hybrid inverter with a backup output, or a separate backup system, is needed for that."
  - q: "What is the difference between a hybrid and an off-grid inverter?"
    a: "A hybrid inverter works with the grid: it exports or self-consumes, charges a battery, and switches its backup output to island mode in a power cut. An off-grid inverter never connects in parallel with the grid; at most it charges from it. Hybrid systems need the utility's approval as a generator; off-grid ones generally don't, but they must never be back-fed into the grid."
  - q: "Do I need a combiner box for a home system?"
    a: "Usually not. Most home inverters have one MPPT input per string, so each string goes straight to the inverter through its DC isolator. A combiner with string fuses is needed when three or more strings are paralleled on one input, because a fault in one string could then be fed by all the others."
  - q: "Do I need a separate DC isolator if the inverter has one built in?"
    a: "It depends on the inverter, its location and the local rules. BS 7671 needs isolation on both sides of the inverter; the IET treats an external DC switch-disconnector as a designer's choice when the inverter's own device meets the requirement. DEWA requires a switch-disconnector for each PV array or sub-array, labelled. In the US, NEC 690.13 and 690.15 set the disconnecting means. Check the inverter manual and the authority."
  - q: "Which circuits should go on the backup board?"
    a: "The ones the home can't do without and that the battery can carry for hours: lighting, the KNX bus power supply and IP router, internet, a fridge, water pumps, gate and door entry, security and CCTV. Leave AC, ovens, water heaters and EV chargers off unless the battery and inverter are sized for them."
  - q: "AC-coupled or DC-coupled battery?"
    a: "DC-coupled (a hybrid inverter with PV and battery on the same DC side) is the most efficient for new systems because solar charges the battery without converting to AC and back. AC-coupled (a separate battery inverter on the AC side) is simpler to add to an existing grid-tie system."
  - q: "Why does a hybrid inverter need a CT on the main incomer?"
    a: "To see whether the house is importing or exporting. The inverter uses it to discharge the battery to cover the house load without exporting battery energy, and to respect an export limit if the utility set one."
sources:
  - "IEC 60364-7-712:2025 (Ed. 3.0), replaces the 2017 edition, adds direct connection to battery circuits: 712.430 overcurrent, 712.536 isolation and switching (Table 3) (table of contents)."
  - "IEC 60364-7-712:2017, 712.433.1.101.2 string overcurrent protection: required when 1.35 × I_RM < (Ns − 1) × I_SC MAX; not needed for one string or two equal strings; rating > 1.5 × I_SC MOD and < 2.4 × I_SC MOD (via Schneider Electric Electrical Installation Guide, PV chapter)."
  - "IEC 62548-1:2023 (Ed. 1.0), PV arrays – design requirements, 6.5.2 requirement for overcurrent protection (table of contents)."
  - "IEC 62116:2014, test procedure of islanding prevention measures for utility-interconnected PV inverters. IEC 62109-1/-2, safety of power converters for PV. IEC 62619:2022, safety of secondary lithium cells and batteries for industrial applications."
  - "BS 7671:2018+A4:2026: Chapter 57 stationary secondary battery installations (new in A4:2026; Reg 570.6.7.203 requires PAS 63100 for domestic installations); Regulation 551.7 (generating sets in parallel), 551.4.3.2.1, 712.537.2 isolation on AC and DC sides; 514.15 warning notices. IET Wiring Matters, April 2026, 'Solar photovoltaic d.c. switch-disconnector selection and configuration' (Reg 712.537.2.2.102; string fuses may be needed where more than two strings)."
  - "IET Code of Practice for Grid-Connected Solar Photovoltaic Systems, 2nd edition (2022). IET Code of Practice for Electrical Energy Storage Systems, 3rd edition (2024); IET Wiring Matters, March 2021, island-mode earthing (neutral switched, N-E bond relay, consumer earth electrode)."
  - "ENA EREC G98 (≤ 16 A per phase), G99, G100 (export limitation)."
  - "EN 50549-1:2019+A1:2023, generating plants connected in parallel with LV distribution networks (includes storage). VDE-AR-N 4105:2018-11 (Germany)."
  - "DEWA, DRRG Standards V3.0 (December 2023): 2.5.1.1.1 bidirectional meters; 2.6.6 disconnection on DC or AC side; 2.6.9.4 PV d.c. switch-disconnector identified by a sign; 2.6.9.1(f) signs in Arabic and English; 3.3 LV interface switch; 3.4 inverters to IEC 62109 with anti-islanding. DEWA DRRG Connection Guidelines: 2.3.3 switch-disconnector for each PV array or sub-array; 2.2.3 check meter may be waived below 10 kW."
  - "ECRA, Regulatory Framework for Small-Scale Solar PV Systems (ERD-TA-012 V02/19): bidirectional meter at the exit point; net billing."
  - "NFPA 70, NEC 2023: 690.12 rapid shutdown (80 V within 30 s inside the array boundary; UL 3741 option), 690.13 PV system disconnecting means, 690.15, 705.12, Article 706 energy storage systems. UL 1741 SB / IEEE 1547-2018. Via IAEI Magazine and EC&M."
  - "SREDA, Net Metering Guidelines 2018 (Bangladesh): 3.3(i) three-phase consumers; 4.1.1 bidirectional smart meter; 4.1.2 IEC 61727; 4.1.3 three-phase inverters; 4.3.4 anti-islanding within 1 s; 4.3.10 manual lockable utility interface disconnect switch."
  - "Victron Energy, MultiPlus-II 230 V installation manual §4.4 (ground relay bonds output neutral to earth when no AC input). GivEnergy Gen 3 Hybrid Inverter UK Installation Manual V2.2 (06/24): PV, battery, grid, EPS and CT ports; EPS with 30 mA RCD and earth rod. Huawei Backup Box B0/B1 Quick Guide (2021)."
---

## Two layouts side by side

<figure class="dg"><svg viewBox="0 0 760 620" role="img" aria-label="Two single-line layouts. Left, grid-tie: panels, strings, a combiner only if three or more strings, DC isolator, grid-tie inverter, AC isolator, consumer unit, bidirectional meter, grid. In a power cut it stops. Right, hybrid: panels, DC isolator, hybrid inverter with a battery connected through a DC breaker, a grid port to the consumer unit and bidirectional meter with a CT on the incomer, and a highlighted backup output to a separate backup board with an N-E bond relay that keeps lighting, KNX, router and fridge on in a power cut." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="620" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="19" font-weight="800">Grid-tie vs hybrid: what sits between panels and grid</text>
<text x="190" y="84" fill="#0F1B2D" font-size="16" font-weight="800" text-anchor="middle">GRID-TIE</text>
<text x="550" y="84" fill="#0F1B2D" font-size="16" font-weight="800" text-anchor="middle">HYBRID</text>
<path d="M380 70 V590" stroke="#0F1B2D" stroke-width="2" stroke-dasharray="6 8"/>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M190 136 V156"/><path d="M190 196 V216"/><path d="M190 256 V276"/><path d="M190 326 V346"/><path d="M190 386 V406"/><path d="M190 446 V466"/>
<path d="M500 136 V156"/><path d="M500 196 V236"/><path d="M452 276 H470"/><path d="M500 316 V346"/><path d="M485 386 V406"/><path d="M600 286 H661 V400"/><path d="M485 446 V466"/>
</g>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="100" y="100" width="180" height="36" rx="10" fill="#9CC2FF"/>
<rect x="100" y="156" width="180" height="40" rx="10" fill="#fff" stroke-dasharray="7 6"/>
<rect x="100" y="216" width="180" height="40" rx="10" fill="#fff"/>
<rect x="100" y="276" width="180" height="50" rx="10" fill="#9CC2FF"/>
<rect x="100" y="346" width="180" height="40" rx="10" fill="#fff"/>
<rect x="100" y="406" width="180" height="40" rx="10" fill="#fff"/>
<rect x="100" y="466" width="180" height="40" rx="10" fill="#fff"/>
<rect x="410" y="100" width="180" height="36" rx="10" fill="#9CC2FF"/>
<rect x="410" y="156" width="180" height="40" rx="10" fill="#fff"/>
<rect x="470" y="236" width="130" height="80" rx="10" fill="#9CC2FF"/>
<rect x="392" y="246" width="60" height="60" rx="8" fill="#fff"/>
<rect x="400" y="346" width="170" height="40" rx="10" fill="#fff"/>
<rect x="400" y="406" width="170" height="40" rx="10" fill="#fff"/>
<rect x="400" y="466" width="170" height="40" rx="10" fill="#fff"/>
<rect x="588" y="400" width="146" height="110" rx="12" fill="#FFB020"/>
</g>
<g fill="#0F1B2D" font-size="14" text-anchor="middle">
<text x="190" y="123" font-weight="800">PV strings</text>
<text x="190" y="181">Combiner (3+ strings)</text>
<text x="190" y="241">DC isolator</text>
<text x="190" y="298" font-weight="800">Grid-tie inverter</text>
<text x="190" y="317" font-size="12">anti-islanding</text>
<text x="190" y="371">AC isolator</text>
<text x="190" y="431">Consumer unit (PV MCB)</text>
<text x="190" y="491">Bidirectional meter → grid</text>
<text x="500" y="123" font-weight="800">PV strings</text>
<text x="500" y="181">DC isolator</text>
<text x="535" y="264" font-weight="800">Hybrid</text>
<text x="535" y="283" font-weight="800">inverter</text>
<text x="535" y="304" font-size="11">PV·BAT·GRID·EPS</text>
<text x="422" y="273" font-size="12" font-weight="800">Battery</text>
<text x="422" y="291" font-size="10">DC fuse</text>
<text x="485" y="371">Grid port → CU + CT</text>
<text x="485" y="431">Bidirectional meter</text>
<text x="485" y="491">Grid</text>
<text x="661" y="426" font-weight="800">Backup board</text>
<text x="661" y="448" font-size="12">lights · KNX PSU</text>
<text x="661" y="466" font-size="12">router · fridge</text>
<text x="661" y="492" font-size="12">N-E relay + RCD</text>
</g>
<rect x="100" y="534" width="180" height="40" rx="10" fill="#0F1B2D"/>
<text x="190" y="559" fill="#fff" font-size="14" font-weight="800" text-anchor="middle">Power cut: all off</text>
<rect x="410" y="544" width="320" height="40" rx="10" fill="#0F1B2D"/>
<text x="570" y="569" fill="#FFB020" font-size="14" font-weight="800" text-anchor="middle">Power cut: backup board stays on</text>
</svg><figcaption>Dashed box: only needed with three or more parallel strings. The yellow board is the only part of a hybrid system that runs in a power cut.</figcaption></figure>

## The two system types in one paragraph each

**Grid-tie (on-grid).** The panels feed an inverter that synchronises with the grid. The house uses the solar power first; the surplus is exported through a bidirectional meter (net metering or net billing). There is no battery. When the grid fails, the inverter must stop feeding within seconds, so maintenance crews are never surprised by a live line. IEC 62116 tests that behaviour (anti-islanding). It is the cheapest system per kWh and the right choice where outages are rare.

**Hybrid.** One inverter with four ports: PV, battery, grid, and a backup output (often called EPS). It does everything a grid-tie inverter does, and also charges a battery from surplus solar, discharges it in the evening, and, when the grid fails, disconnects from it and keeps the backup output alive from the battery and the panels. It costs more (the battery dominates), but in a city with daily load-shedding it replaces a generator or a UPS for the essential circuits.

An **AC-coupled** retrofit is the third option: keep the existing grid-tie inverter and add a separate battery inverter on the AC side. Useful when a system already exists; less efficient for a new build.

## The parts, from roof to meter

**Strings and combiner.** Most home inverters have two or more MPPT inputs, so each string runs straight to its own input and no combiner is needed. A combiner with **string fuses** is only needed when strings are paralleled. The rule in IEC 60364-7-712:2017: protect a string when 1.35 × the module's reverse-current rating is less than (number of strings − 1) × Isc. For one string or two equal strings, never; for three or more, almost always. Fuse rating between 1.5 × and 2.4 × the module Isc (and not above the module's maximum series fuse rating). See [series vs parallel](/guides/solar/series-vs-parallel-solar-panels/) and [panels per string](/guides/solar/how-many-panels-per-string-cold-voc-hot-vmp/).

**DC isolator.** A DC-rated switch-disconnector between the array and the inverter, rated for the cold-morning open-circuit voltage and the string current, able to break under load. Many inverters have one built in; whether you need another depends on where the inverter is, how far the cable runs and what the authority asks for. Label it. MC4 connectors are not isolators; see [MC4 connectors](/guides/solar/mc4-connectors-polarity-crimping-cross-mating/).

**Inverter.** Certified to IEC 62109-1/-2 for safety and to the grid code of the country (UK G98/G99, EU EN 50549-1, US UL 1741 SB / IEEE 1547, DEWA's approved list, Bangladesh IEC 61727 and IEEE 1547).

**AC isolator and PV breaker.** A lockable AC isolator next to the inverter, and a dedicated circuit-breaker (and RCD where required) in the consumer unit. In the UK the PV supply cable connects on the supply side of the RCD that protects other circuits (Regulation 551.7). Warning notices at the origin, at the meter and at every isolation point say there is a second source of supply.

**Meter and CT.** The utility fits a **bidirectional** (import/export) meter. A hybrid inverter also needs its own **CT or smart meter** on the incomer to see import and export, so it can cover the house load from the battery without exporting it, and keep to any export limit.

**Battery.** Connected to the inverter's battery port through a DC breaker or fuse sized for the battery's maximum current, as close to the battery as possible. Lithium iron phosphate (LFP) packs with a BMS that talks to the inverter (CAN or RS485) are the norm. Battery voltage and capacity are separate topics.

**Backup board.** The backup output feeds a small separate board with only the essential circuits. In island mode the inverter disconnects **all live conductors including the neutral** from the grid, then closes a neutral-earth bond relay so the RCDs on the backup board still work. The IET Code of Practice for Electrical Energy Storage Systems describes this; it relies on a consumer earth electrode.

## How to decide

<div class="fx">Outages rare, goal = lower bills          → grid-tie
Daily outages / load-shedding, want backup → hybrid with backup board
Existing grid-tie, now want a battery      → AC-coupled battery inverter
No grid at the site                        → off-grid (not covered here)

Backup board size (first pass):
P_backup = Σ essential loads running together    must be ≤ inverter backup rating
E_backup = P_backup × hours                       must be ≤ usable battery kWh</div>

## Worked examples

### 1. Apartment, UK, grid-tie only

Eight panels (3.5 kWp) on one string to a 3.6 kW single-phase inverter. No combiner (one string). The inverter's built-in DC switch is used, with an external one beside it because the inverter is in the loft away from the cable entry. AC isolator next to the inverter, 20 A breaker in the consumer unit, G98 notification after commissioning, labels at the meter and the board.

### 2. Two-storey house in Dhaka, hybrid with 4–6 hours backup

A 6 kW three-phase hybrid inverter (three-phase is required for net metering), two strings on two MPPTs, a 10 kWh LFP battery and a CT on the incomer. Backup board: all lighting (about 400 W of LED), KNX power supply and router (50 W), fridge (150 W average), water pump (750 W, short runs), ceiling fans (300 W).

<div class="fx">Running together ≈ 400 + 50 + 150 + 300 = 900 W (+750 W pump bursts)
4 h outage ≈ 0.9 kW × 4 h = 3.6 kWh → a 10 kWh battery at 80 % usable covers ~8 h
Inverter backup rating must cover 0.9 + 0.75 kW + pump starting current</div>

The split ACs stay on the main board: they would empty the battery in an hour.

### 3. Villa in Dubai, grid-tie with an approved inverter

Outages in Dubai are rare, so 13–14 kWp grid-tie on two three-phase inverters, each with its own DC switch-disconnector (signed in Arabic and English), an LV interface switch, and DEWA's bidirectional meter. A battery can be added later as an AC-coupled system once DEWA's rules for storage on the project are confirmed.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 60364-7-712:2025 (replaces 2017; adds batteries on the DC side): overcurrent (712.430), isolation and switching (712.536). IEC 62548-1:2023 PV array design. IEC 62109-1/-2 inverters, IEC 62116 anti-islanding, IEC 62619 lithium batteries. |
| **UK** | BS 7671:2018+A4:2026 Section 712 (isolation on AC and DC sides; a circuit-breaker suitable for isolation may be used), Regulation 551.7, warning notices (514.15), and new Chapter 57 for batteries with PAS 63100 for homes. IET CoP Grid-connected PV (2nd ed., 2022), IET CoP Energy Storage (3rd ed., 2024). ENA G98 / G99 / G100. |
| **EU** | HD 60364-7-712 (IEC adopted). Grid connection to EN 50549-1:2019+A1:2023 (storage included); Germany VDE-AR-N 4105:2018-11. |
| **GCC** | Dubai: DEWA DRRG Standards V3.0 (2023): DC switch-disconnector signed, signs in Arabic and English, LV interface switch, bidirectional meters, inverters to IEC 62109 with anti-islanding from DEWA's approved list. DEWA battery rules not verified; check with DEWA. Saudi Arabia: ECRA small-scale PV framework, bidirectional meter, net billing. Qatar (KAHRAMAA), Abu Dhabi, Oman: check with the local authority. |
| **US** | NEC 2023: 690.12 rapid shutdown (80 V within 30 s inside the array boundary, or a UL 3741 system), 690.13 PV system disconnect, 690.15 equipment disconnects, 705.12 point of connection, Article 706 energy storage. Inverters UL 1741 SB / IEEE 1547-2018. |
| **Bangladesh** | SREDA Net Metering Guidelines 2018: three-phase consumers and inverters only, bidirectional smart meter, IEC 61727 / IEEE 1547, anti-islanding within 1 s, a manual lockable disconnect switch accessible to the utility. BNBC: check the current text. |

## In a KNX smart home

- **Put the KNX bus power supply on the backup board.** If it's on the main board, every KNX switch and sensor goes dead in a power cut, even though the backup lights have power: the actuators still switch, but nobody can control them.
- **Read the inverter into KNX.** Most hybrid inverters expose Modbus TCP (often SunSpec); a Modbus–KNX gateway gives the visualisation PV power, battery SoC, grid import/export and "on backup" status.
- **Shed loads when on backup.** When the inverter reports island mode, KNX logic switches off non-essential circuits that ended up on the backup board, dims lighting scenes, and blocks the EV charger and water heater.
- **Use the surplus.** In grid mode, KNX starts the water heater or pool pump when the battery is full and export is high.

## Common mistakes

- Promising backup from a grid-tie inverter.
- Putting the whole consumer unit on the backup output and overloading the inverter (or emptying the battery with the AC).
- Leaving the neutral connected to the grid in island mode, or no N-E bond on the backup side, so RCDs don't work.
- Using AC-rated isolators on the DC side.
- Paralleling three strings without fuses, or fusing one string for no reason.
- No CT on the incomer, so the battery discharges into the grid.
- Missing warning labels at the meter, the board and the isolators.

## Designer's checklist

<ul class="check">
<li>System type chosen from the outage pattern and the client's goal.</li>
<li>String count per MPPT; combiner and string fuses only if 3+ strings in parallel.</li>
<li>DC switch-disconnector rated for cold Voc and load-break duty; AC isolator lockable.</li>
<li>Inverter on the authority's approved list; anti-islanding certified.</li>
<li>Hybrid: backup board with essential circuits only; P_backup and E_backup checked.</li>
<li>Island mode: neutral switched, N-E bond relay, earth electrode, 30 mA RCDs on backup circuits.</li>
<li>Battery DC protection close to the battery; BMS communication to the inverter.</li>
<li>CT or smart meter on the incomer; export limit set if required.</li>
<li>Warning labels at the origin, meter, isolators and backup board (bilingual where required).</li>
</ul>

## How I handle this on a remote project

In the scope phase the client's outage history decides grid-tie or hybrid, and I draw a single-line diagram like the one above for their actual system. The BOQ lists the isolators, protection, CT and battery with two brand options, and the per-floor drawings mark which circuits move to the backup board. At commissioning I test a simulated grid failure and confirm in ETS and the visualisation that KNX switches to the backup scenes.
