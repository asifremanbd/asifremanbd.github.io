---
title: "How Many Solar Panels per String? Cold Voc and Hot Vmp vs Inverter Limits"
slug: "how-many-panels-per-string-cold-voc-hot-vmp"
date: 2026-12-11T09:02:00+06:00
lastmod: 2026-12-11
label: "string design"
description: "Size a solar string in four checks: cold Voc under the inverter max, hot Vmp above the MPPT floor, current limits and DC/AC ratio. UK, Dubai, US examples."
image: "/social/2026-12-11-how-many-panels-per-string-cold-voc-hot-vmp/banner.jpg"
tags: ["panels per string", "string sizing", "cold Voc", "hot Vmp", "MPPT voltage range", "NEC 690.7", "IEC 62548-1", "DEWA 600 V villa"]
answer: "The **maximum** number of panels in a string is the inverter's maximum DC voltage divided by one panel's **Voc at the coldest expected temperature**, rounded down. The **minimum** is the bottom of the MPPT range divided by one panel's **Vmp at its hottest cell temperature**, rounded up. Then check the string current against the input limits and the total array against the inverter's maximum PV power. With a 440 W panel and a 600 V inverter, that typically gives **7 to 13 panels** per string in the UK."
takeaways:
  - "Max panels = V_dc,max ÷ Voc,cold (round down). Voc,cold = Voc × (1 + βVoc × (Tmin − 25)), with βVoc as a negative decimal."
  - "Min panels = V_mppt,min ÷ Vmp,hot (round up). Hot cell temperature on a roof is often 65–80 °C, not 25 °C."
  - "Never size on STC Voc: a string that is 553 V at 25 °C can be over 600 V on a frosty morning."
  - "Current checks: string Isc under the input's short-circuit limit (hard limit); Imp under the max input current (or the inverter clips)."
  - "Dwelling voltage limits: 600 V DC in the US (NEC 690.7) and on Dubai villas (DEWA, calculated at 0 °C). IEC and BS 7671 set no dwelling limit; the equipment rating is the limit."
  - "No temperature data? IEC 60364-7-712 says take Voc,max = 1.2 × Voc STC."
  - "Leave margin at both ends. A string that passes by 0.4 V will fail on the coldest morning the data didn't include."
faq:
  - q: "What happens if the string voltage goes above the inverter's maximum?"
    a: "The inverter's input stage can be damaged, and the warranty is usually void. SMA's documentation says the maximum input voltage must never be exceeded. It happens on cold, bright mornings, when the inverter hasn't started yet and the string sits at open-circuit voltage, which is why the check uses cold Voc, not Vmp."
  - q: "What temperature should I use for cold Voc?"
    a: "The lowest expected ambient temperature at the site. In the US, NEC 690.7 points to the ASHRAE 'Extreme Annual Mean Minimum Design Dry Bulb Temperature'. DEWA fixes 0 °C for Dubai. In the UK and EU, use the site's long-term minimum from the national weather service; MCS MIS 3002 doesn't set a figure. If you have no data at all, IEC 60364-7-712 Annex B allows 1.2 × Voc at STC."
  - q: "Why does the hot Vmp check matter?"
    a: "If the string's working voltage falls below the MPPT range on a hot afternoon, the inverter can't hold the maximum power point and loses energy just when the sun is strongest. On some inverters, below the full-power MPPT range it also derates. The hot check sets the minimum string length."
  - q: "Can I use the Table 690.7(A) factor instead of the manufacturer's coefficient?"
    a: "Yes, for crystalline modules under NEC 690.7(A)(2). The table is conservative: at −30 °C it gives 1.21, while a −0.25 %/°C module coefficient gives 1.14. With the manufacturer's coefficient (690.7(A)(1)), you often fit one more panel per string."
  - q: "Is it OK to put more panel watts than the inverter's rating?"
    a: "Within the manufacturer's limit, yes. SMA's Sunny Boy 5.0 accepts up to 7,500 Wp on a 5,000 W inverter (150 %), and Huawei's SUN2000-5KTL-L1 recommends up to 7,500 Wp. The inverter clips a little at noon in summer, and gains in the mornings, evenings and winter. Voltage and current limits still apply exactly."
  - q: "Do I need the same number of panels on each MPPT?"
    a: "No. Each MPPT is sized on its own: the number of panels, the orientation and the strings in parallel can differ. Strings in parallel on one MPPT must have the same number of panels and face the same way."
  - q: "Do microinverters or optimisers change the calculation?"
    a: "Microinverters: check one or two panels' cold Voc against the micro's maximum input voltage (often about 60 V). Optimisers: the string voltage is set by the optimiser system, so follow the manufacturer's string length table instead of the bare-panel calculation."
