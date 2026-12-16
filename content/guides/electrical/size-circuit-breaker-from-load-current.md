---
title: "How to Size a Circuit Breaker from Load Current (230 V, 400 V and US 240 V)"
slug: "size-circuit-breaker-from-load-current"
date: 2026-12-05T19:40:00+06:00
lastmod: 2026-12-05
label: "protection"
description: "Step-by-step breaker sizing for home circuits: load current formulas, kW-to-amps shortcuts, the Ib ≤ In ≤ Iz rule, NEC's 125 % rule and worked examples."
image: "/social/2026-12-05-size-circuit-breaker-from-load-current/banner.jpg"
tags: ["breaker sizing", "MCB", "load current", "EV charger", "NEC 125%", "BS 7671", "smart home electrical"]
answer: "Work out the circuit's design current **Ib** from the load (I = P ÷ (V × PF), or ÷ √3 for three-phase), pick the next standard breaker rating **In ≥ Ib**, then make sure the cable's current-carrying capacity after derating is **Iz ≥ In**. Under the US NEC, continuous loads need the breaker at **125 %** of the load. Finally choose the curve (B/C/D) and check the breaking capacity."
takeaways:
  - "The breaker protects the **cable**, so it is sized between the load current and the cable rating: **Ib ≤ In ≤ Iz**."
  - "Single-phase: I = P ÷ (V × PF). Three-phase: I = P ÷ (√3 × V × PF)."
  - "Quick factors: 230 V ≈ 4.35 A/kW (PF 1) · 400 V three-phase ≈ 1.6 A/kW (PF 0.9) · US 240 V ≈ 4.2 A/kW."
  - "NEC: continuous loads (3 h or more) need a breaker of at least 125 % of the load current; IEC/BS 7671 have no blanket 125 % rule."
  - "Always round **up** to a standard rating; never pick a breaker bigger than the cable can carry."
  - "For appliances with a nameplate MOCP/MCB value (AC units, heat pumps, EV chargers), the manufacturer's value wins."
  - "KNX actuator channels must also be rated for the load current and its inrush."
faq:
  - q: "Why not just use a bigger breaker to stop it tripping?"
    a: "Because the breaker protects the cable. If In is bigger than the cable's rating Iz, the cable can overheat for hours without the breaker tripping. Fix the cause (load too high, wrong curve, fault) instead."
  - q: "What power factor should I use?"
    a: "Use the appliance datasheet. Without one: 1.0 for resistive heaters and kettles, 0.9–0.95 for modern inverter appliances and LED drivers with PFC, 0.8 for small induction motors. If the load is given in kVA or VA, no power factor is needed."
  - q: "Does the 125 % rule apply in the UK, EU or GCC?"
    a: "Not as a blanket rule. BS 7671 and IEC 60364 size from the design current Ib and the cable's derated capacity. But equipment manufacturers (EV chargers, heat pumps) often specify a breaker above the running current, and that instruction applies everywhere."
  - q: "What standard breaker sizes exist?"
    a: "IEC 60898-1 preferred ratings: 6, 10, 13, 16, 20, 25, 32, 40, 50, 63 A (then 80, 100, 125 A). Availability varies by market; 13 A and 25 A are less common in some countries. US standard sizes (NEC 240.6): 15, 20, 25, 30, 35, 40, 45, 50, 60 A and up."
  - q: "How do I size the breaker for a 7.4 kW EV charger?"
    a: "7.4 kW at 230 V is 32 A. Under BS 7671/IEC, a 32 A breaker on a cable rated at least 32 A after derating (often 6–10 mm² depending on length and installation method), with the RCD type the charger requires. Under the NEC, the charger is a continuous load, so 32 A × 1.25 = 40 A breaker and a conductor rated for it."
sources:
  - "IEC 60364-4-43, Regulation 433.1 (coordination between conductors and overload protective devices: Ib ≤ In ≤ Iz, I2 ≤ 1.45 Iz)."
  - "BS 7671:2018+A2:2022, Regulation 433.1.1 and Appendix 4 (current-carrying capacity and rating factors)."
  - "IEC 60898-1 (preferred rated currents, conventional tripping current I2 = 1.45 In)."
  - "NFPA 70 (NEC) 2023: 210.19(A), 210.20(A) (continuous loads, 125 %), 240.4, 240.6(A) (standard ratings), 440 (AC equipment), 625.41 (EV charging, 125 %)."
  - "IEC 60364-5-52: selection of wiring systems and derating factors."
---

## The method in one flowchart

