---
title: "How to Make a Home Load List for Solar: Watts, Hours, Daily kWh and Surge"
slug: "home-load-list-solar-watts-hours-daily-kwh-surge"
date: 2026-12-23T09:02:00+06:00
lastmod: 2026-12-23
label: "home load list"
description: "Build a solar load list for your home: watts × hours = daily Wh, fridge from its energy label, standby loads, motor surge, and the two totals the design needs."
image: "/social/2026-12-23-home-load-list-solar-watts-hours-daily-kwh-surge/banner.jpg"
tags: ["solar load list", "load calculation for solar", "daily kWh", "watts times hours", "fridge kWh per day", "surge power", "starting current", "standby power", "off-grid sizing", "IEC TS 62257-200"]
answer: "A load list is one row per appliance: **watts × quantity × hours per day = Wh per day**, plus a **surge** column for anything with a motor. It gives the two numbers every solar design starts from: **daily energy (Wh)**, which sizes the panels and battery, and **peak and surge power (W)**, which size the inverter. Take the fridge from its energy label (kWh per year ÷ 365), not from watts × 24 h, and check the list against a meter or the electricity bill."
takeaways:
  - "One row per load: W × quantity × hours/day = Wh/day."
  - "Two totals: daily energy (panels, battery) and peak + surge power (inverter)."
  - "Fridge: energy label kWh/year ÷ 365. Not W × 24 h: the compressor cycles."
  - "Always-on loads (router, KNX, alarm) run 24 h. They add up."
  - "Motors (fridge, pump) start at several times their running watts. Resistive loads don't."
  - "Hours are averages: four fans for 8 h is not the same as four fans all day."
  - "Add inverter losses (10–15 %) before sizing the battery and panels."
  - "Check the list against a plug-in meter, the smart meter or the bill."
faq:
  - q: "How do I calculate daily kWh for an appliance?"
    a: "Watts × hours used per day ÷ 1000. The US Department of Energy gives exactly this formula. For example, a 1500 W kettle used for 0.1 h (6 minutes) a day uses 0.15 kWh. Multiply by the number of identical appliances, then add all rows."
  - q: "How do I find the fridge's daily energy?"
    a: "From the energy label: annual energy consumption in kWh per year (EU Regulation 2019/2016, also used in the UK). Divide by 365. A Bosch KGN39NWEKG fridge-freezer is rated 234 kWh/year, so 0.64 kWh per day. Watts × 24 h would overstate it because the compressor cycles on and off."
  - q: "What is surge power and which loads have it?"
    a: "The short peak when a load starts. Induction motors (fridge and freezer compressors, water pumps, older air conditioners) draw several times their running current for a fraction of a second to a few seconds. Schneider's installation guide quotes about 7.5 × rated current for a direct-on-line motor start. Heaters, kettles and lamps have little or none, but many LED drivers have a very short inrush spike that matters when lots of them switch together."
  - q: "Should I put standby power in the load list?"
    a: "Yes, as its own rows running 24 h. EU rules limit a product's standby to 0.5 W (0.8 W with a display), but routers, network switches, KNX power supplies, alarms and cameras are always on, not in standby, and together often use more per day than the lighting."
  - q: "How much margin should I add?"
    a: "Add the inverter's conversion losses for AC loads (Victron suggests about 10–15 %), then apply the battery and system factors in the PV and battery sizing step. A rough 25–30 % total allowance is common at the planning stage, but it's a design practice, not a code requirement."
  - q: "How can I check my load list is realistic?"
    a: "Compare it with measured data: a plug-in energy monitor for single appliances, the smart meter's in-home display (switch everything off except essentials, then add appliances one by one), or the electricity bill's kWh for the month ÷ 30."
  - q: "Is there a standard for load assessment?"
    a: "For off-grid systems, IEC TS 62257-200 (2026, System selection and design) makes the load assessment a design step in its own right (Clause 7). There is no wiring-regulation clause that tells you how to fill in a load list; BS 7671, the NEC and BNBC deal with maximum demand for cables and protection, which is a different calculation."
