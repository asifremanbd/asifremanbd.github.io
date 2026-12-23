---
title: "Essential-Loads Board: Which Home Circuits to Back Up with Solar and Battery (KNX Load Shedding)"
slug: "essential-loads-board-solar-battery-backup-knx-load-shedding"
date: 2026-12-23T09:00:00+06:00
lastmod: 2026-12-23
label: "essential-loads board"
description: "Which circuits go on a battery backup board, which stay on the grid, island-mode earthing and isolation, and how KNX sheds load when the grid fails."
image: "/social/2026-12-23-essential-loads-board-solar-battery-backup-knx-load-shedding/banner.jpg"
tags: ["essential loads board", "backup loads panel", "critical loads panel", "battery backup circuits", "island mode", "island mode earthing", "BS 7671 Chapter 82", "IEC 60364-8-82", "NEC 702.4", "KNX load shedding"]
answer: "An essential-loads board is a separate board fed from the inverter's **backup output**, so only chosen circuits stay on when the grid fails. Put on it what the house can't do without and what the battery can carry: **lighting, fridge and freezer, network and KNX, security, boiler controls, pumps and a few sockets**. Keep **EV chargers, electric showers, ovens, water heaters and most air conditioning** on the grid side. In island mode the installation must be **disconnected from the grid on all live conductors** and given **its own neutral-earth reference** (IEC 60364-8-82, BS 7671 Chapter 82)."
takeaways:
  - "Split the board: essential circuits on the inverter's backup output, the rest on the grid side."
  - "Essential = can't do without + small enough for the battery. Big heat loads stay off."
  - "The essential board's running load must fit the inverter's backup rating, with surge."
  - "Island mode: disconnect line AND neutral from the grid before the inverter runs the house."
  - "Island mode needs its own N-E bond (UK: a consumer earth electrode too)."
  - "The KNX power supply, IP router and server belong on the essential board."
  - "KNX sheds non-essential channels in steps when the grid is lost or the battery is low."
  - "Check RCDs still work in island mode: test them on battery at commissioning."
faq:
  - q: "What should go on a battery backup (essential loads) board?"
    a: "Lighting, the fridge and freezer, the router and network, the KNX power supply and server, alarm, CCTV and intercom, heating controls and the boiler's pump, water booster or sump pumps, medical equipment, and a few sockets for phones and laptops. Enphase, for example, tells users to give the Wi-Fi router and modem top priority."
  - q: "What should not go on the backup board?"
    a: "Large heat and charging loads that would empty the battery in an hour: EV chargers, electric showers, instant and storage water heaters, ovens and hobs, tumble dryers, and most air conditioning. A dryer alone can draw 5 kW or more. Keep them on the grid side or behind a KNX interlock."
  - q: "Why not back up the whole house?"
    a: "You can, if the inverter, battery and PV are sized for it, and some systems (Tesla's whole-home backup, for example) are designed that way. Usually a whole-home backup still needs load management, because the inverter's backup rating is smaller than the house's maximum demand. NEC 702.4 accepts either a source that can supply the full load or an energy management system that limits it."
  - q: "What is island-mode earthing?"
    a: "When the grid is disconnected, the house loses the supplier's neutral-earth link. The inverter or a separate relay must connect neutral to earth locally so that faults still trip the protection. The IET Code of Practice for EESS says the supplier's link must not be relied on, that a consumer earth electrode is required in the UK, and that the island arrangement is TN-S."
  - q: "Does the neutral have to be switched?"
    a: "Yes for the grid connection. IET guidance on BS 7671 says all live conductors, line and neutral, must be disconnected from the grid for island mode, and the device must be suitable for isolation. On Victron MultiPlus-II the internal ground relay connects output neutral to chassis only when no AC input is present."
  - q: "How does KNX do load shedding?"
    a: "A grid-lost or low-battery signal reaches KNX (an inverter dry-contact relay into a binary input, or the inverter's Modbus data via a gateway or server). Logic then switches off non-essential channels in steps. ABB's EQmatic, for example, sheds in eight levels through KNX energy actuators; SMA's Sunny Island has a relay that controls a load-shedding contactor by state of charge."
  - q: "Does an essential-loads board need an RCD?"
    a: "The same rules apply as on the grid: in most countries, socket and bathroom circuits need 30 mA protection. Check that the RCDs still see a fault path in island mode, which is why the local N-E bond matters, and test them with the house on battery during commissioning."
