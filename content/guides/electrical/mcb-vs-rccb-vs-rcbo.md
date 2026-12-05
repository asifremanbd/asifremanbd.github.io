---
title: "MCB vs RCCB vs RCBO: Which Protection Goes Where in a Smart Home?"
slug: "mcb-vs-rccb-vs-rcbo"
date: 2026-12-05T14:00:00+06:00
lastmod: 2026-12-05
label: "protection"
description: "What an MCB, RCCB and RCBO each protect against, which RCD type a smart home needs, and how to lay out a board so one fault never takes down your KNX system."
image: "/social/2026-12-05-mcb-vs-rccb-vs-rcbo/banner.jpg"
tags: ["MCB", "RCCB", "RCBO", "RCD", "consumer unit", "KNX", "smart home electrical"]
answer: "An **MCB** protects the cable against overload and short circuit. An **RCCB** protects people against electric shock by tripping on earth leakage, but gives no overcurrent protection. An **RCBO** does both in one device, per circuit. In a smart home, RCBOs on every final circuit (or at least on lighting, sockets and the KNX supply) stop one fault from blacking out the whole house and the control system with it."
takeaways:
  - "MCB = overload + short-circuit protection for the cable. It does **not** detect earth leakage."
  - "RCCB = earth-leakage (shock) protection only. It must always be backed by an MCB or fuse."
  - "RCBO = MCB + RCD in one module, protecting a single circuit."
  - "Use **30 mA** RCD protection on socket circuits up to 32 A; UK and US rules go further (lighting, bathrooms, kitchens)."
  - "Choose RCD **Type A** as a minimum in a modern home; EV chargers and some inverters need Type B or a 6 mA DC detector."
  - "Give the KNX power supply its own RCBO so a leakage fault on a socket circuit cannot shut down the bus."
  - "Leakage from LED drivers and electronics adds up: keep it under 30 % of the RCD's rating per device (≈ 9 mA on 30 mA)."
faq:
  - q: "Can I use an RCCB instead of an MCB?"
    a: "No. An RCCB only measures the imbalance between line and neutral. A short circuit or overload between line and neutral is balanced, so the RCCB will not trip and the cable can overheat. An RCCB always needs an MCB, RCBO or fuse for overcurrent protection."
  - q: "Is an RCBO better than an RCCB plus MCBs?"
    a: "For selectivity, yes. With one RCCB feeding several MCBs, a single leakage fault switches off every circuit on that RCCB. With an RCBO per circuit, only the faulty circuit goes off. RCBOs cost more and take the same DIN width as an MCB on most current ranges."
  - q: "What is the difference between RCD, RCCB and GFCI?"
    a: "RCD (residual current device) is the family name. An RCCB is an RCD without overcurrent protection (IEC 61008-1); an RCBO is an RCD with it (IEC 61009-1). In North America the equivalent personal-protection device is a GFCI, which trips at about 4–6 mA instead of 30 mA."
  - q: "Which RCD type do I need for an EV charger?"
    a: "Type B, or Type A combined with 6 mA DC fault detection (an RDC-DD). Many wallboxes include the 6 mA DC detection, so a Type A RCBO is enough upstream; check the charger's installation manual."
  - q: "Why does my RCD trip when the KNX lighting switches on?"
    a: "Usually accumulated earth leakage from many LED drivers on one RCD, or a neutral shared between two RCD-protected circuits. Split the drivers across RCBOs, keep each circuit's neutral on its own device, and check driver leakage figures in the datasheet."
  - q: "Do I still need RCD protection if the house has a good earth?"
    a: "Yes. Earthing makes a fault trip the protective device; the 30 mA RCD is additional protection for when a person touches a live part directly. Most codes require both."
sources:
  - "IEC 60898-1: Circuit-breakers for overcurrent protection for household and similar installations."
  - "IEC 61008-1 (RCCB) and IEC 61009-1 (RCBO); IEC 62423 (Type F and Type B RCDs)."
  - "IEC 60364-4-41, Regulation 411.3.3: additional protection by 30 mA RCD."
  - "BS 7671:2018+A2:2022, Regulations 411.3.3, 411.3.4, 531.3.2, 531.3.3, Section 701 and 722.531.3.101; IET On-Site Guide."
  - "NFPA 70 (NEC) 2023, Sections 210.8 (GFCI) and 210.12 (AFCI)."
  - "IEC 62606 (AFDD) and BS 7671 Regulation 421.1.7."
