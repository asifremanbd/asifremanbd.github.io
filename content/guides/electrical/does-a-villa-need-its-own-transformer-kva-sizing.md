---
title: "Does a Villa Need Its Own Transformer? LV Supply vs a Dedicated Substation, and kVA Sizing Basics"
slug: "does-a-villa-need-its-own-transformer-kva-sizing"
date: 2026-12-20T09:02:00+06:00
lastmod: 2026-12-20
label: "villa transformer"
description: "When a large home moves from a normal LV supply to its own substation (UK, France, Dubai, US), and how to size the kVA, full-load current and fault level."
image: "/social/2026-12-20-does-a-villa-need-its-own-transformer-kva-sizing/banner.jpg"
tags: ["villa transformer", "dedicated substation", "kVA sizing", "transformer full load current", "transformer fault level", "percentage impedance", "DEWA substation", "LV supply limit", "Dyn11", "maximum demand"]
answer: "Usually not. Most homes, including big villas, take a **low-voltage supply** from a transformer the utility owns and shares. A home gets its own substation when its load is beyond what the local LV network can carry: **DEWA (Dubai)** requires space for a substation on the plot when the connected load exceeds **400 kW**, **Enedis (France)** connects up to **250 kVA** on LV and above that at medium voltage, and in the UK and US the network operator decides case by case. The utility normally owns the transformer; you provide the room or land. To size it: **kVA = maximum demand (kW) ÷ power factor**, plus growth, rounded up to a standard rating."
takeaways:
  - "Most villas don't own a transformer: the utility supplies 230/400 V (or 120/240 V) from its own."
  - "DEWA 2017 cl. 3.1.4: connected load above 400 kW needs a substation space on the plot."
  - "France (Enedis): LV up to 36 kVA standard, LV up to 250 kVA, medium voltage above."
  - "UK: single-phase up to 100 A (about 23 kVA), three-phase small connections up to 69 kVA."
  - "kVA = kW ÷ power factor. The 1.8 A/kW shortcut at 400 V assumes pf 0.8."
  - "Full-load current = kVA × 1000 / (√3 × V). Fault level ≈ FLA × 100 / %Z."
  - "A 400 kVA, 4 % transformer gives about 13.7 kA at its LV terminals: size your breakers for it."
faq:
  - q: "At what load does a house need its own transformer?"
    a: "There's no single number. In Dubai, DEWA's 2017 regulations ask for a substation on the plot above 400 kW connected load, and sometimes below. In France, Enedis connects up to 250 kVA on low voltage. In the UK and US, the network operator decides from the capacity of the local network; UK Power Networks' standard LV service goes up to 100 A, and Dominion Energy (US) asks to be consulted above 400 A single-phase."
  - q: "Who owns the transformer for a villa?"
    a: "Normally the utility. UK operators ask the customer for the substation site, often transferred for a nominal £1, and accommodation at no cost to them. DEWA asks for the substation space within the building or plot. You pay for the room or kiosk base and the connection; the utility owns and maintains the transformer."
  - q: "How do I convert kW to kVA for a transformer?"
    a: "Divide by the power factor: kVA = kW ÷ pf. A 200 kW maximum demand at pf 0.9 needs about 222 kVA before any growth margin. The common shortcut of 1.8 A per kW at 400 V is the same thing with pf 0.8 built in."
  - q: "What are standard transformer sizes?"
    a: "Common distribution ratings at 400 V include 100, 160, 200, 250, 315, 400, 500, 630, 800 and 1000 kVA (Schneider Electrical Installation Guide). Utilities each have their own preferred list, so ask which sizes they stock."
  - q: "Why does the transformer's %Z matter to the house?"
    a: "It sets the short-circuit current at the main board. A lower %Z means a higher fault level. A 400 kVA, 4 % unit can deliver about 13.7 kA at its terminals, so a main breaker rated 10 kA would be under-rated. Ask the utility for the fault level at your point of supply."
  - q: "What does Dyn11 mean on a transformer nameplate?"
    a: "D = delta-connected high-voltage winding, y = star-connected low-voltage winding, n = the LV neutral is brought out, and 11 = the LV voltage is shifted by 11 × 30° = 330° lagging, which is the same as 30° leading. It's the usual vector group for 11 kV/400 V distribution transformers feeding homes."
  - q: "Oil or dry-type for a transformer inside a building?"
    a: "Inside a building, cast-resin dry-type units are usually preferred because they're far less flammable; Schneider notes they're tested to IEC 60076-11 for fire class F1 and can go indoors without special fire precautions. Oil-filled units go in outdoor kiosks or rooms built for them. The utility's specification decides."
