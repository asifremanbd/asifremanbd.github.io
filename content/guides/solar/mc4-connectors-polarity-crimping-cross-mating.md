---
title: "MC4 Connectors: Polarity, Crimping and Cross-Mating Risk"
slug: "mc4-connectors-polarity-crimping-cross-mating"
date: 2026-12-12T09:02:00+06:00
lastmod: 2026-12-12
label: "DC connectors"
description: "How MC4 solar connectors work, how to check polarity, crimp them properly and why mixing 'MC4-compatible' brands is a fire risk. IEC, BS 7671, NEC 690.33."
image: "/social/2026-12-12-mc4-connectors-polarity-crimping-cross-mating/banner.jpg"
tags: ["MC4 connector", "MC4 polarity", "MC4 crimping", "cross-mating", "IEC 62852", "NEC 690.33", "IEC 60364-7-712", "PV connector fire risk", "Stäubli"]
answer: "An MC4 is a single-pole, locking DC plug-and-socket (IP68 when mated) for PV cables, rated **1000 V DC** (1500 V versions exist) and up to **39 A** on 4–6 mm² cable. Polarity on panel leads is **commonly** + on the female (socket) coupler and − on the male, but it isn't guaranteed, so check the junction-box marking or a meter. Crimp only with the maker's tool, and **never mate connectors of different brands**: IEC 60364-7-712 requires the same type from the same manufacturer, and fire studies found mixed-brand pairs among the biggest DC-side risks."
takeaways:
  - "Polarity is a convention, not a rule: + lead often ends in the female (socket) coupler. Always confirm with the junction-box marking or a meter before connecting."
  - "'MC4-compatible' isn't the same as MC4. IEC 60364-7-712 (712.526): mated connectors must be the same type from the same manufacturer."
  - "NEC 690.33(C): different brands only if listed and identified for intermatability per the manufacturer's instructions."
  - "Crimp with the manufacturer's crimp tool, strip to the specified length (6–7.5 mm on common Stäubli MC4 variants), and pull-test every contact."
  - "Tighten the cap nut with the specified spanners or torque tool. Pliers crack housings; finger-tight lets water in."
  - "Never disconnect under load. An MC4 has no breaking capacity: isolate at the DC switch first."
  - "Test before you connect: polarity, string Voc and insulation resistance (IEC 62446-1, 6.2, 6.4, 6.7)."
faq:
  - q: "Which MC4 is male and which is female?"
    a: "In Stäubli's naming, PV-KBT4 is the socket (female coupler) and PV-KST4 is the plug (male coupler). The names refer to the housing, so look at the part number or the catalogue drawing rather than guessing from shape."
  - q: "Is the positive panel lead always on the female MC4?"
    a: "Usually, but not always. Retailers and installers report + on the female coupler as the common convention, and none of the major module manuals I checked guarantees it. The junction box is marked + and −; confirm with a meter before you make a string."
  - q: "Can I connect a Stäubli MC4 to a different brand's 'MC4-compatible' connector?"
    a: "Not without both manufacturers approving it. IEC 60364-7-712 requires mated plugs and sockets to be of the same type from the same manufacturer; NEC 690.33(C) allows different brands only if listed and identified for intermatability. Module makers such as LONGi and Trina say the same in their manuals. Tolerances differ between brands, contact resistance rises, and the joint heats."
  - q: "What do I do if my panels have one brand and the inverter another?"
    a: "Make an adapter at the right point: a short cable with the panel's connector brand on one end and the inverter's on the other, each crimped with its own tool. The two brands then never touch each other."
  - q: "Can I crimp MC4s with ordinary pliers?"
    a: "No. A pliers crimp can look fine and pass a pull test, but have high contact resistance that heats up under load. Stäubli specifies its own crimping pliers and an inspection of the crimp; MCS and Australian rules also require a crimp tool approved by the connector manufacturer."
  - q: "Do MC4 connectors need to be waterproof when unplugged?"
    a: "Unmated, a Stäubli MC4 is only IP2X (finger-safe), not waterproof. Fit the protective caps on any connector left open during installation, and keep mated connectors off the roof surface where water collects."
  - q: "Why does the US require arc-fault protection?"
    a: "Because a bad DC joint can arc continuously. NEC 690.11 requires listed PV arc-fault protection for PV DC circuits of 80 V or more on or in buildings (with exceptions for metal raceway and some other methods). IEC 63027:2023 is the international product standard for DC arc detection."
