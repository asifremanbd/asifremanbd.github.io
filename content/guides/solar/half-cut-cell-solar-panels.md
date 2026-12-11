---
title: "Half-Cut Cell Solar Panels: What They Actually Fix (and What They Don't)"
slug: "half-cut-cell-solar-panels"
date: 2026-12-11T09:01:00+06:00
lastmod: 2026-12-11
label: "modules"
description: "Half-cut cells halve the current in each cell, cutting resistive loss and helping with bottom-edge shade. What that's worth on a home roof, and its limits."
image: "/social/2026-12-11-half-cut-cell-solar-panels/banner.jpg"
tags: ["half-cut cells", "half-cell solar panel", "cell-to-module loss", "solar panel shading portrait", "108 cell module", "bypass diode", "IEC 61215", "solar module datasheet"]
answer: "A half-cut module uses cells laser-cut in two and wires the panel as **two halves in parallel**. Each half-cell carries **half the current**, so resistive loss in the cell ribbons falls to about **a quarter**. Fraunhofer measured a **2–4 % gain** in module power from the same cells, and in portrait a half-cut panel keeps about **half its output** when its bottom half is shaded. It doesn't change the temperature coefficient, the degradation rate or how you size a string. Nearly every mainstream module is now half-cut, so it's a baseline, not a premium feature."
takeaways:
  - "Half-cut = each cell cut in two, panel wired as top and bottom halves in parallel. Same voltage, each half carries half the current."
  - "Resistive loss scales with current squared: half the current, a quarter of the loss in the ribbons (about 3 % → 0.75 % of module power, Fraunhofer CSP)."
  - "Net result: about 2–4 % more module power from the same cells. It's already in the datasheet watts; you don't get it twice."
  - "Shade: in portrait, a shadow along the bottom edge leaves the top half working (about 50 %). A full-cell panel can drop to almost zero."
  - "Read the datasheet right: '108 cells' means 54 half-cells in series × 2 in parallel. Voc and Isc are used for string design exactly as before."
  - "It doesn't fix heat loss, degradation, poor string design or shade on other panels. Compare modules on Wp, coefficients and warranty, not on 'half-cut'."
  - "No standard treats half-cut modules differently: IEC 61215 and IEC 61730 certification applies to every module."
faq:
  - q: "Are half-cut solar panels better?"
    a: "Than the same cells in a full-cell layout, yes: lower resistive loss, a little more power and better behaviour with bottom-edge shade. But almost all mainstream modules sold today are half-cut (the ITRPV roadmap calls half-cells the dominating mainstream for all wafer sizes), so in practice you're comparing half-cut panels with each other. Then cell technology, wattage, temperature coefficient and warranty decide."
  - q: "Do half-cut panels produce more energy in a year?"
    a: "A little more than a full-cell panel built from the same cells. In a Fraunhofer CSP outdoor test, a 4.6 % power gap at STC turned into about 3 % more energy on average, rising to about 6 % at high irradiance. Compared with another panel of the same datasheet wattage, the difference is small and comes mostly from shading behaviour."
  - q: "Why does my panel say 108 or 144 cells?"
    a: "It counts half-cells. A 108-cell module is 54 half-cells in series in each half, with the two halves in parallel. That's why its Voc (about 39–41 V) matches a 54-cell full-cell module, and its Isc (about 14 A) is the sum of the two halves."
  - q: "Do half-cut panels need a different inverter or string design?"
    a: "No. Use the module's Voc, Vmp, Isc and Imp from the datasheet as for any panel: cold Voc against the inverter's maximum voltage and Isc against its input limit. See the string sizing guide."
  - q: "Should half-cut panels be installed in portrait or landscape?"
    a: "It depends on where the shade comes from. For a shadow rising from the bottom edge (row-to-row shading, a parapet, snow sliding down), portrait lets the top half carry on. For shade from a side, landscape can keep two diode sections working. With no predictable shade, choose the orientation that fits the roof and mounting best."
  - q: "Do half-cut cells reduce hot-spots?"
    a: "They help. Each half-cell carries half the current, so a shaded half-cell has less power to dissipate, and an ANU simulation found the maximum hot-spot temperature about 28 °C lower than in a full-cell module. They don't remove the risk: a bird dropping or a cracked cell can still make a hot-spot, so cleaning and thermal checks still matter."
  - q: "What are third-cut and quarter-cut cells?"
    a: "The same idea taken further for the largest wafers (210 mm, G12). Each piece carries even less current. The ITRPV roadmap expects third and quarter cells to take about half of the large-wafer market by 2036; for home-size modules, half cells remain standard."
