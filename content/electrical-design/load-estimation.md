---
title: "Load estimation: demand, diversity and transformer sizing"
weight: 1
date: 2026-12-05
description: "Connected load vs maximum demand, demand/diversity/simultaneity factors from BNBC, NEC and IEC 61439, area-based load density, and choosing a transformer."
days: ["2 Dec 2026"]
tags: ["electrical design", "load estimation", "diversity factor", "BNBC", "NEC", "IEC 61439"]
---

## Quick reference

- **Connected load** = sum of all equipment ratings on a circuit or board.
- **Maximum demand (MD)** = the highest load that actually runs at the same time. Breakers, cables and transformers are sized on **MD**, not connected load.
- **Demand factor** (≤ 1) applies to a group of loads: MD = connected × DF. (10 lights, max 7 on → 0.7.)
- **Diversity factor** (≥ 1, UK/US usage) applies between boards: MD_MDB = Σ MD_SDB ÷ diversity factor.
- **Simultaneity / coincidence factor** = 1 ÷ diversity factor (≤ 1); IEC 61439 calls it the **rated diversity factor** and you multiply by it.
- Code order for Bangladesh: **BNBC 2020 Part 8** first; where BNBC is silent, NEC (NFPA 70) or IEC.
- Load estimation comes **before** architectural drawings: the architect needs space for substation, transformer and generator rooms early.

<p class="bn">বাংলা: ব্রেকার, কেবল, ট্রান্সফর্মার বাছাই হয় ম্যাক্সিমাম ডিমান্ড দিয়ে, কানেক্টেড লোড দিয়ে নয়। আগে BNBC, না থাকলে NEC/IEC।</p>

## Formulas

<div class="fx">MD (group)  = Σ connected load × demand factor
MD (MDB)    = Σ MD(SDB) × simultaneity factor      (= Σ MD(SDB) ÷ diversity factor)
Area method = built-up area (m²) × load density (W/m²)
kVA         = kW ÷ power factor
Transformer : next standard size above MD, aiming for ~70–80 % loading</div>

## Factor tables used in class

**BNBC 2020 Part 8 (Appendix tables, as taught):** lighting — residential 66 %, small shop/office 90 %, small hotel/guest house 70 %. Residential cooking: 10 A + 30 % of the remainder + 5 A if a socket is included. Shop/office/hotel cooking: largest appliance 100 % + second 80 % + rest 60 %.

**NEC (NFPA 70) Article 220:**

| Load | Demand factor |
|---|---|
| Dwelling general lighting | first 3,000 VA 100 %, 3,001–120,000 VA 35 %, rest 25 % |
| Hospital lighting | first 50,000 VA 40 %, rest 20 % |
| Non-dwelling receptacles | first 10 kVA 100 %, rest 50 % |
| Commercial kitchen equipment (number of units) | 1–2: 100 %, 3: 90 %, 4: 80 %, 5: 70 %, 6+: 65 % |

**IEC 61439-2 Table 101 (rated diversity factor):** 2–3 circuits 0.9; 4–5: 0.8; 6–9: 0.7; 10+: 0.6. Heating and air-conditioning are normally taken at 1.0.

## Load density (area method)

| BNBC Table 8.1.7 | Non-AC (W/m²) | AC (W/m²) |
|---|---|---|
| Residential | 20 | 75 |
| Hospital | 32 | 80 |
| Hotel | 24 | 75 |
| Parking | 4 | — |

These cover lighting, sockets and AC only. Add lifts, water/fire pumps and process machines separately. Areas: **plot area** (whole site), **footprint** (built part), **built-up area** = sum of all floors.

## Worked examples

- 15 × 20 W LED (residential) = 300 W × 66 % = **198 W**.
- SDB1, 4 circuits: 18 kW × 0.8 = 14.4 kW. SDB2, 7 circuits: 35 kW × 0.7 = 24.5 kW. MDB, 2 boards: (14.4 + 24.5) × 0.9 = **35 kW**.
- Hospital 6,000 m²: non-AC 6,000 × 32 = 192 kW; AC 6,000 × 80 = 480 kW.
- Hotel (class Excel): 6 levels × 450 m² = 2,700 m² at 75 W/m², parking, lift ≈ 40 kW, pumps, PF 0.9 → **314 kVA → 400 kVA transformer** (≈ 79 % loading).

<p class="fix"><strong>Class corrections / cautions:</strong> (1) The transformer list was given as 50, 100, 150, 200, 250, 400, 500 kVA. Standard distribution sizes also include <strong>315 and 630 kVA</strong>. 315 kVA would be at 100 % for a 314 kVA load, so 400 kVA is still the right choice, but for the right reason (loading margin and growth). (2) NEC dwelling lighting load was given as 11 VA/m² (1 VA/ft²). For dwellings NEC uses <strong>33 VA/m² (3 VA/ft²)</strong>; check the edition you use. (3) The kitchen-equipment table skipped 5 units (70 %). (4) "BNBC requires a substation above 50 kW" — I could not confirm this threshold; check BNBC 2020 Part 8 and the utility (DESCO/DPDC/REB) connection rules before relying on it. (5) "Diversity factor" means a divisor (≥ 1) in UK/US usage but a multiplier (≤ 1) in IEC 61439: always state which.</p>

## Checklist

<ul class="check">
<li>List connected loads per SDB; apply demand factors per load type (BNBC first).</li>
<li>Apply simultaneity between SDBs to get MDB demand.</li>
<li>Early stage: area × W/m², plus lifts, pumps, fire pumps, special machines.</li>
<li>Convert kW to kVA with a realistic power factor.</li>
<li>Pick the next standard transformer size with 20–30 % margin; reserve room space with the architect.</li>
<li>Decide supply voltage (LV 400 V or 11 kV) and start the utility approval.</li>
</ul>

## Sources

- BNBC 2020 Part 8: Building Services (electrical installations), Bangladesh.
- NFPA 70 (NEC) Article 220: branch-circuit, feeder and service load calculations.
- IEC 61439-2 Table 101: rated diversity factor for assemblies.
- IEEE Std 241-1990 (Gray Book): electric power systems in commercial buildings (pump load tables).
