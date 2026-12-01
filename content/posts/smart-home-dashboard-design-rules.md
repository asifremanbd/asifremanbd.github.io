---
title: "Pretty Dashboards Die Fast: 8 Rules for a Smart Home Dashboard Your Family Will Actually Use (and 3 Mistakes That Break It)"
date: 2026-12-01T14:00:00+06:00
slug: "smart-home-dashboard-design-rules"
label: "Smart home dashboards"
description: "Pretty dashboards get abandoned. 8 rules for a smart home dashboard the whole household uses, plus 3 mistakes that break it after the next update."
image: "/social/2026-12-01-smart-home-dashboard-rules/ig01.jpg"
tags: ["smart home", "Home Assistant", "dashboards", "KNX", "smart buildings"]
---

A smart home dashboard is finished when someone who did not build it can use it in three seconds. Not when the screenshot looks good.

AI tools have made the build part fast. A beginner can now describe a dashboard and have a working one in an afternoon. What they do not fix is the design question underneath: who looks at this screen, from where, and what do they need to know right now?

![Smart home dashboard checklist](/social/2026-12-01-smart-home-dashboard-rules/pin1.jpg)

## Why it matters

A recent r/homeassistant post showed a first dashboard built entirely with Claude Code: lights, music, weather, a coffee machine, the TV, a dishwasher, a Tesla and a robot vacuum, all on one glassy screen. It drew over a thousand upvotes, and the comments are a free design review.

- One commenter called it visually too cluttered and asked how much of it needs to be visible all the time.
- Another said it wastes space on things you rarely use, while the things that matter take several taps.
- A third explained why big custom dashboards become a burden: too much scrolling for other people in the house, custom cards that break after an update, and every new device meaning a hunt through YAML.
- The author admitted the mobile view was mostly scrolling.

None of that is about AI. It is the same thing that happens to any dashboard designed for its builder instead of the people who live with it.

## The 8 rules

### 1. Design for a 2-metre glance