sources:
  - "Schneider, Hanifi et al. (Fraunhofer CSP), 'Half-cell solar modules: the new standard in PV production?', Photovoltaics International / PV-Tech: halving current cuts resistive tab loss to one quarter (about 3 % to 0.75 %); CTM about 101 % for half cells vs 93 % for full cells; outdoor test, 4.6 % STC power gain gave about 3 % average energy gain (about 6 % at high irradiance); thermal laser separation (TLS) shows no fracture-stress reduction compared with laser scribe and cleave."
  - "Mittag et al. (Fraunhofer ISE), 'Techno-economic analysis of half cell modules', 36th EU PVSEC 2019: CTM power ratio up 2–4 % for half-cell modules; half-cell efficiency 22.04 % vs 22.34 % for the full cell (cutting loss about 0.3 % absolute)."
  - "Münzer et al. (Fraunhofer ISE), 37th EU PVSEC 2020: front-side laser scribing and mechanical cleaving cost about 1.9 % absolute efficiency; TLS showed no measurable loss."
  - "ITRPV International Technology Roadmap for Photovoltaic, 17th edition (2026): half-cells are the dominating mainstream for all wafer sizes; third and quarter cells projected at about 50 % for wafers above M10 by 2036; edge passivation of cut cells used on about 5 % of cells in 2024."
  - "GSES, 'How do half-cut solar cells work while shaded?': 120 half-cell module as six substrings, two halves in parallel, three bypass diodes; 360 W example in portrait with the lower half shaded: full-cell 0 W, half-cut about 180 W; one substring shaded: about the same for both."
  - "ANU Open Research, 'Comparison of half-cell and full-cell module hotspot-induced temperature by simulation': maximum hot-spot temperature about 28 °C lower for the half-cell module."
  - "Jinko Solar JKM440N-54HL4R-V datasheet: 108 cells (54 × 2), Pmax 440 W, Voc 39.38 V, Vmp 32.81 V, Isc 13.86 A, Imp 13.41 A, Pmax coefficient −0.29 %/°C, Voc coefficient −0.25 %/°C, maximum system voltage 1500 V DC, maximum series fuse 25 A."
  - "LONGi Hi-MO X10 LR7-54HVH datasheet (2026): 108 cells (6 × 18), Pmax 505 W, Voc 40.85 V, Isc 15.62 A, 3 bypass diodes, Pmax coefficient −0.26 %/°C."
  - "IEC 61215-1/-2:2021 (design qualification and type approval) and IEC 61730-1/-2:2023 (module safety): apply to all crystalline modules; no half-cell-specific requirement."
  - "MCS 005 version 4.0 (product certification for solar PV modules), mandatory from 1 August 2026: modules certified to BS EN IEC 61215-1, -1-1 and -2:2021."
  - "SREDA, Net Metering Guidelines 2018 (Bangladesh): modules to IEC 61215, IEC 61730 and related standards."
  - "NFPA 70, NEC 2023, 690.4(B): PV modules and equipment to be listed or field labelled for the application (UL 61730 for modules)."
---

## Full-cell vs half-cut in one drawing

