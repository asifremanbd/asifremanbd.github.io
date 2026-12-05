---
title: "Cost estimation & BOQ for electrical projects"
weight: 2
date: 2026-12-05
description: "Step-by-step electrical cost estimation: drawing review, quantity take-off, BOQ columns, labour, miscellaneous, contingency, overhead and profit, PWD rate schedule, and the proposal."
days: ["3 Dec 2026"]
tags: ["electrical design", "cost estimation", "BOQ", "PWD rate schedule"]
---

## Quick reference

- An estimate is a **forecast**; the final cost always moves a little. Be clear about what is included.
- Steps: **drawings & specs → item list → quantity take-off → rates → labour → miscellaneous → contingency → overhead & profit → proposal.**
- Equipment ratings come from the drawings (e.g. SLD: transformer kVA, %Z, fault level, breaking capacity, protection times).
- Device counts (lights, fans, sockets, breakers, PLC modules) are easy; **cable lengths** are the hard part.
- Add **5–10 % wastage** on cable and conduit (cutting, joints, bends).
- In Bangladesh, **PWD (Public Works Department) rate schedules** give approved unit rates by zone.

<p class="bn">বাংলা: BOQ = আইটেম, পরিমাণ, একক, রেট, মোট। কেবলে 5–10% বাড়তি ধরুন। সরকারি রেটের রেফারেন্স PWD রেট শিডিউল।</p>

## BOQ columns

| SL | Item / service | Sub-category | Qty | Unit | Rate | Amount |
|---|---|---|---|---|---|---|
| 1 | PVC cable | 2.5 mm² (1C, BYA) | 50 | m | 500 | 25,000 |
| 2 | Labour — wiring | per point | … | point | … | … |

- **Amount = Qty × Rate.** Showing the rate keeps the price transparent.
- Include **services** (labour, transport, testing & commissioning) as their own lines.
- Sub-categories matter: cable types (BYA, NYY, XLPE), sizes, conduit types, fitting types.

## Quantity take-off

- Count devices from layout drawings.
- Cable length from **executable/shop drawings** with routes and mounting heights; if missing, measure on site.
- Conduit fill (how many cables per conduit): follow the code tables (BNBC / IEC 60364).
- Add drops at each end (DB entry, device termination) and the wastage allowance.

## Labour, miscellaneous, contingency, overhead, profit

- **Labour:** list tasks → trade per task (electrician, helper, cable jointer, welder) → crew size for the target duration → rate per day/hour/point.
- **Miscellaneous:** PPE, consumables, small tools, rented equipment (drill, welding set, crane, earth tester), transport. Rent one-off equipment rather than buy.
- **Contingency:** money for the unknown (rework, damaged material, site incidents). Often a few percent of direct cost; scale with project risk.
- **Overhead:** office rent, utilities, admin, staff salaries, insurance, bank charges.
- **Profit:** added last, on top of cost + overhead.

## PWD rate schedule

- Published by the Public Works Department (গণপূর্ত অধিদপ্তর) for substations, HT/LT switchgear, generators, fittings, lifts, poles, etc.
- **Zone-based** (e.g. Dhaka–Mymensingh, Chattogram–Sylhet, Khulna–Barishal, Rajshahi–Rangpur). Always use the **latest edition**; the class example used 2022 data.
- Lifts are priced by capacity (e.g. 630 kg), speed (1–4 m/s) and number of stops, with an add-on per extra stop.

## The proposal

- Cover letter, BOQ summary (totals per section), detailed BOQ (separate sheets), timeline, terms & conditions (validity, payment, delays, exclusions).
- On large jobs each discipline (electrical, HVAC, WTP/ETP, fire) prepares its own BOQ; one person consolidates the summary.

<p class="fix"><strong>Class caution:</strong> the "VCB vs load-break switch depending on labour cost threshold" example was unclear in the recording. In practice the choice is driven by the <strong>protection requirement</strong> (fault interruption needs a breaker; an LBS + fuse only switches load) and utility rules, not by labour cost. Check the project specification.</p>

## Checklist

<ul class="check">
<li>Latest drawings, specifications and special notes reviewed.</li>
<li>Every device counted; cable lengths from routed drawings or site measure.</li>
<li>Wastage added to cable and conduit.</li>
<li>Rates sourced (PWD current edition or supplier quotes) and dated.</li>
<li>Labour, miscellaneous, contingency, overhead and profit as separate lines.</li>
<li>Proposal states validity, exclusions and payment terms.</li>
</ul>

## Sources

- [Public Works Department, Bangladesh](https://pwd.gov.bd) — schedule of rates (electrical).
- BNBC 2020 Part 8 — wiring and conduit requirements.
- IEC 60364-5-52 — selection and erection of wiring systems.
