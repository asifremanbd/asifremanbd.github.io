---
title: "Diversity Between Distribution Boards: How to Combine Sub-Board Demands"
slug: "diversity-between-distribution-boards"
date: 2026-12-12T09:00:00+06:00
lastmod: 2026-12-12
label: "load estimation"
description: "How to combine floor and plant boards into a main-board demand: coincidence factor, Abu Dhabi ×0.9, flats tables, NEC 220.84, worked examples."
image: "/social/2026-12-12-diversity-between-distribution-boards/banner.jpg"
tags: ["diversity factor", "coincidence factor", "simultaneity factor", "main distribution board", "sub-distribution board", "maximum demand", "NEC 220.84", "Abu Dhabi Guidance Note G2", "IEC 61439-2 Table 101"]
answer: "The main board's maximum demand is the **sum of the sub-boards' maximum demands multiplied by a coincidence (simultaneity) factor**, because the floors don't all peak at the same minute. For a single villa the factor is small: Abu Dhabi's regulations use **0.9** at main boards, and I keep AC, EV and storage water heaters at **1.0**. For a block of flats it grows with the number of dwellings (about **0.63 for 10–14 flats**, under 0.4 for 50+). IEC and BS 7671 don't give the number; the utility or a recognised guide does."
takeaways:
  - "MD at the main board = Σ MD of the sub-boards × coincidence factor (≤ 1). The same thing written as a diversity factor: Σ MD ÷ DF (≥ 1)."
  - "Apply it once, at the level where loads really overlap. Never re-apply the in-board demand factors at the main board."
  - "One house: little diversity between floors. Abu Dhabi uses 0.9 at main boards; AC, EV chargers and storage water heaters stay at 1.0."
  - "Many dwellings: a lot of diversity. Typical tables give about 0.78 for 5–9 flats, 0.63 for 10–14 and under 0.4 for 50+."
  - "IEC 61439-2 Table 101 (0.9, 0.8, 0.7, 0.6) is about how hot a board runs, not the supply size. It's often used as a demand factor; flag it if you do."
  - "DEWA: every distribution board is rated for its total connected load, before any demand factor. Diversity only reduces the supply request and the incoming cable."
  - "In the US, NEC 2023 has no 'between-panel' factor: 220.82 (first 10 kVA at 100 %, rest 40 %) for one house, Table 220.84 for 3+ units."
faq:
  - q: "What is the difference between diversity factor and coincidence factor?"
    a: "They are the same idea upside down. The coincidence (or simultaneity) factor is the group's real peak divided by the sum of the individual peaks, so it is 1 or less (IEC 60050 IEV 691-10-03). The diversity factor is its reciprocal, so it is 1 or more. 0.8 coincidence = 1.25 diversity."
  - q: "Can I apply diversity at the main board of a single house?"
    a: "A little. A house's floors share one family and one evening routine, so they peak at similar times. Abu Dhabi's Wiring Regulations use typically 0.9 at sub-main and main boards. I apply that to lighting, sockets and small power and keep AC, EV and storage water heating at 100 %."
  - q: "Are IEC 61439-2 Table 101 values diversity factors for design?"
    a: "Not really. Table 101 gives the loading a board maker may assume when verifying temperature rise (2–3 circuits 0.9, 4–5 0.8, 6–9 0.7, 10+ 0.6). It describes heat inside the enclosure. BEAMA's guidance keeps it separate from the installation's maximum demand. Schneider's guide uses the same numbers as simultaneity factors, so you'll see them in practice, but say so on the calculation."
  - q: "Do I size the sub-main cable to each floor board with diversity?"
    a: "Size it on that board's own maximum demand (with its in-board demand factors), not on any between-board factor. The between-board factor only applies upstream, where several boards share one cable or supply."
  - q: "How much diversity does a block of flats get?"
    a: "A lot more than a house. Schneider's Electrical Installation Guide (after French practice) gives 1.0 for 2–4 dwellings, 0.78 for 5–9, 0.63 for 10–14, 0.46 for 25–29 and 0.38 for 50 or more. UK network operators use an after-diversity maximum demand (ADMD) per dwelling instead; ENW's design manual uses 1.0–1.4 kW for a home without electric heating. The utility's own figure is the one that counts."
  - q: "Do EV chargers and heat pumps get diversity between boards?"
    a: "I don't give them any in a single home: they run for hours, often at the same time every evening. In blocks, network operators now treat them separately (ENW says to use its LV design tool rather than a fixed ADMD). Load management that limits the total is the honest way to reduce their share."
  - q: "Which factor do I use in Bangladesh?"
    a: "BNBC 2020 Part 8 has demand-factor tables, but I haven't been able to verify a between-board factor in the code text. Check with the utility (DESCO, DPDC, REB) and state the factor and its source on the load schedule."