---

## The three devices in one picture

<figure class="dg"><svg viewBox="0 0 760 420" role="img" aria-label="Comparison of a split-load board with RCCBs feeding groups of MCBs versus a board with one RCBO per circuit" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="420" fill="#EEF3FA" rx="18"/>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none">
<rect x="30" y="60" width="330" height="320" rx="16" fill="#fff"/>
<rect x="400" y="60" width="330" height="320" rx="16" fill="#fff"/>
<rect x="55" y="95" width="60" height="70" rx="6" fill="#9CC2FF"/>
<rect x="135" y="95" width="60" height="70" rx="6" fill="#FFB020"/>
<rect x="250" y="95" width="60" height="70" rx="6" fill="#FFB020"/>
<line x1="165" y1="165" x2="165" y2="200"/><line x1="280" y1="165" x2="280" y2="200"/>
<line x1="85" y1="165" x2="85" y2="185"/><line x1="85" y1="185" x2="280" y2="185"/>
<line x1="120" y1="200" x2="210" y2="200"/><line x1="240" y1="200" x2="330" y2="200"/>
<rect x="110" y="215" width="28" height="55" rx="4"/><rect x="151" y="215" width="28" height="55" rx="4"/><rect x="192" y="215" width="28" height="55" rx="4"/>
<rect x="230" y="215" width="28" height="55" rx="4"/><rect x="271" y="215" width="28" height="55" rx="4"/><rect x="312" y="215" width="28" height="55" rx="4"/>
<line x1="124" y1="200" x2="124" y2="215"/><line x1="165" y1="200" x2="165" y2="215"/><line x1="206" y1="200" x2="206" y2="215"/>
<line x1="244" y1="200" x2="244" y2="215"/><line x1="285" y1="200" x2="285" y2="215"/><line x1="326" y1="200" x2="326" y2="215"/>
<rect x="425" y="95" width="60" height="70" rx="6" fill="#9CC2FF"/>
<line x1="455" y1="165" x2="455" y2="190"/><line x1="455" y1="190" x2="705" y2="190"/>
<rect x="440" y="210" width="34" height="60" rx="4" fill="#FFB020"/><rect x="484" y="210" width="34" height="60" rx="4" fill="#FFB020"/><rect x="528" y="210" width="34" height="60" rx="4" fill="#FFB020"/>
<rect x="572" y="210" width="34" height="60" rx="4" fill="#FFB020"/><rect x="616" y="210" width="34" height="60" rx="4" fill="#FFB020"/><rect x="660" y="210" width="34" height="60" rx="4" fill="#FFB020"/>
<line x1="457" y1="190" x2="457" y2="210"/><line x1="501" y1="190" x2="501" y2="210"/><line x1="545" y1="190" x2="545" y2="210"/><line x1="589" y1="190" x2="589" y2="210"/><line x1="633" y1="190" x2="633" y2="210"/><line x1="677" y1="190" x2="677" y2="210"/>
</g>
<g fill="#0F1B2D" font-size="15" text-anchor="middle">
<text x="195" y="42" font-weight="800" font-size="19">Split-load board</text>
<text x="565" y="42" font-weight="800" font-size="19">RCBO board</text>
<text x="85" y="135">Main</text><text x="85" y="152">switch</text>
<text x="165" y="135" font-weight="700">RCCB 1</text><text x="280" y="135" font-weight="700">RCCB 2</text>
<text x="455" y="135">Main</text><text x="455" y="152">switch</text>
<text x="225" y="295">6 MCBs share 2 RCCBs</text>
<text x="565" y="295">1 RCBO per circuit</text>
<text x="195" y="335" font-size="14">Leakage on 1 socket circuit →</text>
<text x="195" y="355" font-size="14" font-weight="700">3 circuits go dark (incl. KNX PSU)</text>
<text x="565" y="335" font-size="14">Leakage on 1 socket circuit →</text>
<text x="565" y="355" font-size="14" font-weight="700">only that circuit trips</text>
</g>
</svg><figcaption>Split-load board vs RCBO board: same protection, very different consequence when one circuit leaks.</figcaption></figure>

