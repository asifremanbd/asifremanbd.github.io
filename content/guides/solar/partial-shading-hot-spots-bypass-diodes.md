---
title: "Partial Shading, Hot-Spots and Bypass Diodes: Why One Shaded Cell Matters"
slug: "partial-shading-hot-spots-bypass-diodes"
date: 2026-12-10T09:02:00+06:00
lastmod: 2026-12-10
label: "shading"
description: "How a small shadow pulls down a solar string, why shaded cells become hot-spots, and how bypass diodes, layout and MPPT limit the damage."
image: "/social/2026-12-10-partial-shading-hot-spots-bypass-diodes/banner.jpg"
tags: ["partial shading solar", "solar hot spot", "bypass diode", "half-cut cells shading", "global MPPT", "IEC 61215 hot-spot test", "solar panel thermography"]
answer: "Cells in a panel are in series, so **one shaded cell limits the current of its whole group**, and the rest of the group forces current through it. The shaded cell then works like a resistor and can heat above **150 °C**: a **hot-spot**. **Bypass diodes**, usually three per panel, give the current a path around a shaded group, so the panel loses about a third of its voltage instead of most of its power. Good design avoids the shade in the first place; diodes, global MPPT and module-level electronics only limit the loss."
takeaways:
  - "Series cells share one current. A shaded cell limits its whole group, and with no diode, the whole string."
  - "Most modules have 3 bypass diodes, each across one third of the cells. A conducting diode drops that third (about 10–13 V) instead of the whole string's current."
  - "A shaded cell is driven into reverse and dissipates power as heat. Hot-spots above 150 °C melt encapsulant and crack glass."
  - "Half-cut modules in portrait keep about half their power when the bottom half is shaded; full-cell modules can drop to almost zero."
  - "Partial shade makes several peaks on the P-V curve. Use an inverter with global MPPT scanning, or the string can sit on the wrong peak."
  - "A shorted bypass diode cuts module Voc by about a third, which shows in the string Voc test. An open diode is invisible until it causes a hot-spot."
  - "Fix shade at design: survey trees, chimneys, vents, aerials and weather stations; then clean bird droppings promptly."
faq:
  - q: "Why does a small shadow reduce solar output so much?"
    a: "The cells in a module, and the modules in a string, are in series and must carry the same current. A shaded cell can only pass the current its reduced light allows, so it throttles everything in series with it until a bypass diode conducts around it. A leaf over one cell can therefore cost far more than its share of the area."
  - q: "What is a hot-spot on a solar panel?"
    a: "A cell that is much hotter than its neighbours, usually because it is shaded, cracked or mismatched. The rest of its group drives current through it in reverse, and it dissipates that power as heat. Research by Fraunhofer CSP measured partly shaded cells well above 150 °C and even above 200 °C. LONGi's maintenance manual treats a difference of 30 °C or more between cells as a hot-spot."
  - q: "How many bypass diodes does a solar panel have?"
    a: "Usually three, in the junction box. In a 60-cell module each covers 20 cells; in a 72-cell module, 24. Half-cut modules (120, 108 or 144 half-cells) still use three, each covering one third of the module, with the top and bottom halves in parallel."
  - q: "Do bypass diodes increase power?"
    a: "No. They are protection. They let the current go around a shaded group so the rest of the module and string keep working, and they limit the reverse voltage on the shaded cell. A conducting diode actually wastes a little power as heat: about 0.4 V times the string current for a Schottky diode."
  - q: "How do I know if a bypass diode has failed?"
    a: "A shorted diode permanently removes its third of the module, so the module's Voc drops by about a third and the string's Voc reads lower than expected in the commissioning or periodic string test. An open diode is hidden in normal operation and shows up only in a partial-shade I-V trace, a diode test or as a hot-spot on a thermal image. The open diode is the dangerous failure."
  - q: "Should I install optimisers or microinverters for shade?"
    a: "Where shade is unavoidable and changes during the day (trees, chimneys, dormers), module-level electronics recover energy that a string inverter can't. On a mostly clear roof, a string inverter with global MPPT scanning often gets close, and some inverter makers argue optimisers add their own losses. Compare with a shading simulation, not a rule of thumb."
  - q: "Is landscape or portrait better for row shading?"
    a: "For a shadow along the bottom edge, a landscape module usually loses one diode section (about a third). A half-cut module in portrait keeps about half its power because the upper half carries on. A full-cell module in portrait can lose almost everything, because the shadow touches every diode section."
