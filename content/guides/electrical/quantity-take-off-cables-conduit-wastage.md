---
title: "Quantity Take-Off for Cables and Conduit: Route Length, Drops and Wastage"
slug: "quantity-take-off-cables-conduit-wastage"
date: 2026-12-18T09:00:00+06:00
lastmod: 2026-12-18
label: "quantity take-off"
description: "How to measure cable and conduit from drawings for a smart home: routed length, drops, terminations, conduit size by cable factor and a sane wastage allowance."
image: "/social/2026-12-18-quantity-take-off-cables-conduit-wastage/banner.jpg"
tags: ["quantity take-off", "cable take-off", "conduit take-off", "cable wastage allowance", "conduit fill", "cable factor", "NRM2", "NEC Chapter 9", "KNX bus cable length", "electrical estimate"]
answer: "Measure every cable along its **real route**, not as a straight line: horizontal run on the drawing + the **drops** down to each switch or socket + the **rises** between floors + a small **termination allowance** at each end. Conduit follows the same route, and its size comes from the cable count (the **cable factor** method in the UK, **40 % fill** under the US NEC). Then add waste **once**: either inside the rate (the UK's NRM2 measures net) or as a percentage on the purchase list, typically **5–10 %** on a well-drawn job."
takeaways:
  - "Routed length, not straight-line length. A 9 m line on the plan can be 47 m of cable."
  - "Cable per point = horizontal route + drop + termination allowance at both ends."
  - "Add the vertical rise for every floor a cable crosses: storey height, not ceiling height."
  - "Conduit size comes from cable count: cable factor (UK) or 40 % fill for three or more cables (NEC)."
  - "More bends and longer pulls need bigger conduit. Plan a draw-in box before it gets hard."
  - "Waste goes in once: in the rate or in the quantity, never both."
  - "Round up to real pack sizes last: 100 m coils, 305 m data boxes, 3 m conduit lengths."
faq:
  - q: "What is a quantity take-off?"
    a: "The step where you measure and count everything on the drawings before pricing it: devices in numbers, cables and conduit in metres. It feeds the BOQ. The take-off is only as good as the drawings, so note the drawing revision you measured from."
  - q: "How much wastage should I add to cable?"
    a: "There is no standard figure. On a well-drawn residential job, 5–10 % on cable and conduit is a common planning range; estimators who work from rough drawings use 10–15 %. The UK's NRM2 measures cable net, as fixed, and expects the contractor to put waste in the rate. Pick one method and write it down."
  - q: "Should I scale cable lengths from the drawing in a straight line?"
    a: "No. Cables follow walls, ceilings and containment, and turn corners. Measure along the route you'd actually install: in the ceiling void or chase, down the wall to the device. A straight line under-measures by a third or more on a typical floor."
  - q: "How do I size conduit for a number of cables?"
    a: "In the UK and BS-based markets, add up the cable factors and pick the conduit whose factor is bigger, using the run length and number of bends (IET On-Site Guide, Appendix E). In the US, the conductors may fill at most 40 % of the conduit's area when there are three or more (NEC Chapter 9, Table 1). Size for the real route, bends included."
  - q: "Does conduit fill affect the cable size too?"
    a: "Yes, indirectly. Many circuits bunched in one conduit get warmer, so their current rating drops (grouping). The conduit-fill check only makes sure you can pull the cables in without damage. Check grouping separately."
  - q: "How do I measure KNX bus cable?"
    a: "The same way, along the route, device to device. Then check the KNX line limits: no more than 1000 m of bus cable per line, 350 m from a power supply to any device and 700 m between any two devices. A take-off that breaks these needs another line, not just more cable."
  - q: "Do I count conduit fittings?"
    a: "Yes. Count boxes (back boxes, draw-in boxes, junction boxes) per point and per pull, and couplers by the number of conduit lengths. Saddles or clips go by spacing along the run. These small items are the ones most often missing from a quote."
