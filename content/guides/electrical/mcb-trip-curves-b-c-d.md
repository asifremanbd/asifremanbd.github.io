---
title: "MCB Trip Curves B, C and D: Which One for LED, KNX and Motor Loads?"
slug: "mcb-trip-curves-b-c-d"
date: 2026-12-05T17:40:00+06:00
lastmod: 2026-12-05
label: "protection"
description: "What the B, C and D on an MCB really mean, why LED lighting trips B-curve breakers, and how earth-fault loop impedance limits your choice."
image: "/social/2026-12-05-mcb-trip-curves-b-c-d/banner.jpg"
tags: ["MCB", "trip curve", "B curve", "C curve", "inrush current", "LED lighting", "KNX"]
answer: "The letter is the **instantaneous (magnetic) trip range**: a **B** curve trips instantly at 3–5 × its rating, **C** at 5–10 ×, **D** at 10–20 ×. Overload behaviour is the same for all three. Use **B** for general home circuits, **C** where switch-on inrush is high (LED lighting groups, inverter ACs, small motors), and **D** only for big inrush loads such as transformers, and only if the earth-fault loop impedance is low enough."
takeaways:
  - "B, C and D differ in the **magnetic (instant) trip** range, not in overload protection."
  - "B: 3–5 × In · C: 5–10 × In · D: 10–20 × In, tripping in under 0.1 s (IEC 60898-1)."
  - "All three share the same thermal part: no trip at 1.13 × In for 1 hour, trip within 1 hour at 1.45 × In."
  - "LED drivers draw huge, very short inrush currents; many drivers on one B-curve MCB cause nuisance trips."
  - "A higher curve needs a **lower earth-fault loop impedance (Zs)** to disconnect in time: C allows half the Zs of B, D a quarter."
  - "KNX actuator channels have their own capacitive/inrush limits; check them separately from the MCB."
  - "US breakers (UL 489) are not sold by B/C/D letter; use the manufacturer's time-current curve."
faq:
  - q: "Does a C-curve MCB give less protection than a B-curve?"
    a: "Against overload, no: the thermal characteristic is the same. Against short circuits and earth faults, a C curve needs a higher fault current to trip instantly, so the circuit's earth-fault loop impedance must be lower. If the circuit meets the Zs limit for C, protection is equivalent."
  - q: "Why does my B-curve breaker trip when the lights switch on?"
    a: "LED drivers charge their input capacitors at switch-on, drawing tens of amps for a fraction of a millisecond. Add up enough drivers and the peak passes 3–5 × In. Fixes: fewer drivers per circuit, a C-curve MCB (if Zs allows), an inrush-current limiter, or a KNX/DALI actuator that switches at zero crossing."
  - q: "What is a Z or K curve?"
    a: "Manufacturer curves outside IEC 60898-1, made to IEC 60947-2. Z trips at about 2–3 × In for semiconductors and sensitive electronics; K at about 8–14 × In for motors and transformers. They are rare in homes."
  - q: "Can I just use D-curve breakers everywhere to stop nuisance trips?"
    a: "No. A D32 needs a loop impedance of about 0.34 Ω to disconnect in 0.4 s at 230 V. Most final circuits in a house exceed that, so the breaker would not clear an earth fault fast enough and the circuit would fail its test."
  - q: "Which curve for a KNX power supply?"
    a: "A KNX PSU (160–1280 mA bus output) draws little current; a B6 or C6 RCBO is normal. Follow the PSU datasheet, which states the recommended upstream protection."
sources:
  - "IEC 60898-1: Table 7 (instantaneous tripping ranges B, C, D) and conventional tripping currents."
  - "IEC 60947-2: circuit-breakers for industrial use (Z and K characteristics)."
  - "BS 7671:2018+A2:2022, Regulation 411.3.2 and Table 41.3 (maximum Zs for MCBs to BS EN 60898)."
  - "IEC 60364-4-41: automatic disconnection times (0.4 s for final circuits ≤ 32 A in TN systems at 230 V)."
  - "UL 489 and NEC 240 (US moulded-case breakers)."
  - "LED driver datasheets (inrush current and 'max drivers per B/C MCB' tables), e.g. Mean Well, Tridonic, Osram."
---

## Reading the curve

