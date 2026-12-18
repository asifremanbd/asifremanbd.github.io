---
title: "Where to Put a Home Battery, and How to Store One: Location Rules and Self-Discharge"
slug: "battery-storage-self-discharge-where-to-put-home-battery"
date: 2026-12-18T09:01:00+06:00
lastmod: 2026-12-18
label: "battery location"
description: "Where a home battery may go (UK PAS 63100, US IRC R328), how fast lead-acid and LiFePO4 self-discharge, and how to store a battery without killing it."
image: "/social/2026-12-18-battery-storage-self-discharge-where-to-put-home-battery/banner.jpg"
tags: ["home battery location", "PAS 63100", "battery in loft", "battery in garage", "IRC R328", "NFPA 855", "battery self-discharge", "LiFePO4 storage", "AGM self-discharge", "BS 7671 Chapter 57"]
answer: "Put a home battery **outdoors or in a garage, utility room or plant room**, never in a bedroom, an escape route, a loft or a cupboard that opens into a bedroom. That's the line drawn by the UK's PAS 63100:2024 and, in similar words, by the US IRC R328. Keep it **cool and dry**: self-discharge is under **2 % a month at 20 °C** for good AGM and gel and up to **3 % a month at 25 °C** for LiFePO4, and it roughly **doubles for every 10 °C** warmer. Store lead-acid **full**; store lithium at the level its manual gives, and **disconnect** it."
takeaways:
  - "Best places: outdoors, a garage or a utility/plant room. Never a bedroom, escape route or loft."
  - "UK: PAS 63100:2024 sets the location rules; 20 kWh max in one enclosure."
  - "US: IRC R328 / NFPA 855: 20 kWh per unit, 40 kWh in utility spaces, 80 kWh in garages and outdoors."
  - "Outdoor batteries: at least 1 m (UK) or 3 ft (US) from doors and windows into the home."
  - "Self-discharge doubles about every 10 °C. A hot cupboard drains and ages a battery."
  - "Store lead-acid at 100 %. It sulphates whenever it sits below full."
  - "Store lithium at the manual's storage level, switched off, and don't charge it below +5 °C (most LFP)."
faq:
  - q: "Can I put a home battery in the loft?"
    a: "Not in the UK under PAS 63100:2024: voids, roof spaces and lofts are on its list of places to avoid. Lofts are also hot in summer, hard to reach and far from an escape route. The US IRC doesn't list lofts as a permitted location either."
  - q: "Can a battery go in a garage?"
    a: "Usually yes, and it's one of the preferred places. In the UK, an attached or integral garage should be fire-separated from the house (REI 30 is the figure quoted from PAS 63100 and NHBC). Protect the battery from vehicle impact with a bollard or by mounting position. In the US, the IRC allows up to 80 kWh in a garage, separated from the living space by gypsum board."
  - q: "Can a battery go under the stairs?"
    a: "In most homes the stairs are the escape route, and PAS 63100 says not to install a battery in an escape route. A cupboard under the stairs that opens onto the hall is part of that route in practice. I don't use it."
  - q: "How fast does a battery lose charge in storage?"
    a: "Good AGM and gel: under 2 % a month at 20 °C (Victron). LiFePO4: up to 2–3 % a month at 25 °C (Victron Lithium NG datasheet, which gives both figures). Flooded lead-acid is higher. Every 10 °C warmer roughly doubles the rate."
  - q: "What charge level should I store a lithium battery at?"
    a: "The level the manufacturer gives. Some sources say 50 %, but Victron, for example, says to follow the manual rather than a general rule. Then switch the battery off or disconnect it: a small standing load, like a monitor or inverter in standby, can empty it in weeks."
  - q: "Does a home battery need a smoke alarm?"
    a: "PAS 63100 asks for visual and audible warnings of a battery fault. Separately, the room should be covered by the home's fire alarm system. In the US, R328 also calls for a smoke or heat alarm where the battery is installed in a dwelling or attached garage; check the edition adopted locally."
  - q: "What temperature should a battery room be?"
    a: "Within the datasheet range, and as cool as is practical. Victron's LFP batteries charge between +5 °C and +50 °C and discharge between −20 °C and +50 °C. For lead-acid, 20–25 °C is the usual rating temperature: life drops in heat."
