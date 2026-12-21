---
title: "Battery Balancer: Do 12 V Batteries in Series Need One, and How Many?"
slug: "battery-balancer-12v-batteries-in-series"
date: 2026-12-21T09:00:00+06:00
lastmod: 2026-12-21
label: "battery balancer"
description: "Why 12 V batteries in a 24 V or 48 V string drift apart, how many battery balancers you need (N − 1), how to wire them, and when lithium needs none."
image: "/social/2026-12-21-battery-balancer-12v-batteries-in-series/banner.jpg"
tags: ["battery balancer", "batteries in series", "48 V battery bank", "midpoint voltage", "midpoint monitoring", "AGM battery bank", "LiFePO4 series", "BMS balancing", "state of charge", "home battery"]
answer: "If you build a 24 V or 48 V bank from **12 V lead-acid batteries in series**, a balancer is a good idea, because the charger only sees the total voltage and can't tell when one battery is overcharged and another is undercharged. You need **one fewer balancer than batteries in series: 1 for 24 V, 3 for 48 V**. A ready-made 48 V lithium battery balances its own cells and doesn't need one. A balancer corrects small differences. It can't save a failing battery."
takeaways:
  - "The charger controls the string voltage, not each battery."
  - "Balancers needed = batteries in series − 1. Four 12 V batteries need three."
  - "Charge every battery fully on its own before you connect them in series."
  - "One common model starts at 27.3 V, on a 50 mV midpoint deviation, and moves up to 0.7 A."
  - "Its alarm at about 0.2 V usually means a battery problem, not a balancing problem."
  - "Never connect a 12 V load to the midpoint. It creates the imbalance."
  - "Better still: use 2 V cells or a 48 V lithium battery, and avoid the problem."
faq:
  - q: "How many battery balancers do I need for a 48 V bank?"
    a: "Three, if the bank is four 12 V batteries in series: one across each neighbouring pair. A 24 V bank of two 12 V batteries needs one. The rule is the number of batteries in series minus one."
  - q: "Do lithium batteries need a balancer?"
    a: "Not a 48 V battery with its own BMS, because the BMS balances the cells inside. When several 12.8 V lithium batteries are put in series, each BMS balances only its own cells. Victron says that adding its Battery Balancer to such a string reduces imbalance. Check your battery's manual first."
  - q: "Is a battery balancer the same as a charge controller?"
    a: "No. The charge controller sets the voltage and current for the whole bank. The balancer compares the batteries inside the string and bleeds a small current from the higher one. You need the charger in every system; the balancer is an addition."
  - q: "Can a balancer repair an old battery?"
    a: "No. It corrects small differences in charge. If the alarm returns after every reset, test the batteries one by one. A battery with a failed cell must be replaced."
  - q: "Do batteries in parallel need a balancer?"
    a: "Batteries connected only in parallel share the same voltage, so they don't. In a series and parallel bank, only the series count matters for the number of balancers, as long as the midpoints are joined. If they aren't joined, each string needs its own set."
  - q: "Can I take 12 V from the middle of a 24 V or 48 V bank?"
    a: "No. It discharges one battery more than the others, every day. Use a DC-DC converter connected to the full bank voltage."
