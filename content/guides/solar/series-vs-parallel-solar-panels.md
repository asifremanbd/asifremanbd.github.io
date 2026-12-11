---
title: "Series vs Parallel Solar Panels: What Happens to Voltage, Current and Your Strings?"
slug: "series-vs-parallel-solar-panels"
date: 2026-12-10T09:01:00+06:00
lastmod: 2026-12-10
label: "array wiring"
description: "Series adds voltage, parallel adds current, power stays the same. How to choose a home string layout: cable loss, fusing and voltage limits."
image: "/social/2026-12-10-series-vs-parallel-solar-panels/banner.jpg"
tags: ["series vs parallel solar panels", "solar string", "PV string design", "string fuse", "MPPT", "IEC 62548-1", "NEC 690.7", "BS 7671 Section 712"]
answer: "In **series**, panel voltages add and the current stays the same as one panel; in **parallel**, currents add and the voltage stays the same as one panel. The power is the same either way. Home systems use **series strings** because the higher voltage fits the inverter's MPPT window and cuts cable losses: ten 430 W panels in series give about **320 V at 13.5 A**, not 32 V at 135 A. Add a second string in parallel only on a separate MPPT or within the inverter's current limit, and fuse strings once three or more share one input."
takeaways:
  - "Series: V adds, I stays the same. Parallel: I adds, V stays the same. Power (V × I) is the same."
  - "A string is a set of panels in series. Strings in parallel make an array."
  - "Series strings suit home inverters: their MPPT windows are a few hundred volts, and lower current means lower I²R cable loss."
  - "Check two limits: the string's cold Voc must stay under the inverter's maximum DC voltage (600 V on US and Dubai villas), and the string current under the MPPT's input limit."
  - "One or two strings in parallel need no string fuses. From three, check (N − 1) × Isc against the module's maximum series fuse rating."
  - "In series, the weakest panel sets the current. Never mix models in a string; keep parallel strings within 10 % of each other's Vmp."
  - "Two MPPTs? Put strings on different roof faces on different MPPTs instead of paralleling them."
faq:
  - q: "Is it better to connect solar panels in series or parallel?"
    a: "For a grid-tied or hybrid home inverter, series is almost always better: the inverter needs a string voltage in its MPPT range, and higher voltage means lower current and smaller cable losses. Parallel is used to add a second string with the same voltage, or on low-voltage systems such as 12 V or 24 V charge controllers."
  - q: "Do panels in series produce more power than in parallel?"
    a: "No. Three 400 W panels make 1200 W either way. Series gives three times the voltage at the same current; parallel gives three times the current at the same voltage. The difference is in cable losses, shading behaviour and whether the inverter can use the voltage."
  - q: "How many panels can I put in series?"
    a: "As many as keep the cold-weather open-circuit voltage below the inverter's maximum DC input, and the hot-weather MPP voltage above the bottom of its MPPT range. With a 38.5 V Voc panel and a 600 V inverter, that is about 13–14 panels for a −10 °C site. The full calculation is a separate guide."
  - q: "What happens if one panel in a series string is shaded?"
    a: "Its current drops, and because the string is in series it drags the current of the whole string down until the panel's bypass diodes conduct. The diodes then skip the shaded section and the string loses only that section's voltage. See the guide on partial shading and bypass diodes."
  - q: "Do I need fuses on solar strings?"
    a: "Not for one or two strings in parallel on one input. With more, a fault in one string could be fed by all the others. IEC 60364-7-712 and BS 7671 require string protection when 1.35 × the module's maximum series fuse rating is less than (number of strings − 1) × Isc; DEWA uses the same rule without the 1.35 factor. Fuses must be gPV type."
  - q: "Can I mix different panels in one string?"
    a: "Don't. In series the string current is limited to the lowest-current module, so a stronger module is wasted. REC's guidance is never to mix manufacturers, cell sizes or technologies, and to keep parallel strings within 10 % of each other's MPP voltage."
  - q: "What about microinverters and optimisers?"
    a: "They remove most string-matching problems. With microinverters such as Enphase IQ8, each panel has its own inverter, so there is no high-voltage DC string. With SolarEdge optimisers, the inverter holds a fixed string voltage and mismatched or differently oriented panels can share a string."
