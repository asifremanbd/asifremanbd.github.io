---
title: "How to Size the Earth (Protective) Conductor: the Adiabatic Equation and k Values for a Home"
slug: "size-earth-protective-conductor-adiabatic-equation-k-values"
date: 2026-12-20T09:00:00+06:00
lastmod: 2026-12-20
label: "earth conductor sizing"
description: "Size a CPC or earth conductor two ways: the simple table (S, 16, S/2) or the adiabatic equation S = √(I²t)/k, with k values, examples and NEC 250.122."
image: "/social/2026-12-20-size-earth-protective-conductor-adiabatic-equation-k-values/banner.jpg"
tags: ["protective conductor sizing", "CPC size", "adiabatic equation", "k value", "BS 7671 543.1.3", "Table 54.7", "IEC 60364-5-54", "earth fault loop impedance", "NEC 250.122", "twin and earth"]
answer: "There are two ways. The **simple method** makes the protective conductor the same size as the line conductor up to 16 mm², 16 mm² from 16 to 35 mm², and half the line size above 35 mm² (IEC 60364-5-54 Table 54.2, BS 7671 Table 54.7). The **adiabatic method** calculates the minimum size from the fault: **S = √(I²t) / k**, where I is the earth fault current, t the device's disconnection time (up to 5 s) and k a constant for the conductor and insulation (115 for a copper core in PVC cable, 143 in XLPE). Use the calculation whenever the CPC is smaller than the line conductor, as in UK twin-and-earth."
takeaways:
  - "Simple rule: line ≤16 mm² → CPC same size; 16–35 → 16 mm²; above 35 → half the line size."
  - "Adiabatic rule: S = √(I²t) / k. Valid for disconnection times up to 5 s (BS 7671 543.1.3)."
  - "k for a copper core in a cable: 115 (70 °C PVC), 143 (90 °C XLPE). Aluminium: 76 / 94."
  - "Fault current I = Uo × 0.95 / Zs. Disconnection time t comes from the device curve."
  - "Twin-and-earth CPCs are smaller than the line (2.5/1.5, 6/2.5, 10/4), so check them by calculation."
  - "Below 0.1 s, use the breaker's I²t let-through, not I²t from the curve (IET, Oct 2026)."
  - "US: the equipment grounding conductor comes from NEC Table 250.122 by breaker rating."
faq:
  - q: "What size earth wire do I need for a 32 A circuit?"
    a: "It depends on the cable, the device and the fault loop impedance. In UK 2.5 mm² twin-and-earth the CPC is 1.5 mm², which normally passes the adiabatic check behind a 32 A Type B MCB because the breaker trips magnetically in under 0.1 s. Behind a 32 A fuse that takes 5 s to clear, the IET's worked example needs 4 mm². Calculate it; don't guess."
  - q: "What is the adiabatic equation?"
    a: "S = √(I²t) / k. It assumes all the heat from the fault stays in the conductor for the few seconds it lasts (no heat escapes, hence 'adiabatic'), and gives the smallest cross-section that won't overheat its insulation before the protective device clears the fault."
  - q: "Where do k values come from?"
    a: "From the conductor material, its insulation and the temperatures before and after the fault. BS 7671 Tables 54.2 to 54.6 and IEC 60364-5-54 Annex A list them: 115 for a copper core in a 70 °C PVC cable, 143 for 90 °C XLPE, 143 and 176 for separately insulated copper conductors not in a cable."
  - q: "Can the CPC be smaller than the line conductor?"
    a: "Yes, if it passes the adiabatic check and the circuit still meets its maximum Zs for disconnection. UK twin-and-earth is built that way. Abu Dhabi's Electricity Wiring Regulations 2020 allow the same, with examples like a 1.5 mm² earth for a 2.5 mm² line."
  - q: "Is the earthing conductor the same as the CPC?"
    a: "No. The CPC runs with each circuit. The earthing conductor connects the main earthing terminal to the earth electrode or the supplier's earth. Main protective bonding conductors connect the MET to incoming water, gas and structural metal. Each has its own sizing rule."
  - q: "How is the earth conductor sized under the NEC?"
    a: "The equipment grounding conductor is read from Table 250.122 by the rating of the overcurrent device: 14 AWG copper for 15 A, 12 AWG for 20 A, 10 AWG for 25–60 A, 8 AWG up to 100 A, 6 AWG up to 200 A. If you upsize the circuit conductors for voltage drop, upsize the EGC in proportion (250.122(B))."