sources:
  - "Victron Energy, [Battery Balancer brochure](https://www.solar4rvs.com.au/assets/brochures/BBA000100100.pdf) (reseller-hosted copy): on at 27.3 V ±1 %, off at 26.6 V ±1 %, start at 50 mV, 0.7 A above 100 mV, alarm 210 mV, reset 140 mV, relay 60 V / 1 A normally open, 0.75 mm² minimum, three units for 48 V."
  - "Victron Energy, [Wiring Unlimited, 3. Battery bank wiring](https://www.victronenergy.com/media/pg/The_Wiring_Unlimited_book/en/battery-bank-wiring.html): how imbalance develops, three or four parallel strings at most, charge each battery before connecting, no loads on the midpoint."
  - "Victron Energy, [SmartShunt manual, 9. Midpoint voltage monitoring](https://www.victronenergy.com/media/pg/SmartShunt/en/midpoint-voltage-monitoring.html): 2 % alarm limit for VRLA during charging, action at 3 %."
  - "Victron Energy, [Lithium Battery Smart manual, installation](https://www.victronenergy.com/media/pg/Lithium_Battery_Smart/en/installation.html): four 12.8 V batteries in series at most, charge individually first, same capacity, age difference up to 3 years, midpoints not interconnected."
  - "Rolls Battery, [12 V and 24 V LFP operating manual](https://cdn.shopify.com/s/files/1/0782/2077/files/ROLLS-12V-24V-LFP-OPERATING-MANUAL.pdf): under 15 mV difference before series connection, 14.0 V for at least 24 hours for the first balance, four in series at most."
  - "Victron community, [Balancers do not balance to equal](https://communityarchive.victronenergy.com/questions/3439/victron-battery-balancers-do-not-balance-to-equal.html): user reports on the 50 mV threshold."
  - "SELECT, [BS 7671 Amendment 4: what's new](https://select.org.uk/common/uploaded%20files/Technical/FreeDownloads/2026_Amendment_4_Whats_New.pdf), 2026: new Chapter 57 for stationary secondary batteries."
---

## The picture: four batteries, three balancers

<figure class="dg"><svg viewBox="0 0 760 590" role="img" aria-label="Wiring of a 48 volt bank. Four 12 volt batteries stand in one series string, with positive on the left and negative on the right. Three balancers sit below. Balancer 1 connects to bank positive, junction 1 and junction 2. Balancer 2 connects to junction 1, junction 2 and junction 3. Balancer 3 connects to junction 2, junction 3 and bank negative. The middle wire of each balancer goes to the junction it controls and is highlighted." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="590" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">48 V string: one balancer across each pair</text>
<g stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" fill="none"><path d="M40 130 H80"/><path d="M200 130 H240"/><path d="M360 130 H400"/><path d="M520 130 H560"/><path d="M680 130 H720"/></g>
<g fill="#9CC2FF" stroke="#0F1B2D" stroke-width="3"><rect x="80" y="90" width="120" height="80" rx="10"/><rect x="240" y="90" width="120" height="80" rx="10"/><rect x="400" y="90" width="120" height="80" rx="10"/><rect x="560" y="90" width="120" height="80" rx="10"/></g>
<g fill="#0F1B2D" text-anchor="middle" font-size="16" font-weight="700"><text x="140" y="125">Battery 1</text><text x="300" y="125">Battery 2</text><text x="460" y="125">Battery 3</text><text x="620" y="125">Battery 4</text></g>
<g fill="#0F1B2D" text-anchor="middle" font-size="14"><text x="140" y="150">12 V</text><text x="300" y="150">12 V</text><text x="460" y="150">12 V</text><text x="620" y="150">12 V</text></g>
<g fill="#0F1B2D" text-anchor="middle" font-size="14" font-weight="700"><text x="40" y="114">+ 48 V</text><text x="220" y="84">J1</text><text x="380" y="84">J2</text><text x="540" y="84">J3</text><text x="724" y="114">0 V</text></g>
<g stroke="#0F1B2D" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M40 130 V250"/><path d="M380 130 V470"/><path d="M220 130 V370"/><path d="M540 130 V430"/><path d="M720 130 V470"/>
<path d="M40 250 H100"/><path d="M380 270 H320"/>
<path d="M220 370 H270"/><path d="M540 370 H490"/>
<path d="M380 470 H430"/><path d="M720 470 H650"/></g>
<g fill="#fff" stroke="#0F1B2D" stroke-width="3"><rect x="100" y="220" width="220" height="76" rx="10"/><rect x="270" y="330" width="220" height="76" rx="10"/><rect x="430" y="430" width="220" height="76" rx="10"/></g>
<g stroke="#FFB020" stroke-width="6" fill="none" stroke-linecap="round"><path d="M220 130 V220"/><path d="M380 130 V330"/><path d="M540 130 V430"/></g>
<g fill="#0F1B2D"><circle cx="40" cy="130" r="6"/><circle cx="220" cy="130" r="7"/><circle cx="380" cy="130" r="7"/><circle cx="540" cy="130" r="7"/><circle cx="720" cy="130" r="6"/><circle cx="380" cy="270" r="6"/><circle cx="540" cy="370" r="6"/></g>
<g fill="#0F1B2D" text-anchor="middle"><g font-size="16" font-weight="800"><text x="210" y="254">Balancer 1</text><text x="380" y="364">Balancer 2</text><text x="540" y="464">Balancer 3</text></g><g font-size="13"><text x="210" y="278">+ to J0, mid J1, 0 V to J2</text><text x="380" y="388">+ to J1, mid J2, 0 V to J3</text><text x="540" y="488">+ to J2, mid J3, 0 V to J4</text></g></g>
<rect x="40" y="526" width="680" height="44" rx="10" fill="#0F1B2D"/><text x="380" y="554" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">Yellow = midpoint wire. J0 = bank positive, J4 = bank negative.</text>
</svg><figcaption>Each balancer watches two neighbouring batteries. Balancer 2 overlaps with both others, so the whole string is linked.</figcaption></figure>