sources:
  - "IEC 62548-1:2023 (edition 1.0), Photovoltaic (PV) arrays – Part 1: Design requirements: 5.1.6 series-parallel configuration, 6.5 overcurrent protection, 7.2.2 current rating of PV circuits."
  - "IEC 60364-7-712 / BS 7671 Section 712: string overcurrent protection required where 1.35 × I_MOD_MAX_OCPR < (Ns − 1) × I_SC_MAX (712.431.101/.102); string fuse rating 1.5 × I_SC_MOD < In < 2.4 × I_SC_MOD and In ≤ I_MOD_MAX_OCPR (712.433.1.101.2); as given in the Schneider Electric Electrical Installation Guide, PV chapter."
  - "BS 7671:2018+A4:2026 (published 15 April 2026); IET Code of Practice for Grid-connected Solar Photovoltaic Systems, 2nd edition (2022); MCS MIS 3002:2025 issue 1.0 (requires design to the IET Code of Practice; BS 7671 Part 7-712 prevails in a conflict)."
  - "Dubai Electricity and Water Authority, Standards for Distributed Renewable Resources Generators Connected to the Distribution Network, version 3.0 (December 2023): §2.1 array voltage ≤ 1000 V DC on buildings, ≤ 600 V DC on private villas, calculated at 0 °C minimum ambient; §2.6.1 string protection when (SA − 1) × I_SC_MOD > I_MOD_MAX_OCPR, gPV fuses to IEC 60269-6."
  - "NFPA 70, NEC 2023: 690.7 maximum PV system voltage (600 V for one- and two-family dwellings, 1000 V other buildings), Table 690.7(A); 690.8(A)(1) maximum circuit current 125 % of summed Isc; 690.8(B) conductor ampacity; 690.9(A) overcurrent protection; 690.12 rapid shutdown (30 V outside, 80 V inside the array boundary within 30 s)."
  - "EU Low Voltage Directive 2014/35/EU scope: 75–1500 V DC. CENELEC HD 60364-7-712:2016."
  - "Jinko Solar Tiger Neo JKM430N-54HL4-V datasheet: Vmp 31.88 V, Imp 13.49 A, Voc 38.49 V, Isc 14.23 A, maximum series fuse 25 A, Voc temperature coefficient −0.25 %/°C, maximum system voltage 1000/1500 V DC."
  - "Fronius Primo GEN24 5.0 technical data: maximum input voltage 600 V, MPP range 230–530 V, 2 MPPTs, maximum input current 22 A / 12 A. Huawei SUN2000-5KTL-M1 specifications: maximum input 1100 V, MPPT range 140–980 V, 2 MPPTs, 13.5 A per MPPT."
  - "REC Group, 'Guide to best practice: managing mismatches' (PM-WP-18, 2020): series current limited by the lowest-performing device; keep Vmpp deviation between parallel strings below 10 %; never mix manufacturers or technologies."
  - "IEC 60228: maximum DC resistance of class 5 tinned copper conductors at 20 °C, 4 mm² = 5.09 Ω/km. SolarEdge application note 'Fixed string voltage'; Enphase IQ8 series datasheet."
---

## Series and parallel in one drawing