sources:
  - "BSI, PAS 63100:2024 Electrical installations: Protection against fire of battery energy storage systems for use in dwellings. Specification. Read through [Tesla's clause-by-clause commentary](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/General/Compliance/PAS63100-2024andTeslaPowerwallSafety/en/GUID-1EEEC905-EB2C-4EB6-B1DC-B2F16C2D4D74.html) (6.1 20 kWh per enclosure, 6.5 outdoors where practicable and REI 30 separation indoors, 6.5.3 vents 1 m from doors and windows, 5.2 warnings, 6.6 IK ratings) and [batterydesign.net's summary](https://www.batterydesign.net/legislation-rules-and-regulations/pas-631002024/) of prohibited locations. The PAS text itself was not read."
  - "IET, BS 7671:2018+A4:2026, Chapter 57 (stationary secondary batteries), with PAS 63100 for dwellings."
  - "IEC 62485-5 (lithium-ion stationary battery installations), IEC 62485-2 (stationary lead-acid installations), IEC 62933-5-2 (safety of electrochemical energy storage systems). Titles and scope only."
  - "UL, [ESS separation and maximum quantities, residential requirements](https://code-authorities.ul.com/wp-content/uploads/sites/46/2021/08/ESS-Separation-Max-Quantities-2021-Residential-Requirements-002_TLrev_08272021-002.pdf) (2021 IRC R328, NFPA 855 Chapter 15): UL 9540, 3 ft spacing, 20 kWh per unit, 40/80 kWh aggregate."
  - "IAEI Magazine, D. Smith, [Energy storage systems installed at dwellings](https://iaeimagazine.org/issue/winter-2024-issue/energy-storage-systems-ess-installed-at-dwellings/), Winter 2024: IRC R328.4 permitted locations, 3 ft from doors and windows, habitable space only with UL 9540A cell-level test."
  - "Victron Energy, [How to store RV batteries for winter](https://www.victronenergy.com/knowledge-articles/2026/11/26/how-to-store-rv-batteries-winter), 26 November 2026: AGM/gel self-discharge, doubling per 10 °C, storage advice."
  - "Victron Energy, [Lithium NG battery datasheet](https://www.victronenergy.com/upload/documents/Datasheet-Lithium-NG-batteries-12%2C8V-25%2C6V-51%2C2V-EN-.pdf): self-discharge 2 % / ≤ 3 % per month at 25 °C, charge +5 to +50 °C, discharge −20 to +50 °C, storage −45 to +70 °C."
  - "Victron Energy, [Lithium Battery Smart manual, section 5](https://www.victronenergy.com/media/pg/Lithium_Battery_Smart/en/operation.html): 10 mA residual current can damage a discharged 200 Ah battery in 8 days; capacity −20 % at 0 °C."
  - "Victron Energy, [Telecom AGM batteries](https://www.victronenergy.com/batteries/telecom-batteries): self-discharge under 2 % per month at 20 °C, doubling per 10 °C."
---

## The picture: good, careful and forbidden places

