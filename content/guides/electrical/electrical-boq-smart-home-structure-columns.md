---
title: "Electrical BOQ for a Smart Home: Structure, Columns and Units"
slug: "electrical-boq-smart-home-structure-columns"
date: 2026-12-17T09:00:00+06:00
lastmod: 2026-12-17
label: "electrical BOQ"
description: "How to build an electrical bill of quantities for a smart home: sections, columns, units, KNX channel counts, two brand options and a worked example."
image: "/social/2026-12-17-electrical-boq-smart-home-structure-columns/banner.jpg"
tags: ["electrical BOQ", "bill of quantities", "NRM2", "KNX BOQ", "quantity take-off", "POMI", "MasterFormat", "provisional sum", "smart home tender", "electrical estimate"]
answer: "An electrical **BOQ** (bill of quantities) is a numbered list of everything the job needs, with a description, unit, quantity, rate and amount for each line: **amount = quantity × rate**. For a smart home, split it into sections: preliminaries, boards, containment, cables, points and accessories, KNX, lighting, low-current systems, then testing, programming and handover. Count devices in **nr**, measure cables and conduit in **m**, and price services such as ETS programming as an **item**. Add one column most templates miss: the **drawing or room reference**, so every quantity can be checked."
takeaways:
  - "Every line needs six things: reference, description, unit, quantity, rate, amount."
  - "Add two more for a smart home: the drawing or room reference, and two brand options side by side."
  - "Units under the UK's NRM2: equipment and fittings in nr, containment and cables in m, testing and commissioning as an item."
  - "Programming, testing and handover documents are real work. Give each its own line."
  - "Count KNX channels, not actuators: circuits + spare, then round up to the next module size."
  - "Keep unknowns visible as provisional sums. Don't hide them inside another rate."
  - "State once, at the top, whether waste is inside the rate or inside the quantity."
faq:
  - q: "What does BOQ mean in electrical work?"
    a: "Bill of quantities: a list of the work with firm quantities, so that every contractor prices the same thing. NRM2, the UK measurement standard, defines it as a list of items giving identifying descriptions and firm quantities of the work in a contract."
  - q: "What is the difference between a BOQ and a BOM?"
    a: "A BOM (bill of materials) lists only the parts to buy. A BOQ also covers labour, testing, programming, documents and general site costs. You can make a BOM from a BOQ, but the purchase list must also add cutting waste and full drum or box sizes."
  - q: "Should I price per point or per metre of cable?"
    a: "Both are accepted. Under NRM2 you can measure cables in metres, or count final circuits as complete units with their containment and terminations included. Per-point pricing is quick for lighting and sockets. Metres are better for long runs, sub-mains and data cabling. Just don't measure the same cable twice."
  - q: "Is a BOQ required by the wiring regulations?"
    a: "I haven't found such a requirement. Wiring regulations deal with safety, not with pricing. The BOQ comes from the contract between the client and the contractor. It doesn't replace the design calculations, drawings or test certificates."
  - q: "Does the BOQ include KNX programming?"
    a: "Only if somebody writes it in. List ETS programming, visualisation, commissioning on site, client training and the handover of the ETS project file as separate lines. If they're missing, the cheapest offer may simply not include them."
  - q: "How detailed should a BOQ be for a small apartment?"
    a: "One or two pages is enough, but keep the same sections and columns. As a rough guide, 40 to 60 lines cover an apartment. A lump sum with no quantities makes it hard to compare offers and to price changes later."
  - q: "What is a provisional sum?"
    a: "Money set aside for work that can't yet be fully described and measured. Example: garden lighting when the landscape drawing isn't ready. It's replaced by the real cost when the work is known."
