---
title: "PV Sizing: From Daily kWh to kWp with Performance Ratio"
slug: "pv-sizing-daily-kwh-to-kwp-performance-ratio"
date: 2026-12-13T09:01:00+06:00
lastmod: 2026-12-13
label: "system sizing"
description: "Size a home solar array: kWp = daily kWh ÷ (peak sun hours × performance ratio). PR values, PVOUT shortcut, grid caps and worked examples."
image: "/social/2026-12-13-pv-sizing-daily-kwh-to-kwp-performance-ratio/banner.jpg"
tags: ["PV sizing", "kWp", "performance ratio", "peak sun hours", "PVOUT", "Global Solar Atlas", "PVGIS", "IEC 61724-1", "MCS 032", "net metering"]
answer: "**kWp = daily energy (kWh) ÷ (peak sun hours × performance ratio)**. Peak sun hours are the plane-of-array irradiation in kWh/m²/day divided by 1 kW/m². The performance ratio (PR, defined in IEC 61724-1) covers every loss between the datasheet and the meter: heat, inverter, cables, dirt, mismatch. Use **0.75–0.80** for a home rooftop, lower in hot, dusty climates. Example: 20 kWh/day ÷ (4.8 × 0.75) = **5.6 kWp**. Then check the result against the roof, the inverter and the utility's capacity cap."
takeaways:
  - "kWp = E_day ÷ (PSH × PR). PSH comes from the tilted-plane irradiation (GTI), not the horizontal one."
  - "PR = final yield ÷ reference yield (IEC 61724-1). Home rooftops: 0.75–0.80 is a sound design value; French residential systems averaged 0.76."
  - "If you read PVOUT (kWh/kWp/day) from Global Solar Atlas, don't apply PR again: kWp = E_day ÷ PVOUT. PVOUT already includes losses (about 9 % system losses plus temperature)."
  - "Grid-tie: size on annual kWh. Off-grid or backup: size on the worst month."
  - "Round up to whole panels, then check roof area (about 4.7 m² per kWp of 550 W panels), the inverter and the string voltage."
  - "The utility often caps the size: DEWA by connected load, Bangladesh at 70 % of sanctioned load, UK G98 at 16 A per phase."
  - "Allow for ageing: current N-type warranties lose about 1 % in year one, then 0.35–0.4 % a year."
faq:
  - q: "What is a good performance ratio for a home solar system?"
    a: "For design, 0.75–0.80. A large study of French residential systems found an average of 0.76; well-designed plants in cool climates reach 0.82–0.88. Hot roofs, dust, long cable runs and partial shade pull it down, so in the Gulf or South Asia I use 0.75 or lower unless the site is clean and well ventilated."
  - q: "Are peak sun hours the same as daylight hours?"
    a: "No. One peak sun hour is 1 kWh/m² of irradiation, the energy of one hour at the 1000 W/m² test condition. A day with 12 hours of daylight might give 5 peak sun hours. Use the value on the tilted plane of your panels (GTI), not the horizontal value (GHI)."
  - q: "Should I use PSH and PR, or PVOUT?"
    a: "Either, but not both. PSH × PR is transparent and lets you choose your own losses. Global Solar Atlas PVOUT is the specific yield in kWh per kWp that already includes temperature, cable, inverter and soiling losses, so kWp = daily kWh ÷ PVOUT. Applying a PR to PVOUT counts the losses twice."
  - q: "Do I size for the yearly average or the worst month?"
    a: "For a grid-tie system with net metering or export, the yearly average, because the grid balances winter and summer. For an off-grid system or a battery meant to carry the home, the worst month, or you'll run short every winter."
  - q: "Can I install more panels than the utility allows?"
    a: "Usually not on the export side. Dubai caps PV inverter capacity as a share of total connected load (100 % up to 100 kW). Bangladesh's net metering caps it at 70 % of sanctioned load. Saudi Arabia and Qatar cap it at the contracted load. In the UK, a G98 connection is limited to 16 A per phase; anything bigger needs a G99 application."
  - q: "How much bigger should I make the array to allow for degradation?"
    a: "Look at the module warranty. A current N-type datasheet (JinkoSolar Tiger Neo 3.0) gives 1 % loss in year one, then 0.35 % a year. If the system must still meet the load in year 15, add about 5–6 %."
  - q: "How much roof does 1 kWp need?"
    a: "With 550 W modules of about 2.6 m² each, about 4.7 m² of panel per kWp, before walkways, setbacks and row spacing. On a flat roof with tilted rows, plan for roughly twice that."