sources:
  - "IEC 61215-2:2021 (edition 2.0), Terrestrial PV modules – Design qualification and type approval – Part 2: Test procedures: MQT 09 hot-spot endurance test; MQT 18 bypass diode testing (18.1 thermal, 18.2 functionality)."
  - "IEC 61730-2:2023 (edition 3.0), PV module safety qualification – Part 2: Requirements for testing: MST 07 bypass diode functionality, MST 22 hot-spot endurance, MST 25 bypass diode thermal test, MST 26 reverse current overload."
  - "IEC 62790:2020 (edition 2.0), Junction boxes for photovoltaic modules – Safety requirements and tests. IEC 62979:2017, Photovoltaic modules – Bypass diode – Thermal runaway test."
  - "IEC 62446-1:2016+AMD1:2018, PV systems – Testing, documentation and maintenance: string open-circuit voltage test (6.4), string short-circuit current (6.5.2), I-V curve test (7.2.2). IEC TS 62446-3:2017, outdoor infrared thermography of PV modules and plants (classes of abnormalities, 7.3.2)."
  - "Fraunhofer CSP / EPJ Photovoltaics (2026), reverse-bias behaviour of PV cells: breakdown voltage about −14 V (Al-BSF), −22 to −24 V (PERC), −30 V (HJT), −39 to −49 V (TOPCon); partly shaded cells above 150 °C, even above 200 °C, with risk of encapsulant melting, glass breakage and fire."
  - "PVEducation.org, 'Bypass diodes': maximum of about 15 cells per bypass diode for older silicon cells without damage."
  - "Fronius white paper, 'Impact of shading on a PV system' (2025): 60-cell module with 3 substrings of 20 cells; active bypass diode about 0.6 V; local vs global MPP; Dynamic Peak Manager scans the curve; half-cell module in portrait with lower half shaded keeps about 50 %."
  - "GSES, 'How do half-cut solar cells work while shaded?': 360 W example, lower half shaded in portrait, standard module 0 W vs half-cut about 180 W."
  - "SMA ShadeFix (formerly OptiTrac Global Peak) global MPP search. Texas Instruments SM74611 smart bypass diode datasheet (about 26 mV average forward drop at 8 A vs about 0.4 V for a Schottky)."
  - "LONGi PV module maintenance manual V2.0: cell temperature difference ≥ 30 °C treated as a hot-spot; spot-clean bird droppings with water and a soft brush; water pressure ≤ 0.7 MPa; clean at low irradiance."
  - "PV-Tech, 'PV bypass diode faults: current testing and scope for future test development': shorted diode costs about one third of module Voc; open-circuit diode hidden in normal operation and a hot-spot risk."
  - "NFPA 70, NEC 2023, 690.12 rapid shutdown (30 V outside / 80 V inside the array boundary within 30 s); UL 3741."
---

## Inside a panel: three groups, three diodes

