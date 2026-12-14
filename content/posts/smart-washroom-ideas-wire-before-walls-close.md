---
title: "8 smart washroom ideas to wire before the walls close"
date: 2026-12-14T12:45:00+06:00
slug: "smart-washroom-ideas-wire-before-walls-close"
label: "Smart bathroom"
description: "Plan washroom automation before tiling: occupied sign, humidity fan, night light, leak shut-off, geyser contactor, tank pump and a pre-wire checklist."
image: "/social/2026-12-14-smart-washroom-ideas/ig01.jpg"
tags: ["smart bathroom automation", "pre-wiring", "KNX", "smart home", "water leak shut-off"]
---

## The one rule

Wire for the function now, and buy the gadget later. Sensors and apps change every few years. Cables, conduit, boxes and a neutral at the switch stay in the wall for decades.

A washroom is the room where this matters most. It is small, wet and tiled, so every missing cable becomes a hole in a finished wall.

These 8 ideas are ordered from what you see every day to what you only notice when it fails. Each one says what to wire and what to watch out for.

![Smart bathroom pre-wiring checklist](/social/2026-12-14-smart-washroom-ideas/pin1.jpg)

## Why it matters

Water, steam and tile make later changes slow and expensive. The cheapest moment to add a cable is before the plaster and waterproofing go on.

