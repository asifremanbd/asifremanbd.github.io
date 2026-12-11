---
title: "Connected Load vs Maximum Demand: How Much Power Does a Smart Home Really Need?"
slug: "connected-load-vs-maximum-demand"
date: 2026-12-10T09:00:00+06:00
lastmod: 2026-12-10
label: "load estimation"
description: "Connected load is everything added up; maximum demand is what runs at once. How to work out maximum demand for a smart home, with UK, Gulf and US examples."
image: "/social/2026-12-10-connected-load-vs-maximum-demand/banner.jpg"
tags: ["maximum demand", "connected load", "diversity", "demand factor", "load calculation", "BS 7671 311.1", "NEC Article 220", "KNX load management"]
answer: "**Connected load** is the sum of the ratings of every load in the house. **Maximum demand** is the highest load that actually runs at the same time, and it is what you size the main breaker, the main cable and the supply on. You get it by applying a **demand factor** to each type of load (for example 66 % for household lighting under the IET On-Site Guide) and adding the loads that get no diversity, such as an EV charger without load management. A typical smart home's maximum demand is roughly **60–80 %** of its connected load."
takeaways:
  - "Connected load = sum of all nameplate ratings. Maximum demand = the most that runs at once. Size the incomer, main cable and supply on maximum demand."
  - "Maximum demand = connected load × demand factor. Demand factors are below 1 and depend on the type of load."
  - "IEC 60364-1 and BS 7671 Regulation 311.1 require you to determine maximum demand and allow diversity, but they don't prescribe the method. The designer owns the number."
  - "UK household allowances (IET On-Site Guide): lighting 66 %; cooking 10 A + 30 % of the rest (+5 A with a socket); heating and power 10 A + 50 % of the rest."
  - "No diversity for loads that run for hours at full power: EV chargers (unless curtailed), heat pumps, AC compressors, storage water heaters."
  - "AC-heavy Gulf villas get little diversity; UK homes with gas heating get a lot. Don't copy a factor from one climate to another."
  - "When maximum demand is over the supply, a KNX load-management scheme (EV curtailment, interlocks) is often cheaper than a supply upgrade."
faq:
  - q: "What is the difference between connected load and maximum demand?"
    a: "Connected load adds up the rating of every appliance and fitting as if they all ran together at full power. Maximum demand is the highest load you realistically expect at one time. A house with 35 kW connected might peak at about 24 kW, because the oven, hob, kettle and dryer are not all at full power together."
  - q: "What is the difference between demand factor and diversity factor?"
    a: "A demand factor is below 1 and is applied to a group of loads: maximum demand = connected load × demand factor. A diversity factor is above 1 and is used between boards: the sum of the individual maximum demands divided by the maximum demand of the whole. The simultaneity (coincidence) factor is its reciprocal, below 1. Different textbooks swap these names, so always check which convention a table uses."
  - q: "Can I apply diversity to an EV charger?"
    a: "In the UK, BS 7671 Regulation 722.311 lets you take load curtailment into account, either automatic or manual, but the IET's guidance is that without load management the charger is counted at full rating with no diversity. In the US, NEC 2023 220.57 counts EVSE at 7200 W or the nameplate rating, whichever is larger."
  - q: "Is the DNO's after-diversity maximum demand the same thing?"
    a: "No. A network operator's ADMD is the average peak per house across many houses, used to size street cables and transformers. SP Energy Networks, for example, uses 1.0–2.0 kW per gas-heated house. Your design maximum demand for one house is much higher, because one house doesn't benefit from averaging across a street."
  - q: "Do smart home devices add much to the maximum demand?"
    a: "Very little. A 640 mA KNX power supply draws about 24 W at nominal load (ABB SV/S 30.640.5.1), and a whole KNX, network and security rack is typically a few hundred watts. What a smart home changes is control: it can stop big loads running together and so lower the maximum demand."
  - q: "Which supply do I need, single-phase or three-phase?"
    a: "Compare maximum demand with what the utility offers. A UK single-phase supply is typically fused at 80 or 100 A; above that, or with large motor or heat-pump loads, three-phase is usual. Gulf villas are almost always three-phase. The incomer choice is covered in a separate guide."
  - q: "Can I measure maximum demand on an existing house instead of calculating it?"
    a: "Yes. NEC 2023 220.87 allows the existing maximum demand from one year of utility data, or from at least 30 days of continuous recording with the highest reading multiplied by 125 %. Smart meters and KNX energy meters make this easy, but a 30-day summer recording won't show the winter peak of a heat pump."