sources:
  - "IEC 62548-1:2023, Photovoltaic (PV) arrays – Design requirements: 5.1.10 considerations due to operating temperature; Annex F (normative) F.1 U_OC MAX, F.1.1 PV array maximum voltage, Table F.1 voltage correction factors for crystalline silicon modules; Annex E Table E.1 decisive voltage classes. IEC TS 62548:2013, 3.1.37: PV array maximum voltage = V_OC ARRAY corrected for worst-case ambient temperature."
  - "IEC 60364-7-712:2017, 712.3.14 (U_OC MAX), 712.512.1.1.101 (determination of U_OC MAX), 712.512.1.1.102.1 (equipment rated at least U_OC MAX), 712.521.101.1 (cables), 712.414.101 (SELV/PELV ≤ 60 V DC), Annex B.1 (correction factor; where data is missing U_OC MAX = 1.2 × U_OC STC)."
  - "BS 7671:2018+A4:2026 Section 712 (based on IEC 60364-7-712); no specific DC voltage limit for dwellings found. MCS MIS 3002:2025 v1.0, 3.2.1–3.2.2: design to the IET Code of Practice for Grid-Connected Solar PV Systems; BS 7671 takes precedence where they conflict."
  - "NFPA 70, NEC 2023, 690.7: maximum PV system voltage, 600 V for one- and two-family dwellings, 1000 V for other buildings; (A)(1) manufacturer temperature coefficients and lowest expected ambient (ASHRAE Extreme Annual Mean Minimum Design Dry Bulb Temperature, informational note); (A)(2) Table 690.7(A) correction factors for crystalline modules (e.g. 4 to 0 °C 1.10; −6 to −10 °C 1.14; −26 to −30 °C 1.21; −36 to −40 °C 1.25); (A)(3) PE-stamped calculation for systems of 100 kW or more. Summaries by Mike Holt (EC&M)."
  - "UCF Florida Solar Energy Center, Solar Reference Map: discontinued 2 December 2025; ASHRAE climatic data recommended instead."
  - "DEWA, Standards for Distributed Renewable Resources Generators Connected to the Distribution Network, version 3.0 (2023), §2.1: maximum 1000 V DC on buildings and 600 V DC on private villas, calculated at a minimum outdoor temperature of 0 °C; above 1000 V up to 1500 V only for canopies or urban design; inverters to operate at 50 °C ambient with no more than 25 % derating."
  - "Sandia National Laboratories PV Performance Modeling Collaborative, 'NOCT cell temperature': NOCT at 800 W/m², 20 °C air, 1 m/s wind; adjustment for mounting standoff (open rack +0; 1.5–2.5 in +6 °C; 0.5–1.5 in +11 °C; 0–0.5 in +18 °C)."
  - "SMA Sunny Boy 5.0 (SB5.0-1AV-41) technical data: max PV array power 7500 Wp; max input voltage 600 V; MPP voltage range 175–500 V; rated input voltage 365 V; initial input voltage 125 V; 2 MPPTs; max input current 15 A per MPPT; max short-circuit current 20 A per input."
  - "SMA, inverter oversizing guidance: maximum input voltage must never be exceeded; PV short-circuit current must not exceed the inverter maximum."
  - "Huawei SUN2000-5KTL-L1 specifications: max input voltage 600 V; MPPT range 90–560 V; start-up voltage 100 V; rated input voltage 360 V; 2 MPPTs; max input current 12.5 A per MPPT; max short-circuit current 18 A; recommended max PV power 7500 Wp."
  - "Jinko Solar JKM440N-54HL4R-V datasheet: Voc 39.38 V, Vmp 32.81 V, Isc 13.86 A, Imp 13.41 A; Pmax −0.29 %/°C, Voc −0.25 %/°C, Isc +0.045 %/°C; NOCT 45 ± 2 °C; maximum system voltage 1500 V DC."
  - "SolarEdge, inverter oversizing guide (2020): 135 % for single-phase inverters up to SE6000, 155 % for HD-Wave."
  - "SREDA, Net Metering Guidelines 2018 (Bangladesh): no string-voltage requirement; refers to VDE 0100-712 and IEC 62446."