<figure class="dg"><svg viewBox="0 0 760 500" role="img" aria-label="A solar module drawn as three groups of cells in series, each with a bypass diode in the junction box. One cell in the middle group is shaded. The string current flows through the top and bottom groups but goes around the middle group through its bypass diode, so the module loses about one third of its voltage." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="500" fill="#EEF3FA" rx="18"/>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round">
<rect x="60" y="60" width="380" height="96" rx="10" fill="#9CC2FF"/>
<rect x="60" y="186" width="380" height="96" rx="10" fill="#fff"/>
<rect x="60" y="312" width="380" height="96" rx="10" fill="#9CC2FF"/>
</g>
<g stroke="#0F1B2D" stroke-width="1.5" opacity=".45" fill="none">
<path d="M120 60 V156 M180 60 V156 M240 60 V156 M300 60 V156 M360 60 V156 M60 108 H440"/>
<path d="M120 186 V282 M180 186 V282 M240 186 V282 M300 186 V282 M360 186 V282 M60 234 H440"/>
<path d="M120 312 V408 M180 312 V408 M240 312 V408 M300 312 V408 M360 312 V408 M60 360 H440"/>
</g>
<rect x="240" y="186" width="60" height="48" fill="#0F1B2D" opacity=".75"/>
<path d="M232 176 C250 150 290 150 308 176" stroke="#0F1B2D" stroke-width="3" fill="none"/>
<g stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" fill="none">
<path d="M440 108 H540"/><path d="M440 234 H540"/><path d="M440 360 H540"/>
<path d="M540 80 V430"/>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round">
<path d="M528 160 H552 L540 140 Z" fill="#fff"/><path d="M528 140 H552"/>
<path d="M528 300 H552 L540 280 Z" fill="#FFB020"/><path d="M528 280 H552"/>
<path d="M528 412 H552 L540 392 Z" fill="#fff"/><path d="M528 392 H552"/>
</g>
<path d="M455 248 C500 250 520 270 525 290 M555 290 C560 270 580 250 600 246" stroke="#FFB020" stroke-width="6" stroke-linecap="round" fill="none"/>
<path d="M470 254 L455 248 L468 238" stroke="#FFB020" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<g fill="#0F1B2D" font-size="15">
<text x="70" y="44" font-weight="800" font-size="17">Module (cells in series)</text>
<text x="472" y="44" font-weight="800" font-size="17">Junction box</text>
<text x="250" y="140" text-anchor="middle">group 1: working</text>
<text x="250" y="268" text-anchor="middle" font-weight="800">group 2: one cell shaded</text>
<text x="250" y="392" text-anchor="middle">group 3: working</text>
<text x="300" y="168" font-size="13">leaf / dropping / shadow</text>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round">
<rect x="580" y="96" width="150" height="120" rx="14" fill="#fff"/>
<rect x="580" y="300" width="150" height="130" rx="14" fill="#fff"/>
</g>
<g fill="#0F1B2D" font-size="14">
<text x="594" y="124" font-weight="800">Without diode</text>
<text x="594" y="148">string current</text>
<text x="594" y="168">drops to the</text>
<text x="594" y="188">shaded cell's</text>
<text x="594" y="208">level: hot-spot</text>
<text x="594" y="328" font-weight="800">With diode</text>
<text x="594" y="352">current goes</text>
<text x="594" y="372">around group 2</text>
<text x="594" y="392">module loses</text>
<text x="594" y="412">≈ ⅓ of voltage</text>
</g>
<text x="380" y="470" fill="#0F1B2D" font-size="14" text-anchor="middle">The diode is protection, not extra power: it trades one third of the voltage for keeping the current.</text>
</svg><figcaption>Each bypass diode sits across one third of the cells. When a cell in its group is shaded, the diode carries the string current around the whole group.</figcaption></figure>

## What partial shading actually does

A crystalline silicon cell makes about 0.6 V and a current proportional to the light on it. A module strings 54 to 72 cells (or 108 to 144 half-cells) in series to reach a useful voltage, and a home system strings ten or more modules in series again (see [series vs parallel solar panels](/guides/solar/series-vs-parallel-solar-panels/)).

Series means **one current**. When one cell is shaded, it can only pass the current its reduced light produces. Two things can then happen:

1. **The whole string slows to the shaded cell's current.** Every other cell's output is wasted. A leaf on one cell of one module can cut a string's output by more than half.
2. **The other cells push current through the shaded cell anyway**, driving it into reverse bias. It stops generating and starts **dissipating** power, like a resistor carrying the full string current.

Which one happens depends on where the inverter sets the operating point, and that's where bypass diodes come in.

### Hot-spots

The power a reverse-biased cell dissipates is the reverse voltage across it times the current through it. With nothing to limit that voltage, a cell can be driven to breakdown and concentrate tens of watts in a few square centimetres. Research at Fraunhofer CSP measured partly shaded cells **well above 150 °C and even above 200 °C**, hot enough to melt encapsulant and solder, crack glass and, in the worst case, start a fire.

Hot-spots also come from cracked cells, poor solder joints and long-term soiling. Bird droppings are a classic cause: a small opaque patch that stays put for weeks.

### Bypass diodes

A bypass diode is connected in reverse across a group of cells. In normal operation it is reverse-biased and does nothing. When a cell in its group is shaded and the group's voltage goes negative, the diode conducts and carries the string current **around the whole group**.