sources:
  - "Stäubli Electrical Connectors, MC4 assembly instructions MA231 (index o, December 2025): PV-KBT4 socket / PV-KST4 plug; strip length 6–7.5 mm for /2.5, /6 and /10 variants, 8.5–10 mm for /5 and /8; PV-CZM crimping pliers (MA704); crimp inspection to IEC 60352-2; insert contact until it clicks and pull-check; PV-PST test pin; cap nut with PV-MS spanners or PV-WZ-TORQUE-SET; mate until click and pull-check; unmate with tool; never disconnect under load; do not mate with other manufacturers' connectors."
  - "Stäubli PV main catalogue, MC4 technical data: 1000 V DC (IEC 62852), 1500 V DC to 2PfG 2330 for restricted access; rated current (TÜV, 85 °C) 17 A 1.5 mm², 22.5 A 2.5 mm², 39 A 4 and 6 mm², 45 A 10 mm²; IP65 and IP68 (1 m, 1 h) mated, IP2X unmated; contact resistance ≤ 0.25 mΩ; −40 to +85 °C (upper limit 105 °C); safety class II."
  - "Stäubli, statement on cross-connection and product liability (3 March 2022), quoting IEC 60364-7-712:2017 clause 712.526: 'Male and female connectors mated together shall be of the same type from the same manufacturer.' IEC 60364-7-712:2025 (edition 3.0) replaces the 2017 edition; clause 712.526 retained."
  - "IEC 62852:2014 / EN 62852:2015, Connectors for DC-application in photovoltaic systems – Safety requirements and tests: connectors without breaking capacity; 5.2.1 l) 'Do not disconnect under load' marking (IEC 60417-6070)."
  - "NFPA 70, NEC 2020 and 2023, 690.33(C): 'Where mating connectors are not of the identical type and brand, they shall be listed and identified for intermatability, as described in the manufacturer's instructions.' NEC 2026: '…as documented by both manufacturers.'"
  - "NEC 2023, 690.11: arc-fault circuit protection (DC) for PV system DC circuits of 80 V DC or greater on or in buildings. Summary by Mike Holt, EC&M (July 2024)."
  - "TÜV Rheinland, Fraunhofer ISE et al., 'Assessing Fire Risks in Photovoltaic Systems and Developing Safety Concepts for Risk Minimization' (2nd German edition 2015; English translation June 2018, US DOE): about 430 fire or overheating cases, about 210 caused by the PV system; DC plugs the second most frequent defect location after modules; §3.5.2.1 'The greatest risks lie in the pairing of connectors of different makes.'"
  - "LONGi Hi-MO module installation manual §7.3 ('Do not connect different connectors (brand and model) together'); Trina Solar Vertex installation manual §6.4.2 (same model or Trina-approved connectors), §6.1 and §6.4.1 (no mating under load; verify voltage and polarity of each string before parallel connection); Jinko Solar installation manual §2.2(f) (do not disconnect under load)."
  - "IEC 62446-1:2016+AMD1:2018, test sequence category 1 (5.3.4): 6.1 continuity of earthing and bonding; 6.2 polarity test; 6.3 combiner box test; 6.4 string open-circuit voltage; 6.5 string current; 6.6 functional tests; 6.7 insulation resistance."
  - "SELECT, 'Prevent. Protect. Power up your PV systems confidently' (citing BS 7671:2018+A4:2026): different connector systems are not intermated unless specifically approved by the relevant manufacturer."
  - "NT WorkSafe, Electrical safety bulletin, 'Identifying mismatched d.c. connectors in solar PV installations' (26 August 2024), AS/NZS 5033:2021: only connectors of the same type from the same manufacturer may be mated; 4.3.9.1 manufacturer-approved crimp tool."
  - "DEWA, Standards for DRRG, version 3.0 (December 2023): Appendix C.5 connectors to IEC 62852, intermatability of field-assembled connectors per UL 6703; D.5.1.2.2 insulation test at 1000 V DC, string insulation ≥ 5 MΩ dry."
  - "MCS MIS 3002:2025 v1.0, 3.6.3–3.6.4: DC connectors, protection from water ingress and correct crimp tools."
  - "Jinko Solar JKM440N-54HL4R-V datasheet: Voc 39.38 V, Imp 13.41 A."
---

## One connector pair, done right

