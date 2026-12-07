---
title: "Breaking Capacity (kA): What Rating Does a Home Consumer Unit Need?"
slug: "breaking-capacity-ka-home-consumer-unit"
date: 2026-12-07T13:10:00+06:00
lastmod: 2026-12-07
label: "protection"
description: "What 6 kA, 10 kA and 25 kA mean on a breaker, how to find the fault current at your board, and which rating a smart home consumer unit really needs."
image: "/social/2026-12-07-breaking-capacity-ka-home-consumer-unit/banner.jpg"
tags: ["breaking capacity", "kA rating", "prospective fault current", "PSCC", "Icn", "Icu", "consumer unit", "BS 7671", "KNX"]
answer: "A breaker's **breaking capacity** is the largest fault current it can interrupt safely: the \"6000\" or \"10000\" printed on an MCB, in amps. It must be **at least the prospective fault current at the board where it is installed**. Most homes need **6 kA** MCBs at a board fed through a utility service fuse (UK consumer units are tested to 16 kA with that fuse), **10 kA** at boards close to a transformer or on large three-phase villa supplies, and **MCCBs rated 25 kA or more** at a main panel next to a private substation."
takeaways:
  - "Breaking capacity = the biggest fault current a device can interrupt without being destroyed. On an MCB it is the number in the rectangle (6000 = 6 kA)."
  - "Rule (IEC 60364-4-43 434.5.1, BS 7671 434.5.1): breaking capacity ≥ prospective fault current at that point."
  - "Prospective fault current falls quickly along cables. A sub-board 30 m away often sees under 2 kA."
  - "UK: DNO cut-outs are designed for up to 16 kA; BS EN 61439-3 consumer units are tested to 16 kA with the 100 A service fuse, so 6 kA MCBs are fine inside them."
  - "Near a transformer, a 1000 kVA unit can push about 24 kA into the main LV panel. That is MCCB territory."
  - "A lower-rated device is allowed if an upstream device with enough capacity is coordinated with it (back-up, \"cascading\"), proven by the manufacturer's tables."
  - "KNX actuators have no breaking capacity at all. The MCB or RCBO in front of each channel does the fault breaking."
faq:
  - q: "Is a 6 kA MCB enough for a house?"
    a: "Usually, yes, when the board is fed by a utility service fuse. In the UK, consumer units to BS EN 61439-3 carry a 16 kA conditional rating with the BS 88-3 service fuse, which covers 6 kA MCBs inside. Where the board sits close to a large transformer or on a big three-phase supply, check the fault level and use 10 kA devices if needed."
  - q: "What is the difference between Icn, Icu and Ics?"
    a: "Icn is the rated short-circuit capacity of an IEC 60898-1 MCB (household device). Icu is the ultimate breaking capacity of an IEC 60947-2 industrial breaker or MCCB. Ics is the service breaking capacity: the fault current the device can clear and still be fit for further use. For MCBs, Ics equals Icn up to 6 kA and is a fixed fraction above that; for MCCBs, manufacturers state Ics as 25, 50, 75 or 100 % of Icu."
  - q: "Does a higher kA rating give better protection?"
    a: "No. A 10 kA MCB trips at the same current as a 6 kA MCB of the same rating and curve. The kA figure only says how big a fault it can survive. Over-specifying costs money and adds nothing once the rating exceeds the fault level."
  - q: "How do I find the prospective fault current at my board?"
    a: "Ask the utility for the declared value at the supply point, or measure it with a loop tester at the board (PSCC/PFC function). For design, calculate it from the transformer rating and impedance plus the cable impedance to each board."
  - q: "Can I put a 6 kA MCB downstream of a 10 kA main breaker?"
    a: "Only if the prospective fault current at that MCB is 6 kA or less, or the manufacturer's back-up (cascading) table confirms the combination for the actual fault level. Mixing brands breaks the cascading data."
  - q: "What breaking capacity do US residential breakers have?"
    a: "Standard plug-in residential breakers are commonly rated 10 kA (10,000 A interrupting rating), with 22 kA versions where the service is close to a large utility transformer. NEC 110.9 requires the rating to be sufficient for the available fault current."
  - q: "Do solar batteries change the fault level?"
    a: "On the DC side, yes. Lithium battery banks can deliver very high DC short-circuit currents, so battery fuses and DC breakers need a DC breaking capacity matched to the battery maker's stated short-circuit current. On the AC side, inverters contribute only a little above their rated current."
