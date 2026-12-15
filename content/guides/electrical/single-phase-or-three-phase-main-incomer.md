---
title: "Single-Phase or Three-Phase Supply for a Smart Home? How to Size the Main Incomer"
slug: "single-phase-or-three-phase-main-incomer"
date: 2026-12-15T09:00:00+06:00
lastmod: 2026-12-15
label: "main supply"
description: "When a home needs a three-phase supply, how to size the main incomer, and how to balance KNX loads across phases, with UK, EU, GCC and US rules."
image: "/social/2026-12-15-single-phase-or-three-phase-main-incomer/banner.jpg"
tags: ["three-phase supply", "single-phase supply", "main incomer", "main switch", "phase balancing", "neutral current", "EV charger", "heat pump", "BS 7671 462.1.201", "KNX load management"]
answer: "Stay **single-phase** when the maximum demand, including future loads, fits inside the supply your utility offers: **100 A at 230 V is 23 kVA**, 80 A is 18.4 kVA. Go **three-phase** when the demand is higher, when an appliance needs it (an 11 or 22 kW EV charger, a large heat pump or VRF unit, a lift), or when the utility requires it. Size the incomer from the **most heavily loaded phase**, not from the average: calculate the current per phase, add your growth margin, then pick the next standard rating that the incoming cable can carry."
takeaways:
  - "100 A single-phase = 23 kVA; 80 A = 18.4 kVA; 60 A = 13.8 kVA (230 V)."
  - "The same 100 A on three phases = 69 kVA. Three times the power, same size of line conductor."
  - "A 7.4 kW EV charger works on one phase. 11 kW and 22 kW chargers need three."
  - "The incomer follows the busiest phase. 60 / 35 / 34 A needs a bigger incomer than 48 / 42 / 39 A for the same total load."
  - "Never downsize the neutral by habit: third-harmonic currents from LED drivers and power supplies add up in it."
  - "On a TT supply the main switch must disconnect the neutral too: two-pole for single-phase, four-pole for three-phase."
  - "Try load management first. Letting KNX slow down the EV charger can avoid a supply upgrade."
faq:
  - q: "How do I know if my house has single-phase or three-phase?"
    a: "Look at the utility's service fuse or main breaker without opening anything. One line fuse and a two-pole main switch usually means single-phase. Three line fuses, or a three- or four-pole main switch, usually means three-phase. The meter label helps too: 230 V for single-phase, 3 × 230/400 V for three-phase. If you're not sure, ask the utility or an electrician."
  - q: "Is three-phase cheaper to run than single-phase?"
    a: "Not by itself. The meter counts kWh, and an appliance uses practically the same kWh either way. The benefit is capacity: bigger loads can run together. Connection and standing charges can be higher, so check your utility's tariff before you ask for an upgrade."
  - q: "Can I run normal single-phase appliances on a three-phase supply?"
    a: "Yes. Each ordinary circuit connects between one line and neutral at 230 V, exactly as in a single-phase house. The designer spreads the circuits over the three lines so that each carries a similar current."
  - q: "Do I need three-phase for an EV charger?"
    a: "Not for a 7.4 kW (32 A) charger in the UK. You need it for 11 kW (3 × 16 A) and 22 kW (3 × 32 A). In Germany, single-phase charging is limited to 20 A (4.6 kVA), so most wallboxes there are three-phase. Check the car as well: its on-board charger sets the real limit."
  - q: "What size should the main switch be?"
    a: "At least the rating of the protective device upstream, normally the utility's fuse, and at least the maximum demand of the busiest phase. In UK homes a 100 A main switch is common even behind an 80 A or 60 A service fuse, because the fuse limits the current."
  - q: "What happens if the neutral breaks in a three-phase house?"
    a: "The single-phase loads are left connected in series across 400 V. Lightly loaded phases see a voltage well above 230 V, up to the line-to-line voltage in the worst case, and electronics fail. That is why neutral terminals need correct torque, and why some designers add overvoltage protection (POP devices to EN 50550)."
  - q: "Can circuits on different phases be in the same room?"
    a: "It depends on the region. BS 7671 dropped its old one-phase-per-room rule for sockets in 1981. Abu Dhabi's wiring regulations require all socket-outlets in one room to be on the same phase, and Etihad WE has the same rule. I keep one phase per room anyway where I can, because it makes fault-finding easier."