- The group's voltage is lost (about a third of the module), but the **current is kept** for the rest of the string.
- The reverse voltage on the shaded cell is limited to roughly the voltage of the other cells in its group, which caps the hot-spot power.
- Most modules use **three diodes**: 20 cells per diode in a 60-cell module, 24 in a 72-cell module. PVEducation gives about 15 cells per diode as the limit for older cells; modern PERC and TOPCon cells have higher reverse breakdown voltages (about −22 V and −39 V or more), which makes 20–24 workable.
- Diodes are usually **Schottky** types (about 0.4 V forward drop). Some modules use "smart" MOSFET bypass devices that drop only tens of millivolts and run much cooler.

### Several peaks on the power curve

With a group bypassed, the string's power–voltage curve develops **more than one peak**. A simple MPPT that only climbs the nearest hill can sit on a local peak while a higher one is available. Fronius' example: a 20-module string with one module group shaded delivered **1800 W** at the local peak and **5894 W** at the global one. Inverters with **global MPPT scanning** (Fronius Dynamic Peak Manager, SMA ShadeFix and similar) sweep the whole curve every few minutes.

### Half-cut cells and orientation

Half-cut modules split the module into a top and a bottom half, connected in parallel within each diode group. If the **bottom half** is shaded in **portrait** (row shading, a parapet shadow, snow sliding down), the top half carries on and the module keeps about **50 %**. In GSES' 360 W example, a standard module dropped to 0 W while a half-cut module gave about 180 W. More on what half-cut cells do and don't change: [half-cut cell solar panels](/guides/solar/half-cut-cell-solar-panels/). In **landscape**, a bottom-edge shadow usually covers one diode group, so the module loses about a third either way.

## How to estimate and limit the loss

1. **Survey the shade first.** Trees (and their growth), chimneys, vents, dormers, satellite dishes, aerials, parapets, water tanks and the KNX weather station mast. Use a sun-path tool or a 3D model (PVsyst, HelioScope, SketchUp with a solar plug-in).
2. **Keep panels out of predictable shade.** Leave a cell-free gap around the shadow of a chimney at the design sun angles rather than squeezing in one more panel. For flat roofs see [row spacing](/guides/solar/solar-panel-row-spacing/).
3. **Group by shade.** Put panels that shade at the same time in the same string, and strings with different shade on different MPPTs.
4. **Choose the module and orientation.** Half-cut modules in portrait tolerate bottom-edge shade best.
5. **Choose the inverter.** Global MPPT scanning as a minimum; optimisers or microinverters where shade is unavoidable and moves across the array.
6. **Plan cleaning.** Spot-clean bird droppings early; LONGi recommends water and a soft brush at low irradiance, never metal tools or high-pressure jets.

## Worked examples

Module: **430 W half-cut, 108 half-cells, 3 bypass diodes** (Vmp 31.88 V, Imp 13.49 A). String: 10 modules, Vmp 318.8 V.

**1. One diode group bypassed (a leaf on one cell).**

<div class="fx">Lost voltage ≈ 31.88 ÷ 3 = 10.6 V  →  string Vmp ≈ 308 V
Power ≈ 308 × 13.49 = 4.16 kW instead of 4.30 kW  →  about 3 % loss
Heat in the conducting diode ≈ 0.4 V × 13.49 A ≈ 5.4 W</div>

**2. Same leaf, no bypass diode** (or an open diode). If the shaded half-cell can pass only 25 % of its normal current, the string current is held near that level:

<div class="fx">String power ≈ 4.30 kW × 25 % ≈ 1.1 kW  →  about 75 % loss</div>

Or the inverter keeps the current up and the shaded cell is driven hard into reverse: the hot-spot case.

**3. How hot can the shaded cell get, with the diode working?** Each diode group is two parallel halves of 18 half-cells in series. With one half-cell shaded in one half, its 17 neighbours (at about 31.88 ÷ 54 ≈ 0.59 V each) plus the diode drop set the reverse voltage:

<div class="fx">Reverse voltage ≈ 17 × 0.59 + 0.4 ≈ 10.4 V
Current through that half ≈ Imp ÷ 2 ≈ 6.7 A
Dissipated in one half-cell ≈ 10.4 × 6.7 ≈ 70 W (upper bound)</div>