sources:
  - "IEC 60050-691 (International Electrotechnical Vocabulary), IEV 691-10-03 coincidence factor; IEV 691-10-05 demand factor. Electropedia."
  - "IEC 60364-1:2025, 1.7.2 (maximum demand and diversity; clause 311 in earlier editions): maximum demand to be determined, diversity may be taken into account, no method given."
  - "BS EN IEC 61439-1/-2:2021; IEC 61439-2 Table 101, values of assumed loading (2–3 circuits 0.9; 4–5 0.8; 6–9 0.7; 10 and more 0.6; electric actuators 0.2). BEAMA, 'Coordination between Installation Design Current and Assembly Rated Currents – BS EN IEC 61439-2' (January 2022), §4.7 Table 1: RDF = Ing ÷ Inc, declared from temperature-rise verification; check Inc × RDF ≥ Ib."
  - "Schneider Electric, Electrical Installation Guide (wiki), chapter A, 'Diversity factor': Fig. A11 simultaneity factors in an apartment block (2–4: 1; 5–9: 0.78; 10–14: 0.63; 15–19: 0.53; 20–24: 0.49; 25–29: 0.46; 30–34: 0.44; 35–39: 0.42; 40–49: 0.41; 50 and more: 0.38); Fig. A12 example; Fig. A13 after IEC 61439-2 Table 101; Fig. A14 by circuit function (lighting 1; heating and AC 1; socket-outlets 0.1–0.2; lifts 1 / 0.75 / 0.60)."
  - "BS 7671:2018+A4:2026, Regulation 311.1 (maximum demand and diversity)."
  - "IET, 'Electrical diversity and load curtailment – EVC webinar' Q&A: On-Site Guide Appendix A; diversity on final circuits only rarely appropriate; distribution circuits; blocks of flats – 'The larger the number the greater the level of diversity can be applied. DNOs issue guidance on this'; IET Electrical Installation Design Guide (4th ed., 2018) §3.5."
  - "Electricity North West, EPD283 Low Voltage Design, Issue 5 (February 2024), §5.1.2: ADMD 1.0 kW (small dwelling, non-electric heating), 1.4 kW (detached, non-electric), 3.4 kW (electric heating) daytime; heat pumps and EV chargers by design tool; group demand MD = a·N + P (after ENA ER P5)."
  - "Department of Energy Abu Dhabi, Electricity Wiring Regulations 2020, clause 3.2.7 and Guidance Note G2: residential diversity between final circuits (lighting 75 %; sockets, water heater, cooker, appliances 50 %; AC 90 %); Note 6, a further factor of typically 0.9 at SMDBs and MDBs (intake about 0.81 × the sum of final-board diversified loads); no diversity on centralised water heating."
  - "DEWA Regulations for Electrical Installations, 2017 edition, clause 4.7.2: diversity may be permitted where appropriate; demand factor worked out by a suitably qualified electrical engineer; all distribution boards rated for total connected load before a demand factor is applied."
  - "KAHRAMAA Electricity Wiring Code 2018, section 12 and Table B (lighting and sockets 60 %, AC 90 %, cookers 40 %, water heaters 30 %, motors 50 %); 12.9 apply Table B to the total load supplied; 12.6–12.7 designer may vary with justification."
  - "NFPA 70, National Electrical Code 2023, Article 220: 220.82 optional dwelling calculation (100 % of the first 10 kVA, 40 % of the remainder; 100 A or larger 3-wire service or feeder); 220.84 multifamily optional calculation, conditions (A), house loads (B), Table 220.84 (3–5 units 45 %; 6–7 44 %; 8–10 43 %; 11 42 %; 12–13 41 %; 14–15 40 %; 62 and over 23 %). Via EC&M and exam-prep summaries."
  - "NEC 2026: dwelling load calculations moved to Article 120; 120.82(B) optional method uses the first 8 kVA at 100 %. EC&M, 'Changes to dwelling unit calculations in the 2026 NEC'."
  - "Bangladesh National Building Code 2020, Part 8, Chapter 1: demand factor tables. Between-board factor not verified against the code text."
