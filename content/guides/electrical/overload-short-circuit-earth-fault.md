---
title: "Overload vs Short Circuit vs Earth Fault: The Three Faults Your Board Must Clear"
slug: "overload-short-circuit-earth-fault"
date: 2026-12-06T13:10:00+06:00
lastmod: 2026-12-06
label: "protection"
description: "Overload, short circuit and earth fault explained: what current flows, which device clears it, how fast, and how to design a smart home board for all three."
image: "/social/2026-12-06-overload-short-circuit-earth-fault/banner.jpg"
tags: ["overload", "short circuit", "earth fault", "disconnection time", "RCD", "MCB", "BS 7671", "KNX"]
answer: "An **overload** is a healthy circuit asked to carry more than it was designed for (a little too much current for a long time); a **short circuit** is line touching neutral or another line (a huge current, instantly); an **earth fault** is line touching earthed metal or a person (current returns through the earth path). The MCB's thermal part clears overloads, its magnetic part clears short circuits, and earth faults are cleared by the MCB **only if the loop impedance is low enough**, otherwise by an RCD."
takeaways:
  - "Overload = slightly too much current for too long. Cleared by the **thermal** (bimetal) part of an MCB, in seconds to an hour."
  - "Short circuit = line to neutral or line to line, hundreds to thousands of amps. Cleared by the **magnetic** part in under 0.1 s."
  - "Earth fault = line to earthed metal (or through a person). Fault current depends on the **earth-fault loop impedance, Zs**."
  - "IEC 60364-4-41 / BS 7671: final circuits must disconnect an earth fault in **0.4 s** (TN, 230 V) or **0.2 s** (TT)."
  - "On a TT supply the earth path is too weak for an MCB to see the fault; an **RCD** does the job."
  - "The board's breaking capacity must be at least the prospective fault current at that point."
  - "A KNX actuator is a switch, not a protective device; every circuit it switches still needs its MCB/RCBO."
faq:
  - q: "Is an earth fault the same as a short circuit?"
    a: "No. A short circuit is a fault between live conductors (line–neutral or line–line), limited only by the cable and supply impedance, so the current is very high. An earth fault returns through the protective conductor or the ground, which adds impedance; on a TN system it can still be hundreds of amps, on a TT system often only a few amps."
  - q: "Why does an RCD trip but the MCB doesn't?"
    a: "Because the fault is small and to earth. A few milliamps through a person or damp insulation will never reach the MCB's thermal or magnetic thresholds, but it upsets the balance between line and neutral that the RCD measures. That is exactly the fault the RCD is there for."
  - q: "Can an RCD protect against overload or short circuit?"
    a: "An RCCB cannot: a line–neutral short or overload is balanced, so it does not see it. Use an RCBO (RCD + MCB in one device) or an MCB/fuse upstream for overcurrent."
  - q: "How long can an overload last before the breaker trips?"
    a: "For an IEC 60898-1 MCB, at 1.13 × its rating it must not trip within 1 hour; at 1.45 × it must trip within 1 hour. A 30–50 % overload can therefore run for many minutes. That is intentional: cables tolerate it briefly, and it rides through motor starts."
  - q: "What is the disconnection time in the US NEC?"
    a: "The NEC does not set a disconnection time in seconds. It requires an effective ground-fault current path of low impedance (250.4(A)(5)) so the overcurrent device operates, plus GFCI protection (about 4–6 mA) for listed locations (210.8)."
  - q: "Does a KNX system detect faults?"
    a: "Not as protection. But current-detecting switch actuators can alarm on rising load before an overload trip, and an auxiliary contact on an MCB/RCBO wired to a KNX binary input tells the visualisation which circuit tripped."
