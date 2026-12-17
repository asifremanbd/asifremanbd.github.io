---
title: "Early-Stage Load Estimate by Floor Area (W/m²) for Apartments and Villas"
slug: "load-estimate-by-floor-area-w-per-m2"
date: 2026-12-13T09:00:00+06:00
lastmod: 2026-12-13
label: "load estimation"
description: "Estimate a home's electrical load from floor area before drawings exist: W/m² by region, which loads to list separately, and worked examples."
image: "/social/2026-12-13-load-estimate-by-floor-area-w-per-m2/banner.jpg"
tags: ["load estimation", "W/m²", "load density", "VA per square foot", "NEC 220.41", "BNBC Table 8.1.17", "Abu Dhabi Guidance Note G2", "maximum demand", "villa electrical design"]
answer: "Multiply the built-up area by a **load density** for lighting and general sockets, then **add the big fixed loads one by one** (AC, EV charger, water heater, cooker, pool, lift) at their nameplate. Typical densities: **NEC 2023: 3 VA/ft² (about 33 VA/m²)** for lighting and general receptacles; **Abu Dhabi: 30–80 W/m², average 55 W/m²** for a whole home with AC; **Bangladesh (BNBC): 20 W/m² without AC, 75 W/m² with AC**. The UK and IEC give no W/m² figure. Use the result only to reserve the supply and the room for the board; replace it with a circuit-by-circuit load schedule once the layout exists."
takeaways:
  - "A W/m² figure is a planning number for the first meeting: supply application, phase count, board space. It never sizes a final circuit."
  - "Two layers: area × density for lighting and sockets, plus every big fixed load listed at its own rating."
  - "NEC 2023 §220.41: 3 VA/ft² (≈33 VA/m²) covers lighting and general receptacles only. NEC 2026 cuts it to 2 VA/ft² (§120.41)."
  - "Abu Dhabi EWR 2020 Guidance Note G2: domestic 30–80 W/m², average 55 W/m², and AC is 70–80 % of summer demand."
  - "BNBC minimum load densities (Table 8.1.17): homes 20 W/m² without AC, 75 W/m² with AC."
  - "UK and IEC give no W/m². In the UK, list the loads and use the DNO's after-diversity figure for the supply."
  - "Use built-up area (all floors), not plot area, and say which density and edition you used."
faq:
  - q: "How many watts per square metre should I allow for a house?"
    a: "It depends on climate and what's electric. In the Gulf, where AC dominates, Abu Dhabi's regulations give 30–80 W/m² with an average of 55 W/m². Bangladesh's code gives a minimum of 75 W/m² for an air-conditioned home and 20 W/m² without AC. In the US, NEC 2023 uses 3 VA/ft² (about 33 VA/m²) for lighting and general receptacles only, with kitchen, laundry and fixed appliances added on top."
  - q: "Is the W/m² figure the connected load or the maximum demand?"
    a: "Check the source. BNBC calls its table minimum load densities to be considered when estimating the load. Abu Dhabi's 30–80 W/m² describes the power density at plot level. The NEC's 3 VA/ft² is a calculated load that then gets demand factors. Write on the estimate which one you used, so nobody applies diversity twice."
  - q: "Does BS 7671 give a W/m² value for dwellings?"
    a: "No. BS 7671 Regulation 311.1 requires the maximum demand to be determined and allows diversity, but gives no method. The IET On-Site Guide works circuit by circuit. For the supply, UK network operators use an after-diversity maximum demand (ADMD) per dwelling, plus heat pumps and EV chargers assessed separately."
  - q: "Should I use plot area or floor area?"
    a: "Built-up (gross floor) area: the sum of all floors. A 200 m² plot with a three-storey villa has about 450–550 m² of floor, and that's what draws power. Exclude open roofs and gardens, and add external loads (pool, garden lighting) as separate items."
  - q: "Why list the AC, EV charger and water heater separately?"
    a: "Because they are the biggest loads, they run for hours, and they vary most from home to home. A density figure averages them out. One 7.4 kW EV charger is more than the lighting and sockets of a 150 m² apartment."
  - q: "Did NEC 2026 change the dwelling load?"
    a: "Yes. The load calculations moved to Article 120, and the dwelling unit load in §120.41 drops from 3 to 2 VA/ft². The 3 VA/ft² figure stays only for counting the minimum number of branch circuits (§120.13). Check which edition your jurisdiction has adopted."
  - q: "When do I stop using the W/m² estimate?"
    a: "As soon as the room layout exists. Then build a load schedule per board (every circuit, its rating and its demand factor) and use that for breakers, cables and the final supply application."
