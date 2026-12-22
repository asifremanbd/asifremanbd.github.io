---
title: "How to Test a Solar Panel or String with a Multimeter: Voc, Isc and Operating Current"
slug: "test-solar-panel-string-multimeter-voc-isc"
date: 2026-12-22T09:02:00+06:00
lastmod: 2026-12-22
label: "panel and string testing"
description: "Test solar panels and strings safely: polarity, Voc corrected for temperature, current with a DC clamp, the 5 % rule and insulation resistance (IEC 62446-1)."
image: "/social/2026-12-22-test-solar-panel-string-multimeter-voc-isc/banner.jpg"
tags: ["test solar panel multimeter", "string Voc test", "Isc test", "IEC 62446-1", "PV commissioning", "polarity test", "DC clamp meter", "insulation resistance PV", "bypass diode fault", "CAT III 1000 V"]
answer: "Check **polarity** and **Voc** with a multimeter rated for the string voltage (CAT III 1000 V DC for most home strings), then compare the reading with the datasheet Voc corrected for cell temperature: identical strings should be **within 5 % of each other** (IEC 62446-1). Measure **current** with a DC clamp meter on the running system, or Isc with a PV tester, not through the multimeter's 10 A input: a modern panel's Isc is 13–14 A, and breaking DC under load makes an arc. A panel about one third low on Voc usually has a shorted bypass diode."
takeaways:
  - "Meter first: CAT III, DC voltage above the string's cold Voc (1000 V for most home strings)."
  - "Polarity before anything is connected together (IEC 62446-1)."
  - "Correct Voc for temperature: hot panels read lower. Jinko 440 W: −0.25 % per °C."
  - "Identical strings: Voc and current within 5 % of each other."
  - "Current: DC clamp meter on one conductor, or a PV tester. Not the 10 A input."
  - "Never pull an MC4 or open a non-load-break isolator under load."
  - "One third low on Voc = likely shorted bypass diode."
  - "Insulation resistance: at least 1 MΩ for strings above 120 V (IEC 62446-1 Table 2)."
faq:
  - q: "Can I test a solar panel with a multimeter?"
    a: "Yes for voltage: polarity and open-circuit voltage (Voc). For current, a multimeter is the wrong tool on modern panels. Their Isc is around 13–14 A, above the 10 A continuous rating of a typical meter input, and connecting or disconnecting the short makes a DC arc. Use a DC clamp meter on the running system or a PV tester for Isc."
  - q: "What Voc should I expect?"
    a: "The datasheet Voc × number of panels in series, corrected for cell temperature: Voc(T) = Voc(STC) × (1 + coefficient × (T − 25)). For a Jinko 440 W (Voc 39.83 V, −0.25 %/°C) at a 45 °C cell temperature: 37.8 V per panel, 378 V for ten in series."
  - q: "How close should my readings be?"
    a: "For identical strings measured in the same conditions, IEC 62446-1 as applied by KAHRAMAA and Saudi SEC asks Voc within 5 % of each other, and string current within 5 % of the average. Compared with the calculated value, expect a few percent difference because the cell temperature is an estimate."
  - q: "Why is my panel's voltage one third low?"
    a: "Most panels have three bypass diodes, one per third of the cells. A diode that has failed short takes its third out. PV-Tech's review of diode faults says such failures often cost one third of the module's Voc, and a simple multimeter can find them."
  - q: "Does irradiance change Voc?"
    a: "Only a little. Voc is mainly set by temperature. Current is proportional to irradiance, so a cloud changes the current reading a lot and the voltage hardly at all. That's why the 5 % comparison for current needs stable sun or an irradiance meter."
  - q: "What is the insulation resistance test for PV?"
    a: "A test of each string's positive and negative to earth with an insulation tester, done with the string isolated. IEC 62446-1 Table 2: below 120 V test at 250 V, minimum 0.5 MΩ; 120–500 V at 500 V, 1 MΩ; 500–1000 V at 1000 V, 1 MΩ. DEWA's guideline is stricter: 5 MΩ dry, 2 MΩ wet."
  - q: "Do I need to do all IEC 62446-1 tests on a home system?"
    a: "For a grid-connected system, the Category 1 tests are the expected minimum: continuity of protective conductors, polarity, Voc, current, functional tests and insulation resistance. In the UK, MCS MIS 3002 requires the IET Code of Practice test sequence; in Bangladesh, SREDA's net metering guidelines refer to IEC 62446."