sources:
  - "IEC 60364-4-41:2005+A1:2017, Clauses 411.3.2 (disconnection times, Table 41.1), 411.3.3 (additional protection by 30 mA RCD), 411.4.4 (TN condition Zs × Ia ≤ U0), 411.5.3 (TT condition with RCD)."
  - "IEC 60364-4-43: Clause 433.1 (overload: Ib ≤ In ≤ Iz and I2 ≤ 1.45 Iz) and Clause 434 (short-circuit protection, breaking capacity, k²S² ≥ I²t)."
  - "IEC 60898-1: conventional tripping currents 1.13 In / 1.45 In and instantaneous ranges B, C, D."
  - "BS 7671:2018+A2:2022, Regulations 411.3.2.2–411.3.2.4 and Table 41.1, 411.4.4, Table 41.3, Section 433, 434.5.1; IET Wiring Matters Issue 94 (March 2023), maximum earth-fault loop impedance for BS EN 60898 devices."
  - "NFPA 70 (NEC) 2023: Article 100 definition of Overcurrent, 110.9 (interrupting rating), 240.4 (conductor protection), 250.4(A)(5) (effective ground-fault current path), 210.8 (GFCI), 210.12 (AFCI)."
  - "IEC 62606 (AFDD) and BS 7671 Regulation 421.1.7."
---

## Three faults, three current paths

<figure class="dg"><svg viewBox="0 0 760 520" role="img" aria-label="Comparison of overload, short circuit and earth fault: current path, typical current, device that clears it and how fast" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="520" fill="#EEF3FA" rx="18"/>
<g stroke="#0F1B2D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
<rect x="24" y="70" width="228" height="420" rx="16" fill="#fff"/>
<rect x="266" y="70" width="228" height="420" rx="16" fill="#fff"/>
<rect x="508" y="70" width="228" height="420" rx="16" fill="#fff"/>
</g>
<g fill="none" stroke="#0F1B2D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
<path d="M50 130 H226"/><path d="M50 200 H226"/>
<rect x="110" y="140" width="56" height="50" rx="8" fill="#9CC2FF"/>
<path d="M120 140 V130 M156 140 V130 M120 190 V200 M156 190 V200"/>
<path d="M292 130 H468"/><path d="M292 200 H468"/>
<path d="M534 130 H710"/><path d="M534 200 H710"/>
<path d="M556 245 H710" stroke-dasharray="8 8"/>
</g>
<path d="M380 130 L370 150 L392 165 L372 185 L380 200" fill="none" stroke="#FFB020" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M622 130 L612 160 L634 190 L622 245" fill="none" stroke="#FFB020" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="100" y="140" width="76" height="50" rx="8" fill="none" stroke="#FFB020" stroke-width="6"/>
<g fill="#0F1B2D" font-size="14">
<text x="138" y="50" text-anchor="middle" font-weight="800" font-size="21">Overload</text>
<text x="380" y="50" text-anchor="middle" font-weight="800" font-size="21">Short circuit</text>
<text x="622" y="50" text-anchor="middle" font-weight="800" font-size="21">Earth fault</text>
<text x="34" y="125">L</text><text x="34" y="205">N</text>
<text x="276" y="125">L</text><text x="276" y="205">N</text>
<text x="518" y="125">L</text><text x="518" y="205">N</text><text x="518" y="250">PE</text>
<text x="138" y="232" text-anchor="middle">Too many loads on</text><text x="138" y="250" text-anchor="middle">a healthy circuit</text>
<text x="380" y="232" text-anchor="middle">Line touches neutral</text><text x="380" y="250" text-anchor="middle">(or another line)</text>
<text x="622" y="275" text-anchor="middle">Line touches earthed metal</text><text x="622" y="293" text-anchor="middle">or a person</text>
</g>
<g fill="#0F1B2D" font-size="14">
<text x="40" y="320" font-weight="700">Current</text><text x="40" y="340">1.1–3 × In</text>
<text x="40" y="375" font-weight="700">Cleared by</text><text x="40" y="395">MCB thermal part</text>
<text x="40" y="430" font-weight="700">Time</text><text x="40" y="450">seconds to 1 hour</text>
<text x="282" y="320" font-weight="700">Current</text><text x="282" y="340">100s to 1000s of A</text>
<text x="282" y="375" font-weight="700">Cleared by</text><text x="282" y="395">MCB magnetic part</text>
<text x="282" y="430" font-weight="700">Time</text><text x="282" y="450">&lt; 0.1 s</text>
<text x="524" y="320" font-weight="700">Current</text><text x="524" y="340">set by Zs: mA to 100s of A</text>
<text x="524" y="375" font-weight="700">Cleared by</text><text x="524" y="395">MCB if Zs low, else RCD</text>
<text x="524" y="430" font-weight="700">Time</text><text x="524" y="450">0.4 s TN · 0.2 s TT</text>
</g>
</svg><figcaption>The fault decides the current; the current decides which part of the protection has to act.</figcaption></figure>