sources:
  - "IEC 60364-5-54:2011, [Low-voltage electrical installations, Part 5-54: Earthing arrangements and protective conductors](https://cdn.standards.iteh.ai/samples/15528/213d8ae931884bc38e32070be072e3ea/IEC-60364-5-54-2011.pdf) (sample): 543.1.1, Table 54.2 minimum protective conductor sizes, Annex A method for k (Tables A.54.1–A.54.6)."
  - "IET Wiring Matters, [The adiabatic equation in Regulation 543.1.3 of BS 7671:2018+A4:2026](https://electrical.theiet.org/wiring-matters/years/2026/111-october-2026/the-adiabatic-equation-in-regulation-54313-of-bs-76712018plusa42026/), October 2026: 543.1.1 two methods, 5 s limit, Table 54.3 k = 115, 32 A BS 88-3 fuse example (2.72 mm² → 4 mm²), MCB I²t 45,000 A²s example."
  - "IET, [Amendment 4:2026 to BS 7671:2018 published](https://www.theiet.org/media/press-releases/press-releases-2026/press-releases-2026-april-june/15-april-2026-iet-bsi-officially-publish-amendment-4-2026-to-bs-76712018-iet-wiring-regulations), 15 April 2026."
  - "IET Wiring Matters, [Earth fault loop impedance: revision of ENA EREC P23](https://electrical.theiet.org/wiring-matters/years/2018/72-september-2018/earth-fault-loop-impedance-revision-of-ena-engineering-recommendation-p23/): Ze 0.35 Ω TN-C-S, 0.8 Ω TN-S, 16 kA prospective fault current."
  - "Schneider Electric, Electrical Installation Guide: [Sizing of protective earthing conductor](https://www.electrical-installation.org/enwiki/Sizing_of_protective_earthing_conductor) (k 115/143 for cores, 143/176 for separate copper) and [withstand of cables under short-circuit](https://www.electrical-installation.org/enwiki/Verification_of_the_withstand_capabilities_of_cables_under_short-circuit_conditions) (k²S² vs breaker let-through)."
  - "Prysmian, [Evolution of earth conductors](https://uk.prysmian.com/media/news/evolution-of-earth-conductors): nominal CPC sizes in 6242Y twin-and-earth."
  - "Voltimum, [Sizing main protective bonding conductors](https://www.voltimum.co.uk/articles/sizing-main-protective-bonding-conductors): BS 7671 544.1.1 and Table 54.8 for PME."
  - "Abu Dhabi Department of Energy, [Electricity Wiring Regulations 2020](https://www.doe.gov.ae/-/media/Project/DOE/Department-Of-Energy/Media-Center-Publications/EWR-2020-EN-V8-B-Online.pdf): Appendix A5(j) earth conductor sizes, note 4 adiabatic alternative, 6.1.1(b) 0.4 s disconnection."
  - "DEWA, [Regulations for Electrical Installations, 2017 edition](https://dewa.gov.ae/-/media/DEWA_Regulations_for_Electrical_Installations_2017_Edition.ashx): 5.3.1 and Appendix 9 earth continuity conductor sizes."
  - "Mike Holt, [NEC 250.122 and Table 250.122](https://www.mikeholt.com/files/PDF/20_BG_250.122.pdf); EE Power, [NEC 2023 basics: sizing equipment grounding conductors](https://eepower.com/technical-articles/nec-2023-basics-sizing-equipment-grounding-conductors/); IAEI, [Sizing of conductors related to grounding and bonding](https://iaeimagazine.org/electrical-fundamentals/sizing-of-conductors-related-to-grounding-bonding/) (250.66)."
---

## The picture: two ways to size a protective conductor

