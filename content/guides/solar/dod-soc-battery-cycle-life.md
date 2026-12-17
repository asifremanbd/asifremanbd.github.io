---
title: "DoD, SoC and Battery Cycle Life: How Deep Should You Discharge a Home Battery?"
slug: "dod-soc-battery-cycle-life"
date: 2026-12-16T09:02:00+06:00
lastmod: 2026-12-16
label: "battery life"
description: "DoD, SoC and SoH explained for home batteries: how depth of discharge, heat and age decide cycle life, and how to read cycle claims and warranties."
image: "/social/2026-12-16-dod-soc-battery-cycle-life/banner.jpg"
tags: ["depth of discharge", "state of charge", "state of health", "battery cycle life", "LiFePO4 cycles", "AGM battery life", "battery warranty", "throughput MWh", "calendar ageing", "home battery"]
answer: "**SoC** (state of charge) is how full the battery is. **DoD** (depth of discharge) is how much you've taken out: **DoD = 100 % − SoC**. **Cycle life** is how many times you can repeat that before the battery holds only a stated share of its first capacity, usually 80 %. Shallower discharge gives more cycles: one lithium range is rated for 2500 cycles at 80 % DoD and 5000 at 50 %. For daily use, plan lithium at **80–90 % DoD** and lead-acid at about **50 %**. Keep both cool, because heat can age a battery that you hardly use."
takeaways:
  - "DoD + SoC = 100 %. A battery at 30 % SoC has been discharged by 70 %."
  - "Rated cycles for one lithium range: 2500 at 80 % DoD, 3000 at 70 %, 5000 at 50 %."
  - "One AGM range: 400 cycles at 80 % DoD, 600 at 50 %, 1500 at 30 %."
  - "A cycle number means nothing without the DoD, the temperature and the end-of-life percentage."
  - "Two half discharges count as about one full cycle, not two."
  - "Batteries age on the shelf too. Float life of one AGM range drops from 7–10 years at 20 °C to 2 years at 40 °C."
  - "Used only for rare power cuts, a battery dies of age, not of cycles."
faq:
  - q: "What is the difference between DoD and SoC?"
    a: "They describe the same battery from opposite ends. SoC is what's left, and DoD is what's been used. At 35 % SoC, the DoD is 65 %. Apps usually show SoC, while datasheets usually quote DoD."
  - q: "Is it bad to discharge a lithium battery to 0 %?"
    a: "Occasionally reaching the battery's own limit isn't a disaster, because the battery management system stops the discharge before the cells are damaged. Leaving it empty is the bigger risk. One maker asks you to recharge within 12 hours after a full discharge. For daily use, keep a 10–20 % reserve."
  - q: "Is it OK to keep a lithium battery at 100 %?"
    a: "It does no quick harm, and some systems need a regular full charge to balance the cells and correct the SoC reading. Research links long periods at high charge and high temperature with faster ageing, so a hot battery that sits full for weeks is the case to avoid. Follow the manual."
  - q: "How many years is 6000 cycles?"
    a: "At one full rated cycle every day, about 16 years. But the battery also ages with time and heat, and most home battery warranties end at around 10 years. Treat the cycle number as a limit you may never reach."
  - q: "Does using half the battery twice count as two cycles?"
    a: "No. In energy terms it's about one equivalent full cycle. Warranties that limit throughput count the total kWh, so partial cycles add up by energy."
  - q: "What does state of health (SoH) mean?"
    a: "The capacity the battery has today compared with when it was new. A 10 kWh battery with an SoH of 85 % stores about 8.5 kWh when it's full. SoC can show 100 % at the same time, because SoC is measured against today's capacity."