<figure class="dg"><svg viewBox="0 0 760 460" role="img" aria-label="Simplified MCB time-current curves showing the common thermal region and the B, C and D instantaneous trip bands at 3-5, 5-10 and 10-20 times rated current" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="460" fill="#EEF3FA" rx="18"/>
<g stroke="#0F1B2D" stroke-width="3" fill="none" stroke-linecap="round">
<line x1="90" y1="40" x2="90" y2="390"/><line x1="90" y1="390" x2="720" y2="390"/>
</g>
<g fill="#9CC2FF" opacity="0.8">
<rect x="280" y="300" width="100" height="80"/>
</g>
<rect x="380" y="300" width="130" height="80" fill="#FFB020" opacity="0.85"/>
<rect x="510" y="300" width="130" height="80" fill="#0F1B2D" opacity="0.25"/>
<path d="M120 60 C 170 150, 220 230, 280 290" stroke="#0F1B2D" stroke-width="4" fill="none"/>
<path d="M280 290 L280 380 M380 290 L380 380 M510 290 L510 380 M640 290 L640 380" stroke="#0F1B2D" stroke-width="2" stroke-dasharray="6 6"/>
<g fill="#0F1B2D" font-size="15">
<text x="20" y="70">1 h</text><text x="22" y="240">10 s</text><text x="12" y="385">0.01 s</text>
<text x="110" y="412">1×</text><text x="268" y="412">3×</text><text x="368" y="412">5×</text><text x="494" y="412">10×</text><text x="624" y="412">20×</text>
<text x="380" y="445" text-anchor="middle" font-weight="700">Current as a multiple of rated current (In)</text>
<text x="330" y="110" font-weight="700">Thermal (overload) curve</text><text x="330" y="130">same for B, C and D</text>
<text x="330" y="345" text-anchor="middle" font-weight="800" font-size="22">B</text>
<text x="445" y="345" text-anchor="middle" font-weight="800" font-size="22">C</text>
<text x="575" y="345" text-anchor="middle" font-weight="800" font-size="22">D</text>
<text x="330" y="368" text-anchor="middle" font-size="13">3–5×</text><text x="445" y="368" text-anchor="middle" font-size="13">5–10×</text><text x="575" y="368" text-anchor="middle" font-size="13">10–20×</text>
<text x="400" y="285" font-size="14">Magnetic (instant) trip band, &lt; 0.1 s</text>
</g>
</svg><figcaption>Simplified: the curve shape is shared; only the band where the breaker trips instantly moves.</figcaption></figure>

An MCB has two ways to trip:

1. **Thermal (overload).** A bimetal strip heats and bends. Slow and inverse: the bigger the overload, the faster. IEC 60898-1 fixes it for all curves: **no trip at 1.13 × In for 1 hour; trip within 1 hour at 1.45 × In**; at 2.55 × In it trips in roughly 1–60 seconds (≤ 32 A).
2. **Magnetic (instantaneous).** A coil pulls the latch open when current jumps to a multiple of In. This is where the letter matters:

| Curve | Instant trip between | Typical home use |
|---|---|---|
| B | 3 and 5 × In | Sockets, resistive loads, small lighting circuits, long cable runs |
| C | 5 and 10 × In | LED lighting groups, inverter split AC, fans, pumps, workshop |
| D | 10 and 20 × In | Transformers, large motors, X-ray-type equipment; rare in homes |
| Z / K (IEC 60947-2) | ≈ 2–3 × / 8–14 × | Electronics / motors; specialist only |

A B16 is guaranteed to trip instantly once the fault current exceeds 80 A, a C16 above 160 A, a D16 above 320 A.

## The limit nobody mentions: loop impedance

For an earth fault to disconnect in time (0.4 s for final circuits up to 32 A at 230 V in TN systems), enough fault current has to flow to reach the magnetic band. That depends on the **earth-fault loop impedance, Zs**:

<div class="fx">Zs(max) = (U0 × Cmin) ÷ Ia        U0 = 230 V, Cmin = 0.95, Ia = upper magnetic limit
B32: 218.5 ÷ (5 × 32)  = 1.37 Ω
C32: 218.5 ÷ (10 × 32) = 0.68 Ω
D32: 218.5 ÷ (20 × 32) = 0.34 Ω</div>

