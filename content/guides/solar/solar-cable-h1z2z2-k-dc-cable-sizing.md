---
title: "Solar Cable (H1Z2Z2-K) and DC Cable Sizing for a Home PV System"
slug: "solar-cable-h1z2z2-k-dc-cable-sizing"
date: 2026-12-12T09:01:00+06:00
lastmod: 2026-12-12
label: "DC cabling"
description: "What H1Z2Z2-K solar cable is and how to size home PV string cables in four checks: current, derating, voltage drop, voltage rating."
image: "/social/2026-12-12-solar-cable-h1z2z2-k-dc-cable-sizing/banner.jpg"
tags: ["H1Z2Z2-K", "solar cable", "PV cable", "DC cable sizing", "EN 50618", "IEC 62930", "voltage drop", "NEC 690.8", "PV wire"]
answer: "Use a purpose-made PV cable: **H1Z2Z2-K** to EN 50618 / IEC 62930 (double-insulated, tinned copper, UV-resistant, **1.5 kV DC**, 90 °C continuous) or UL 4703 **PV Wire** in the US. Size it in four checks: design current (**1.25 × Isc**, or 1.56 × Isc under the NEC), current capacity after hot-roof derating, voltage drop (aim for **about 1 %**, never more than 3 %), and voltage rating. For a home string of 13–14 A panels, current is never the problem: **4 mm²** carries it easily, and voltage drop decides between **4 and 6 mm²**."
takeaways:
  - "Solar DC cable is not building wire: use H1Z2Z2-K (EN 50618 / IEC 62930) or, in the US, listed PV Wire (UL 4703). DC side must be double-insulated."
  - "Design current: 1.25 × Isc of the string (IEC practice). NEC 690.8: 1.25 × Isc, then ampacity × 1.25 again, about 1.56 × Isc."
  - "4 mm² H1Z2Z2-K carries 52–55 A at 60 °C ambient. A 14 A string needs about 17.5 A: current rarely sizes a home string cable."
  - "Derate for the hot space behind panels: about 0.82 at 80 °C ambient (Eland datasheet)."
  - "Voltage drop usually decides: ΔV = 2 × L × I × R. Aim for about 1 %, 3 % at most."
  - "Long run to a ground-floor inverter (30 m+): 6 mm². Short run to a loft inverter: 4 mm²."
  - "Route + and − of each string together and avoid loops (DEWA §2.6.5). Use the inverter's DC connector range as the size limit."
faq:
  - q: "What does H1Z2Z2-K mean?"
    a: "As manufacturers read it: H1 = harmonised cable rated 1.5/1.5 kV DC; Z2 = halogen-free cross-linked insulation; Z2 = halogen-free cross-linked sheath; K = flexible tinned copper conductor, class 5. It is the marking EN 50618 requires on its cables."
  - q: "Can I use normal PVC or twin-and-earth cable for solar DC?"
    a: "No. The DC side of a PV array must be Class II or equivalent insulation (BS 7671 712.412.101 and IEC 60364-7-712), it sits in sun and heat behind the panels, and it has to last as long as the panels. PV cable is double-insulated, UV and ozone resistant, rated 90 °C continuous and designed for at least 25 years outdoors."
  - q: "Is 4 mm² or 6 mm² solar cable better for a home?"
    a: "Both carry a single home string's current with a large margin. The choice is voltage drop: with 13–14 A panels and a 250–350 V string, 4 mm² keeps drop near 1 % up to about 15 m one-way, and 6 mm² up to about 25 m. Past that, move the inverter closer or check whether 10 mm² fits the connectors."
  - q: "What voltage drop is allowed on the DC side?"
    a: "IEC doesn't fix a number that I could verify. The UK BRE/DTI PV installation guide (2006) says under 3 % between array and inverter at STC, Australia's AS/NZS 5033 recommends 3 %, and UK design tools aim for about 1 %. I design for about 1 % and treat 3 % as the ceiling."
  - q: "Can I use H1Z2Z2-K in the US?"
    a: "Only if it's also listed as PV Wire to UL 4703. NEC 690.31 permits PV wire or cable, or USE-2/RHW-2 marked sunlight resistant, for exposed single conductors. Several manufacturers sell dual-certified cable (EN 50618, IEC 62930 and UL 4703); check the jacket marking."
  - q: "Do I need string fuses and bigger cable for parallel strings?"
    a: "For one or two strings per MPPT, usually not: the cable only has to carry its own string's current plus the back-feed from one other string, which typically stays under the module's maximum series fuse rating. With three or more strings in parallel, the IEC and NEC rules on string fuses and cable rating change. Check IEC 62548-1 or NEC 690.9 for that case."
  - q: "Should the earth cable for the panel frames be PV cable too?"
    a: "The frame earthing or equipotential bonding conductor is a separate cable, normally green/yellow and sized from the local rules and any lightning-protection design. It doesn't carry DC load current, so PV cable sizing doesn't apply."