<figure class="dg"><svg viewBox="0 0 760 470" role="img" aria-label="Left: three 40 volt 10 amp panels in series give 120 volts at 10 amps. Right: the same three panels in parallel give 40 volts at 30 amps. Both give 1200 watts." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="470" fill="#EEF3FA" rx="18"/>
<g fill="#0F1B2D" font-size="18" font-weight="800" text-anchor="middle">
<text x="190" y="46">SERIES</text><text x="570" y="46">PARALLEL</text>
</g>
<path d="M380 30 V440" stroke="#0F1B2D" stroke-width="2" stroke-dasharray="6 8"/>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round" fill="#9CC2FF">
<rect x="50" y="80" width="80" height="110" rx="8"/><rect x="150" y="80" width="80" height="110" rx="8"/><rect x="250" y="80" width="80" height="110" rx="8"/>
<rect x="430" y="80" width="80" height="110" rx="8"/><rect x="530" y="80" width="80" height="110" rx="8"/><rect x="630" y="80" width="80" height="110" rx="8"/>
</g>
<g stroke="#0F1B2D" stroke-width="1.5" opacity=".5">
<path d="M50 117 H130 M50 153 H130 M90 80 V190"/><path d="M150 117 H230 M150 153 H230 M190 80 V190"/><path d="M250 117 H330 M250 153 H330 M290 80 V190"/>
<path d="M430 117 H510 M430 153 H510 M470 80 V190"/><path d="M530 117 H610 M530 153 H610 M570 80 V190"/><path d="M630 117 H710 M630 153 H710 M670 80 V190"/>
</g>
<g stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" fill="none">
<path d="M110 190 V210 H170 V190"/><path d="M210 190 V210 H270 V190"/>
<path d="M70 190 V250"/><path d="M310 190 V250"/>
<path d="M450 190 V230 H650 V190"/><path d="M550 190 V230"/>
<path d="M490 190 V250 H690 V190"/><path d="M590 190 V250"/>
<path d="M450 230 V280"/><path d="M690 250 V280"/>
</g>
<g fill="#0F1B2D"><circle cx="450" cy="230" r="6"/><circle cx="550" cy="230" r="6"/><circle cx="590" cy="250" r="6"/><circle cx="690" cy="250" r="6"/></g>
<g fill="#0F1B2D" font-size="14" text-anchor="middle">
<text x="90" y="72">40 V · 10 A</text><text x="190" y="72">40 V · 10 A</text><text x="290" y="72">40 V · 10 A</text>
<text x="470" y="72">40 V · 10 A</text><text x="570" y="72">40 V · 10 A</text><text x="670" y="72">40 V · 10 A</text>
<text x="70" y="270">−</text><text x="310" y="270">+</text>
<text x="450" y="298">−</text><text x="690" y="298">+</text>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round">
<rect x="60" y="300" width="260" height="96" rx="14" fill="#FFB020"/>
<rect x="440" y="320" width="260" height="96" rx="14" fill="#fff"/>
</g>
<g fill="#0F1B2D" text-anchor="middle">
<text x="190" y="336" font-size="22" font-weight="800">120 V · 10 A</text>
<text x="190" y="362" font-size="14">voltages add, current the same</text>
<text x="190" y="384" font-size="14">= 1200 W</text>
<text x="570" y="356" font-size="22" font-weight="800">40 V · 30 A</text>
<text x="570" y="382" font-size="14">currents add, voltage the same</text>
<text x="570" y="404" font-size="14">= 1200 W</text>
<text x="380" y="452" font-size="14">Same power. Series keeps current low: smaller cable, lower loss, right voltage for the inverter.</text>
</g>
</svg><figcaption>Series is what home inverters want: one panel's current at many panels' voltage.</figcaption></figure>

## The rule, and why it matters

A solar panel behaves like a current source with a voltage that depends on the cells. Connect panels **in series** (plus of one to minus of the next) and the same current flows through all of them while their voltages add. Connect them **in parallel** (all plus together, all minus together) and the voltage stays at one panel's value while the currents add.

<div class="fx">Series, n panels:     V = n × V_panel     I = I_panel
Parallel, m strings:  V = V_string        I = m × I_string
Power either way:     P = V × I = n × m × P_panel</div>

A set of panels in series is a **string**. Strings in parallel make an **array**. Designers write a layout as, for example, **10S2P**: two parallel strings of ten panels each.

### Why homes use series strings

1. **The inverter needs voltage.** A typical single-phase home inverter tracks the maximum power point between roughly 200 and 500 V (the Fronius Primo GEN24 5.0: 230–530 V). One 430 W panel gives about 32 V. You need ten or so in series to reach the window.
2. **Lower current, lower loss.** Cable loss is I² × R. Halve the current and the loss falls to a quarter, so a series string can run on a 4 or 6 mm² solar cable where a parallel layout would need much more copper.
3. **Fewer connections and no combiner.** One or two strings go straight to the inverter's MPPT inputs. Parallel layouts need Y-connectors or a combiner box, and possibly fuses.

### What series costs you

- **High DC voltage.** A ten-panel string is around 385 V open circuit and more on a cold morning. DC arcs don't self-extinguish like AC, so connectors, isolators and cable routes must be rated and installed properly. The US limits one- and two-family dwellings to **600 V** (NEC 690.7) and requires rapid shutdown (690.12); Dubai limits private villas to **600 V DC** as well.
- **The weakest panel sets the current.** Every panel in a string carries the same current, so a shaded, dirty or weaker panel pulls the whole string down until its bypass diodes conduct. See [partial shading, hot-spots and bypass diodes](/guides/solar/partial-shading-hot-spots-bypass-diodes/).

### When parallel makes sense