<figure class="dg"><svg viewBox="0 0 760 540" role="img" aria-label="Left: a full-cell module, all cells in one series path carrying the full current I, resistive loss I squared R. Right: a half-cut module, split into a top half and a bottom half connected in parallel at a junction box in the middle; each half carries I over 2, so resistive loss per cell falls to one quarter. When the bottom half is shaded in portrait, the top half keeps working at about 50 percent." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="540" fill="#EEF3FA" rx="18"/>
<text x="190" y="44" fill="#0F1B2D" font-size="19" font-weight="800" text-anchor="middle">Full-cell module</text>
<text x="570" y="44" fill="#0F1B2D" font-size="19" font-weight="800" text-anchor="middle">Half-cut module</text>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round">
<rect x="90" y="66" width="200" height="320" rx="10" fill="#9CC2FF"/>
<rect x="470" y="66" width="200" height="150" rx="10" fill="#9CC2FF"/>
<rect x="470" y="236" width="200" height="150" rx="10" fill="#9CC2FF"/>
</g>
<g stroke="#0F1B2D" stroke-width="1.5" opacity=".45" fill="none">
<path d="M90 119 H290 M90 172 H290 M90 226 H290 M90 279 H290 M90 332 H290 M156 66 V386 M223 66 V386"/>
<path d="M470 103 H670 M470 141 H670 M470 178 H670 M536 66 V216 M603 66 V216"/>
<path d="M470 273 H670 M470 311 H670 M470 348 H670 M536 236 V386 M603 236 V386"/>
</g>
<rect x="470" y="300" width="200" height="86" rx="10" fill="#0F1B2D" opacity=".55"/>
<rect x="160" y="372" width="60" height="26" rx="6" fill="#fff" stroke="#0F1B2D" stroke-width="3"/>
<rect x="540" y="213" width="60" height="26" rx="6" fill="#FFB020" stroke="#0F1B2D" stroke-width="3"/>
<g fill="#0F1B2D" font-size="13" font-weight="700" text-anchor="middle">
<text x="190" y="390">J-box</text>
<text x="570" y="231">J-box</text>
</g>
<g stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" fill="none">
<path d="M60 90 V370"/><path d="M50 108 L60 92 L70 108"/>
<path d="M440 90 V200"/><path d="M430 108 L440 92 L450 108"/>
<path d="M440 260 V370"/><path d="M430 278 L440 262 L450 278"/>
</g>
<g fill="#0F1B2D" font-size="16" font-weight="800">
<text x="22" y="240">I</text>
<text x="394" y="150">I/2</text>
<text x="394" y="320">I/2</text>
</g>
<text x="570" y="290" fill="#fff" font-size="14" font-weight="800" text-anchor="middle">shaded half</text>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round">
<rect x="40" y="420" width="300" height="92" rx="14" fill="#fff"/>
<rect x="420" y="420" width="300" height="92" rx="14" fill="#fff"/>
</g>
<g fill="#0F1B2D" font-size="15" text-anchor="middle">
<text x="190" y="450" font-weight="800">Ribbon loss ∝ I² R</text>
<text x="190" y="474">≈ 3 % of module power</text>
<text x="190" y="498">bottom shade in portrait → ≈ 0 %</text>
<text x="570" y="450" font-weight="800">Ribbon loss ∝ (I/2)² R = ¼</text>
<text x="570" y="474">≈ 0.75 % → +2–4 % module power</text>
<text x="570" y="498">bottom shade in portrait → ≈ 50 %</text>
</g>
<rect x="436" y="487" width="268" height="18" rx="4" fill="#FFB020" opacity=".35"/>
</svg><figcaption>Same voltage, half the current in each half. The junction box moves to the middle so the two halves can meet in parallel.</figcaption></figure>

## What "half-cut" means

A standard crystalline cell (182 mm on most current home modules) makes about 0.6–0.7 V and, in full sun, around 13–15 A. A **half-cut** module takes each finished cell, splits it in two with a laser, and builds the panel from the halves.

Cutting a cell in half keeps its voltage and halves its current. To keep the module's current at the usual 13–15 A, the manufacturer wires it as **two halves in parallel**: a top half and a bottom half, each with half-cells in series, meeting at a junction box in the middle of the panel (often split into three small boxes, one per bypass diode). Each of the three bypass diodes protects one third of the panel across both halves, so a half-cut module still has **three diode sections**, each made of two parallel substrings.

### Reading the datasheet

A "108-cell" module is **54 half-cells in series × 2 halves in parallel**. Using the Jinko JKM440N-54HL4R-V:

<div class="fx">Voc 39.38 V ÷ 54 half-cells in series = 0.73 V per half-cell
Isc 13.86 A = two halves × about 6.93 A each
Same voltage as a 54-cell full-cell module, same current at the terminals</div>