<figure class="dg"><svg viewBox="0 0 760 660" role="img" aria-label="Decision flowchart. Start: line conductor size S. Path one, the simple table: S up to 16 square millimetres gives a protective conductor of S, 16 to 35 gives 16, above 35 gives S over 2. Path two, highlighted, the adiabatic calculation, used when the protective conductor is smaller than the line conductor, such as twin-and-earth: find Zs, work out the fault current I equals 0.95 times Uo over Zs, read the disconnection time t from the device curve, choose k from the tables, then S equals the square root of I squared t, divided by k, and round up to the next standard size. Both paths end with checking that Zs is within the device's maximum for 0.4 or 5 seconds." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="660" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">Sizing the CPC: table or calculation</text>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="250" y="70" width="260" height="50" rx="25" fill="#fff"/>
<rect x="40" y="168" width="310" height="56" rx="10" fill="#9CC2FF"/>
<rect x="410" y="168" width="310" height="56" rx="10" fill="#9CC2FF"/>
<rect x="40" y="250" width="310" height="150" rx="10" fill="#fff"/>
<rect x="410" y="250" width="310" height="52" rx="10" fill="#fff"/>
<rect x="410" y="318" width="310" height="52" rx="10" fill="#fff"/>
<rect x="410" y="386" width="310" height="52" rx="10" fill="#fff"/>
<rect x="410" y="454" width="310" height="70" rx="10" fill="#FFB020"/>
<rect x="40" y="560" width="680" height="62" rx="10" fill="#fff"/>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M330 120 L200 164"/><path d="M430 120 L560 164"/>
<path d="M195 224 V246"/><path d="M565 224 V246"/><path d="M565 302 V314"/><path d="M565 370 V382"/><path d="M565 438 V450"/>
<path d="M195 400 V556"/><path d="M565 524 V556"/>
</g>
<g fill="#0F1B2D" font-size="15" font-weight="700" text-anchor="middle">
<text x="380" y="100">Line conductor size S</text>
<text x="195" y="194">Simple: Table 54.7</text><text x="195" y="214" font-size="12" font-weight="400">(IEC 60364-5-54 Table 54.2)</text>
<text x="565" y="194">Adiabatic: 543.1.3</text><text x="565" y="214" font-size="12" font-weight="400">CPC smaller than line, e.g. T&amp;E</text>
<text x="195" y="288" font-weight="400">S ≤ 16 mm²  →  CPC = S</text>
<text x="195" y="328" font-weight="400">16 &lt; S ≤ 35  →  16 mm²</text>
<text x="195" y="368" font-weight="400">S &gt; 35  →  S / 2</text>
<text x="565" y="282" font-weight="400">1. Fault current I = 0.95 × Uo / Zs</text>
<text x="565" y="350" font-weight="400">2. Time t from the device curve</text>
<text x="565" y="418" font-weight="400">3. k from Tables 54.2–54.6</text>
<text x="565" y="484">S = √(I² t) / k</text><text x="565" y="508" font-size="13" font-weight="400">round up to the next standard size</text>
<text x="380" y="588">Then: Zs within the device's maximum for 0.4 s or 5 s</text>
<text x="380" y="610" font-size="13" font-weight="400">Below 0.1 s, use the breaker maker's I²t let-through instead of I² × t</text>
</g>
</svg><figcaption>The table is quick and always safe for a CPC the same material as the line conductor. The yellow box is the calculation that lets a smaller CPC pass, which is how UK twin-and-earth works.</figcaption></figure>

## The concept: what the protective conductor has to survive

The protective conductor (in the UK, the circuit protective conductor or CPC; in the US, the equipment grounding conductor or EGC) carries the earth fault current from a faulty appliance back to the source until the breaker or fuse opens. Two things must be true:

1. **It must be low enough in impedance** that the fault current is big enough to trip the device fast: 0.4 s for most final circuits on a 230 V TN system, 5 s for distribution circuits. That's the earth fault loop impedance (Zs) check covered in the [fault types guide](/guides/electrical/overload-short-circuit-earth-fault/).
2. **It must not overheat** during those few hundred milliseconds or seconds. A thin conductor carrying a few hundred amps gets hot fast; if it passes the insulation's limit (160 °C for PVC, 250 °C for XLPE in the usual tables), the insulation is damaged and the conductor may not survive the next fault.

The adiabatic equation handles the second point. "Adiabatic" means no heat escapes during the fault: all the energy (I²t) goes into warming the copper. The constant k packs in the conductor's heat capacity, resistivity and the start and end temperatures.

For a homeowner: the green-and-yellow conductor is not just a formality. It's sized for the worst few seconds of the circuit's life. For an electrician: whenever the CPC is smaller than the line conductor, or the circuit is long, or the device is a fuse with a slow time, do the sum.

## How to calculate it

### Method 1: the simple table