- **Two strings, same orientation, one MPPT**, when the inverter's current limit allows it.
- **Low-voltage off-grid systems** (12, 24 or 48 V charge controllers), where the controller's input voltage is low.
- **Separate roof faces** are better on **separate MPPTs** than in parallel: east and west strings in parallel run at a compromise voltage and waste energy.

## How to choose a string layout

1. **Read the module datasheet**: Voc, Isc, Vmp, Imp, the Voc temperature coefficient and the **maximum series fuse rating** (see [solar panel datasheet explained](/guides/solar/solar-panel-datasheet-explained/)).
2. **Read the inverter datasheet**: maximum DC input voltage, MPPT voltage range, number of MPPTs, and maximum input and short-circuit current **per MPPT**.
3. **Series count**: the string's cold-morning Voc must stay below the maximum DC voltage; its hot-afternoon Vmp must stay above the bottom of the MPPT range. Cold Voc ≈ n × Voc × (1 + β_Voc × (T_min − 25)). The full method, with hot Vmp and current checks, is in [how many panels per string](/guides/solar/how-many-panels-per-string-cold-voc-hot-vmp/).
4. **Parallel count**: total Imp on one MPPT should not exceed its input current limit (or you lose power), and total Isc must not exceed its short-circuit limit (that's a hard limit).
5. **Fusing**: one or two parallel strings need none. With more, apply the rule below.
6. **Matching**: same module model in a string; same number of modules and same orientation for strings in parallel.

### String fuse rule

<div class="fx">IEC 60364-7-712 / BS 7671 712:  protect if  1.35 × I_MOD_MAX_OCPR  <  (N − 1) × Isc
DEWA (Dubai):                   protect if  I_MOD_MAX_OCPR  <  (N − 1) × Isc
Fuse rating (gPV):  1.5 × Isc  <  In  <  2.4 × Isc   and   In ≤ I_MOD_MAX_OCPR</div>

I_MOD_MAX_OCPR is the module's maximum series fuse rating; N is the number of parallel strings. The reason: if one string develops a short, the other N − 1 strings feed current backwards through it.

## Worked examples

Module: **Jinko Tiger Neo 430 W** (Vmp 31.88 V, Imp 13.49 A, Voc 38.49 V, Isc 14.23 A, maximum series fuse 25 A, β_Voc −0.25 %/°C).

**1. Ten panels, 10S1P vs 5S2P (4.3 kWp).**

<div class="fx">10S1P: Vmp 318.8 V, Imp 13.49 A, Voc 384.9 V (STC)
5S2P:  Vmp 159.4 V, Imp 26.98 A</div>

Both are 4.3 kW. But 5S2P's 159 V is **below** the Fronius Primo GEN24's 230 V MPPT floor, so it wouldn't even track properly. 10S1P sits in the middle of the window.

**2. Cable loss on a 20 m run of 4 mm² solar cable** (40 m loop, 5.09 Ω/km → 0.204 Ω at 20 °C):

<div class="fx">10S1P: 13.49² × 0.204 = 37 W   (0.9 % of 4.3 kW)
5S2P:  26.98² × 0.204 = 148 W  (3.4 %)</div>

Same panels, four times the loss in parallel.

**3. How many in series on a 600 V inverter, site minimum −10 °C?**

<div class="fx">Cold Voc per panel = 38.49 × (1 + 0.0025 × 35) = 41.86 V
14 panels: 586 V  ✓ (tight)     15 panels: 628 V  ✗ over 600 V</div>

On a Dubai villa, DEWA calculates array voltage at **0 °C**: 38.49 × 1.0625 = 40.9 V per panel, so 14 panels give 572 V, inside the 600 V villa limit.

**4. Twenty panels (8.6 kWp) on a two-MPPT inverter.** Two strings of 10. Put one string on each MPPT rather than both on one: the Huawei SUN2000-5KTL-M1 allows 13.5 A per MPPT, which a 13.49 A string just fits; on the Fronius, MPPT 2 is limited to 12 A input current, so a 13.49 A string there would clip slightly at peak. Per-MPPT current limits matter as much as the voltage window.

**5. Three or four strings in parallel (fusing).**

<div class="fx">2 strings: (2 − 1) × 14.23 = 14.2 A  <  25 A           → no fuses
3 strings: 28.5 A  >  25 A (DEWA rule)                → fuses
           28.5 A  <  1.35 × 25 = 33.8 A (IEC/BS rule) → not required
4 strings: 42.7 A  >  33.8 A                          → fuses under both
Fuse size: 21.3 A < In < 34.2 A and ≤ 25 A            → 25 A gPV</div>

Residential arrays rarely reach three strings on one input, which is one more reason to use the inverter's separate MPPTs.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 62548-1:2023: PV array design, series-parallel configuration (5.1.6), overcurrent protection (6.5), current rating of circuits (7.2.2). IEC 60364-7-712: string protection rule and fuse range above. |
| **UK** | BS 7671:2018+A4:2026 Section 712 (string protection 712.431.101/.102; fuse range 712.433.1.101.2, numbering as in A2:2022). IET Code of Practice for Grid-connected Solar PV, 2nd edition 2022. MCS MIS 3002:2025 requires design to the Code of Practice. |
| **EU** | HD 60364-7-712:2016. Low Voltage Directive covers 75–1500 V DC equipment. National rules (for example VDE-AR-N 4105 for grid connection in Germany) govern the AC side. |
| **GCC** | Dubai (DEWA DRRG Standards v3.0, 2023): ≤ 1000 V DC on buildings, **≤ 600 V DC on private villas**, voltage calculated at 0 °C; string fusing rule without the 1.35 factor; gPV fuses to IEC 60269-6. Saudi (SEC small-scale PV standards): no DC string rule published; check with the local authority. |
| **US** | NEC 2023: 690.7 (600 V max for one- and two-family dwellings; Table 690.7(A) cold correction), 690.8 (125 % of Isc for circuit current and conductors), 690.9 (overcurrent protection), 690.12 rapid shutdown. |
| **Bangladesh** | Not specified in BNBC 2020. Follow IEC 62548-1 and the net-metering guideline; check with the local authority. |

## In a KNX smart home

- **Lay out strings with monitoring in mind.** One string per roof face on its own MPPT gives clean per-MPPT data. Read it into KNX through the inverter's Modbus TCP (often SunSpec) via a gateway, and a visualisation page can show each roof face separately.
- **Use the data for automation.** PV surplus logic (start the pool pump, heat water, charge the EV) works on inverter power, not string layout, but per-MPPT data makes faults visible: one string reading 10 % low on a clear day points to a shading or connector problem.
- **Hybrid inverters**: the battery side is a separate DC bus with its own voltage. Don't confuse the PV string voltage with the battery voltage when choosing equipment.
- **Rapid shutdown and fire services.** In the US the rapid-shutdown initiator is a physical switch, not a KNX scene. Use KNX only for indication.

## Common mistakes

- Choosing a series count from STC Voc and forgetting the cold-morning rise.
- Paralleling strings of different lengths or on different roof faces on one MPPT.
- Ignoring the per-MPPT current limit (the second MPPT is often smaller).
- Mixing module models or wattages in a string.
- Adding a third parallel string without checking the fusing rule.
- Running a parallel low-voltage layout to a far-away inverter and losing several percent in the cable.
- Using MC4 Y-connectors from a different brand from the modules' connectors.

## Designer's checklist

<ul class="check">
<li>Module and inverter datasheets at hand: Voc, Isc, Vmp, Imp, β_Voc, max series fuse; Vmax, MPPT range, per-MPPT current limits.</li>
<li>Site minimum temperature (or the utility's fixed value, such as 0 °C for DEWA) used for cold Voc.</li>
<li>Series count checked against maximum DC voltage and the local dwelling limit (600 V US and Dubai villas).</li>
<li>Hot Vmp checked against the bottom of the MPPT range.</li>
<li>Parallel count checked against MPPT input and short-circuit current.</li>
<li>String fusing rule applied; gPV fuse size within range if needed.</li>
<li>One module model per string; parallel strings equal length and same orientation.</li>
<li>Cable loss on the DC run checked (aim for 1 % or less).</li>
<li>String layout drawn on the roof plan with string labels matching the inverter inputs.</li>
</ul>

## How I handle this on a remote project

The master blueprint fixes module and inverter, then gives a string table: modules per string, strings per MPPT, cold Voc, hot Vmp and currents, with the fuse decision. The roof drawing labels every string and its route to the inverter so the installer can set it out without guessing, and commissioning checks each string's Voc and Isc against the table. Related: [best tilt and azimuth](/guides/solar/best-tilt-azimuth-home-solar-panels/) and [how heat reduces panel output](/guides/solar/solar-panel-temperature-coefficient-noct/).
