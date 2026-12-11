---
title: "Demand Factors for Homes: IEC, BS 7671, NEC and BNBC Compared"
slug: "demand-factors-homes-iec-bs7671-nec-bnbc"
date: 2026-12-11T09:00:00+06:00
lastmod: 2026-12-11
label: "load estimation"
description: "Same house, five methods: how IEC, the UK On-Site Guide, the US NEC, Abu Dhabi and BNBC turn connected load into maximum demand, and why results differ."
image: "/social/2026-12-11-demand-factors-homes-iec-bs7671-nec-bnbc/banner.jpg"
tags: ["demand factor", "diversity allowance", "IET On-Site Guide Table A2", "NEC Article 220", "NEC 220.82 optional method", "IEC 61439-2 rated diversity factor", "BNBC Part 8", "maximum demand calculation"]
answer: "**IEC 60364 and BS 7671 require you to determine maximum demand but give no method.** The numbers come from guidance: the **IET On-Site Guide** in the UK (lighting 66 %, cooking 10 A + 30 % of the rest), **NEC Article 220** in the US (area-based lighting load with stepped demand factors, or the 220.82 optional method), utility wiring regulations in the Gulf, and BNBC Part 8 in Bangladesh. Run one 180 m² house with AC and an EV charger through them and maximum demand lands anywhere between about **24 and 33 kW** from 37.8 kW connected. The method you must use is the one your authority accepts."
takeaways:
  - "IEC 60364-1 and BS 7671 Regulation 311.1 set the duty (find maximum demand, diversity allowed) but no factors. The designer picks a recognised method and owns the result."
  - "UK: IET On-Site Guide Table A2. Lighting 66 %, heating and power 10 A + 50 % of the rest, cooking 10 A + 30 % (+5 A with a socket), thermostatic water heaters 100 %."
  - "US: NEC 2023 Article 220. Lighting is 3 VA/ft² of floor area, not your real LED load, then 100 % of the first 3 kVA and 35 % of the next. The 220.82 optional method takes the first 10 kVA at 100 % and the rest at 40 %."
  - "Gulf: utility regulations decide. Abu Dhabi's Wiring Regulations give residential allowances (lighting 75 %, sockets and cookers 50 %, split AC 90 %); DEWA leaves the demand factor to a qualified engineer."
  - "EV chargers, AC on a design day and storage water heaters get no real diversity in any method. They decide most of the result."
  - "IEC 61439-2's rated diversity factor (0.9 down to 0.6) is about how hot a board runs, not how big the supply is. Don't use it as a house demand factor."
  - "Never mix methods: take every factor from one table, write the source next to each line, and use the authority's form if it has one."
faq:
  - q: "Is there an IEC table of demand factors for homes?"
    a: "No. IEC 60364-1 only requires the maximum demand to be determined and allows diversity to be taken into account. The figures people quote as 'IEC' are usually the IEC 61439-2 rated diversity factor for switchboards (2–3 circuits 0.9, 4–5 0.8, 6–9 0.7, 10 or more 0.6) or national examples reproduced in the Schneider Electric Electrical Installation Guide, such as the French apartment-block coincidence table."
  - q: "Which method gives the lowest maximum demand?"
    a: "For a house with large fixed loads, the NEC optional method (220.82) and the Gulf utility allowances usually come out lowest, and the NEC standard method highest, because it adds an area-based lighting allowance and fixed appliance totals. But the lowest figure is not the goal. The right figure is the one your authority accepts and that matches how the house will be used."
  - q: "Can I use UK diversity allowances in the Gulf or Bangladesh?"
    a: "BNBC uses IET-style allowances, so they're familiar there. In the Gulf, submit on the utility's own load form and factors: Abu Dhabi has its own residential table, and DEWA requires the demand factor to be worked out by a suitably qualified engineer. Whatever the table, AC in a Gulf villa should be counted close to 100 %, because it all runs on a summer afternoon."
  - q: "Why does the NEC ignore my actual LED lighting load?"
    a: "NEC 220.41 sets the general lighting load by floor area (3 VA/ft² in the 2023 edition) and it also covers the general-use receptacles. So a 1,938 ft² house is counted at about 5.8 kVA whatever lamps you install. NEC 2026 moves the rule to Article 120 and lowers the dwelling figure to 2 VA/ft²."
  - q: "Does the 0.66 lighting factor apply to every lighting circuit?"
    a: "It applies to the total household lighting demand when you size the supply or a main cable. It doesn't let you load a single lighting circuit above its breaker rating, and it doesn't apply to loads the controls switch on together, such as an 'all on' scene in a large open-plan space."
  - q: "Do I count the EV charger in the NEC optional method?"
    a: "Most designers include it at nameplate with the other fixed appliances, which then get the 40 % factor above 10 kVA. Some authorities want it counted at 100 %. NEC 220.57 sets the EVSE load at 7,200 W or the nameplate rating, whichever is larger. Ask the authority having jurisdiction which approach it accepts."