---

## Same family, four boards, one supply

<figure class="dg"><svg viewBox="0 0 760 520" role="img" aria-label="Tree diagram of a three-storey villa. Four boards feed the main board: ground floor 14 kilowatts, first floor 11, second floor 9, roof plant with AC 12. The three floor boards add to 34 kilowatts and are multiplied by 0.9 to give 30.6. The plant board stays at 1.0. The main board demand is 42.6 kilowatts, about 68 amps per phase at 400 volts." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="520" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="19" font-weight="800">3-storey villa · sub-board MDs into the main board</text>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M380 150 V200"/><path d="M110 200 H650"/>
<path d="M110 200 V250"/><path d="M290 200 V250"/><path d="M470 200 V250"/><path d="M650 200 V250"/>
</g>
<rect x="240" y="76" width="280" height="74" rx="14" fill="#FFB020" stroke="#0F1B2D" stroke-width="3"/>
<text x="380" y="106" fill="#0F1B2D" font-size="17" font-weight="800" text-anchor="middle">Main board: 42.6 kW</text>
<text x="380" y="131" fill="#0F1B2D" font-size="14" text-anchor="middle">≈ 68 A per phase at 400 V, PF 0.9</text>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="40" y="250" width="140" height="76" rx="12" fill="#fff"/>
<rect x="220" y="250" width="140" height="76" rx="12" fill="#fff"/>
<rect x="400" y="250" width="140" height="76" rx="12" fill="#fff"/>
<rect x="580" y="250" width="140" height="76" rx="12" fill="#9CC2FF"/>
</g>
<g fill="#0F1B2D" text-anchor="middle">
<text x="110" y="280" font-size="15" font-weight="800">Ground floor</text><text x="110" y="306" font-size="15">14 kW MD</text>
<text x="290" y="280" font-size="15" font-weight="800">First floor</text><text x="290" y="306" font-size="15">11 kW MD</text>
<text x="470" y="280" font-size="15" font-weight="800">Second floor</text><text x="470" y="306" font-size="15">9 kW MD</text>
<text x="650" y="280" font-size="15" font-weight="800">Roof plant</text><text x="650" y="306" font-size="15">12 kW (AC)</text>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-dasharray="6 7" fill="none"><path d="M40 350 H540"/><path d="M580 350 H720"/></g>
<rect x="40" y="370" width="500" height="64" rx="12" fill="#fff" stroke="#0F1B2D" stroke-width="3"/>
<text x="290" y="398" fill="#0F1B2D" font-size="15" font-weight="800" text-anchor="middle">Lighting, sockets, kitchen: 34 kW × 0.9</text>
<text x="290" y="422" fill="#0F1B2D" font-size="15" text-anchor="middle">= 30.6 kW (floors peak close together)</text>
<rect x="580" y="370" width="140" height="64" rx="12" fill="#9CC2FF" stroke="#0F1B2D" stroke-width="3"/>
<text x="650" y="398" fill="#0F1B2D" font-size="15" font-weight="800" text-anchor="middle">12 kW × 1.0</text>
<text x="650" y="422" fill="#0F1B2D" font-size="14" text-anchor="middle">no diversity</text>
<text x="380" y="476" fill="#0F1B2D" font-size="15" text-anchor="middle">Σ sub-board MD 46 kW → main board 42.6 kW (overall factor 0.93)</text>
<text x="380" y="500" fill="#0F1B2D" font-size="13" text-anchor="middle">Each floor board and its sub-main is still sized on its own MD.</text>
</svg><figcaption>Diversity between boards is applied once, at the main board, and only to the loads that really spread out.</figcaption></figure>