<figure class="dg"><svg viewBox="0 0 760 560" role="img" aria-label="Flowchart for sizing a circuit breaker: calculate load current, apply continuous-load factor under NEC, choose next standard rating, check cable capacity after derating, choose trip curve, check breaking capacity" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="560" fill="#EEF3FA" rx="18"/>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<rect x="230" y="20" width="300" height="56" rx="14" fill="#9CC2FF"/>
<rect x="230" y="104" width="300" height="56" rx="14" fill="#fff"/>
<rect x="230" y="188" width="300" height="56" rx="14" fill="#fff"/>
<rect x="230" y="272" width="300" height="56" rx="14" fill="#FFB020"/>
<rect x="230" y="356" width="300" height="56" rx="14" fill="#fff"/>
<rect x="230" y="440" width="300" height="56" rx="14" fill="#9CC2FF"/>
<rect x="560" y="272" width="170" height="56" rx="14" fill="#fff"/>
<line x1="380" y1="76" x2="380" y2="104"/><line x1="380" y1="160" x2="380" y2="188"/><line x1="380" y1="244" x2="380" y2="272"/><line x1="380" y1="328" x2="380" y2="356"/><line x1="380" y1="412" x2="380" y2="440"/>
<line x1="530" y1="300" x2="560" y2="300"/>
<path d="M645 272 C645 210 600 216 530 216" fill="none"/>
</g>
<g fill="#0F1B2D" font-size="15" text-anchor="middle">
<text x="380" y="45" font-weight="800">1. Load (kW / kVA / A)</text><text x="380" y="65" font-size="13">from datasheet or load list</text>
<text x="380" y="129" font-weight="700">2. Design current Ib</text><text x="380" y="149" font-size="13">P ÷ (V × PF), three-phase ÷ √3</text>
<text x="380" y="213" font-weight="700">3. NEC continuous load? × 1.25</text><text x="380" y="233" font-size="13">or manufacturer's MCB/MOCP</text>
<text x="380" y="297" font-weight="800">4. Next standard In ≥ Ib</text><text x="380" y="317" font-size="13">6, 10, 16, 20, 25, 32, 40 …</text>
<text x="380" y="381" font-weight="700">5. Curve B / C / D</text><text x="380" y="401" font-size="13">inrush vs loop impedance</text>
<text x="380" y="465" font-weight="800">6. Breaking capacity ≥ PSCC</text><text x="380" y="485" font-size="13">6 kA / 10 kA at the board</text>
<text x="645" y="297" font-weight="700">Cable Iz ≥ In?</text><text x="645" y="317" font-size="13">after derating</text>
<text x="655" y="250" font-size="13">No → bigger cable</text>
</g>
</svg><figcaption>Size the breaker between the load and the cable. Steps 5 and 6 have their own guides.</figcaption></figure>

## Step 1–2: from load to design current (Ib)

<div class="fx">Single-phase:  Ib = P ÷ (V × PF)
Three-phase:   Ib = P ÷ (√3 × VL-L × PF)
From kVA:      Ib = S ÷ V             (single-phase)
               Ib = S ÷ (√3 × VL-L)   (three-phase)</div>

Quick factors (amps per kW; full charts in [kW to amps](/guides/electrical/kw-to-amps-230v-400v-120-240v/)):

| Supply | PF 1.0 | PF 0.9 | PF 0.8 |
|---|---|---|---|
| 230 V single-phase (UK, EU, GCC) | 4.35 | 4.83 | 5.43 |
| 400 V three-phase (UK, EU, GCC) | 1.44 | 1.60 | 1.80 |
| 120 V (US) | 8.33 | 9.26 | 10.42 |
| 240 V split-phase (US) | 4.17 | 4.63 | 5.21 |

For transformers on the secondary side: 415 V → **1.39 A per kVA**; 400 V → 1.44 A per kVA.

## Step 3: the continuous-load rule (US only, as a blanket rule)

The NEC treats a load that runs **3 hours or more** as continuous and requires the breaker to be at least **125 %** of it (210.19(A), 210.20(A)), unless the breaker is listed for 100 % operation. EV chargers carry their own 125 % requirement (625.41).

IEC 60364 and BS 7671 don't apply a blanket 125 %. Instead, the design current is the real maximum, and the **cable** is derated for ambient temperature, grouping and insulation. In practice, manufacturers of EV chargers, heat pumps and inverter ACs specify the protective device, and that instruction applies in every region.

## Step 4: pick the standard rating and check the cable

<div class="fx">Ib ≤ In ≤ Iz          (IEC 60364-4-43, 433.1 · BS 7671 433.1.1)
I2 ≤ 1.45 × Iz       (automatically met by IEC 60898 MCBs, because I2 = 1.45 × In)</div>

- **In**: next standard rating at or above Ib.
- **Iz**: the cable's current-carrying capacity **after** correction factors for ambient temperature (Ca), grouping (Cg) and thermal insulation (Ci). In a hot GCC loft or a bundle of cables in a KNX actuator cabinet, these factors can cut a cable's rating by 30 % or more.
- If Iz < In, increase the cable size, not the breaker.

## Worked examples