sources:
  - "IEC 60364-1:2025 (edition 6.0), 1.7.2 maximum demand and diversity (clause 311 in the 2005 edition): maximum demand to be determined; diversity may be taken into account; no method given."
  - "BS 7671:2018+A4:2026, Regulation 311.1 (maximum demand and diversity) and Regulation 722.311 (EV load curtailment). A4:2026 published 15 April 2026."
  - "IET On-Site Guide (BS 7671), Appendix A, Table A2: allowances for diversity in household installations (lighting 66 %; heating and power 100 % up to 10 A + 50 % of balance; cooking 10 A + 30 % of balance + 5 A for a socket; instantaneous water heaters 100 % largest + 100 % second + 25 % remainder; thermostatic water heaters 100 %; standard socket-outlet circuits 100 % largest + 40 % every other)."
  - "IEC 61439-2, Table 101: rated diversity factor for assemblies (2–3 circuits 0.9; 4–5 0.8; 6–9 0.7; 10+ 0.6; electric actuators 0.2; motors ≤ 100 kW 0.8; motors > 100 kW 1.0), as reproduced in the Schneider Electric Electrical Installation Guide, 'Estimation of actual maximum kVA demand' (electrical-installation.org)."
  - "Schneider Electric Electrical Installation Guide, chapter A, 'Diversity factor': simultaneity factor ks for apartment blocks after NF C 14-100 (2–4 consumers 1; 5–9 0.78; 10–14 0.63; 15–19 0.53; 20–24 0.49; 25–29 0.46; 30–34 0.44; 35–39 0.42; 40–49 0.41; 50+ 0.38; electric storage heating 0.8); ks by circuit function after UTE C 15-105 (lighting 1; heating and AC 1; socket-outlets 0.1–0.2)."
  - "NFPA 70, National Electrical Code 2023, Article 220: 220.41 (3 VA/ft²); Table 220.45 (first 3000 VA 100 %, 3001–120 000 VA 35 %, remainder 25 %); 220.52 (1500 VA per small-appliance and laundry circuit); 220.53 (75 % for four or more fixed appliances); 220.54 (dryer 5000 W minimum); Table 220.55 Column C (1 range 8 kW, 2 ranges 11 kW, 3 ranges 14 kW; Note 1: +5 % per kW above 12 kW); 220.57 (EVSE 7200 W or nameplate); 220.60 (noncoincident loads, larger of heating or cooling); 220.82 optional method (first 10 kVA 100 %, remainder 40 %; 220.82(C) heating and AC at 100 % for AC or heat pump); Table 220.84 multifamily optional method (3–5 units 45 % down to 23 % for 62 or more). Exam-prep summaries by Mike Holt Enterprises and Open Exam Prep."
  - "NFPA, Errata to the 2026 NEC Handbook, Table 120.54 (27 March 2026): NEC 2026 moves dwelling load calculations to Article 120."
  - "Department of Energy Abu Dhabi, Electricity Wiring Regulations 2020 (DoE/PD/R01/001), Guidance Note G2: diversity allowance between final circuits, residential column (lighting 75 %; 13 A sockets 50 %; water heaters 50 %; cookers 50 %; washer/dryer/dishwasher 50 %; split/window AC 90 %), and a further factor of about 0.9 at sub-main and main boards."
  - "DEWA Regulations for Electrical Installations, 2017 edition, clause 4.7: assumed loads (lighting point at least 100 W; 13 A socket outlet at least 200 W per point) and a demand factor worked out by a suitably qualified electrical engineer."
  - "e-netz Südhessen, 'Bemessungsgrundlage Warmwasserbereitung' (2020): network operator planning figures, 1 dwelling 13 kW without and 21 kW with electric water heating."
  - "Bangladesh National Building Code 2020, Part 8, Chapter 1 (Electrical and Electronic Engineering Services for Buildings): demand factor and load-density tables. Table values not verified against the published 2020 text; check locally."