sources:
  - "IEC 60364-1:2025 (Ed. 6.0), clause 1.7.2 'Maximum demand and diversity' (clause 311 in the 2001 edition): maximum demand to be determined; no load density given (checked against the table of contents and sample pages)."
  - "BS 7671:2018+A4:2026, Regulation 311.1. IET, 'Electrical diversity and load curtailment – EVC webinar' Q&A: BS 7671 prescribes no method; On-Site Guide Appendix A allowances per circuit (lighting 66 %; heating and power 100 % of the first 10 A + 50 % of the rest; cooker 10 A + 30 % of the rest + 5 A for a socket)."
  - "Electricity North West, EPD283 Low Voltage Design, Issue 5 (2024), §5.1.2: ADMD 1.0–1.4 kW per dwelling without electric heating; heat pumps and EV chargers by design tool."
  - "NFPA 70, National Electrical Code 2023, §220.41 Dwelling Units (3 VA/ft² for general lighting and general-use receptacles); §220.52(A)/(B) small-appliance circuits 1500 VA each (minimum two) and laundry 1500 VA; §220.82 optional method (first 10 kVA at 100 %, remainder at 40 %). Via IAEI Magazine and EC&M summaries."
  - "NEC 2026: Article 120, §120.41 dwelling unit load 2 VA/ft²; §120.13 keeps 3 VA/ft² for the minimum number of branch circuits; Table 120.12 non-dwelling. EC&M, 'Changes to dwelling unit calculations in the 2026 NEC'."
  - "Department of Energy Abu Dhabi, Electricity Wiring Regulations 2020 (EWR-2020-EN-V8-B), clause 3.2.7 and Guidance Note G2 'Estimation of connected load and diversity factors': 100 W per lighting point, 200 W per 13 A socket-outlet; note 7, AC 70–80 % of summer demand; note 8, domestic power density 30–80 W/m², average 55 W/m²."
  - "DEWA Regulations for Electrical Installations, 2017 edition, clause 4.7.1: minimum allowances 100 W per lighting or fan point, 200 W per socket-outlet, 500 W per 15 A socket-outlet (residential), AC at actual rating; clause 4.7.2 demand factor by a qualified engineer."
  - "Bangladesh National Building Code, Part 8 Chapter 1, §1.3.7.5 'Minimum load densities', Table 8.1.17 (single- and multi-family residence 20 W/m² non-AC / 75 W/m² AC; hotels and apartment houses without electric cooking 24 / 75; offices 28 / 75; hospitals 32 / 80; parking 4). Read in the BNBC 2012 (2011 draft) text; confirm in the gazetted BNBC 2020."
  - "Enedis, NMO-RAC_001E v2 (24 March 2025), §3.1.1: individual home connections sized at 12 kVA single-phase or 36 kVA three-phase."
  - "Schneider Electric, Electrical Installation Guide (wiki), chapter A, 'Installed apparent power', Fig. A10: lighting 7–41 VA/m² by lux level; electric convection heating 115–146 VA/m² (houses), 90 VA/m² (flats)."
---

## From a floor plan to a supply request

