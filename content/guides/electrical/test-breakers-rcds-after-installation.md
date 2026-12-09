---
title: "How to Test Breakers and RCDs After Installation: IR Test, RCD Trip Test and Test Order"
slug: "test-breakers-rcds-after-installation"
date: 2026-12-08T13:10:00+06:00
lastmod: 2026-12-08
label: "testing"
description: "The tests a new smart home board needs before handover: insulation resistance, loop impedance and RCD trip tests, in the right order and with the pass values."
image: "/social/2026-12-08-test-breakers-rcds-after-installation/banner.jpg"
tags: ["insulation resistance test", "IR test", "RCD test", "RCD trip time", "loop impedance", "initial verification", "IEC 60364-6", "BS 7671", "KNX"]
answer: "A new installation is tested **dead first, then live**: continuity of protective conductors, **insulation resistance** (500 V DC, at least **1 MΩ** for 230/400 V circuits), polarity, then earth fault loop impedance and prospective fault current, then an **RCD trip test at the rated residual current IΔn** (general type must trip within **300 ms**, S-type between 130 and 500 ms), and finally a functional test of every device. In a KNX smart home, disconnect electronic devices and SPDs before the insulation test, or test at 250 V DC where that is not practicable."
takeaways:
  - "Test in order: dead tests (continuity, insulation resistance, polarity) before any live test. A short to earth found with a megger is safer than one found by switching on."
  - "Insulation resistance for 230/400 V circuits: test at 500 V DC, minimum 1 MΩ (IEC 60364-6 Table 6.1, BS 7671 Table 64). SELV/PELV such as a KNX bus: 250 V DC, minimum 0.5 MΩ."
  - "Disconnect SPDs, KNX actuators with electronics, dimmers, LED drivers and PSUs before the IR test. If you can't, test at 250 V DC; the 1 MΩ minimum still applies."
  - "RCD test at 1 × IΔn: general (non-delay) RCDs must trip in 300 ms or less; S-type between 130 and 500 ms. Under BS 7671 A2:2022 the ½× and 5× tests are optional."
  - "Measure Zs on every circuit and compare with the maximum for the breaker type and rating (corrected for conductor temperature)."
  - "The RCD test button only proves the mechanism. It does not measure trip time. Tell the client to press it regularly."
  - "Record every result on the certificate and schedule of test results. Results are the handover, not a formality."
faq:
  - q: "What is a good insulation resistance reading for a house?"
    a: "The minimum for 230/400 V circuits is 1 MΩ at 500 V DC. A new installation normally reads far higher, often above 200 MΩ, where many testers stop counting. A new circuit that reads just above 1 MΩ passes on paper but deserves a closer look: damp, a trapped cable or a connected device is likely."
  - q: "Can I megger a circuit with KNX actuators and LED drivers connected?"
    a: "Not at 500 V between line and neutral. Electronic devices can be damaged or give a false low reading. Disconnect them, or link line and neutral together and test to earth, or test at 250 V DC where disconnection is not practicable. BS 7671 still requires at least 1 MΩ at the reduced voltage."
  - q: "How fast must an RCD trip?"
    a: "At its rated residual current (for example 30 mA), a general non-delay RCD must trip within 300 ms and an S-type (time-delayed) RCD between 130 and 500 ms. These limits come from the device standards IEC 61008-1 and IEC 61009-1. At 5 × IΔn a general RCD trips within 40 ms, a useful fault-finding check."
  - q: "Do I still need to do the ½ × IΔn and 5 × IΔn RCD tests?"
    a: "Under BS 7671:2018+A2:2022, no: the required test is at 1 × IΔn with an AC test current, whatever the RCD type (AC, A, F or B). The other tests are optional and still useful for fault finding. Other countries and some test certificates may still ask for them, so follow the local form."
  - q: "How often should the RCD test button be pressed?"
    a: "BS 7671:2018+A2:2022 asks for a notice at the board telling the user to press it every six months. Manufacturers give their own interval, often more frequent. In the US, GFCI makers' instructions typically ask for a monthly test."
  - q: "Can a homeowner do these tests?"
    a: "Pressing the RCD test button, yes. Insulation resistance, loop impedance and RCD timing tests need a calibrated multifunction tester, training and the ability to work safely near live parts. In most countries the results must be signed off by a qualified person or the utility before connection."
  - q: "How do I test a breaker itself?"
    a: "For household MCBs and RCBOs, the device is type-tested by the maker; on site you check the right rating and curve, tightness of terminals, that it switches, that Zs is within the limit for that breaker so it trips fast enough, and that RCD functions trip in time. Contact resistance and current-injection trip tests are for larger MCCBs and ACBs in main panels."
