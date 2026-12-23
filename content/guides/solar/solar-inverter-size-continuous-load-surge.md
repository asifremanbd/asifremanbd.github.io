---
title: "What Size Solar Inverter Does a Home Need? Continuous Load and Surge (Fridge, Pump)"
slug: "solar-inverter-size-continuous-load-surge"
date: 2026-12-23T09:01:00+06:00
lastmod: 2026-12-23
label: "inverter sizing"
description: "Size an off-grid or hybrid inverter: continuous watts with 25 % margin, temperature derating, VA vs W, and surge for the fridge and pump, with worked examples."
image: "/social/2026-12-23-solar-inverter-size-continuous-load-surge/banner.jpg"
tags: ["inverter sizing", "solar inverter size", "off-grid inverter", "hybrid inverter backup", "inverter surge rating", "VA vs W", "inverter temperature derating", "motor starting current", "NEC 710.15", "IEC TS 62257-350"]
answer: "Size the inverter on two numbers from the load list. Its **continuous rating in watts, at your site temperature**, should cover all the loads that can run together plus about **25 %** margin. Its **surge rating** must cover those running loads plus the starting peak of the largest motor (fridge, pump), **for as long as the motor takes to start**. Compare watts, not VA: a 3000 VA Victron is 2400 W, while a 2000 VA Must or Voltronic unit is 2000 W."
takeaways:
  - "Continuous: running watts of everything that can run together × about 1.25."
  - "Use the watts rating at your site temperature, not the 25 °C headline."
  - "Compare W, not VA: power factor 0.8 (Victron) vs 1.0 (many off-grid units)."
  - "Surge: running load + the motor's starting extra, for the time it takes to start."
  - "A peak rating without a duration isn't a surge rating you can design to."
  - "Above about 1.5–2 kW, use a 24 V or 48 V battery to keep DC current sane."
  - "Soft-start or inverter-driven motors shrink the surge, and the inverter."
faq:
  - q: "How do I calculate the inverter size for my home?"
    a: "Add the watts of every load that can run at the same time (from a load list), multiply by about 1.25, and pick an inverter whose continuous watt rating at your site temperature is at least that. Then check its surge rating against the running load plus the starting extra of the biggest motor."
  - q: "Is 3 kVA the same as 3 kW?"
    a: "Not always. Victron's MultiPlus-II 48/3000 is 3000 VA but 2400 W at 25 °C (power factor 0.8). Must's PV18-2024 VPM and Voltronic's Axpert VM II are rated VA = W (2000 VA/2000 W, 2500 VA/2500 W). Always compare the W figure."
  - q: "How much surge does a fridge or water pump need?"
    a: "Several times the running watts for a fraction of a second to a few seconds. Schneider's installation guide puts a direct-on-line motor start at about 7.5 × rated current. Small appliances vary, so take the starting figure from the datasheet or measure it with an inrush clamp meter; 3 × running watts is a common planning value for a fridge and a small pump. Inverter-driven fridges and pumps with soft start draw much less."
  - q: "Why does temperature matter?"
    a: "Inverters derate as they get hot. Victron's MultiPlus-II 48/5000 is 4000 W at 25 °C, 3700 W at 40 °C and 3000 W at 65 °C. An inverter in a hot plant room or a Gulf garage must be sized at that temperature."
  - q: "Should the inverter cover my whole house?"
    a: "Only if the battery and PV can too. Most homes back up essential circuits only and keep large loads (EV charger, electric shower, oven, most of the air conditioning) on the grid side. The inverter is then sized for the essential-loads board, not the whole house."
  - q: "Is the 25 % margin a code requirement?"
    a: "No. It's design practice to keep the inverter out of continuous full load and to allow for load growth. No IEC, BS 7671 or NEC clause sets it. IEC TS 62257-350 (2025) gives criteria for selecting and sizing off-grid inverters, including load growth."
  - q: "What does the NEC say about stand-alone inverter size?"
    a: "NEC Article 710 lets a stand-alone system have less capacity than the calculated load, but it must be able to supply the largest single piece of utilization equipment connected (710.15(A), as commonly summarised; check the text of the edition your authority uses)."