sources:
  - "IEC 60364-4-43, Clause 434.5.1 (breaking capacity not less than the maximum prospective short-circuit current, lower capacity permitted with coordinated back-up protection) and Clause 434.1 (determination of prospective short-circuit current)."
  - "IEC 60898-1: rated short-circuit capacity Icn and service short-circuit capacity Ics (Ics = k × Icn, Table XIV). EN 60898-1 adds energy-limiting classes."
  - "IEC 60947-2: ultimate (Icu) and service (Ics) breaking capacity of circuit-breakers; Ics expressed as 25/50/75/100 % of Icu (Schneider Electric FAQ FA228821; ABB, Defining short-circuit values for circuit breakers)."
  - "BS 7671:2018+A2:2022, Regulations 434.5.1 and 536.4.201; BS EN 61439-3 Annex ZB, 16 kA conditional rating with BS 88-3 100 A service fuse (BEAMA, Consumer Unit 16 kA Conditional Rating Application, December 2018)."
  - "ENA Engineering Recommendation P25/2: maximum design prospective short-circuit current for single-phase 230 V supplies up to 100 A (19.6 kA at the main; 16 kA in practice at the cut-out, per BEAMA)."
  - "UK Power Networks, Prospective short-circuit current (PSCC) information: 16 kA single-phase 100 A; 18–25 kA (EPN/SPN) three-phase."
  - "NFPA 70 (NEC) 2023: 110.9 (interrupting rating), 110.10 (circuit impedance and short-circuit current ratings), 110.24 (available fault current marking, other than dwelling units), 240.86 (series ratings)."
  - "IEC 61008-1 (RCCB, rated conditional short-circuit current Inc) and IEC 61009-1 (RCBO, Icn)."
---

## How to choose the kA rating

<figure class="dg"><svg viewBox="0 0 760 560" role="img" aria-label="Decision flow for breaking capacity: find the prospective fault current at the board, compare with the device rating, use back-up tables or upgrade to 10 kA or an MCCB" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="560" fill="#EEF3FA" rx="18"/>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
<rect x="200" y="28" width="360" height="74" rx="14" fill="#fff"/>
<rect x="200" y="140" width="360" height="74" rx="14" fill="#9CC2FF"/>
<rect x="230" y="252" width="300" height="84" rx="14" fill="#FFB020"/>
<rect x="24" y="400" width="210" height="120" rx="14" fill="#fff"/>
<rect x="276" y="400" width="210" height="120" rx="14" fill="#fff"/>
<rect x="528" y="400" width="210" height="120" rx="14" fill="#fff"/>
</g>
<g fill="none" stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
<path d="M380 102 V132"/><path d="M372 124 L380 134 L388 124"/>
<path d="M380 214 V244"/><path d="M372 236 L380 246 L388 236"/>
<path d="M260 336 L130 392"/><path d="M120 384 L128 394 L140 392"/>
<path d="M380 336 V392"/><path d="M372 384 L380 394 L388 384"/>
<path d="M500 336 L632 392"/><path d="M620 392 L634 394 L640 382"/>
</g>
<g fill="#0F1B2D" font-size="15" text-anchor="middle">
<text x="380" y="60" font-weight="800" font-size="18">1. Fault current at the board</text>
<text x="380" y="84">utility declaration, loop test or calculation</text>
<text x="380" y="172" font-weight="800" font-size="18">2. Reduce it along the cable</text>
<text x="380" y="196">Ipf = U0 ÷ (Zsupply + Zcable)</text>
<text x="380" y="286" font-weight="800" font-size="18">3. Device kA ≥ Ipf ?</text>
<text x="380" y="312">compare Icn (MCB) or Icu/Ics (MCCB)</text>
<text x="222" y="384" font-size="14" font-weight="700">yes</text>
<text x="400" y="372" font-size="14" font-weight="700" text-anchor="start">no</text>
<text x="590" y="370" font-size="14" font-weight="700">no</text>
<text x="129" y="436" font-weight="800" font-size="17">Use it</text>
<text x="129" y="462">6 kA is typical for</text>
<text x="129" y="482">boards behind a</text>
<text x="129" y="502">service fuse</text>
<text x="381" y="436" font-weight="800" font-size="17">Back-up table</text>
<text x="381" y="462">upstream device covers</text>
<text x="381" y="482">it? Same brand, tested</text>
<text x="381" y="502">combination only</text>
<text x="633" y="436" font-weight="800" font-size="17">Upgrade</text>
<text x="633" y="462">10 kA MCBs, or</text>
<text x="633" y="482">MCCB 25–36 kA</text>
<text x="633" y="502">near a transformer</text>
</g>
</svg><figcaption>The kA rating is a check against the fault current at that board, not a quality grade.</figcaption></figure>