---

## Same house, five answers

<figure class="dg"><svg viewBox="0 0 760 520" role="img" aria-label="Bar chart for one 180 square metre house with AC and an EV charger. Connected load 37.8 kW. NEC 2023 standard method 32.7 kVA. UK On-Site Guide 28.7 kW. NEC optional method 27.0 kVA. Abu Dhabi Wiring Regulations 24.1 kW. The EV charger and AC make up about 15 kW of every result." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="520" fill="#EEF3FA" rx="18"/>
<text x="40" y="52" fill="#0F1B2D" font-size="20" font-weight="800">One house · 37.8 kW connected · five methods</text>
<text x="40" y="78" fill="#0F1B2D" font-size="14">180 m², hob + oven, 3 split ACs, storage water heater, 7.4 kW EV charger</text>
<g fill="#0F1B2D" font-size="15" font-weight="700">
<text x="40" y="128">Connected load</text>
<text x="40" y="198">NEC standard (220 Part III)</text>
<text x="40" y="268">UK On-Site Guide Table A2</text>
<text x="40" y="338">NEC optional (220.82)</text>
<text x="40" y="408">Abu Dhabi EWR 2020</text>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round">
<rect x="40" y="138" width="560" height="26" rx="8" fill="#fff"/>
<rect x="40" y="208" width="484" height="26" rx="8" fill="#9CC2FF"/>
<rect x="40" y="278" width="425" height="26" rx="8" fill="#9CC2FF"/>
<rect x="40" y="348" width="400" height="26" rx="8" fill="#9CC2FF"/>
<rect x="40" y="418" width="357" height="26" rx="8" fill="#9CC2FF"/>
</g>
<g fill="#FFB020" stroke="#0F1B2D" stroke-width="2">
<rect x="40" y="208" width="221" height="26" rx="8"/>
<rect x="40" y="278" width="221" height="26" rx="8"/>
<rect x="40" y="348" width="221" height="26" rx="8"/>
<rect x="40" y="418" width="200" height="26" rx="8"/>
</g>
<g fill="#0F1B2D" font-size="16" font-weight="800">
<text x="612" y="158">37.8 kW</text>
<text x="536" y="228">32.7 kVA</text>
<text x="477" y="298">28.7 kW</text>
<text x="452" y="368">27.0 kVA</text>
<text x="409" y="438">24.1 kW</text>
</g>
<rect x="40" y="466" width="22" height="16" rx="4" fill="#FFB020" stroke="#0F1B2D" stroke-width="2"/>
<text x="72" y="479" fill="#0F1B2D" font-size="14">EV + AC ≈ 14–15 kW in every method: no real diversity</text>
<rect x="470" y="466" width="22" height="16" rx="4" fill="#9CC2FF" stroke="#0F1B2D" stroke-width="2"/>
<text x="502" y="479" fill="#0F1B2D" font-size="14">everything else</text>
</svg><figcaption>A 35 % spread for the same house. The big fixed loads are the same in every method; the methods differ on lighting, sockets and cooking.</figcaption></figure>

## Why there is no single "correct" demand factor

A demand factor turns a list of installed loads into the most the house will draw at once (the full idea is in [connected load vs maximum demand](/guides/electrical/connected-load-vs-maximum-demand/)). Every code agrees you need that number. They don't agree on how to get it.

- **IEC 60364-1** (clause 1.7.2 in the 2025 edition, 311 before) and **BS 7671 Regulation 311.1** only say: determine the maximum demand; diversity may be taken into account. No factors.
- **Guidance documents** fill the gap: the IET On-Site Guide in the UK, the Schneider Electric Electrical Installation Guide's reproductions of French tables in much of the IEC world, utility regulations in the Gulf.
- **The NEC** is different: Article 220 *is* the method, written into the code, and the inspector checks your service calculation against it.
- **BNBC Part 8** in Bangladesh gives its own tables, close to the IET style.

So the factors aren't physics. They are each authority's judgement about typical households, and they bake in local habits: gas or electric cooking, how much AC, how big the houses are.