You buy four identical 12 V batteries, connect them in series, and get 48 V. Two years later one battery is dead and three look fine. Often nothing was wrong with that battery on the first day. It was just a little different, and nobody was watching.

## Why batteries in a string drift apart

A charger measures one voltage: the total. If it wants 57.6 V across four batteries, it expects 14.4 V on each. But no two batteries are the same. One has a slightly higher internal resistance, or loses a little more charge by itself, or was not completely full when it was installed.

<pre class="fx">What the charger sees      57.6 V   correct
What the batteries get     14.9 + 14.2 + 14.3 + 14.2 V</pre>

The first battery is overcharged and dries out. The others never get full and sulphate. Both effects make the difference bigger, so the next charge is worse. The string ends with the weakest battery.

For a homeowner, it's like four people paying one bill where only the total is checked. For an electrician, the lesson is simple: **a correct bank voltage doesn't prove that the batteries are correct. Measure each one.**

## What a balancer does

A balancer sits across two batteries and compares them through a third wire at their junction, the **midpoint**. When one battery is higher, it draws a small current from it, until the two are closer.

These are the figures for one widely used model, the Victron Battery Balancer for two 12 V batteries:

| Function | Value |
|---|---|
| Switches on | Pair voltage above 27.3 V (±1 %) |
| Switches off | Below 26.6 V (±1 %) |
| Starts balancing | Midpoint deviation of 50 mV |
| Maximum current | 0.7 A, above 100 mV |
| Alarm | 210 mV; resets at 140 mV |
| Alarm contact | Normally open, 60 V / 1 A |
| Wires | At least 0.75 mm² |

Two consequences:

- **It only works while charging.** A string that never reaches absorption is never balanced.
- **It won't make the readings identical.** Below about 50 mV it does nothing, so a small spread in the voltages is normal.

| Device | Looks at | Job |
|---|---|---|
| Charge controller or inverter-charger | Whole bank | Sets charge voltage and current |
| Battery balancer | Two batteries in series | Removes small differences |
| BMS | Every cell inside a lithium battery | Balances and disconnects for safety |
| Battery monitor with midpoint input | Two halves of the bank | Measures and warns, corrects nothing |

## How many, and how to connect them

<pre class="fx">Balancers = N − 1      (N = number of 12 V batteries in series)

24 V   2 in series    1 balancer
36 V   3 in series    2 balancers
48 V   4 in series    3 balancers</pre>