## What breaking capacity means

When a short circuit happens, the current is limited only by the impedance of the supply transformer, the network cables and the installation cables. That current, the **prospective short-circuit current** (PSCC, also called prospective fault current, PFC), can be thousands of amps. The breaker has to open its contacts and extinguish the arc that forms between them. If the current is beyond what it was designed for, the arc may not go out: the device can weld, burst or set fire to the board.

**Breaking capacity** is the largest prospective current a device can interrupt under test conditions. It has nothing to do with when the breaker trips (that is the rating and curve, see [MCB trip curves B, C and D](/guides/electrical/mcb-trip-curves-b-c-d/)). A 6 kA B16 and a 10 kA B16 trip at exactly the same currents.

### The numbers on the device

- **MCB to IEC 60898-1 (household).** The **rated short-circuit capacity Icn** is printed in a rectangle, in amps: 3000, 4500, 6000, 10000. The service short-circuit capacity Ics (the level after which the device must still work normally) equals Icn up to 6 kA; above that it is a fixed fraction (k = 0.75 between 6 and 10 kA, 0.5 above 10 kA, with minimum values), set in Table XIV of the standard. European EN 60898-1 devices often also show an **energy-limiting class** (1, 2 or 3) in a small square; class 3 lets the least energy through.
- **MCB or MCCB to IEC 60947-2 (industrial).** Two figures: **Icu**, the ultimate breaking capacity, and **Ics**, the service breaking capacity, which the manufacturer states as 25, 50, 75 or 100 % of Icu. On a main panel, choose a device whose **Ics** covers the fault level if you want it fit for service after a fault.
- **RCCB to IEC 61008-1.** It has no overcurrent trip, so it is tested with a short-circuit protective device upstream: the **rated conditional short-circuit current Inc** (for example 10 kA with a specified MCB or fuse). It is only valid with that pairing.
- **RCBO to IEC 61009-1.** Has its own Icn like an MCB (typically 6 or 10 kA).

For the full device comparison see [MCB vs RCCB vs RCBO](/guides/electrical/mcb-vs-rccb-vs-rcbo/).

## How to find the fault current at your board

The design rule in IEC 60364-4-43 Clause 434.5.1 (BS 7671 Regulation 434.5.1) is simple: **the breaking capacity must be not less than the maximum prospective short-circuit current at the point where the device is installed.** You need that current for every board.

### 1. At the supply point

- **Utility declaration.** Most utilities declare a maximum value for their standard supplies. In the UK, Engineering Recommendation P25/2 sets a design maximum of 19.6 kA at the network main for single-phase 230 V supplies up to 100 A; in practice the maximum at the house cut-out is taken as **16 kA**. UK Power Networks, for example, quotes 16 kA for a single-phase 100 A supply and 18–25 kA for three-phase supplies outside London, with higher figures in parts of London.
- **Measurement.** A loop tester at the board gives the PSCC directly. Record the highest of the line–neutral short-circuit current and the line–earth fault current, as BS 7671 test certificates ask. Remember that a measured value is a snapshot: the utility can reinforce the network later, which is why designers use the declared maximum.
- **Private transformer (large villas, compounds).** Estimate the maximum current at the transformer's LV terminals from its rating and impedance:

<div class="fx">In = S ÷ (√3 × U)          Isc ≈ In ÷ uk
500 kVA, 400 V, uk 4.5 %:  In = 722 A  →  Isc ≈ 16 kA
1000 kVA, 400 V, uk 6 %:  In = 1443 A  →  Isc ≈ 24 kA
(upper estimate: ignores the upstream network impedance)</div>

### 2. Along the cables

Every metre of cable adds impedance and the fault current drops fast. For a line–neutral fault at a sub-board:

<div class="fx">Ipf = U0 ÷ (Zorigin + R_line + R_neutral)
Zorigin = 230 ÷ 16 000 = 0.0144 Ω   (16 kA at the cut-out)
30 m of 10 mm² copper, L + N ≈ 2 × 1.83 mΩ/m × 30 = 0.110 Ω
Ipf ≈ 230 ÷ 0.124 ≈ 1.9 kA</div>

So even where the cut-out can see 16 kA, a sub-board on the top floor of a house is usually down to 1–3 kA. That is why 6 kA devices are normal everywhere except at, or very close to, the origin.

## Worked examples

**Apartment, UK, single-phase 100 A.** Declared maximum PSCC 16 kA at the cut-out. The consumer unit is to BS EN 61439-3 and carries the 16 kA conditional rating (Annex ZB) when fed through the BS 88-3 100 A service fuse. The 6 kA RCBOs inside are covered by that tested combination. Nothing more to do, except to record the value on the certificate. Note: the conditional rating applies to that fuse. If you feed the unit from an upstream MCCB or switch-fuse instead, you need the manufacturer's data for that combination.

**Two-storey house, three-phase, utility network.** Main board at the meter, declared 18 kA three-phase at the cut-out. The main switch and any devices in the main board need a rating (or tested conditional rating) for 18 kA, typically a board with a fused or MCCB incomer and 10 kA devices covered by the manufacturer's back-up table. The first-floor sub-board, fed by 40 m of 10 mm², sees about 3 kA (source impedance 231 ÷ 18 000 ≈ 0.013 Ω plus 0.073 Ω of cable per phase): 6 kA RCBOs are fine there.

