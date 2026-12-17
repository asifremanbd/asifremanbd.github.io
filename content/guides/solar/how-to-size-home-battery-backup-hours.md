---
title: "How to Size a Home Battery for Backup Hours: Simple Formula and Examples"
slug: "how-to-size-home-battery-backup-hours"
date: 2026-12-16T09:01:00+06:00
lastmod: 2026-12-16
label: "battery sizing"
description: "Size a home battery for backup: list the essential loads, multiply by hours, then allow for inverter loss, depth of discharge and ageing. With examples."
image: "/social/2026-12-16-how-to-size-home-battery-backup-hours/banner.jpg"
tags: ["home battery size", "battery backup hours", "backup reserve", "essential loads", "usable kWh", "LiFePO4", "lead-acid battery", "NEC 702.4", "IEEE 1013", "KNX load shedding"]
answer: "Add up the **average watts** of the loads that must stay on, multiply by the **hours** you want, and divide by 1000 to get kWh. Then divide by about **0.68** for a lithium battery. That covers inverter loss (95 %), depth of discharge (90 %) and ageing (80 %). A 500 W essential load for 8 hours is 4 kWh, so you need about **5.8 kWh** of nominal battery. Finally, check that the battery and the inverter can deliver the highest kW at one moment, and set the **backup reserve** so the energy is really there when the grid fails."
takeaways:
  - "Backup kWh = average load (kW) × hours. Size the essential circuits, not the whole house."
  - "Lithium: divide by 0.68. Lead-acid: divide by about 0.3 for an outage of a few hours."
  - "A battery has to pass two tests: enough kWh for the time and enough kW for the peak."
  - "Size for the battery at the end of its life, when it holds about 80 % of its first capacity."
  - "The reserve setting decides your real backup time. A full-size battery at 20 % charge won't last the night."
  - "Air conditioning can double or triple the battery. Decide about it first."
  - "Shedding one large load after two hours can save a whole battery module."
faq:
  - q: "How long will a 10 kWh battery run a house?"
    a: "With essential loads of 500 W, a new 10 kWh lithium battery at 90 % depth of discharge and 95 % inverter efficiency lasts about 17 hours. At 1 kW it lasts about 8.5 hours, and at 3 kW under 3 hours. The full house with cooking and air conditioning can empty it much faster."
  - q: "What size battery do I need for 8 hours of backup?"
    a: "For a 500 W average load, about 5.8 kWh of nominal lithium capacity. For 1 kW, about 11.7 kWh. Both figures include inverter loss, depth of discharge and ageing to 80 %."
  - q: "Should I back up the whole house?"
    a: "Usually not. A separate essential board with lights, fridge, network, KNX, security and a few sockets needs a fraction of the battery. Whole-house backup needs either a much larger system or automatic load control that holds back the cooker, EV charger and air conditioning."
  - q: "Will solar panels recharge the battery during a power cut?"
    a: "Only if the inverter can run in island mode with the PV connected. Many grid-tied inverters switch off when the grid fails. Even with a suitable inverter, I size the battery as if there were no sun, because outages also happen at night and in bad weather."
  - q: "Can I add more battery later?"
    a: "Often yes, if the inverter and the battery maker allow it. Check the maximum number of modules and whether a new module may join old ones. Some makers limit the time between the first purchase and the expansion."
  - q: "How many Ah is that?"
    a: "Divide the kWh by the nominal voltage and multiply by 1000. 5.8 kWh at 48 V is about 121 Ah. Compare products in kWh and use Ah only for the cable and fuse calculations."