sources:
  - "DEWA, [Regulations for Electrical Installations, 2017 edition](https://dewa.gov.ae/-/media/DEWA_Regulations_for_Electrical_Installations_2017_Edition.ashx): 1.2 supply 230/400 V; 3.1.4 substation provision above 400 kW connected load (and sometimes below); 3.3.8 CT metering from 160 A; 4.7.2 demand examples."
  - "CRE / Enedis, [Barème de raccordement Enedis, annexe](https://www.cre.fr/fileadmin/Documents/Deliberations/2026/260728_2026-160_Bareme_de_raccordement_Enedis_Annexe.pdf), 2026: §5.2 LV up to 36 kVA, §6 LV above 36 kVA, §7.3 LV up to 250 kVA, HTA above."
  - "UK Power Networks, [EDS 08-2101 LV customer supplies up to 100 A](https://www.electricalsafetyfirst.org.uk/media/jyrlrrir/eds-08-2101-lv-customer-supplies-up-to-100a_08-12-25.pdf): 100 A (69 kVA) scope, 100 A cut-out, 60/80 A fuse options."
  - "SSEN, [Site readiness guide, small connections](https://www.ssen.co.uk/globalassets/our-services/connect-1-4/site-readiness-guide-small-connections-1120-3.pdf): single phase up to 23 kVA, split phase 46 kVA, three phase 69 kVA."
  - "UK Power Networks, [Land rights required from you](https://library.ukpowernetworks.co.uk/library/en/Connectionsquotations/Customerresponsibilities/3.20-land-rights-required-from-you.html/) and [Projects requiring a substation](https://ukpowernetworks.co.uk/new-electricity-connections/connect-a-commercial-project/projects-requiring-a-substation)."
  - "Dominion Energy, [Information and requirements for electric service (Blue Book)](https://www.dominionenergy.com/-/media/content/start-stop-service/new-construction/pdfs/global/information-and-requirements-for-electric-service-blue-book.pdf): 120/240 V single-phase, 320 A (400 A max) overhead, consult above 400 A. [Residential customer equipment guide](https://www.dominionenergy.com/-/media/content/start-stop-service/new-construction/pdfs/global/residential-customer-equipment-guide.pdf): shared transformers via pedestals."
  - "VDE FNN, [VDE-AR-N 4110 medium-voltage technical connection rules](https://www.vde.com/de/fnn/themen/tar/tar-mittelspannung-vde-ar-n-4110): new edition in force 1 January 2027."
  - "Schneider Electric, Electrical Installation Guide: [Isc at the secondary terminals of a MV/LV transformer](https://www.electrical-installation.org/enwiki/Short-circuit_current_at_the_secondary_terminals_of_a_MV/LV_distribution_transformer) (In and Isc formulas, 400 kVA example) and [3-phase Isc within an LV installation](https://www.electrical-installation.org/enwiki/3-phase_short-circuit_current_(Isc)_at_any_point_within_a_LV_installation) (Fig. G37 ratings and Usc 4 % / 6 %)."
  - "Schneider Electric, [Fire-resistant cast resin transformers](https://blog.se.com/buildings/building-management/2018/07/31/fire-resistant-cast-resin-transformers-offer-multiple-safety-benefits/): IEC 60076-11 F1 fire class for indoor use."
  - "Wikipedia, [Vector group](https://en.wikipedia.org/wiki/Vector_group) (IEC 60076-1 notation, clock numbers of 30°)."
---

## The picture: LV supply or your own substation?

