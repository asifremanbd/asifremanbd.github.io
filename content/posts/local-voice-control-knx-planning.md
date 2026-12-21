---
title: "Local Voice Control on KNX: 8 Things to Plan Before You Close the Walls (and 3 Mistakes to Avoid)"
date: 2026-12-21T10:30:00+06:00
slug: "local-voice-control-knx-planning"
label: "KNX and voice control"
description: "Plan fully local voice control on a KNX home: autonomy, cabling, testing, security, KNX Secure keys and the German meter cabinet."
image: "/social/2026-12-21-local-voice-control-knx-planning/ig01.jpg"
tags: ["KNX", "Home Assistant", "voice control", "smart home", "KNX Secure", "renovation"]
---

## The one rule

Voice is a convenience layer. KNX is the building.

If the server is off, every switch, blind and heating loop should still work. Add voice on top, so you can replace it later without touching the walls.

## The 8 things to plan

### 1. Keep KNX independent

Wall buttons, presence lighting, blind protection and heating control should run on the bus itself. A server restart should cost you voice and dashboards, nothing more.

**Pro tip:** switch the server off before handover and test every room.

### 2. Run cable before plaster

Plan a box and a data cable where a voice device or speaker may sit. Some current devices do not need the data: Home Assistant Voice Preview Edition uses [2.4 GHz Wi-Fi and USB-C power](https://www.home-assistant.io/voice-pe/). A spare network cable still gives you power and data options later.

**Pro tip:** photograph every cable route before the walls close.

### 3. Test commands before buying hardware

Type or speak your commands to Assist in the Companion app. You can check what it understands without buying a satellite. Then buy one, and test it in your largest and noisiest room.

**Pro tip:** test with the TV and kitchen extractor on.

### 4. Give every satellite a room

When a satellite is assigned to an area, a command such as "set lights to red" [applies to that area](https://www.home-assistant.io/voice_control/builtin_sentences). Plan rooms and device names before you add voice.

**Pro tip:** use the names your family already says.

### 5. Use the fast path first

[Speech-to-Phrase](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) turns predefined home commands into text in under a second on a Raspberry Pi 4. Home Assistant's figure for Whisper on the same board is about 8 seconds, and under a second on an Intel NUC. Speech-to-Phrase handles only a subset of commands, so add a language model only where you need it.

**Pro tip:** with an AI agent, turn on "Prefer handling commands locally" so your [sentence triggers](https://www.home-assistant.io/triggers/conversation/) still work.

### 6. Keep locks and alarms off voice

A microphone does not check who is speaking. Do not expose door locks, garage doors, gates or alarm disarming. Expose lights, blinds, scenes and comfort setpoints.

**Pro tip:** review the exposed list after every new device.

### 7. Back up KNX Secure keys

Store the device certificates (FDSK), the ETS project, its password and the keyring export outside the house server. A master reset returns a secure device [to its factory key](https://support.knx.org/hc/en-us/articles/360000216419), but you still have to commission it again.

**Pro tip:** put the certificate labels on one sheet in the handover file.

### 8. Size the meter cabinet early (Germany)

Under §14a EnWG, new controllable devices above 4.2 kW must allow the grid operator to reduce their power. This covers wallboxes, battery storage, heat pumps and air conditioning, and [several heat pumps or AC units are added together](https://www.bundesnetzagentur.de/steuerbare-ve.html). Elsewhere, follow your local rules.

**Pro tip:** agree the space and control connection with your electrician before the renovation starts.

## 3 mistakes to avoid

### Making the server the backbone

Logic that lives only in the server stops when the server stops.

**Fix:** keep core functions between KNX sensors and actuators.

### Buying a satellite for every room first

One room tells you more than a spec sheet.

**Fix:** pilot one unit for two weeks, then decide.

### Closing the walls with no spare capacity

A missing cable or a full cabinet is expensive to fix later.

**Fix:** add empty conduits and spare cabinet space now.

## DIY and professional approach

| Topic | DIY idea | Professional practice |
| --- | --- | --- |
| Core control | Automations on a server | Functions linked directly on the KNX bus |
| Voice hardware | Buy first, place later | Pilot, then fix positions |
| Access | Expose everything | Separate access control from voice |
| Secure keys | Project on one laptop | Documented backup and handover |
| Power | Add loads later | Cabinet planned with the electrician |

## Checklist

- Core functions work with the server off
- Spare cable and conduits in place
- Commands tested in the app
- Every satellite assigned to a room
- Fast local intents set up first
- Locks, gates and alarm not exposed
- KNX Secure keys backed up
- Meter cabinet checked with an electrician

## Planning a project?

I help plan and integrate intelligent building technologies that stay simple to run and maintain. Send me a message if you want a second pair of eyes on your KNX plan.

### Sources

- [Home Assistant: local voice assistant](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)
- [Home Assistant Voice Preview Edition](https://www.home-assistant.io/voice-pe/)
- [Home Assistant: built-in sentences](https://www.home-assistant.io/voice_control/builtin_sentences)
- [Home Assistant: sentence trigger](https://www.home-assistant.io/triggers/conversation/)
- [KNX Support: plain and secure devices](https://support.knx.org/hc/en-us/articles/360000216419)
- [Bundesnetzagentur: controllable consumption devices](https://www.bundesnetzagentur.de/steuerbare-ve.html)