sources:
  - "EN 50618:2014, Electric cables for photovoltaic systems: scope (low smoke halogen-free, flexible, single-core, crosslinked insulation and sheath); 1.5 kV DC and 1.0/1.0 kV AC; 90 °C normal maximum conductor temperature, 120 °C for up to 20 000 h at up to 90 °C ambient; expected period of use at least 25 years; marking H1Z2Z2-K; Annex A Tables A.3 (current carrying capacity) and A.4 (ambient conversion factors)."
  - "IEC 62930:2017 (edition 1.0), Electric cables for photovoltaic systems with a rated DC voltage of 1.5 kV: 90 °C continuous, 120 °C limited to 20 000 h, at least 25 years; covers halogen-free and halogen-containing types."
  - "Top Cable, TOPSOLAR PV H1Z2Z2-K: designation decoding (H1 1.5/1.5 kV DC harmonised; Z2 halogen-free cross-linked insulation and sheath; K tinned class 5 conductor to IEC 60228)."
  - "Prysmian TECSUN (PV) H1Z2Z2-K datasheet (rev. 24 October 2019), after EN 50618 Table A.3 at 60 °C ambient: 1.5 mm² 30 A free air / 29 A on surface, 13.7 Ω/km; 2.5 mm² 41/39 A, 8.21 Ω/km; 4 mm² 55/52 A, 5.09 Ω/km; 6 mm² 70/67 A, 3.39 Ω/km; 10 mm² 98/93 A, 1.95 Ω/km; 16 mm² 132/125 A, 1.24 Ω/km."
  - "Eland Cables, Photovoltaic Solar H1Z2Z2-K datasheet: Umax 1800 V DC; −40 to +90 °C fixed installation; two adjacent cables on a surface 24/33/44/57/79/107 A (1.5–16 mm²); ambient factors 1.00 to 60 °C, 0.91 at 70 °C, 0.82 at 80 °C, 0.71 at 90 °C."
  - "Lapp, Ölflex Solar H1Z2Z2-K product page: AC 1.0/1.0 kV, DC 1.5/1.5 kV, maximum DC operating voltage 1.8 kV, minimum ambient −40 °C, 25 years per EN 50618."
  - "IEC 62548-1:2023 (+AMD1:2025, consolidated edition 1.1, December 2025), PV arrays – Design requirements: 7.2.2 current rating of PV circuits; 7.2.8 cables; Table 6 minimum current rating of circuits."
  - "IEC 60364-7-712:2025 (edition 3.0, replaces the 2017 edition): 712.523 current-carrying capacities; 712.525 voltage drop; Annex D (normative) current-carrying capacities of PV cables and temperature correction factors; references IEC 62930."
  - "BS 7671:2018 Section 712 as explained in IET Wiring Matters (2025): 712.521.101 DC cables selected and erected to minimise the risk of earth faults and short circuits; 712.410.102 and 712.412.101 Class II or equivalent insulation on the DC side; BS EN 50618 cables commonly used. Current edition BS 7671:2018+A4:2026."
  - "BRE / DTI, Photovoltaics in buildings – Guide to the installation of PV systems, 2nd edition (2006): 2.1.2 cable current rating Isc(stc) × 1.25; 2.1.4.1 overall voltage drop between array and inverter < 3 % at STC; 2.1.3 cables behind the array rated at least 80 °C."
  - "MCS MIS 3002:2025 v1.0: 3.2.1 design to the IET Code of Practice for Grid Connected Solar PV; 3.6.8 AC voltage drop about 1 % for domestic systems. No DC voltage-drop figure in MIS 3002."
  - "GSES (Australia), 'Voltage drop and cable sizing for solar PV and battery systems': AS/NZS 5033:2021 recommended 3 % DC voltage drop; 4 mm² commonly used for unparalleled strings."
  - "NFPA 70, NEC 2023: 690.8(A)(1) maximum PV circuit current 125 % of Isc; 690.8(B) conductor ampacity the larger of 125 % of that current before adjustment or 100 % after correction; 690.31(C)(1) exposed single-conductor cable: PV wire or cable, or USE-2/RHW-2 marked sunlight resistant. Summaries by Mike Holt (EC&M, July 2024), John Wiles (IAEI) and GreenLancer."
  - "HELUKABEL SOLARFLEX-X H1Z2Z2-K UL: certified to DIN EN 50618, IEC 62930 and UL 4703 (PV Wire), UL (PV) DC 2000 V."
  - "DEWA, Standards for Distributed Renewable Resources Generators Connected to the Distribution Network, version 3.0 (December 2023): §2.1 equipment including cables to withstand the maximum array voltage (600 V DC private villas, 1000 V DC buildings, at 0 °C); §2.6.5 route + and − together, avoid loops, protect long runs; Appendix C.5 cables to IEC 62930, CEI 20-91 or UL 4703, or equivalent."
  - "Jinko Solar JKM440N-54HL4R-V datasheet: Voc 39.38 V, Vmp 32.81 V, Isc 13.86 A, Imp 13.41 A."