sources:
  - "IEC 61724-1:2021 (Ed. 2.0), Photovoltaic system performance – Part 1: Monitoring: 13.6.3 final system yield, 13.6.4 reference yield, 14.3.1 performance ratio, 14.3.2 temperature-corrected PR (table of contents; PR = Yf ÷ Yr)."
  - "European Commission JRC, PVGIS user manual (PVGIS 5.3): default system loss 14 % (cables, inverter, dirt or snow on modules); temperature and low-irradiance effects modelled separately."
  - "World Bank / Solargis, Global Solar Atlas 2.0 Technical Report, Table 3.5: default losses soiling 3.5 %, DC cabling 2.0 %, mismatch 0.3 %, inverter 2.0 %, transformer 0.9 %, AC cabling 0.5 %, total 8.9 %; PVOUT = specific yield per 1 kWp."
  - "NREL, PVWatts Version 5 Manual (NREL/TP-6A20-62641): default losses soiling 2 %, shading 3 %, mismatch 2 %, wiring 2 %, connections 0.5 %, LID 1.5 %, nameplate 1 %, availability 3 %; combined ≈ 14.08 %."
  - "Leloux, Narvarte, Trebosc, 'Review of the performance of residential PV systems in France', Renewable and Sustainable Energy Reviews 16(2), 2012, pp. 1369–1376: mean PR 76 %."
  - "Fraunhofer ISE, EU PVSEC 2018 paper on German PV plants: average PR about 82 % (2006–07 plants) and 88 % (2009–11 plants). Fraunhofer ISE Photovoltaics Report (December 2026): EPBT assumption PR 80 %."
  - "MCS 032:2025 Issue 1.0: annual AC output = kWp × Kk × SF (clause 3.1.2), Kk from postcode-zone tables, worked example 3 kWp × 925 × 1.0 = 2,775 kWh. MIS 3002:2025 Issue 1.0."
  - "ENA Engineering Recommendations G98 (≤16 A per phase, type-tested) and G99 (above); edition details via Designing Buildings Wiki."
  - "Germany: EEG 2023 removed the 70 % feed-in limit for new systems up to 25 kWp (from 14 September 2022), DGS; Solarspitzengesetz 2025: new systems without a smart meter limited to 60 % feed-in until control is installed, co2online."
  - "DEWA, DRRG Connection Conditions V4.1 (November 2025), clause 2.2(1)(A): PV capacity cap by total connected load (0–100 kW: 100 %; 100–200 kW: 75 %; 200–400 kW: 50 %; 400–600 kW: 25 %; over 600 kW: 5 %); maximum 1,000 kW."
  - "ECRA, Regulatory Framework for Small-Scale Solar PV Systems (ERD-TA-012 V02/19): 1 kW–2 MW, capacity ≤ contracted load (5.2), ≤ 15 % of the distribution transformer rating (7.2.2), net billing."
  - "KAHRAMAA, KM-PW-PL01 v1 (14 May 2024): 1 kW–25 MW, capacity ≤ customer's contracted load (2.3, 11.1), net billing."
  - "NFPA 70, NEC 2023, 705.12(B)(2) load-side connection busbar rule (120 % rule), via GreenLancer summary."
  - "SREDA, Net Metering Guidelines 2018 (Bangladesh), 3.3(ii): generator AC capacity ≤ 70 % of sanctioned load; 3.3(i) three-phase consumers."
  - "JinkoSolar, Tiger Neo 3.0 datasheet (N-66QL6-BDV, 2025): 1 % first-year degradation, 0.35 %/yr linear, 88.25 % at year 30."
---

## One line of arithmetic, three numbers that matter