<pre class="fx">Line conductor S (mm²)   Protective conductor (same metal)
S ≤ 16                   S
16 &lt; S ≤ 35              16
S &gt; 35                   S / 2</pre>

This is IEC 60364-5-54 Table 54.2 and BS 7671 Table 54.7. If the protective conductor is a different metal from the line conductor, the table adjusts by the ratio of k values. No fault calculation is needed, but the circuit still has to meet its maximum Zs.

### Method 2: the adiabatic equation

<pre class="fx">S = √(I² × t) / k            (mm², t ≤ 5 s)

I  = earth fault current (A) = 0.95 × Uo / Zs
     (IET example: 0.95 × 230 V / Zs)
t  = disconnection time (s) from the device curve at I
k  = constant for conductor + insulation</pre>

When the device clears the fault in under 0.1 s (an MCB or RCBO in its magnetic region), the time-current curve isn't precise enough. Use the manufacturer's **I²t let-through** at that fault current instead of I² × t. The IET's October 2026 example quotes 45,000 A²s for a 32 A Type B 6 kA device.

### Common k values

| Protective conductor | Copper | Aluminium |
|---|---|---|
| Core of a cable, 70 °C PVC (thermoplastic), Table 54.3 | 115 | 76 |
| Core of a cable, 90 °C XLPE (thermosetting), Table 54.3 | 143 | 94 |
| Separate insulated conductor, not in a cable, 70 °C PVC, Table 54.2 | 143 | check table |
| Separate insulated conductor, not in a cable, 90 °C XLPE, Table 54.2 | 176 | check table |
| Armour or sheath of a cable, Table 54.4 | use table | use table |

The separate-conductor values are higher because a loose green-and-yellow conductor starts the fault at about 30 °C, not at the cable's full operating temperature.

### UK twin-and-earth CPC sizes (nominal, 6242Y)

| Line | 1.5 | 2.5 | 4 | 6 | 10 | 16 |
|---|---|---|---|---|---|---|
| CPC (mm²) | 1.0 | 1.5 | 1.5 | 2.5 | 4 | 6 |