sources:
  - "Victron Energy, [Lithium NG batteries datasheet](https://www.victronenergy.com/upload/documents/Datasheet-Lithium-NG-batteries-12%2C8V-25%2C6V-51%2C2V-EN-.pdf) and [Lithium Battery Smart, technical data](https://www.victronenergy.com/media/pg/Lithium_Battery_Smart/en/technical-data.html): 2500 / 3000 / 5000 cycles at 80 / 70 / 50 % DoD, capacity ≥ 80 % of nominal."
  - "Victron Energy, [GEL and AGM batteries datasheet](https://cdn.enf.com.cn/z/pp/2024/5/b197812zjav6pudd/datasheet-gel-and-agm-batteries-en.pdf): AGM 400 / 600 / 1500 cycles and gel 500 / 750 / 1800 cycles at 80 / 50 / 30 % DoD; Table 2, float service life by temperature; self-discharge below 2 % per month at 20 °C, doubling for every 10 °C."
  - "Rolls, [S48-100LFP ESS HE datasheet](https://www.rollsbattery.com/battery/s48-100lfp-ess-he/?pdf=28530) (June 2026): over 6000 cycles at 0.5C and 80 % DoD, over 3500 at 1C and 100 % DoD."
  - "Pylontech, [US5000 operation manual](https://cuencasolar.es/wp-content/uploads/2026/04/KSBLT48-21-Manual-Bateria-Pylontech-US5000.pdf): 95 % DoD; recharge within 12 hours after full discharge; optimal range 10–40 °C; long storage at 90 % SoC or more, recharged every six months."
  - "Tesla, [Powerwall warranty, European region](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/General/Warranty/en-emea/Powerwall-Warranty-EN.pdf), Rev. 1.16 (December 2025): 80 % at 10 years in the UK, Germany, France and others, 70 % in Italy, Spain and others; unlimited cycles for solar self-consumption and backup, otherwise 37.8 MWh."
  - "Zonnefabriek, [Warranties on home battery systems explained](https://www.zonnefabriek.nl/en/knowledge-center/warranties-on-home-battery-systems-explained/) (March 2026): BYD HVS 10 years, 60 %, about 3 MWh per kWh."
  - "Yagci, [KIT dissertation on LFP cells in residential storage](https://publikationen.bibliothek.kit.edu/1000175325/155211248) (2024): temperature, rather than cycle number, dominates the capacity loss. Read in part."
  - "McDowall (Saft), [Aging factors in battery sizing](https://www.vertiv.com/48dd3b/globalassets/documents/battcon-static-assets/2000/aging-factors-in-battery-sizing.pdf): lead-acid end of life at 80 % of rated capacity."
  - "IEC 61427:2005, [preview](https://cdn.standards.iteh.ai/samples/12043/ff26e36dee0841a1a3d81cabe34d93a8/IEC-61427-2005.pdf), 4.3.3 (typical daily discharge of 2–20 % in stand-alone PV). Replaced by IEC 61427-1:2013. IEC 62620:2014+AMD1:2023 (performance of industrial lithium batteries)."
  - "Regulation (EU) 2023/1542 on batteries, Article 10 and Annex IV (performance and durability information)."
---

## The picture: how full, how deep, how often