<figure class="dg"><svg viewBox="0 0 760 520" role="img" aria-label="Diagram of two solar panels joined in series with MC4 connectors. Each panel's junction box has a plus lead ending in a female coupler and a minus lead ending in a male coupler, the common convention, to be confirmed. Panel 1 minus male plugs into panel 2 plus female. Below, three cases: same brand same type, correct; brand A into brand B, marked as a fire risk in yellow; plus into plus, impossible because two females don't mate. Footer: crimp with the maker's tool, pull-test, tighten to spec, never unplug under load." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="520" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="19" font-weight="800">Series link between two panels</text>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round">
<rect x="40" y="70" width="250" height="120" rx="10" fill="#9CC2FF"/>
<rect x="470" y="70" width="250" height="120" rx="10" fill="#9CC2FF"/>
<rect x="125" y="160" width="80" height="34" rx="6" fill="#fff"/>
<rect x="555" y="160" width="80" height="34" rx="6" fill="#fff"/>
</g>
<g fill="#0F1B2D" font-size="15" font-weight="800" text-anchor="middle">
<text x="165" y="120">Panel 1</text><text x="595" y="120">Panel 2</text>
</g>
<g fill="#0F1B2D" font-size="12" text-anchor="middle"><text x="165" y="182">junction box</text><text x="595" y="182">junction box</text></g>
<g stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" fill="none">
<path d="M135 194 V250 H80"/><path d="M195 194 V250 H330"/>
<path d="M565 194 V250 H430"/><path d="M625 194 V250 H690"/>
</g>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="330" y="236" width="50" height="28" rx="6" fill="#0F1B2D"/>
<rect x="380" y="232" width="50" height="36" rx="6" fill="#fff"/>
<rect x="40" y="232" width="44" height="36" rx="6" fill="#fff"/>
<rect x="680" y="236" width="44" height="28" rx="6" fill="#0F1B2D"/>
</g>
<g fill="#0F1B2D" font-size="13" text-anchor="middle">
<text x="372" y="290" text-anchor="end">− male</text><text x="390" y="290" text-anchor="start">+ female</text>
<text x="40" y="290" text-anchor="start">+ female</text><text x="724" y="290" text-anchor="end">− male</text>
<text x="380" y="314" font-weight="800">click + pull test</text>
</g>
<text x="380" y="214" fill="#0F1B2D" font-size="12" text-anchor="middle">common convention: confirm with a meter</text>
<g stroke="#0F1B2D" stroke-width="3">
<rect x="40" y="340" width="216" height="96" rx="12" fill="#fff"/>
<rect x="272" y="340" width="216" height="96" rx="12" fill="#FFB020"/>
<rect x="504" y="340" width="216" height="96" rx="12" fill="#fff"/>
</g>
<g fill="#0F1B2D" text-anchor="middle">
<text x="148" y="372" font-size="15" font-weight="800">Brand A ↔ Brand A</text>
<text x="148" y="396" font-size="14">same type, same maker</text>
<text x="148" y="420" font-size="14" font-weight="800">✓ correct</text>
<text x="380" y="372" font-size="15" font-weight="800">Brand A ↔ Brand B</text>
<text x="380" y="396" font-size="14">'MC4-compatible'</text>
<text x="380" y="420" font-size="14" font-weight="800">✗ heat and fire risk</text>
<text x="612" y="372" font-size="15" font-weight="800">+ ↔ +</text>
<text x="612" y="396" font-size="14">two females</text>
<text x="612" y="420" font-size="14" font-weight="800">won't mate: check polarity</text>
</g>
<text x="380" y="476" fill="#0F1B2D" font-size="15" text-anchor="middle">Crimp with the maker's tool · pull-test every contact · tighten to spec</text>
<text x="380" y="500" fill="#0F1B2D" font-size="15" font-weight="800" text-anchor="middle">Never unplug under load: open the DC isolator first</text>
</svg><figcaption>The shape stops + meeting +; only discipline stops brand A meeting brand B.</figcaption></figure>

## What an MC4 connector is

**MC4** is the single-pole DC connector Multi-Contact (now Stäubli) introduced for PV cables. Almost every panel leaves the factory with two short leads from the junction box, each ending in one half of an MC4-type pair. Plugging the − of one panel into the + of the next makes a series string (see [series vs parallel solar panels](/guides/solar/series-vs-parallel-solar-panels/)).

The original Stäubli MC4, per its catalogue:

| Property | Value |
|---|---|
| Rated voltage | 1000 V DC (IEC 62852); 1500 V DC versions for restricted-access sites |
| Rated current (TÜV, 85 °C) | 22.5 A on 2.5 mm²; **39 A on 4 and 6 mm²**; 45 A on 10 mm² |
| Ingress protection | IP65 and IP68 (1 m, 1 h) **mated**; only IP2X unmated |
| Contact resistance | ≤ 0.25 mΩ |
| Temperature | −40 to +85 °C (upper limit 105 °C) |
| Safety | Class II, locking latch, tool needed to unmate |