sources:
  - "RICS, [NRM 2: Detailed measurement for building works](https://www.rics.org/content/dam/ricsglobal/documents/standards/october_2021_nrm_2.pdf), 2nd edition, October 2021: glossary (BQ, provisional sum), 2.5 composition of BQs (p. 18), 3.2.1 net measurement and waste (p. 44), 3.2.2 deemed inclusions (p. 46), work section 39 Electrical services (pp. 308–313). Read in part."
  - "Society of Chartered Surveyors Ireland, [Agreed Rules of Measurement](https://scsi.ie/armhome/): ARM 4 and ARM 5, and their use in Ireland."
  - "DIN Media, [DIN 18382:2023-09](https://www.dinmedia.de/en/standard/din-18382/369879442) (VOB Part C, electrical, safety and information technology installations). Title and edition only; the text is not free."
  - "Magdy and Ezeldin, [A decision support system for methods of measurement in construction projects](https://www.isec-society.org/ISEC_PRESS/ASEA_SEC_03/pdf/C-15_v3_130.pdf), ISEC Press, 2016: survey of 45 quantity surveying professionals in the Middle East."
  - "WBDG / SpecsIntact, [CSI MasterFormat divisions](https://www.wbdg.org/tools/specsintact/Help/SIGeneral/CSIMasterFormat.htm): Divisions 25, 26, 27, 28 and 48."
  - "KNX Association, [KNX Project Preparation](https://test2.knx.org/wAssets/docs/downloads/Marketing/Flyers/KNX-Project-Preparation/KNX-Project-Preparation_en.pdf): contents of the project documentation and ETS data at handover."
  - "Public Works Department, Bangladesh, PWD Schedule of Rates 2022, [Part B Electro-mechanical Works](https://bookvandar.com/analysis-of-pwd-schedule-of-rates-2022-part-b), Dhaka and Mymensingh zone. Seen as a bookseller's listing only."
---

## The picture: one line, then the whole bill

<figure class="dg"><svg viewBox="0 0 760 640" role="img" aria-label="Top: one BOQ line split into eight columns: reference, drawing or room, description, unit, quantity, supply rate, install rate and amount. The drawing or room column is highlighted. Below: ten sections of a smart home BOQ in order: preliminaries, boards and protection, containment, cables, points and accessories, KNX system, lighting and DALI, network and security, testing programming and handover, provisional sums." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="640" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">One BOQ line</text>
<rect x="40" y="64" width="680" height="112" rx="12" fill="#fff"/>
<rect x="100" y="64" width="110" height="112" fill="#FFB020"/>
<path d="M52 64 H708 Q720 64 720 76 V106 H40 V76 Q40 64 52 64 Z" fill="#0F1B2D"/>
<g stroke="#0F1B2D" stroke-width="3" fill="none">
<rect x="40" y="64" width="680" height="112" rx="12"/>
<path d="M100 106 V176 M210 106 V176 M400 106 V176 M446 106 V176 M496 106 V176 M568 106 V176 M636 106 V176"/>
</g>
<g fill="#fff" font-size="14" font-weight="700" text-anchor="middle"><text x="70" y="91">Ref</text><text x="155" y="91" fill="#FFB020">Drawing</text><text x="305" y="91">Description</text><text x="423" y="91">Unit</text><text x="471" y="91">Qty</text><text x="532" y="91">Supply</text><text x="602" y="91">Install</text><text x="678" y="91">Amount</text></g>
<g fill="#0F1B2D" font-size="14" text-anchor="middle"><text x="70" y="146">F1</text><text x="155" y="136" font-weight="700">E-201</text><text x="155" y="156">all rooms</text><text x="305" y="136">KNX push button,</text><text x="305" y="156">4 buttons, bus coupler</text><text x="423" y="146">nr</text><text x="471" y="146">12</text><text x="532" y="146">95</text><text x="602" y="146">15</text><text x="678" y="146" font-weight="800">1320</text></g>
<text x="40" y="206" fill="#0F1B2D" font-size="15">Amount = quantity × (supply rate + install rate) = 12 × 110. Rates are examples.</text>
<text x="40" y="256" fill="#0F1B2D" font-size="20" font-weight="800">The whole bill, in building order</text>
<g stroke="#0F1B2D" stroke-width="3" fill="#fff">
<rect x="40" y="274" width="330" height="54" rx="10"/><rect x="40" y="340" width="330" height="54" rx="10"/><rect x="40" y="406" width="330" height="54" rx="10"/><rect x="40" y="472" width="330" height="54" rx="10"/><rect x="40" y="538" width="330" height="54" rx="10"/>
<rect x="390" y="274" width="330" height="54" rx="10" fill="#9CC2FF"/><rect x="390" y="340" width="330" height="54" rx="10" fill="#9CC2FF"/><rect x="390" y="406" width="330" height="54" rx="10" fill="#9CC2FF"/><rect x="390" y="472" width="330" height="54" rx="10" fill="#9CC2FF"/><rect x="390" y="538" width="330" height="54" rx="10"/>
</g>
<g fill="#0F1B2D" font-size="17" font-weight="700"><text x="58" y="307">A  Preliminaries</text><text x="58" y="373">B  Boards and protection</text><text x="58" y="439">C  Conduit, trunking, trays</text><text x="58" y="505">D  Cables</text><text x="58" y="571">E  Points and accessories</text><text x="408" y="307">F  KNX system</text><text x="408" y="373">G  Lighting and DALI</text><text x="408" y="439">H  Network and security</text><text x="408" y="505">J  Test, program, hand over</text><text x="408" y="571">K  Provisional sums</text></g>
<text x="40" y="620" fill="#0F1B2D" font-size="15">Blue = the parts a standard electrical BOQ often leaves out or lumps together.</text>
</svg><figcaption>The yellow column is the one that saves arguments: it tells anyone where the quantity came from.</figcaption></figure>