---

## Four checks, one cable size

<figure class="dg"><svg viewBox="0 0 760 540" role="img" aria-label="Flowchart of four checks for sizing a PV string cable, with a UK example of a 440 watt panel string and 20 metres one-way. Check 1, design current: 1.25 times 13.86 amps equals 17.3 amps. Check 2, capacity after derating: 4 square millimetres gives 52 amps times 0.82 equals 42.6 amps, pass. Check 3, voltage drop, highlighted as the one that decides: 4 square millimetres 1.24 percent, 6 square millimetres 0.83 percent. Check 4, voltage rating: cable 1.5 kilovolts DC against a cold string Voc of 343 volts, pass. Result: 6 square millimetres for this run, 4 square millimetres if the inverter is within about 15 metres." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="540" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="19" font-weight="800">String of 8 × 440 W panels · 20 m one-way to the inverter</text>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M190 146 V176"/><path d="M190 256 V286"/><path d="M190 396 V420"/>
<path d="M350 341 H420"/>
</g>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="40" y="76" width="300" height="70" rx="12" fill="#fff"/>
<rect x="40" y="176" width="300" height="80" rx="12" fill="#fff"/>
<rect x="40" y="286" width="310" height="110" rx="12" fill="#FFB020"/>
<rect x="40" y="420" width="300" height="50" rx="12" fill="#fff"/>
<rect x="420" y="286" width="300" height="110" rx="12" fill="#9CC2FF"/>
</g>
<g fill="#0F1B2D">
<text x="60" y="104" font-size="15" font-weight="800">1 · Design current</text>
<text x="60" y="130" font-size="14">1.25 × Isc 13.86 A = 17.3 A</text>
<text x="60" y="204" font-size="15" font-weight="800">2 · Capacity after derating</text>
<text x="60" y="228" font-size="14">4 mm²: 52 A × 0.82 (80 °C) = 42.6 A</text>
<text x="60" y="248" font-size="14">≥ 17.3 A ✓ (big margin)</text>
<text x="60" y="314" font-size="15" font-weight="800">3 · Voltage drop (decides)</text>
<text x="60" y="340" font-size="14">ΔV = 2 × L × I × R at 70 °C</text>
<text x="60" y="364" font-size="14">4 mm²: 3.27 V = 1.24 %</text>
<text x="60" y="384" font-size="14">6 mm²: 2.18 V = 0.83 % ✓</text>
<text x="60" y="450" font-size="15" font-weight="800">4 · Voltage rating: 1.5 kV ≥ 343 V ✓</text>
<text x="440" y="316" font-size="15" font-weight="800">Result</text>
<text x="440" y="342" font-size="14">6 mm² H1Z2Z2-K for 20 m</text>
<text x="440" y="364" font-size="14">4 mm² if the inverter is</text>
<text x="440" y="384" font-size="14">within about 15 m</text>
</g>
<g fill="#0F1B2D" font-size="14">
<text x="400" y="104" font-weight="800">Why this order</text>
<text x="400" y="128">Current and voltage rating are</text>
<text x="400" y="148">safety limits: pass or fail.</text>
<text x="400" y="176">Voltage drop is energy lost</text>
<text x="400" y="196">every sunny hour for 25 years.</text>
<text x="400" y="224">At home it nearly always</text>
<text x="400" y="244">sets the size.</text>
</g>
<text x="380" y="516" fill="#0F1B2D" font-size="14" text-anchor="middle">Jinko JKM440N: Isc 13.86 A, Imp 13.41 A, Vmp 32.81 V · string Vmp 262 V at STC</text>
</svg><figcaption>Current and voltage rating are pass/fail checks; on a home system, voltage drop usually picks the size.</figcaption></figure>

