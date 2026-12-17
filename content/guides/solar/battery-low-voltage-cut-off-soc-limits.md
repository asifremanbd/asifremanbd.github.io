---
title: "Battery Low-Voltage Cut-Off and SoC Limits: What to Set in the Inverter"
slug: "battery-low-voltage-cut-off-soc-limits"
date: 2026-12-17T09:01:00+06:00
lastmod: 2026-12-17
label: "battery settings"
description: "Which minimum SoC, shutdown, restart and low-voltage cut-off to set for a lithium or lead-acid home battery, why voltage misleads, and worked examples."
image: "/social/2026-12-17-battery-low-voltage-cut-off-soc-limits/banner.jpg"
tags: ["low-voltage cut-off", "low voltage disconnect", "minimum SoC", "battery shutdown", "backup reserve", "BMS", "hybrid inverter settings", "dynamic cut-off", "LiFePO4 voltage", "home battery"]
answer: "For a lithium (LFP) home battery, control by **state of charge**, not voltage. A good starting point: alarm at **20 %**, inverter shutdown at **10 %**, restart at **25 % or more**, and a separate **backup reserve** above that for power cuts. The battery's own BMS is the last protection, not the daily limit. For lead-acid, stop at about **50 %**, measured by a battery monitor, with a voltage cut-off as a second line. Always check the battery manual first, because its limits win."
takeaways:
  - "Four limits, in this order: backup reserve, low alarm, inverter shutdown, BMS cut-off."
  - "LFP starting point: alarm 20 %, shutdown 10 %, restart 25 % or higher."
  - "Lead-acid: stop near 50 % SoC. Use a battery monitor, not voltage alone."
  - "The same AGM battery at 50 % can read 12.2 V at rest and about 11.6 V under load."
  - "The BMS is an emergency brake. If it trips often, the inverter settings are wrong."
  - "Leave a gap between shutdown and restart, or the power will switch on and off."
  - "After a full discharge, recharge soon. One maker asks for it within 12 hours."
faq:
  - q: "What should the minimum SoC be for a lithium home battery?"
    a: "Ten percent is a common inverter setting, and one battery maker's setup guide uses 10 % for several inverter brands. Follow your battery's manual: a battery with 90 % allowed depth of discharge needs at least 10 % minimum. In homes with power cuts, set the backup reserve higher than that."
  - q: "What is the low-voltage cut-off for a 48 V lithium battery?"
    a: "It depends on the number of cells. For Pylontech's 15-cell batteries, Victron recommends an inverter shutdown at 44 V and restart at 48 V, and the battery protects itself at 44.5 V. A 16-cell battery (51.2 V nominal) needs higher values. Never copy a voltage from a battery with a different cell count."
  - q: "What voltage is 50 % on a 12 V lead-acid battery?"
    a: "At rest, about 12.1 V for flooded, 12.2 V for AGM and 12.4 V for gel, according to Trojan. Under load it's lower: Rolls gives about 11.6 V. So the number only makes sense if you know whether current is flowing."
  - q: "What is the difference between minimum SoC and backup reserve?"
    a: "The reserve is kept for power cuts: with the grid on, the inverter stops there. The minimum or shutdown SoC is the real end: below it the inverter stops supplying even during an outage. On some inverters one setting does both jobs, so check the manual."
  - q: "Why does my battery shut down at 20 % when I set 10 %?"
    a: "Common reasons: the voltage cut-off is reached first because of a heavy load, thin cables or a cold battery, or the SoC reading has drifted. Charge to 100 % so the BMS can correct its reading, then check the voltage at the inverter under load."
  - q: "Can KNX control the battery cut-off?"
    a: "KNX should switch loads off earlier, so that the cut-off is never reached. The protection itself must stay in the inverter and the BMS, because they have to work even if the bus is down."