sources:
  - "IET, Wiring Matters Issue 88 (November 2021), M. Peace, [The history of cable capacities for conduit and trunking](https://electrical.theiet.org/wiring-matters/years/2021/88-november-2021/the-history-of-cable-capacities-for-conduit-and-trunking/): cable factor method, On-Site Guide Appendix E Tables E5 and E6, 35 % conduit / 45 % trunking space factor where a cable isn't in the tables, capacity tables not in BS 7671 since 1991."
  - "TLC Direct, [Cable capacity of conduits and trunking](https://tlc-direct.co.uk/Book/4.5.3.htm) and [Table 4.14 cable factors](https://tlc-direct.co.uk/Figures/Tab4.14.htm), reproduced from J. Whitfield, The Electricians Guide (16th edition era, older tables; used here only to show the method)."
  - "NFPA 70, National Electrical Code 2023, Chapter 9 Table 1 (53 % / 31 % / 40 % fill), Note 4 (nipples ≤ 24 in at 60 %); 352.26 and 358.26 (no more than 360° of bends between pull points). Summary read at [ExpertCE](https://expertce.com/learn-articles/nec-chapter-9-table-1-conduit-fill/)."
  - "RICS, [NRM 2: Detailed measurement for building works](https://www.rics.org/content/dam/ricsglobal/documents/standards/october_2021_nrm_2.pdf), 2nd edition, October 2021: 3.2.1 net measurement (work measured as fixed, waste in the rate), work section 39 Electrical services. Read in part."
  - "Groundplan, [The complete guide to electrical estimating](https://groundplan.com/blog/electrical-estimating-guide), June 2026: routed length, vertical drops and 10–15 % cable waste as a rule of thumb (industry source)."
  - "KNX Association, KNX TP line topology limits (1000 m per line, 350 m PSU to device, 700 m device to device), as given in the KNX Basic Course documentation."
---

## The picture: how one cable is really measured

<figure class="dg"><svg viewBox="0 0 760 600" role="img" aria-label="Cross-section of a room. A cable leaves the distribution board, rises into the ceiling void, runs horizontally along the route with a corner, and drops down the wall to a socket. The four parts are labelled: rise at the board, horizontal route, drop to device, and termination allowance at both ends. Below: the formula cable length equals route plus drops plus rises plus terminations, then waste is added once, either in the rate or in the quantity." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="600" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">Measure the route, not the straight line</text>
<rect x="40" y="70" width="680" height="300" rx="12" fill="#fff" stroke="#0F1B2D" stroke-width="3"/>
<rect x="40" y="70" width="680" height="46" fill="#9CC2FF"/>
<path d="M40 116 H720" stroke="#0F1B2D" stroke-width="3"/>
<text x="130" y="90" fill="#0F1B2D" font-size="14" font-weight="700">Ceiling void / chase</text>
<rect x="74" y="210" width="64" height="110" rx="6" fill="#fff" stroke="#0F1B2D" stroke-width="3"/>
<text x="106" y="270" fill="#0F1B2D" font-size="14" font-weight="800" text-anchor="middle">DB</text>
<rect x="628" y="296" width="44" height="34" rx="5" fill="#fff" stroke="#0F1B2D" stroke-width="3"/>
<circle cx="642" cy="313" r="4" fill="#0F1B2D"/><circle cx="658" cy="313" r="4" fill="#0F1B2D"/>
<path d="M150 360 L610 360" stroke="#0F1B2D" stroke-width="2" stroke-dasharray="8 8"/>
<text x="380" y="352" fill="#0F1B2D" font-size="13" text-anchor="middle">straight line on the plan: too short</text>
<path d="M106 210 V104 H650 V296" fill="none" stroke="#FFB020" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M106 210 V104 H650 V296" fill="none" stroke="#0F1B2D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<g fill="#0F1B2D" font-size="14" font-weight="700">
<text x="120" y="170">1 Rise at board</text>
<text x="330" y="146">2 Horizontal route</text>
<text x="500" y="226">3 Drop to device</text>
<text x="146" y="330">4 Terminations</text>
<text x="610" y="286">4</text>
</g>
<text x="40" y="420" fill="#0F1B2D" font-size="20" font-weight="800">Then the take-off, in this order</text>
<g stroke="#0F1B2D" stroke-width="3" fill="#fff">
<rect x="40" y="440" width="150" height="70" rx="10"/><rect x="216" y="440" width="150" height="70" rx="10"/><rect x="392" y="440" width="150" height="70" rx="10" fill="#9CC2FF"/><rect x="568" y="440" width="152" height="70" rx="10" fill="#FFB020"/>
</g>
<path d="M190 475 H212 M366 475 H388 M542 475 H564" stroke="#0F1B2D" stroke-width="3" stroke-linecap="round"/>
<g fill="#0F1B2D" font-size="15" font-weight="700" text-anchor="middle">
<text x="115" y="470">Route length</text><text x="115" y="492" font-weight="400">per circuit</text>
<text x="291" y="470">+ drops, rises</text><text x="291" y="492" font-weight="400">+ terminations</text>
<text x="467" y="470">Net quantity</text><text x="467" y="492" font-weight="400">goes in the BOQ</text>
<text x="644" y="470">Waste, once</text><text x="644" y="492" font-weight="400">rate or quantity</text>
</g>
<text x="40" y="555" fill="#0F1B2D" font-size="15">Round up to coils, boxes and lengths only on the purchase list, at the very end.</text>
</svg><figcaption>The yellow step is where most estimates go wrong: waste added twice, or not at all.</figcaption></figure>