sources:
  - "IEC 60364-6:2016, Low-voltage electrical installations, Part 6: Verification. Clause 6.4.3 testing sequence; 6.4.3.3 insulation resistance, Table 6.1 (SELV/PELV 250 V, 0.5 MΩ; up to 500 V: 500 V, 1 MΩ; above 500 V: 1000 V, 1 MΩ); 6.4.3.7 automatic disconnection, 6.4.3.7.3 RCD effectiveness."
  - "IEC 60364-4-41: Table 41.1 maximum disconnection times (230 V final circuits up to 32 A: 0.4 s TN, 0.2 s TT); Regulation 411.3.3 additional protection by 30 mA RCD."
  - "IEC 61008-1 (RCCB) and IEC 61009-1 (RCBO): maximum break times, general type 300 ms at IΔn, 150 ms at 2IΔn, 40 ms at 5IΔn; S type 130–500 ms at IΔn."
  - "BS 7671:2018+A2:2022, Part 6: Regulation 643.3 and Table 64 (insulation resistance), 643.7.1 and 643.8 (RCD testing at IΔn), 514.12.2 (RCD test notice, six-monthly)."
  - "IET Wiring Matters, Issue 91 (July 2022), M. Peace, 'Changes to RCD testing in BS 7671:2018+A2:2022': AC test at IΔn regardless of type; 300 ms general, 130–500 ms S-type; Appendix 3 Table 3A deleted; ½× and 5× tests optional."
  - "IET, BS 7671 inspection and testing FAQs: disconnect SPDs and equipment likely to be damaged; otherwise reduce to 250 V DC with at least 1 MΩ."
  - "NICEIC via Voltimum, 'Insulation resistance testing and SPDs' (2021): test at 500 V DC before SPDs are connected; check SPD status indicators."
  - "NFPA 70 (NEC) 2023: 110.7 wiring integrity (installations free from short circuits and unintended connections to ground); 210.8 GFCI protection; inspections by the authority having jurisdiction. NFPA 70B (2023) for maintenance testing."
---

## The test sequence at a glance