sources:
  - "IEEE 1562-2021, [Recommended Practice for Sizing Stand-Alone Photovoltaic Systems](https://standards.ieee.org/ieee/1562/10272/), and IEEE 1013-2019 (sizing lead-acid batteries for stand-alone PV). Both cover lead-acid batteries in stand-alone systems and exclude grid-connected and hybrid systems."
  - "IEC 61427:2005, [preview](https://cdn.standards.iteh.ai/samples/12043/ff26e36dee0841a1a3d81cabe34d93a8/IEC-61427-2005.pdf), 4.3.1: autonomy typically 3 to 15 days in stand-alone PV systems. Replaced by IEC 61427-1:2013; check the current text."
  - "McDowall (Saft), [Aging factors in battery sizing](https://www.vertiv.com/48dd3b/globalassets/documents/battcon-static-assets/2000/aging-factors-in-battery-sizing.pdf): factor 1.25 for lead-acid, end of life at 80 % of rated capacity (IEEE 485 practice)."
  - "Victron Energy, [GEL and AGM batteries datasheet](https://cdn.enf.com.cn/z/pp/2024/5/b197812zjav6pudd/datasheet-gel-and-agm-batteries-en.pdf), Table 1: AGM gives 85 % of its rated capacity over 5 hours, 78 % over 3 hours, 65 % over 1 hour."
  - "Victron Energy, [Lithium NG batteries datasheet](https://www.victronenergy.com/upload/documents/Datasheet-Lithium-NG-batteries-12%2C8V-25%2C6V-51%2C2V-EN-.pdf): 51.2 V, 100 Ah, 5120 Wh, 100 A maximum continuous discharge."
  - "EnergySage, [How many watts does a refrigerator use?](https://energysage.com/electricity/house-watts/how-many-watts-does-a-refrigerator-use): about 167 W on average, 4 kWh per day (US figures)."
  - "Tesla, [How much battery storage do I need?](https://www.tesla.com/learn/how-much-battery-storage-do-i-need): size by critical loads and hours; assume minimal solar during storms."
  - "North Carolina Office of State Fire Marshal, [Articles 702, 705, 706 and 710](https://ncosfm.gov/electrical/articles-702-705-706-710-optional-standby-systems-stand-alone-systems-energy-storage-systems/open) (December 2024), quoting NEC 2023 702.4(A)(2)."
  - "BS 7671:2018+A4:2026, Chapter 57, and 551.7.2.1. BSI, [PAS 63100:2024](https://bsigroup.com/siteassets/pdf/en/insights-and-media/insights/brochures/pas-63100-2024.pdf), clauses 6.1.3 and 6.5. SELECT, [Amendment 4: what's new](https://select.org.uk/common/uploaded%20files/Technical/FreeDownloads/2026_Amendment_4_Whats_New.pdf)."
---

## From the load to the battery you buy

<figure class="dg"><svg viewBox="0 0 760 560" role="img" aria-label="Step chart for a house that needs 8 hours of backup. Step one: the essential loads use 6.2 kilowatt-hours. Step two: inverter loss at 95 percent raises it to 6.5. Step three: 90 percent depth of discharge raises it to 7.3. Step four: ageing to 80 percent raises it to 9.1. Step five, highlighted: buy two 5.12 kilowatt-hour modules, 10.2 kilowatt-hours. A band below reminds you to check the peak power and set the backup reserve." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="560" fill="#EEF3FA" rx="18"/>
<text x="40" y="48" fill="#0F1B2D" font-size="20" font-weight="800">Why 6.2 kWh of load needs a 10 kWh battery</text>
<text x="40" y="74" fill="#0F1B2D" font-size="15">Two-storey house, essential loads, 8 hours, lithium</text>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="250" y="96" width="217" height="52" rx="8" fill="#9CC2FF"/>
<rect x="250" y="166" width="229" height="52" rx="8" fill="#9CC2FF"/>
<rect x="250" y="236" width="254" height="52" rx="8" fill="#9CC2FF"/>
<rect x="250" y="306" width="318" height="52" rx="8" fill="#9CC2FF"/>
<rect x="250" y="376" width="358" height="52" rx="8" fill="#FFB020"/>
</g>
<path d="M250 86 V440" stroke="#0F1B2D" stroke-width="4" stroke-linecap="round"/>
<g fill="#0F1B2D" font-size="17" font-weight="800"><text x="40" y="118">1  Load × hours</text><text x="40" y="188">2  Inverter loss</text><text x="40" y="258">3  Reserve (DoD)</text><text x="40" y="328">4  Ageing</text><text x="40" y="398">5  Buy</text></g>
<g fill="#0F1B2D" font-size="14"><text x="64" y="139">what the house uses</text><text x="64" y="209">÷ 0.95</text><text x="64" y="279">÷ 0.90</text><text x="64" y="349">÷ 0.80</text><text x="64" y="419">2 × 5.12 kWh</text></g>
<g fill="#0F1B2D" font-size="20" font-weight="800"><text x="483" y="129">6.2 kWh</text><text x="495" y="199">6.5 kWh</text><text x="520" y="269">7.3 kWh</text><text x="584" y="339">9.1 kWh</text><text x="624" y="409">10.2 kWh</text></g>
<rect x="40" y="462" width="680" height="72" rx="12" fill="#0F1B2D"/>
<text x="380" y="493" fill="#FFB020" font-size="18" font-weight="800" text-anchor="middle">Then two checks</text>
<text x="380" y="518" fill="#fff" font-size="15" text-anchor="middle">Can it deliver the peak kW? Is the backup reserve set high enough?</text>
</svg><figcaption>Each step is a simple division. Skip one, and the lights go out earlier than you promised.</figcaption></figure>