sources:
  - "IEC 60364-1 (maximum demand and diversity). IEC 60364-4-43, 433.1 (Ib ≤ In ≤ Iz). IEC 60364-4-44, 442.3 (stress voltage after loss of the neutral in TN and TT systems). IEC 60364-5-52, 523.6, 524.2 and Annex E (neutral conductor and harmonic currents). Check the edition adopted for your project."
  - "BS 7671:2018+A4:2026, Regulations 311.1, 433.1.1, 462.1.201, 462.2 and 514.10.1. IET Wiring Matters, March 2023, [Isolation and switching for mechanical maintenance](https://electrical.theiet.org/wiring-matters/years/2023/94-march-2023/isolation-and-switching-for-mechanical-maintenance/) (written for A2:2022). IET Wiring Matters, July 2026, [Protective, isolation and switching devices explained](https://electrical.theiet.org/wiring-matters/years/2026/110-july-2026/protective-isolation-and-switching-devices-explained-electrical-safety-guide/) (Table 537.4 note 4: TT and IT systems, all live conductors)."
  - "IET Wiring Matters, May 2018, [Myth busters](https://electrical.theiet.org/wiring-matters/years/2018/70-may-2018/myth-busters/): the one-phase-per-room socket rule of the 14th Edition was removed in 1981."
  - "GTC, [Customer guidance for an electricity service connection](https://www.gtc-uk.co.uk/wp-content/uploads/2026/04/Customer-guidance-for-an-electricity-service-connection.pdf), GE-TGI-IG-0690: 100 A = 23 kVA, 80 A = 18.4 kVA, 60 A = 13.8 kVA; three-phase up to 69 kVA."
  - "National Grid Electricity Distribution, [Standardisation of fusing](https://nationalgrid.co.uk/downloads-view-reciteme/633928), policy effective 1 June 2023: 80 A fuses in domestic-style cut-outs; above 23 kVA, three-phase fused at 60 A per phase."
  - "UK Power Networks, [Fuse upgrade](https://www.ukpowernetworks.co.uk/electricity/fuse-upgrade). BEAMA, [Home Electrical Infrastructure of the Future](https://www.beama.org.uk/static/339cbb99-50df-4467-8ee5d0dd985f5322/HOME-ELECTRICAL-INFRASTRUCTURE-OF-THE-FUTURE.pdf) (2021)."
  - "Enedis, [NMO-RAC_001E v2](https://enedis.fr/media/3654/download) (24 March 2025), §3.1.1 and §4.1: 12 kVA single-phase, 36 kVA three-phase."
  - "VDE Verlag, [EV charging handbook extract](https://www.vde-verlag.de/buecher/leseprobe/9783800760572_PROBE_01.pdf), citing VDE-AR-N 4100:2018-11: single-phase charging limited to 20 A (4.6 kVA)."
  - "[DEWA Regulations for Electrical Installations, 2017](https://dewa.gov.ae/-/media/DEWA_Regulations_for_Electrical_Installations_2017_Edition.ashx): clause 1.2 (230/400 V ± 10 %, three-phase, four-wire), clause 4.2.7 (loads spread evenly over the phases)."
  - "Department of Energy Abu Dhabi, [Electricity Wiring Regulations 2020](https://www.doe.gov.ae/-/media/Project/DOE/Department-Of-Energy/Media-Center-Publications/EWR-2020-EN-V8-B-Online.pdf): clause 5.2.2 (main circuit-breaker MCCB or ACB), clause 7.1.11 (socket-outlets in one room on the same phase)."
  - "Etihad WE, Electricity Wiring Regulation (2020): clause 8.2 (metering categories), clause 9.1 (phase balance), clause 10.2 (socket-outlets in one room on the same phase)."
  - "NFPA 70 (NEC) 230.79(C) and IRC 2021 E3602.1: 100 A minimum, three-wire, for a one-family dwelling. NEC 310.12 (83 % rule, 100–400 A). Lawrence Berkeley National Laboratory, [200A Electric Service Guide for New Homes](https://homes.lbl.gov/sites/default/files/2026-02/LBNL_low_power_recommendations_for_builders_guide_20260205.pdf) (January 2026)."
  - "Fluke, [Installation harmonics](https://www.fluke.com/en-us/learn/blog/power-quality/installation-harmonics): high neutral currents in three-phase systems, even balanced ones."
---

## The decision in one picture

