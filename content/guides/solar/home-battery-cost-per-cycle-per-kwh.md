---
title: "Home Battery Cost per Cycle and per kWh: How to Compare Batteries Fairly"
slug: "home-battery-cost-per-cycle-per-kwh"
date: 2026-12-21T09:01:00+06:00
lastmod: 2026-12-21
label: "battery cost"
description: "Work out what a home battery really costs per kWh delivered: cycles, depth of discharge, calendar life, replacements and efficiency, with worked examples."
image: "/social/2026-12-21-home-battery-cost-per-cycle-per-kwh/banner.jpg"
tags: ["battery cost per kWh", "cost per cycle", "levelised cost of storage", "LCOS", "home battery payback", "AGM vs lithium cost", "LiFePO4 price", "cycle life", "home battery", "battery BOQ"]
answer: "Don't compare price tags. Compare **cost per kWh delivered**: everything you'll pay for the battery, divided by all the energy it will give you before it's worn out. Using one maker's cycle figures, a lithium (LFP) battery delivers about **6.7 times more lifetime energy** than an AGM battery of the same size, so for daily use it's cheaper even at several times the price. But count only the cycles you'll really use. In many homes the battery gets old before it runs out of cycles."
takeaways:
  - "Cost per kWh delivered = total lifetime cost ÷ lifetime kWh."
  - "Lifetime kWh = capacity × DoD × cycles. Leave out DoD and lead-acid looks twice as good."
  - "Per kWh bought: AGM gives about 300 kWh in its life, LFP about 2000 (Victron cycle figures)."
  - "Break-even: LFP wins for daily use below about 6.7 times the AGM price per kWh."
  - "Use the smaller number: rated cycles, or cycles per year × years."
  - "Add charging losses: energy in = energy out ÷ round-trip efficiency."
  - "For a battery that only waits for power cuts, cost per cycle is the wrong measure."
faq:
  - q: "How do you calculate battery cost per cycle?"
    a: "Add up what you'll pay over the battery's life (purchase, installation, maintenance, replacements) and divide by the number of cycles. It only compares batteries fairly if they give the same usable energy per cycle. If they don't, divide again by the usable kWh to get the cost per kWh delivered."
  - q: "What does a home battery cost per kWh in the UK?"
    a: "Published 2026 guides quote official medians for certified home retrofits of about £1,300 per kWh installed for small systems (1 to 5.99 kWh) and about £890 per kWh for 6 to 10.99 kWh. That's per kWh of capacity, once. The cost per kWh delivered is a different number, usually tens of pence."
  - q: "Is lithium cheaper than lead-acid in the long run?"
    a: "For daily cycling, almost always. For a backup battery that works a few times a year, a sealed lead-acid bank can cost less in total, because it dies of age before it uses its cycles."
  - q: "Does a longer warranty make the battery cheaper?"
    a: "It reduces your risk, and it's a better basis than the cycle number in the brochure. But a warranty isn't a free new battery at any time: it has a year limit, an energy limit and a remaining capacity figure."
  - q: "What is LCOS?"
    a: "Levelised cost of storage: the full professional version of this calculation. It adds the cost of money, yearly maintenance and charging energy, and gives a cost per kWh discharged. The simple method here is enough to compare two quotes."
  - q: "Will a battery pay for itself?"
    a: "Compare its cost per kWh delivered with what each stored kWh saves you. If storing costs 27p and it saves 20p, it doesn't pay on savings alone. You may still want it for backup or comfort. This is information, not financial advice."
sources:
  - "Victron Energy, [GEL and AGM batteries datasheet](https://cdn.enf.com.cn/z/pp/2024/5/b197812zjav6pudd/datasheet-gel-and-agm-batteries-en.pdf) (distributor copy): AGM 400 / 600 / 1500 cycles at 80 / 50 / 30 % DoD, float life by temperature. LFP cycle figures (2500 / 3000 / 5000 at 80 / 70 / 50 % DoD) as used in the [cycle life guide](/guides/solar/dod-soc-battery-cycle-life/)."
  - "PNNL, [LCOS estimates](https://www.pnnl.gov/projects/esgc-cost-performance/lcos-estimates) and [LCOS methodology](https://www.pnnl.gov/sites/default/files/media/file/LCOS%20Methodology.pdf): definition per kWh discharged, charging cost divided by round-trip efficiency."
  - "NREL, [ATB 2024, Residential battery storage](https://atb.nrel.gov/electricity/2024/residential_battery_storage): 85 % round-trip efficiency, 15-year life, 2.5 % of capital cost per year for operation and maintenance."
  - "Wattproof, [Home battery cost in the UK](https://wattproof.co.uk/guides/solar-battery-cost-uk) (reviewed 28 November 2026): quotes the DESNZ 2025/26 medians for certified retrofits. The government release itself wasn't readable for this guide."
  - "Europe-SolarStore, [Victron 12 V / 100 Ah AGM Super Cycle](https://www.europe-solarstore.com/batteries/battery-type/agm/victron-12v-100ah-agm-super-cycle-battery-m6.html): €270.00 with 21 % VAT listed separately, read in December 2026."
  - "Electricity Bill Calculator, [January 2027 price cap rates](https://www.electricitybillcalculator.com/news/january-2027-energy-price-cap-electricity-rates): 32.69p per kWh average unit rate, before VAT."
  - "HMRC, [VAT Notice 708/6](https://www.gov.uk/guidance/vat-on-energy-saving-materials-and-heating-equipment-notice-7086): zero rate for installed home batteries from 1 February 2024, energy-saving materials until 31 March 2027, then 5 %."