<figure class="dg"><svg viewBox="0 0 760 540" role="img" aria-label="PV sizing flow. Daily energy in kilowatt-hours is divided by peak sun hours from the tilted-plane irradiation and by the performance ratio, highlighted, to give kilowatts peak. Then divide by the module wattage and round up to whole panels. Three checks follow: roof area, inverter and string voltage, and the utility's capacity cap. Example: 20 kWh per day divided by 4.8 times 0.75 equals 5.6 kWp, which is 11 panels of 550 watts, 6.05 kWp." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="540" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="19" font-weight="800">kWp = daily kWh ÷ (PSH × PR)</text>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="40" y="78" width="200" height="104" rx="14" fill="#fff"/>
<rect x="280" y="78" width="200" height="104" rx="14" fill="#9CC2FF"/>
<rect x="520" y="78" width="200" height="104" rx="14" fill="#FFB020"/>
</g>
<g fill="#0F1B2D" text-anchor="middle">
<text x="140" y="110" font-size="16" font-weight="800">Daily energy</text>
<text x="140" y="136" font-size="14">meter bills or</text>
<text x="140" y="156" font-size="14">KNX energy logs</text>
<text x="140" y="174" font-size="13" font-weight="800">20 kWh/day</text>
<text x="380" y="110" font-size="16" font-weight="800">Peak sun hours</text>
<text x="380" y="136" font-size="14">GTI kWh/m²/day</text>
<text x="380" y="156" font-size="14">÷ 1 kW/m²</text>
<text x="380" y="174" font-size="13" font-weight="800">4.8 h</text>
<text x="620" y="110" font-size="16" font-weight="800">Performance ratio</text>
<text x="620" y="136" font-size="14">heat, inverter,</text>
<text x="620" y="156" font-size="14">cables, dust</text>
<text x="620" y="174" font-size="13" font-weight="800">0.75</text>
</g>
<g fill="#0F1B2D" font-size="26" font-weight="800" text-anchor="middle"><text x="260" y="140">÷</text><text x="500" y="140">×</text></g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" fill="none"><path d="M380 182 V220"/><path d="M373 212 L380 220 L387 212"/><path d="M380 286 V320"/><path d="M373 312 L380 320 L387 312"/><path d="M380 386 V404"/><path d="M140 404 H620"/><path d="M140 404 V424"/><path d="M380 404 V424"/><path d="M620 404 V424"/></g>
<rect x="230" y="220" width="300" height="66" rx="14" fill="#0F1B2D"/>
<text x="380" y="250" fill="#FFB020" font-size="18" font-weight="800" text-anchor="middle">20 ÷ (4.8 × 0.75) = 5.6 kWp</text>
<text x="380" y="273" fill="#fff" font-size="13" text-anchor="middle">grid-tie: annual average · off-grid: worst month</text>
<rect x="230" y="320" width="300" height="66" rx="14" fill="#fff" stroke="#0F1B2D" stroke-width="3"/>
<text x="380" y="348" fill="#0F1B2D" font-size="16" font-weight="800" text-anchor="middle">÷ 550 W → 10.2 → 11 panels</text>
<text x="380" y="371" fill="#0F1B2D" font-size="13" text-anchor="middle">always round up: 6.05 kWp</text>
<g stroke="#0F1B2D" stroke-width="3" fill="#fff">
<rect x="40" y="424" width="200" height="76" rx="12"/><rect x="280" y="424" width="200" height="76" rx="12"/><rect x="520" y="424" width="200" height="76" rx="12"/>
</g>
<g fill="#0F1B2D" text-anchor="middle">
<text x="140" y="456" font-size="15" font-weight="800">Roof area</text><text x="140" y="480" font-size="13">≈ 4.7 m² per kWp</text>
<text x="380" y="456" font-size="15" font-weight="800">Inverter + strings</text><text x="380" y="480" font-size="13">cold Voc, MPPT range</text>
<text x="620" y="456" font-size="15" font-weight="800">Utility cap</text><text x="620" y="480" font-size="13">connected / sanctioned load</text>
</g>
<text x="40" y="526" fill="#0F1B2D" font-size="13">Using Global Solar Atlas PVOUT instead? kWp = kWh/day ÷ PVOUT. Don't apply PR twice.</text>
</svg><figcaption>Three inputs give the array size; three checks decide whether you can build it.</figcaption></figure>

## The three numbers

**Daily energy (E, kWh/day).** What the system has to deliver. For an existing home, take twelve months of bills and divide by 365. For a new build, use the load estimate and expected running hours. In a KNX home, the energy meters on each board give you this directly, by month and by circuit.