<figure class="dg"><svg viewBox="0 0 760 600" role="img" aria-label="Decision flowchart. Start with the maximum demand including future loads. Question one: does any appliance need three phases, such as an 11 or 22 kilowatt EV charger, a large heat pump or a lift? If yes, choose three-phase. Question two: is the demand above what the utility offers on one phase, for example 80 or 100 amps? If no, stay single-phase. If yes, question three, highlighted: can load management bring the peak down? If yes, stay single-phase with KNX load control. If no, choose three-phase and size the incomer from the busiest phase." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="600" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">Single-phase or three-phase?</text>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M225 132 V160"/><path d="M218 152 L225 160 L232 152"/>
<path d="M225 246 V280"/><path d="M218 272 L225 280 L232 272"/>
<path d="M225 366 V400"/><path d="M218 392 L225 400 L232 392"/>
<path d="M225 486 V520"/><path d="M218 512 L225 520 L232 512"/>
<path d="M410 203 H500"/><path d="M492 196 L500 203 L492 210"/>
<path d="M410 323 H500"/><path d="M492 316 L500 323 L492 330"/>
<path d="M410 443 H500"/><path d="M492 436 L500 443 L492 450"/>
</g>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="40" y="70" width="370" height="62" rx="12" fill="#9CC2FF"/>
<rect x="40" y="160" width="370" height="86" rx="12" fill="#fff"/>
<rect x="40" y="280" width="370" height="86" rx="12" fill="#fff"/>
<rect x="40" y="400" width="370" height="86" rx="12" fill="#FFB020"/>
<rect x="500" y="165" width="220" height="76" rx="12" fill="#9CC2FF"/>
<rect x="500" y="285" width="220" height="76" rx="12" fill="#fff"/>
<rect x="500" y="405" width="220" height="76" rx="12" fill="#fff"/>
</g>
<rect x="40" y="520" width="680" height="56" rx="12" fill="#0F1B2D"/>
<g fill="#0F1B2D" font-size="16">
<text x="60" y="97" font-weight="800">Maximum demand, in amps</text><text x="60" y="119" font-size="14">after diversity, future loads included</text>
<text x="60" y="190" font-weight="800">1  Does any load need three phases?</text><text x="60" y="213" font-size="14">11 / 22 kW EV charger, big heat pump,</text><text x="60" y="232" font-size="14">VRF, lift, or a utility rule</text>
<text x="60" y="310" font-weight="800">2  Is it above the one-phase limit?</text><text x="60" y="333" font-size="14">80 A = 18.4 kVA · 100 A = 23 kVA</text><text x="60" y="352" font-size="14">ask the utility which one you can get</text>
<text x="60" y="430" font-weight="800">3  Can load control cut the peak?</text><text x="60" y="453" font-size="14">slow the EV charger, delay the water</text><text x="60" y="472" font-size="14">heater while the oven and heat pump run</text>
<text x="520" y="198" font-weight="800">Three-phase</text><text x="520" y="221" font-size="14">balance the circuits</text>
<text x="520" y="318" font-weight="800">Single-phase</text><text x="520" y="341" font-size="14">two-pole main switch</text>
<text x="520" y="438" font-weight="800">Single-phase</text><text x="520" y="461" font-size="14">+ KNX load management</text>
</g>
<g fill="#0F1B2D" font-size="14" font-weight="800"><text x="440" y="193">Yes</text><text x="440" y="313">No</text><text x="440" y="433">Yes</text><text x="238" y="268">No</text><text x="238" y="388">Yes</text><text x="238" y="508">No</text></g>
<text x="380" y="554" fill="#FFB020" font-size="16" font-weight="800" text-anchor="middle">Three-phase: size the incomer from the busiest phase</text>
</svg><figcaption>Question 3 is the one most people skip. Controlling two or three loads often avoids a supply upgrade.</figcaption></figure>

## What the two supplies are

**Single-phase** brings one line conductor and a neutral into the house. Everything runs at 230 V between the two. Most homes in the UK have this.

**Three-phase** brings three lines and a neutral. Between any line and neutral you still get 230 V, so lights, sockets and the fridge don't change. Between two lines you get 400 V, which large motors, heat pumps and fast EV chargers use.

Think of it as three single-phase supplies that share one neutral. When the three lines carry equal currents, the currents cancel in the neutral. That is why the same size of cable delivers so much more power.

In the US and Canada the normal home supply is different: **120/240 V single-phase, three-wire** (often called split-phase). It has two lines, but it isn't a three-phase supply. Three-phase is rare in houses there.

## How much power each supply gives