sources:
  - "Victron Energy, [MultiPlus-II 230 V technical specifications](https://www.victronenergy.com/media/pg/MultiPlus-II_230V/en/technical-specifications-mp-ii-230v.html): 48/3000 3000 VA, 2400/2200/1700 W at 25/40/65 °C, peak 5500 W; 48/5000 5000 VA, 4000/3700/3000 W, peak 9000 W."
  - "Victron Energy, Phoenix Inverter 1200–5000 VA datasheet ([reseller copy](https://skanbatt.no/files/public/02cfb1cf-9ef9-4c47-bc8a-1262fab6da15/0ec3561ad43a14cc6e3542cb49714805d230f6b7/Datablad%20Phoenix%201200-5000.pdf)): 3000 VA model 2400 W, peak 6000 W; suited to refrigeration compressors and motors."
  - "Must, [PV1800 VPM series datasheet](https://cptechmaroc.ma/wp-content/uploads/2023/05/16-PV1800-VPM.pdf): PV18-2024 VPM 2000 VA/2000 W, surge 4000 VA, 24 V DC, built-in MPPT."
  - "Voltronic Power, [Axpert VM II 1.2K–2.5K datasheet](https://voltronicpower.com/content/download/Brochure/Axpert_VMII-1.2K-2.5K_DS.PDF): 2500 VA/2500 W, surge 5000 VA, 24 V DC."
  - "Deye, [SUN-5K-SG03LP1 datasheet](https://www.deyeinverter.com/deyeinverter/2023/02/27/rand/3800/%E3%80%90B%E3%80%9130240102200951_%E5%8D%95%E9%A1%B5%20SUN-(3.6-6)K-SG03LP1.pdf): 5000 W rated, off-grid peak 2 × rated for 10 s."
  - "Schneider Electric, Electrical Installation Guide: [Induction motors](https://www.electrical-installation.org/enwiki/Induction_motors): starting current about 7.5 In direct-on-line, 4 In with soft starter or drive."
  - "US DOE, [Motor Systems Tip Sheet #6: avoid nuisance tripping](https://www.energy.gov/sites/prod/files/2014/04/f15/avoid_nuisance_motorsys_ts6.pdf): locked-rotor current by NEMA code letter."
  - "Samsung, [What is a digital inverter compressor](https://www.samsung.com/in/support/home-appliances/what-is-a-digital-inverter-compressor-in-samsung-frost-free-refrigerators/): does not abruptly start and stop."
  - "IEC TS 62257-350 Ed. 1.0 (2025), selection and sizing of off-grid inverters, [preview](https://webstore.ansi.org/preview-pages/IEC/preview_iects62257-350%7Bed1.0%7Den.pdf); replaces IEC TS 62257-9-7:2019 ([sample](https://cdn.standards.iteh.ai/samples/23891/9b5577bf352249e3b82487050a7261a7/IEC-TS-62257-9-7-2019.pdf), 6.3 temperature derating curves)."
  - "IEC 62109-1 Ed. 2.0 (2026), [ANSI webstore](https://webstore.ansi.org/standards/iec/iec62109ed2026); IEC 62109-2:2011, [IEC webstore](https://webstore.iec.ch/publication/6471); IEC 61683:1999, [IEC webstore](https://webstore.iec.ch/publication/5720)."
  - "MCS, [MIS 3012:2025](https://mcscertified.com/wp-content/uploads/2025/01/MIS-3012-2025-V1.0.pdf): battery storage, backup/island mode in scope, off-grid out of scope; 3.5.30 PCE within its ratings."
  - "ENA, [EREC G98 Issue 1 Amendment 4](https://www.energynetworks.org/assets/images/Resource%20library/ENA_EREC_G98_Issue_1_Amendment_4_(2019).pdf): 16 A per phase = 3.68 kW single-phase, 11.04 kW three-phase."
  - "NC Office of State Fire Marshal, [NEC 2023 Articles 702, 705, 706, 710](https://ncosfm.gov/electrical/articles-702-705-706-710-optional-standby-systems-stand-alone-systems-energy-storage-systems/open): 710.1 scope, 706.16(F) refers to 710.15."
  - "IDCOL, [Technical Standard for AC, DC and Street Light Systems](https://idcol.org/download/Technical_Standard_for_AC,_DC_and_Street_Light_Systems_September_2020.pdf) (September 2020), Section 11: inverter efficiency 85 % or higher at rated load."
---

## Two checks, in this order