**Peak sun hours (PSH, h/day).** The solar energy that reaches the panel surface in a day, expressed as hours at the 1000 W/m² test level. A site with 4.8 kWh/m²/day on the tilted plane has 4.8 PSH. Take it from Global Solar Atlas (GTI at your tilt) or PVGIS; see [peak sun hours from Global Solar Atlas or PVGIS](/guides/solar/peak-sun-hours-global-solar-atlas-pvgis/) and [GHI vs GTI](/guides/solar/ghi-gti-dni-dhi-irradiance-explained/). Using the horizontal value (GHI) undersizes the array whenever the panels are tilted towards the sun.

**Performance ratio (PR).** IEC 61724-1 defines it as **final yield ÷ reference yield**: kWh delivered per kWp, divided by the kWh/m² that fell on the panels per 1 kW/m². It is the share of the "datasheet energy" you actually get. It collects every loss in one number:

- **Temperature**: panels on a 65 °C roof lose 10–15 % of their power (see [temperature coefficient and NOCT](/guides/solar/solar-panel-temperature-coefficient-noct/)).
- **Inverter**: about 2–4 %.
- **DC and AC cables**: 1–3 % (see [DC cable sizing](/guides/solar/solar-cable-h1z2z2-k-dc-cable-sizing/)).
- **Soiling**: 2–5 % or much more on a dusty, rarely cleaned roof.
- **Mismatch, shading, availability**: the rest.

## How to calculate

<div class="fx">PSH  = H_POA (kWh/m²/day) ÷ 1 kW/m²
kWp  = E_day ÷ (PSH × PR)
     = E_day ÷ PVOUT                  (if PVOUT in kWh/kWp/day is used)
N    = kWp × 1000 ÷ P_module → round up
E_year ≈ kWp_installed × PSH × PR × 365</div>

### Which PR to use

| Source | Value | What it means |
|---|---|---|
| French residential fleet (Leloux et al., 2012) | mean 0.76 | Real rooftop homes |
| German plants (Fraunhofer ISE) | 0.82 (2006–07) to 0.88 (2009–11) | Well-built plants, cool climate |
| PVWatts default losses | 14.08 % before temperature | Combined system losses (×0.86) |
| PVGIS default system loss | 14 % | Cables, inverter, dirt; temperature modelled separately |
| Global Solar Atlas defaults | 8.9 % | Built into PVOUT |
| My design value, home rooftop | 0.75–0.80 | 0.70–0.75 hot, dusty, flush-mounted |

## Worked examples

### 1. Dhaka house, net metering, 20 kWh/day

Global Solar Atlas at a Dhaka site gives GTI 4.78 kWh/m²/day at the optimum 23° tilt and PVOUT 3.80 kWh/kWp/day.

<div class="fx">PSH route:   20 ÷ (4.78 × 0.75) = 5.58 kWp → 11 × 550 W = 6.05 kWp
PVOUT route: 20 ÷ 3.80          = 5.26 kWp → 10 × 550 W = 5.50 kWp
Implied PR in PVOUT: 3.80 ÷ 4.78 = 0.79</div>

The PVOUT route gives a smaller array because its default losses (8.9 % plus temperature) are lighter than a dusty Dhaka roof. I'd install 11 panels. Then the net-metering cap: the inverter AC capacity may not exceed **70 % of the sanctioned load**, and only three-phase consumers qualify. With a 10 kW sanctioned load, a 6 kW inverter (60 %) is within the cap.

### 2. UK semi-detached, 3,000 kWh a year

The UK method (MCS 032:2025) works on annual output: kWh = kWp × Kk × SF, where Kk comes from the postcode zone table and SF is the shading factor.