<figure class="dg"><svg viewBox="0 0 760 560" role="img" aria-label="Flowchart for an early load estimate. Step 1: built-up area of all floors. Step 2: multiply by a load density for lighting and sockets. Step 3, highlighted: add every big fixed load at its own rating, such as AC, EV charger, water heater, cooker, pool and lift. Step 4: apply the authority's demand or diversity factors once. Step 5: convert to amps and choose single or three phase. A side note says to replace the estimate with a circuit-by-circuit load schedule once the layout exists." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="560" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="19" font-weight="800">Early load estimate: area first, big loads by name</text>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M250 136 V160"/><path d="M250 226 V250"/><path d="M250 336 V360"/><path d="M250 426 V450"/>
<path d="M243 152 L250 160 L257 152"/><path d="M243 242 L250 250 L257 242"/><path d="M243 352 L250 360 L257 352"/><path d="M243 442 L250 450 L257 442"/>
</g>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="40" y="76" width="420" height="60" rx="12" fill="#fff"/>
<rect x="40" y="160" width="420" height="66" rx="12" fill="#9CC2FF"/>
<rect x="40" y="250" width="420" height="86" rx="12" fill="#FFB020"/>
<rect x="40" y="360" width="420" height="66" rx="12" fill="#fff"/>
<rect x="40" y="450" width="420" height="66" rx="12" fill="#fff"/>
</g>
<g fill="#0F1B2D" font-size="15">
<text x="60" y="104" font-weight="800">1  Built-up area (all floors, m²)</text>
<text x="60" y="124" font-size="13">not plot area; external loads listed later</text>
<text x="60" y="188" font-weight="800">2  × density for lighting + sockets</text>
<text x="60" y="210" font-size="13">NEC 33 VA/m² · BNBC 20 (no AC) · write the source</text>
<text x="60" y="278" font-weight="800">3  + every big fixed load at its rating</text>
<text x="60" y="300" font-size="13">AC · EV charger · water heater · cooker/hob</text>
<text x="60" y="320" font-size="13">pool pump · lift · heat pump · sauna</text>
<text x="60" y="388" font-weight="800">4  Apply demand / diversity once</text>
<text x="60" y="410" font-size="13">authority's table, not your own guess</text>
<text x="60" y="478" font-weight="800">5  kW → amps → single or three phase</text>
<text x="60" y="500" font-size="13">I = P ÷ (230 × PF)  or  P ÷ (√3 × 400 × PF)</text>
</g>
<rect x="500" y="76" width="220" height="250" rx="14" fill="#fff" stroke="#0F1B2D" stroke-width="3"/>
<g fill="#0F1B2D" font-size="14">
<text x="518" y="104" font-weight="800">Whole-home density</text>
<text x="518" y="132">Abu Dhabi (with AC)</text>
<text x="518" y="152" font-weight="800">30–80 W/m², avg 55</text>
<text x="518" y="184">BNBC minimum, AC</text>
<text x="518" y="204" font-weight="800">75 W/m²</text>
<text x="518" y="236">UK / IEC</text>
<text x="518" y="256" font-weight="800">none given</text>
<text x="518" y="290" font-size="12">Whole-home figures already</text>
<text x="518" y="308" font-size="12">include AC: skip step 3 for AC</text>
</g>
<rect x="500" y="360" width="220" height="156" rx="14" fill="#0F1B2D"/>
<g fill="#fff" font-size="14">
<text x="518" y="390" font-weight="800" fill="#FFB020">Then replace it</text>
<text x="518" y="416">Once rooms are drawn,</text>
<text x="518" y="436">build a load schedule</text>
<text x="518" y="456">circuit by circuit.</text>
<text x="518" y="486" font-size="12">The estimate only reserves</text>
<text x="518" y="503" font-size="12">supply, phases and space.</text>
</g>
<text x="40" y="544" fill="#0F1B2D" font-size="13">Never mix layers: a whole-home W/m² plus the AC listed again counts the AC twice.</text>
</svg><figcaption>A floor-area estimate has two layers: a density for the small loads and a named list for the big ones.</figcaption></figure>

## Why estimate from floor area at all

Before an architect has placed a single socket, somebody needs a number. The utility wants a supply application. The architect wants to know whether a three-storey villa needs a three-phase intake, a bigger meter room or space for a transformer. The client wants a rough budget for the main board and the incoming cable.

That first number comes from **floor area × load density**. It is quick, it's defensible because it comes from a published table, and it's good enough to reserve capacity. It is not good enough to choose a single breaker. Every guide on this site that sizes something (breakers, cables, boards) starts from a circuit-by-circuit schedule; this one is the step before that schedule exists.

Two terms matter:

- **Built-up area** (gross floor area): the sum of every floor. A 5 katha plot (about 335 m²) with a 220 m² footprint on four floors has roughly 880 m² of floor, not 335.
- **Load density**: watts (or VA) per square metre. Some tables give a **minimum connected load**, some a **calculated load** that gets demand factors afterwards, some a **typical demand**. Read the heading before you use the number (more on this in [connected load vs maximum demand](/guides/electrical/connected-load-vs-maximum-demand/)).

## How to calculate it