---

## The picture: from price tag to real cost

<figure class="dg"><svg viewBox="0 0 760 610" role="img" aria-label="Two columns compare one kilowatt-hour of AGM and one of lithium LFP. AGM: 50 percent depth of discharge times 600 cycles gives 300 kilowatt-hours in its life. LFP: 80 percent times 2500 cycles gives 2000 kilowatt-hours. Bars show the difference. The highlighted conclusion: for daily use LFP wins until its price per kilowatt-hour is more than 6.7 times the AGM price." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="610" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">What 1 kWh of battery gives you in its life</text>
<g fill="#fff" stroke="#0F1B2D" stroke-width="3"><rect x="40" y="72" width="330" height="190" rx="14"/><rect x="390" y="72" width="330" height="190" rx="14"/></g>
<g fill="#0F1B2D"><text x="64" y="108" font-size="19" font-weight="800">AGM lead-acid</text><text x="414" y="108" font-size="19" font-weight="800">Lithium (LFP)</text>
<g font-size="16"><text x="64" y="142">You buy</text><text x="64" y="170">You may use</text><text x="64" y="198">This many times</text><text x="414" y="142">You buy</text><text x="414" y="170">You may use</text><text x="414" y="198">This many times</text></g>
<g font-size="16" font-weight="700" text-anchor="end"><text x="346" y="142">1 kWh</text><text x="346" y="170">× 50 %</text><text x="346" y="198">× 600</text><text x="696" y="142">1 kWh</text><text x="696" y="170">× 80 %</text><text x="696" y="198">× 2500</text></g></g>
<g stroke="#0F1B2D" stroke-width="2"><path d="M64 212 H346"/><path d="M414 212 H696"/></g>
<g fill="#0F1B2D" font-size="18" font-weight="800"><text x="64" y="242">In its life</text><text x="346" y="242" text-anchor="end">300 kWh</text><text x="414" y="242">In its life</text><text x="696" y="242" text-anchor="end">2000 kWh</text></g>
<g fill="#0F1B2D" font-size="16" font-weight="700"><text x="40" y="312">AGM</text><text x="40" y="372">LFP</text></g>
<g stroke="#0F1B2D" stroke-width="3" fill="#9CC2FF"><rect x="100" y="290" width="84" height="34" rx="6"/><rect x="100" y="350" width="560" height="34" rx="6"/></g>
<g fill="#0F1B2D" font-size="15" font-weight="700"><text x="196" y="313">300 kWh</text><text x="380" y="373" text-anchor="middle">2000 kWh</text></g>
<rect x="40" y="416" width="680" height="82" rx="14" fill="#FFB020" stroke="#0F1B2D" stroke-width="3"/>
<g fill="#0F1B2D" text-anchor="middle"><text x="380" y="450" font-size="19" font-weight="800">2000 ÷ 300 ≈ 6.7</text><text x="380" y="478" font-size="15">Daily use: LFP wins while its price per kWh is under 6.7 × the AGM price</text></g>
<rect x="40" y="518" width="680" height="68" rx="14" fill="#fff" stroke="#0F1B2D" stroke-width="3" stroke-dasharray="8 6"/>
<g fill="#0F1B2D" text-anchor="middle" font-size="15"><text x="380" y="546" font-weight="700">Backup only, a few cycles a year?</text><text x="380" y="570">Then age decides, not cycles. Compare the cost per year instead.</text></g>
</svg><figcaption>Cycle figures from Victron. Another brand changes the numbers, not the method.</figcaption></figure>

Two quotes are on the table: a lead-acid bank and a lithium battery at three times the price per kWh. The cheap one looks sensible. Then you ask a different question: how much energy will each one give me before I have to buy it again?