## What "diversity between boards" means

Inside one distribution board you already used **demand factors**: ten lighting points never all run at full power, so the board's maximum demand is less than its connected load (see [connected load vs maximum demand](/guides/electrical/connected-load-vs-maximum-demand/) and [demand factors compared](/guides/electrical/demand-factors-homes-iec-bs7671-nec-bnbc/)).

One level up there is a second, separate saving. The ground floor peaks at 19:30 when the family cooks; the bedrooms upstairs peak at 22:00. The main board never sees both peaks at once. The ratio between the real combined peak and the sum of the individual peaks is the **coincidence factor**, also called the **simultaneity factor** (IEV 691-10-03). Its reciprocal is the **diversity factor**.

- **Coincidence factor ks ≤ 1.** 0.9 means the group peaks at 90 % of the sum.
- **Diversity factor DF ≥ 1.** The same 0.9 written as 1.11.
- Both describe the **same thing**. Mixing them up is the commonest arithmetic error on load schedules: dividing by 0.9 instead of multiplying gives an 11 % *increase*.

How much diversity exists depends on **how independent the boards are**. Four floors of one family are not very independent. Forty flats with forty families are, and their combined peak per flat is a fraction of one flat's peak.

## How to calculate the main-board demand

<div class="fx">MD_main = Σ (MD_sub) × ks          (ks ≤ 1, coincidence factor)
        = Σ (MD_sub) ÷ DF          (DF ≥ 1, diversity factor)

Better, split by load type:
MD_main = ks × Σ(diversifiable MD) + Σ(non-diversifiable MD)

Three-phase current:  I = P ÷ (√3 × 400 V × PF)
Single-phase current: I = P ÷ (230 V × PF)</div>

1. **Get each sub-board's maximum demand** with its in-board factors, from one method (IET On-Site Guide, NEC Article 220, the utility's table). Write the source on the schedule.
2. **Separate the loads that don't diversify.** In a home: split and central AC on a design day, EV chargers, heat pumps, storage water heaters, pool pumps on a timer. They run for hours and overlap.
3. **Pick ks from the authority or a recognised guide**, at the right level: one dwelling, or many dwellings.
4. **Apply it once.** Don't multiply the main board by 0.9 and then the building intake by 0.9 again unless the regulation says so (Abu Dhabi does: 0.9 at the sub-main board and again at the main board for larger buildings).
5. **Check the result against reality**: is the main-board MD still bigger than the largest single sub-board? Is it close to what similar homes draw on their meters?

### Where the factors come from

| Situation | Typical factor | Source |
|---|---|---|
| Sub-main and main boards, any building | 0.9 at each level | Abu Dhabi EWR 2020, Guidance Note G2, note 6 |
| 2–4 dwellings | 1.0 | Schneider EIG Fig. A11 |
| 5–9 dwellings | 0.78 | Schneider EIG Fig. A11 |
| 10–14 dwellings | 0.63 | Schneider EIG Fig. A11 |
| 25–29 dwellings | 0.46 | Schneider EIG Fig. A11 |
| 50+ dwellings | 0.38 | Schneider EIG Fig. A11 |
| UK network design | ADMD per dwelling (ENW: 1.0–1.4 kW without electric heating) | DNO design manuals, after ENA ER P5 |
| US one house / 3+ units | 220.82: 10 kVA + 40 %; Table 220.84: 45 % down to 23 % | NEC 2023 |