| Supply | 60 A | 80 A | 100 A |
|---|---|---|---|
| 230 V single-phase | 13.8 kVA | 18.4 kVA | 23 kVA |
| 230/400 V three-phase | 41.4 kVA | 55.2 kVA | 69 kVA |
| 120/240 V split-phase (US) | 14.4 kVA | 19.2 kVA | 24 kVA |

These are the limits of the supply. The house must stay below them with everything that can realistically run together.

## How to size the main incomer

<div class="fx">1  MD per phase    from the load schedule, after diversity
2  Single-phase    Ib = MD ÷ (230 × PF)
   Three-phase     Ib = MD ÷ (√3 × 400 × PF)     only if balanced
3  Busiest phase   Ib,max = highest of L1, L2, L3
4  Growth          Ib,design = Ib,max × margin    (I use 1.2 to 1.25)
5  Incomer         Ib,design ≤ In ≤ Iz of the incoming cable</div>

The growth margin is my design habit, not a code value. Step 5 is the normal rule from [breaker sizing](/guides/electrical/size-circuit-breaker-from-load-current/). Before you order, also check three things:

- **Upstream device.** In many countries the utility's fuse already protects the incomer. The main switch must be rated for at least that fuse.
- **Fault level.** The incomer sees the highest fault current in the house. See [breaking capacity](/guides/electrical/breaking-capacity-ka-home-consumer-unit/).
- **Number of poles.** See the next section.

### How many poles?

| Supply | Main switch |
|---|---|
| Single-phase, any earthing system | Two-pole: line and neutral together |
| Three-phase, TN | Three-pole with a solid neutral link is normally accepted under BS 7671; four-pole is also used |
| Three-phase, TT | Four-pole, because isolation must include the neutral |
| Three-phase with a generator or backup inverter | Four-pole changeover, so the two sources never share a neutral |

BS 7671 Regulation 462.1.201 asks for a **linked** main switch as near as practicable to the origin. "Linked" means all poles move together. Local rules can be stricter, so check them.

### Balance matters more than the average

Here is the same 129 A of load, shared out in two ways:

| | L1 | L2 | L3 | N | Busiest |
|---|---|---|---|---|---|
| Good | 48 A | 42 A | 39 A | 8 A | 48 A |
| Poor | 60 A | 35 A | 34 A | 26 A | 60 A |

<div class="fx">IN = √(L1² + L2² + L3² − L1·L2 − L2·L3 − L3·L1)      same power factor on each phase</div>

With a 25 % margin, the good split needs 60 A, so a 63 A incomer works. The poor split needs 75 A, so you would buy 80 A for the same house.

**That is how I calculated the neutral column (N), but the formula ignores harmonics.** LED drivers, computers and other electronic supplies draw third-harmonic current. On three phases those currents add in the neutral instead of cancelling. IEC 60364-5-52 covers this in Annex E: once the third harmonic passes about 33 % of the line current, the neutral carries more than the lines. In homes I keep the neutral the same size as the lines.

## Worked examples

### 1. Two-bedroom apartment, UK

The load schedule gives 32 A after diversity: lighting, sockets, an induction hob and a washing machine, with gas heating.

<div class="fx">Ib = 32 A          32 × 1.25 = 40 A
Existing 60 A service fuse → enough
Main switch: 100 A two-pole (the service fuse limits the current)</div>

Single-phase, with no upgrade.

### 2. Two-storey house, UK, heat pump and EV charger

<div class="fx">Base house after diversity        35 A
Heat pump, 3 kW electrical        13 A
EV charger, 7.4 kW                32 A
                        Total     80 A = 18.4 kVA</div>

That is exactly the limit of an 80 A service fuse, with nothing in reserve. There are two ways out:

- **Load management.** Cap the house at 60 A. When the base load and the heat pump draw 48 A, the charger drops to 12 A. Overnight, when the base load falls, it goes back to 32 A.
- **Three-phase.** National Grid's policy for homes above 23 kVA is a three-phase supply fused at 60 A per phase. Splitting the same loads as L1 35 A, L2 27 A, L3 18 A leaves plenty of room.

I'd start with load management. I'd choose three-phase if the owners plan a second EV, a hot tub or a large solar system.

### 3. 650 m² villa, Abu Dhabi

Maximum demand is 36 kW at PF 0.9, from the [floor-area estimate](/guides/electrical/load-estimate-by-floor-area-w-per-m2/).