---

## The inverter's voltage window

<figure class="dg"><svg viewBox="0 0 760 520" role="img" aria-label="A horizontal voltage scale from 0 to 650 volts for a 600 volt inverter. Start-up at 125 volts, MPPT range from 175 to 500 volts, maximum DC input 600 volts. Each string is drawn as a bar from its hot Vmp to its cold Voc. 8 panels: 229 to 343 volts, fits. 10 panels: 286 to 428 volts, fits. 14 panels: 401 to 600 volts, cold Voc touches the limit, too tight. 6 panels: hot Vmp 172 volts, below the MPPT floor." xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
<rect width="760" height="520" fill="#EEF3FA" rx="18"/>
<text x="40" y="46" fill="#0F1B2D" font-size="19" font-weight="800">440 W panel on a 600 V inverter · UK, −10 °C to 69 °C cells</text>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round">
<rect x="60" y="80" width="172" height="40" fill="#fff"/>
<rect x="232" y="80" width="320" height="40" fill="#9CC2FF"/>
<rect x="552" y="80" width="99" height="40" fill="#fff"/>
<rect x="651" y="80" width="49" height="40" fill="#0F1B2D"/>
</g>
<g fill="#0F1B2D" font-size="13" text-anchor="middle">
<text x="146" y="105">below MPPT</text>
<text x="392" y="105" font-weight="800" font-size="15">MPPT range 175–500 V</text>
<text x="601" y="105">Voc only</text>
</g>
<text x="675" y="105" fill="#FFB020" font-size="13" font-weight="800" text-anchor="middle">over</text>
<g fill="#0F1B2D" font-size="13" text-anchor="middle">
<text x="60" y="142">0</text>
<text x="183" y="142">125 start</text>
<text x="232" y="160">175</text>
<text x="552" y="142">500</text>
<text x="651" y="160" font-weight="800">600 V max</text>
</g>
<g stroke="#0F1B2D" stroke-width="2" stroke-dasharray="5 6">
<path d="M232 120 V470"/><path d="M651 120 V470"/>
</g>
<g fill="#0F1B2D" font-size="15" font-weight="800">
<text x="40" y="206">6 panels</text>
<text x="40" y="276">8 panels</text>
<text x="40" y="346">10 panels</text>
<text x="40" y="416">14 panels</text>
</g>
<g stroke="#0F1B2D" stroke-width="3" stroke-linejoin="round">
<rect x="229" y="214" width="84" height="22" rx="11" fill="#fff"/>
<rect x="285" y="284" width="113" height="22" rx="11" fill="#9CC2FF"/>
<rect x="342" y="354" width="139" height="22" rx="11" fill="#9CC2FF"/>
<rect x="455" y="424" width="196" height="22" rx="11" fill="#FFB020"/>
</g>
<g fill="#0F1B2D" font-size="13">
<text x="320" y="230">172 V hot: just under the floor ✗</text>
<text x="406" y="300">229–343 V ✓</text>
<text x="489" y="370">286–428 V ✓</text>
<text x="446" y="440" text-anchor="end">401 V hot</text>
<text x="640" y="470" text-anchor="end">599.6 V cold: too tight ✗</text>
</g>
<text x="380" y="500" fill="#0F1B2D" font-size="14" text-anchor="middle">Left end of each bar = hot Vmp (must be ≥ MPPT floor). Right end = cold Voc (must be &lt; max DC).</text>
</svg><figcaption>A string fits when its whole hot-to-cold voltage band sits inside the window, with margin at both ends.</figcaption></figure>

## Why the panel count has two limits