A battery for backup has one job: keep the important things running until the grid returns. Two questions define it.

- **What must stay on?** That gives you the kW.
- **For how long?** That gives you the kWh.

Homeowners often start with "I want a 10 kWh battery". Start with the two questions instead. The size follows.

## Step 1: list the essential loads

Use **average** watts, because a fridge compressor runs only part of the time. Here is a typical list. Measure your own appliances if you can.

| Load | Average power | Note |
|---|---|---|
| Fridge-freezer | up to 170 W | US average; efficient models use much less |
| LED lighting, evening | 60–150 W | only the rooms in use |
| Router, KNX system, alarm, inverter standby | 60–100 W | runs all day; don't forget the inverter itself |
| Ceiling fan | 30–75 W each | depends on the motor type |
| Gas boiler electronics and pump | 80–150 W | while heating |
| Laptop, TV | 50–150 W | |
| Inverter split AC | 500–1200 W | highest in the first hour |
| Kettle, microwave | 1–3 kW | minutes only, but it sets the peak |

Apart from the fridge, these are my planning values, not figures from a standard.

Leave out the cooker, the tumble dryer, electric showers, the EV charger and electric water heating unless the client really needs them.

## Step 2: calculate the battery

<pre class="fx">E load     = average kW × hours  (+ short uses: kW × minutes ÷ 60)
E battery  = E load ÷ inverter efficiency
Nominal    = E battery ÷ (DoD × ageing factor × rate factor)</pre>

| Factor | Lithium (LFP) | Lead-acid (AGM) | Why |
|---|---|---|---|
| Inverter efficiency | 0.95 | 0.95 | DC to AC loss; use 0.90 for small or lightly loaded inverters |
| Depth of discharge (DoD) | 0.90 | 0.50 | the share you allow yourself to use |
| Ageing | 0.80 | 0.80 | still enough capacity at the end of its life |
| Rate | 1.0 | 0.85 over 5 h, 0.78 over 3 h | lead-acid gives less when emptied fast |
| **Divide the load by** | **0.68** | **about 0.3** | all factors multiplied |

The ageing factor isn't a habit of mine. IEEE 485 practice for lead-acid adds 25 % to the size, which is the same as dividing by 0.80, because the battery is considered finished at 80 % of its rated capacity. I use the same rule for lithium. For the other terms, see [Ah vs kWh vs C-rate](/guides/solar/ah-vs-kwh-vs-c-rate-home-battery/) and [DoD, SoC and cycle life](/guides/solar/dod-soc-battery-cycle-life/).

### Quick table: nominal lithium kWh