**Villa with its own 1000 kVA substation (GCC style).** The main LV panel sits a few metres from the transformer: about 24 kA. Use an MCCB incomer and outgoing MCCBs with **Icu and Ics ≥ 25 kA** (36 kA if the utility's network adds little impedance or a second transformer can be paralleled). Each floor DB is fed by 40 m of 35 mm² cable: per phase about 0.021 Ω resistance plus 0.0096 Ω transformer impedance, so a three-phase fault at the floor DB is roughly 231 ÷ 0.023 ≈ **10 kA**. Specify 10 kA MCBs/RCBOs there, or confirm 6 kA devices through a back-up table with the feeding MCCB.

## Back-up protection (cascading)

Clause 434.5.1 allows a device with a lower breaking capacity **if another device with the necessary capacity is installed upstream** and the two are coordinated so that the energy let through does not damage the downstream device or the cables. In practice this means the manufacturer's **back-up (cascading) tables**: for example "MCB type X 6 kA, behind MCCB type Y, is good up to 25 kA". Rules:

- Use only combinations in the table, from the same manufacturer.
- Back-up and selectivity pull against each other: in a back-up pair, both devices may trip on a big fault. Decide which matters more for each board.
- The UK 16 kA consumer unit rating is a tested back-up combination with the service fuse. It does not cover other upstream devices automatically.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 60364-4-43, 434.1 (determine PSCC at every relevant point) and 434.5.1 (breaking capacity ≥ PSCC, or coordinated back-up). Device standards: IEC 60898-1 (Icn, Ics), IEC 60947-2 (Icu, Ics), IEC 61008-1 (Inc), IEC 61009-1 (Icn). |
| **UK** | BS 7671:2018+A2:2022, 434.5.1 and 536.4.201 (conditional short-circuit rating). BS EN 61439-3 consumer units: 16 kA conditional rating with BS 88-3 100 A fuse (Annex ZB). DNO design per ENA ER P25/2: 16 kA practical maximum at single-phase cut-outs. |
| **EU** | HD 60364-4-43 (IEC text). EN 60898-1 energy-limiting classes; some national rules (for example in German-speaking countries) ask for a minimum class or a selective main breaker. Fault levels depend on the DSO; check the national standard and the DSO's technical connection rules. |
| **GCC** | UAE (DEWA, ADDC/Etihad WE), Qatar (KAHRAMAA), Saudi (SBC 401) and Oman follow IEC/BS principles: device rating ≥ fault level at the board, declared by the utility or calculated from the substation. Minimum kA values for DBs and MDBs differ by authority; check the current regulations and the utility's declared fault level for the plot. |
| **US** | NEC 2023: 110.9 (interrupting rating sufficient for available current), 110.10 (component short-circuit ratings), 240.86 (series-rated combinations, the US version of cascading). 110.24 fault-current marking applies to service equipment other than dwelling units. Residential breakers are commonly 10 kA, with 22 kA versions available. |
| **Bangladesh** | BNBC 2020 Part 8 follows IEC practice; specific minimum breaking capacities are not verified here. Check with the local authority and the distribution utility (DPDC/DESCO). |

## In a KNX smart home

- **Actuators break no faults.** A KNX switch actuator channel is a relay rated for load switching (for example 16 A AC1, with a stated capacitive-load or inrush limit). It is not tested to interrupt a short circuit. The MCB or RCBO in front of it must clear the fault before the relay contacts weld.
- **Watch DIN-rail devices with their own fuse limits.** KNX power supplies, energy meters and DALI gateways state a maximum upstream protection (for example "max. 16 A B-curve"). Follow it; the short-circuit withstand of the device depends on it.
- **Energy meters and CTs.** Direct-connected KNX meters are typically limited to 63–80 A. Above that, CT-operated meters sit in the main panel, where fault levels are highest. Fuse the voltage taps as the meter maker specifies.
- **Solar and battery DC side.** A home lithium battery can deliver a DC short-circuit current of several kA for a short time. DC fuses and breakers between battery and inverter need a **DC** breaking capacity above the battery maker's stated short-circuit current. AC breakers' kA ratings do not apply to DC.
- **Trip alarms.** Fit auxiliary contacts on main and floor incomers and wire them to KNX binary inputs. A large fault that takes out a floor shows up on the visualisation, not as a mystery.

## Common mistakes

- Treating the kA number as "better protection" and buying 10 kA everywhere while the main panel next to a transformer gets a 10 kA MCCB that is actually under-rated.
- Measuring the PSCC once and designing to it, ignoring the utility's declared maximum.
- Assuming the 16 kA consumer unit rating applies when it is fed from something other than the service fuse.
- Mixing brands and still quoting a cascading table.
- Choosing an MCCB by Icu only, when Ics is a fraction of it.
- Forgetting the DC breaking capacity on battery circuits.

## Designer's checklist

<ul class="check">
<li>Declared maximum PSCC at the supply point obtained from the utility (single- and three-phase).</li>
<li>For private transformers: rating and impedance (uk) recorded, fault level at the main panel calculated.</li>
<li>PSCC calculated at every board, written on the single-line diagram.</li>
<li>Each device's Icn / Icu / Ics ≥ PSCC at its board, or a manufacturer's back-up table referenced.</li>
<li>Consumer unit conditional rating valid for the actual upstream device.</li>
<li>KNX PSU, meters and gateways protected per the maker's maximum upstream device.</li>
<li>DC breaking capacity checked for battery and PV circuits.</li>
<li>Measured PSCC recorded at testing.</li>
</ul>

## How I handle this on a remote project

In the master blueprint I put the fault level on the single-line diagram at every board, from the utility declaration or the substation data. The BOQ then lists each device with its kA rating in both brand options, so the electrician buys the right devices and nobody upgrades the whole board "to be safe". Related: [overload vs short circuit vs earth fault](/guides/electrical/overload-short-circuit-earth-fault/) and [sizing a breaker from load current](/guides/electrical/size-circuit-breaker-from-load-current/).