sources:
  - "IEC 60364-8-82:2022 (Ed. 1.0) and Amd 1:2026, [preview of consolidated Ed. 1.1](https://cdn.standards.iteh.ai/samples/iec/iec-60364-8-82-2022/fec737b6357147dca734286656989d2a/iec-60364-8-82-2022-amd1-2026-csv.pdf): 82.3 island mode definitions, 82.8.2 Table 1 earthing in connected and island mode, Annex D.5 switching device for islanding."
  - "Schneider Electric, Electrical Installation Guide: [Types of prosumer installation according to IEC 60364-8-82](https://www.electrical-installation.org/enwiki/Types_of_Prosumer_electrical_installation_according_to_IEC_60364-8-82): switching device for islanding, local neutral-earth link, grid-forming source in island mode."
  - "HD 60364-5-551:2010, [sample](https://cdn.standards.iteh.ai/samples/22113/fffa52024b5d40efab9a7fc35c17e01c/SIST-HD-60364-5-551-2010.pdf): 551.6.1 no parallel operation with the public supply (interlock, transferable key, break-before-make changeover), 551.6.2 RCD positioning."
  - "IET Wiring Matters 110 (July 2026), [Automatic disconnection of supply for island mode prosumer electrical installations](https://electrical.theiet.org/wiring-matters/years/2026/110-july-2026/automatic-disconnection-of-supply-for-island-mode-prosumer-electrical-installations/): SDFI suitable for isolation (BS 7671 Regulation 826.1.1.5), system-referencing link only when disconnected from the grid, 826.7."
  - "IET Wiring Matters 84 (March 2021), [Island mode earthing arrangements](https://electrical.theiet.org/wiring-matters/years/2021/84-march-2021/island-mode-earthing-arrangements-new-guidance-in-the-second-edition-of-the-iet-code-of-practice-on-electrical-energy-storage-systems/): line and neutral disconnected, N-E bond relay, consumer earth electrode, island TN-S, PME conditions still apply."
  - "Victron Energy, [MultiPlus-II 230 V manual, installation](https://www.victronenergy.com/media/pg/MultiPlus-II_230V/en/installation.html): ground relay, AC-out-2 disconnected on battery operation; [technical specifications](https://victronenergy.com/media/pg/MultiPlus-II_230V/en/technical-specifications-mp-ii-230v.html): 48/5000 4000 W at 25 °C."
  - "Sungrow, [SH3.0–6.0RS datasheet](https://uk.sungrowpower.com/upload/file/20241022/EN_DS_SH3.0RS_SH3.6RS_SH4.0RS_SH5.0RS_SH6.0RS_Datasheet.pdf): backup output, switch time to emergency mode under 10 ms."
  - "Tesla, [Powerwall 3 Owner's Manual](https://service.tesla.com/docs/Public/Energy/Powerwall/Powerwall-3-Owners-Manual-NA-EN/GUID-49E1A269-2EBC-4C2C-8AA1-44A08704065C.html): whole-home vs partial-home backup."
  - "Enphase, [Sunlight Backup user guide](https://enphase.com/homeowners/sunlight-backup-user-guide): router and modem highest priority. EnergySage, [What are critical load panels](https://www.energysage.com/energy-storage/what-are-critical-load-panels/)."
  - "NC Office of State Fire Marshal, [NEC 2023 Articles 702, 705, 706, 710](https://ncosfm.gov/electrical/articles-702-705-706-710-optional-standby-systems-stand-alone-systems-energy-storage-systems/open): 702.4(A)(2)(a) full load automatically connected. Schneider, [NEC 702.4 capacity explained](https://blog.se.com/homes/2025/07/07/2023-national-electrical-code-explained-learning-more-about-the-capacity-requirements-for-optional-standby-systems-nec-section-702-4/): (b) energy management system, 750.30."
  - "KNX Association / ABB, [Energy management with ABB EQmatic QA/S](https://production.knx.org/wAssets/img/smart-energy-summit/articles/en/03_Energy-Management-with-ABB-EQmatic-Energy-Analyzer-QAS-KNX.pdf): load shedding in eight levels via KNX energy actuators."
  - "SMA, [Sunny Island multifunction relay: load shedding](https://manuals.sma.de/SI-13/en-US/1414897291.html)."
  - "DEWA, [DRRG Standards v3.0](https://dewa.gov.ae/-/media/Files/Customer/DRRG_Standards_2023_V3.ashx) (anti-islanding interface protection). SREDA, [Net Metering Guidelines 2018](https://rise.esmap.org/data/files/library/bangladesh/Renewable%20Energy/Bangladesh_NET%20METERING%20GUIDELINES_2018.pdf), 4.3.4(i) and 4.3.10."
---

## The layout on one page