That's a rough upper bound, but it shows why a stuck bird dropping can leave a burn mark even on a module with healthy diodes, and why the diode groups are kept to around 20 cells.

**4. Spotting a shorted diode at the periodic test.** Expected string Voc on a cool morning: 10 × 38.5 V ≈ 385 V. The meter reads about **372 V**, roughly one third of a module low. Measure module by module: the module reading about 25.7 V instead of 38.5 V has a shorted diode.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | Module design: IEC 61215-2:2021 (MQT 09 hot-spot endurance, MQT 18 bypass diode tests) and IEC 61730-2:2023 (MST 07, 22, 25, 26). Junction boxes: IEC 62790:2020. Diode thermal runaway: IEC 62979:2017. System testing: IEC 62446-1 (string Voc and Isc tests, I-V curves) and IEC TS 62446-3 (infrared thermography). |
| **UK** | BS 7671:2018+A4:2026 Section 712 and the IET Code of Practice for Grid-connected Solar PV for installation and testing; MCS MIS 3002 for the shade assessment in the yield estimate. No specific shading limit. |
| **EU** | Modules to EN IEC 61215 / EN IEC 61730; HD 60364-7-712. No shading limit; yield estimates often use PVGIS with a horizon file. |
| **GCC** | Modules must be on the utility's approved equipment list (for example DEWA), which relies on IEC 61215 / 61730 certification. Shading and cleaning requirements: check with the local authority; dust and bird soiling make a cleaning plan essential. |
| **US** | Modules listed to UL 61730 (with IEC 61215 performance testing). NEC 2023 690.12 rapid shutdown has made module-level electronics, which also handle shading, the usual choice on dwellings. |
| **Bangladesh** | Not specified in BNBC 2020. Follow the IEC module and testing standards; check with the local authority. |

## In a KNX smart home

- **Roof equipment casts shadows.** A KNX weather station, Wi-Fi or LTE antenna, satellite dish or CCTV mast on the roof is a shading object. Place it north of the array (in the northern hemisphere) or check its shadow at the design sun angles.
- **The reverse matters too.** Keep the weather station out of the panels' shadow, or its light and wind readings mislead blind and surplus logic.
- **Use the data.** With per-MPPT or per-module data read into KNX from the inverter (Modbus TCP or the optimiser platform's API), a simple logic comparing today's yield with the expected yield for the irradiance can flag soiling or a new shade source and remind the owner to book cleaning.
- **Thermal check at handover.** On larger villa systems, ask for an infrared scan under good irradiance as part of commissioning. It catches hot-spots and open diodes that no voltage test will show.

## Common mistakes

- Squeezing one more panel next to a chimney or vent and losing more than it gains every afternoon.
- Ignoring tree growth: today's clear roof is shaded in five years.
- Mixing shaded and unshaded panels on one MPPT with no global MPPT scan.
- Treating bypass diodes as a fix for designed-in shade.
- Assuming a working string Voc means healthy diodes (an open diode doesn't show).
- Letting bird droppings sit for weeks.
- Fitting a KNX weather station or antenna where it shades the array.

## Designer's checklist

<ul class="check">
<li>Shade survey done: obstacles, trees with growth allowance, roof equipment, neighbouring buildings.</li>
<li>Shadows checked at the design sun angles (winter mornings and afternoons).</li>
<li>Panels kept out of predictable shade; strings grouped by shade pattern.</li>
<li>Module type and orientation chosen for the shade expected (half-cut portrait for bottom-edge shade).</li>
<li>Inverter with global MPPT; MLPE where shade is unavoidable and moving.</li>
<li>Commissioning: string Voc and Isc per IEC 62446-1 compared with expected values; thermal scan where justified.</li>
<li>Cleaning plan and access agreed with the owner.</li>
<li>Monitoring set up to flag yield drops (KNX logic or the inverter platform).</li>
</ul>

## How I handle this on a remote project

The master blueprint starts with a shade study from the drawings, photos and a 3D model, then fixes the array layout, string grouping and the choice between a string inverter and module-level electronics, with the expected loss for each option. The roof drawing marks keep-out zones around obstacles, and commissioning includes string tests against the expected values. Related: [solar panel datasheet explained](/guides/solar/solar-panel-datasheet-explained/) and [best tilt and azimuth](/guides/solar/best-tilt-azimuth-home-solar-panels/).