## What each device actually protects

| | MCB | RCCB | RCBO |
|---|---|---|---|
| Standard | IEC 60898-1 | IEC 61008-1 | IEC 61009-1 |
| Overload (too much current for the cable) | Yes (thermal) | No | Yes |
| Short circuit (line–neutral or line–earth fault current) | Yes (magnetic) | No | Yes |
| Earth leakage through a person (shock) | No | Yes (30 mA) | Yes (30 mA) |
| Typical home ratings | 6–63 A | 25–100 A | 6–40 A (up to 63 A) |
| Protects | the cable | people (and fire, at 100–300 mA) | cable + people, per circuit |

- An **MCB** has two trip mechanisms: a bimetal strip that bends with sustained overload (slow), and a magnetic coil that trips instantly on high fault current. See [MCB trip curves B, C and D](/guides/electrical/mcb-trip-curves-b-c-d/).
- An **RCCB** compares the current going out on the line with the current returning on the neutral. If more than its rated residual current (IΔn) is missing, that current must be leaking to earth, possibly through a person, and it trips within 40 ms at 5 × IΔn.
- An **RCBO** puts both functions in one module, so each circuit has its own leakage and overcurrent protection.

<p class="note"><strong>Why an RCCB can't replace an MCB:</strong> a short circuit between line and neutral is perfectly balanced. The RCCB sees no residual current and stays closed while the cable burns.</p>

## RCD types: the detail most homes get wrong

Modern homes are full of electronics (LED drivers, inverter ACs, heat pumps, EV chargers, PV inverters, KNX and DALI power supplies). Their fault currents are not always clean AC.

| RCD type | Detects | Use in a smart home |
|---|---|---|
| AC | Sinusoidal AC only | Avoid. BS 7671 (531.3.3) limits it to fixed equipment known to have no DC component. |
| A | AC + pulsating DC (and up to 6 mA smooth DC) | **Default minimum** for lighting, sockets, KNX. |
| F | Type A + mixed frequencies | Single-phase variable-speed drives: inverter AC, heat pump, washing machine. |
| B | Type F + smooth DC | Three-phase drives, EV chargers without built-in 6 mA DC detection, some PV inverters (check manual). |

Sizing the sensitivity:
- **30 mA**: personal protection (sockets, bathrooms, outdoor, lighting in homes under BS 7671).
- **100 mA or 300 mA, time-delayed (Type S)**: fire protection or upstream selectivity on a main or sub-main, never as the only protection for sockets.

## Where 30 mA protection is required

| Region | What the rules require (homes) |
|---|---|
| **IEC 60364-4-41** | 30 mA RCD for socket-outlets ≤ 32 A for ordinary persons and for mobile outdoor equipment ≤ 32 A (411.3.3). |
| **UK – BS 7671** | 30 mA for sockets ≤ 32 A (411.3.3), **all AC lighting circuits in dwellings** (411.3.4), cables concealed in walls < 50 mm deep (522.6.202/203), all circuits in bathrooms (Section 701), EV charge points (722.531.3.101). AFDDs recommended on socket circuits and required in some higher-risk residential buildings (421.1.7). |
| **EU – HD 60364** | Same base as IEC; many countries go further (e.g. France NF C 15-100 requires 30 mA on all final circuits; Germany VDE 0100-410 on sockets ≤ 32 A and outdoor). Check the national standard. |
| **GCC** | UAE (DEWA and ADDC regulations) and Qatar (KAHRAMAA) are largely based on BS 7671 / IEC practice and generally expect 30 mA protection on socket circuits and wet areas; Oman and Saudi (SBC 401) have their own rules. Confirm the current edition with the authority for the project before relying on it. |
| **US – NEC** | GFCI (≈ 5 mA) for receptacles in bathrooms, kitchens, garages, outdoors, basements, laundry and more (210.8); AFCI for most living-area circuits (210.12). Usually built into the breaker or receptacle. |
| **Bangladesh – BNBC 2020** | Check Part 8 for the project; applying the IEC practice above is the safe default for new residential work. |