sources:
  - "Victron Energy, [ESS design and installation manual, 6. Controlling depth of discharge](https://www.victronenergy.com/media/pg/Energy_Storage_System/en/controlling-depth-of-discharge.html): minimum SoC, BatteryLife, dynamic cut-off table and sustain voltage."
  - "Victron Energy, [Pylontech compatibility page](https://www.victronenergy.com/live/battery_compatibility:pylontech_phantom?do=export_pdf) (updated October 2026): shutdown 44 V, restart 48 V, dynamic cut-off 46 V, battery protection at 44.5 V, discharge limit 0 A at 47 V."
  - "Pylontech, [US5000 operation manual](https://www.solar4rvs.com.au/assets/brochures/PYL-US5000B.pdf): 95 % depth of discharge with full communication, protection at 44.5 V, slow charge below 45 V, recharge within 12 hours after full discharge."
  - "Sunsynk, [Understanding the battery settings](https://sunsynk.freshdesk.com/support/solutions/articles/103000242836-understanding-the-battery-settings): shutdown, low battery and restart; at least 5 % between low battery and shutdown."
  - "Solis, [Battery, energy storage and export power settings explained](https://usservice.solisinverters.com/support/solutions/articles/73000670488-battery-energy-storage-export-power-settings-explained): over-discharge SoC 5–40 %, reserved SoC 5–100 %, default 80 %."
  - "Pytes, [Inverter guides](https://www.pytesess.com/support/8540.html): settings for Solis, Sol-Ark, Deye, Victron, SMA and Growatt inverters."
  - "SMA, [Battery management, state of charge ranges](https://manuals.sma.de/STPxx3SE40/en-US/2048619147.html): self-consumption, backup, lower discharge limit and deep discharge protection ranges."
  - "Trojan, [User's guide](https://cdn.shopify.com/s/files/1/0656/3128/9563/files/Trojan_User_Guide.pdf), Table 7: open-circuit voltage against state of charge; rest of at least 6 hours; not more than 80 % depth of discharge."
  - "Rolls, [Voltage readings and state of charge](https://support.rollsbattery.com/en/support/solutions/articles/10372-voltage-readings-state-of-charge): voltage under load, 11.58 V at 50 % and 10.50 V at 0 %."
  - "SELECT, [BS 7671 Amendment 4:2026, what's new](https://select.org.uk/common/uploaded%20files/Technical/FreeDownloads/2026_Amendment_4_Whats_New.pdf): scope of Chapter 57."
---

## The picture: four limits on one battery

<figure class="dg"><svg viewBox="0 0 760 620" role="img" aria-label="A vertical battery with four limits. From 100 to 40 percent: daily solar use. At 40 percent: backup reserve, the inverter stops daily discharge when the grid is on. At 20 percent: alarm, shed loads. At 10 percent, highlighted: inverter shutdown. Near zero: BMS cut-off, emergency only. An arrow on the right shows restart at 25 percent or higher." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="620" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="20" font-weight="800">Lithium battery: four limits, top to bottom</text>
<rect x="110" y="70" width="60" height="18" rx="5" fill="#0F1B2D"/>
<rect x="50" y="88" width="180" height="480" rx="16" fill="#fff"/>
<path d="M66 88 H214 Q230 88 230 104 V376 H50 V104 Q50 88 66 88 Z" fill="#9CC2FF"/>
<rect x="50" y="376" width="180" height="96" fill="#DCE8FB"/>
<rect x="50" y="472" width="180" height="48" fill="#FFB020"/>
<path d="M50 520 H230 V552 Q230 568 214 568 H66 Q50 568 50 552 Z" fill="#0F1B2D"/>
<rect x="50" y="88" width="180" height="480" rx="16" fill="none" stroke="#0F1B2D" stroke-width="4"/>
<g fill="#0F1B2D" text-anchor="middle" font-size="16" font-weight="700"><text x="140" y="226">Daily solar use</text><text x="140" y="430">Kept for outages</text><text x="140" y="502">Last warning</text><text x="140" y="550" fill="#fff">Do not use</text></g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" fill="none"><path d="M236 376 H290"/><path d="M236 472 H290"/><path d="M236 520 H268 V516 H290"/><path d="M236 560 H268 V582 H290"/></g>
<g fill="#0F1B2D"><text x="300" y="370" font-size="18" font-weight="800">40 %  Backup reserve</text><text x="300" y="392" font-size="14">Grid on: the inverter stops here. Your choice.</text>
<text x="300" y="446" font-size="18" font-weight="800">20 %  Alarm</text><text x="300" y="467" font-size="14">KNX switches off what isn't essential.</text>
<text x="300" y="516" font-size="18" font-weight="800">10 %  Inverter shutdown</text><text x="300" y="537" font-size="14">Backup output goes off. This is your real cut-off.</text>
<text x="300" y="582" font-size="18" font-weight="800">BMS cut-off</text><text x="300" y="603" font-size="14">The battery protects itself. Should never happen.</text></g>
<rect x="300" y="100" width="420" height="200" rx="14" fill="#fff" stroke="#0F1B2D" stroke-width="3"/>
<g fill="#0F1B2D"><text x="322" y="136" font-size="18" font-weight="800">And on the way back up</text><text x="322" y="168" font-size="15">Restart the output at 25 % or higher.</text><text x="322" y="194" font-size="15">If shutdown and restart are too close, the</text><text x="322" y="216" font-size="15">voltage recovers, the loads return, and the</text><text x="322" y="238" font-size="15">power goes off again, many times.</text><text x="322" y="276" font-size="15" font-weight="700">These are starting values. The manual decides.</text></g>
</svg><figcaption>The reserve is a choice about comfort and cost. The shutdown is about protecting the battery.</figcaption></figure>