<div class="fx">Using Kk = 925 (the figure in MCS 032's own worked example) and SF = 1.0:
kWp = 3,000 ÷ 925 = 3.24 kWp → 8 × 440 W = 3.52 kWp
Inverter ≤ 3.68 kW (16 A single-phase) → G98 notification, no prior approval</div>

Two cautions. First, a UK home uses most of its electricity in winter evenings and the array makes most in summer middays, so annual "100 % solar" still means buying from the grid in December; a battery or a heat-pump schedule changes the economics more than an extra panel. Second, look up the real Kk for your postcode and orientation in MCS 032; 925 is only the example's value.

### 3. Dubai villa, 60 kWh/day

<div class="fx">Assume GTI = 6.0 kWh/m²/day (read your site's value from Global Solar Atlas)
PR = 0.75 (hot roof, dust)
kWp = 60 ÷ (6.0 × 0.75) = 13.3 kWp → 25 × 550 W = 13.75 kWp
DEWA cap: total connected load 45 kW → up to 100 % → 13.75 kWp fits</div>

Roof check: 25 panels × 2.6 m² ≈ 65 m² of module area, about 100–130 m² of roof with access paths and rows. Most villas have it. In the Gulf, cleaning frequency moves the yield more than the choice of panel brand: write a cleaning interval into the handover.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 61724-1:2021 defines yields and PR (14.3.1) and temperature-corrected PR (14.3.2). No sizing rule: size comes from the load and the site. |
| **UK** | MCS 032:2025: kWh = kWp × Kk × SF; MIS 3002:2025 for installation. ENA G98 up to 16 A per phase (3.68 kW single-phase), G99 above, export limitation under G100. |
| **EU** | PVGIS (JRC) is the reference yield tool, default 14 % system loss. Germany: EEG 2023 dropped the 70 % feed-in cap for new systems up to 25 kWp; from 2025 (Solarspitzengesetz) new systems without a smart meter feed in at most 60 % until control is fitted. Other states: check the national scheme. |
| **GCC** | Dubai: DEWA Connection Conditions V4.1 cap PV at 100 % of total connected load up to 100 kW (75 % to 200 kW, 50 % to 400 kW, 25 % to 600 kW, 5 % above; max 1 MW). Saudi Arabia: ECRA, 1 kW–2 MW, ≤ contracted load and ≤ 15 % of the distribution transformer, net billing. Qatar: KAHRAMAA, ≤ contracted load, net billing. Abu Dhabi: cap not verified; check with ADDC/AADC. |
| **US** | No sizing rule in the NEC; PVWatts (default losses ≈ 14 %) is the common yield tool. The interconnection is limited by the busbar 120 % rule, NEC 2023 705.12(B)(2), and by the utility's interconnection rules. |
| **Bangladesh** | SREDA Net Metering Guidelines 2018: AC capacity ≤ 70 % of sanctioned load, three-phase consumers only. A 2025 revision has been reported; check the current guideline. |

## In a KNX smart home

- **Get E from the meters, not from guesses.** KNX energy meters per board log kWh by hour. A month of data shows when the house uses energy, which tells you how much of the solar output you'll use directly.
- **Shift loads into the solar window.** KNX logic can run the water heater, pool pump, washing machine or EV charger when the inverter reports surplus (read over Modbus TCP via a gateway). Higher self-consumption is worth more than extra panels where export pays little.
- **Show PR to the client.** Divide the inverter's daily kWh by kWp × the irradiance from a small irradiance sensor or the weather service, and show it on the KNX visualisation. A falling PR means dirty panels or a failed string.

## Common mistakes

- Using GHI (horizontal) instead of GTI (tilted plane) for PSH.
- Applying PR to Global Solar Atlas PVOUT, which already includes losses.
- Using PR 0.9 or 1.0 because a brochure said so.
- Sizing an off-grid system on the annual average instead of the worst month.
- Rounding down to a whole number of panels.
- Forgetting the utility cap and designing an array that can't be connected.
- Ignoring degradation when the client wants the system to cover the load for 20 years.

## Designer's checklist

<ul class="check">
<li>Daily kWh from 12 months of bills or meter data (or the load estimate for a new build).</li>
<li>PSH from GTI at the real tilt and azimuth; source and coordinates recorded.</li>
<li>PR chosen and justified (0.75–0.80 rooftop; lower for heat and dust), or PVOUT used without PR.</li>
<li>Grid-tie on the annual figure; off-grid on the worst month.</li>
<li>Panel count rounded up; roof area checked with access and row spacing.</li>
<li>String count and voltage checked against the inverter (cold Voc, MPPT window).</li>
<li>Utility cap and connection procedure checked (G98/G99, DEWA, ECRA, KAHRAMAA, SREDA).</li>
<li>Degradation allowance stated.</li>
</ul>

## How I handle this on a remote project

In the scope phase I size the array from the client's bills and the site's Global Solar Atlas data, and show both routes (PSH × PR and PVOUT) so the client sees the range. The BOQ then carries two module and inverter options at that size. On the drawings, the roof layout proves the panel count fits; at commissioning, KNX shows the first month's real PR against the design value.