<div class="fx">Base load      P_base  = A_built-up × d            (d = W/m² or VA/m²)
Big loads      P_fixed = Σ nameplate of AC, EV, heater, cooker, pool, lift …
Estimate       P_est   = P_base + P_fixed     (only if d excludes those loads)
Demand         MD      = apply the authority's demand / diversity factors once
Current        I = MD ÷ (230 × PF)            single-phase
               I = MD ÷ (√3 × 400 × PF)       three-phase</div>

1. **Measure the built-up area** from the architect's area schedule.
2. **Pick one density from one source**, and note the edition. If it is a whole-home figure that already includes AC (Abu Dhabi's 55 W/m², BNBC's 75 W/m²), don't list the AC again in step 3. If it is lighting and sockets only (NEC 3 VA/ft², BNBC's 20 W/m² non-AC column), list every big load.
3. **List the big fixed loads by name**, at their nameplate rating. These are the loads that decide whether the house goes three-phase.
4. **Apply diversity once**, with the same method the authority will use to check you (see [demand factors compared](/guides/electrical/demand-factors-homes-iec-bs7671-nec-bnbc/)).
5. **Convert to current** and compare with the supply sizes the utility offers.

### Typical load densities

| Source | Value | What it covers |
|---|---|---|
| NEC 2023 §220.41 | 3 VA/ft² ≈ 33 VA/m² | Lighting + general receptacles only; kitchen, laundry, fixed appliances added |
| NEC 2026 §120.41 | 2 VA/ft² ≈ 21.5 VA/m² (converted) | Same scope, new edition |
| Abu Dhabi EWR 2020, G2 note 8 | 30–80 W/m², average 55 | Domestic premises at plot level, AC included (AC 70–80 % of summer demand) |
| BNBC Table 8.1.17 | 20 W/m² non-AC / 75 W/m² AC | Minimum load density for single- and multi-family homes |
| Schneider EIG Fig. A10 | 7–41 VA/m² lighting; 90–146 VA/m² electric convection heating | Component figures, not a whole-home value |
| BS 7671 / IET OSG / IEC 60364-1 | not specified | Per-circuit method only |

## Worked examples

### 1. 110 m² air-conditioned apartment, Dhaka

<div class="fx">BNBC minimum, AC column: 110 m² × 75 W/m² = 8.25 kW
Check by listing: 3 split ACs (1.5 t, ≈1.6 kW each)     = 4.8 kW
                  geyser 2 kW, rice cooker/microwave      = 3.0 kW
                  lighting + sockets 110 × 20 W/m²        = 2.2 kW
                                                    total ≈ 10.0 kW</div>

The itemised list is higher than the BNBC minimum: the minimum is a floor, not a target. I'd apply for a supply that covers about 10 kW connected and check the utility's own sanctioned-load rules. At PF 0.9 on single-phase 230 V, 10 kW is 48 A connected; after demand factors the MD is lower, but the AC alone is 23 A on a hot evening. (The split AC input power here is an illustrative figure; use the datasheet.)

### 2. 180 m² two-storey house, UK, heat pump and EV

No W/m² exists in UK practice, so I go straight to the big loads and let the DNO handle the rest:

<div class="fx">Base household (non-electric heating ADMD, ENW EPD283)  ≈ 1.4 kW after diversity
Air-source heat pump, 9 kW thermal, ≈ 3 kW electrical      3 kW
EV charger 32 A × 230 V                                    7.4 kW
Induction hob (handled by the OSG cooker allowance)        assessed per circuit
                                                    MD estimate ≈ 12 kW → 52 A</div>

A 100 A single-phase supply covers it, but the EV charger and the heat pump are both continuous evening loads. That's why the DNO assesses them separately and why load curtailment (BS 7671 Regulation 722.311) is worth designing in. The heat-pump electrical input is an illustrative figure; use the manufacturer's.

### 3. 650 m² villa, Abu Dhabi

<div class="fx">Low   650 × 30 W/m² = 19.5 kW
Avg   650 × 55 W/m² = 35.8 kW
High  650 × 80 W/m² = 52.0 kW
AC share at 70–80 % of summer demand → about 25–29 kW of AC at the average</div>