<figure class="dg"><svg viewBox="0 0 760 600" role="img" aria-label="Test order for a new installation: dead tests first (continuity, insulation resistance, polarity), then live tests (earth fault loop impedance and fault current, RCD trip test at rated residual current), then functional tests and certificate" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="600" fill="#EEF3FA" rx="18"/>
<g font-size="14" font-weight="800" fill="#0F1B2D">
<text x="40" y="52">DEAD · supply isolated and locked off</text>
<text x="200" y="330">LIVE · supply on</text>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
<rect x="40" y="70" width="210" height="110" rx="14" fill="#fff"/>
<rect x="275" y="70" width="210" height="110" rx="14" fill="#FFB020"/>
<rect x="510" y="70" width="210" height="110" rx="14" fill="#fff"/>
<rect x="40" y="350" width="210" height="110" rx="14" fill="#9CC2FF"/>
<rect x="275" y="350" width="210" height="110" rx="14" fill="#FFB020"/>
<rect x="510" y="350" width="210" height="110" rx="14" fill="#fff"/>
<rect x="120" y="510" width="520" height="62" rx="14" fill="#0F1B2D"/>
</g>
<g fill="none" stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
<path d="M250 125 H267"/><path d="M259 117 L269 125 L259 133"/>
<path d="M485 125 H502"/><path d="M494 117 L504 125 L494 133"/>
<path d="M615 180 V230 H145 V342"/><path d="M137 334 L145 344 L153 334"/>
<path d="M250 405 H267"/><path d="M259 397 L269 405 L259 413"/>
<path d="M485 405 H502"/><path d="M494 397 L504 405 L494 413"/>
<path d="M615 460 V502"/><path d="M607 494 L615 504 L623 494"/>
</g>
<g fill="#0F1B2D" font-size="14" text-anchor="middle">
<text x="145" y="102" font-weight="800" font-size="17">1. Continuity</text>
<text x="145" y="126">protective conductors</text>
<text x="145" y="146">R1 + R2, bonding</text>
<text x="145" y="166">(ring circuits in UK)</text>
<text x="380" y="102" font-weight="800" font-size="17">2. Insulation (IR)</text>
<text x="380" y="126">500 V DC, ≥ 1 MΩ</text>
<text x="380" y="146" font-size="13">KNX bus (SELV): 250 V, 0.5 MΩ</text>
<text x="380" y="166">electronics disconnected</text>
<text x="615" y="102" font-weight="800" font-size="17">3. Polarity</text>
<text x="615" y="126">switches and breakers</text>
<text x="615" y="146">in the line conductor,</text>
<text x="615" y="166">lamp centre contacts</text>
<text x="145" y="382" font-weight="800" font-size="17">4. Zs and PFC</text>
<text x="145" y="406">Zs ≤ max for breaker</text>
<text x="145" y="426">type and rating;</text>
<text x="145" y="446">PFC ≤ kA rating</text>
<text x="380" y="382" font-weight="800" font-size="17">5. RCD trip test</text>
<text x="380" y="406">at 1 × IΔn (30 mA)</text>
<text x="380" y="426">general ≤ 300 ms</text>
<text x="380" y="446">S-type 130–500 ms</text>
<text x="615" y="382" font-weight="800" font-size="17">6. Functional</text>
<text x="615" y="406">test buttons, switches,</text>
<text x="615" y="426">KNX trip alarms,</text>
<text x="615" y="446">AFDD, interlocks</text>
<text x="380" y="548" font-weight="800" font-size="18" fill="#fff">7. Record everything → certificate + schedule of results</text>
</g>
</svg><figcaption>Dead tests first, live tests second. The insulation test and the RCD trip test are the two that catch most new-build faults.</figcaption></figure>

## Why testing after installation matters

A breaker or RCD fresh out of the box has been type-tested by its manufacturer. What has not been tested is **your installation**: a nicked cable behind plasterboard, a neutral borrowed from the wrong circuit, a loose terminal, an earth conductor that never reached the back box, a breaker that is the right rating but too slow for the cable length. None of these shows up when the lights come on. They show up later as a nuisance trip, a fire or a shock.

The IEC rule is simple. **IEC 60364-6** (and its UK and EU versions, BS 7671 Part 6 and HD 60364-6) requires every new installation, and every addition or alteration, to be **inspected and tested before it is put into service**, and the results recorded. Inspection comes first (correct devices, labelling, IP ratings, cable sizes, no visible damage). Testing then proves what inspection can't see.

For a homeowner, the takeaway is: ask for the certificate and the schedule of test results, and check that every circuit has numbers against it. For an electrician doing a first smart home: the board will be full of electronics, so the order and the method of testing matter more than on a traditional board.

## The dead tests

These are done with the supply **isolated and locked off**. Prove dead with an approved voltage indicator before you start.

### 1. Continuity of protective conductors

Measure the resistance of each circuit's protective conductor, usually as **R1 + R2** (line plus protective conductor, linked at the board and measured at each point). It proves that every accessory is earthed and gives a value you can later compare with the measured loop impedance. Main and supplementary bonding conductors are checked the same way. UK ring final circuits get the end-to-end ring continuity test as well.

### 2. Insulation resistance (IR or "megger" test)

The insulation test applies a DC voltage between conductors and between conductors and earth, and measures the leakage. Minimum values from **IEC 60364-6 Table 6.1** and **BS 7671 Table 64**:

| Circuit nominal voltage | Test voltage (DC) | Minimum insulation resistance |
|---|---|---|
| SELV and PELV (KNX bus, 24 V DALI PSU outputs, extra-low voltage) | 250 V | 0.5 MΩ |
| Up to and including 500 V (230 V and 400 V circuits) | 500 V | 1 MΩ |
| Above 500 V | 1000 V | 1 MΩ |

<div class="fx">Test pairs for a 230 V circuit:  L–N,  L–E,  N–E
Three-phase:  each line to each other line, each line to N, all to E
Electronics present:  link L + N together and test (L+N)–E,
                     or test at 250 V DC (still ≥ 1 MΩ)</div>

**Protecting the electronics.** Where surge protective devices (SPDs) or other equipment are likely to influence the test or be damaged, they must be disconnected. If disconnection is not reasonably practicable, the test voltage for that circuit may be reduced to **250 V DC, but the insulation resistance must still be at least 1 MΩ**. The NICEIC advice is to test at 500 V DC **before** SPDs are connected during initial verification, then reconnect them and check their status indicators.

In a smart home that list is long: KNX switch and dimming actuators, DALI gateways, KNX power supplies, LED drivers, smart thermostats, EV chargers, inverters, energy meters and RCBOs with electronic trip units. The cleanest method is to test each circuit at the outgoing terminals of the KNX actuator with the actuator's output disconnected, or before the actuators are fitted.

**What the number means.** 1 MΩ is a minimum, not a target. A new installation normally reads hundreds of megohms. A reading that is low but passing on a new circuit points to something real: moisture in an outdoor box, a cable crushed under a floor clip, or a device still connected. Investigate before you sign.

### 3. Polarity

Check that every single-pole switch, breaker and fuse is in the **line** conductor, that the centre contact of Edison-screw lampholders is on line, and that sockets are wired the right way. In a KNX installation also check that each actuator channel switches line, not neutral, so that "off" in the visualisation means the luminaire is actually dead.

## The live tests

### 4. Earth fault loop impedance (Zs) and prospective fault current

With the supply on, measure **Zs** at the furthest point of each circuit and compare it with the maximum value for that breaker's type and rating. This is what proves the breaker will disconnect in time (0.4 s for 230 V final circuits in a TN system, IEC 60364-4-41 Table 41.1). Because the cable heats up in service, compare against tables corrected for conductor operating temperature (BS 7671 Appendix 3 and the IET On-Site Guide give the "80 % rule" or corrected values).

Measure the **prospective fault current (PFC)** at the origin and at each board, and check it is below the breaking capacity of the devices there. See [breaking capacity (kA)](/guides/electrical/breaking-capacity-ka-home-consumer-unit/) for how to interpret it, and [overload vs short circuit vs earth fault](/guides/electrical/overload-short-circuit-earth-fault/) for why Zs matters.

### 5. RCD trip test

The RCD test injects a controlled residual current and measures how long the device takes to open. The pass limits come from the device standards (IEC 61008-1 for RCCBs, IEC 61009-1 for RCBOs):

| Test current | General (non-delay) RCD | S-type (time-delayed) RCD |
|---|---|---|
| ½ × IΔn (15 mA on a 30 mA RCD) | must **not** trip | must **not** trip |
| 1 × IΔn | ≤ 300 ms | 130 – 500 ms |
| 5 × IΔn | ≤ 40 ms | 50 – 150 ms |

**What changed in the UK.** BS 7671:2018+A2:2022 simplified RCD testing: the required test is **at 1 × IΔn with an AC test current, regardless of the RCD type (AC, A, F or B)**, and the general type must trip within 300 ms (S-type 130–500 ms). Appendix 3 Table 3A was deleted, and there is no longer a requirement for the 5 × IΔn test. The ½× and 5× tests are still allowed and useful for fault finding. Under IEC 60364-6 and in other countries, follow the local certificate form, which may still ask for them.

Practical notes:

- **Test every RCD and every RCBO**, not just one per board. In a board with RCBO-per-circuit (common in KNX boards), that means one test per circuit.
- **Test at a downstream point** (a socket or the circuit's outgoing terminal), so the test also proves the circuit is actually behind that RCD.
- **Standing leakage adds up.** LED drivers, PSUs and electronic loads leak a little to earth. On a 30 mA RCD feeding many electronic devices, a reading of a few milliseconds faster than expected or a trip at the ½× test points to too much standing leakage. Split the circuits.
- **Type matters for the load, not for the test.** Inverters, EV chargers and variable-speed drives may need Type A, F or B RCDs. See [MCB vs RCCB vs RCBO](/guides/electrical/mcb-vs-rccb-vs-rcbo/).

### 6. Functional tests

Press every RCD's test button, operate every isolator and switch, check interlocks, AFDDs, and that each breaker's label matches the circuit it actually feeds (switch it off and confirm). In a KNX board, trip each monitored incomer and check that the alarm appears on the visualisation.

## What about testing the breaker itself?

For household MCBs and RCBOs (IEC 60898-1, IEC 61009-1), the trip characteristic is proven by the manufacturer's type tests. On site you don't overload-test a 16 A MCB; you prove the **installation** lets it work: correct rating and curve, Zs within its limit, PFC within its kA rating, terminals torqued to the maker's value.

Larger devices in a villa's main panel are different. MCCBs and ACBs can be checked with:

- **Contact resistance** (micro-ohmmeter, 4-wire): typically tens to a few hundred micro-ohms on low-voltage breakers; compare phases with each other and with the maker's value rather than with a generic figure.
- **Secondary or primary current injection** to verify the electronic trip unit settings (long time, short time, instantaneous, earth fault).
- **Insulation resistance** across open contacts and phase to phase / to earth.

These are usually done by the panel builder or a testing company, with the maker's procedure.

## Worked examples

**Apartment, UK, 10-way consumer unit with RCBOs.** Dead tests: R1 + R2 on each of the 10 circuits; IR at 500 V DC with the SPD and the KNX power supply circuit's PSU disconnected; all circuits read > 200 MΩ. Live tests: Ze 0.21 Ω at the origin, PFC 1.6 kA. Lighting circuit B6, Zs 0.82 Ω (well inside the limit). Ten RCBO tests at 30 mA, all between 18 and 28 ms. Notice fitted: test six-monthly.

**Two-storey house, EU, main board plus first-floor sub-board with KNX actuators.** The actuators are already wired. Each actuator output is tested with the actuator's load terminals disconnected, so the cable to the luminaires gets 500 V without the actuator's electronics in circuit. The KNX bus line (SELV) is tested separately with devices unplugged, at 250 V DC, minimum 0.5 MΩ. One outdoor lighting circuit reads 1.8 MΩ: the garden spike light's junction box has water in it. Fixed and re-tested: > 299 MΩ.

**Villa, GCC, three-phase main panel with MCCB incomer and four floor DBs.** Panel builder supplies factory test certificates (IEC 61439 routine verification). On site: IR on all sub-main cables at 500 V DC, phase rotation checked at each floor DB, PFC measured at the main panel and at each DB, MCCB earth fault settings checked against the design, RCD tests on every final circuit. The utility's inspection is booked only once the test report is complete.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 60364-6:2016: inspection and testing before an installation is put into service; testing sequence (6.4.3); insulation resistance Table 6.1 (250 V/0.5 MΩ SELV-PELV, 500 V/1 MΩ up to 500 V, 1000 V/1 MΩ above); RCD effectiveness (6.4.3.7.3). Disconnection times IEC 60364-4-41 Table 41.1. |
| **UK** | BS 7671:2018+A2:2022 Part 6: 643.3 and Table 64 (IR; reduced 250 V test where SPDs or equipment can't be disconnected, still ≥ 1 MΩ); 643.7.1 and 643.8 (RCD at IΔn, ≤ 300 ms general, 130–500 ms S-type); 514.12.2 RCD test notice (six-monthly). Electrical Installation Certificate with schedule of test results; IET Guidance Note 3 and On-Site Guide. |
| **EU** | HD 60364-6 (IEC text). National versions: DIN VDE 0100-600 (Germany), NF C 15-100 with Consuel inspection before connection (France). Certificate forms and whether ½×/5× RCD tests are recorded vary by country. |
| **GCC** | UAE (DEWA, ADDC/Etihad WE), Qatar (KAHRAMAA), Saudi (SBC 401) and Oman follow IEC/BS testing principles, and the utility requires test results before energising a new supply. Required forms and witness tests vary; check with the local authority. |
| **US** | NEC 2023 does not set an IEC-style test schedule for dwellings. 110.7 requires completed wiring to be free from short circuits and unintended ground connections; the AHJ inspects. GFCI and AFCI devices are tested per the manufacturer's instructions (GFCI typically monthly by the user). NFPA 70B (2023) covers maintenance testing. |
| **Bangladesh** | BNBC 2020 Part 8 requires installations to be tested before connection; detailed test values not verified here. Check with the local authority and the utility (DPDC/DESCO). |

## In a KNX smart home

- **Build the test into the board design.** Put the SPD on its own isolator or plug-in base, and the KNX PSU and DALI gateways on a dedicated, labelled circuit so they can be disconnected in one move for the IR test.
- **Test outputs, not actuators.** The insulation test belongs to the cable and luminaires downstream of each actuator channel. Disconnect the actuator output or test before the actuators go in.
- **The KNX bus is SELV.** If you test the bus cable, do it with all bus devices unplugged, at 250 V DC (minimum 0.5 MΩ), and never with a 500 V test between bus and mains. Also check segregation: bus cable and mains in the same box need the separation or insulation rating KNX and the wiring rules require.
- **One RCD test per RCBO.** KNX boards often use an RCBO per circuit, so plan time for it. Record results by circuit number matching the ETS project and the visualisation labels.
- **Monitor trips after handover.** Auxiliary trip contacts on incomers and critical RCBOs, wired to KNX binary inputs, turn "the power went off" into "RCBO 7, kitchen sockets, tripped at 19:42".
- **Commission electronics last.** Dimmer and DALI configuration in ETS happens after the electrical tests pass, so a fault found by testing does not get blamed on programming.

## Common mistakes

- Meggering a circuit at 500 V with LED drivers, dimmers or the SPD still connected, and either damaging them or recording a false low reading.
- Testing one RCD per board and assuming every RCBO behind it is fine.
- Testing RCDs at the board only, so a circuit wired to the wrong RCD goes unnoticed.
- Taking the test button as a trip-time test. It only proves the mechanism.
- Comparing measured Zs with uncorrected tables and passing a circuit that will be too slow when the cable is hot.
- Recording "> 200 MΩ" for every circuit without actually testing them.
- Energising first and testing later "because the client needs the lights".

## Designer's checklist

<ul class="check">
<li>Test sequence and responsibility written into the specification (who tests, which instrument, which form).</li>
<li>SPD, KNX PSU, DALI gateways and electronic loads easy to disconnect for the IR test.</li>
<li>IR test voltage and minimum value stated per circuit type (500 V/1 MΩ; SELV 250 V/0.5 MΩ).</li>
<li>Maximum Zs per circuit on the schedule, corrected for operating temperature.</li>
<li>PFC expected at each board stated, to compare with the measured value.</li>
<li>RCD type, IΔn and trip-time limit listed per RCD/RCBO.</li>
<li>Circuit numbering identical on the board, schedule of test results, ETS project and visualisation.</li>
<li>RCD test notice and test interval agreed with the client.</li>
<li>Certificate and schedule of results handed over with the as-built drawings.</li>
</ul>

## How I handle this on a remote project

The per-floor drawings include a test schedule: every circuit with its device, RCD type, maximum Zs and IR test method, so the local electrician knows what to disconnect before testing. During installation support I review the filled-in results before ETS commissioning starts; a circuit with a strange reading gets fixed before anything is programmed. Related: [sizing a breaker from load current](/guides/electrical/size-circuit-breaker-from-load-current/) and [MCB trip curves](/guides/electrical/mcb-trip-curves-b-c-d/).