<figure class="dg"><svg viewBox="0 0 760 600" role="img" aria-label="Inverter sizing flowchart. Start from the load list. Check 1, continuous: running watts of loads that can run together times 1.25, compared with the inverter's watt rating at site temperature, not VA and not the 25 degree headline. Check 2, highlighted, surge: running watts plus the largest motor's starting extra, compared with the inverter's surge watts for the motor's start time. If either fails, choose a bigger inverter or soft-start the motor. Then check the battery voltage and DC current." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="600" fill="#EEF3FA" rx="18"/>
<text x="40" y="48" fill="#0F1B2D" font-size="22" font-weight="800">Size on watts and surge, not on VA</text>
<g stroke="#0F1B2D" stroke-width="3" fill="#fff"><rect x="40" y="72" width="460" height="70" rx="14"/><rect x="40" y="170" width="460" height="110" rx="14"/><rect x="40" y="462" width="460" height="100" rx="14"/></g>
<rect x="40" y="308" width="460" height="126" rx="14" fill="#FFB020" stroke="#0F1B2D" stroke-width="3"/>
<g stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" fill="none"><path d="M270 142 V166"/><path d="M270 280 V304"/><path d="M270 434 V458"/><path d="M500 225 H548"/><path d="M500 371 H548"/></g>
<g fill="#0F1B2D"><path d="M262 160 L270 170 L278 160Z"/><path d="M262 298 L270 308 L278 298Z"/><path d="M262 452 L270 462 L278 452Z"/><path d="M544 217 L556 225 L544 233Z"/><path d="M544 363 L556 371 L544 379Z"/></g>
<g fill="#0F1B2D"><text x="64" y="104" font-size="18" font-weight="800">Load list</text><text x="64" y="128" font-size="15">Running W of loads that run together</text>
<text x="64" y="202" font-size="18" font-weight="800">1. Continuous</text><text x="64" y="228" font-size="15">Running W × 1.25 ≤ inverter W</text><text x="64" y="250" font-size="15">at site temperature</text><text x="64" y="270" font-size="13">(W, not VA; not the 25 °C headline)</text>
<text x="64" y="340" font-size="18" font-weight="800">2. Surge</text><text x="64" y="366" font-size="15" font-weight="700">Running W + largest motor's start</text><text x="64" y="388" font-size="15" font-weight="700">≤ inverter surge W</text><text x="64" y="412" font-size="15">for as long as the motor takes to start</text>
<text x="64" y="494" font-size="18" font-weight="800">3. Battery side</text><text x="64" y="520" font-size="15">DC A = W ÷ (V × efficiency)</text><text x="64" y="544" font-size="15">Above ~2 kW: 48 V</text></g>
<rect x="560" y="180" width="160" height="90" rx="14" fill="#9CC2FF" stroke="#0F1B2D" stroke-width="3"/>
<rect x="560" y="326" width="160" height="90" rx="14" fill="#9CC2FF" stroke="#0F1B2D" stroke-width="3"/>
<g fill="#0F1B2D" text-anchor="middle"><text x="640" y="212" font-size="15" font-weight="800">Fails?</text><text x="640" y="234" font-size="14">Bigger inverter</text><text x="640" y="254" font-size="14">or fewer loads</text>
<text x="640" y="358" font-size="15" font-weight="800">Fails?</text><text x="640" y="380" font-size="14">Soft-start the motor</text><text x="640" y="400" font-size="14">or stagger starts</text></g>
</svg><figcaption>Continuous rating decides whether the inverter runs the house; surge rating decides whether it starts the fridge and the pump.</figcaption></figure>

An off-grid or hybrid inverter is the only source of power for the backed-up circuits when the grid is gone. If it's too small, it shuts down on overload; if it can't handle surge, it shuts down every time a motor starts, which usually looks like "the inverter trips when the fridge kicks in".

The method needs the two totals from a [home load list](/guides/solar/home-load-list-solar-watts-hours-daily-kwh-surge/): **running watts** and **worst-case surge watts**. Daily energy (Wh) doesn't size the inverter; it sizes the battery and panels.

## Check 1: continuous rating

<pre class="fx">Inverter W (at site temperature) ≥ running W × 1.25

running W = loads that can run at the same time
1.25      = design margin (practice, not a code rule)</pre>

Three details decide whether the check is honest.

**Watts, not VA.** Inverters are sold by VA. The W rating is what matters for real loads.