**Apartment (UK/EU/GCC, 230 V) – 2.2 kW inverter split AC**
- Ib = 2200 ÷ (230 × 0.9) = **10.6 A**
- Manufacturer specifies a C16 → **In = 16 A, C curve**
- Cable 2.5 mm² twin & earth, Iz ≈ 20–27 A depending on installation method → OK
- US equivalent at 240 V: 10.2 A; for AC equipment use the nameplate **MOCP** (NEC 440), commonly 15 or 20 A.

**Two-storey house – 7.4 kW EV charger**
- Ib = 7400 ÷ 230 = **32 A** (resistive-like, PF ≈ 1)
- UK/EU/GCC: **32 A** MCB or RCBO, RCD Type A + 6 mA DC detection or Type B (see [MCB vs RCCB vs RCBO](/guides/electrical/mcb-vs-rccb-vs-rcbo/)); cable 6–10 mm² depending on length, voltage drop and derating.
- US: continuous load → 32 × 1.25 = 40 → **40 A** breaker and a conductor rated for 40 A.

**Villa (400 V three-phase) – 9 kW pool heat pump**
- Ib = 9000 ÷ (√3 × 400 × 0.9) = 9000 ÷ 623.5 = **14.4 A** per phase
- **In = 16 A**, C curve (compressor start), three-pole MCB or motor-rated device as the manufacturer specifies
- Cable 2.5–4 mm² four-core after derating for an outdoor run in 45 °C+ ambient (GCC summer): check Ca.

**Motor example from industrial practice** (not typical in a home, but often asked): a 20 hp motor = 20 × 0.746 = 14.9 kW; at 400 V, PF 0.8: Ib ≈ 26.9 A. Under the NEC approach × 1.25 = 33.6 A → **40 A**. In real motor circuits use a motor-protection circuit breaker (MPCB) or the motor code rules (NEC 430), not a plain MCB.

## Regional notes

| Region | How breakers are sized |
|---|---|
| **IEC / EU** | Ib ≤ In ≤ Iz with derating per IEC 60364-5-52; national annexes give cable tables. |
| **UK** | Same rule (BS 7671 433.1.1), cable ratings and rating factors in Appendix 4; diversity from the IET On-Site Guide. |
| **GCC** | IEC/BS method; design ambient temperatures are high (often 40–50 °C), so temperature derating matters more. Check DEWA/ADDC/KAHRAMAA/SBC tables for the project. |
| **US** | NEC 240.4 (conductor protection), 240.6 (standard sizes), 125 % for continuous loads, equipment nameplate MOCP for HVAC (Article 440) and EVSE (625). |
| **Bangladesh** | BNBC 2020 Part 8 follows the IEC approach; apply the same Ib ≤ In ≤ Iz check. |

## In a KNX smart home

- **Actuator channel vs breaker.** A KNX switch actuator channel (often 10, 16 or 20 A) must carry Ib and survive the load's inrush. The breaker can be equal to or below the channel's rating; it should not be above it if the channel's datasheet states a maximum upstream protection.
- **Heating and blind actuators** often share one supply terminal for several channels; size the feed breaker for the sum of simultaneous channel loads, not one channel.
- **Small DC loads** (KNX PSU, DALI PSU, IP router, Wi-Fi access points) are typically grouped on a B6 or B10 RCBO; the PSU datasheet gives the recommended device.
- **Energy monitoring.** If the KNX system meters circuits (actuators with current detection or DIN-rail meters), set alarms at about 80 % of In so the owner hears about overload before the breaker trips.

## Common mistakes

- Sizing the breaker to the cable instead of the load (oversized breaker, nuisance-free but unprotected appliance).
- Forgetting derating in hot lofts, ceiling voids and packed KNX cabinets.
- Applying the NEC 125 % rule in IEC countries "for safety" and then forgetting the cable must match the bigger breaker.
- Using a power factor of 1 for motor loads.
- Ignoring the manufacturer's specified breaker for EV chargers, heat pumps and AC units.

## Designer's checklist

<ul class="check">
<li>Ib calculated for every circuit from datasheet values (P, V, PF, phases).</li>
<li>Manufacturer-specified protective devices noted and used.</li>
<li>US projects: 125 % applied to continuous loads and EVSE.</li>
<li>In is the next standard rating ≥ Ib.</li>
<li>Iz after derating ≥ In; cable upsized where not.</li>
<li>KNX actuator channel rating and inrush limits respected.</li>
<li>Curve chosen and Zs checked; breaking capacity ≥ prospective fault current at the board.</li>
</ul>

## How I handle this on a remote project

My load schedule calculates Ib, In, curve, cable size and the KNX actuator channel for every circuit in one sheet, for the region's code. The electrician gets a circuit schedule and board drawings with those values filled in, and the BOQ lists the breakers in two brand options, so nothing is guessed on site.