sources:
  - "US Department of Energy, Energy Saver: [Estimating appliance and home electronic energy use](https://www.energy.gov/node/365749): (wattage × hours used per day) ÷ 1000 = daily kWh; refrigerators cycle; usage monitors for 120 V plug-in devices."
  - "Commission Delegated Regulation (EU) [2019/2016](https://legislation.gov.uk/eur/2019/2016/annex/III/adopted), Annex III: refrigerating appliance label shows annual energy consumption in kWh/annum."
  - "Bosch, [KGN39NWEKG product data sheet](https://media3.bsh-group.com/Documents/eudatasheet/en-GB/KGN39NWEKG.pdf): energy class E, 234 kWh/annum."
  - "European Commission, [Standby and networked standby (Regulation (EU) 2023/826)](https://energy-efficient-products.ec.europa.eu/product-list/standby-networked-standby-and-mode_en): 0.5 W standby, 0.8 W with display; networked standby limits from 2027."
  - "Schneider Electric, Electrical Installation Guide: [Induction motors](https://www.electrical-installation.org/enwiki/Induction_motors): starting current about 7.5 In direct-on-line, 4 In with a soft starter or drive; first peak 12–15 In."
  - "Mean Well, [LED driver inrush current and MCB selection](https://www.meanwell.com/es/newsInfo.aspx?c=5&i=765): HLP-80H 70 A inrush for a few microseconds; 30 drivers on a 16 A type C MCB."
  - "IEC TS 62257-200 Ed. 1 (2026), Renewable energy off-grid systems – System selection and design, [BSI listing](https://knowledge.bsigroup.com/products/renewable-energy-off-grid-systems-part-200-system-selection-and-design/standard): Clause 7 load assessment. IEC TS 62257-2:2015, [IEC webstore](https://webstore.iec.ch/publication/23917)."
  - "Victron Energy, [How to size an RV solar system](https://www.victronenergy.com/knowledge-articles/2026/5/4/how-to-size-rv-solar-system) (May 2026): daily Wh as W × hours, about 10–15 % extra for inverter losses."
  - "SMA, [Off-grid system planning example](https://manuals.sma.de/OffGridSystem-PL/en-US/1969426187.html): annual load, 0.9 efficiency factor, days of autonomy."
  - "Citizens Advice, [Using the energy monitor for your smart meter](https://www.citizensadvice.org.uk/consumer/energy/energy-supply/your-energy-meter/using-the-energy-monitor-for-your-smart-meter/)."
  - "The Peninsula, [ACs consume up to 70 % of electricity in houses: Kahramaa](https://thepeninsulaqatar.com/article/04/07/2017/ACs-consume-up-to-70-of-electricity-in-houses-Kahramaa) (July 2017)."
  - "IEEFA, [Household space cooling energy demand in Bangladesh](https://ieefa.org/sites/default/files/2026-11/Household%20space%20cooling%20energy%20demand%20in%20Bangladesh.pdf) (November 2026), citing SREDA's Energy Efficiency and Conservation Master Plan (2016)."
---

## The load list on one page