<figure class="dg"><svg viewBox="0 0 760 620" role="img" aria-label="Single-line diagram of a split board. The grid supply and meter feed a main switch. One branch feeds the non-essential board on the grid side: EV charger, shower, oven, water heater, most air conditioning. The other branch feeds the hybrid inverter's grid input. The inverter, with the battery and PV, feeds the essential-loads board from its backup output. Highlighted: in island mode the grid is disconnected on line and neutral and a local neutral-earth bond is made. A KNX block takes a grid-lost and battery-level signal and switches off non-essential channels in steps." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="620" fill="#EEF3FA" rx="18"/>
<text x="40" y="48" fill="#0F1B2D" font-size="22" font-weight="800">Two boards, one changeover point</text>
<g stroke="#0F1B2D" stroke-width="3" fill="#fff"><rect x="40" y="76" width="180" height="70" rx="14"/><rect x="290" y="76" width="180" height="70" rx="14"/><rect x="40" y="214" width="300" height="150" rx="14"/><rect x="420" y="410" width="300" height="170" rx="14"/></g>
<rect x="420" y="190" width="300" height="140" rx="14" fill="#9CC2FF" stroke="#0F1B2D" stroke-width="3"/>
<rect x="40" y="410" width="300" height="170" rx="14" fill="#FFB020" stroke="#0F1B2D" stroke-width="3"/>
<g stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" fill="none"><path d="M220 111 H286"/><path d="M380 146 V170 H190 V210"/><path d="M380 170 H570 V186"/><path d="M570 330 V406"/></g>
<g fill="#0F1B2D"><path d="M282 103 L292 111 L282 119Z"/><path d="M182 206 L190 216 L198 206Z"/><path d="M562 182 L570 192 L578 182Z"/><path d="M562 402 L570 412 L578 402Z"/></g>
<g fill="#0F1B2D"><text x="64" y="108" font-size="18" font-weight="800">Grid + meter</text><text x="64" y="130" font-size="14">supplier's cut-out</text>
<text x="314" y="108" font-size="18" font-weight="800">Main switch</text><text x="314" y="130" font-size="14">+ main protection</text>
<text x="64" y="246" font-size="17" font-weight="800">Non-essential board</text><text x="64" y="270" font-size="14">grid side, off in a power cut</text><text x="64" y="300" font-size="14">EV charger · electric shower</text><text x="64" y="322" font-size="14">oven, hob · water heater</text><text x="64" y="344" font-size="14">most air conditioning</text>
<text x="444" y="222" font-size="17" font-weight="800">Hybrid inverter</text><text x="444" y="246" font-size="14">+ battery + PV</text><text x="444" y="276" font-size="14">Grid input → backup output</text><text x="444" y="300" font-size="14">transfer in ms</text>
<text x="444" y="442" font-size="17" font-weight="800">Essential-loads board</text><text x="444" y="468" font-size="14">lighting · fridge, freezer</text><text x="444" y="490" font-size="14">router, KNX PSU, server</text><text x="444" y="512" font-size="14">alarm, CCTV, intercom</text><text x="444" y="534" font-size="14">boiler controls · pumps</text><text x="444" y="556" font-size="14">a few sockets</text>
<text x="64" y="442" font-size="17" font-weight="800">Island mode, the critical bit</text><text x="64" y="470" font-size="14" font-weight="700">Grid disconnected: line AND neutral</text><text x="64" y="494" font-size="14" font-weight="700">Local N-E bond made (relay)</text><text x="64" y="518" font-size="14">UK: consumer earth electrode</text><text x="64" y="542" font-size="14">RCDs tested on battery</text><text x="64" y="566" font-size="13">IEC 60364-8-82 · BS 7671 Ch. 82</text></g>
<text x="40" y="606" fill="#0F1B2D" font-size="13">KNX: grid-lost / low-SoC signal → switch off non-essential channels in steps</text>
</svg><figcaption>The inverter and changeover are usually one product; the earthing and isolation duties in island mode stay the designer's job.</figcaption></figure>

When the grid fails, a home with solar and a battery doesn't automatically keep its lights on. A grid-tied inverter stops (anti-islanding), and even a hybrid inverter can only power what is wired to its backup output, up to its backup rating. The essential-loads board, also called a backup or critical-loads board, is how you choose what that is.

For a homeowner, this is a list of what still works in a power cut. For an electrician, it's a consumer-unit split, a changeover with island-mode earthing, and a load that must fit the inverter. For a KNX designer, it's also a load-shedding plan.

## Essential, non-essential, or managed

Sort every circuit in the [load list](/guides/solar/home-load-list-solar-watts-hours-daily-kwh-surge/) into three groups:

| Group | Typical circuits | Why |
|---|---|---|
| **Essential** (backup board) | Lighting; fridge and freezer; router, ONT, network switch; KNX power supply, IP router, server; alarm, CCTV, intercom; boiler or heat-pump controls and circulator; water booster, sump or well pump; medical equipment; a few sockets for phones and laptops | Small, needed in every outage, or needed for safety |
| **Managed** (backup board, KNX can switch off) | One air conditioner or heat pump; one cooking circuit (microwave); washing machine; selected sockets | Useful on a long outage, but only if the battery allows |
| **Non-essential** (grid side) | EV charger; electric shower; immersion and instant water heaters; oven and hob; tumble dryer; other air conditioning; pool and spa | Would empty the battery in an hour or exceed the inverter |

Two tests decide each circuit: **does the household need it in a power cut**, and **can the inverter and battery carry it**. Enphase tells users to give the Wi-Fi router top priority; EnergySage's critical-loads examples are the fridge, some lights, phone chargers, medical equipment and the router, and it notes a dryer alone can draw 5 kW or more.

## Sizing the essential board

<pre class="fx">Running W of essential + managed loads × 1.25 ≤ inverter backup W
Running W + largest motor start              ≤ inverter backup surge
Essential Wh over the outage                 ≤ usable battery Wh</pre>

The inverter checks are in [inverter sizing](/guides/solar/solar-inverter-size-continuous-load-surge/); the energy check is in [battery sizing for backup hours](/guides/solar/how-to-size-home-battery-backup-hours/). If the essential list doesn't fit, move circuits to "managed" and let KNX switch them off when needed, before buying a bigger inverter.

## The changeover and island-mode earthing

This is the part that is a wiring-regulation issue, not a preference.

1. **No parallel with a dead grid.** The house must be disconnected from the grid before the inverter supplies it, so it can't feed back into a network that line workers think is dead (HD 60364-5-551 551.6.1; ESQCR in the UK; anti-islanding in every grid code).
2. **All live conductors.** IET guidance on BS 7671 says line **and neutral** are disconnected from the grid for island mode, with a device suitable for isolation (BS 7671 Regulation 826.1.1.5, the switching device for islanding).
3. **A new neutral-earth reference.** On a TN-C-S (PME) supply, the supplier's neutral-earth link goes with the grid. The installation needs a local N-E bond, made only while islanded. Victron's MultiPlus-II does it with an internal ground relay that connects output neutral to chassis when no AC input is present. The IET Code of Practice for EESS adds, for the UK, a **consumer earth electrode** (island earthing TN-S, electrode resistance no more than 200 Ω) and says the N-E bond closes immediately after the live contacts open.
4. **Protection still has to work.** A fault on the essential board in island mode must still trip its MCB or RCD within the disconnection time, from the inverter's limited fault current. BS 7671 826.7 allows an alternative verification method in island mode; HD 60364-5-551 551.6.2 asks that RCDs are positioned to avoid incorrect operation.

Most hybrid inverters and backup gateways (Victron, Sungrow, Tesla and others) contain the transfer switch. The designer still has to check that its neutral switching and N-E relay suit the earthing system of the house, and draw it.

### Transfer time

Sungrow's SH-RS series quotes **under 10 ms** to emergency mode. Lights and most electronics ride through; a desktop PC may not. If a server or network must never drop, give it a small UPS on the essential board.

## Worked examples

### 1. Apartment: essentials only

Lights, fridge, router, KNX and a laptop socket: about 250 W running, 2 kWh a day. A small hybrid with a 5 kWh battery runs these through an evening outage with plenty left. The essential board is a four-way enclosure next to the main consumer unit, fed from the inverter's backup port.

### 2. Two-storey house in the UK: split consumer unit

Victron MultiPlus-II 48/5000 (4000 W at 25 °C). AC-out-1 feeds the essential board: lighting, fridge-freezer, boiler and controls, network and KNX, two socket circuits. AC-out-2 is disconnected automatically on battery operation, which makes it a natural feed for a "grid only" managed circuit (the washing machine). Shower, oven and EV charger stay on the grid side. TN-C-S supply: the Multi's ground relay provides the island N-E bond, and a consumer earth electrode is added for island mode.

### 3. Villa in the Gulf: managed cooling