## Four ways to state a price, and only one is fair

| Measure | Formula | Problem |
|---|---|---|
| Price per battery | – | Sizes differ |
| Price per kWh of capacity | Price ÷ rated kWh | Ignores DoD and life |
| Cost per cycle | Lifetime cost ÷ cycles | Only fair if the usable kWh is equal |
| **Cost per kWh delivered** | Lifetime cost ÷ lifetime kWh | Fair for daily use |

## The calculation

<pre class="fx">Lifetime kWh  = rated kWh × DoD × cycles you will really use
Lifetime cost = purchase + installation + maintenance
                + replacements in the period

Cost per kWh delivered = lifetime cost ÷ lifetime kWh</pre>

**"Cycles you will really use"** is where most calculations go wrong. Take the smaller of these two:

<pre class="fx">A   Rated cycles at your DoD          (datasheet)
B   Cycles per year × years of life   (your home, warranty)</pre>

A battery rated for 6000 cycles, used once a day, would need more than 16 years. If you expect it to last 10 or 15, you'll never see all 6000. Paying extra for a battery with 10,000 cycles on the label doesn't help if you use 300 a year.

### Then add three corrections

- **Charging losses.** To take 1 kWh out you must put more in. NREL uses 85 % round-trip efficiency for home batteries, so 1 kWh out needs 1.18 kWh in.
- **Fading.** A battery that falls from 100 % to 80 % gives about 90 % of its first capacity on average. Multiply the lifetime kWh by 0.9.
- **Your charging source.** Grid energy has a price. Solar isn't free either, if you could have been paid for exporting it.

Engineers use a complete version called **levelised cost of storage (LCOS)**, which also includes the cost of money. For choosing between two quotes, the short version is enough.

## AGM or lithium: the break-even price

This needs no currency. Per kWh you buy:

| Battery | DoD | Rated cycles | Energy in its life |
|---|---|---|---|
| AGM | 50 % | 600 | 300 kWh |
| AGM | 80 % | 400 | 320 kWh |
| Gel | 50 % | 750 | 375 kWh |
| LFP | 80 % | 2500 | 2000 kWh |
| LFP | 70 % | 3000 | 2100 kWh |

LFP at 80 % against AGM at 50 %: 2000 ÷ 300 = **6.7**. If AGM costs 225 per kWh, lithium is cheaper for daily use at anything below 1500 per kWh. And that's before counting the labour for changing the lead-acid bank again and again.

A real price for the AGM side: a 12 V 100 Ah AGM battery was listed at €270 before VAT in December 2026. It stores 1.2 kWh, so €225 per kWh.

<pre class="fx">€225 ÷ 300 kWh = €0.75 for every kWh delivered</pre>

That's for the battery only, before inverter, labour or charging. I used the maker's general AGM cycle figure, so treat it as an order of magnitude.

## Worked examples

### 1. Apartment: 5 kWh every day for 10 years

That's 3650 cycles.

<pre class="fx">AGM   5 ÷ 0.5  = 10 kWh bank     3650 ÷ 600  = 6.1 → 7 banks
LFP   5 ÷ 0.8  = 6.25 kWh        3650 ÷ 2500 = 1.5 → 2 batteries

AGM   70 kWh of batteries bought in 10 years
LFP   12.5 kWh of batteries bought in 10 years</pre>

At €225 per kWh, the AGM batteries cost €15,750 over ten years, for 18,250 kWh delivered: €0.86 per kWh. Lithium could cost up to €1,260 per kWh and still match it. An LFP model with a higher cycle rating wouldn't need the second battery at all.

The homeowner's view: six visits by an electrician and about 1.7 tonnes of old batteries to recycle, compared with one or two.

### 2. Two-storey house in the UK: does it pay?

A 10 kWh lithium battery at £890 per kWh installed, the median quoted for this size. It costs £8,900. I assume 80 % DoD, 300 cycles a year (winter has little solar), a rating of 6000 cycles, and 0.9 for fading.

<pre class="fx">10 years   10 × 0.8 × 3000 × 0.9 = 21,600 kWh    41p per kWh
15 years   10 × 0.8 × 4500 × 0.9 = 32,400 kWh    27p per kWh</pre>

The average UK unit rate under the price cap from January 2027 is reported as 32.69p per kWh before VAT. So even with free solar charging, this battery doesn't pay for itself in 10 years, but it does in 15. If you give up an export payment for each stored kWh, add it to the battery's cost, after dividing by the 0.85 efficiency.

Notice what decided the result: not the rated cycles, but the **years** and the **cycles per year**. More useful cycles (a cheap night tariff in winter) change the answer more than a better brand.