If you're a homeowner, the take-off is why two quotes for "the same house" can differ by a whole drum of cable. One estimator measured the route. The other measured the plan with a ruler.

If you're an electrician, the take-off is the part of the job nobody pays you for twice. Measure it once, properly, and the BOQ, the purchase order and the variations all come from the same numbers.

## What to measure, and in what unit

| Item | Unit | How to measure |
|---|---|---|
| Final circuit cables | m | Route length per circuit, from the board to the last point, plus drops |
| Sub-main cables | m | Board to board along the containment, plus the rise between floors |
| KNX bus, data, alarm cables | m | Device to device (bus) or point to rack (data), plus drops |
| Conduit, trunking, tray | m | Along the route, same as the cable it carries |
| Back boxes, draw-in boxes | nr | One per point; one per pull where a run is long or has many bends |
| Couplers, saddles, bends | nr | From the number of lengths and the fixing spacing |
| Glands, lugs, terminations | nr | Two per cable end where used |

These units match the UK's NRM2 (cables and containment in metres, fittings in numbers). If you're building the full bill, the [BOQ structure guide](/guides/electrical/electrical-boq-smart-home-structure-columns/) shows where each line goes.

## How to calculate it

<pre class="fx">Cable per circuit = route + Σ drops + Σ rises + 2 × end allowance
Drop              = ceiling (or void) height − device height
Rise per floor    = storey height (floor to floor, not to ceiling)
Purchase quantity = net quantity × (1 + waste), then round to packs</pre>

My working values, not from a standard:

- **End allowance:** 0.3 m at a device, 0.5 m at a board. Boards need a tail long enough to dress neatly.
- **Drop:** measure it. A socket at 450 mm under a 2.7 m ceiling is a 2.25 m drop; a switch at 1.2 m is 1.5 m.
- **Route factor for early budgets:** if you only have a room layout, multiply the straight-line distance by about 1.3–1.5. Then replace it with a real route once the cable plan exists.

### Conduit size: cable factor (UK) or percentage fill (US)

The **cable factor** method is in Appendix E of the IET On-Site Guide. Each cable has a factor; each conduit size has a factor that falls as the run gets longer and the bends increase. The total cable factor must be less than the conduit factor. It's guidance for drawing cables in without damage. BS 7671 itself hasn't contained capacity tables since 1991.

Example with the older published tables (check the current On-Site Guide tables before you rely on the numbers):

<pre class="fx">6 × 2.5 mm² stranded × 30   = 180
2 × 1.5 mm² stranded × 22   =  44
Total cable factor          = 224
20 mm conduit, 4 m straight = 286  → fits
20 mm conduit, 10 m, 2 bends = 141 → too small, go up a size</pre>

The same cables, the same conduit, and the answer flips just because the run got longer and bent twice. That's why you need the route before you size containment. Where a cable isn't in the tables, the IET guidance is a 35 % space factor for conduit and 45 % for trunking.

In the US, the NEC caps fill at **40 %** of the conduit's internal area for three or more conductors, **31 %** for two and **53 %** for one (Chapter 9, Table 1). It also limits bends to 360° in total between pull points (358.26 for EMT, 352.26 for PVC).

## Worked examples

### 1. Apartment: one socket circuit

Six sockets around a living room and bedroom, board in the hall, ceiling 2.7 m, sockets at 0.45 m.

Wired as a radial from the ceiling, the cable loops in and out: down to each socket and back up, except at the last one.

<pre class="fx">Route in the ceiling, board to last socket = 18 m
Drops: (5 × 2 + 1) × 2.25 m                = 24.75 m
Ends: board 0.5 + 11 socket ends × 0.3     = 3.8 m
Net cable                                  = 46.55 m ≈ 47 m
Straight line on the plan, board to last   = 9 m</pre>

The ruler said 9 m. The circuit needs 47 m. Most of the difference is drops, which a plan view never shows.

### 2. Two-storey house: KNX bus

Twenty-two bus devices on two floors. Measured device to device, the bus route is 190 m on the ground floor and 160 m upstairs, plus one rise between floors (3.1 m storey height). Each device is looped in and out, so the bus goes down to it and back up: two drops of about 1.5 m per device.

<pre class="fx">Bus net = 190 + 160 + 3.1 + 22 × 2 × 1.5 = 419 m
Line limit: 419 m &lt; 1000 m per line → one line is fine
Purchase: 419 × 1.10 = 461 m → 5 × 100 m coils</pre>

One line, well inside 1000 m. But if the power supply sits in the ground floor board, check that no device upstairs is more than 350 m of cable from it. The take-off gives you that number for free.

### 3. Villa: the risers are the trap