If you're a homeowner, think of the BOQ as a very detailed shopping list that also includes the work. Two contractors who fill in the same list can be compared line by line. Two contractors who each send a lump sum can't.

If you're an electrician, the BOQ protects you too. When the client adds three sockets, the rate is already agreed.

## The columns

| Column | What goes in it | Why it matters |
|---|---|---|
| Ref | Section letter + number: B3, F12 | Everyone talks about the same line |
| Drawing / room | Drawing number, floor, room or board | The quantity can be checked |
| Description | Type, rating, size, standard, mounting | Enough detail to buy the right thing |
| Option A / Option B | Brand and part number for each | Compare two complete systems |
| Unit | nr, m, item | See the next table |
| Quantity | From the drawings, not from memory | |
| Supply rate | Cost of the material per unit | |
| Install rate | Labour per unit | Split it from supply if the client buys the devices |
| Amount | Quantity × rate | Use a formula, never type it |
| Remarks | Assumptions, "by others", lead time | Fewer surprises later |

A good description has no room for guessing. Compare these two:

- **Weak:** "MCB 16 A".
- **Better:** "MCB, 1-pole, 16 A, curve C, 6 kA, IEC 60898-1, DIN rail, in board DB-1".

The second one needs the design to be finished first. If you can't write the curve or the kA rating yet, see [trip curves B, C and D](/guides/electrical/mcb-trip-curves-b-c-d/) and [breaking capacity](/guides/electrical/breaking-capacity-ka-home-consumer-unit/).

## The units

You don't need to invent units. The UK's NRM2 already sorts electrical work, and the logic is useful anywhere:

| Work | NRM2 unit | Smart home example |
|---|---|---|
| Primary equipment | nr | Main board, inverter |
| Terminal equipment and fittings | nr | Luminaires, switches, actuators |
| Cable containment | m | Conduit, trunking, tray |
| Cables | m | Power cable, KNX bus cable, Cat 6A |
| Cable terminations and joints | nr | Glands, lugs |
| Final circuits | nr | A complete lighting or socket circuit |
| Identification | item | Labels on boards and cables |
| Testing, commissioning | item | Installation tests, ETS commissioning |
| Drawings, manuals, training | item | As-built drawings, ETS file, client training |