sources:
  - "IEC 62446-1:2016+AMD1:2018, summary of changes at [iTeh Standards](https://standards.iteh.ai/catalog/standards/iec/19962756-e089-492c-a4a6-b5d256f6a05a/iec-62446-1-2016-amd1-2018); edition 2 status (FDIS, not yet published) at [Genorma](https://genorma.com/en/standards/iec-62446-1-ed2-1)."
  - "KAHRAMAA, [PV inspection and testing guideline CS-G2](https://km.qa/RenewableEnergy/Guidelines/PV%20Inspection%20and%20Testing%20Guideline_Public.pdf): IEC 62446-1 procedure, Voc within 5 %, insulation resistance table."
  - "Saudi Electricity Company, [Inspection and testing guidelines v2](https://www.se.com.sa/-/media/sec/Sustainability/Solar-PV/ProceduresandGuides/6-SEC--Inspection-and-Testing-Guidelinesv2Clean.ashx): string current within 5 % of the average, short-circuit or operational current."
  - "Fluke / pv magazine, [PV commissioning to IEC 62446-1](https://pv-magazine.com/wp-content/uploads/2024/04/Fluke_FINAL_May-2024.pdf) (2024): Category 1 before Category 2, polarity before interconnection, irradiance for I-V and IR tests."
  - "Fluke, [Insulation resistance testing in solar](https://www.fluke.com/en/learn/blog/renewable-energy/insulation-resistance-testing-in-solar), [CAT III clamp meters for PV](https://fluke.com/en-in/learn/blog/renewable-energy/cat3-clamp-meter), [non-load-break disconnects](https://www.fluke.com/en-us/learn/blog/renewable-energy/non-load-break-disconnect) and [Fluke 87V](https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-87v): 1000 V CAT III, 10 A (20 A for 30 s)."
  - "Seaward, [PV system commissioning and testing guide](https://www.seaward.com/storage/pv-system-commissioning-and-testing-guide-pdf-5ccc16bed54d9.pdf) (multimeter needs a shorting device; low Voc from shorted bypass diodes) and [PV200/210 disconnection FAQ](https://www.seaward.com/us/support/solar-pv-testers/pv210/faqs-and-articles/717-how-do-i-disconnect-the-pv200-210-when-a-fault-has-occurred/)."
  - "JinkoSolar, [Tiger Neo JKM425-450N-54HL4R-BDB datasheet](https://www.jinkosolar.com/uploads/JKM425-450N-54HL4R-BDB-F3-EN.pdf): 440 W, Voc 39.83 V, Isc 13.98 A, Vmp 33.44 V, Imp 13.16 A, Voc −0.25 %/°C, Isc +0.045 %/°C."
  - "Gade and Shiradkar, [PV bypass diode faults](https://www.pv-tech.org/wp-content/uploads/legacy-publication-pdfs/75d3699f25-pv-bypass-diode-faults-current-testing-and-scope-for-future-test-development.pdf), PV-Tech, December 2017."
  - "MCS, [MIS 3002:2025 Issue 1.0](https://mcscertified.com/wp-content/uploads/2025/01/MIS-3002-2025-V1.0.pdf): 4.1.2 testing to Section 16 of the IET Code of Practice (2nd edition), BS EN 62446-1 reports."
  - "DEWA, [DRRG Standards v3.0](https://dewa.gov.ae/-/media/Files/Customer/DRRG_Standards_2023_V3.ashx) (IEC 62446 for start-up and verification) and [Inspection and testing guideline v1.0](https://www.dewa.gov.ae/images/smartinitiatives/dewa_inspection_and_testing_guideline-version_1.0_august2015.pdf) (±5 %, 5 MΩ dry / 2 MΩ wet)."
  - "ANSI webstore, [UL 62446-1, 2022](https://webstore.ansi.org/standards/ul/ul62446ed2022). SREDA, [Net Metering Guidelines 2018](https://rise.esmap.org/data/files/library/bangladesh/Renewable%20Energy/Bangladesh_NET%20METERING%20GUIDELINES_2018.pdf), Annex III (IEC 62446)."
---

## The test sequence on one page

