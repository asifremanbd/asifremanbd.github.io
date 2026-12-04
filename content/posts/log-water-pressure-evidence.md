---
title: "How to Log Water Pressure as Evidence Your Utility Can't Ignore"
date: 2026-12-04T09:55:00+06:00
slug: "log-water-pressure-evidence"
label: "Water pressure"
description: "Low water pressure at peak hours? Log it with a certified sensor, keep the history and compare it to the rule, so your utility has to act."
image: "/social/2026-12-04-water-pressure-evidence/ig01.jpg"
tags: ["water pressure", "Home Assistant", "ESPHome", "sensors", "smart home", "smart buildings"]
---

Complaints get filed. Data gets answered. If the water barely trickles every evening, the fastest way to a fix is a pressure log your utility cannot argue with.

That means three things: you measure the right quantity, you measure it in the right place, and you keep the record long enough to show a pattern.

A cheap sensor and a smart home hub can do all of it. The seven steps below make the difference between a pretty graph and real evidence.

![Water pressure logging checklist](/social/2026-12-04-water-pressure-evidence/pin1.jpg)

## Why it matters

Most water rules are written in psi, not in how long it takes to fill a bucket. Many US states set 20 psi as the floor: Illinois, for example, recommends an average of at least 35 psi at the customer's connection and treats less than 20 psi under normal conditions as unreasonable ([Illinois Admin. Code](https://ilga.gov/ftp/JCAR/AdminCodeDoc/083/083006000C02300%20R.docx)). Texas utilities must keep at least 35 psi in normal operation and 20 psi under fire flow ([College Station Utilities](https://www.cstx.gov/living-here/utilities/water-services/water-pressure/)).

The numbers vary by state and country, so look up your local rule. Once you have it, your graph has a line to sit next to, and a dip below that line is no longer an opinion.

The problem: a phone video or a one-off reading shows a moment. A utility needs to see a repeated pattern, at the supply side, measured with something trustworthy.

## Seven steps to evidence that holds up

### 1. Measure pressure, not flow

Timing how long a bucket takes to fill measures flow. Low pressure does reduce flow, but a slow bucket can also come from a clogged filter or a half-closed valve. The rules above are written in psi, so log psi.

**Pro tip:** keep a bucket test as a second, visual proof. It is easy to film and easy for anyone to understand.

### 2. Use a sensor rated for drinking water

Anything screwed into your supply touches the water you drink. Look for NSF/ANSI 61 (health effects) and NSF/ANSI 372 (lead content, no more than 0.25%) ([APG](https://apgsensors.com/company-news-nsf-pt-500e-announcement/)). Certified transducers and transmitters are sold by several instrument makers.

**Pro tip:** a certified sensor also makes your evidence harder to dismiss.

### 3. Measure before your pressure reducing valve

If you measure inside the house, the utility can blame your plumbing. Tap in at an outdoor hose bib or a test point between the meter and your PRV, so the reading shows what the street delivers.

**Pro tip:** log one point before the PRV and one after. If both drop together, the problem is upstream.

### 4. Check it against a real gauge

A transducer reports a voltage, and your code turns it into psi. Put a mechanical gauge next to it, compare a few readings, and add an offset if needed.

**Pro tip:** photograph the gauge and the dashboard showing the same number at the same time. That one photo backs up every reading after it.

### 5. Fit the signal to your microcontroller

Common transducers output roughly 0.5 to 4.5 V. An ESP32-C3 reads at most about 2.5 V at its highest attenuation setting ([Espressif docs](https://docs.espressif.com/projects/esp-idf/en/v4.4/esp32c3/api-reference/peripherals/adc.html)). Scale the signal with a voltage divider so full scale stays under that limit, or the top of your range will flatline.

**Pro tip:** Espressif suggests a 100 nF capacitor on the ADC pin to cut noise ([Espressif docs](https://docs.espressif.com/projects/esp-idf/en/v4.4.5/esp32c3/api-reference/peripherals/adc.html)).

### 6. Keep the history long enough

Home Assistant keeps detailed state history for 10 days by default (`purge_keep_days`) ([Home Assistant](https://www.home-assistant.io/integrations/recorder)). Give the sensor `state_class: measurement` and it also stores hourly min, mean and max that are never purged ([Home Assistant](https://home-assistant.io/components/history/)).

**Pro tip:** show the hourly **minimum**. An average smooths out the very dips you are trying to prove.

### 7. Compare with the rule and with your neighbours

Draw your local minimum as a line on the graph. Then get two or three neighbours to log at the same time. Dips that line up across several houses point clearly at the supply.

**Pro tip:** export the data as CSV with timestamps, so the utility's engineers can check it themselves.

## How professionals do it

In commercial buildings the same job is done with industrial parts and a building management system (BMS). The idea is identical; only the tools change.

| DIY smart home | Commercial / BMS equivalent |
| --- | --- |
| 0.5–4.5 V transducer into an ESP32 | 4–20 mA pressure transmitter into a BMS controller or PLC analog input |
| Voltage divider | Loop-powered current signal, no divider, long cable runs |
| Home Assistant history (10 days by default) | BMS trend logs or a historian database |
| Hourly min in long-term statistics | Min/max alarms with timestamps |
| Gauge photo as calibration proof | Calibration certificate kept with the commissioning records |
| Neighbours logging together | Pressure points across zones on the same trend chart |

## Checklist

- [ ] Log pressure in psi, not just bucket times
- [ ] Use an NSF/ANSI 61 and 372 rated sensor
- [ ] Tap in before the PRV, at the supply side
- [ ] Match the reading to a mechanical gauge and photograph it
- [ ] Scale the signal so full scale fits the ADC range
- [ ] Set state_class: measurement and keep the hourly minimum
- [ ] Plot your local minimum psi and log with neighbours

## The takeaway

Data beats complaints. Measure the right thing, in the right place, for long enough, and put it next to the rule. Then the conversation with your utility starts with their numbers, not your frustration.

Planning sensors, logging or a building-wide monitoring setup? I help projects integrate automation, IoT, security and intelligent building technologies that stay simple to run. Send me a message.

## Sources

- [Illinois Admin. Code, water service pressure](https://ilga.gov/ftp/JCAR/AdminCodeDoc/083/083006000C02300%20R.docx)
- [College Station Utilities, water pressure (Texas)](https://www.cstx.gov/living-here/utilities/water-services/water-pressure/)
- [US EPA, distribution system pressure management](https://www.epa.gov/system/files/documents/2021-12/ds-toolbox-fact-sheets_pressure-management.pdf)
- [APG, NSF/ANSI 61 and 372 explained](https://apgsensors.com/company-news-nsf-pt-500e-announcement/)
- [Espressif, ESP32-C3 ADC attenuation](https://docs.espressif.com/projects/esp-idf/en/v4.4/esp32c3/api-reference/peripherals/adc.html)
- [Home Assistant, Recorder](https://www.home-assistant.io/integrations/recorder)
- [Home Assistant, History and long-term statistics](https://home-assistant.io/components/history/)