| Average load | 2 h | 4 h | 8 h | 12 h | 24 h |
|---|---|---|---|---|---|
| 300 W | 0.9 | 1.8 | 3.5 | 5.3 | 10.5 |
| 500 W | 1.5 | 2.9 | 5.8 | 8.8 | 17.5 |
| 1 kW | 2.9 | 5.8 | 11.7 | 17.5 | 35.1 |
| 2 kW | 5.8 | 11.7 | 23.4 | 35.1 | 70.2 |

Round up to the next module size. One common 51.2 V, 100 Ah module holds 5.12 kWh.

## Step 3: check the power

The battery can hold enough energy and still trip the moment someone boils a kettle.

<pre class="fx">Peak kW     = everything that can run at the same moment
Battery A   = peak kW × 1000 ÷ (inverter efficiency × battery V)
Check       battery A ≤ maximum continuous A of all modules
            peak kW   ≤ inverter backup rating</pre>

Motors add a short starting current. Compare it with the inverter's surge rating, which lasts only seconds. The inverter's backup output can also be lower than its normal output, so read the "EPS" or "backup" line in the datasheet.

## Step 4: set the backup reserve

This is the step most quotes leave out. A solar battery works every evening. If the grid fails at 23:00, after the battery has already supplied the cooking and the TV, you get only what's left.

The **backup reserve** is the state of charge the inverter keeps for outages:

<pre class="fx">Reserve % = E battery ÷ capacity today + minimum SoC</pre>

The minimum SoC is a separate setting; see [low-voltage cut-off and SoC limits](/guides/solar/battery-low-voltage-cut-off-soc-limits/). You have to choose between lower bills and longer backup. With a reserve of 80 %, only 20 % of the battery does daily solar work. If the client wants both, add the two needs together: backup energy **plus** evening energy.

## Worked examples

### 1. Apartment, 4-hour power cuts

Lights 60 W, three fans 150 W, router, KNX and inverter 60 W, fridge 167 W, TV 80 W. That's 517 W on average, through a small inverter with 90 % efficiency.

<pre class="fx">E load      0.517 × 4                 = 2.07 kWh
E battery   2.07 ÷ 0.90               = 2.30 kWh
Lithium     2.30 ÷ (0.90 × 0.80)      = 3.2 kWh → one 5.12 kWh module
AGM         2.30 ÷ (0.5 × 0.8 × 0.8)  = 7.2 kWh → 4 × 12 V 150 Ah</pre>

The rate factor of 0.8 for AGM lies between the 3-hour and 5-hour values. The lead-acid bank needs more than twice the nominal capacity, and this one has no spare margin.

### 2. Two-storey house, 8 hours overnight

Fridge 167 W, lights 100 W, router, KNX, alarm and inverter 90 W, boiler and pump 120 W, laptops and chargers 150 W. That's 627 W. Add three 6-minute kettles at 3 kW and 15 minutes of microwave at 1.2 kW.

<pre class="fx">Base        0.627 × 8                 = 5.02 kWh
Kettle      3.0 × 0.3 h               = 0.90 kWh
Microwave   1.2 × 0.25 h              = 0.30 kWh
E load                                = 6.22 kWh
E battery   6.22 ÷ 0.95               = 6.54 kWh
Nominal     6.54 ÷ 0.72               = 9.1 kWh → 2 × 5.12 kWh

Peak        0.63 + 3.0 + 1.2          = 4.83 kW
Current     4830 ÷ (0.95 × 51.2)      = 99 A → about 50 A per module</pre>

A 5 kW inverter works. A 3.6 kW inverter doesn't: the kettle and the base load alone already reach 3.63 kW.

Reserve: 6.54 ÷ 10.24 = 64 %, plus a 10 % minimum, gives **74 %** when new. When the battery has aged to 80 %, the same 8 hours needs a reserve of **90 %**. Review the setting every year or two.

### 3. Villa in the Gulf, 6 hours with air conditioning

Essentials average 1 kW. Two split ACs average 0.9 kW each.

| Strategy | Load energy | Nominal | 5.12 kWh modules |
|---|---|---|---|
| Both ACs for 6 h | 16.8 kWh | 24.6 kWh | 5 |
| KNX stops one AC after 2 h | 13.2 kWh | 19.3 kWh | 4 |
| No AC | 6.0 kWh | 8.8 kWh | 2 |