<div class="fx">On one phase     36 000 ÷ (230 × 0.9)        = 174 A   not practical
On three phases  36 000 ÷ (√3 × 400 × 0.9)   = 57.7 A per phase, if balanced
Busiest phase 10 % above the average        = 63.5 A
With 25 % growth                            = 79.4 A
Incomer: 80 A would have no reserve → 100 A MCCB</div>

Abu Dhabi's regulations ask for an MCCB or ACB as the main circuit-breaker at the connection point. The AC units are the largest loads here, so they go on the phases first and everything else fills the gaps.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 60364 gives the method: maximum demand, Ib ≤ In ≤ Iz, and neutral sizing with harmonics. It sets no kW limit for single-phase supplies; the utility does. |
| **UK** | BS 7671:2018+A4:2026, 311.1, 433.1.1, 462.1.201. Single-phase up to 100 A (23 kVA), depending on the network operator. National Grid fits 80 A fuses as standard since June 2023 and gives three-phase at 60 A per phase above 23 kVA. |
| **EU** | Varies by country. France (Enedis): 12 kVA single-phase or 36 kVA three-phase for homes. Germany: the network is generally three-phase, and single-phase EV charging is limited to 4.6 kVA (VDE-AR-N 4100). |
| **GCC** | Dubai: 230/400 V; loads spread evenly over the phases (DEWA 2017, 4.2.7). I found no published kW threshold, so confirm it with DEWA. Abu Dhabi: main breaker MCCB or ACB (5.2.2); sockets in one room on the same phase (7.1.11). Etihad WE: single-phase metering below 12 kW installed load, three-phase from 12 to 90 kW (8.2); confirm the current edition. Qatar, Saudi Arabia, Oman: check with the local authority. |
| **US** | 120/240 V single-phase, three-wire. Minimum 100 A for a one-family dwelling (NEC 230.79(C)); 200 A is the common size for new homes. NEC 310.12 allows service conductors at 83 % of the rating from 100 to 400 A. |
| **Bangladesh** | 230/400 V. I have no verified published kW threshold for three-phase; ask DESCO, DPDC or your Palli Bidyut Samity. Net-metered solar needs a three-phase connection (SREDA 2018). |

## In a KNX smart home

- **Meter every phase.** Put a KNX three-phase energy meter on the incomer. One total figure hides an overloaded phase.
- **Manage the load by phase.** If L1 is close to its limit, switching off a water heater on L3 does nothing. Group the logic by line.
- **Check the actuators.** Some multi-channel switch actuators allow different phases on neighbouring channels, and some don't. The datasheet says which. If the channels share one supply terminal, they're all on one phase.
- **Use the EV charger as the flexible load.** Most smart chargers accept a current limit over Modbus or OCPP. A KNX gateway can send that limit from the incomer meter.
- **Spread the lighting.** Put the lighting of each floor on more than one phase, so a lost phase doesn't leave the whole house dark. Keep the KNX power supply and network on the backup circuit.
- **Match the backup.** A single-phase backup inverter in a three-phase house feeds only what you connect to it. See [grid-tie vs hybrid](/guides/solar/grid-tie-vs-hybrid-solar-layout/).

## Common mistakes

- Dividing the total demand by three and assuming the phases will balance themselves.
- Putting the EV charger, the water heater and the oven on the same line.
- Asking for a three-phase upgrade without checking load management.
- Using a three-pole main switch on a TT supply.
- Treating a US 120/240 V supply as two phases of a three-phase system.
- Reducing the neutral in a house full of LED drivers.
- Leaving both the utility application and the incomer until the board is already ordered.

## Designer's checklist

<ul class="check">
<li>Maximum demand calculated, with the future EV charger, heat pump and solar listed.</li>
<li>The utility's single-phase limit and three-phase offer confirmed in writing.</li>
<li>Every load above 3 kW assigned to a named phase.</li>
<li>Current per phase shown on the load schedule; busiest phase identified.</li>
<li>Incomer rating, poles and breaking capacity chosen; earthing system noted.</li>
<li>Neutral the same size as the lines, unless a calculation says otherwise.</li>
<li>Room-by-room phase rule checked for the region.</li>
<li>KNX meter on the incomer, with load-control logic per phase.</li>
</ul>

## How I handle this on a remote project

The phase decision belongs in the master blueprint, because it fixes the utility application, the main board and the cable route. My load schedule shows L1, L2 and L3 side by side, and the board drawings name the phase of every circuit. During commissioning I read the KNX meter with the real loads running and move circuits if one phase is doing too much work.