Every balancer has three battery wires:

1. **Middle terminal** to the junction between its two batteries.
2. **Positive terminal** to the positive end of that pair.
3. **0 V terminal** to the negative end of that pair.

In a longer string, the positive of balancer 2 lands on the same junction as the middle of balancer 1. The brochure gives the order for connecting: negative first, then positive, then the midpoint.

The balancer wires are connected directly to a battery, which can deliver thousands of amps into a short circuit. The documents I read don't give a fuse size. I put a small inline fuse in each wire, close to the battery, sized to protect the wire, and I ask the maker to confirm.

### Parallel strings

Count only the batteries in series. For two strings of four, there are two ways:

- **Midpoints joined on a busbar:** one set of three balancers serves both strings. Join them only when each string has the same midpoint voltage, and only if somebody will react to an alarm.
- **Midpoints separate:** each string needs its own three, so six in total.

Keep the cables to all strings the same length. And don't go beyond three or four parallel strings of lead-acid; Victron gives that as the practical maximum because a large bank becomes hard to balance. If you need more capacity, use bigger batteries.

## Before anything: the first charge

A balancer moves less than one amp. It can't correct batteries that start far apart.

<pre class="fx">Batteries differ by      10 Ah
Balancer current         0.7 A
Time needed              10 ÷ 0.7 ≈ 14 hours above 27.3 V</pre>

Solar may give two or three such hours a day, so that's most of a week, if nothing else changes. So charge **each battery alone until it is full**, then connect the string. For lithium, Rolls asks for less than 15 mV difference before a series connection, and a first balance at 14.0 V for at least 24 hours.

## Measuring imbalance yourself

You need a multimeter. Do it during absorption, when differences are easy to see. At rest they almost disappear.

<pre class="fx">d = 100 × (Vt − Vb) ÷ V

Vt = voltage of the top half
Vb = voltage of the bottom half
V  = Vt + Vb</pre>

| Deviation during charging (VRLA) | What to do |
|---|---|
| Below 2 % | Acceptable, according to Victron |
| 2 % | Set the alarm here, or lower on a 48 V bank |
| 3 % | Stop charging. Charge each battery individually |

On a 48 V bank, one bad battery moves the midpoint only half as much as on a 24 V bank. That's why a single midpoint reading is weaker there, and why I still measure all four batteries.

## Does lithium need a balancer?

| Bank | Balancer? |
|---|---|
| One 48 V or 51.2 V lithium battery, or several in parallel | No. The BMS balances the cells |
| High-voltage stack from one maker | No. The system manages itself |
| Two to four 12.8 V lithium batteries in series | The BMS balances cells inside each battery, but not one battery against another. Victron says a balancer reduces imbalance. Follow the manual |
| 12 V lead-acid in series | Recommended |
| 2 V lead-acid cells (OPzS, OPzV) | A 12 V balancer doesn't fit. Bought as a matched set, and flooded cells can be equalised if the maker allows it |

Many lithium batteries allow four in series at most. Some allow none: Rolls doesn't permit its 24 V model in series. For Victron's lithium batteries the midpoints of parallel strings must **not** be joined, the opposite of the lead-acid practice above.

For a new home I choose a 48 V battery from the start. [Which battery voltage to use](/guides/solar/home-battery-voltage-12v-24v-48v-high-voltage/) explains why.

## Worked examples

### 1. Apartment: 24 V AGM backup, two 12 V 100 Ah batteries

One balancer. Middle wire to the link between the batteries. During charging I measure 14.52 V and 14.28 V.

<pre class="fx">V = 28.80 V      d = 100 × (14.52 − 14.28) ÷ 28.80 = 0.8 %</pre>

That's below 2 %, so it's acceptable. But the gap between the batteries is 240 mV, and this balancer measures the midpoint against the middle of the pair, which is off by 120 mV. It's balancing at full current. I'd check again after a week.