A panel's voltage isn't fixed. It falls as the cells heat up and rises as they cool (see [temperature coefficients and NOCT](/guides/solar/solar-panel-temperature-coefficient-noct/)). A string of panels in series adds those voltages, so its voltage swings with the weather:

- **Cold, bright morning, inverter not yet running:** the string sits at **open-circuit voltage (Voc)**, at its highest. If that exceeds the inverter's **maximum DC input voltage**, the inverter can be damaged. This sets the **maximum** number of panels.
- **Hot summer afternoon, inverter working:** the string runs at its **maximum power voltage (Vmp)**, lowered by the heat. If that falls below the **MPPT range**, the inverter can't track the maximum power point and loses energy. This sets the **minimum** number of panels.

Everything else (current limits, the DC/AC ratio, the number of strings) comes after the voltage window. The basics of series strings are in [series vs parallel solar panels](/guides/solar/series-vs-parallel-solar-panels/).

## How to calculate panels per string

### Step 1: maximum panels (cold Voc)

<div class="fx">Voc,cold = Voc × (1 + βVoc × (Tmin − 25))
N_max = V_dc,max ÷ Voc,cold     → round DOWN
βVoc as a decimal: −0.25 %/°C → −0.0025</div>

**Tmin** is the lowest expected **ambient** temperature at the site. Before sunrise the cells sit at air temperature, and the first light gives full Voc before they warm up.

- **US:** NEC 690.7 uses the ASHRAE *Extreme Annual Mean Minimum Design Dry Bulb Temperature*. The free FSEC solar reference map was discontinued in December 2025, so take it from ASHRAE climatic data.
- **Dubai:** DEWA fixes **0 °C**.
- **UK and EU:** no figure in MCS MIS 3002 or the IEC standards. Use the national weather service's long-term minimum for the nearest station.
- **No data at all:** IEC 60364-7-712 Annex B: Voc,max = **1.2 × Voc STC**.

The NEC also allows a table instead of the coefficient (690.7(A)(2), crystalline modules only):

| Lowest ambient (°C) | 4 to 0 | −1 to −5 | −6 to −10 | −11 to −15 | −16 to −20 | −26 to −30 | −36 to −40 |
|---|---|---|---|---|---|---|---|
| Factor | 1.10 | 1.12 | 1.14 | 1.16 | 1.18 | 1.21 | 1.25 |

### Step 2: minimum panels (hot Vmp)

<div class="fx">T_cell,max ≈ T_amb,max + (NOCT + adj − 20) × G ÷ 800
Vmp,hot = Vmp × (1 + βVmp × (T_cell,max − 25))
N_min = V_mppt,min ÷ Vmp,hot    → round UP</div>

- **G** = 1000 W/m² for a clear summer noon, so the factor is 1.25.
- **adj** is Sandia's mounting correction: open rack 0 °C; 1.5–2.5 in (4–6 cm) standoff +6 °C; 0.5–1.5 in (1–4 cm) +11 °C; flush +18 °C. Typical pitched-roof rails land at +6 °C.
- **βVmp** is often not on the datasheet. I use the Pmax coefficient in its place. It's slightly less negative than the true Vmp coefficient (the current coefficient is small and positive), so I keep at least 5–10 % margin above the MPPT floor.

Use the bottom of the **MPPT range** for N_min, and check the string still sits near the inverter's **rated input voltage** for most of the year (365 V on the SMA Sunny Boy 5.0, 360 V on the Huawei SUN2000-5KTL-L1). Some datasheets give a narrower "full-power MPPT range": use that if given.

### Step 3: current checks

<div class="fx">Strings in parallel × Isc  ≤  max short-circuit current per input   (hard limit)
Strings in parallel × Imp  ≤  max input current per MPPT          (else clipping)</div>

Isc rises slightly with temperature (+0.045 %/°C on the example panel), so keep some margin on the short-circuit limit.

### Step 4: power check

<div class="fx">Total kWp  ≤  inverter's max PV array power (e.g. 7.5 kWp on a 5 kW Sunny Boy)
DC/AC ratio = kWp ÷ inverter kW AC    (1.1–1.5 is common at home)</div>

## Worked examples

All three use the **Jinko JKM440N-54HL4R-V**: Voc 39.38 V, Vmp 32.81 V, Isc 13.86 A, Imp 13.41 A, βVoc −0.25 %/°C, Pmax −0.29 %/°C, NOCT 45 °C.