<figure class="dg"><svg viewBox="0 0 760 640" role="img" aria-label="Floor plan of a two-storey home with battery locations marked. Good: outdoors on a wall at least 1 metre from doors and windows, a garage separated from the house, a utility or plant room. Avoid: bedrooms, the hall and stairs which are the escape route, a cupboard opening into a bedroom, the loft. Below: self-discharge roughly doubles every 10 degrees: about 2 percent a month at 20 degrees, 4 percent at 30 and 8 percent at 40." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="640" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">Where the battery can go</text>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round">
<path d="M150 150 L350 70 L550 150 Z" fill="#fff"/>
<rect x="150" y="150" width="400" height="120" fill="#fff"/>
<rect x="150" y="270" width="400" height="120" fill="#fff"/>
<rect x="550" y="270" width="150" height="120" fill="#9CC2FF"/>
<path d="M350 150 V270 M350 270 V390 M260 270 V390 M450 270 V390"/>
</g>
<g fill="#0F1B2D" font-size="14" font-weight="700" text-anchor="middle">
<text x="350" y="128">Loft</text>
<text x="250" y="216">Bedroom</text><text x="450" y="216">Bedroom</text>
<text x="205" y="336">Living</text>
<text x="305" y="328">Hall +</text><text x="305" y="346">stairs</text>
<text x="400" y="336">Kitchen</text>
<text x="500" y="328">Utility /</text><text x="500" y="346">plant</text>
<text x="625" y="336">Garage</text>
<text x="80" y="300">Outside</text><text x="80" y="318">wall</text>
</g>
<g stroke="#0F1B2D" stroke-width="3">
<circle cx="500" cy="372" r="11" fill="#FFB020"/><circle cx="625" cy="364" r="11" fill="#FFB020"/><circle cx="80" cy="350" r="11" fill="#FFB020"/>
</g>
<g stroke="#0F1B2D" stroke-width="4" stroke-linecap="round">
<path d="M340 100 L360 116 M360 100 L340 116"/>
<path d="M240 226 L260 242 M260 226 L240 242"/><path d="M440 226 L460 242 M460 226 L440 242"/>
<path d="M295 356 L315 372 M315 356 L295 372"/>
</g>
<path d="M98 350 H140" stroke="#0F1B2D" stroke-width="2" stroke-dasharray="5 5"/>
<text x="36" y="384" fill="#0F1B2D" font-size="12">≥ 1 m from doors,</text><text x="36" y="400" fill="#0F1B2D" font-size="12">windows, vents</text>
<g font-size="14" fill="#0F1B2D"><circle cx="560" cy="88" r="9" fill="#FFB020" stroke="#0F1B2D" stroke-width="3"/><text x="578" y="93" font-weight="700">Good place</text>
<path d="M552 112 L568 128 M568 112 L552 128" stroke="#0F1B2D" stroke-width="4" stroke-linecap="round"/><text x="578" y="125" font-weight="700">Not allowed</text></g>
<text x="40" y="460" fill="#0F1B2D" font-size="20" font-weight="800">Self-discharge doubles about every 10 °C</text>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="160" y="482" width="70" height="26" rx="6" fill="#9CC2FF"/>
<rect x="160" y="522" width="140" height="26" rx="6" fill="#9CC2FF"/>
<rect x="160" y="562" width="280" height="26" rx="6" fill="#FFB020"/>
</g>
<g fill="#0F1B2D" font-size="15" font-weight="700"><text x="40" y="501">20 °C</text><text x="40" y="541">30 °C</text><text x="40" y="581">40 °C</text>
<text x="242" y="501">≈ 2 % / month</text><text x="312" y="541">≈ 4 % / month</text><text x="452" y="581">≈ 8 % / month</text></g>
<text x="40" y="620" fill="#0F1B2D" font-size="13">AGM/gel example from Victron's 20 °C figure and doubling rule. Check your datasheet.</text>
</svg><figcaption>The yellow places are where I put batteries. A hot cupboard costs you twice: faster self-discharge and shorter life.</figcaption></figure>

## The concept: two different questions

**Where can it go?** is a fire-safety question. A lithium battery that fails can release flammable gas and burn for a long time. The rules don't ask you to make that impossible. They ask that it doesn't happen where people sleep, or between them and the front door.

**How should it be kept?** is a battery-health question. Every battery loses charge slowly when nothing is connected (self-discharge), and heat speeds that up. Lead-acid is damaged by sitting partly empty; lithium is damaged by being run flat by a small standing load. Both age faster when warm.

For a homeowner, the short version: outdoors, garage or utility room; cool; and never "in the loft, out of the way".