A battery needs a point where it stops giving energy. Below that point the cells age faster, or are damaged. Homeowners know this from a phone that turns itself off at 1 %. A home battery works the same way, with one difference: you, or your installer, choose where it stops.

## Who does what

| Limit | Who acts | What happens |
|---|---|---|
| **Backup reserve** | Inverter, only while the grid is on | House goes back to the grid; the rest waits for an outage |
| **Low battery alarm** | Inverter | Warning only. The best moment for KNX to shed loads |
| **Shutdown / minimum SoC / LVD** | Inverter | Battery stops discharging; backup output goes off |
| **BMS cut-off** | Battery | Battery disconnects itself. May need a manual restart |

The names change by brand. This table helps when you open the menu:

| Brand | Names to look for |
|---|---|
| Sunsynk, Deye, Sol-Ark | Shutdown, Low Batt, Restart |
| Solis | Over Discharge SOC, Recovery SOC, Force Charge SOC, Batt Reserved |
| Victron | Minimum SoC, dynamic cut-off, sustain voltage, DC input low shut-down |
| SMA | Minimum width of backup power area, lower battery discharge limit |

## What to set: lithium (LFP)

| Setting | Starting value | Reason |
|---|---|---|
| Backup reserve | 20–80 % | Depends on your outages. [Calculate it](/guides/solar/how-to-size-home-battery-backup-hours/) |
| Low battery alarm | 20 % | Time to react |
| Shutdown | 10 % | Matches 90 % depth of discharge |
| Restart | 25 % or higher | Enough energy to keep running |

These aren't invented. One battery maker, Pytes, publishes settings for several inverters: 10 % minimum on Victron, SMA, Growatt and Luxpower; shutdown 10 %, low battery 20 % and restart 25 % on Sol-Ark; restart 40 % on Deye; and 20 % over-discharge limit on Solis. Sunsynk asks for at least 5 % between the alarm and the shutdown, and suggests about 5 % above the battery's own limit.

Some batteries allow more. Pylontech permits 95 % depth of discharge, but only when the inverter fully follows its communication protocol.

**Why not set 0 %?** The inverter and the BMS use a little power even when the output is off. If a 5.12 kWh battery stops at 5 %, only 0.26 kWh is left. A 30 W standby load empties it in about 8 hours. If the sun doesn't return the next morning, the battery may be too low to start by itself.

## What to set: lead-acid

Stop at about **50 %** for daily use. Trojan's absolute limit is 80 % depth of discharge, so 20 % SoC is the floor, not the plan.