sources:
  - "IEC 60364-1:2025 (edition 6.0), 1.7.2 Maximum demand and diversity (clause 311 in the 2005 edition): maximum demand to be determined; diversity may be taken into account."
  - "BS 7671:2018+A4:2026, Regulation 311.1 (maximum demand and diversity) and Regulation 722.311 (load curtailment for EV charging, as amended in A1:2020). A4:2026 was published 15 April 2026; A2:2022+A3:2024 withdrawn October 2026."
  - "IET, 'Electrical diversity and load curtailment' webinar Q&A: maximum demand is the sum of connected loads multiplied by a factor for diversity; methods are not prescribed; the designer is responsible; no diversity for EV chargers without load management."
  - "IET On-Site Guide (BS 7671), Appendix A, Table A2: allowances for diversity in household installations (lighting 66 %; heating and power 100 % up to 10 A + 50 % of balance; cooking 10 A + 30 % of balance + 5 A for a socket; instantaneous water heaters 100 % largest + 100 % second + 25 % remainder; thermostatic water heaters 100 %; standard socket-outlet circuits 100 % of largest + 40 % of every other)."
  - "IEC 61439-2, Table 101: rated diversity factor for assemblies (2–3 circuits 0.9; 4–5 0.8; 6–9 0.7; 10 or more 0.6), as reproduced in the Schneider Electric Electrical Installation Guide, chapter A."
  - "NFPA 70, National Electrical Code 2023: 220.41 dwelling general lighting 3 VA/ft²; Table 220.45 lighting demand factors (first 3000 VA 100 %, 3001–120 000 VA 35 %, remainder 25 %); 220.52 small-appliance and laundry circuits 1500 VA each; 220.53 75 % for four or more fixed appliances; 220.54 dryer 5000 W minimum; Table 220.55 ranges; 220.57 EVSE; 220.82 optional method; 220.87 existing loads. NEC 2026 moves this to Article 120 and reduces the dwelling lighting load to 2 VA/ft²."
  - "SP Energy Networks ESDD-02-012 issue 8 (July 2024): domestic service cut-out 100 A with 80 A fuse; ADMD 1.0–2.0 kW per gas-heated dwelling, with additions for heat pumps, electric heating and EVs."
  - "Bangladesh National Building Code, Part 8, Chapter 1: minimum load densities for dwellings 20 W/m² (non-AC) and 75 W/m² (AC), and Appendix 8.1.A on maximum demand and diversity (values checked against the published draft; confirm the 2020 edition locally)."
  - "ABB SV/S 30.640.5.1 KNX power supply technical data: input power 24 W at nominal load, 55 W maximum."
---

## The idea in one drawing

<figure class="dg"><svg viewBox="0 0 760 520" role="img" aria-label="Flowchart: list every load and add up the connected load; group loads by type; apply a demand factor to each group; add loads with no diversity at full rating; the sum is the maximum demand; compare it with the supply; if it is over, use load management or a bigger supply" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="520" fill="#EEF3FA" rx="18"/>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round">
<rect x="40" y="36" width="300" height="76" rx="14" fill="#fff"/>
<rect x="40" y="148" width="300" height="76" rx="14" fill="#fff"/>
<rect x="40" y="260" width="300" height="76" rx="14" fill="#9CC2FF"/>
<rect x="40" y="372" width="300" height="76" rx="14" fill="#fff"/>
<rect x="420" y="372" width="300" height="76" rx="14" fill="#FFB020"/>
<rect x="420" y="232" width="300" height="104" rx="14" fill="#fff"/>
<rect x="420" y="36" width="300" height="160" rx="14" fill="#fff"/>
</g>
<g stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" fill="none">
<path d="M190 112 V140"/><path d="M180 130 L190 142 L200 130"/>
<path d="M190 224 V252"/><path d="M180 242 L190 254 L200 242"/>
<path d="M190 336 V364"/><path d="M180 354 L190 366 L200 354"/>
<path d="M340 410 H410"/><path d="M400 400 L412 410 L400 420"/>
<path d="M570 372 V344"/><path d="M560 354 L570 342 L580 354"/>
</g>
<g fill="#0F1B2D" font-size="16" text-anchor="middle">
<text x="190" y="68" font-weight="800">1. List every load</text>
<text x="190" y="94" font-size="14">sum = connected load</text>
<text x="190" y="180" font-weight="800">2. Group by type</text>
<text x="190" y="206" font-size="14">lighting, cooking, power, heating</text>
<text x="190" y="292" font-weight="800">3. Apply demand factors</text>
<text x="190" y="318" font-size="14">e.g. lighting × 0.66</text>
<text x="190" y="404" font-weight="800">4. Add no-diversity loads</text>
<text x="190" y="430" font-size="14">EV, heat pump, AC at 100 %</text>
<text x="570" y="404" font-weight="800">= MAXIMUM DEMAND</text>
<text x="570" y="430" font-size="14">size incomer + main cable</text>
<text x="570" y="264" font-weight="800">5. Compare with supply</text>
<text x="570" y="290" font-size="14">over? → load management</text>
<text x="570" y="314" font-size="14">or bigger / 3-phase supply</text>
<text x="570" y="66" font-weight="800">Two numbers</text>
</g>
<g fill="#0F1B2D" font-size="14">
<text x="444" y="96">Connected load</text>
<text x="444" y="118" font-size="13">everything at full power</text>
<rect x="444" y="128" width="252" height="14" rx="7" fill="#9CC2FF" stroke="#0F1B2D" stroke-width="2"/>
<text x="444" y="166">Maximum demand</text>
<rect x="444" y="174" width="176" height="14" rx="7" fill="#FFB020" stroke="#0F1B2D" stroke-width="2"/>
<text x="628" y="186" font-size="13">≈ 60–80 %</text>
</g>
<text x="380" y="490" fill="#0F1B2D" font-size="14" text-anchor="middle">The demand factor depends on the type of load, not on the house.</text>
</svg><figcaption>Connected load is the starting list. Maximum demand is what you design the supply around.</figcaption></figure>