So 108-cell modules sit in the same voltage class as old 54-cell modules, 120-cell with 60-cell, 144-cell with 72-cell. String design doesn't change: you use the module's Voc, Vmp, Isc and Imp exactly as before (see [solar panel datasheet explained](/guides/solar/solar-panel-datasheet-explained/)).

## What half-cut cells fix

### 1. Resistive loss in the ribbons

Current from each cell travels along thin copper ribbons or wires to the next cell. Their loss is P = I² × R. Halve the current and the loss in each half-cell's ribbons falls to **a quarter**. Fraunhofer CSP puts the tab loss at about **3 %** of module power for full cells and about **0.75 %** for half cells.

Cutting isn't free. The cut edge loses a little efficiency: Fraunhofer ISE modelled a half-cell at 22.04 % against 22.34 % for the full cell. Thermal laser separation avoids most of the damage, and edge passivation, still on only about 5 % of cells in 2024, will remove more. Net of all that, Fraunhofer ISE found the **cell-to-module (CTM) power ratio 2–4 % higher** for half-cell modules.

### 2. Bottom-edge shade in portrait

In a full-cell panel every diode section runs the full length of the panel. A shadow along the bottom edge of a portrait panel touches all three sections, and the panel can drop to almost nothing. In a half-cut panel the bottom edge belongs to the bottom half only: the top half carries on at about **50 %**. GSES' 360 W example shows 0 W for the full-cell panel against about 180 W for the half-cut one.

This is the case that matters on homes: the bottom row on a flat roof in winter, a parapet shadow, a gutter, or snow sliding down. For shade from the side, or on one diode section only, half-cut and full-cell panels behave about the same. The full mechanism is in [partial shading, hot-spots and bypass diodes](/guides/solar/partial-shading-hot-spots-bypass-diodes/).

### 3. Hot-spot severity

A shaded half-cell carries half the current of a full cell, so there's less power to dissipate in it. An ANU simulation found the maximum hot-spot temperature about **28 °C lower** in a half-cell module. Lower, not zero: shade, cracks and bird droppings still make hot-spots.

## What half-cut cells don't fix

- **Heat loss.** The temperature coefficient comes from the cell technology (TOPCon, HJT, PERC), not from cutting. A hot roof costs the same percentage.
- **Degradation.** Light-induced, potential-induced and long-term degradation depend on cells, materials and quality, not on the cut. Read the warranty's degradation figures.
- **Shade on other panels.** A half-cut panel tolerates its own bottom-edge shade. A chimney shadow across the middle of a string still pulls the string down.
- **String design mistakes.** Cold Voc over the inverter limit, or hot Vmp under its MPPT floor, is just as wrong with half-cut panels. See [how many panels per string](/guides/solar/how-many-panels-per-string-cold-voc-hot-vmp/).
- **Poor installation.** Loose or cross-mated MC4 connectors, panels walked on, clamps outside the manufacturer's zones.
- **Microcracks.** Smaller cells may limit how much area a crack takes out, but I haven't found strong independent evidence, so I don't count on it.

## How to use this when choosing panels

1. **Assume half-cut.** Almost every current residential module from the major makers uses half cells; the ITRPV roadmap calls them the dominating mainstream for all wafer sizes.
2. **Compare on the datasheet**: Wp, efficiency, the Pmax temperature coefficient, the degradation warranty and the module's maximum series fuse. The half-cut gain is already inside the Wp.
3. **Use the shade pattern to pick orientation.** Bottom-edge shade expected → portrait. Shade from one side → consider landscape.
4. **Check the junction box position** against your rail layout and cable routes: centre boxes put the leads in the middle of the panel, which affects cable management on short rails.

## Worked examples

**1. What the 2–4 % is worth on a 20-panel roof.** Twenty panels built from the same cells, 8.6 kWp half-cut:

<div class="fx">CTM gain 2–4 % → about 0.17–0.34 kWp from the same cells
At about 1000 kWh/kWp/year (southern England) → about 170–340 kWh/year
But you buy 8.6 kWp either way: the gain is part of why a 108-cell panel reaches 440 W</div>

You don't get the gain on top of the datasheet. It shows up as more watts per panel and per square metre, which matters when roof area is the limit.