<figure class="dg"><svg viewBox="0 0 760 640" role="img" aria-label="Decision flowchart. Start: estimate maximum demand and connected load. Ask the utility what the local LV network can supply. If within the LV limit, the home takes an LV supply from the utility's shared transformer; examples UK up to 100 A single-phase or 69 kVA three-phase, France up to 250 kVA, US typically 200, 320 or 400 A. If beyond, highlighted, a dedicated substation: the utility owns the transformer and you provide the room or land; example DEWA above 400 kW connected load. Then size the transformer: kVA equals kilowatts divided by power factor plus growth, round up to a standard size, full load current equals kVA times 1000 over root 3 times V, fault level approximately full load current times 100 over percent impedance." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="640" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">Does the villa need its own transformer?</text>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="190" y="70" width="380" height="56" rx="28" fill="#9CC2FF"/>
<rect x="190" y="152" width="380" height="56" rx="10" fill="#fff"/>
<path d="M380 236 L540 286 L380 336 L220 286 Z" fill="#fff"/>
<rect x="40" y="370" width="320" height="120" rx="10" fill="#fff"/>
<rect x="400" y="370" width="320" height="128" rx="10" fill="#FFB020"/>
<rect x="400" y="520" width="320" height="96" rx="10" fill="#fff"/>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M380 126 V148"/><path d="M380 208 V232"/>
<path d="M220 286 H200 V366"/><path d="M540 286 H560 V366"/><path d="M560 498 V516"/>
</g>
<g fill="#0F1B2D" font-size="15" font-weight="700" text-anchor="middle">
<text x="380" y="96">Maximum demand + connected load</text>
<text x="380" y="116" font-size="12" font-weight="400">(kW, kVA, phases)</text>
<text x="380" y="186">Ask the utility: what can the LV network give?</text>
<text x="380" y="282">Within the</text><text x="380" y="302">LV limit?</text>
<text x="208" y="276" font-size="13">Yes</text><text x="556" y="276" font-size="13">No</text>
<text x="200" y="398">LV supply (most homes)</text>
<text x="200" y="422" font-size="13" font-weight="400">utility's shared transformer</text>
<text x="200" y="444" font-size="13" font-weight="400">UK ≤ 100 A 1-ph / 69 kVA 3-ph</text>
<text x="200" y="464" font-size="13" font-weight="400">France ≤ 250 kVA LV</text>
<text x="200" y="482" font-size="13" font-weight="400">US 200 / 320 / 400 A services</text>
<text x="560" y="398">Dedicated substation</text>
<text x="560" y="422" font-size="13" font-weight="400">utility owns the transformer,</text>
<text x="560" y="444" font-size="13" font-weight="400">you provide the room or land</text>
<text x="560" y="466" font-size="13" font-weight="400">e.g. DEWA: connected load</text>
<text x="560" y="484" font-size="13" font-weight="400">above 400 kW</text>
<text x="560" y="546">Size it</text>
<text x="560" y="568" font-size="13" font-weight="400">kVA = kW ÷ pf (+ growth) → standard size</text>
<text x="560" y="588" font-size="13" font-weight="400">FLA = kVA × 1000 / (√3 × V)</text>
<text x="560" y="606" font-size="13" font-weight="400">Isc ≈ FLA × 100 / %Z</text>
</g>
<g fill="#0F1B2D" font-size="13">
<text x="40" y="540" font-weight="700">Either way, get from the utility:</text>
<text x="40" y="562">• fault level at the supply point</text>
<text x="40" y="582">• earthing arrangement (TN-C-S, TN-S, TT)</text>
<text x="40" y="602">• maximum demand they'll allow</text>
</g>
</svg><figcaption>The yellow box is the case this guide is about: the load is beyond what the street can supply, so a substation comes onto or near the plot. The utility makes that call, not the designer.</figcaption></figure>

## The concept: who owns the transformer

Electricity reaches a neighbourhood at medium voltage (11 kV is common in the UK and the GCC). A **distribution transformer** steps it down to 230/400 V (or 120/240 V in North America). One transformer usually feeds many homes; in the US, a pole or pad-mount transformer often serves a handful of houses through pedestals.