Cooling decides this battery. One simple KNX rule saves a module. Check the battery's temperature limits too: heat reduces the charging current and shortens its life.

## Backup is not off-grid

Off-grid systems are sized in **days** of autonomy. The 2005 edition of IEC 61427 mentions 3 to 15 days for stand-alone PV. IEEE 1013 and IEEE 1562 are also written for stand-alone systems with lead-acid batteries, so don't quote them as a rule for a grid-connected home. Their logic (load, DoD, ageing, temperature) is still the right one, and that's what this guide uses.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | No backup duration is specified for homes. IEC 62619 (lithium safety) and IEC 62485 (installation) apply to the battery. |
| **UK** | BS 7671:2018+A4:2026: Chapter 57 covers stationary batteries, and 551.7.2.1 treats them as a generating set. PAS 63100:2024: at most 20 kWh in one enclosure, outdoors where practicable, not in bedrooms or escape routes. Backup hours are not specified. |
| **EU** | Backup hours not specified. Check national grid-connection and fire rules. |
| **GCC** | No residential rule on battery size verified. Check with the local authority before you design storage, especially with solar. |
| **US** | NEC 2023 702.4(A)(2): if the load transfers **automatically**, the source must carry the full connected load, or the maximum load that an energy management system allows. Check the edition your state has adopted. |
| **Bangladesh** | Not specified in the documents I could verify. Ask for the battery capacity in kWh and the expected backup time in writing. |

## In a KNX smart home

- **Put the essentials on their own board.** KNX power supply, network, security, fridge, lights and a few sockets. Plan it before the cables go in.
- **Start shedding as soon as the grid fails.** The inverter's "on backup" signal, through Modbus or a dry contact, starts a KNX scene: AC setpoint up, towel rails off, garden lights off.
- **Shed in steps by state of charge.** For example, comfort loads at 60 %, the second AC at 40 %, everything except lights, fridge and network at 20 %.
- **Protect the peak.** Lock the kettle and microwave sockets against each other if the inverter is small. Or let a KNX meter switch off a flexible load first.
- **Show hours left.** State of charge × capacity ÷ present load is easier to understand than a percentage.
- **Raise the reserve before a storm.** One button, or a weather warning, can set the reserve to 100 % if the inverter accepts it over Modbus.

In the US, shedding that you count on to meet 702.4 must be done by a system accepted as an energy management system. Ask the inspector before you rely on KNX logic for that.

## Common mistakes

- Sizing for the whole house, then finding the price impossible.
- Using nameplate watts for the fridge and AC instead of average watts.
- Checking kWh and forgetting the kW peak.
- Promising backup hours from the battery's size on day one.
- Leaving the reserve at 10 or 20 %.
- Counting on solar during a night outage.
- Forgetting the inverter's own consumption during a long outage.
- Assuming the inverter works without the grid. See [grid-tie vs hybrid](/guides/solar/grid-tie-vs-hybrid-solar-layout/).

## Designer's checklist

<ul class="check">
<li>Essential loads agreed with the client, in writing, with average watts.</li>
<li>Target backup hours agreed, and the season they apply to.</li>
<li>Inverter loss, DoD, ageing and (for lead-acid) rate factor all applied.</li>
<li>Peak kW below the inverter's backup rating and the battery's continuous rating.</li>
<li>Motor starting current compared with the surge rating.</li>
<li>Backup reserve calculated for the new and the aged battery.</li>
<li>Daily solar use and backup energy added together if both are wanted.</li>
<li>Location, temperature and kWh limit checked against local rules.</li>
<li>A real outage test planned at handover.</li>
</ul>

## How I handle this on a remote project

In the scope stage I send the client a short essential-load list and ask for hours, not kWh. The BOQ then shows two battery options with the backup time each one gives when new and when aged. At commissioning, the electrician switches off the main breaker while I watch the KNX meter and the battery data remotely, and we compare the real load with the plan.