<figure class="dg"><svg viewBox="0 0 760 640" role="img" aria-label="Flowchart of PV string tests. Step 1, check the meter: CAT III and rated above the cold string Voc. Step 2, polarity, before strings are connected together. Step 3, Voc: compare with the datasheet value corrected for temperature and with the other strings, within 5 percent. If about one third low, suspect a shorted bypass diode. Step 4, current, highlighted: use a DC clamp meter on one conductor or a PV tester, not the multimeter's 10 amp input, and strings within 5 percent of the average. Step 5, insulation resistance with the string isolated: at least 1 megohm above 120 volts." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="640" fill="#EEF3FA" rx="18"/>
<text x="40" y="48" fill="#0F1B2D" font-size="22" font-weight="800">Five checks, in this order</text>
<g stroke="#0F1B2D" stroke-width="3" fill="#fff"><rect x="40" y="70" width="460" height="86" rx="14"/><rect x="40" y="180" width="460" height="86" rx="14"/><rect x="40" y="290" width="460" height="100" rx="14"/><rect x="40" y="534" width="460" height="86" rx="14"/></g>
<rect x="40" y="414" width="460" height="96" rx="14" fill="#FFB020" stroke="#0F1B2D" stroke-width="3"/>
<g stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" fill="none"><path d="M270 156 V176"/><path d="M270 266 V286"/><path d="M270 390 V410"/><path d="M270 510 V530"/><path d="M500 340 H548"/></g>
<g fill="#0F1B2D"><path d="M262 170 L270 180 L278 170Z"/><path d="M262 280 L270 290 L278 280Z"/><path d="M262 404 L270 414 L278 404Z"/><path d="M262 524 L270 534 L278 524Z"/><path d="M544 332 L556 340 L544 348Z"/></g>
<g fill="#0F1B2D"><circle cx="80" cy="113" r="20"/><circle cx="80" cy="223" r="20"/><circle cx="80" cy="340" r="20"/><circle cx="80" cy="462" r="20" fill="#0F1B2D"/><circle cx="80" cy="577" r="20"/></g>
<g fill="#FFB020" font-size="18" font-weight="800" text-anchor="middle"><text x="80" y="119">1</text><text x="80" y="229">2</text><text x="80" y="346">3</text><text x="80" y="468">4</text><text x="80" y="583">5</text></g>
<g fill="#0F1B2D"><g font-size="18" font-weight="800"><text x="114" y="104">Check the meter</text><text x="114" y="214">Polarity</text><text x="114" y="326">Voc of each string</text><text x="114" y="450">Current</text><text x="114" y="568">Insulation resistance</text></g>
<g font-size="15"><text x="114" y="132">CAT III, rated above the cold string Voc</text><text x="114" y="242">Before strings are connected together</text><text x="114" y="352">vs datasheet × panels, corrected for °C</text><text x="114" y="374">Strings within 5 % of each other</text><text x="114" y="476" font-weight="700">DC clamp or PV tester, not the 10 A input</text><text x="114" y="496">Strings within 5 % of the average</text><text x="114" y="596">String isolated. ≥ 1 MΩ above 120 V</text></g></g>
<rect x="560" y="290" width="160" height="100" rx="14" fill="#9CC2FF" stroke="#0F1B2D" stroke-width="3"/>
<g fill="#0F1B2D" text-anchor="middle"><text x="640" y="322" font-size="15" font-weight="800">⅓ low on one</text><text x="640" y="342" font-size="15" font-weight="800">panel?</text><text x="640" y="368" font-size="14">Shorted bypass</text><text x="640" y="384" font-size="14">diode</text></g>
</svg><figcaption>The order follows IEC 62446-1 Category 1: polarity before interconnection, insulation resistance with the string isolated.</figcaption></figure>

Testing a solar string is mostly **comparison**. You calculate what a healthy panel or string should read, measure it, and compare it with the calculation and with the other strings. A wrong number usually points to one of a few faults: reversed polarity, a missing or extra panel, a shorted bypass diode, a bad connector, shading or a damaged cable.

For a homeowner, the voltage checks are something you can watch an installer do and understand. For an electrician, these are the IEC 62446-1 Category 1 tests that belong in the commissioning record.

## Step 1: the right meter

A home string of ten panels is around 400 V DC, and more on a cold morning. DC at that voltage holds an arc.