Under **final circuits**, NRM2 counts the circuit as one unit, including the containment that isn't measured separately, the junction boxes and the terminations. That is the "price per point" idea in a formal version. Choose metres or circuits for each group, and write the choice at the top of the section.

### Waste: in the rate or in the quantity?

NRM2 measures work **net, as fixed in position**, and treats waste as part of the rate. So if the drawing shows 260 m of bus cable, the BOQ says 260 m, and the contractor's rate covers the offcuts. The purchase list is different: there you order more than 260 m.

Many small contractors add waste to the quantity instead. That works too, as long as it's done once. Write one sentence in the preamble: "Quantities are net; rates include waste." If nobody writes it, it gets added twice or not at all.

## How to count the KNX section

This is where most smart home BOQs go wrong. The actuators aren't on the plan, so people guess. Calculate them from the circuit list:

<pre class="fx">Channels needed  = circuits of that type × (1 + spare)
Modules          = channels needed ÷ channels per module, rounded up
Bus current      = sum of the bus current of all devices
Power supply     = next standard size above bus current + margin</pre>

My planning value for spare is 20 %. It isn't from a standard. Bus current comes from each datasheet. Until the devices are chosen, I use 10 mA per device as a first estimate.

Then add the lines that people forget:

- Line or area couplers, IP interface or router, bus power supply.
- Blank or extra modules for the spare rail space in the board.
- Auxiliary 24 V supply for touch panels.
- Mounting frames and cover plates for every push button.
- Visualisation server or licence.
- ETS programming, on-site commissioning, client training, and a second visit after the family has moved in.
- The ETS project file itself. KNX Association's project guidelines list the ETS data as part of the software documentation, handed over **if the customer asks for it**. So ask for it in the BOQ.

## Worked examples

### 1. Apartment: from circuits to BOQ lines

The circuit list shows 9 switched circuits, 6 blinds and 5 heating zones. Devices on the bus: 12 push buttons, 5 presence detectors, 1 touch panel, 1 DALI gateway, 1 IP router, 3 actuators.

<pre class="fx">Switching   9 × 1.2 = 10.8  → 1 × 12-channel actuator
Blinds      6 × 1.2 = 7.2   → 1 × 8-channel actuator
Heating     5 × 1.2 = 6.0   → 1 × 6-channel actuator
Bus load    23 devices × 10 mA = 230 mA → 320 mA supply</pre>

Now the lines. The rates are invented, to show the arithmetic. They aren't market prices.

<div style="overflow-x:auto">

| Ref | Description | Unit | Qty | Supply | Install | Amount |
|---|---|---|---|---|---|---|
| F1 | KNX push button, 4 buttons, with coupler and frame | nr | 12 | 95 | 15 | 1320 |
| F2 | Switch actuator, 12 channels, 16 A, DIN rail | nr | 1 | 380 | 45 | 425 |
| F3 | Blind actuator, 8 channels, 230 V, DIN rail | nr | 1 | 420 | 45 | 465 |
| F4 | KNX bus cable, 2 × 2 × 0.8 mm, in conduit | m | 260 | 0.90 | 1.60 | 650 |
| J3 | ETS programming and commissioning | item | 1 | – | 1400 | 1400 |
| | **Total of these five lines** | | | | | **4260** |

</div>

Look at J3. It's a third of this small total, and it isn't a device. A quote without that line isn't cheaper. It's incomplete.

### 2. Two-storey house: the client adds two blinds

With the same 8-channel blind actuator and 6 blinds connected, two channels are free.

<pre class="fx">Without spares   new actuator + 2 motors + 2 cables + programming
With spares      2 motors + 2 cables + programming</pre>

The variation is priced from the rates already in the BOQ, in minutes. That's the second job of a BOQ: it isn't only for the tender, it also prices every change.

### 3. Villa: one bill, two ways to read it

For a three-storey villa I give every line a section **and** a floor. A pivot table then shows the same total two ways:

| View | Answers |
|---|---|
| By section (A to K) | How much is KNX, how much is lighting? |
| By floor or board | Can we finish the ground floor first and delay the roof? |
| By option (A or B) | What does the second brand change in total? |

Both options must be complete systems. If option B has cheaper actuators but needs a different gateway and more rail space, the bill must show all three differences.

## Regional rules

There is no worldwide BOQ standard. The contract decides which measurement rules apply, so name them on the first page.

| Region | What applies |
|---|---|
| **IEC** | Not specified. IEC 60364 covers the design and safety of the installation, not how it's measured or priced. Use IEC product standards in the descriptions. |
| **UK** | RICS NRM2 (2nd edition, October 2021), work section 39 Electrical services. Not a legal duty for a private house, but a good template. |
| **EU** | National rules. Ireland: ARM, published by SCSI and CIF. Germany: VOB Part C, DIN 18382:2023-09 for electrical, safety and IT installations. |
| **GCC** | Check the contract. POMI, a short international RICS document, was the most used method in a 2016 survey of 45 Middle East professionals, which didn't list countries. I haven't verified a required method for private homes. |
| **US** | Quantity bills are less common for homes; specifications usually follow CSI MasterFormat: Division 25 Integrated Automation, 26 Electrical, 27 Communications, 28 Electronic Safety and Security, 48 Electrical Power Generation. |
| **Bangladesh** | Public works use the PWD Schedule of Rates (2022, Part B for electro-mechanical works, by zone). For a private home it's a reference, not a rule. Check the edition. |

## In a KNX smart home

- **Keep power and bus separate.** Power cables in D, KNX cable in F. The same electrician may pull both, but the bus quantity is needed for the topology check.
- **Connect the BOQ to the ETS project.** Use the same device names in both, for example "DB-1 / A3". Then a missing device shows up before commissioning, not during it.
- **Draw the border between trades.** Who supplies the blind motors, the thermostatic valve heads, the DALI drivers? Write "supplied by others, connected here" where it applies.
- **Order the drivers with the luminaires.** A DALI luminaire without a DALI driver is a common and expensive surprise. Put "including DALI driver" in the description.
- **List integrations by name.** Modbus for the inverter, BACnet for the AC, Matter or Zigbee for a few devices: each needs a gateway **and** programming hours.

## Common mistakes

- One lump sum called "smart home system".
- Actuators counted by guess instead of by channel.
- No line for programming, testing, training or as-built drawings.
- Cable counted in metres and again inside the price per point.
- "Or equivalent" with no list of what must be equivalent.
- Quantities with no drawing number, so nobody can check them.
- Unknown work hidden inside another rate instead of shown as a provisional sum.
- Old revision of the drawing. Write the drawing revision on the first page.

## Designer's checklist

<ul class="check">
<li>Drawing numbers and revisions listed on the first page.</li>
<li>Measurement rule named, and waste rule written in one sentence.</li>
<li>Same sections and reference letters in every project.</li>
<li>Every line has a drawing, room or board reference.</li>
<li>KNX channels calculated from the circuit list, with the spare percentage stated.</li>
<li>Bus current summed and the power supply chosen.</li>
<li>Two brand options, each a complete working system.</li>
<li>Programming, testing, training, manuals and ETS file on separate lines.</li>
<li>Items supplied by others marked clearly.</li>
<li>Provisional sums listed separately with a short reason.</li>
</ul>

## How I handle this on a remote project

The BOQ is the second step of my process. It comes after the scope and master blueprint, and it always has two brand options in the same file. Each line carries the drawing reference, so the electrician on site can match the list with the per-floor drawings without calling me. I use the same list later to check the delivery by video, before the first device goes into the board.

The quantities depend on a finished load schedule. If you don't have one yet, start with [connected load vs maximum demand](/guides/electrical/connected-load-vs-maximum-demand/), or with a [W/m² estimate](/guides/electrical/load-estimate-by-floor-area-w-per-m2/) for an early budget.