## Two numbers, two different jobs

**Connected load** is a simple sum: every downlight, socket appliance, oven, AC unit, pump and charger at its nameplate rating. It answers "what is installed?". In a modern villa it can easily reach 60–100 kW.

**Maximum demand (MD)** answers "what is the most this house will draw at one moment?". Nobody runs the oven, the hob on every zone, the kettle, the dryer, the dishwasher and every light at full power together. The main breaker, the main cable, the meter and the supply are sized on maximum demand. Sizing them on connected load would mean an oversized incomer, a cable far bigger than needed and, often, a utility application for a supply you don't need.

The link between the two is a **demand factor**:

<div class="fx">Maximum demand = connected load × demand factor      (demand factor ≤ 1)
Example: 10 lights, at most 7 on together → demand factor 0.7</div>

Every load type has its own behaviour, so you apply the factor **group by group**, not to the house total.

### Demand factor, diversity factor, simultaneity factor

- **Demand factor** (below 1): maximum demand of a group ÷ its connected load.
- **Diversity factor** (above 1): the sum of the individual maximum demands of several boards ÷ the maximum demand of all of them together. Used when several sub-boards feed one main board.
- **Simultaneity or coincidence factor** (below 1): the reciprocal of the diversity factor. IEC 61439-2 calls the board-level version the **rated diversity factor** and, confusingly, gives it values below 1.

Textbooks and manufacturers swap these names. Read the table's definition before you use its numbers. Diversity between boards gets its own guide; this one is about getting from a load list to one maximum demand figure. How the UK, US, Gulf and Bangladesh methods compare on one house is in [demand factors for homes compared](/guides/electrical/demand-factors-homes-iec-bs7671-nec-bnbc/).

### Loads that get no diversity

Some loads run at full power for hours, exactly when everything else is on. Count them at 100 %:

- **EV chargers**: a 7.4 kW charger runs at 32 A for the whole evening. BS 7671 Regulation 722.311 lets you take load curtailment into account; without it, the IET counts the charger at full rating.
- **Heat pumps and AC compressors** on a design day.
- **Storage (thermostatic) water heaters** and underfloor heating.
- **Pool and booster pumps** that run on a timer.

### The standards set the duty, not the method

IEC 60364-1 (clause 1.7.2 in the 2025 edition, clause 311 before) and BS 7671 Regulation 311.1 both require the maximum demand to be determined and allow diversity to be taken into account. Neither prescribes how. The IET says so directly: the methods are not prescribed and the designer, not the supplier, is responsible for the figure. In practice designers use published allowances (the IET On-Site Guide in the UK, NEC Article 220 in the US, utility load forms in the Gulf) plus judgement about how the house will actually be used.

## How to calculate maximum demand

1. **List every load** with its rating in W or kW. Use real appliance figures where you have them, otherwise allowances.
2. **Convert to current** if your method uses amps: I = P ÷ 230 V single-phase, or I = P ÷ (√3 × 400 V × pf) three-phase.
3. **Group the loads** by type and apply the factor for each group.
4. **Add the no-diversity loads** at full rating.
5. **Sum** to get maximum demand, and **compare** it with the available supply and the incomer you plan.

The UK household allowances from the IET On-Site Guide (Appendix A) are a good, widely copied starting point. Bangladesh's BNBC uses almost the same figures.