<figure class="dg"><svg viewBox="0 0 760 590" role="img" aria-label="Top: a battery gauge with 30 percent charge left, labelled state of charge, and 70 percent used, labelled depth of discharge. Below: bars of rated cycles. Lithium: 2500 cycles at 80 percent depth of discharge, 3000 at 70 percent, 5000 at 50 percent, highlighted. AGM lead-acid: 400 cycles at 80 percent, 600 at 50 percent, 1500 at 30 percent." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="590" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">SoC is what's left. DoD is what you've used.</text>
<rect x="40" y="66" width="650" height="76" rx="14" fill="#fff"/>
<path d="M235 66 H54 Q40 66 40 80 V128 Q40 142 54 142 H235 Z" fill="#9CC2FF"/>
<rect x="40" y="66" width="650" height="76" rx="14" fill="none" stroke="#0F1B2D" stroke-width="4"/>
<rect x="692" y="88" width="18" height="32" rx="5" fill="#0F1B2D"/>
<path d="M235 66 V142" stroke="#0F1B2D" stroke-width="3" stroke-dasharray="7 6"/>
<g fill="#0F1B2D" text-anchor="middle"><text x="137" y="102" font-size="22" font-weight="800">SoC 30 %</text><text x="137" y="125" font-size="14">still in the battery</text><text x="462" y="102" font-size="22" font-weight="800">DoD 70 %</text><text x="462" y="125" font-size="14">already used</text></g>
<text x="40" y="184" fill="#0F1B2D" font-size="17" font-weight="800">Lithium (LFP): rated cycles to 80 % capacity</text>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="160" y="200" width="225" height="38" rx="6" fill="#9CC2FF"/><rect x="160" y="250" width="270" height="38" rx="6" fill="#9CC2FF"/><rect x="160" y="300" width="450" height="38" rx="6" fill="#FFB020"/>
</g>
<text x="40" y="382" fill="#0F1B2D" font-size="17" font-weight="800">Lead-acid (AGM): rated cycles</text>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="160" y="398" width="36" height="38" rx="6" fill="#9CC2FF"/><rect x="160" y="448" width="54" height="38" rx="6" fill="#9CC2FF"/><rect x="160" y="498" width="135" height="38" rx="6" fill="#9CC2FF"/>
</g>
<g fill="#0F1B2D" font-size="15" font-weight="700" text-anchor="end"><text x="146" y="225">80 % DoD</text><text x="146" y="275">70 % DoD</text><text x="146" y="325">50 % DoD</text><text x="146" y="423">80 % DoD</text><text x="146" y="473">50 % DoD</text><text x="146" y="523">30 % DoD</text></g>
<g fill="#0F1B2D" font-size="18" font-weight="800"><text x="399" y="226">2500</text><text x="444" y="276">3000</text><text x="624" y="326">5000</text><text x="210" y="424">400</text><text x="228" y="474">600</text><text x="309" y="524">1500</text></g>
<text x="40" y="568" fill="#0F1B2D" font-size="14">Victron datasheets, one lithium and one AGM range. Other brands differ.</text>
</svg><figcaption>Less depth, more cycles. The effect is strong in both chemistries, but lithium starts from a much higher number.</figcaption></figure>

Think of the battery as a water tank. **SoC** is the water level. **DoD** is how far the level has dropped. **Cycle life** is how often you can empty and refill it before the tank itself has shrunk to 80 % of its first size.

| Term | Meaning | Example |
|---|---|---|
| SoC, state of charge | How full it is now | 30 % |
| DoD, depth of discharge | How much has been used | 70 % |
| SoH, state of health | Today's capacity against new | 92 % |
| Cycle | One discharge to a stated depth, then a full recharge | 80 % DoD cycle |
| Equivalent full cycle | Total energy ÷ nominal capacity | 2 × 50 % = 1 |
| Cycle life | Cycles until the stated end-of-life capacity | 3000 to 80 % |
| Calendar life | Years until end of life, even without use | 10 years |

## How deep should you go?

| Battery | Daily use | Occasional outage |
|---|---|---|
| Lithium (LFP) | 80–90 % DoD | to the maker's limit, often 90–95 % |
| Lead-acid (AGM, gel) | about 50 % DoD, or less | 80 % at most, then recharge soon |

These are planning values. The datasheet and the warranty decide for your battery. Going past the limit once won't ruin it. Doing it every day means you won't reach the rated number of cycles.

## More cycles doesn't always mean more energy

Here is the part that cycle numbers hide. Multiply the cycles by the DoD and you get the total energy a battery gives in its life, per kWh you buy:

| Battery | DoD | Rated cycles | Lifetime energy per nominal kWh |
|---|---|---|---|
| Lithium | 80 % | 2500 | 2000 kWh |
| Lithium | 70 % | 3000 | 2100 kWh |
| Lithium | 50 % | 5000 | 2500 kWh |
| AGM | 80 % | 400 | 320 kWh |
| AGM | 50 % | 600 | 300 kWh |
| AGM | 30 % | 1500 | 450 kWh |
| Gel | 80 % | 500 | 400 kWh |
| Gel | 50 % | 750 | 375 kWh |
| Gel | 30 % | 1800 | 540 kWh |