The difficult part is measuring 50 %. Look at one 12 V battery at the same state of charge:

| Condition at 50 % SoC | Voltage | Source |
|---|---|---|
| Flooded, rested for hours | 12.10 V | Trojan |
| AGM, rested for hours | 12.24 V | Trojan |
| Gel, rested for hours | 12.36 V | Trojan |
| Deep-cycle, under load | 11.58 V | Rolls |

Set the cut-off at 12.2 V and a heavy load will trip it on a battery that's still about three-quarters full (Rolls: 12.06 V under load at 75 %). Set it at 11.6 V and a small load will pull the battery far below 50 % before the voltage gets there. **A single fixed voltage is wrong most of the time.**

There are two solutions:

1. **A battery monitor with a shunt.** It counts the amp-hours in and out and gives a real SoC. Let the inverter stop at 50 % from that value.
2. **A cut-off that moves with the current.** Victron calls it dynamic cut-off. The higher the current, the lower the allowed voltage.

Victron's table, for a 48 V system:

| Discharge current | Gel or AGM | LFP, 16 cells | LFP, 15 cells |
|---|---|---|---|
| 0.005 C (tiny load) | 48.0 V | 52.0 V | 48.8 V |
| 0.25 C | 46.6 V | 50.0 V | 46.9 V |
| 0.7 C | 45.6 V | 49.2 V | 46.1 V |
| 2 C | 44.8 V | 48.0 V | 45.0 V |

For 24 V, divide by two. For 12 V, divide by four. See how the two lithium columns differ by about 3 V: a 15-cell and a 16-cell battery are both sold as "48 V". Check the cell count before you type a voltage.

New to C? Read [Ah vs kWh vs C-rate](/guides/solar/ah-vs-kwh-vs-c-rate-home-battery/).

## Why voltage fails for lithium

An LFP battery keeps almost the same voltage through most of its range, then falls quickly near the end. One installer's reading on a Pylontech system was still 48.5 V at 25 % SoC. The voltage tells you nothing until it's nearly too late.

So the battery and inverter should talk through a **CAN or RS485** cable. The battery sends its SoC and the current it allows. On the Pylontech and Victron combination, the battery lowers the allowed discharge current to 0 A at 47 V, long before its own protection acts at 44.5 V.

The voltage settings still matter. They're the second line if the cable fails.

<pre class="fx">1st line   SoC from the BMS       alarm 20 %, shutdown 10 %
2nd line   voltage in inverter    value from the compatibility list
3rd line   BMS cut-off            fixed by the battery maker</pre>

Two things make a reading wrong: **drift** and **voltage drop**. SoC is counted, so small errors add up until the battery reaches 100 % again. Let it charge fully from time to time. And a thin or long DC cable makes the inverter see a lower voltage than the battery has.

## Worked examples

### 1. House, 10.24 kWh lithium, hybrid inverter

Settings: reserve 40 %, alarm 20 %, shutdown 10 %, restart 25 %.

<pre class="fx">Daily use    10.24 × (100 − 40) %         = 6.1 kWh
In outage    10.24 × (40 − 10) % × 0.95   = 2.9 kWh at the sockets
At 500 W     2.9 ÷ 0.5                    = 5.8 hours, worst case</pre>

"Worst case" means that the grid fails right after the evening use. The client can decide: 5.8 hours guaranteed, or a higher reserve and less solar use.

### 2. Apartment, 24 V AGM bank, 150 Ah

Average load 300 W through a small inverter at 90 % efficiency.

<pre class="fx">Battery current   300 ÷ (0.90 × 24)     = 13.9 A = 0.09 C
Usable at 50 %    24 × 150 × 0.5        = 1.8 kWh
Runtime           1.8 × 0.90 ÷ 0.3      = 5.4 hours</pre>

I'd set the battery monitor to stop at 50 % and put the voltage cut-off at 23.2 V (2 × 11.58 V) as the second line. At this light load, voltage alone would let the battery go well below 50 %.