Cooling is most of the house's electricity, so it can't all be backed up. The essential board carries lighting, fridges, network, KNX, security, booster pumps and **one** inverter split unit in the master bedroom on a managed circuit. KNX logic: grid lost → switch off the managed washing and cooking circuits; battery below 50 % → switch off the bedroom AC; below 30 % → lighting to essential groups only.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 60364-8-82:2022 (+Amd 1:2026): prosumer installations; island mode (82.3), earthing in connected and island mode (82.8.2, Table 1), switching device for islanding and system-referencing switching (Annex D.5). IEC 60364-5-55 / HD 60364-5-551: no parallel operation (551.6.1), RCD positioning (551.6.2). |
| **UK** | BS 7671:2018+A4:2026, Chapter 82 (826.1.1.5 SDFI suitable for isolation; 826.7 island-mode verification) and Section 551. IET Code of Practice for EESS (island-mode earthing guidance since the 2nd edition; 3rd edition 2024): N-E bond relay, consumer earth electrode, TN-S in island mode, PME conditions still apply. ESQCR Regulation 21. |
| **EU** | HD 60364-5-551 (551.6). Prosumer and island-mode rules follow IEC 60364-8-82 where adopted nationally: check the national standard. |
| **GCC** | DEWA DRRG Standards v3.0: anti-islanding interface protection for grid-connected systems. Home island-mode earthing and changeover: not specified in the documents checked (DEWA, Abu Dhabi DoE self-supply policy); check with the local authority. |
| **US** | NEC 2023 Article 702 (optional standby): 702.4(A)(2)(a) automatic transfer needs a source able to supply the full load connected, or (b) an energy management system limiting it (Article 750). Partial-home backup panels are the usual way to meet (a). Article 710 for stand-alone systems. |
| **Bangladesh** | SREDA Net Metering Guidelines 2018: the PV plant must not energise the grid during an outage and must disconnect within one second (4.3.4(i)); manual lockable switch (4.3.10). BNBC 2020 rules on backup changeover: not verified, check with the local authority. |

## In a KNX smart home

- **Bus on backup.** The KNX power supply, IP router or interface, logic server and visualisation go on the essential board. Without them there's no load shedding, no lighting control and no alarms in a power cut.
- **Signal in.** Get a "grid lost" signal into KNX: an inverter's programmable dry-contact relay into a binary input is the simplest and most robust. Battery state of charge and inverter load can come over Modbus to a KNX server or gateway. SMA's Sunny Island relay can drive a load-shedding contactor directly by state of charge.
- **Shed in steps.** Managed circuits on KNX switch or energy actuators (ABB's EQmatic, for example, sheds in eight levels). Typical order: water heating and cooking, then extra cooling, then decorative lighting.
- **Actuator behaviour.** Set each actuator's behaviour on bus voltage failure and recovery deliberately. A shed channel must not switch back on by itself when the bus restarts.
- **Restore slowly.** When the grid returns, bring managed circuits back in stages so motors and compressors don't all start together.

## Common mistakes

- Putting the KNX power supply on the non-essential side.
- Backing up the electric shower or EV charger "because they're on the same board".
- Changeover that switches line but not neutral.
- No N-E bond in island mode: RCDs and MCBs may not clear a fault.
- Essential board sized by connected load instead of what can run together.
- Fridge, pump and AC all restarting at once when the grid returns.
- Shared neutrals between essential and non-essential circuits after the split.
- Never testing the house on battery before handover.

## Designer's checklist

<ul class="check">
<li>Every circuit sorted: essential, managed or non-essential.</li>
<li>Essential + managed running W × 1.25 within the inverter's backup rating; surge checked.</li>
<li>Battery covers the essential energy for the outage the client expects.</li>
<li>Changeover disconnects line and neutral; device suitable for isolation.</li>
<li>Island N-E bond confirmed (and earth electrode where required).</li>
<li>Fault protection verified in island mode; RCDs tested on battery.</li>
<li>No shared neutrals across the split.</li>
<li>KNX PSU, IP router and server on the essential board.</li>
<li>Grid-lost and SoC signals into KNX; shedding steps and restore delays programmed.</li>
<li>Drawings label which board each circuit is on.</li>
</ul>

## How I handle this on a remote project

The circuit split is decided in the master blueprint, from the load list, before any board is ordered. The per-floor drawings show each circuit's board and its shedding step, and the single-line shows the changeover and island earthing for the electrician. At commissioning we switch off the grid, watch the shedding steps run in ETS and the visualisation, and test the RCDs on battery.

Related: [grid-tie vs hybrid solar layout](/guides/solar/grid-tie-vs-hybrid-solar-layout/), [MCB vs RCCB vs RCBO](/guides/electrical/mcb-vs-rccb-vs-rcbo/) and [connected load vs maximum demand](/guides/electrical/connected-load-vs-maximum-demand/).