Two lessons:

- At 50 % DoD the lithium battery gives twice the cycles of 80 % DoD, but only **25 % more energy**. A larger battery pays back less than the cycle number suggests.
- Per kWh of nominal capacity, this lithium range delivers six to eight times the lifetime energy of AGM. Compare prices with that in mind, not only per kWh bought.

## Four conditions behind every cycle claim

"6000 cycles" is a marketing line until you know four things:

1. **DoD.** At 80 %, or at 100 %?
2. **End of life.** Until 80 %, 70 % or 60 % of the first capacity? A lower end point gives a bigger number for the same battery.
3. **Temperature.** Usually 25 °C. Your garage may not be.
4. **C-rate.** How fast it was charged and discharged.

One maker shows how much this matters. The same lithium module is rated for **over 6000 cycles** at 0.5C and 80 % DoD, and **over 3500** at 1C and 100 % DoD. See [C-rate explained](/guides/solar/ah-vs-kwh-vs-c-rate-home-battery/).

## Cycles are only half the story: age and heat

A battery also ages when it does nothing. Heat makes it faster. Victron's table for batteries on float shows how much:

| Average temperature | AGM | Gel | Long-life gel |
|---|---|---|---|
| 20 °C | 7–10 years | 12 years | 20 years |
| 30 °C | 4 years | 6 years | 10 years |
| 40 °C | 2 years | 3 years | 5 years |

Every 10 °C roughly halves the life.

Lithium lasts longer, but follows the same direction. A 2024 study at the Karlsruhe Institute of Technology tested LFP cells of the kind used in residential storage and found that temperature, rather than the number of cycles, dominated the capacity loss. So the battery's **location** can matter more than the DoD setting.

<pre class="fx">Years by cycles  = rated cycles ÷ cycles per year
Years by age     = calendar life at the real temperature
Expected life    ≈ the shorter of the two</pre>

In reality the two effects add up, so treat this as a best case.

## Reading the warranty

The warranty is the number the maker is ready to pay for. It normally has three limits, and the first one you reach ends it:

| Example | Years | Capacity at the end | Use limit |
|---|---|---|---|
| Tesla Powerwall, UK, Germany, France and others | 10 | 80 % | None for solar self-use and backup; otherwise 37.8 MWh |
| Tesla Powerwall, Italy, Spain and others | 10 | 70 % | Same |
| BYD HVS (from a reseller's comparison) | 10 | 60 % | About 3 MWh per kWh |

37.8 MWh on a 13.5 kWh battery is 2800 equivalent full cycles. Terms change by country and by revision, so read the document for your own market.

## Worked examples

### 1. Apartment, 2 kWh every evening

<pre class="fx">AGM, 50 % DoD      4.0 kWh bank,  600 cycles ÷ 365  = 1.6 years
Lithium, 80 % DoD  2.5 kWh bank, 2500 cycles ÷ 365  = 6.8 years</pre>

Daily cycling wears this AGM bank out in under two years. Note that 6.8 years isn't the day the lithium battery dies. It's the day it reaches 80 % of its first capacity, and it can keep working after that.

### 2. The same apartment, backup only

Now the battery works only in power cuts, 40 times a year, at 50 % DoD.

<pre class="fx">By cycles   600 ÷ 40                 = 15 years
By age      AGM at 20 °C / 30 °C     = 7–10 / 4 years</pre>

Age decides, and the cycle number doesn't matter. Money spent on a cooler place is worth more than money spent on extra capacity. For the capacity itself, see [how to size a battery for backup hours](/guides/solar/how-to-size-home-battery-backup-hours/).

### 3. House, 8 kWh every day: 10 kWh or 16 kWh?

Using the lithium figures above:

<pre class="fx">10 kWh at 80 % DoD   2500 cycles  6.8 years    20 MWh in total
16 kWh at 50 % DoD   5000 cycles  13.7 years   40 MWh in total</pre>

The larger battery costs about 1.6 times as much and gives twice the energy, **if** it isn't already too old by year 13. With a 10-year warranty, part of that benefit is a hope, not a promise. I'd choose the larger one for the longer backup, not for the cycle count.

### 4. Villa in the Gulf, battery in the garage

The plan shows AGM batteries for the gate, security and network, in a garage that averages 40 °C. Expected float life: 2 years. In an air-conditioned utility room at about 20 °C: 7 to 10 years. The room change costs a few metres of cable.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 62620 covers the performance of industrial lithium batteries, and IEC 61427-1 covers batteries for off-grid PV. I haven't verified a required DoD for homes; the maker's data decides. |
| **UK** | BS 7671:2018+A4:2026, Chapter 57, and PAS 63100:2024 cover safety and location. DoD and cycle life: not specified. |
| **EU** | Regulation (EU) 2023/1542, Article 10 and Annex IV: rechargeable industrial batteries above 2 kWh need performance and durability information, including expected life in cycles. Ask the seller for it. |
| **GCC** | No DoD or cycle-life rule verified. Ask for the warranty terms at high ambient temperature, and check with the local authority for storage rules. |
| **US** | The NEC covers installation and safety. DoD: not specified; follow the listing and the manual. |
| **Bangladesh** | Not specified in the documents I could verify. Ask for the cycle life **with its DoD** in writing. |

## In a KNX smart home

- **Read SoC and SoH.** Many hybrid inverters give both over Modbus. KNX shows SoC as a percentage (DPT 5.001). Record SoH once a month and you'll see the ageing curve before the client complains.
- **Set the limits first.** See [low-voltage cut-off and SoC limits](/guides/solar/battery-low-voltage-cut-off-soc-limits/) for the values in the inverter.
- **Change the reserve by season.** A higher minimum SoC in the months with outages, a lower one in summer. Let a KNX scene or schedule write it to the inverter, if the inverter allows it.
- **Avoid deep discharge with load control.** When SoC falls to 30 %, KNX can switch off comfort loads. The battery stops at a gentle depth and the essential loads run longer.
- **Cool the battery, not just the people.** A KNX temperature sensor next to the battery can start a fan or a small AC, and send an alarm above 35 °C.
- **Don't trust voltage alone.** A lithium battery's voltage hardly changes through most of its range. Take the SoC from the battery management system, not from a voltage sensor.

## Common mistakes

- Reading 30 % SoC as 30 % DoD.
- Comparing two cycle numbers with different DoD or end-of-life values.
- Cycling lead-acid batteries every day at 80 % DoD.
- Counting every small discharge as a full cycle.
- Buying extra capacity only to get more cycles, then losing the battery to heat.
- Leaving a battery empty for days after an outage.
- Reading "end of life" as "dead". It means a stated capacity, often 80 %.

## Designer's checklist

<ul class="check">
<li>Daily and emergency DoD limits written down separately.</li>
<li>Cycle life noted with its DoD, temperature, C-rate and end-of-life capacity.</li>
<li>Expected cycles per year calculated from the real daily kWh.</li>
<li>Life by cycles compared with life by age.</li>
<li>Average temperature of the battery's location checked over the year.</li>
<li>Warranty years, end capacity and throughput limit recorded for both options.</li>
<li>Minimum SoC and backup reserve set in the inverter at handover.</li>
<li>SoC and SoH visible in the KNX visualisation.</li>
</ul>

## How I handle this on a remote project

My BOQ compares the two battery options by lifetime energy and warranty, not only by kWh and price. The per-floor drawings show where the battery goes, and I ask for a photo and a temperature reading of that place before ordering. During remote commissioning I set the minimum SoC and the reserve with the client, and write both values in the handover document so nobody changes them by accident.