### 3. Villa in the Gulf, 15.36 kWh lithium

The load is 2.5 kW with air conditioning and 1.0 kW without. The battery starts full, and shutdown is at 10 %.

<pre class="fx">No shedding       15.36 × 0.90 × 0.95 ÷ 2.5   = 5.3 hours

Shed AC at 40 %
  100 → 40 %      15.36 × 0.60 × 0.95 ÷ 2.5   = 3.5 hours
  40 → 10 %       15.36 × 0.30 × 0.95 ÷ 1.0   = 4.4 hours
  Total                                       = 7.9 hours</pre>

Same battery, same cut-off, about 50 % more time. The gain comes from acting **before** the shutdown.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | No minimum SoC for homes that I could verify. IEC 62619 covers the safety of industrial lithium batteries. The battery manual sets the limit. |
| **UK** | BS 7671:2018+A4:2026, Chapter 57 covers stationary batteries, including the power conversion equipment and the energy management system. A cut-off value: not specified in the summaries I read. |
| **EU** | Not specified. Follow the battery and inverter manuals, or you may lose the warranty. |
| **GCC** | No cut-off value verified. Check with the local authority, and ask the maker about settings for high temperatures. |
| **US** | No percentage verified in the NEC. Use battery and inverter combinations that are listed or approved together, and follow their instructions. |
| **Bangladesh** | Not specified in the documents I could verify. Many home systems still use lead-acid, so the voltage setting needs the most care. |

## In a KNX smart home

- **Shed early, in steps.** Use threshold objects on the SoC value (DPT 5.001): AC at 40 %, comfort sockets at 30 %, everything except lights, fridge and network at 20 %.
- **Add a gap.** Switch off at 40 %, but allow back on only at 50 %. Without that gap, the AC starts and stops around the limit.
- **Shed only in an outage.** Combine SoC with the inverter's "grid lost" signal. On a normal evening, 40 % isn't an alarm.
- **Put the KNX power supply on the backup circuit**, or the logic dies with the lights.
- **Warn people.** A message at 20 % and a red symbol on the touch panel are better than a dark house.
- **Watch for a lost connection.** If the SoC value doesn't update for a few minutes, treat it as unknown and shed the big loads. A frozen 75 % is dangerous.
- **Don't build the protection in KNX.** KNX improves comfort. The inverter and the BMS protect the battery.

## Common mistakes

- Using the BMS cut-off as the daily limit.
- Choosing "lithium 48 V" in the menu without checking the cell count.
- Copying lead-acid voltages to a lithium battery, or the other way round.
- Setting restart just above shutdown.
- Setting a backup reserve in the app and thinking it also protects the battery in an outage.
- Forgetting the communication cable, so the inverter guesses from voltage.
- Leaving the system shut down for a week after a long outage.
- Never letting the battery reach 100 %, then trusting the SoC.

## Designer's checklist

<ul class="check">
<li>Battery manual read: allowed depth of discharge, cell count, protection voltage.</li>
<li>Battery and inverter found on the maker's compatibility list.</li>
<li>CAN or RS485 connection working, and SoC equal in both apps.</li>
<li>Reserve, alarm, shutdown and restart written in the handover document.</li>
<li>At least 5 % between alarm and shutdown, and a clear gap to restart.</li>
<li>Voltage cut-off set as the second line, with the correct cell count.</li>
<li>Lead-acid: shunt battery monitor included in the BOQ.</li>
<li>KNX load shedding starts above the alarm level.</li>
<li>Test done: grid off, loads shed, shutdown and restart observed.</li>
</ul>

## How I handle this on a remote project

The battery settings are a page in my design, not a decision for the last day on site. I list the reserve, alarm, shutdown and restart values next to the KNX shedding steps, so both systems agree. During remote commissioning the electrician switches off the grid, I watch the SoC and the KNX telegrams, and we check each step in order. The final values go into the handover file with a photo of the inverter screen.

Next, see [DoD, SoC and cycle life](/guides/solar/dod-soc-battery-cycle-life/) to understand what these limits do to the battery's life.