Every final circuit in a home needs protection against three different events. They look similar on a fault report ("the breaker tripped"), but the physics and the design checks are different.

### 1. Overload

The circuit is healthy. Nothing is broken. It is simply carrying more current than the cable was sized for: a heater, a kettle and an oven on one radial, or a pump that has started to seize. The current is modestly above the rating, typically 1.1 to 3 times, and the danger is slow: the cable insulation overheats over minutes and ages.

The MCB's **thermal** element (a bimetal strip) handles this. IEC 60898-1 fixes the behaviour: no trip at 1.13 × In within 1 hour, trip within 1 hour at 1.45 × In. The design rule from IEC 60364-4-43 Clause 433.1 is:

<div class="fx">Ib ≤ In ≤ Iz        and        I2 ≤ 1.45 × Iz
Ib = design current · In = device rating · Iz = cable capacity after derating
I2 = current that surely trips the device (1.45 × In for an IEC 60898-1 MCB)</div>

With an IEC 60898-1 MCB the second condition is met automatically once In ≤ Iz. With a rewirable (semi-enclosed) fuse it is not, which is why those need a bigger cable.

### 2. Short circuit

Line touches neutral, or one line touches another: a nail through a cable, a crushed flex, water in a junction box. The only thing limiting the current is the impedance of the supply and the cable, so the current is very large. Near a UK consumer unit it can be several kA.

The MCB's **magnetic** element trips instantly (under 0.1 s) once the current passes its curve threshold (3–5 × In for B, 5–10 × In for C; see [MCB trip curves B, C and D](/guides/electrical/mcb-trip-curves-b-c-d/)). Two checks from IEC 60364-4-43 Clause 434:

- **Breaking capacity ≥ prospective short-circuit current** at that board. A 6 kA MCB on a point with 10 kA prospective fault current may not survive the fault. UK distribution networks commonly declare up to 16 kA for single-phase domestic supplies, which consumer units handle through a tested conditional rating with the upstream service fuse.
- **The cable must survive the energy let through** before the device opens: k²S² ≥ I²t (the adiabatic check). With MCBs and the usual cable sizes in homes it is rarely the limit, but it matters for small cables on large devices.

### 3. Earth fault

Line touches something connected to earth: the metal case of an oven, a steel back box, a pool pump body, or a person standing on the ground. The current returns through the protective conductor (PE) and the earthing system rather than through the neutral.

How much current flows depends on the **earth-fault loop impedance, Zs**: the supply transformer, the line conductor out, and the protective conductor back. That is the key difference from a short circuit:

- On a **TN** supply (TN-S, TN-C-S/PME, the usual UK, EU-urban and GCC arrangement), the return is a metallic conductor back to the transformer. Zs is usually low enough that the earth fault looks like a short circuit to the MCB, and its magnetic part clears it.
- On a **TT** supply (own earth rod, common in rural Europe and some villas), the return passes through the soil. Zs can be tens or hundreds of ohms, the fault current only a few amps, and the MCB never sees it. An **RCD** is the only practical way to disconnect in time.