| Load group (household) | Allowance for diversity |
|---|---|
| Lighting | 66 % of total demand |
| Heating and power (appliances) | 100 % up to 10 A + 50 % of the rest |
| Cooking appliances | 10 A + 30 % of the rest + 5 A if the cooker unit has a socket |
| Instantaneous water heaters (electric showers) | 100 % of largest + 100 % of second + 25 % of the rest |
| Thermostatic water heaters, floor warming, storage heaters | 100 % |
| Standard socket-outlet circuits | 100 % of largest circuit + 40 % of every other |

The last row works on **circuit ratings**, not appliances, and gives a conservative figure. It's useful for checking a board, but on a big house it can produce a number no real household reaches, which is why many designers prefer the appliance-based "heating and power" row for the incomer.

## Worked examples

### UK 4-bedroom house, heat pump, EV, 230 V single-phase

| Load | Rating | Factor | MD |
|---|---|---|---|
| LED lighting + DALI drivers | 1.2 kW<br>5.2 A | 66 % | 3.4 A |
| Hob 7.4 kW + oven 3.0 kW | 10.4 kW<br>45.2 A | 10 A + 30 %* | 20.6 A |
| Socket appliances + KNX rack | 12.0 kW<br>52.2 A | 10 A + 50 %* | 31.1 A |
| Heat pump (max input) | 4.0 kW<br>17.4 A | 100 % | 17.4 A |
| EV charger | 7.4 kW<br>32.2 A | 100 % | 32.2 A |
| **Total** | **35.0 kW<br>152 A** | | **104.7 A** |

\* of the current above 10 A.

Maximum demand is about **105 A (24 kW)**, 69 % of the connected load. The supply is a 100 A cut-out with an **80 A** service fuse. Two ways out:

- **Load curtailment**: without the EV, maximum demand is 72.5 A. A charger with a supply CT that throttles charging to keep the house under 80 A brings the design within the supply, and BS 7671 722.311 lets you count that curtailment.
- **Supply upgrade** to 100 A or three-phase, with the network operator.

For context, the network operator's own planning figure for a gas-heated 4-bed house is only **1.5 kW** after diversity across many houses. That number sizes the street cable, not your board.

### Gulf villa, 2 storeys, 400 V three-phase

| Load | Rating | Factor | MD |
|---|---|---|---|
| VRF / split AC units | 28.0 kW | 1.0 | 28.0 kW |
| Lighting | 3.0 kW | 0.66 | 2.0 kW |
| Water heaters 4 × 2 kW | 8.0 kW | 1.0 | 8.0 kW |
| Hob 7.4 + oven 3.5 kW | 10.9 kW | 21.2 A ¹ | 4.9 kW |
| Socket appliances | 14.0 kW | 35.4 A ² | 8.1 kW |
| Pool pump | 1.5 kW | 1.0 | 1.5 kW |
| KNX, network, CCTV rack | 0.5 kW | 1.0 | 0.5 kW |
| **Total** | **65.9 kW** | | **53.0 kW** |

¹ 47.4 A → 10 A + 30 % of 37.4 A. ² 60.9 A → 10 A + 50 % of 50.9 A (per-phase amps at 230 V).

<div class="fx">I = 53 000 ÷ (√3 × 400 × 0.9) = 85 A per phase (balanced)
Connected load would give 106 A. Ratio MD / connected = 0.80</div>

AC dominates and runs flat out on a summer afternoon, so there is little diversity: **80 %** against 69 % in the UK house. A 100 A three-phase incomer fits, provided the single-phase loads are balanced across L1, L2 and L3. In practice the utility's own load form and diversity table decide what you submit; check with the local authority.

### US apartment, 1,500 ft², NEC 2023 standard method, 120/240 V

<div class="fx">General lighting 3 VA × 1500 ft² = 4500 VA
Small-appliance 2 × 1500 + laundry 1500   = 4500 VA
Subtotal 9000 VA → 3000 at 100 % + 6000 at 35 % = 5100 VA
Range 12 kW (Table 220.55, Column C, one unit) = 8000 VA
Dryer (220.54)                                 = 5000 VA
Fixed appliances: dishwasher 1.2, disposal 0.8,
water heater 4.5, microwave 1.5 = 8.0 kVA × 75 % = 6000 VA
AC 3.5 kVA (larger of heating or cooling)      = 3500 VA
Total 27 600 VA ÷ 240 V = 115 A → 125 A service
Connected load 37 500 VA = 156 A</div>