| Model | VA | W at 25 °C | Power factor |
|---|---|---|---|
| Must PV18-2024 VPM | 2000 VA | 2000 W | 1.0 |
| Voltronic Axpert VM II 2500-24 | 2500 VA | 2500 W | 1.0 |
| Victron MultiPlus-II 48/3000 | 3000 VA | 2400 W | 0.8 |
| Victron MultiPlus-II 48/5000 | 5000 VA | 4000 W | 0.8 |

**Temperature.** The headline rating is usually at 25 °C. Victron's MultiPlus-II tables show the drop:

| Victron MultiPlus-II | 25 °C | 40 °C | 65 °C |
|---|---|---|---|
| 48/3000 | 2400 W | 2200 W | 1700 W |
| 48/5000 | 4000 W | 3700 W | 3000 W |

Use the rating at the temperature where the inverter will actually be installed: a loft, a garage in Dubai in August, a sunny wall. IEC TS 62257-9-7 (now replaced by IEC TS 62257-350) tells designers to use the manufacturer's power-temperature curves for exactly this reason.

**Which loads run together.** Not every load at once. A kettle and a microwave rarely run at the same time on a backup system; the fridge, lights, fans and router do. This is the same diversity idea as [connected load vs maximum demand](/guides/electrical/connected-load-vs-maximum-demand/), applied to a small system.

## Check 2: surge

<pre class="fx">Surge needed = running W + (motor start W − motor run W)

Motor start W: datasheet, or measured with an inrush clamp
Planning value for a small fridge or pump: about 3 × run W</pre>

Induction motors pull a large current until they're up to speed. Schneider's installation guide gives about **7.5 × rated current** for a direct-on-line start, and 4 × with a soft starter or drive. Small household compressors and pumps vary, so measure or ask the manufacturer.

The surge rating is only useful with a **time**. Compare:

| Inverter | Surge or peak | Time stated |
|---|---|---|
| Deye SUN-5K-SG03LP1 | 2 × rated (10 kW) | 10 s |
| Victron MultiPlus-II 48/5000 | 9000 W | not stated on the spec page |
| Must PV18-2024 VPM | 4000 VA | not stated |
| Voltronic Axpert VM II 2500-24 | 5000 VA | not stated |

A pump that takes a second to start needs that surge for a second. Where the datasheet gives no time, ask the manufacturer, or test the real motor on the real inverter before handover.

**Stagger, don't oversize.** If two motors could start together (fridge and pump), the surge calculation adds both. A time delay on the pump, or a KNX rule that blocks the pump while the fridge is starting, often saves a size of inverter.

## Check 3: the battery side

<pre class="fx">DC current ≈ AC W ÷ (battery V × inverter efficiency)

2000 W on 24 V, 90 %:  2000 ÷ (24 × 0.9) ≈ 93 A
2000 W on 48 V, 90 %:  2000 ÷ (48 × 0.9) ≈ 46 A
Surge 3250 W on 24 V:  3250 ÷ (24 × 0.9) ≈ 150 A</pre>

The battery, its BMS, the DC fuse and the cables must carry those currents, including the surge. Above about 1.5–2 kW, a 24 V or 48 V battery keeps them manageable; see [home battery voltage](/guides/solar/home-battery-voltage-12v-24v-48v-high-voltage/).

## Worked examples

### 1. Apartment: essentials on a small hybrid

Running 249 W, worst surge 549 W (fridge start). With margin: 249 × 1.25 = 311 W. Any home inverter covers this. Here the inverter is chosen by the PV and battery it must work with, and by whether the client later wants to add circuits.

### 2. Two-storey house: off-grid essentials with a pump

From the load list: running 1,448 W, worst surge 3,248 W (pump and fridge starting together), plant room up to 40 °C.

<pre class="fx">Continuous: 1,448 × 1.25 = 1,810 W at 40 °C
Surge:      3,248 W for about 1 s (pump start)</pre>

| Option | W at site | Surge | Verdict |
|---|---|---|---|
| Must PV18-2024 VPM (24 V) | 2000 W (no 40 °C value given) | 4000 VA, time not stated | Passes on paper; ask Must for 40 °C rating and surge time |
| Victron MultiPlus-II 48/3000 | 2200 W at 40 °C | 5500 W peak | Passes, with room for one more circuit |
| Same loads, pump on a soft starter or delayed | 1,810 W | about 1,750 W | Almost any 2 kW unit |