A villa gets its "own" transformer only when its load is large enough that the shared LV network can't carry it. Even then, the utility normally owns and operates the transformer. What changes for the owner:

- **Space.** A substation room in the building or a kiosk on the plot, with access for the utility. UK operators ask for the site's freehold or lease, often for a nominal £1.
- **Metering.** Above certain currents, metering moves to current transformers (DEWA: CT metering from 160 A).
- **Fault level.** A transformer close to the main board means a much higher short-circuit current, which changes the breaking capacity of every device downstream.

For a homeowner: if your architect says "we need a transformer", ask the utility first. Sometimes a three-phase upgrade does the job. For an electrician or MEP designer: the request starts with a good [maximum demand estimate](/guides/electrical/connected-load-vs-maximum-demand/), not the sum of every load.

## How to size it

<pre class="fx">1. Maximum demand (kW), after diversity
2. kVA = kW ÷ power factor
3. + growth margin (designer's choice; not a code rule)
4. Round up to the utility's standard size
5. Full-load current: I = kVA × 1000 / (√3 × V)
6. Fault level at LV terminals (infinite source):
   Isc ≈ I × 100 / %Z</pre>

**Standard ratings** (Schneider EIG Fig. G37, 400 V): 100, 160, 200, 250, 315, 400, 500, 630, 800, 1000 kVA and up. **Typical %Z**: oil-filled 4 % up to 630 kVA and 6 % from 800 kVA; cast-resin 6 %.

**The 1.8 A/kW shortcut.** At 400 V, 1 kW at pf 0.8 is 1000 / (√3 × 400 × 0.8) = 1.80 A. So "kW × 1.8" already includes a power factor of 0.8. If you then compute kVA = √3 × 400 × I, the answer is kW ÷ 0.8, not kW. Write the power factor down explicitly so nobody counts it twice or forgets it. The [kW to amps guide](/guides/electrical/kw-to-amps-230v-400v-120-240v/) has the shortcuts.

**Growth margin.** Many designers add 20–25 % for future loads (EV chargers, heat pumps). That's a design choice, not an IEC or BS 7671 rule. The NEC's 125 % factor applies to continuous loads on conductors and breakers, not as a general transformer margin.

## Worked examples

### 1. Large apartment or small villa: no transformer

Maximum demand 18 kW at pf 0.95: about 19 kVA. In the UK that fits a single-phase 100 A supply (up to about 23 kVA); with heat pump and EV chargers it may need a three-phase supply (up to 69 kVA on a standard small connection). No substation. See the [single-phase or three-phase guide](/guides/electrical/single-phase-or-three-phase-main-incomer/).

### 2. Villa in Dubai: connected load 480 kW

The connected load exceeds 400 kW, so DEWA's regulation 3.1.4 calls for substation space on the plot. Suppose diversity brings the maximum demand to 210 kW at pf 0.9:

<pre class="fx">kVA = 210 / 0.9 = 233 kVA
+ 20 % growth   = 280 kVA  → standard 315 kVA
(DEWA chooses the actual unit and size)

FLA = 315 × 1000 / (1.732 × 400) = 455 A
Isc ≈ 455 × 100 / 4 = 11.4 kA  (4 % oil unit)</pre>

The main LV breaker needs a breaking capacity above 11.4 kA at the transformer, plus margin, and a rating to suit about 455 A if the full transformer is to be usable. Ask DEWA for the actual fault level and %Z.

### 3. Estate villa with guest house and pool plant: 400 kVA

Using Schneider's worked example for a 400 kVA, 4 % transformer at 420 V:

<pre class="fx">FLA = 400 × 1000 / (1.732 × 420) = 550 A
Isc ≈ 550 × 100 / 4 = 13.7 kA</pre>

Every board close to the transformer must be rated for that, and fault level falls with cable length to each floor board. The [breaking capacity guide](/guides/electrical/breaking-capacity-ka-home-consumer-unit/) shows how to carry it down.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 60076 series (power transformers): IEC 60076-1 ratings and vector groups, IEC 60076-11 dry-type. IEC 60364 for the LV installation downstream. No IEC threshold for when a home needs a substation: that's the utility's rule. |
| **UK** | DNO connection rules. UK Power Networks EDS 08-2101: standard LV service up to 100 A (69 kVA scope); SSEN: single-phase up to 23 kVA, three-phase small connections up to 69 kVA. Above that, the DNO designs the connection and may need a substation site. No published kVA trigger found. BS 7671:2018+A4:2026 downstream. |
| **EU** | France (Enedis, CRE-approved 2026 schedule): LV up to 36 kVA, LV above 36 kVA up to 250 kVA, HTA (medium voltage) above. Germany: VDE-AR-N 4110 for medium-voltage connections (new edition from 1 January 2027); thresholds set by each network operator's TAB. |
| **GCC** | UAE (Dubai): DEWA Regulations 2017, 3.1.4: substation provision within the building or plot when connected load exceeds 400 kW, and sometimes below; supply 230/400 V 50 Hz. Abu Dhabi, Qatar (KAHRAMAA), Saudi (SEC): thresholds not verified; check with the local authority. |
| **US** | Utility service rules, e.g. Dominion Energy: 120/240 V single-phase, 320 A meter base (400 A max) overhead, utility consulted above 400 A single-phase; the utility owns the transformer. NEC 2023 covers the premises wiring, not the utility transformer. |
| **Bangladesh** | Each utility (DESCO, DPDC, REB) sets its own limits. Not verified for villas; check with the local authority. |

## In a KNX smart home

- **Metering.** With CT metering and a three-phase supply, add a KNX or Modbus energy meter per phase at the main board. The visualisation then shows demand against the utility's agreed capacity.
- **Load management.** KNX logic can shed EV charging, pool heating and water heaters when demand nears the limit, which can sometimes keep a villa within an LV supply instead of a substation. That's an argument to make to the utility with numbers, not an assumption.
- **Fault level downstream.** The KNX actuators themselves don't care about kA, but the MCBs and RCBOs that protect them do. A board 10 m from a 400 kVA transformer needs devices rated for the fault level there.
- **Supply monitoring.** Voltage and phase-loss monitoring on a binary input lets KNX react to a supply problem: alarm, safe shutdown of motors and HVAC, and a log for the utility.

## Common mistakes

- Sizing the transformer from connected load instead of maximum demand.
- Using kW × 1.8 and then treating the result as kVA at pf 1.
- Adding "25 % because NEC says so": the NEC's 125 % is a different rule.
- Picking a size the utility doesn't stock.
- Ignoring the fault level, then installing 6 kA consumer units next to a substation.
- Assuming the owner buys and maintains the transformer; usually the utility does.
- Leaving no room on the plan for the substation until the utility asks for it.

## Designer's checklist

<ul class="check">
<li>Connected load and maximum demand (after diversity) calculated.</li>
<li>Utility's LV limit for this site asked for in writing.</li>
<li>If a substation is needed: room or kiosk location, access and ownership agreed.</li>
<li>kVA = kW ÷ pf, growth margin stated, standard size from the utility's list.</li>
<li>Full-load current and fault level (with the utility's %Z) calculated.</li>
<li>Main breaker and board ratings checked against the fault level.</li>
<li>Earthing arrangement confirmed with the utility.</li>
<li>Energy metering and load management planned in the KNX design.</li>
</ul>

## How I handle this on a remote project

The load schedule in the master blueprint is what I send to the utility, so I build it early and keep it honest. The BOQ carries the main board at the fault level the utility confirms, and the drawings mark the substation room or kiosk. If load management can avoid a substation, I set out the KNX logic in the design and program it in ETS at commissioning.

Related: [diversity between distribution boards](/guides/electrical/diversity-between-distribution-boards/), [load estimate by floor area](/guides/electrical/load-estimate-by-floor-area-w-per-m2/), [sizing the earth conductor](/guides/electrical/size-earth-protective-conductor-adiabatic-equation-k-values/).