NEC 2026 moves this to Article 120 and cuts the general lighting allowance to 2 VA/ft², so check which edition your jurisdiction has adopted.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 60364-1:2025, 1.7.2 (formerly 311): determine maximum demand; diversity may be taken into account. No method prescribed. IEC 61439-2 Table 101: rated diversity factor for boards (2–3 circuits 0.9, 4–5 0.8, 6–9 0.7, 10+ 0.6). |
| **UK** | BS 7671:2018+A4:2026, Regulation 311.1 (same principle). IET On-Site Guide Appendix A household allowances. Regulation 722.311: EV load curtailment may be taken into account. Supply: typically 80 A or 100 A single-phase fuse; the DNO decides upgrades. |
| **EU** | HD 60364-1 carries the IEC principle. Methods are national, for example France's UTE C 15-105 and NF C 14-100 coincidence factors for apartment blocks. Check the national guide. |
| **GCC** | Utility regulations (DEWA, ADDC/AADC, KAHRAMAA, SEC) require a load schedule with the connection application, using the utility's own diversity and load-form rules. Exact factors: check with the local authority. |
| **US** | NEC 2023 Article 220: Part III standard method (220.41, Table 220.45, 220.52–220.57), Part IV optional method for dwellings (220.82: first 10 kVA at 100 %, rest at 40 %), 220.87 for existing loads. NEC 2026: Article 120. |
| **Bangladesh** | BNBC Part 8: load-density table (dwellings 20 W/m² non-AC, 75 W/m² AC) and an appendix on maximum demand and diversity; household lighting at 66 %. Confirm the 2020 edition's tables locally. |

## In a KNX smart home

- **The smart home itself is a tiny load.** A 640 mA KNX power supply draws about 24 W at nominal load; actuators, gateways, a server and a PoE switch together rarely pass a few hundred watts. Put them in the "no diversity" group and move on.
- **It can lower the maximum demand.** KNX switch actuators with current detection, a KNX or Modbus energy meter on the incomer and simple logic let you shed or delay loads: pause EV charging while the oven and hob are on, lock out the immersion heater while the heat pump runs, stagger pool and booster pumps. BS 7671 722.311 recognises this kind of curtailment for EV charging.
- **Integrate the charger properly.** Use the charger's own load-management input (CT clamp, Modbus or OCPP) as the primary limit, with KNX as supervision and visualisation. A curtailment scheme that depends on one gateway staying online needs a fail-safe default current.
- **Inrush doesn't change maximum demand, but it does change breakers.** Large groups of LED drivers on one actuator channel need the actuator's capacitive rating and the right trip curve; see [MCB trip curves](/guides/electrical/mcb-trip-curves-b-c-d/).
- **Show it to the client.** A KNX visualisation page with live demand against the supply limit turns maximum demand from a design number into something the owner understands.

## Common mistakes

- Sizing the incomer on connected load: oversized breaker, oversized cable, unnecessary supply upgrade.
- Applying one blanket factor (say 0.6) to the whole house, including the EV charger and the AC.
- Copying UK household allowances to an AC-heavy Gulf villa.
- Using the DNO's after-diversity figure (1–2 kW) as the design maximum demand of one house.
- Mixing up demand factor and diversity factor, so the result is divided when it should be multiplied.
- Forgetting future loads: EV charger, heat pump, battery charging, a home office.
- Counting load management that isn't actually installed or that fails "on".

## Designer's checklist

<ul class="check">
<li>Complete load list with ratings, by floor and by board.</li>
<li>Loads grouped by type, with the allowance or factor and its source written next to each.</li>
<li>No-diversity loads (EV, heat pump, AC, storage heating, timed pumps) at full rating.</li>
<li>Future loads agreed with the client and included or reserved.</li>
<li>Maximum demand in kW and in amps per phase; three-phase loads balanced.</li>
<li>Compared with the available supply and the utility's own load form.</li>
<li>If load management is counted: device, fail-safe setting and BS 7671 722.311 basis documented.</li>
<li>Incomer, main cable and meter sized on maximum demand; protection checked in the [breaker sizing guide](/guides/electrical/size-circuit-breaker-from-load-current/).</li>
</ul>

## How I handle this on a remote project

The load schedule is part of the master blueprint: every load by floor and board, the allowance used for each group, and the resulting maximum demand against the supply, so the client knows early whether a supply upgrade or a load-management scheme is needed. The BOQ then prices the incomer, main cable and any KNX energy-management devices, and the per-floor drawings show which circuits are curtailed. Related: [MCB vs RCCB vs RCBO](/guides/electrical/mcb-vs-rccb-vs-rcbo/) and [breaking capacity](/guides/electrical/breaking-capacity-ka-home-consumer-unit/).