### 3. Villa in the Gulf: hybrid with a backup output

A 5 kW hybrid (Deye SUN-5K: 5000 W, 10 kW for 10 s) on an essential-loads board with lights, fridges, network, KNX, a booster pump and **one** inverter split AC for a bedroom. Running about 3.2 kW, × 1.25 = 4.0 kW: fits. The other split units, the pool pump and the water heaters stay on the grid side, or are switched off by KNX when the house is running on battery (see the [essential-loads board](/guides/electrical/essential-loads-board-solar-battery-backup-knx-load-shedding/)).

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 62109-1 Ed. 2.0 (2026) and IEC 62109-2:2011: inverter safety. IEC 61683:1999: how inverter efficiency is measured. IEC TS 62257-350 (2025): criteria for selecting and sizing off-grid inverters, including load growth. No percentage margin is set. |
| **UK** | MCS MIS 3012:2025 covers battery systems with backup or island mode (off-grid is out of scope) and requires power conversion equipment to be used within its ratings (3.5.30), read with the IET Code of Practice for Electrical Energy Storage Systems. Grid side: EREC G98 for up to 16 A per phase (3.68 kW single-phase), G99 above. Sizing margin: not specified. |
| **EU** | EN 62109-1/-2 for the inverter. National grid-connection rules for the export side. Backup sizing: not specified. |
| **GCC** | DEWA DRRG Standards v3.0 cover grid-connected inverters; no backup or off-grid sizing rule found. Abu Dhabi, KAHRAMAA, SEC: not specified; check with the local authority. |
| **US** | NEC 2023 Article 710 (stand-alone systems): capacity may be below the calculated load but must supply the largest single utilization equipment (710.15(A), check the edition's text); 706.16(F) applies 710.15 to storage in stand-alone mode. Article 690 covers the PV side. |
| **Bangladesh** | IDCOL technical standard (2020): inverter efficiency at least 85 % at rated load, pure sine or modified square wave. No surge or sizing rule found. |

## In a KNX smart home

- **Block, delay, shed.** KNX can stop two motors starting together: a logic rule delays the pump while the fridge or AC compressor is starting, and blocks heavy loads while the system is on battery.
- **Watch the inverter's load.** Most hybrid inverters publish output power over Modbus. The KNX server can read it and switch off non-essential channels in steps before the inverter reaches overload.
- **Power the bus first.** The KNX power supply, IP router and server must be on the inverter's output. If they aren't, the load shedding stops working exactly when it's needed.
- **LED inrush.** Many LED drivers switching at once can trip an inverter's fast overload protection. Scenes that switch whole floors should stagger channels by a few hundred milliseconds.

## Common mistakes

- Comparing VA on one datasheet with W on another.
- Using the 25 °C rating for an inverter in a hot plant room.
- Sizing on the daily kWh instead of the running watts.
- Ignoring surge, then blaming the inverter when the pump trips it.
- Trusting a peak rating that has no duration next to it.
- A 2 kW inverter on 12 V: over 180 A of DC current.
- Putting the whole house on the backup output "because the inverter is big enough", without a battery and PV to match.

## Designer's checklist

<ul class="check">
<li>Load list done: running W and worst-case surge W.</li>
<li>Continuous W at site temperature ≥ running W × 1.25.</li>
<li>W compared, not VA.</li>
<li>Surge rating and its duration cover the largest motor start.</li>
<li>Motor starts staggered or soft-started where possible.</li>
<li>Battery voltage chosen; DC current, fuse and cables checked at surge.</li>
<li>Inverter location ventilated; derating applied.</li>
<li>KNX PSU and network on the inverter output; load shedding defined.</li>
</ul>

## How I handle this on a remote project

The inverter is chosen in the BOQ phase with two brand options, each checked against the load list at the site's summer temperature. The datasheet lines I used (W at temperature, surge and time) are written next to the choice, so the client and the electrician can see why. At commissioning, the electrician starts the pump and the fridge together on battery while I watch the inverter's load over remote access.

Related: [home load list](/guides/solar/home-load-list-solar-watts-hours-daily-kwh-surge/), [grid-tie vs hybrid layout](/guides/solar/grid-tie-vs-hybrid-solar-layout/) and [how to size a home battery](/guides/solar/how-to-size-home-battery-backup-hours/).