These match BS 7671 Table 41.3. Moving from B to C halves the impedance you are allowed; D quarters it. On a long radial in a villa, a C or D curve may simply not be compliant, even if it stops the nuisance trips. Measure or calculate Zs first.

## Why LED lighting trips B-curve breakers

An LED driver charges its input capacitor at switch-on. The peak can be **tens of amps for well under a millisecond** per driver, and it multiplies with every driver switched at the same moment. KNX makes this more likely: one scene command can switch twenty drivers in the same instant.

What to do:
- Use the driver datasheet's table "maximum number of drivers per B10/B16/C10/C16 MCB". Design to it.
- Split large lighting groups across circuits or KNX channels and switch them with a short stagger in the scene.
- Use a C-curve MCB if the circuit's Zs allows it.
- Choose KNX switch actuators rated for capacitive loads (C-load, often expressed as µF or "inrush 600 A/150 µs" style ratings) or DALI drivers switched by a DALI gateway, where the mains stays on and only the DALI command changes.
- Add an inrush-current limiter on big LED groups.

## Regional notes

| Region | What applies |
|---|---|
| **IEC / EU** | IEC 60898-1 curves B, C, D; disconnection times from IEC/HD 60364-4-41. National Zs tables follow the same formula. |
| **UK** | BS EN 60898 MCBs; max Zs from BS 7671 Table 41.3 (apply the 0.8 rule of thumb when testing at ambient temperature). |
| **GCC** | IEC/BS-type MCBs are standard in UAE, Qatar, Oman and Saudi residential boards; disconnection times per the local regulations, which follow IEC 60364 / BS 7671 practice. |
| **US** | UL 489 breakers carry no B/C/D letter; instantaneous trip is set by the manufacturer (and is adjustable on larger frames). Use the published time-current curve. |
| **Bangladesh** | IEC 60898 MCBs are common; apply the IEC disconnection-time check. |

## In a KNX smart home

- **The MCB protects the cable; the actuator protects itself only within its rating.** A 16 A KNX switch actuator channel might accept far less than 16 A of LED load because of inrush. Check both the MCB curve and the actuator's capacitive load rating.
- **Dimming actuators and DALI gateways** have their own fuses or electronic protection; the upstream MCB still has to meet Zs.
- **Scenes switch loads together.** Design for the worst simultaneous switch-on, not the average.
- **Motorised blinds and fans** on KNX are small motors with moderate inrush; B is usually fine, C if several motors share a circuit.

## Worked examples

**Apartment kitchen:** 12 LED downlight drivers on one circuit. Say the driver datasheet allows 10 per B10 and 20 per C10. Options: split them over two KNX channels on two B10s, or use one C10 after checking Zs ≤ 2.19 Ω (218.5 ÷ 100).

**Two-storey house:** 3.5 kW inverter split AC on 230 V: 3500 ÷ (230 × 0.95) ≈ 16 A. Manufacturer asks for a C20. Loop impedance measured 0.6 Ω < 1.09 Ω (C20 limit), so compliant.

**Villa:** 1 kVA isolation transformer for a pool lighting circuit. Transformer inrush can be 10–15 × In; a D-curve 6 A (Zs limit 1.82 Ω) or a K-curve device is typical. Verify Zs on site.

## Common mistakes

- Upgrading to C or D to stop nuisance trips without checking Zs.
- Thinking a C curve "allows more current". The rating (In) is the same; only the instant-trip point moves.
- Ignoring the KNX actuator's inrush rating because the MCB is fine.
- Mixing curves randomly across a board, so the electrician can't tell which choice was deliberate.

## Designer's checklist

<ul class="check">
<li>Default B for sockets and general circuits; C only where inrush justifies it.</li>
<li>Zs (calculated or measured) below the limit for the chosen curve and rating.</li>
<li>LED driver count per circuit within the datasheet's MCB table.</li>
<li>KNX actuator channel rated for the capacitive load and inrush, not just the steady current.</li>
<li>Scenes stagger large lighting groups.</li>
<li>Curve choice noted in the circuit schedule so the installer doesn't "upgrade" it on site.</li>
</ul>

## How I handle this on a remote project

In my design packs the circuit schedule lists each circuit's curve, rating and the KNX channel that switches it, with a Zs limit column the electrician fills in at testing. If a circuit can't meet the limit, we fix it on paper (shorter run, bigger cable or a different device) before the boards are ordered.