Three storeys at 3.3 m floor to floor, a main board in the basement and a sub-board on each floor. The sub-mains rise 3.3 m, 6.6 m and 9.9 m respectively before they even start moving across the floor. A 25 m horizontal run to the top-floor board becomes about 36 m with the rise and tails. On a 4-core 16 mm² cable, that's not a rounding error. Measure risers per cable, and draw the riser on its own sheet so nobody misses it.

## How much wastage?

No wiring standard gives a waste figure. It's a commercial choice, so state it.

| Method | Where waste goes | When to use |
|---|---|---|
| NRM2 (UK) | In the rate. BOQ quantities are net, as fixed. | Tendered work, BOQs for comparison |
| Percentage on quantity | Net × (1 + waste) | Small contractors, purchase lists |
| Pack rounding | Round up to coils, boxes, lengths | Always, last, on the purchase list only |

Planning ranges I use: **5 %** on cable with a good cable plan, **10 %** with a room layout only, and **10 %** on conduit because of offcuts at every box. An Australian estimating guide quotes **10–15 %** on cable as a rule of thumb. If you've rounded up to full coils as well, you've usually already covered the waste. Don't add both blindly.

## Regional rules

| Region | Measurement and containment rules |
|---|---|
| **IEC** | Not specified. IEC 60364-5-52 covers selecting and erecting wiring systems (including mechanical stress, 522.8) but gives no conduit-fill table or waste figure. IEC 61386 is the conduit product standard. |
| **UK** | BS 7671:2018+A4:2026: no capacity tables (guidance only). IET On-Site Guide Appendix E: cable factor method; IET Guidance Note 1. Measurement: RICS NRM2 (2nd edition, 2021), net, waste in the rate. |
| **EU** | HD 60364-5-52 follows IEC: not specified. National rules may add a fill limit (France's NF C 15-100 is commonly cited for a one-third occupancy rule; check the current text). |
| **GCC** | Not specified in what I could verify. UAE, Qatar and Oman rules are BS-based, so the IET cable factor method is the usual practice. Check with the local authority and the project specification. |
| **US** | NEC 2023 Chapter 9 Table 1: 53 % / 31 % / 40 % fill; 360° of bends between pull points (352.26, 358.26). |
| **Bangladesh** | BNBC 2020 Part 8 includes wiring and conduit requirements. I haven't verified a fill table from the text; check the current edition. |

## In a KNX smart home

- **Three cable families, three take-offs.** Power, KNX bus and data run to different places. Measure them separately, even where they share a route.
- **Bus cable follows the topology.** Measure device to device in the order you'll wire it, not star-wired from the board. The KNX limits are 1000 m per line, 350 m from the power supply to any device, and 700 m between any two devices.
- **Separate conduit for SELV and mains** where the design keeps them apart, or a divided trunking. Size each one on its own cables.
- **DALI and blind motors add cores.** A blind needs a 4-core cable from the actuator; a DALI luminaire needs the bus pair as well as power, often in a 5-core. Count cores, not just cables, when you size conduit.
- **Spare draw wire.** I leave a pull string in every conduit to a smart device location. It costs almost nothing in the take-off and saves a wall later.

## Common mistakes

- Straight-line lengths scaled from the plan.
- Drops forgotten, or counted once on a loop-in-loop-out circuit.
- Riser height measured to the ceiling, not floor to floor.
- Waste added in the quantity and again by rounding to full drums.
- Conduit sized for a straight run that, on site, has three bends.
- Back boxes and draw-in boxes missing from the count.
- KNX bus measured without checking the 1000 m / 350 m / 700 m limits.
- No drawing revision on the take-off sheet.

## Designer's checklist

<ul class="check">
<li>Drawing revision noted at the top of the take-off.</li>
<li>Every circuit measured along its route, with drops and rises.</li>
<li>End allowance stated (board and device).</li>
<li>Storey heights taken floor to floor for risers.</li>
<li>Conduit sized from cable count, run length and bends.</li>
<li>Grouping checked separately from conduit fill.</li>
<li>KNX lines checked against the length limits.</li>
<li>Waste method written in one sentence: in the rate or in the quantity.</li>
<li>Pack rounding done last, on the purchase list only.</li>
</ul>

## How I handle this on a remote project

The take-off comes straight out of my per-floor drawings: every cable route is drawn, so the lengths are measured, not guessed. The BOQ lists net quantities, and the purchase list adds waste and rounds to the packs the local supplier stocks. The electrician gets the same drawings, so what's measured is what gets pulled.

Next step after the take-off is sizing each circuit: [size a breaker from the load current](/guides/electrical/size-circuit-breaker-from-load-current/), and for the PV side see [solar DC cable sizing](/guides/solar/solar-cable-h1z2z2-k-dc-cable-sizing/).