- **Category and voltage**: Fluke places PV installations in **CAT III**. Choose a meter rated **CAT III 1000 V** (for example the Fluke 87V: 1000 V CAT III, 600 V CAT IV).
- **Range above the cold Voc**: calculate the string's coldest Voc (see [how many panels per string](/guides/solar/how-many-panels-per-string-cold-voc-hot-vmp/)) and check the meter's DC range is higher.
- **Leads**: probes with finger guards and short tips; MC4 test adapters are safer than pushing probes into connectors.
- **Current input**: the 10 A input of a multimeter is fused (the 87V: 11 A, 1000 V fast fuse; 10 A continuous, 20 A for 30 s). A modern panel's Isc is above 10 A. **Don't put a panel's short-circuit current through it.**

## Step 2: polarity

With the string isolated at both ends, measure from the string's positive cable to its negative. The meter should show a positive voltage with the red lead on the cable marked +. IEC 62446-1 requires the polarity test **before strings are connected together**: a reversed string in parallel with others is a short circuit that a string fuse may not clear in time.

## Step 3: Voc, corrected for temperature

<pre class="fx">Voc(T) = Voc(STC) × (1 + β × (T − 25))  × panels in series

β = Voc temperature coefficient, per °C (negative)
T = cell temperature, °C (not the air temperature)</pre>

The cell is hotter than the air in the sun, often by 20 °C or more. Measure the back of a panel with a contact thermometer if you can.

**Example**: Jinko Tiger Neo 440 W, Voc 39.83 V at STC, β = −0.25 % per °C. Ten panels in series.

| Cell temperature | Voc per panel | String of 10 |
|---|---|---|
| 5 °C (cold morning) | 41.8 V | 418 V |
| 25 °C (STC) | 39.8 V | 398 V |
| 45 °C (sunny afternoon) | 37.8 V | 378 V |
| 65 °C (hot roof) | 35.8 V | 358 V |

Reading the string:

| Reading | Likely cause |
|---|---|
| Within a few % of the calculation and of the other strings | Healthy |
| One panel's Voc (about 38–40 V) too low or too high | Wrong panel count in the string |
| About 13 V (one third of a panel) low | Shorted bypass diode in one panel |
| 0 V | Open circuit: connector, isolator, fuse, broken cable |
| Negative | Reversed polarity |

IEC 62446-1, as KAHRAMAA and Saudi SEC apply it: identical strings measured in stable conditions should be **within 5 % of each other**.

## Step 4: current, the safe way

Current depends on the sun. A cloud can halve it in seconds, so the comparison only works in stable irradiance.

<pre class="fx">I expected ≈ Isc(STC) × G ÷ 1000

G = irradiance on the panel, W/m²
Jinko 440 W at 700 W/m²:  13.98 × 0.70 ≈ 9.8 A</pre>

Two acceptable methods:

1. **Operating current with a DC clamp meter.** With the inverter running, clamp **one** conductor of the string. No connection is broken, nothing is shorted. This is the method for most home systems.
2. **Short-circuit current with a PV tester** (Seaward PV200/210, Fluke SMFT-1000, Megger and others). The tester makes and breaks the short internally and measures Voc, Isc and insulation resistance in one go.

What not to do: short a string through the multimeter's 10 A input, or open an MC4 or a non-load-break isolator while current is flowing. Fluke warns that opening a non-load-break disconnect under load "may get sparky, smoky, or worse". Seaward advises checking with a DC clamp that the current is zero before disconnecting a tester after a fault.

**Acceptance**: identical strings within **5 % of the average** string current (KAHRAMAA, SEC).

## Step 5: insulation resistance

A damaged cable or a cracked connector lets the DC leak to earth. The inverter's own insulation monitor may refuse to start, or trip on wet mornings.

| String voltage (Voc STC × 1.25) | Test voltage | Minimum (IEC 62446-1 Table 2) |
|---|---|---|
| below 120 V | 250 V | 0.5 MΩ |
| 120–500 V | 500 V | 1 MΩ |
| 500–1000 V | 1000 V | 1 MΩ |

The test uses an insulation resistance tester, not a multimeter, with the string isolated from the inverter. DEWA's own guideline asks more: 5 MΩ dry, 2 MΩ wet. Healthy new strings normally read far above the minimum; a low reading on a new install is a fault to find, not a pass.

## Worked examples

### 1. Apartment balcony: one panel on a micro-inverter

Voc 39 V on a 30 °C afternoon against an expected 39.3 V: healthy. Current can't be compared between strings here; check the micro-inverter's app for output against a neighbour's system on the same day.