A wall screen is read while walking past, often from across the room. Big tiles, few columns and high-contrast text matter more than detail. Touch targets should be at least about 9 mm ([Material Design's 48dp](https://support.google.com/accessibility/android/answer/7101858)), with space between them.

**Pro tip:** stand where people actually stand when they pass the panel. If you have to step closer to read it, the text is too small.

### 2. Status first, controls one tap deeper

The main screen should answer questions: is anything open, running, finished or wrong? Fine controls like colour pickers and dimmer levels belong in a pop-up or a second page. In the thread, a commenter suggested one card per room that doubles as the way into that room's details.

**Pro tip:** for every tile, ask "what question does this answer?" If there is no question, it goes one level down.

### 3. Hide what is normal, show what is wrong

Home Assistant cards and sections have [visibility conditions](https://home-assistant.io/dashboards/cards/): show a tile only when a door is unlocked, a leak sensor trips or the washing machine has finished. Industrial control rooms work the same way. The ISA-101 HMI standard keeps normal states grey and [uses colour only for things that need attention](https://automationworld.com/products/control/article/13296531/hmi-going-from-cute-to-effective).

**Pro tip:** if your dashboard looks boring when everything is fine, you did it right.

### 4. One view per screen

A 10-inch landscape tablet and a phone in portrait need different layouts. In the thread, a wall-tablet owner said big cards do not fit 10.1 inches, and the author said the phone view was mostly scrolling. Build a calm overview for the wall and a short list of quick actions for the phone.

**Pro tip:** each screen gets its own dashboard URL, so changing one never breaks the other.

### 5. Let sections fill themselves

Hand-placed cards rot: every new bulb means editing the dashboard. [Home Assistant 2026.11](https://www.home-assistant.io/blog/2026/11/04/release-202611/) added automatic sections that show entities filtered by area, floor, device or label, and update as devices change. Groups do the same job for older setups: add the device to the group and every card follows.

**Pro tip:** name and place every device by area as you add it. Good areas make a dashboard that maintains itself.

### 6. Presets and steppers, not sliders

Full-width sliders get bumped while scrolling, and the heating ends up at a strange setpoint. Use scene buttons, preset temperatures or + and - steps on the main screen. Home Assistant 2026.11 lets target temperature controls use buttons instead of a slider.

**Pro tip:** most rooms need three lighting presets, not a dimmer. Put the slider in the pop-up.

### 7. Keep the wall switch working

A dashboard is an extra way to control the house, not the only one. If the server restarts for an update or the Wi-Fi drops, the lights must still work from the wall. Professional systems like KNX build it this way: switches and actuators talk directly, and the visualisation sits on top.

**Pro tip:** test it. Shut down the server for ten minutes and walk through the house.

### 8. Power the panel safely

Tablets kept on charge all day can swell their batteries; forum threads on [Home Assistant](https://community.home-assistant.io/t/how-best-to-power-a-tablet/686488) and [openHAB](https://community.openhab.org/t/bloated-battery-in-tablet-fire-hazard/145821) show this again and again. Options: a PoE or battery-less wall panel, the tablet's own charge limit, or a smart plug that charges between roughly 20% and 80%. Wake the screen on motion instead of keeping it on all night.

**Pro tip:** mount the tablet with a small gap behind it, so you would notice swelling early and heat can escape.

## 3 mistakes that break it

### Mistake 1: A rainbow on page one

Fifty sensors, every one in a bright gradient. When a real alarm turns red, it has to compete with everything else that is already colourful, and nobody notices.

**Fix:** keep normal states quiet and grey. Save strong colour for the few things that need someone to act.

### Mistake 2: The tablet replaces the switch

It looks clean to remove the wall switch and control the room from a screen. Then the server updates, the tablet reboots or the Wi-Fi drops, and a guest is standing in the dark.

**Fix:** keep a physical switch in every room. The dashboard adds scenes and status on top.

### Mistake 3: Updating, or letting AI edit, with no backup

Custom cards and CSS tweaks depend on each other. One update can change several at once. Home Assistant 2026.11, for example, changed how entity names are shown on cards, so some dashboards looked different the morning after. An AI assistant editing your live dashboard can do the same in seconds.

**Fix:** take a backup before every update. Have the AI build in a new, separate dashboard, and only switch over once it works. Check the release notes for anything that touches dashboards.

## How professionals do it

Commercial building systems solved most of these problems because their users never read a manual: hotel guests, office staff, facility managers.

| DIY dashboard idea | Professional equivalent |
| --- | --- |
| Glanceable wall tablet | Dedicated KNX touch panel or room panel, sized and mounted for the room |
| Status first, details in pop-ups | Visualisation pages organised building > floor > room, with scene pages up front |
| Show only what is wrong | Alarm and fault views in KNX visualisation and BMS; ISA-101 grey-normal colour rules |
| One view per screen | Separate guest, staff and facility interfaces (hotel GRMS) |
| Sections that fill themselves | Room structure taken from the ETS project; room templates copied across a whole hotel |
| Presets instead of sliders | Scene keypads: Welcome, Night, All off |
| Wall switch still works | KNX switches talk to actuators directly; the visualisation server is optional |
| Safe panel power | Bus- or PoE-powered panels with no lithium battery inside |

## Checklist

- [ ] Main screen is readable from 2 metres; touch targets at least 9 mm
- [ ] Every main-screen tile answers a question; details sit one tap deeper
- [ ] Normal states are quiet; alerts appear only when something is wrong
- [ ] Wall tablet and phone each have their own view
- [ ] Devices are assigned to areas; sections or groups fill themselves
- [ ] Presets or steppers on the main screen; sliders live in pop-ups
- [ ] Every room still works from a wall switch with the server off
- [ ] Wall panel is PoE, battery-less or charge-limited, and wakes on motion
- [ ] Backup taken before every update; AI edits happen in a separate test dashboard

## Closing

A good dashboard is quiet. It tells you what changed, lets anyone in the house act on it, and keeps working the day you stop tinkering with it.

I help global projects plan and integrate automation, IoT, security and intelligent building technologies that stay simple to run and maintain. Planning a smart home or building project? Send me a message.

## Sources

- [Home Assistant 2026.11 release notes](https://www.home-assistant.io/blog/2026/11/04/release-202611/)
- [Home Assistant: Dashboard cards and visibility conditions](https://home-assistant.io/dashboards/cards/)
- [Google Accessibility: Touch target size](https://support.google.com/accessibility/android/answer/7101858)
- [Automation World: HMI, going from cute to effective](https://automationworld.com/products/control/article/13296531/hmi-going-from-cute-to-effective)
- [HA Community: How best to power a tablet?](https://community.home-assistant.io/t/how-best-to-power-a-tablet/686488)
- [openHAB Community: Bloated battery in tablet](https://community.openhab.org/t/bloated-battery-in-tablet-fire-hazard/145821)
- [Example dashboard from the thread (flatwhite-ha on GitHub)](https://github.com/flatwhiteflow/flatwhite-ha)