The requirement in IEC 60364-4-41 Clause 411.4.4 (BS 7671 Regulation 411.4.4) is:

<div class="fx">Zs × Ia ≤ U0 × Cmin            U0 = 230 V, Cmin = 0.95 (BS 7671)
Ia = current that operates the device within the required time
Example B16 MCB, 0.4 s: Ia = 5 × 16 = 80 A  →  Zs ≤ 218.5 ÷ 80 = 2.73 Ω</div>

That 2.73 Ω matches BS 7671 Table 41.3. If the measured Zs (corrected for conductor temperature) is above the limit, the circuit fails, even though the MCB is "the right size".

## Disconnection times

| Circuit (230 V) | TN system | TT system |
|---|---|---|
| Final circuit ≤ 63 A with one or more socket-outlets | 0.4 s | 0.2 s |
| Final circuit ≤ 32 A supplying only fixed equipment | 0.4 s | 0.2 s |
| Distribution circuits and other final circuits | 5 s | 1 s |

Source: IEC 60364-4-41 Clause 411.3.2 and Table 41.1; BS 7671:2018+A2:2022 Regulations 411.3.2.2–411.3.2.4 and Table 41.1. In a TT system where the 0.2 s is achieved by an RCD, the condition is RA × IΔn ≤ 50 V (411.5.3).

## Where the 30 mA RCD fits

The earth-fault rule above is **fault protection**: it limits the time exposed metal stays live. A 30 mA RCD gives **additional protection**: it trips on a few tens of milliamps through a person who touches a live part directly, a current far too small for any MCB. IEC 60364-4-41 Clause 411.3.3 requires it for socket-outlets up to 32 A for ordinary persons; BS 7671 also requires it for lighting circuits in dwellings (411.3.4) and for cables concealed in walls at less than 50 mm (522.6.202). For which device to use (RCCB, RCBO, Type A, B, F), see [MCB vs RCCB vs RCBO](/guides/electrical/mcb-vs-rccb-vs-rcbo/).

A fourth event, the **arc fault** (a loose terminal or damaged cable arcing in series with the load), draws normal current and has no earth leakage, so neither the MCB nor the RCD sees it. That is what an AFDD (IEC 62606) is for. BS 7671 Regulation 421.1.7 requires AFDDs on socket circuits in some higher-risk residential buildings and recommends them elsewhere.

## Worked examples

**Apartment, TN-C-S, 230 V.** Kitchen socket radial on a B32 RCBO, 4 mm² cable. Overload: Ib 25 A ≤ 32 A ≤ Iz (about 37 A after derating for this route). Short circuit: prospective fault current at the board 3 kA, RCBO rated 6 kA. Earth fault: measured Zs 0.9 Ω; Table 41.3 limit for B32 is 1.37 Ω (× 0.8 for testing at room temperature = 1.10 Ω), so it passes. The 30 mA element covers the sockets.

**Two-storey house, TT, own earth rod.** Measured RA = 80 Ω. Outdoor socket fault to earth: current ≈ 230 ÷ 80 ≈ 3 A, which no MCB will clear quickly. A 30 mA RCD does: 80 Ω × 0.03 A = 2.4 V, far below 50 V. On TT every circuit relies on RCDs, so RCBOs per circuit avoid one fault blacking out half the house.