### What each method actually counts

| Load group | UK On-Site Guide | NEC 2023 standard | NEC 220.82 optional | Abu Dhabi EWR 2020 |
|---|---|---|---|---|
| Lighting | Real load × 66 % | 3 VA/ft² of floor area (includes general sockets) | 3 VA/ft² | Real load × 75 % |
| General sockets | 10 A + 50 % of rest (appliances) | Inside the lighting allowance + 1500 VA per kitchen and laundry circuit | Same allowances | 50 % |
| Cooking | 10 A + 30 % of rest (+5 A socket) | Table 220.55 (one range ≤ 12 kW → 8 kW) | Nameplate, in the 40 % pool | 50 % |
| Fixed appliances | In "heating and power" | 75 % if four or more (220.53) | Nameplate, in the 40 % pool | 50 % (washer, dishwasher) |
| Water heating | Thermostatic 100 % | Fixed appliance | Nameplate | 50 % (none if central) |
| AC / heat pump | Designer: 100 % on a design day | 100 %, larger of heating or cooling (220.60) | 100 % (220.82(C)) | Split/window 90 % |
| EV charger | 100 % unless curtailed (722.311) | 7200 W or nameplate (220.57) | Nameplate, in the pool | Not in table: count 100 % |
| Step that lowers the total | Per group | Lighting steps: 3 kVA at 100 %, then 35 % | First 10 kVA 100 %, rest 40 % | Extra ≈ 0.9 at main board |

## How to apply a demand-factor method

1. **Find out which method the authority accepts.** In the US that's NEC Article 220 in the adopted edition. In the Gulf, the utility's load form. In the UK the designer chooses, and the On-Site Guide is the usual reference.
2. **List every load** by group, with nameplate ratings. Use the method's own allowances where it gives them (NEC area-based lighting, DEWA's 200 W per socket point).
3. **Apply the factors group by group**, all from the same table. Write the clause or table next to every line.
4. **Keep the big fixed loads at 100 %**: EV (unless curtailment is installed), AC and heat pumps on a design day, storage water heaters, pool pumps.
5. **Add, convert to amps per phase, and compare** with the supply and the incomer.

<div class="fx">UK (amps):  I_group = P ÷ 230 V,  then apply Table A2 per group
NEC (VA):   lighting = 3 VA × ft²  → 3000 VA @ 100 % + rest @ 35 %
            service A = total VA ÷ 240 V
220.82:     10 kVA @ 100 % + (general load − 10 kVA) @ 40 % + HVAC @ 100 %</div>

## Worked example: one house, five methods

The house: 2 storeys, **180 m² (1,938 ft²)**, LED lighting 1.2 kW, hob 7.4 kW + oven 3.0 kW, socket appliances 8.0 kW, KNX and network rack 0.3 kW, storage water heater 3.0 kW, three split ACs 7.5 kW total, EV charger 7.4 kW. **Connected load 37.8 kW.**

### 1. UK, IET On-Site Guide Table A2 (230 V)

| Load | Rating | Allowance | MD |
|---|---|---|---|
| Lighting | 1.2 kW = 5.2 A | 66 % | 3.4 A |
| Cooking (no socket) | 10.4 kW = 45.2 A | 10 A + 30 % of 35.2 A | 20.6 A |
| Socket appliances + rack | 8.3 kW = 36.1 A | 10 A + 50 % of 26.1 A | 23.0 A |
| Split ACs | 7.5 kW = 32.6 A | 100 % | 32.6 A |
| Storage water heater | 3.0 kW = 13.0 A | 100 % (thermostatic) | 13.0 A |
| EV charger | 7.4 kW = 32.2 A | 100 % | 32.2 A |
| **Total** | **37.8 kW = 164 A** | | **124.9 A = 28.7 kW** |

125 A is beyond a typical 80 A or 100 A single-phase service fuse, so this house needs three-phase or a curtailed EV charger. Without the charger it's 92.7 A.

### 2. US, NEC 2023 standard method (120/240 V)