I'd start from the average, then compare it with the AC load the HVAC engineer gives me. If the AC schedule alone says 40 kW, the villa is at the top of the band, not the middle. At 36 kW and PF 0.9 on 400 V three-phase, the demand is about 58 A per phase. The detailed G2 method (100 W per lighting point, 200 W per socket, AC at its rating, then the G2 diversity factors and 0.9 at the main board) replaces this as soon as the drawings exist; see [diversity between distribution boards](/guides/electrical/diversity-between-distribution-boards/).

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 60364-1:2025, 1.7.2: determine the maximum demand; diversity allowed. No load density given. |
| **UK** | BS 7671:2018+A4:2026, Regulation 311.1; IET On-Site Guide Appendix A per circuit. No W/m². DNOs use ADMD per dwelling (e.g. ENW EPD283: 1.0–1.4 kW without electric heating) plus heat pumps and EV chargers assessed separately. |
| **EU** | HD 60364-1: same principle, no density. France: Enedis sizes home connections at 12 kVA single-phase or 36 kVA three-phase (NMO-RAC_001E, 2025). Germany: DIN 18015-1 governs residential supply planning (figures not reproduced here). |
| **GCC** | Abu Dhabi EWR 2020 G2: 30–80 W/m², average 55 W/m², AC 70–80 % of summer demand. Dubai DEWA 2017 cl. 4.7.1: per-point minimums (100 W lighting point, 200 W socket, 500 W 15 A socket, AC at rating), no W/m². Qatar (KAHRAMAA) and Saudi Arabia (SEC / SBC 401): density figures not verified; check with the local authority. |
| **US** | NEC 2023 §220.41: 3 VA/ft² for lighting and general receptacles, plus §220.52 small-appliance (2 × 1500 VA minimum) and laundry (1500 VA), fixed appliances, then Article 220 demand factors or the §220.82 optional method. NEC 2026: §120.41, 2 VA/ft². |
| **Bangladesh** | BNBC Part 8 Table 8.1.17 minimum load densities: homes 20 W/m² non-AC, 75 W/m² AC. Values read in the 2012 text; confirm in BNBC 2020 and with DESCO, DPDC or REB. |

## In a KNX smart home

- **Add the smart-home loads explicitly.** They are small but always on: KNX bus power supplies, IP router, DALI gateways, network rack, CCTV recorder, access control. Together typically a few hundred watts at 100 %, and they belong on the backup circuit if there is one.
- **LED and DALI lighting are lower than the tables assume.** Old densities were written for fluorescent and incandescent lighting. I keep the published density for the supply application (the authority checks against it) but don't size lighting circuits from it.
- **Plan metering now.** If the estimate says three-phase, reserve space in the main board for a KNX three-phase energy meter on the incomer and one per sub-board. After the first summer you have real kW/m² for that house, which is better than any table.
- **Load management changes the estimate.** If KNX logic will shed the water heater or limit the EV charger when the incomer current is high, write that into the estimate as a stated assumption, with the controlled load and the limit.

## Common mistakes

- Using plot area instead of built-up area.
- Adding the AC on top of a whole-home density that already includes it.
- Treating a minimum load density (BNBC) as the design value.
- Using the NEC's 3 VA/ft² as the whole-home load and forgetting kitchen, laundry and fixed appliances.
- Quoting a W/m² figure without the source and edition.
- Sizing breakers or cables from the W/m² estimate instead of the load schedule.
- Forgetting external loads: pool pumps, garden lighting, gate motors, EV chargers in the car porch.

## Designer's checklist

<ul class="check">
<li>Built-up area from the architect's area schedule, all floors.</li>
<li>One density, one source, edition written down; scope (with or without AC) stated.</li>
<li>Every big fixed load listed at its nameplate: AC, EV, water heating, cooking, pool, lift, heat pump.</li>
<li>Always-on smart-home and network loads added at 100 %.</li>
<li>Demand / diversity applied once, with the authority's method.</li>
<li>Current per phase calculated; single- vs three-phase decision recorded.</li>
<li>Spare capacity for a future EV charger or heat pump stated.</li>
<li>Estimate marked "preliminary, to be replaced by the load schedule".</li>
</ul>

## How I handle this on a remote project

At scope and master blueprint stage I give the client and architect one page: area, density and source, the named big loads, the estimated demand and the supply it implies. That fixes the meter room, the incomer and the main-board space before anything else is drawn. When the per-floor drawings are done, the full load schedule replaces it, and the [BOQ](/guides/electrical/electrical-boq-smart-home-structure-columns/) is priced from that.