## What solar cable is, and why ordinary cable won't do

The DC cables from the panels to the inverter live in the worst place in the house: in direct sun, in the hot air gap behind the modules (often 70–80 °C in summer), flexing in wind, for as long as the panels last. They also carry DC, which doesn't pass through zero 100 times a second the way AC does, so a damaged insulation or a loose joint can sustain an arc.

That's why the DC side of a PV system must be **Class II or equivalent** (double or reinforced insulation; BS 7671 712.412.101 and IEC 60364-7-712), and why there's a dedicated cable standard: **EN 50618:2014** in Europe and **IEC 62930:2017** internationally. Cable to these standards is marked **H1Z2Z2-K**:

| Letter | Meaning (manufacturers' reading) |
|---|---|
| **H1** | Harmonised cable, rated 1.5/1.5 kV DC |
| **Z2** | Halogen-free cross-linked insulation |
| **Z2** | Halogen-free cross-linked sheath |
| **K** | Flexible tinned copper conductor, class 5 |

What the standards and datasheets give you:

- **1.5 kV DC** rating (datasheets typically quote 1.8 kV DC maximum operating voltage); 1.0/1.0 kV AC.
- **90 °C** continuous conductor temperature; **120 °C** for up to 20,000 hours at up to 90 °C ambient.
- **−40 to +90 °C** ambient for fixed installation; UV, ozone and weather resistant; low smoke, halogen-free.
- An expected life of **at least 25 years**.
- **Tinned** fine-stranded copper: resists corrosion at the crimp and stays flexible.

In the US the equivalent is **PV Wire** listed to **UL 4703**. Plain H1Z2Z2-K isn't a listed NEC wiring method, but several makers sell cable certified to EN 50618, IEC 62930 and UL 4703 together.

## How to size a PV string cable

### Check 1: design current

<div class="fx">IEC practice:  I_design = 1.25 × Isc (STC) of the string
NEC 690.8:     I_max = 1.25 × Isc  →  ampacity ≥ 1.25 × I_max  (≈ 1.56 × Isc)
               or ≥ I_max after all correction factors (the larger governs)</div>

The 1.25 covers irradiance above 1000 W/m² (cloud edge, cold clear days) and the small rise of Isc with temperature. For one or two strings per MPPT, each cable only carries its own string. With three or more strings in parallel, reverse currents from the other strings and string fuses change the rule: check IEC 62548-1:2023 Table 6 or NEC 690.9.

### Check 2: current capacity after derating

<div class="fx">I_z × C_ambient × C_grouping  ≥  I_design</div>

Current ratings for H1Z2Z2-K (EN 50618 Table A.3, at **60 °C** ambient, from the Prysmian and Eland datasheets):

| Size | Free in air | On a surface | Two cables touching on a surface | R at 20 °C |
|---|---|---|---|---|
| 1.5 mm² | 30 A | 29 A | 24 A | 13.7 Ω/km |
| 2.5 mm² | 41 A | 39 A | 33 A | 8.21 Ω/km |
| 4 mm² | 55 A | 52 A | 44 A | 5.09 Ω/km |
| 6 mm² | 70 A | 67 A | 57 A | 3.39 Ω/km |
| 10 mm² | 98 A | 93 A | 79 A | 1.95 Ω/km |

Ambient correction (Eland datasheet): **1.00** up to 60 °C, **0.91** at 70 °C, **0.82** at 80 °C, **0.71** at 90 °C. Use the hottest place the cable passes: usually behind the modules or in a roof void, not the inverter room. For conduit and bundles of many strings, use the grouping factors of your national wiring rules (HD 60364-5-52 / BS 7671 Appendix 4).

### Check 3: voltage drop

<div class="fx">ΔV = 2 × L × I × R_θ          (L one-way in m, R in Ω/m)
R_θ = R_20 × (1 + 0.00393 × (θ − 20))
ΔV % = ΔV ÷ V_string × 100       (use Imp and string Vmp)
Power lost = I × ΔV</div>

I calculate at the conductor temperature it'll really run at: around **70 °C** for a sunny roof, 80 °C in the Gulf. There's no voltage-drop limit I could verify in IEC 62548-1 or IEC 60364-7-712. UK practice aims for about **1 %**; the UK BRE/DTI installation guide (2006) and Australia's AS/NZS 5033 use **3 %** as the limit. I design to about 1 %, because the loss repeats every sunny hour for 25 years.

### Check 4: voltage rating and installation

- Cable voltage rating ≥ the string's **cold Voc** (see [how many panels per string](/guides/solar/how-many-panels-per-string-cold-voc-hot-vmp/)). With H1Z2Z2-K at 1.5 kV DC this always passes on a home system (600 V maximum on US dwellings and Dubai villas).
- Route the + and − of each string **together**, with no loops: a loop is an antenna for lightning-induced surges (DEWA §2.6.5).
- Clip cables off the roof surface and away from sharp edges; use UV-stable ties, not ordinary nylon.
- Check the **inverter's and connector's cable range**. Many inverter DC inputs take 4–6 mm²; a 10 mm² cable may need a reducer or a different connector variant (see [MC4 connectors](/guides/solar/mc4-connectors-polarity-crimping-cross-mating/)).

## Worked examples

All use the **Jinko JKM440N-54HL4R-V** (Isc 13.86 A, Imp 13.41 A, Vmp 32.81 V) in strings of 8.

### 1. UK two-storey house, inverter in the garage, 20 m one-way

String Vmp at STC: 8 × 32.81 = **262.5 V**. Cable behind panels at up to 80 °C ambient; conductor about 70 °C at full load.

<div class="fx">I_design = 1.25 × 13.86 = 17.3 A
4 mm² capacity: 52 A × 0.82 = 42.6 A   ✓
R_70 (4 mm²) = 5.09 × 1.1965 = 6.09 Ω/km
ΔV = 2 × 20 × 13.41 × 0.00609 = 3.27 V → 1.24 %   (44 W lost)
R_70 (6 mm²) = 3.39 × 1.1965 = 4.06 Ω/km
ΔV = 2 × 20 × 13.41 × 0.00406 = 2.18 V → 0.83 %   (29 W lost)</div>

Both pass the 3 % ceiling; **6 mm²** meets the 1 % target. With two strings, the difference is about 30 W at full sun. Loss scales with the square of current, so over a UK year it adds up to a few tens of kWh, every year for 25 years. Weigh that against the extra cable cost.

### 2. Dubai villa, inverter in the ground-floor plant room, 35 m one-way

Hot-afternoon string voltage is lower: hot Vmp about **221 V**. Conductor at about 80 °C.

<div class="fx">R_80 factor = 1 + 0.00393 × 60 = 1.236
4 mm²:  ΔV = 2 × 35 × 13.41 × (5.09 × 1.236)/1000 = 5.90 V → 2.67 %
6 mm²:  ΔV = 2 × 35 × 13.41 × (3.39 × 1.236)/1000 = 3.93 V → 1.78 %
10 mm²: ΔV = 2 × 35 × 13.41 × (1.95 × 1.236)/1000 = 2.26 V → 1.02 %</div>

4 mm² is just under 3 % and loses energy exactly when the sun is strongest. 6 mm² is a reasonable minimum. The better fix is **moving the inverter closer** (a shaded spot on the roof or upper floor, since DEWA requires inverters to run at 50 °C ambient with no more than 25 % derating) rather than buying 10 mm² cable and reducers. Cable must also meet DEWA Appendix C.5: IEC 62930, CEI 20-91 or UL 4703.

### 3. Loft inverter, 8 m one-way

<div class="fx">4 mm²: ΔV = 2 × 8 × 13.41 × 0.00609 = 1.31 V → 0.50 %</div>

**4 mm²** is fine. Here bigger cable buys almost nothing.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 62930:2017 (PV cable, 1.5 kV DC). IEC 62548-1:2023+AMD1:2025: 7.2.2 current rating of PV circuits, Table 6 minimum current rating, 7.2.8 cables. IEC 60364-7-712:2025 (edition 3.0): 712.523 current-carrying capacity, 712.525 voltage drop, Annex D PV cable ratings and temperature factors; DC side Class II or equivalent. |
| **UK** | BS 7671:2018+A4:2026 Section 712: 712.412.101 Class II on the DC side, 712.521.101 single-core sheathed cables or individually insulated conduit to minimise earth faults and short circuits; BS EN 50618 cable commonly used. MCS MIS 3002:2025: design to the IET Code of Practice; about 1 % voltage drop on the AC side (no DC figure in MIS 3002). |
| **EU** | EN 50618:2014 (H1Z2Z2-K), HD 60364-7-712, HD 60364-5-52 for grouping. National installation rules may add requirements; check the national standard. |
| **GCC** | Dubai: DEWA DRRG Standards v3.0 (2023): cables withstand maximum array voltage (600 V DC villas at 0 °C); §2.6.5 route + and − together, avoid loops; Appendix C.5 IEC 62930, CEI 20-91 or UL 4703. Abu Dhabi, Qatar, Saudi Arabia, Oman: check with the local authority. |
| **US** | NEC 2023: 690.8(A)(1) 125 % of Isc; 690.8(B) ampacity 125 % again before correction, or 100 % after; 690.31(C)(1) PV wire, or USE-2/RHW-2 sunlight resistant. Cable listed to UL 4703. |
| **Bangladesh** | SREDA Net Metering Guidelines 2018 refer to VDE 0100-712 and IEC 62446; no DC cable rule found in BNBC 2020. Use IEC 62930 / EN 50618 cable. |

## In a KNX smart home

- **Per-string monitoring catches cable faults.** Read per-MPPT voltage and current from the inverter into KNX (Modbus TCP or SunSpec). Two identical strings that drift apart in voltage at the same current point to a bad joint or damaged cable.
- **Keep DC out of the KNX cable routes.** Run PV DC cables in their own conduit, not alongside KNX bus or DALI cables, and keep them away from the main living spaces' cable risers where possible.
- **Plan the inverter position early.** In the first drawings I put the inverter where the DC run stays short: that saves cable, voltage drop and fire-risk length inside the house. The KNX side only needs a network cable to the inverter.
- **Label everything.** DC cables inside the building should be marked as PV DC; the label at the inverter should match the string table on the drawings.

## Common mistakes

- Using AC building cable or single-insulated cable on the DC side.
- Sizing on current only and ignoring voltage drop on a long run to a ground-floor inverter.
- Calculating voltage drop at 20 °C resistance instead of the real conductor temperature.
- Forgetting the 2 × L (out and back) in the voltage-drop formula.
- Buying cable too big for the connectors or the inverter's DC terminals.
- Leaving + and − of a string on different routes, making a big loop.
- Assuming European H1Z2Z2-K is acceptable to a US inspector without a UL 4703 listing.

## Designer's checklist

<ul class="check">
<li>Cable type: H1Z2Z2-K to EN 50618 / IEC 62930 (US: UL 4703 PV Wire), marking checked on delivery.</li>
<li>Design current per string: 1.25 × Isc (NEC: 1.56 × Isc rule).</li>
<li>Highest ambient on the route identified; derating factor applied; grouping checked for conduits.</li>
<li>Voltage drop calculated at operating temperature with Imp and string Vmp; target about 1 %, maximum 3 %.</li>
<li>Cable voltage rating ≥ cold Voc of the string.</li>
<li>Cable size within the MC4 variant's and inverter's DC terminal range.</li>
<li>+ and − routed together, no loops, UV-stable fixings, labels inside the building.</li>
<li>Cable schedule on the drawings: string, size, length, ΔV %.</li>
</ul>

## How I handle this on a remote project

In the master blueprint I fix the inverter location first, because it sets every DC run length. The BOQ then lists the PV cable by size and length per string, with both brand options of inverter checked for their DC terminal range. The roof and floor drawings show each string's route, + and − together, so the electrician installs exactly what was calculated. Related: [series vs parallel solar panels](/guides/solar/series-vs-parallel-solar-panels/) and [solar panel datasheet explained](/guides/solar/solar-panel-datasheet-explained/).