<div class="fx">General lighting 3 VA × 1938 ft²              =  5 813 VA
Small-appliance 2 × 1500 + laundry 1500        =  4 500 VA
Subtotal 10 313 → 3000 @ 100 % + 7313 @ 35 %   =  5 559 VA
Hob + oven as one 10.4 kW range, Column C      =  8 000 VA
Fixed: water heater 3.0, dishwasher 1.2,
microwave 1.2, rack 0.3 = 5.7 kVA × 75 %       =  4 275 VA
AC (larger of heating or cooling, 220.60)      =  7 500 VA
EVSE (220.57, nameplate > 7200 W)              =  7 400 VA
Total 32 734 VA ÷ 240 V = 136 A  → 150 A service</div>

Treating a separate cooktop and oven as one range depends on how they're circuited; check Table 220.55's notes for your layout.

### 3. US, NEC 2023 optional method, 220.82

<div class="fx">General load: 5813 + 4500 + range 10 400 + water heater 3000
+ dishwasher 1200 + microwave 1200 + rack 300 + EVSE 7400 = 33 813 VA
First 10 000 @ 100 % + 23 813 @ 40 %                      = 19 525 VA
AC @ 100 % (220.82(C))                                    =  7 500 VA
Total 27 025 VA ÷ 240 V = 113 A  → 125 A service</div>

Same house, one size of service smaller than the standard method. That's why US designers run both for a single dwelling and use the optional method where the authority allows it.

### 4. Gulf, Abu Dhabi Electricity Wiring Regulations 2020

<div class="fx">Lighting 1.2 × 75 %          = 0.90 kW
Sockets + rack 8.3 × 50 %     = 4.15 kW
Cooker 10.4 × 50 %            = 5.20 kW
Water heater 3.0 × 50 %       = 1.50 kW
Split AC 7.5 × 90 %           = 6.75 kW
Subtotal 18.5 kW × 0.9 (main board)  = 16.65 kW
EV charger, not in the table, 100 %  =  7.40 kW
Total ≈ 24.1 kW → at 400 V, pf 0.9: about 39 A per phase if balanced</div>

In Dubai the DEWA regulations give no table: the demand factor is worked out by a qualified engineer and submitted with the load schedule. Check the current form with the utility before you rely on any factor.

### 5. Bangladesh, BNBC Part 8

BNBC follows IET-style household allowances (lighting 66 %, cooking 10 A + 30 % of the rest), so the result sits close to the UK figure, about **28–29 kW**. I couldn't verify the 2020 edition's table values for this guide, so take them from the code text and confirm with the utility (DESCO, DPDC, BREB or the local board).

### What the comparison shows

| Method | Maximum demand | % of connected |
|---|---|---|
| NEC 2023 standard | 32.7 kVA | 87 % |
| UK On-Site Guide | 28.7 kW | 76 % |
| NEC 2023 optional | 27.0 kVA | 71 % |
| Abu Dhabi EWR 2020 | 24.1 kW | 64 % |

The EV charger and AC are about 14–15 kW in every result. The arguments between codes are over the last 10–15 kW: lighting, sockets and cooking. If you want a lower maximum demand, the lever isn't a friendlier table; it's controlling the big loads (see the KNX section).

## Factors that look like demand factors but aren't

- **IEC 61439-2 rated diversity factor (RDF).** Table 101 gives 0.9 for 2–3 circuits down to 0.6 for 10 or more. It tells the panel builder what share of the outgoing circuits' rated currents the board can carry together without overheating. It's a thermal rating of the enclosure, not a house demand factor. It matters in a smart home because a KNX cabinet full of actuators and PSUs runs warm: if the client wants many circuits loaded together (heating, AC, pool), specify a higher RDF.
- **Apartment-block coincidence factors.** The French NF C 14-100 table reproduced by Schneider (5–9 flats 0.78, 10–14 0.63, 50 or more 0.38) is for feeders serving many dwellings. It never applies inside one house. NEC Table 220.84 does the same job for US multifamily buildings (3–5 units 45 %, falling to 23 % for 62 or more).
- **Network planning figures.** A German network operator plans 13 kW per dwelling without electric water heating and 21 kW with it; UK DNOs use 1–2 kW after diversity for gas-heated houses. These size streets and transformers, not your incomer.
- **Circuit-function factors.** Schneider's ks values (lighting 1, heating and AC 1, sockets 0.1–0.2) come from UTE C 15-105 and are for groups of circuits on a board. Sockets at 0.1–0.2 are fine for an office floor, far too low for a kitchen.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 60364-1:2025, 1.7.2: determine maximum demand, diversity allowed, no method. IEC 61439-2 Table 101: rated diversity factor of assemblies (thermal, not demand). |
| **UK** | BS 7671:2018+A4:2026, Regulation 311.1. Method chosen by the designer; IET On-Site Guide Appendix A Table A2 is the usual reference. EV curtailment: Regulation 722.311. |
| **EU** | HD 60364-1 (the IEC principle). Methods are national: France NF C 14-100 and UTE C 15-105 coincidence factors; Germany DIN 18015-1 and network operators' tables. Check the national guide. |
| **GCC** | Abu Dhabi: Electricity Wiring Regulations 2020, Guidance Note G2 residential allowances. Dubai: DEWA Regulations 2017 clause 4.7, demand factor by a qualified engineer, assumed loads per point. Qatar, Saudi Arabia, Oman: utility load forms; check with the local authority. |
| **US** | NEC 2023 Article 220: Part III standard method; 220.82 optional method for one dwelling; 220.84 multifamily; 220.87 existing loads. NEC 2026: Article 120, 2 VA/ft² lighting. Use the edition your state or city has adopted. |
| **Bangladesh** | BNBC 2020 Part 8, Chapter 1: demand factor and load-density tables (IET-style household allowances). Table values not verified here; confirm with the code text and the utility. |