<figure class="dg"><svg viewBox="0 0 760 560" role="img" aria-label="How a load list works. Each row: watts times quantity times hours per day gives watt-hours per day, and a surge column for motors. The rows add up to two totals. Total daily energy in watt-hours sizes the PV array and the battery. Total running watts plus motor surge, highlighted, sizes the inverter." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="560" fill="#EEF3FA" rx="18"/>
<text x="40" y="48" fill="#0F1B2D" font-size="22" font-weight="800">One row per load, two totals</text>
<rect x="40" y="72" width="680" height="214" rx="14" fill="#fff" stroke="#0F1B2D" stroke-width="3"/>
<rect x="40" y="72" width="680" height="44" rx="14" fill="#9CC2FF" stroke="#0F1B2D" stroke-width="3"/>
<g fill="#0F1B2D" font-size="15" font-weight="800"><text x="60" y="100">Load</text><text x="230" y="100">W</text><text x="300" y="100">Qty</text><text x="370" y="100">h/day</text><text x="460" y="100">Wh/day</text><text x="590" y="100">Surge W</text></g>
<g fill="#0F1B2D" font-size="15"><text x="60" y="146">LED lights</text><text x="230" y="146">9</text><text x="300" y="146">12</text><text x="370" y="146">5</text><text x="460" y="146">540</text><text x="590" y="146">108</text>
<text x="60" y="180">Fridge-freezer</text><text x="230" y="180">150</text><text x="300" y="180">1</text><text x="370" y="180">label</text><text x="460" y="180">641</text><text x="590" y="180">450</text>
<text x="60" y="214">Router + ONT</text><text x="230" y="214">15</text><text x="300" y="214">1</text><text x="370" y="214">24</text><text x="460" y="214">360</text><text x="590" y="214">15</text>
<text x="60" y="248">Water pump</text><text x="230" y="248">750</text><text x="300" y="248">1</text><text x="370" y="248">0.25</text><text x="460" y="248">188</text><text x="590" y="248">2,250</text>
<text x="60" y="274" font-size="13">…one row for every load</text></g>
<g stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" fill="none"><path d="M220 290 V330 H200 V350"/><path d="M500 290 V330 H540 V350"/></g>
<g fill="#0F1B2D"><path d="M192 346 L200 358 L208 346Z"/><path d="M532 346 L540 358 L548 346Z"/></g>
<rect x="40" y="362" width="320" height="150" rx="14" fill="#fff" stroke="#0F1B2D" stroke-width="3"/>
<rect x="400" y="362" width="320" height="150" rx="14" fill="#FFB020" stroke="#0F1B2D" stroke-width="3"/>
<g fill="#0F1B2D"><text x="64" y="398" font-size="18" font-weight="800">Daily energy</text><text x="64" y="426" font-size="15">Σ Wh/day (+ losses)</text><text x="64" y="462" font-size="15" font-weight="700">→ PV array (kWp)</text><text x="64" y="486" font-size="15" font-weight="700">→ battery (kWh)</text>
<text x="424" y="398" font-size="18" font-weight="800">Peak and surge power</text><text x="424" y="426" font-size="15">Σ running W + motor starts</text><text x="424" y="462" font-size="15" font-weight="700">→ inverter continuous W</text><text x="424" y="486" font-size="15" font-weight="700">→ inverter surge W</text></g>
</svg><figcaption>Energy and power are different totals. Panels and battery follow the Wh column; the inverter follows the W and surge columns.</figcaption></figure>

Every solar design, grid-tied, hybrid or off-grid, starts from the same table. Get it wrong and everything after it is wrong in the same direction: too many panels, a battery that runs flat at 3 a.m., or an inverter that shuts down every time the pump starts.

For a homeowner, the load list is the one part of the design you can do yourself, because you know how the house is used. For an electrician, it's the record of what the customer asked for, and the thing to point at when they later plug in an electric heater and wonder why the battery is empty.

## The columns

| Column | What to write | Where it comes from |
|---|---|---|
| Load | Each appliance or group of identical ones | Walk through the house room by room |
| Watts (W) | Running power of one unit | Rating plate, datasheet or a plug-in meter |
| Quantity | How many | Count |
| Hours per day | Average daily use | The household's routine; seasonal if it changes |
| Wh per day | W × quantity × hours | Calculated |
| Surge factor | 1 for most; several × for motors | Datasheet, or measured with an inrush clamp meter |
| Surge W | W × quantity × surge factor | Calculated |

The US Department of Energy formula is the whole method:

<pre class="fx">Wh per day = W × quantity × hours per day
kWh per day = Wh per day ÷ 1000

Example: kettle 1500 W × 0.1 h = 150 Wh = 0.15 kWh</pre>

## Getting the hours right

The hours column is where most load lists go wrong, in both directions.

- **Averages, not maximums.** Four ceiling fans that each run 8 h on a summer day are 4 × 8 h, but if two run all night and two only in the evening, write that.
- **Seasons.** In the Gulf, Kahramaa has said air conditioners use **60–70 %** of a home's electricity. A summer and a winter list can differ by a factor of three. Size for the season the system must cover.
- **Cycling loads.** A fridge's compressor runs only part of the time. Don't write 150 W × 24 h = 3.6 kWh. Use the energy label instead (next section).
- **Short, heavy loads.** A water pump that runs 15 minutes a day is 0.25 h. Its energy is small; its surge is not.