### 2. Two-storey house: 48 V, two strings of four 12 V 200 Ah AGM

Four in series, two in parallel. With joined midpoints: three balancers. With separate strings: six. If the bank isn't bought yet, I'd stop here and compare with one 48 V lithium battery. Eight batteries mean eight things that can fail.

### 3. Villa: gate and security on 24 V, and someone wants 12 V for a camera

The camera needs 12 V at 2 A. Connected to the lower battery, it takes 48 Ah a day from that battery only.

<pre class="fx">Extra load on one battery   2 A × 24 h    = 48 Ah per day
Balancer can correct        0.7 A × 24 h  = 17 Ah per day, at best</pre>

The balancer loses. The answer is a 24 V to 12 V DC-DC converter across the full bank.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 62485-2 covers the safe installation of stationary batteries. A requirement for a balancer: not verified. The battery manual decides. |
| **UK** | BS 7671:2018+A4:2026 has a new Chapter 57 for stationary batteries, and PAS 63100:2024 covers home battery installations. Balancers: not specified in the summaries I read. |
| **EU** | EN IEC 62485-2. Balancers: not specified in the documents I could verify. |
| **GCC** | No balancer rule found. Check with the local authority, and allow for heat in the battery location. |
| **US** | NEC Articles 480 and 706 cover batteries and energy storage. Lithium systems are normally installed as listed systems, so don't add a third-party device without the maker's approval. |
| **Bangladesh** | Not specified in the documents I could verify. Banks of 12 V lead-acid batteries are common here, so this guide applies directly. |

## In a KNX smart home

- **Bring in the alarm.** The balancer's relay is a potential-free, normally open contact. Wire it to a KNX binary input and send a message such as "battery string imbalance".
- **Treat it as a warning, not an emergency.** The system keeps running. The owner has time to call someone, but not a year.
- **Reset by hand.** The alarm relay stays on until its reset terminals are bridged. Don't automate the reset, or you hide the fault.
- **Trend the midpoint.** A battery monitor with a midpoint input, read over Modbus, shows a slow drift months before the alarm.
- **Don't use the bank midpoint for 12 V or 24 V auxiliaries.** KNX power supplies need mains or the full bank voltage through the correct converter.

## Common mistakes

- Connecting new batteries in series without charging each one first.
- Replacing only one battery in an old string and expecting the balancer to manage it.
- Mixing capacities, brands or types in one string.
- Taking 12 V from the midpoint.
- Counting parallel strings when working out N − 1.
- Joining the midpoints of lithium strings against the manual.
- Using a lead-acid balancer on 2 V cells or on bare lithium cells.
- Pressing reset every week and never testing the batteries.

## Designer's checklist

<ul class="check">
<li>Could a single 48 V battery replace the string? Decided and noted.</li>
<li>Batteries in series counted; balancers = N − 1.</li>
<li>Same type, capacity, age and batch in every string.</li>
<li>Each battery charged fully before the series connection.</li>
<li>Midpoints joined or separate: shown on the drawing.</li>
<li>Balancer wires fused close to the battery.</li>
<li>Alarm contact wired to KNX or a buzzer.</li>
<li>No load on any midpoint.</li>
<li>Voltage of each battery during absorption written in the handover file.</li>
</ul>

## How I handle this on a remote project

At the blueprint stage I try to design the problem away with a 48 V battery that has its own BMS. If the client already owns 12 V batteries, the balancers, fuses and alarm input go into the BOQ and onto the battery drawing, with every junction numbered. During commissioning the electrician sends me the voltage of each battery in absorption, and those numbers become the reference for the next check.

Next: [charging stages and temperature compensation](/guides/solar/battery-charging-stages-bulk-absorption-float-temperature-compensation/), because a balancer only works if absorption is set correctly. Related: [lead-acid battery types](/guides/solar/lead-acid-battery-types-flooded-agm-gel-lead-carbon-opzv/).