Zones decide what you can place where. Under IEC 60364-7-701, Zone 0 (inside the tub or shower tray) allows only SELV up to [12 V AC or 30 V DC at IPX7](https://standards.iteh.ai/catalog/standards/sist/71fc7fc1-7ef5-4c76-8fb4-44c2a8194e7d/sist-hd-60364-7-701-2007), and Zones 1 and 2 need at least IPX4. Check your local code, since national rules differ.

## The 8 ideas

### 1. Show who is inside, without a lock

When the light is fully automatic, nothing outside the door says the washroom is in use. Locks are not always an option, for example with small children, so the signal has to come from sensors.

A ceiling presence sensor alone is not enough. A passive infrared sensor [reacts to a change in heat, so a person sitting still can look like part of the background](https://homey.app/en-cy/wiki/mmwave-vs-pir-presence-and-motion-sensors-explained/). The reliable logic is the one used in engaged/vacant kits: [the door opens and closes, then the sensor checks for movement inside](https://norbain.com/mwdownloads/download/link/id/8217).

For the sign itself, the [Elsner Cala KNX IL](https://www.elsner-elektronik.de/en/cala-knx-il.html) shows green, yellow or red, steady or flashing, and lists room occupancy as a use. It lists at EUR 150.20 incl. 19% VAT. It [fits standard 55 mm switch ranges](https://www.knx.org/knx-en/newsroom/news/news/20230530-Cala-KNX-IL/).

**Wire now:** a KNX bus cable to a flush box beside the door, plus a cable to a door contact in the frame.

**Pro tip:** do not drive the sign from the light output. The light has its own hold time, so the sign can stay red for minutes after the room is empty. Use a separate presence output with a short hold time if your detector has one, and check its application manual.

### 2. Run the fan on a humidity rise, not a fixed percentage

A fixed trigger such as "fan on at 70%" fails across seasons. One home-automation builder found that [an ambient reading of 60% can be normal in summer and high in winter](https://martingrayson.github.io/home-automation-cookbook/extractor-fan), so a fixed trigger was not going to work. His fix compares the bathroom with a reference reading and reacts to the difference.

A humidity-sensing fan or wall control is also a mainstream answer: Broan calls it [the most effective way to reduce bathroom humidity automatically](https://broan-nutone.com/en-us/home/learn/reduce-bathroom-humidity).

In humid climates, check the weather side too. Green Building Advisor notes that [in mild, humid weather a bath fan can pull more moisture into the house](https://www.greenbuildingadvisor.com/article/bath-fans-can-make-indoor-humidity-worse). If you live somewhere with a monsoon, set a maximum run time and test it in the wet season.

**Wire now:** a cable or spare conduit to the ceiling for a humidity sensor, and a switched feed to the fan (outside Zones 0 and 1 for the control gear). Some KNX presence detectors [include a humidity sensor](https://www.onninen.fi/en/steinel-narvarodetektor-true-presence-knx-up/p/CKQ405?term=knx), so one ceiling box can serve two jobs.

**Pro tip:** always add an auto-off timer, and a second reference sensor elsewhere in the home if you can.

### 3. Give night trips a dim, warm guide light

A full-brightness light at 3 a.m. wakes you up fully. Bathroom maker Geberit recommends orientation lights that [guide the way at night and avoid strong blue tones, because warm, pale and weak light is better](https://www.geberit.co.uk/inspiration/stories/night-light-effect). Its own module switches an LED orientation light on at night using a proximity sensor.

The same idea works in any home. When someone enters at night, the system turns on a low-level vanity or toe-kick strip instead of the main light. In the daytime the same sensor runs the normal scene.

**Wire now:** a separate lighting circuit or channel for the guide light, so it can be dimmed on its own. If you use LED strips, run the cable to a remote driver or power supply in an accessible cabinet, and keep fittings in Zones 1 and 2 at [IPX4 or better](https://standards.iteh.ai/catalog/standards/sist/71fc7fc1-7ef5-4c76-8fb4-44c2a8194e7d/sist-hd-60364-7-701-2007).

**Pro tip:** put the guide light on its own dimming channel and a time-based night scene. Do not rely on one dimmer shared with the main light.

### 4. Keep the light on behind shower glass

A standard infrared sensor loses you when you stand still or step behind a barrier. One review of mmWave sensors notes that [a PIR sensor can stop detecting motion in a shower with the curtain closed](https://tech.yahoo.com/home/articles/9-reasons-mmwave-sensors-smart-143016676.html), because the curtain blocks the infrared.

High-frequency presence sensors fix this. Steinel's True Presence uses 7.2 GHz and [detects the micro-movements of a breathing person's lungs](https://www.onninen.fi/en/steinel-narvarodetektor-true-presence-knx-up/p/CKQ405?term=knx). Its datasheet says it can [detect through glass, wood and lightweight walls](https://res.cloudinary.com/sonepar-fr/raw/upload/s--2OUFMAR_--/v1/documents/424/Fiche_technique_-_4007841066024_-_PRESENCE_DETECTOR_TRUE_PRESENCE_IP_AP.pdf).

The same strength is the risk. [Radar can see through light materials such as drywall](https://homey.app/en-bg/wiki/mmwave-vs-pir-presence-and-motion-sensors-explained/), so a sensor on a shared wall can react to the next room. Plan the position and the detection zone, and test it before tiling.

**Wire now:** a bus or signal cable to the ceiling centre, plus a second drop just outside the shower area. Pull a spare conduit so you can move or add a sensor later.

**Pro tip:** check the IP rating by article number. Steinel's 066024 datasheet shows [IP20](https://www.ottofischer.ch/pim/b32bdd35-1bce-4e41-84a5-0bc6e11d8d53/0431_D_0554961.pdf), while another True Presence variant is [listed at IP54](https://www.galaxus.de/en/s4/product/steinel-presence-detector-true-presence-15-m-motion-sensors-9746473). Never put an IP20 unit above an open shower.

### 5. Detect leaks and shut the water off

A slow leak behind a vanity or toilet is found late, after the damage. KNX leak sensors close that gap. [MDT's leakage sensor sends an alarm to the KNX bus](https://www.mdt.de/en/company/news-press/newsdetail/der-neue-leckagesensor-knx-von-mdt.html) as soon as it detects water. Elsner's Leak KNX is aimed at [the kitchen, bathroom or cellar](https://knxtoday.com/?p=12349), and Jung's sensor can [shut off the water supply](https://knxtoday.com/?p=11822) after a leak at a dishwasher or washing machine.

A shut-off valve has limits. KNX Today points out that [cutting the main supply still leaves water already in the system](https://www.knxtoday.com/?p=12444), so tell the client. It also says an alarm is only useful if it reaches someone: a siren, a text message or a system shutdown.

**Wire now:** a sensor location behind the toilet and under the basin, a cable to each point, and a powered location for a motorised valve at the main entry or at a bathroom isolation point.

**Pro tip:** test how the valve behaves with long showers and house guests before you rely on it. Fit a manual bypass so a false alarm never leaves the house without water.

### 6. Switch the water heater through a contactor

A geyser or storage heater is a large resistive load, and a small in-wall smart relay is not built for it. Installers in a Home Assistant hardware thread point out that [a 16 A rating sits below the real current of some elements](https://community.home-assistant.io/t/australia-electrically-certified-hardware/32074?page=303): a 15.6 A element draws about 17 A at 250 V, so the relay has no margin.

The usual answer is a contactor. A South African geyser kit uses [the smart switch only to drive the contactor coil, so the contactor carries the heater current](https://stemar.co.za/product/ajax-geyser-control-kit-20a-25a/). One heating-control vendor draws the same line: [above about 3 kW you need a contactor](https://geniushub.atlassian.net/wiki/x/EoBNE).

This matters most where power cuts and tariffs make scheduling worth doing. The contactor lets you heat on cheap or solar hours and still keep the system safe.

**Wire now:** a dedicated circuit from the distribution board to the heater, a DIN-rail contactor in the board, and a small control cable or conduit to the tank for a temperature probe later.

**Pro tip:** leave the heater's own thermostat and safety cut-out untouched, and add a manual bypass switch so hot water never depends on the automation. Have a licensed electrician fit and certify it.

### 7. Control the tank and pump automatically

In many homes with a tank-and-pump supply, water goes into an underground tank and is pumped to an overhead tank. As one Indian electronics magazine describes it, [people switch the pump on when taps run dry and off when the tank overflows](https://www.electronicsforu.com/electronics-projects/hardware-diy/water-level-controller), which wastes water and can leave the house without it at a bad moment.

A level controller closes that loop. It starts the pump when the overhead tank is low, stops it when the tank is full, and [prevents dry running if the underground tank falls below the suction level](https://www.electronicsforu.com/electronics-projects/hardware-diy/water-level-controller). Hobbyists also use an [ultrasonic sensor on a rooftop tank that fires a relay to start the lift pump](https://hackaday.com/2026/08/02/an-automated-water-tank-controller/?hl=en-US).

If the washroom is on a booster line, this is what keeps showers running in the morning.

**Wire now:** conduit and a sensor cable from the overhead and underground tanks to the controller, plus a power and signal point at the pump.

**Pro tip:** choose a controller with a bypass switch and power-failure memory. Some ready-made units [list both](https://www.flipkart.com/electronova-enllcdt610-automatic-water-level-controller-indication-support-2hp-motor-wired-sensor-security-system/p/itmbfa3a40f8788a). Do not let the pump restart on its own after every power cut.

### 8. Pre-wire before tiling

This is the idea that makes the other seven possible. Once waterproofing and tiles go up, every extra cable means breaking a finished wall. The list below is the rough-in a washroom needs, using IEC zones as the base. Your local code decides the exact distances.

- **Spare conduit** from the ceiling, mirror position and window to an accessible cabinet, so new cable can be pulled later.
- **Ceiling sensor drops** at the centre of the room and just outside the shower area (ideas 1, 2 and 4).
- **A neutral conductor at every switch box** outside the wet zones, so smart switches and scene buttons fit later.
- **Remote LED driver location** in an accessible, ventilated cabinet, with low-voltage feeds to IPX4-or-better fittings in Zones 1 and 2 (idea 3).
- **RCD-protected power** for the vanity, mirror and a future bidet seat or similar. In UK rules [all circuits serving the bathroom need 30 mA RCD protection](https://www.voltimum.co.uk/news/section-701-locations-containing-bath-or) and [sockets must stay a set distance from Zone 1](https://electrical.theiet.org/wiring-matters/years/2019/77-september-2019/bs-76712018-frequently-asked-questions/); follow your local code.
- **Leak and valve points:** probe cables to the toilet and basin, and a powered location for a motorised valve (idea 5).
- **A dedicated heater circuit** to a contactor in the board, plus a control cable to the tank (idea 6).
- **Tank and pump conduit** with a signal cable from each tank (idea 7).
- **Window conduit** for motorised blinds or future smart glass.

### Bonus: fall detection without a camera

For older relatives, ceiling-mounted mmWave radar can detect a fall without taking pictures. Texas Instruments describes [point-cloud data rather than images, which suits a bathroom or bedroom](https://ti.com/document-viewer/lit/html/SSZT417). Consumer sensors have limits: Aqara states that the FP2 [cannot replace medical devices and may miss slow falls](https://www.123led.nl/pdf/LAQ00045.pdf), and in fall mode [zone positioning and presence detection become unavailable](https://aqara.cn/us/product/presence-sensor-fp2/). Treat it as a notification aid and keep a physical pull-cord or call button.

## Three mistakes that ruin it

### Driving the occupied sign from the light

The light keeps its own hold time, so the sign stays on after the room is empty.

**Fix:** use a separate presence output with a short hold time, combined with a door contact.

### Using an unsuitable sensor above the shower

An IP20 unit above open shower space, or a radar aimed through a thin wall, causes failures and false triggers.

**Fix:** check the IP rating by article number, pick the position before tiling, and test the detection zone.

### Loading a small relay or skipping the manual bypass

A small in-wall relay on a heater is a thermal risk, and an automatic shut-off or pump with no bypass leaves the house without water when the logic fails.

**Fix:** use a rated contactor for the heater, and fit a manual bypass on the heater, the water valve and the pump.

## How professionals do it

| Idea | DIY version | Professional version |
| --- | --- | --- |
| 1. Occupied sign | Sensor and a smart bulb on a Wi-Fi hub | Door contact + presence on the KNX bus, a KNX indicator light (for example Elsner Cala KNX IL) by the door |
| 2. Humidity fan | Humidity sensor and a smart plug | KNX presence/humidity detector driving a fan relay, with a max run time |
| 3. Night guide light | Battery night light | Dimmable LED channel on a KNX or DALI system with a night scene |
| 4. Shower glass | USB radar plugged into a socket | Wired presence detector with the right IP rating and a planned detection zone |
| 5. Leak shut-off | Stick-on sensors | Wired KNX leak sensors and a motorised valve, with a manual bypass |
| 6. Water heater | 16 A smart relay | Dedicated circuit, DIN-rail contactor, factory cut-outs intact, bypass switch |
| 7. Tank and pump | Float switch and manual button | Level controller with dry-run protection, bypass and power-failure memory |
| 8. Pre-wire | Add cables later | Conduit, neutral at switch boxes, drops and power points before tiling |

## Checklist

- Door contact and presence output wired for an occupied sign (not the light output)
- Humidity sensor location and a switched fan feed with a max run time
- Separate dimming channel for a night guide light
- Sensor position, detection zone and IP rating checked before tiling
- Leak sensor points, valve power point and manual bypass
- Dedicated heater circuit and a contactor in the board
- Tank and pump conduit, signal cable and bypass
- Spare conduit, neutral at switch boxes and RCD-protected power outside the zones

## Closing

Wire for the function now and choose the gadget later. A washroom that has the cables, conduit and power points in the right places can take any sensor or system you pick in five years.

Planning a build and want the rough-in checked before the walls close? I help projects plan automation, IoT, security and intelligent building technologies that stay simple to run and maintain. Send me a message.

## Sources

- [Homey: mmWave vs PIR](https://homey.app/en-cy/wiki/mmwave-vs-pir-presence-and-motion-sensors-explained/)
- [Norbain: engaged/vacant kit logic](https://norbain.com/mwdownloads/download/link/id/8217)
- [Elsner Cala KNX IL](https://www.elsner-elektronik.de/en/cala-knx-il.html) and [KNX.org news](https://www.knx.org/knx-en/newsroom/news/news/20230530-Cala-KNX-IL/)
- [Home automation cookbook: humidity fan](https://martingrayson.github.io/home-automation-cookbook/extractor-fan)
- [Broan: reduce bathroom humidity automatically](https://broan-nutone.com/en-us/home/learn/reduce-bathroom-humidity)
- [Green Building Advisor: bath fans and humidity](https://www.greenbuildingadvisor.com/article/bath-fans-can-make-indoor-humidity-worse)
- [Geberit: night light effect](https://www.geberit.co.uk/inspiration/stories/night-light-effect)
- [Steinel True Presence datasheets (066024)](https://www.ottofischer.ch/pim/b32bdd35-1bce-4e41-84a5-0bc6e11d8d53/0431_D_0554961.pdf)
- [KNX Today: leak sensors](https://www.knxtoday.com/?p=12444) and [MDT leakage sensor](https://www.mdt.de/en/company/news-press/newsdetail/der-neue-leckagesensor-knx-von-mdt.html)
- [Home Assistant thread: contactors for water heaters](https://community.home-assistant.io/t/australia-electrically-certified-hardware/32074?page=303)
- [Ajax geyser control kit](https://stemar.co.za/product/ajax-geyser-control-kit-20a-25a/)
- [Electronics For You: water-level controller](https://www.electronicsforu.com/electronics-projects/hardware-diy/water-level-controller)
- [HD 60364-7-701 summary](https://standards.iteh.ai/catalog/standards/sist/71fc7fc1-7ef5-4c76-8fb4-44c2a8194e7d/sist-hd-60364-7-701-2007)
- [Aqara FP2](https://aqara.cn/us/product/presence-sensor-fp2/) and [TI mmWave fall detection](https://ti.com/document-viewer/lit/html/SSZT417)