**2. Bottom-row shade on a flat-roof villa.** Two rows in portrait, and in winter the front row's shadow clips the bottom 10 cm of the rear row for an hour after sunrise and before sunset. With half-cut panels, each affected panel drops to about half while the shadow is there. With full-cell panels, the same panels can drop to near zero, and in a series string they drag the string down until their diodes conduct. The better fix is still row spacing (see [row spacing](/guides/solar/solar-panel-row-spacing/)); half-cut panels make the last hour less painful.

**3. Swapping a dead full-cell panel on an old system.** A 2016 string of 60-cell full-cell panels (Voc about 38 V, Isc about 9 A) loses one panel. A new 120-half-cell panel of similar voltage but with Isc around 14 A will carry only the string's 9 A, so most of its extra power is wasted, and its different dimensions may not fit the rails. Match the replacement's Imp and Vmp to the string as closely as possible, or move the old panels to a separate MPPT.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 61215-1/-2:2021 (design qualification, including hot-spot endurance and bypass diode tests) and IEC 61730-1/-2:2023 (safety) apply to every module. No half-cell-specific requirement. |
| **UK** | MCS 005 v4.0, mandatory from 1 August 2026: modules certified to BS EN IEC 61215:2021. Installation to BS 7671:2018+A4:2026 Section 712 and MCS MIS 3002. Half-cut not specified. |
| **EU** | Modules to EN IEC 61215 and EN IEC 61730 for CE marking. Half-cut not specified. |
| **GCC** | Modules must be on the utility's approved list (for example DEWA's), based on IEC 61215 / 61730 certification. Half-cut not specified; check the current list with the local authority. |
| **US** | NEC 2023 690.4(B): modules listed (UL 61730). Half-cut not specified. |
| **Bangladesh** | SREDA Net Metering Guidelines 2018: modules to IEC 61215 and IEC 61730. BNBC 2020: not specified. |

## In a KNX smart home

- **The panel type doesn't change the KNX side.** Monitoring still comes from the inverter (Modbus TCP or SunSpec into KNX through a gateway, or the inverter's own KNX interface where available): power, daily energy, per-MPPT values.
- **Use per-MPPT data to see shade.** If one MPPT's morning output dips every winter while the other doesn't, that's the row or parapet shadow. With half-cut panels the dip is about half the affected panels' output, not all of it; a KNX logic comparing the two MPPTs can tell soiling from shade.
- **Surplus logic.** A few percent more DC power is a few hundred watt-hours a day for EV or hot-water surplus control. Base the KNX thresholds on measured export, not on datasheet watts.
- **Roof gear.** Keep the KNX weather station, antennas and cameras out of the array's bottom-edge shadow line: that's exactly where half-cut panels help, and where a fixed shadow wastes it.

## Common mistakes

- Paying a premium for "half-cut technology" as if it were rare.
- Counting the CTM gain twice: adding 3 % to a datasheet rating that already includes it.
- Reading "108 cells" as 108 cells in series and expecting double the voltage.
- Assuming half-cut panels make shading harmless and squeezing panels into shade.
- Mixing half-cut and full-cell panels with different currents in one string.
- Ignoring the centre junction box when planning rails and cable clips.

## Designer's checklist

<ul class="check">
<li>Module chosen on Wp, efficiency, Pmax coefficient, degradation warranty and certification (IEC 61215 / 61730, MCS or utility list).</li>
<li>Cell count read correctly: half-cells in series × 2 in parallel; Voc, Isc taken from the datasheet.</li>
<li>Expected shade pattern known; orientation chosen for it (portrait for bottom-edge shade).</li>
<li>Strings sized on cold Voc and hot Vmp as for any module.</li>
<li>No mixing of modules with different Imp in one string, including replacements.</li>
<li>Junction box position checked against rail layout and cable routes.</li>
<li>Inverter monitoring (per MPPT) integrated for yield and shade checks.</li>
</ul>

## How I handle this on a remote project

In the scope phase I treat half-cut modules as the baseline and let the BOQ offer two brand options that both pass the string checks, compared on watts, coefficients and warranty. The roof drawing shows orientation per row and the expected winter shadow line, so the installer knows why the panels are in portrait. Commissioning then checks string Voc and Isc against the datasheet values.