## In a KNX smart home

- **Controls change the inputs, not the table.** No code gives a smart home a lower lighting factor. What KNX can do is make loads that would run together run apart, and the EV and AC are where that pays.
- **EV curtailment.** A charger that follows a KNX or Modbus energy meter on the incomer can be counted at its curtailed current under BS 7671 722.311. In NEC terms, 220.70 and 625.42 recognise energy management systems that limit EVSE load; check what your authority accepts.
- **Interlocks between big loads.** Water heater locked out while the oven and hob are on, pool pump paused during peak AC, or heat pump and immersion never together. Document every interlock and its fail-safe state, or the inspector will (rightly) count both loads.
- **Lighting scenes.** A KNX "all on" or "party" scene can switch every DALI line at once. The 66 % lighting allowance still holds for the supply, but the actuator channels, DALI gateways and their breakers must handle the full simultaneous load and inrush.
- **Measure, then prove it.** A KNX energy meter on each board gives real demand data after handover, which is how you justify a smaller incomer on the next similar project.

## Common mistakes

- Quoting "IEC demand factors" from the IEC 61439-2 table, which rates switchboards, not houses.
- Mixing methods: UK lighting factor, NEC range table and a Gulf AC factor in one calculation.
- Using an apartment-block coincidence factor for a single villa.
- Applying the 66 % lighting factor to the real LED load in a NEC calculation (the NEC uses floor area).
- Giving the EV charger and AC the same diversity as sockets.
- Forgetting that the NEC standard and optional methods give different answers, and not checking which one the authority accepts.
- Assuming the table you used last year is still current: NEC 2026 renumbered and changed the dwelling rules.

## Designer's checklist

<ul class="check">
<li>Authority and accepted method confirmed (NEC edition, utility load form, or designer's choice in the UK).</li>
<li>All factors taken from one method; table or clause written next to every line.</li>
<li>EV, AC/heat pump, storage water heating and timed pumps at 100 % unless curtailment is installed and documented.</li>
<li>Lighting entered the way the method wants it (real load for Table A2, floor area for NEC).</li>
<li>Board rated diversity factor (IEC 61439-2) specified separately from the house maximum demand.</li>
<li>Result in kW/kVA and amps per phase, compared with the supply; three-phase loads balanced.</li>
<li>KNX interlocks and curtailment listed with their fail-safe state.</li>
<li>Incomer and main cable sized on the result; see [sizing a breaker from load current](/guides/electrical/size-circuit-breaker-from-load-current/).</li>
</ul>

## How I handle this on a remote project

At the scope and master-blueprint stage I confirm which authority approves the supply and which method it accepts, then build the load schedule in that method, with the source of every factor written in. Where the result is borderline, I show the client the figure with and without KNX load management, so the BOQ can compare a supply upgrade with a curtailment scheme. Related: [connected load vs maximum demand](/guides/electrical/connected-load-vs-maximum-demand/) and [breaking capacity](/guides/electrical/breaking-capacity-ka-home-consumer-unit/).