### 2. Two-storey house: two strings of ten, 45 °C cells

String A 377 V, string B 364 V. Expected 378 V. B is 3.4 % below A, inside 5 %, but 13 V low is exactly one third of a panel. Measure B's panels one at a time: one reads 25 V. Shorted bypass diode; warranty claim.

### 3. Villa in the Gulf: four strings, 65 °C cells, dust

Expected 358 V per string of ten (35.8 V per panel). Readings: 357, 359, 356 and 322 V. String 4 is 36 V low, exactly one panel: it was wired with nine panels and the tenth was left unconnected under the array. Check the string count on the roof against the layout drawing before you blame the panels. Dust lowers current, not Voc, so if the panels are dusty, clean them before the current test and compare all strings in the same state.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 62446-1:2016+AMD1:2018, Category 1 tests. Edition 2 is at the final draft stage (2026) and not yet published. Meter safety: IEC 61010 (CAT III for PV). |
| **UK** | MCS MIS 3002:2025, 4.1.2: test to Section 16 of the IET Code of Practice for Grid-connected Solar PV (2nd edition), with BS EN 62446-1 report forms. BS 7671:2018+A4:2026 Section 712 for the installation. |
| **EU** | EN 62446-1. National grid-connection rules may add forms. |
| **GCC** | DEWA DRRG Standards v3.0: IEC 62446 for start-up and verification; DEWA guideline: ±5 %, 5 MΩ dry / 2 MΩ wet. KAHRAMAA CS-G2 and Saudi SEC guidelines follow IEC 62446-1. |
| **US** | UL 62446-1 (2022), the US edition. NEC 2023 Article 690 sets the installation rules; a commissioning test procedure: not specified in the NEC. |
| **Bangladesh** | SREDA Net Metering Guidelines 2018, Annex III: inspection to IEC 62446 (VDE 0126-23) before connection. |

## In a KNX smart home

- **Log the baseline.** The inverter's string voltages and currents over Modbus, logged by the KNX server or visualisation, give a reference from day one. A string that drifts 10 % from its neighbour is a service call before it's a failure.
- **Irradiance from the weather station.** A KNX weather station's brightness value isn't a calibrated irradiance meter, but it tells you whether the sun was stable when the comparison was made.
- **Insulation alarms.** Many hybrid inverters report an isolation fault code. Send it to KNX as a notification; on wet mornings it often appears before anything else does.
- **Isolators.** If a KNX-controlled fire-fighter or rapid-shutdown device is fitted, test that it actually drops the string voltage, with the multimeter, as part of the functional tests.

## Common mistakes

- Using a cheap CAT II 600 V meter on a 450 V cold-morning string.
- Comparing Voc with the datasheet STC value on a 60 °C roof and calling it a fault.
- Doing the current comparison under moving clouds.
- Shorting a 14 A panel through a 10 A meter input.
- Pulling an MC4 under load "just to check".
- Measuring insulation resistance with the inverter still connected.
- Cleaning the panels between the Voc and current tests, then comparing.
- Not writing the readings down: the commissioning record is the baseline for every later fault.

## Designer's checklist

<ul class="check">
<li>Expected Voc per string calculated for the test-day temperature.</li>
<li>Meter: CAT III 1000 V DC or higher, leads in good condition.</li>
<li>Polarity tested on every string before interconnection.</li>
<li>Voc recorded for every string; strings within 5 % of each other.</li>
<li>Current measured with a DC clamp or PV tester in stable sun; within 5 % of the average.</li>
<li>Insulation resistance per string, positive and negative to earth, against Table 2.</li>
<li>Readings, irradiance and temperature written in the IEC 62446-1 test report.</li>
<li>Inverter string data logged after start-up as the long-term baseline.</li>
</ul>

## How I handle this on a remote project

The expected Voc and current for each string are in the drawing set before the panels arrive, with a blank test table for the electrician. On the test day he sends me the readings and a photo of the meter on each string; I compare them with the calculation and with each other while he's still on the roof. A string that's one panel short is found that afternoon, not three months later from the electricity bill.

Related: [solar panel datasheet explained](/guides/solar/solar-panel-datasheet-explained/), [partial shading and bypass diodes](/guides/solar/partial-shading-hot-spots-bypass-diodes/) and [MC4 connectors](/guides/solar/mc4-connectors-polarity-crimping-cross-mating/).