For an electrician: the location is now a design item with a document behind it (PAS 63100 in the UK, R328 in the US), not a question of where there's wall space.

## How to decide the location

<pre class="fx">1. Is outdoors practical (wall, shade, IP rating ok)?   → yes: outdoors
2. Garage or detached outbuilding available?          → fire-separate, protect from cars
3. Utility / plant room, not opening into a bedroom?  → yes: ok, ventilated
4. Anything else (bedroom, hall, stairs, loft, cellar
   with no outside access, cupboard off a bedroom)    → no</pre>

Then check four things in the chosen spot:

- **Temperature:** within the datasheet range, out of direct sun, not next to a boiler.
- **Distance:** at least 1 m from doors, windows and vents into the home (UK, for outdoor units and vent ports); 3 ft in the US. Also 2 m from stored fuel or flammable materials (UK list).
- **Capacity:** 20 kWh in one enclosure (PAS 63100 6.1); in the US, 20 kWh per unit and 40 or 80 kWh in total depending on the location.
- **Access:** the battery isolator, the inverter and the cable route all need to be reachable without moving the family's storage.

## How fast it drains in storage

<div style="overflow-x:auto">

| Chemistry | Self-discharge (manufacturer) | Store at | Watch out for |
|---|---|---|---|
| AGM, gel | Under 2 % / month at 20 °C (Victron) | 100 % | Sulphation below full charge |
| Flooded lead-acid | Higher than AGM/gel; check the datasheet | 100 % | Water loss and sulphation |
| LiFePO4 | 2–3 % / month at 25 °C (Victron NG datasheet gives both) | Manual's storage level, then off | Standing loads, charging below +5 °C |
| Nickel-iron | 1 % / day (Iron Edison datasheet) | As the manual says | Needs regular charging |

</div>

The doubling rule matters in hot climates. An AGM battery in a 40 °C garage in Dubai loses charge about four times faster than at 20 °C. It also ages faster on float.

### The hidden killer: standing loads

Self-discharge is small. A standby load isn't. Victron's manual gives the example: a residual current of only **10 mA** can damage a 200 Ah lithium battery if the system is left discharged for more than **8 days**. That's a monitor, a router or an inverter in standby. When a home is empty for months, switch the battery off at its own switch, or disconnect it, after charging it to the storage level.

## Worked examples

### 1. Apartment: no garage, no outside wall

A 5 kWh LiFePO4 battery in a third-floor flat. The options are the hall cupboard (escape route: no), the bedroom (no), the balcony (outdoors: possibly, if the battery is rated for it, shaded, and 1 m from the balcony door) or the utility cupboard off the kitchen. The kitchen utility cupboard, ventilated and with a smoke alarm covering it, is usually the answer. If none of these work, the honest answer is that this flat may not be the place for a battery, or needs a building-control conversation first.

### 2. Two-storey house: garage it is

A 13.5 kWh battery. The integral garage shares a wall with the living room. Under the UK guidance, that wall and ceiling should give 30 minutes' fire resistance (REI 30). Mount the battery where a car can't hit it, or fit a bollard (PAS 63100 asks for impact ratings in garages and driveways). Cable to the board through a fire-stopped penetration.

### 3. Villa in a hot climate: shade and a cool room

A 20 kWh battery for a villa in the Gulf. Outdoors in direct sun the enclosure will exceed many datasheets' 45–50 °C limits in summer. The better place is an air-conditioned plant room at ground level with outside access, or a shaded, ventilated external enclosure. Two 10 kWh units side by side? In the UK, each enclosure must stay within 20 kWh; in the US they must be 3 ft apart unless the manufacturer's UL 9540A test allows less.

### 4. Storing a spare AGM battery for 6 months at 30 °C

<pre class="fx">Rate at 30 °C ≈ 2 % × 2 = 4 % per month
6 months     ≈ 24 % lost → about 76 % left</pre>