### 1. Two-storey house, southern England, SMA Sunny Boy 5.0

Inverter: 600 V max, MPPT 175–500 V, 2 MPPTs, 15 A per MPPT, 20 A short-circuit, 7.5 kWp max. Design Tmin −10 °C; summer max 30 °C; rails with about 5 cm standoff.

<div class="fx">Voc,cold = 39.38 × (1 + 0.0025 × 35)    = 42.83 V
N_max = 600 ÷ 42.83 = 14.01 → 14 (599.6 V: no margin) → use 13 (556.8 V)
T_cell = 30 + (45 + 6 − 20) × 1.25        = 68.8 °C
Vmp,hot = 32.81 × (1 − 0.0029 × 43.8)     = 28.65 V
N_min = 175 ÷ 28.65 = 6.1 → 7
Window: 7 to 13 panels per string</div>

The design: **two strings of 8**, one per MPPT, 16 × 440 W = **7.04 kWp** (DC/AC 1.41, inside the 7.5 kWp limit). Each string: hot Vmp 229 V, cold Voc 343 V, Imp 13.41 A < 15 A, Isc 13.86 A < 20 A. All four checks pass with margin.

Fourteen panels would pass on paper by 0.4 V. One colder morning than the data, or a panel at the top of its Voc tolerance, and it's over. Thirteen is the real maximum.

### 2. Dubai villa, Huawei SUN2000-5KTL-L1, DEWA rules

DEWA: 600 V DC maximum on private villas, calculated at **0 °C**. Inverter: MPPT 90–560 V, 12.5 A per MPPT, 18 A short-circuit, 7.5 kWp recommended maximum. Summer ambient 48 °C, tilted open rack on a flat roof.

<div class="fx">Voc,0°C = 39.38 × (1 + 0.0025 × 25)      = 41.84 V
N_max = 600 ÷ 41.84 = 14.3 → 14 (586 V)
T_cell = 48 + (45 − 20) × 1.25            = 79.3 °C
Vmp,hot = 32.81 × (1 − 0.0029 × 54.3)     = 27.65 V
N_min = 90 ÷ 27.65 = 3.3 → 4  (but aim near the 360 V rated input)</div>

Design: **two strings of 8** (7.04 kWp): hot Vmp 221 V, cold Voc 335 V. The voltage window is easy. The current isn't: Imp 13.41 A is above this inverter's **12.5 A** per MPPT, so it clips about 7 % at the peak on a cool, clear day (less in summer heat, when Imp is reached less often). Isc 14.2 A at 79 °C is under the 18 A hard limit, so it's safe, just slightly wasteful. With modern high-current panels, the per-MPPT current limit matters as much as the voltage.

DEWA also requires inverters to run at 50 °C ambient with no more than 25 % derating: mount the inverter in shade with free airflow.

### 3. US home, ASHRAE minimum −30 °C, 600 V inverter

<div class="fx">Table 690.7(A): 39.38 × 1.21 = 47.65 V → 600 ÷ 47.65 = 12.6 → 12 panels
Manufacturer coefficient: 39.38 × (1 + 0.0025 × 55) = 44.79 V → 13.4 → 13 panels
13 × 44.79 = 582 V (under 600 V for a one- or two-family dwelling)</div>

Both methods are allowed by NEC 690.7(A). The coefficient method fits one more panel per string. Document whichever you use on the permit drawings, and remember that on a dwelling, rapid shutdown (690.12) is a separate requirement on top of the voltage limit.

## Regional rules