### 3. Villa: backup for a few power cuts a year

Say 10 cycles a year. In 8 years, that's 80 cycles. Neither battery is close to its limit, and cost per kWh delivered is enormous for both. It's the wrong question. Use the **cost per year of readiness**:

<pre class="fx">Cost per year = (price + installation) ÷ years until age kills it</pre>

Victron gives AGM a float life of 7–10 years at 20 °C, 4 years at 30 °C and 2 years at 40 °C. In a cool room, AGM can be the economical choice. In a hot garage in the Gulf it needs replacing every two years, and lithium in the same garage has its own temperature limits. Often the best investment is a cooler location. See [where to put the battery](/guides/solar/battery-storage-self-discharge-where-to-put-home-battery/).

## What belongs in "lifetime cost"

| Item | Lead-acid | Lithium |
|---|---|---|
| Purchase | Low, for double the capacity | High |
| Transport | High, heavy | Low |
| Installation | Repeated with every replacement | Usually once |
| Maintenance | Flooded: water and hydrometer checks | Almost none |
| Ventilation, floor loading | Often needed | Follow location rules |
| Inverter or charger | Same for both, unless a change is needed | Must be compatible with the BMS |
| Replacement | Several times with daily use | None or one |
| Disposal | Recycling, often with scrap value | Ask the supplier |

Don't write zero for lithium replacement "because there's a warranty". A warranty covers a failure within its years and its energy limit. After that, you pay.

## Regional rules

Codes don't set battery prices, but tax and support rules change the result.

| Region | What to check |
|---|---|
| **IEC** | No cost method verified. IEC 61427-1 describes cycle tests for batteries in off-grid PV. Compare cycle figures only if the test conditions match. |
| **UK** | Installed home batteries are zero-rated for VAT until 31 March 2027, then 5 %. A battery bought in a shop without installation is standard-rated. |
| **EU** | VAT and grants are national. The Batteries Regulation (EU) 2023/1542 brings more information on durability; check what applies to your battery size. |
| **GCC** | Residential tariffs differ a lot between countries, and a low one makes savings small. Check your own tariff and export rules first. |
| **US** | Tax credits have changed recently. Check the current federal and state position with a tax adviser before you include one. |
| **Bangladesh** | Prices and import duties change quickly: use a local quote. Frequent outages make backup hours more valuable than tariff savings. |

## In a KNX smart home

- **The cheapest stored kWh is the one you don't store.** Run the water heater, pool pump or EV charger from solar surplus with KNX, and you may need a smaller battery.
- **Move flexible loads first, then size the battery** for what's left in the evening. In example 2, every kWh of capacity you don't buy saves about £890.
- **Count the cycles.** Read the battery's energy counter over Modbus and show it on the visualisation. After a year you'll know your real cycles instead of a guess.
- **Raise the number of useful cycles.** In winter, KNX or the inverter can charge from a cheap night tariff when tomorrow's solar forecast is poor.
- **Avoid hidden standby.** A 40 W inverter and gateway load is about 350 kWh a year. Include it.

## Common mistakes

- Comparing price per kWh of capacity between lead-acid and lithium.
- Using 100 % of the rated capacity for lead-acid.
- Dividing by rated cycles that the home will never use.
- Comparing cycle numbers from different DoD, temperature or end-of-life conditions.
- Forgetting replacements, transport and labour.
- Forgetting charging losses.
- Using this method for a backup-only battery.
- Presenting a payback date to the client as a promise.

## Designer's checklist

<ul class="check">
<li>Use defined: daily cycling, backup, or both.</li>
<li>Usable kWh per day and cycles per year estimated.</li>
<li>Rated cycles taken at the planned DoD, with the end-of-life percentage.</li>
<li>Smaller of rated cycles and yearly cycles × years used.</li>
<li>Installation, transport and replacements included for both options.</li>
<li>Round-trip efficiency and fading applied.</li>
<li>VAT, grants and export payment checked on the date of the quote.</li>
<li>Assumptions written next to the result.</li>
</ul>

## How I handle this on a remote project

My BOQ always has two brand options, and for batteries I add two lines under each: usable kWh and cost per kWh delivered, with the assumptions visible. The client can change the years or the cycles and see the result move. Before that, during the blueprint, I check which loads KNX can shift, because a smaller battery is the easiest saving.

Next: [DoD, SoC and cycle life](/guides/solar/dod-soc-battery-cycle-life/) for the cycle figures, [battery chemistries compared](/guides/solar/home-battery-chemistries-compared/) for the wider choice, and [how to size a battery for backup hours](/guides/solar/how-to-size-home-battery-backup-hours/).