That's well below "full", and lead-acid sulphates whenever it sits below full. Top it up every couple of months, or keep it on a proper float charger.

## Regional rules

| Region | Location rules for home batteries |
|---|---|
| **IEC** | IEC 62485-2 (lead-acid) and IEC 62485-5 (lithium-ion) cover safe installation of stationary batteries: ventilation, access, protection. IEC 62933-5-2 covers system safety. No list of forbidden rooms in a dwelling: not specified. |
| **UK** | BS 7671:2018+A4:2026 Chapter 57 (stationary batteries) and PAS 63100:2024 for dwellings: not in sleeping rooms, escape routes, lofts/roof voids, cupboards opening into bedrooms, or cellars without outside access; 20 kWh per enclosure; REI 30 separation indoors; outdoors where practicable; 1 m from openings. |
| **EU** | National rules. Germany uses VDE-AR-E 2510-2 for stationary storage connected to the LV grid. No EU-wide location list verified. Check with the local authority. |
| **GCC** | Not specified in what I could verify for homes. Use the utility's approved-equipment list (e.g. DEWA's DRRG standards in Dubai) and civil defence rules; check with the local authority. |
| **US** | IRC 2021 R328 and NFPA 855 Chapter 15: UL 9540 listing; 20 kWh per unit; 40 kWh aggregate in utility closets, basements and storage spaces (not opening into a bedroom); 80 kWh in garages, on exterior walls and outdoors; 3 ft between units and from doors and windows; NEC 2023 Article 706 for the wiring. |
| **Bangladesh** | BNBC 2020: not specified for home batteries. Use a ventilated utility space, never a bedroom. |

## In a KNX smart home

- **Monitor the room, not just the battery.** A KNX temperature sensor in the battery room, with an alarm above the datasheet limit, costs little. Combine it with a heat or smoke detector on the fire alarm.
- **Read the BMS into KNX.** Most hybrid inverters and LFP batteries publish SoC, temperature and alarms over Modbus. A KNX–Modbus gateway brings them to the touch panel and the phone app.
- **Ventilation control.** In a plant room, let KNX switch the extract fan on temperature and on battery alarm.
- **Holiday mode.** A "long absence" scene can switch off non-essential standby loads so they don't drain the battery while you're away.

## Common mistakes

- Battery in the loft "because it's out of the way".
- Battery in the understairs cupboard, in the escape route.
- Outdoor battery in full sun on a south or west wall.
- Two units stacked beyond the per-enclosure limit.
- No fire separation between an integral garage and the house.
- Lead-acid stored half-charged for the winter.
- Lithium left connected to a standby load in an empty house.
- Charging LFP in a cold garage below the datasheet's minimum charge temperature.

## Designer's checklist

<ul class="check">
<li>Location checked against PAS 63100 (UK) or R328 / NFPA 855 (US).</li>
<li>Not in a bedroom, escape route, loft, or cupboard off a bedroom.</li>
<li>Temperature range of the room vs the datasheet, summer and winter.</li>
<li>Distance to doors, windows and vents checked.</li>
<li>kWh per enclosure and in total within the limit.</li>
<li>Fire separation and fire-stopping at cable entries.</li>
<li>Impact protection in garages and driveways.</li>
<li>Fault warning and alarm coverage in the battery room.</li>
<li>Storage and long-absence procedure written in the handover notes.</li>
</ul>

## How I handle this on a remote project

The battery location is fixed in the master blueprint, before the board positions, because it decides the cable route and the fire-stopping. The per-floor drawings show the battery, its clearances and the fire-separated wall, so the electrician doesn't improvise. During commissioning I set up the BMS alarms in KNX and check the room temperature trend for the first weeks.

Related: [how big the battery should be](/guides/solar/how-to-size-home-battery-backup-hours/), [DoD, SoC and cycle life](/guides/solar/dod-soc-battery-cycle-life/), and [low-voltage cut-off and SoC limits](/guides/solar/battery-low-voltage-cut-off-soc-limits/).