The apartment-block figures are French practice reproduced in Schneider's guide. They apply to the **dwellings' own demand**; lifts, pumps and landlord lighting are added separately at their own factors.

### The table that isn't a demand factor

IEC 61439-2 **Table 101** gives 0.9 for 2–3 outgoing circuits, 0.8 for 4–5, 0.7 for 6–9 and 0.6 for 10 or more. It tells the board manufacturer what loading to assume when checking temperature rise inside the enclosure, and the installer then checks that the circuit's rated current × the board's **rated diversity factor (RDF)** covers the design current. It says nothing about when the occupants switch things on. It is widely used as a simultaneity factor because the numbers look right, and for a house it often gives a lower MD than the load actually reaches. If you use it, say so, and don't apply it to AC or EV.

## Worked examples

### 1. Three-storey villa, 400 V three-phase (Gulf or UK)

Sub-board MDs (after each board's own demand factors): ground floor 14 kW, first floor 11 kW, second floor 9 kW, roof plant board 12 kW (split AC condensers and pumps).

<div class="fx">Diversifiable: 14 + 11 + 9 = 34 kW × 0.9 = 30.6 kW
Plant (AC):     12 kW × 1.0                  = 12.0 kW
MD_main                                      = 42.6 kW
I = 42 600 ÷ (√3 × 400 × 0.9) = 42 600 ÷ 623.5 = 68.3 A per phase</div>

On a single-phase 230 V supply the same demand would be **206 A**, which is why villas of this size go three-phase. A 100 A three-phase incomer leaves room for an EV charger later. Under DEWA rules, each floor board is still rated for its own **total connected load**; only the supply application and the incoming cable see the diversity.

Had I put the whole 46 kW through 0.9, the result would be 41.4 kW: only 1.2 kW less. In one house, the between-board factor is a small correction. Getting the AC and EV loads right matters far more.

### 2. Block of 12 flats with a landlord board

Each flat's MD (its own consumer unit, own demand factors): 9 kW. Landlord services: lift 7.5 kW, booster pumps 4 kW, common lighting and door entry 2 kW.

<div class="fx">Flats:     12 × 9 kW = 108 kW × 0.63 (10–14 dwellings) = 68.0 kW
Landlord:  7.5 + 4 + 2                                = 13.5 kW (at 1.0)
Building MD                                           = 81.5 kW
I = 81 500 ÷ 623.5 = 131 A per phase</div>

Here diversity cuts the flats' share from 108 kW to 68 kW: a 37 % reduction, because twelve families don't cook, shower and iron at the same minute. Each flat's sub-main is still sized on the full 9 kW, because one flat can reach its own peak at any time.

The same block in the US under **NEC 220.84** works differently: each unit's **calculated load** (lighting by area, appliances, cooking, heating or AC) is added, and the total gets **41 %** for 12–13 units, then house loads are added from Part III. The percentage looks smaller because it is applied to a bigger, connected-load-style number. Never put a NEC percentage on an IET-style MD or the other way round.

### 3. Apartment with a separate KNX and lighting board

A 160 m² apartment has a main consumer unit plus a small sub-board in the utility cupboard for KNX actuators, the bus power supply and DALI gateways. Sub-board MD 1.6 kW; main board's own circuits 10.4 kW.

<div class="fx">MD = 10.4 + 1.6 = 12.0 kW → no between-board factor
I = 12 000 ÷ (230 × 0.95) = 55 A on a single-phase supply</div>

Two boards serving one apartment are not two independent loads. I add them at 100 %.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 60364-1:2025, 1.7.2: maximum demand to be determined, diversity allowed, no method. IEV 691-10-03 defines the coincidence factor. IEC 61439-2 Table 101 and the RDF concern temperature rise of assemblies, not supply sizing. |
| **UK** | BS 7671:2018+A4:2026, Regulation 311.1 (same principle, no factors). IET On-Site Guide Appendix A covers one installation. For blocks of flats the IET points to DNO guidance and the IET Electrical Installation Design Guide §3.5; DNOs use ADMD per dwelling (for example ENW EPD283: 1.0–1.4 kW without electric heating, after ENA ER P5). |
| **EU** | HD 60364-1 (IEC principle). National practice: France's coincidence factors (as in Schneider Fig. A11); Germany DIN 18015-1 sets residential riser demand by number of flats (values not reproduced here). Check the national guide and the network operator. |
| **GCC** | Abu Dhabi EWR 2020 Guidance Note G2: typically 0.9 at SMDBs and MDBs, about 0.81 × final-board diversified load at the intake; no diversity on centralised water heating. Dubai DEWA 2017 cl. 4.7.2: demand factor by a qualified engineer, every DB rated for total connected load. Qatar KAHRAMAA Wiring Code 2018 §12: Table B applied to the total load supplied, no separate between-board factor. Saudi Arabia (SBC 401) and Oman: check with the local authority. |
| **US** | NEC 2023 Article 220: feeder and service loads are calculated from the total load with the article's demand factors; no separate between-panel factor. 220.82 one dwelling (10 kVA at 100 %, rest 40 %); 220.84 three or more units (Table 220.84, 45 % for 3–5 down to 23 % for 62+). NEC 2026: Article 120, first 8 kVA in 120.82. |
| **Bangladesh** | BNBC 2020 Part 8, Chapter 1 has demand factor tables; a between-board factor is not verified here. Confirm with the code text and the utility. |

## In a KNX smart home

- **Meter each sub-board.** A KNX energy meter or meter interface on every floor board gives you the real coincident peak after a summer. That data is the best evidence for the next project's factor, and the only honest one.
- **Load management makes diversity real.** KNX logic (or the EV charger's own load balancing) that sheds the water heater or limits the EV when the main-board current reaches a threshold lets you design to a lower MD. In the UK, Regulation 722.311 allows EV load curtailment to be counted in maximum demand.
- **Don't diversify the KNX system itself.** Bus power supplies, IP routers and DALI gateways are small and run 24/7. They go in at 100 %.
- **Main-board monitoring.** Put a three-phase meter on the incomer and a KNX alarm at about 80 % of the incoming breaker rating. It tells you before the supply trips, not after.

## Common mistakes

- Dividing by a coincidence factor or multiplying by a diversity factor (the wrong way round).
- Re-applying the in-board demand factors at the main board.
- Using apartment-block factors (0.63, 0.46) for the floors of a single house.
- Giving AC, EV chargers, heat pumps and storage water heaters diversity between boards.
- Sizing a floor sub-main on the diversified main-board figure instead of that floor's own MD.
- Treating IEC 61439-2 Table 101 as a demand rule without saying so.
- Mixing NEC percentages with IET- or IEC-style maximum demands.

## Designer's checklist

<ul class="check">
<li>Each sub-board's MD calculated with one method; source written on the schedule.</li>
<li>Non-diversifiable loads (AC, EV, heat pumps, storage water heating, timed pumps) listed separately at 100 %.</li>
<li>Coincidence factor taken from the authority or a named guide, at the right level (one dwelling or many).</li>
<li>Factor applied once per level; no double counting.</li>
<li>Main-board MD ≥ largest sub-board MD; current per phase calculated with the real PF.</li>
<li>Sub-mains sized on each board's own MD; DEWA projects: every DB rated for its connected load.</li>
<li>Landlord or common services (lifts, pumps) added at their own factors.</li>
<li>Spare capacity stated for future EV or heat pump.</li>
</ul>

## How I handle this on a remote project

In the scope and master blueprint phase I build the load schedule board by board, with the coincidence factor and its source shown on one line at the main board, so the authority's reviewer can follow it. That figure fixes the supply application, the incomer and the main cable in the BOQ. On the per-floor drawings, every sub-main is labelled with its own MD, and in commissioning the KNX energy meters confirm the real peak.