## In a KNX smart home

- **Separate the KNX power supply.** Put the KNX bus PSU (and IP router/visualisation server) on its own Type A RCBO. If it shares an RCCB with sockets, a kettle fault switches off every sensor, push-button and actuator command.
- **Split lighting across RCBOs.** A KNX switch or dimming actuator may serve 8–24 channels. Group the channels so no single RCD protects all lighting on a floor; a leakage trip should leave part of the house lit.
- **Watch accumulated leakage.** Each LED driver leaks a little to earth through its EMC filter. BS 7671 (531.3.2) says normal leakage on one RCD should stay below 30 % of IΔn, about **9 mA on a 30 mA device**. Ten drivers at 0.5–1 mA each can get there. Check the "touch current" or "leakage current" line in the driver datasheet.
- **Don't share neutrals between RCD-protected circuits.** In KNX actuator cabinets it is tempting to bus-bar neutrals. A borrowed neutral makes both RCDs trip at random.
- **Monitor the board.** Many KNX and DALI ecosystems offer RCBOs with auxiliary contacts or energy meters; wire the trip contact to a KNX binary input so the app tells the owner which circuit tripped.

## Worked examples

**Apartment (UK, 6 final circuits):** one RCBO per circuit, Type A, 30 mA: lighting (B6), sockets ×2 (B32 ring or B20 radials), kitchen appliances (B20), cooker (B32), KNX PSU + IP router (B6). Cost difference vs a dual-RCCB board is small; nuisance trips stop being whole-flat outages.

**Two-storey house (EU, 14 circuits):** RCBOs on lighting, sockets and KNX; Type F RCBO on the heat-pump and washing machine circuits; EV charger with built-in 6 mA DC detection on a Type A RCBO; 300 mA Type S RCD upstream on the sub-main to the garden building.

**Villa (GCC, 3-phase, 40+ circuits):** main switch plus 100 mA Type S time-delayed RCD per sub-board for fire protection and selectivity, then 30 mA Type A RCBOs on all socket, lighting and wet-area circuits; inverter split-AC units on Type F; KNX PSUs and network rack on their own RCBOs fed from the UPS.

## Common mistakes

- Using an RCCB as the incomer without overcurrent protection downstream.
- Type AC RCDs on circuits with LED drivers, inverters or EV chargers: they can be blinded by DC fault current.
- One RCCB protecting all lighting and the KNX supply: one fault and the house is dark and uncontrollable.
- Shared or swapped neutrals between RCD-protected circuits.
- No record of which circuit feeds which KNX actuator; troubleshooting a trip then takes hours.

## Designer's checklist

<ul class="check">
<li>Every final circuit has overcurrent protection (MCB or RCBO).</li>
<li>Every circuit that needs 30 mA under the local code has it; check lighting rules (UK) and GFCI locations (US).</li>
<li>RCD type matches the load: A by default, F for inverter appliances, B (or A + RDC-DD) for EV/3-phase drives.</li>
<li>KNX PSU, IP router and network rack on their own RCBO.</li>
<li>Lighting channels split so no single RCD darkens a whole floor.</li>
<li>Estimated standing leakage per RCD below 30 % of IΔn.</li>
<li>Neutrals kept with their own RCD; terminals labelled with circuit numbers matching the KNX actuator schedule.</li>
<li>Upstream RCDs are time-delayed (Type S) for selectivity.</li>
</ul>

## How I handle this on a remote project

When I design a KNX home remotely, the protection schedule comes out of the same spreadsheet as the KNX actuator channels: every circuit gets its device, RCD type and actuator channel side by side, in the BOQ (two brand options) and on the board drawings the electrician works from. That way the panel builder, the electrician and the ETS programme all use the same circuit numbers.