None of these meet Table 54.7, so every twin-and-earth circuit relies on the adiabatic check (in practice, on the maximum Zs tables and the device's let-through).

## Worked examples

### 1. Apartment: 32 A radial on a Type B RCBO, 2.5/1.5 mm² T&E

TN-C-S supply, Ze 0.35 Ω (the IET's default for PME). Say the measured Zs at the far end is 0.80 Ω.

<pre class="fx">I = 0.95 × 230 / 0.80 = 273 A
Type B trips magnetically above 5 × 32 = 160 A,
so t &lt; 0.1 s → use the let-through, or t = 0.1 s
as a ceiling:
S = √(273² × 0.1) / 115 = 0.75 mm²  → 1.5 mm² CPC OK</pre>

Near the board, where the fault current is higher, check the RCBO's published I²t against k²S² for 1.5 mm² (115² × 1.5² ≈ 29,800 A²s). If the maker's let-through at that fault current is higher, use a larger cable or a device with lower let-through.

### 2. Two-storey house: 32 A circuit on a BS 88-3 fuse

This is the IET's own example: Zs 1.56 Ω, a fuse that takes 5 s at the fault current.

<pre class="fx">I = 0.95 × 230 / 1.56 = 140 A
t = 5 s (from the fuse curve)
S = √(140² × 5) / 115 = 2.72 mm²  → 4 mm² CPC</pre>

A 1.5 mm² CPC in 2.5 mm² T&E would fail. Change the device (an MCB clears in under 0.1 s), shorten the run or upsize the cable.

### 3. Villa: sub-main to a floor distribution board

35 mm² four-core copper XLPE/SWA cable from the main board to the first-floor DB, protected by a 125 A MCCB set to trip instantaneously above about 1,250 A. Say the calculated earth fault current at the floor DB is 1,500 A.

<pre class="fx">Table method: S = 35 → protective conductor 16 mm²
Adiabatic:   S = √(1500² × 0.1) / 143 = 3.3 mm²</pre>

The calculation shows the armour (k from Table 54.4, area from the cable maker's datasheet) or a much smaller separate CPC could be enough. I still often run a separate 16 mm² CPC on villa sub-mains, because armour glands corrode and a floor DB full of KNX and DALI kit deserves a clean, low-impedance earth.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 60364-5-54:2011: 543.1.1 (protective conductor must satisfy disconnection and withstand fault current), Table 54.2 (simple sizes), Annex A (k values, Tables A.54.1–A.54.6). IEC 60364-4-41 411.3.2 for disconnection times. |
| **UK** | BS 7671:2018+A4:2026: 543.1.1 (select or calculate), 543.1.3 (adiabatic, t ≤ 5 s), Table 54.7 (simple sizes), Tables 54.2–54.6 (k). 411.3.2.2: 0.4 s for final circuits up to 63 A with sockets and up to 32 A fixed equipment (TN, 230 V); 411.3.2.3: 5 s for distribution circuits. Main bonding 544.1.1, Table 54.8 for PME. |
| **EU** | HD 60364-5-54 (IEC adopted). National versions follow the same table and equation. |
| **GCC** | Abu Dhabi EWR 2020 Appendix A5(j): earth conductor S (min 1.5 mm², insulated), 16 mm², or S/2; note 4 allows the BS 7671 543.1.3 adiabatic method. Disconnection within 0.4 s (6.1.1(b)). DEWA 2017: 5.3.1 and Appendix 9, same S / 16 / S/2 pattern; no k table given. |
| **US** | NEC 2023 250.122: equipment grounding conductor from Table 250.122 by OCPD rating (copper: 15 A → 14 AWG, 20 A → 12, 25–60 A → 10, up to 100 A → 8, up to 200 A → 6, 400 A → 3). 250.122(B): upsize in proportion when line conductors are upsized for voltage drop. 250.66: grounding electrode conductor. No adiabatic method in the NEC. |
| **Bangladesh** | BNBC 2020 Part 8: not verified for this topic. Check with the local authority. |

## In a KNX smart home

- **The KNX bus doesn't need a protective conductor.** It's SELV; its cable's drain wire is not a CPC and must never be used as one. The 230 V supplies to KNX power supplies, actuators and DALI gateways need normal CPCs.
- **Long outdoor runs.** Garden lighting, gate motors and EV chargers on KNX actuators are the circuits most likely to fail Zs or the adiabatic check. Calculate them at the design stage, not after the IR test.
- **Floor DBs in a villa.** A dedicated CPC to each floor board keeps the earth reference clean for metal DIN-rail actuators, surge protective devices and the [RCD tests](/guides/electrical/test-breakers-rcds-after-installation/) at commissioning.
- **RCBOs help twice.** An RCBO per circuit clears earth faults in milliseconds, so the adiabatic check almost always passes, and one fault doesn't take down a whole bank of KNX-controlled lighting.

## Common mistakes

- Assuming the T&E CPC is fine because "it's the standard cable" on a long circuit or behind a fuse.
- Using t from the curve when the device trips in under 0.1 s, instead of the let-through I²t.
- Using k = 115 for a separate green-and-yellow conductor (it's 143 for PVC copper not in a cable), or 143 for a PVC cable core.
- Forgetting that Zs rises when the cable is hot; measured cold values need correcting.
- Treating the earthing conductor, main bonding and CPCs as one size.
- Sizing a US EGC from the conductor size instead of the breaker rating.

## Designer's checklist

<ul class="check">
<li>Earthing system and Ze known (TN-C-S, TN-S or TT).</li>
<li>For each circuit: device type and rating, cable type and CPC size.</li>
<li>Zs calculated and within the device's maximum for 0.4 s or 5 s.</li>
<li>Where the CPC is smaller than the line: I, t and k worked out, S checked.</li>
<li>Below 0.1 s: maker's I²t let-through compared with k²S².</li>
<li>Sub-mains: table or calculation, armour checked if used as the CPC.</li>
<li>Earthing conductor and main bonding sized separately (544.1.1, Table 54.8).</li>
<li>US jobs: EGC from Table 250.122, upsized with the line conductors.</li>
</ul>

## How I handle this on a remote project

In the master blueprint I fix the earthing system and the cable types. The BOQ lists CPC sizes per circuit from the calculation, not by habit, and the per-floor drawings show which sub-mains get a separate CPC. At installation support I check the electrician's Zs readings against the design values before I start ETS programming.

Related: [sizing a breaker from load current](/guides/electrical/size-circuit-breaker-from-load-current/), [breaking capacity](/guides/electrical/breaking-capacity-ka-home-consumer-unit/), [MCB trip curves B, C and D](/guides/electrical/mcb-trip-curves-b-c-d/).