**Villa, long garden lighting run.** C10 MCB on 80 m of 2.5 mm² SWA. Calculated Zs 2.6 Ω; the C10 limit is 2.19 Ω (218.5 ÷ 100). The MCB will not clear an earth fault in 0.4 s. Options: a B10 (limit 4.37 Ω) if the LED inrush allows, a bigger cable, or rely on an RCBO and confirm the local rules accept that for the circuit type.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 60364-4-41 (shock: disconnection times, Zs condition, 30 mA RCD), IEC 60364-4-43 (overload and short circuit), IEC 60898-1 / 61009-1 devices. |
| **UK** | BS 7671:2018+A2:2022: 411.3.2 and Table 41.1 (times), 411.4.4 with Cmin 0.95 and Table 41.3 (max Zs), Section 433 (overload), 434.5.1 (breaking capacity), 411.3.3 / 411.3.4 (30 mA RCD), 421.1.7 (AFDD). IET On-Site Guide gives the same limits for typical domestic circuits. |
| **EU** | HD 60364-4-41 and -4-43 (IEC text adopted). National variants add RCD rules, and some go further than IEC on 30 mA RCD coverage of domestic circuits. Check the national standard (e.g. VDE 0100-410, NF C 15-100). |
| **GCC** | UAE (DEWA, ADDC), Qatar (KAHRAMAA), Oman and Saudi (SBC 401) regulations follow IEC / BS 7671 principles: Zs-based disconnection and RCD protection. Required RCD sensitivities and earthing systems differ by authority; check with the local authority. |
| **US** | NEC 2023: "overcurrent" covers overload, short circuit and ground fault (Article 100). Breakers protect conductors (240.4) and need adequate interrupting rating (110.9). No disconnection time in seconds; instead an effective low-impedance ground-fault path (250.4(A)(5)). GFCI (Class A, about 4–6 mA) per 210.8, AFCI per 210.12. |
| **Bangladesh** | BNBC 2020 Part 8 follows IEC practice for protection and earthing; detailed disconnection-time clauses not verified here, so check with the local authority. |

## In a KNX smart home

- **The actuator is not the protection.** A KNX switch actuator channel is a relay. It does not clear an overload, a short circuit or an earth fault. Each channel's load circuit still needs its MCB or RCBO sized for the cable, and the actuator's own channel rating must not be exceeded.
- **Use current detection to catch overloads early.** Switch actuators with current measurement can send an alarm to the visualisation when a circuit runs near its rating, long before the thermal trip. Useful on heaters, pumps and EV circuits.
- **Report trips.** Fit auxiliary (trip-indication) contacts on key MCBs/RCBOs and wire them to a KNX binary input. The home owner sees "Kitchen sockets tripped" instead of "the fridge is off".
- **Keep the KNX PSU on its own RCBO.** An earth fault on a socket circuit should never take the bus down. One RCBO per circuit (or at least the PSU and control circuits on their own device) keeps scenes, heating and alarms running.
- **The bus itself is SELV.** The KNX TP line is separated from mains; a mains earth fault does not travel on it, but keep bus and mains cables segregated as the installation rules require.

## Common mistakes

- Treating "the breaker didn't trip" as proof of no fault. On TT, or on a long run, an earth fault can sit below the MCB's magnetic threshold indefinitely.
- Upsizing the MCB to stop overload trips, which removes the cable's overload protection.
- Checking only In and the curve, never the Zs limit.
- Installing 6 kA devices where the prospective fault current is higher.
- Expecting an RCCB to protect against short circuits.
- Assuming the KNX actuator "protects" the load.

## Designer's checklist

<ul class="check">
<li>Ib ≤ In ≤ Iz for every circuit, with derating applied to Iz.</li>
<li>Breaking capacity of every device ≥ prospective fault current at its board.</li>
<li>Earthing system known (TN-S, TN-C-S, TT) and recorded on the drawings.</li>
<li>Max Zs per circuit listed; measured values recorded at testing (× 0.8 rule for room-temperature tests in the UK).</li>
<li>30 mA RCD on sockets, domestic lighting and concealed cables where the local rules require it.</li>
<li>KNX PSU and control circuits on their own RCBO.</li>
<li>Trip-indication contacts on critical circuits wired to KNX binary inputs.</li>
</ul>

## How I handle this on a remote project

The board schedules I send carry, for every circuit, the device type and rating, the breaking capacity, the maximum Zs and the KNX channel that switches it. The electrician gets a clear target for testing, and anything that can't meet it is changed on paper during the drawing phase, not on site.