| Region | What applies |
|---|---|
| **IEC** | IEC 62548-1:2023: PV array maximum voltage per Annex F (Voc corrected to the lowest operating temperature, Table F.1 factors); 5.1.10 temperature considerations. IEC 60364-7-712:2017: equipment and cables rated at least U_OC MAX (712.512.1.1.102.1, 712.521.101.1); Annex B: 1.2 × Voc STC where no data. No dwelling DC limit, except SELV/PELV arrays ≤ 60 V. |
| **UK** | BS 7671:2018+A4:2026 Section 712 (same principle); no dwelling DC limit found. MCS MIS 3002:2025 refers design to the IET Code of Practice for Grid-Connected Solar PV. Minimum design temperature: not specified; use Met Office station data. |
| **EU** | HD 60364-7-712 and EN IEC 62548-1. Some national deviations limit DC voltage for certain users (for example a national note for Norway in IEC 60364-7-712); check the national standard. |
| **GCC** | Dubai: DEWA DRRG Standards v3.0 §2.1, 600 V DC on private villas and 1000 V DC on other buildings, calculated at 0 °C; inverters to run at 50 °C ambient with ≤ 25 % derating. Abu Dhabi, Qatar, Saudi Arabia, Oman: check with the local authority. |
| **US** | NEC 2023 690.7: 600 V for one- and two-family dwellings, 1000 V other buildings; (A)(1) manufacturer coefficient at the ASHRAE extreme annual mean minimum; (A)(2) Table 690.7(A); (A)(3) PE-stamped calculation at 100 kW or more. Rapid shutdown: 690.12. |
| **Bangladesh** | SREDA Net Metering Guidelines 2018: no string-voltage requirement (refers to VDE 0100-712 and IEC 62446). BNBC 2020: not specified. Use local minimum temperature records. |

## In a KNX smart home

- **The inverter is the KNX energy source.** Read PV power, per-MPPT voltage and current, and daily energy into KNX through Modbus TCP or SunSpec (or the inverter's KNX interface). Per-MPPT voltage is a free health check: on a cold morning it should match your Voc,cold calculation.
- **Watch for clipping.** If you oversize the DC side, a KNX trend of AC output flat-topping at the inverter rating at noon is expected. Clipping on a cool spring morning means the per-MPPT current limit, as in the Dubai example.
- **Surplus logic needs stable thresholds.** EV or water-heater surplus control should use measured export at the grid meter, not DC power, and should have a delay so a passing cloud doesn't toggle the load.
- **Hybrid inverters with batteries** have their own PV input window, often a different MPPT range from the grid-only model of the same brand. Size the strings on the exact model in the BOQ.

## Common mistakes

- Sizing on STC Voc and forgetting the cold-morning rise.
- Using the average winter temperature instead of the extreme minimum.
- Taking the inverter's maximum voltage as a target instead of a hard limit with margin.
- Forgetting the hot Vmp check, so a short string drops out of the MPPT range every summer afternoon.
- Ignoring per-MPPT current limits with high-current (13–15 A) panels.
- Exceeding the inverter's maximum PV power while chasing a high DC/AC ratio.
- Re-using a string table from another climate: a UK string length can be wrong in Dubai, and a Dubai one wrong in Minnesota.

## Designer's checklist

<ul class="check">
<li>Module and exact inverter model datasheets at hand: Voc, Vmp, Isc, Imp, coefficients, NOCT; V_dc,max, MPPT range, rated and start-up voltage, per-MPPT current and short-circuit limits, max PV power.</li>
<li>Tmin from the authority's rule (DEWA 0 °C, NEC ASHRAE) or long-term station data; source noted.</li>
<li>Voc,cold per panel and per string; N_max rounded down with margin.</li>
<li>T_cell,max from ambient, NOCT and mounting; Vmp,hot; N_min rounded up with margin.</li>
<li>Strings per MPPT: Isc under the hard limit, Imp under the input limit (or clipping accepted and stated).</li>
<li>Total kWp under the inverter's maximum PV power; DC/AC ratio stated.</li>
<li>Dwelling voltage limit checked (600 V US and Dubai villas).</li>
<li>String table on the drawings: panels per string, strings per MPPT, cold Voc, hot Vmp, currents.</li>
</ul>

## How I handle this on a remote project

Once the module and inverter are fixed in the scope phase, the master blueprint gets a string table with every check above, using the authority's temperature rule. The BOQ's two brand options are each checked against their own inverter's window, because the same panel count rarely fits both. The roof drawing then labels every string and MPPT, so the installer's commissioning Voc readings can be compared directly with the table. Related: [half-cut cell solar panels](/guides/solar/half-cut-cell-solar-panels/) and [solar panel datasheet explained](/guides/solar/solar-panel-datasheet-explained/).