Two things the table doesn't say:

1. **An MC4 has no breaking capacity.** IEC 62852 connectors must carry a "Do not disconnect under load" marking. Pulling one apart on a sunny day draws a DC arc that can burn the contacts and your hand. Open the DC isolator or switch off the inverter's DC input first.
2. **"MC4-compatible" is a marketing term**, not a standard. Many brands make connectors that look identical and will physically click together. That doesn't mean they share contact geometry, materials, tolerances or test approvals.

## Polarity: which lead is + and which is −

In Stäubli's naming the **PV-KBT4** is the **socket (female coupler)** and the **PV-KST4** the **plug (male coupler)**. On most panels the **+ lead ends in the female coupler** and the **− lead in the male**. That's a common convention, not a rule: none of the Jinko, LONGi or Trina installation manuals I checked guarantees it.

So before you build a string:

<div class="fx">1. Read the + / − marking on the junction box or lead labels.
2. In daylight, meter one panel: red probe on the lead you think is +.
   +39 V (≈ Voc) → correct;  −39 V → leads swapped.
3. After the string is made, meter the string ends:
   8 × 39.38 V ≈ 315 V at 25 °C (lower when hot, higher when cold).
   A reading of about 236 V (6 panels' worth) means one panel is reversed.</div>

A reversed panel in a series string subtracts its voltage instead of adding it: one panel backwards in a string of 8 gives 6 panels' worth (8 − 2), and the inverter may still start. That's why IEC 62446-1 puts a **polarity test (6.2)** and **string Voc measurement (6.4)** before anything is connected to the inverter. A reversed string at the inverter input can damage it.

## Crimping: the joint that starts the fires

Every field-made connector is a crimp you made on site, and it's the weak link. The steps per Stäubli's assembly instruction MA231:

1. **Cut** the PV cable square. Check the connector variant matches the cable's outer diameter and cross-section.
2. **Strip** to the specified length: **6–7.5 mm** on the common /2.5, /6 and /10 variants (8.5–10 mm on /5 and /8). No nicked strands.
3. **Crimp** with the manufacturer's crimping pliers (Stäubli PV-CZM), with the right die for the cross-section. Inspect: all strands inside, no strands outside the barrel.
4. **Insert** the contact into the housing until it **clicks**, then pull gently on the cable: it must not move. Stäubli's PV-PST test pin confirms the contact is seated.
5. **Tighten** the cap nut with the specified spanners or torque tool, to the torque in the current instruction. Not pliers (they crack the housing), not finger-tight (water gets in along the cable).
6. **Mate** until it clicks, then pull-check the pair.

Why it matters, in numbers: a good contact at ≤ 0.25 mΩ carrying a 13.41 A string current dissipates

<div class="fx">P = I² × R = 13.41² × 0.00025 = 0.045 W         (nothing)
Bad crimp, say 50 mΩ: 13.41² × 0.050 = 9.0 W   (in a thumb-sized housing)</div>

The 50 mΩ is illustrative; the point is that heat rises with resistance, the plastic softens, resistance rises further, and the joint runs away. The TÜV Rheinland / Fraunhofer ISE fire-risk study of about 430 PV fire and overheating cases found **DC plugs the second most frequent defect location after the modules**, and concluded that "the greatest risks lie in the pairing of connectors of different makes."

## Cross-mating: why brand A and brand B don't mix

| Rule | What it says |
|---|---|
| IEC 60364-7-712 (712.526) | Mated male and female connectors shall be of the **same type from the same manufacturer**. |
| NEC 690.33(C) (2020, 2023) | If not identical type and brand, they must be **listed and identified for intermatability** per the manufacturer's instructions. NEC 2026: "as documented by both manufacturers." |
| Module manuals | LONGi: do not connect different connectors (brand and model). Trina: same model or Trina-approved. |
| Australia AS/NZS 5033:2021 | Same type, same manufacturer; manufacturer-approved crimp tool. |

The usual site trap: the panels come with one brand, the installer's box of connectors is another, and the inverter ships with a third. **Fix it with adapters:** each home-run cable gets the panel's connector brand at the array end and the inverter's brand at the inverter end, each crimped with its own tool. Mixed brands then never touch.

## Worked example: counting joints on a home system

A UK house with **16 panels in two strings of 8**, inverter in the garage:

<div class="fx">Panel-to-panel pairs (factory connectors):  2 × 7 = 14
Array end of home-run cables:               2 × 2 =  4 pairs (field + factory)
Inverter end:                               2 × 2 =  4 pairs (field + inverter's own)
Total mated pairs: 22 · field-crimped connectors: 8</div>

Eight crimps are made on site. They decide most of the DC-side risk. Those 8 connectors should match the panel brand at the array end and the inverter's brand at the inverter end, exactly as the BOQ lists them.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 62852:2014 (PV DC connectors; no breaking capacity; "Do not disconnect under load" marking). IEC 60364-7-712:2025 (edition 3.0, replaces 2017), 712.526: mated connectors of the same type from the same manufacturer. IEC 62446-1:2016+A1:2018: polarity (6.2), Voc (6.4), insulation resistance (6.7). IEC 63027:2023: DC arc detection. |
| **UK** | BS 7671:2018+A4:2026 Section 712 (based on IEC 60364-7-712): no intermating of different connector systems unless approved by the manufacturer. MCS MIS 3002:2025, 3.6.3–3.6.4: water ingress and correct crimp tools. |
| **EU** | EN 62852:2015 and HD 60364-7-712 (same rules as IEC). |
| **GCC** | Dubai: DEWA DRRG Standards v3.0 (2023) Appendix C.5: connectors to IEC 62852; intermatability of field-assembled connectors per UL 6703; insulation test D.5.1.2.2. Abu Dhabi, Qatar, Saudi Arabia, Oman: check with the local authority. |
| **US** | NEC 2023 690.33(C): identical type and brand, or listed and identified for intermatability. 690.11: PV arc-fault protection at 80 V DC or more on or in buildings. Connectors listed to UL 6703. |
| **Bangladesh** | BNBC 2020: not specified. SREDA Net Metering Guidelines 2018 refer to VDE 0100-712 (same as IEC 60364-7-712) and IEC 62446. |

## In a KNX smart home

- **Use string data as an early warning.** Bring per-MPPT voltage and current from the inverter into KNX (Modbus TCP or SunSpec). A string whose voltage sags compared with its twin at the same current has a high-resistance joint somewhere: often an MC4.
- **Alarm on inverter insulation faults.** Grid-tie inverters check the array's insulation resistance (Riso) before connecting each morning. Map that fault to a KNX alarm, so a wet or damaged connector is noticed the same day.
- **Fire-aware scenes.** If the KNX system receives a fire alarm, it can't make the DC cables safe (only a DC isolator or rapid-shutdown device can), but it can switch off the inverter's AC output via its contactor and flag the PV location to the fire panel. The isolator position belongs on the drawings.
- **Thermal check at handover.** A thermal camera on the inverter-end connectors at full sun takes a minute; a pair that is several degrees warmer than its neighbours gets remade.

## Common mistakes

- Assuming the female coupler is always + without checking.
- Crimping with pliers or a cheap generic tool.
- Mixing brands at the array end or the inverter end.
- Unplugging a string under load to "check something".
- Leaving unmated connectors uncapped on the roof in the rain.
- Leaving mated connectors lying on the roof surface in standing water.
- Over-tightening the cap nut with pliers, cracking the housing.
- Connecting to the inverter before the polarity, Voc and insulation tests.

## Designer's checklist

<ul class="check">
<li>Panel connector brand and type noted from the module datasheet or a sample; inverter connector brand noted.</li>
<li>Field connectors in the BOQ match the panel brand at the array end and the inverter brand at the inverter end.</li>
<li>Connector variant matches cable size and outer diameter.</li>
<li>Manufacturer's crimp tool on site; strip length and torque from the current instruction.</li>
<li>Polarity and string Voc measured and recorded before connection (IEC 62446-1).</li>
<li>Insulation resistance test recorded; inverter Riso alarm mapped to KNX.</li>
<li>"Do not disconnect under load" warning and DC isolator position shown on site.</li>
<li>Connectors clipped off the roof surface; unused connectors capped.</li>
</ul>

## How I handle this on a remote project

In the BOQ I list connectors by brand and part number on both ends of every home-run cable, so the electrician doesn't substitute a generic box of "MC4s". The roof drawing shows where each field connector is, and during installation support I ask for photos of the crimps and the polarity and Voc readings before the inverter is energised. Related: [solar cable and DC cable sizing](/guides/solar/solar-cable-h1z2z2-k-dc-cable-sizing/) and [partial shading, hot-spots and bypass diodes](/guides/solar/partial-shading-hot-spots-bypass-diodes/).