## The fridge: use the energy label

Since 2021 the EU and UK label for fridges and freezers (Regulation 2019/2016) shows the **annual energy consumption in kWh per year**. That figure already includes the compressor cycling.

<pre class="fx">Fridge Wh per day = label kWh per year ÷ 365 × 1000

Bosch KGN39NWEKG: 234 kWh/year ÷ 365 = 0.64 kWh/day
Same fridge as 150 W × 24 h:         3.6 kWh/day</pre>

The label is measured in a test room; a fridge in a hot kitchen, opened often, uses more. In a hot climate, add a margin or measure it for a week with a plug-in meter.

## Always-on loads

These are easy to forget because nobody switches them on:

- Wi-Fi router, fibre ONT, network switch, access points
- KNX power supplies, IP router or interface, visualisation server
- Alarm panel, CCTV recorder and cameras, video intercom
- Fridge and freezer (already counted from the label)
- Devices left in standby: TV, set-top box, audio

The EU Ecodesign rules (Regulation 2023/826) cap a product's **standby** at 0.5 W, or 0.8 W with a display. Network equipment and KNX are not in standby: they're working. A small smart home's always-on load of 20–40 W is 0.5–1 kWh a day, often more than the lighting.

## The surge column

Surge is the short peak when a load starts.

| Load type | Surge | Typical examples |
|---|---|---|
| Resistive | None to speak of | Kettle, heater, iron, incandescent lamp |
| Electronic (SMPS, LED drivers) | Very short inrush spike | Laptop charger, TV, LED lighting |
| Induction motor, direct start | Several × running for up to a few seconds | Fridge compressor, water pump, fixed-speed AC, washing machine motor |
| Motor with soft start or drive | Close to running power | Inverter fridge, inverter AC, variable-speed pump |

Schneider's installation guide puts a direct-on-line motor start at about **7.5 × rated current** (4 × with a soft starter), with a first peak even higher. For small single-phase appliances, take the figure from the datasheet or measure it with a clamp meter that has an inrush function. Where nothing is available, 3 × running watts is a common planning value for a fridge and a small pump. Treat it as an estimate to confirm, not a rule.

LED drivers are a different problem. Mean Well's HLP-80H has a 70 A inrush that lasts a few microseconds; Mean Well's own test tripped a 16 A type C breaker with 36 drivers switched together. That's a breaker and inverter-start issue for big lighting circuits, not an energy issue.

## Worked examples

### 1. Apartment: backup for essentials

| Load | W | Qty | h/day | Wh/day | Surge W |
|---|---|---|---|---|---|
| LED lights | 9 | 8 | 5 | 360 | 72 |
| Fridge-freezer (label 234 kWh/yr) | 150 | 1 | label | 641 | 450 |
| Router + ONT | 15 | 1 | 24 | 360 | 15 |
| Laptop | 65 | 1 | 6 | 390 | 65 |
| KNX PSU + IP router | 10 | 1 | 24 | 240 | 10 |
| **Total** | **249 W running** | | | **1,991 Wh** | |

Worst surge: everything running while the fridge starts: 249 − 150 + 450 = **549 W**.

### 2. Two-storey house: off-grid essentials with a pump

| Load | W | Qty | h/day | Wh/day | Surge W |
|---|---|---|---|---|---|
| LED lights | 9 | 12 | 5 | 540 | 108 |
| Ceiling fans | 60 | 4 | 8 | 1,920 | 240 |
| Fridge-freezer | 150 | 1 | label | 641 | 450 |
| Router + ONT | 15 | 1 | 24 | 360 | 15 |
| Laptop | 65 | 1 | 6 | 390 | 65 |
| TV | 100 | 1 | 4 | 400 | 100 |
| Water pump 0.75 kW | 750 | 1 | 0.25 | 188 | 2,250 |
| KNX, alarm, intercom | 20 | 1 | 24 | 480 | 20 |
| **Total** | **1,448 W running** | | | **4,919 Wh** | |

<pre class="fx">Daily energy at the AC side:     4,919 Wh
+ 12 % inverter losses:          ≈ 5,510 Wh at the battery

Worst surge (all running, pump and fridge start together):
1,448 + (2,250 − 750) + (450 − 150) = 3,248 W</pre>

These two totals, 5.5 kWh a day and 1.45 kW running with 3.25 kW surge, go straight into the [inverter sizing](/guides/solar/solar-inverter-size-continuous-load-surge/), [PV sizing](/guides/solar/pv-sizing-daily-kwh-to-kwp-performance-ratio/) and [battery sizing](/guides/solar/how-to-size-home-battery-backup-hours/) steps.

### 3. Villa in the Gulf: the AC decision

Add five 2-ton split units at roughly 2 kW each running 10 h in summer and the daily total jumps by about 100 kWh: twenty times the house above. The load list makes the real decision visible: either the system covers cooling (a very large array and battery) or the AC stays on the grid and the backup covers everything else. That split is the [essential-loads board](/guides/electrical/essential-loads-board-solar-battery-backup-knx-load-shedding/).

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC TS 62257-200 (2026), System selection and design: load assessment is Clause 7, a separate design step for off-grid systems. IEC TS 62257-2:2015 covers moving from energy demand to a type of system. No IEC 60364 rule on how to compile a solar load list. |
| **UK** | Not specified in BS 7671 (its maximum-demand guidance is for cables and protection). Fridge and appliance figures from the energy label (Regulation 2019/2016 as retained in GB). The smart meter's in-home display shows daily kWh. |
| **EU** | Energy label (EU) 2019/2016 for fridges and freezers; Ecodesign standby limits (EU) 2023/826. |
| **GCC** | No load-list rule found for DEWA, Abu Dhabi, KAHRAMAA or SEC: check with the local authority. Kahramaa: AC is 60–70 % of home use. |
| **US** | DOE Energy Saver formula. NEC Article 220 is for load calculations of feeders and services, not daily energy. |
| **Bangladesh** | Not specified. SREDA's 2016 master plan put household AC at 12.7 % of household electricity in FY2013-14 (as cited by IEEFA, 2026); the share is rising. |

## In a KNX smart home

- **The smart home is a load.** KNX power supplies, IP routers, the visualisation server and the network are always on. Put them in the list as 24 h rows.
- **Measure instead of guessing.** KNX energy actuators with current detection, or a Modbus energy meter read by the KNX server, give real hours of use per circuit after a month. Re-run the load list with those numbers before extending the system.
- **Know which circuits carry the motors.** A pump or a fixed-speed AC on a KNX actuator channel is also the circuit to block or delay during battery operation, so two motors never start together.

## Common mistakes

- Fridge as W × 24 h: four to six times too high.
- Forgetting always-on loads: router, KNX, CCTV, alarm.
- Summer and winter on one list.
- Adding every load's surge together as if every motor started at the same moment, or the opposite: ignoring surge entirely.
- Using the plug rating (13 A, 3 kW) instead of the appliance's real watts.
- No margin for inverter losses before sizing the battery.
- Never checking the list against the bill or a meter.

## Designer's checklist

<ul class="check">
<li>Every room walked; every fixed and plug-in load listed.</li>
<li>Watts from rating plates or datasheets, not guesses.</li>
<li>Hours agreed with the household, per season if needed.</li>
<li>Fridges and freezers from the energy label (kWh/year ÷ 365).</li>
<li>Always-on loads at 24 h, including KNX and network.</li>
<li>Surge factor for every motor; soft-start loads noted.</li>
<li>Totals: daily Wh, running W, worst-case surge W.</li>
<li>Inverter losses added before PV and battery sizing.</li>
<li>List cross-checked against a meter, smart meter or bill.</li>
</ul>

## How I handle this on a remote project

The load list is the first document in the master blueprint. I send the client a pre-filled template with the house's circuits, they fill in the hours, and I check the totals against their last twelve months of bills. The same list later becomes the KNX load-shedding priority table, so it's written once and used twice.

Related: [PV sizing from daily kWh](/guides/solar/pv-sizing-daily-kwh-to-kwp-performance-ratio/), [connected load vs maximum demand](/guides/electrical/connected-load-vs-maximum-demand/) and [how to size a home battery](/guides/solar/how-to-size-home-battery-backup-hours/).
