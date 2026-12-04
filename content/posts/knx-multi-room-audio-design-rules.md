---
title: "8 KNX Audio Rules That Work, 3 That Ruin It"
date: 2026-12-05T00:10:00+06:00
slug: "knx-multi-room-audio-design-rules"
label: "KNX audio"
description: "How KNX controls multi-room audio: connection types, tunnel slots, DPT 16 feedback, doorbell ducking, follow-me, and the mistakes to avoid."
image: "/social/2026-12-05-knx-audio-rules/ig01.jpg"
tags: ["KNX", "multi-room audio", "KNXnet/IP", "smart home", "home automation", "smart buildings"]
---

*Last verified: 5 December 2026. Prices, firmware and product status change; re-check before quoting.*

## Quick reference

- KNX never carries audio. It only sends commands and status (on/off, volume, source, text).
- Three ways audio connects to KNX: native on the bus (TP), native over the LAN (KNXnet/IP), or through a bridge (gateway, logic server, driver).
- Typical KNX IP interfaces allow only 1 to 4 tunnelling connections. Routing over multicast 224.0.23.12, port 3671, uses none.
- Track text on KNX panels uses DPT 16, capped at 14 characters. Cover art only appears in vendor apps and panels.
- Volume is usually DPT 5.001 (0-100 %); source and favourite index DPT 5.010; steps DPT 1.001; dimming-style ramps DPT 3.007.
- Follow-me audio is built from presence sensors and scenes. No vendor ships it as a single switch.
- As of Matter 1.5 (Nov 2025), Matter has no speaker or casting device type.
- Sonos always needs a bridge to reach KNX. The richest documented bridge (1Home) uses the Sonos cloud API.

![KNX multi-room audio checklist](/social/2026-12-05-knx-audio-rules/pin1.jpg)

## The one rule: KNX controls the music, it never carries it

In a KNX home, the music travels on a separate streaming or amplifier platform. KNX only tells that platform what to do: switch a zone on, set the volume, pick a source, show a track name. The KNX Association says it directly: KNX does not process audio, it controls how audio is routed ([knx.org, Oct 2025](https://knx.org/news/follow-me-audio-how-knx-smart-homes-redefining-multiroom-av)).

So choosing a KNX audio system is not mainly about sound quality. It is about how the audio platform talks to KNX, how much status comes back to the keypads and panels, and whether it keeps working when the internet or a vendor's cloud changes.

## Why it matters

Clients ask for "music in every room, controlled from the wall". The request sounds simple, but most project problems come from integration, not speakers:

- **Keypads that only send.** Many integrations are one-way. The button works, but the panel never shows what is playing or whether the zone is on.
- **Network surprises.** Each touch panel, bridge and app that tunnels into KNX uses a slot on the IP interface. When slots run out, new connections are refused.
- **Moving targets.** Consumer ecosystems change their apps and APIs. A Sonos API change broke Schneider's Wiser for KNX Sonos app in 2018 until a replacement shipped in 2019 ([Schneider Community](https://community.se.com/t5/SpaceLogic-KNX-Forum/New-Sonos-API-important/td-p/95562)). After the May 2024 Sonos app relaunch, integrators on the Sonos Community reported extra service calls and some moved clients to other brands ([Sonos Community](https://en.community.sonos.com/general-feedback-and-conversation-229090/sonos-app-it-s-effect-on-general-clients-and-integrators-like-myself-6899623)).
- **"Native" means different things.** One vendor's "native KNX" plugs into the bus cable; another's needs a KNX IP router in between.

## How it works

![KNX audio architecture: three connection families](/social/2026-12-05-knx-audio-rules/architecture.png)

Keypads, sensors and panels send commands over KNX. The audio platform joins KNX in one of three ways: directly on the bus, over the LAN through a KNX IP router, or through a gateway or logic server. The music itself always runs on the audio platform's own streams, amplifiers and speaker cables.

## The 8 rules

### 1. KNX controls the music, it never carries it

Audio runs on its own wiring and network: streamers, amplifiers, speaker cable. KNX sends commands and receives status through group addresses that the audio platform exposes. Every audio feature in a KNX home, from a volume rocker to follow-me, is built from those group objects.

**Pro tip:** start the design with the list of group objects the client needs on each keypad, then pick the platform that exposes them.

### 2. Pick the connection family before the brand

There are three families, and each changes the integration effort:

- **Native KNX TP:** the device sits on the bus cable. Examples: Thinknx Audiofy (TP port on the unit, set up in a web page, no ETS file), the Revox Multiuser 3.0 KNX Gateway (bus-powered, free ETS database), Zennio AudioInRoom (2 zones, volume and mute) ([Thinknx wiki](https://www.thinknx.com/wiki/doku.php?id=audiofy), [Revox](https://revox.com/en-ch/products/multiuser-3-0-knx-gateway), [KNX Warehouse](https://www.knxwarehouse.com/en/zennio-zmu-auir.html)).
- **Native KNXnet/IP:** the device talks KNX over the LAN. trivum uses routing via a KNX IP router and is set up in its browser UI ([trivum docs](https://trivum.com/trivum/docs/en/mcenter-feature-knx.html)). AmpVortex added KNXnet/IP with March 2026 firmware and an ETS .knxprod ([AmpVortex firmware](https://www.ampvortex.com/ampvortex-series-for-knx-support/)). CasaTunes uses tunnelling ([CasaTunes](https://casatunes.com/support/docs/casatunes-knx-integration)).
- **Bridged:** a gateway or logic server translates. Sonos through 1Home, ise smart connect, Gira X1, LogicMachine or Home Assistant; BluOS through ABB APP-Control Server or control-system drivers.

**Pro tip:** TP and routing devices behave like any other KNX device. Bridges add a layer you must maintain, sometimes a cloud dependency.

### 3. Count your tunnel slots, and prefer routing

Most KNX IP gateways allow only 1 to 4 simultaneous tunnelling connections. When they are full, new connections are refused, and a crashed client can hold a "ghost" session until it times out ([xxter](https://www.xxter.com/does-a-knx-ip-gateway-support-multiple-simultaneous-tunnel-connections/)). A typical luxury project can need five or more IP clients: ETS, a touch panel such as the ABB/Busch-Jaeger IP touch 10 (which connects by tunnelling), a 1Home or visualisation server, remote access, and the audio system.

**Pro tip:** write a tunnel budget in the design document. Use a KNX IP router for the backbone and audio (routing uses no slots), and keep an interface for ETS.

### 4. Get the multicast network right

Routing runs over IP multicast (224.0.23.12, port 3671). AmpVortex recommends routing as the only choice for multi-amp projects and warns that IGMP snooping must be set up correctly and Wi-Fi client isolation turned off ([AmpVortex KNX deep dive](https://www.ampvortex.com/ampvortex-multi-room-streaming-amplifier-knx-control/)). trivum advises putting its unit on the same switch as the KNX IP router and requires a reliable LAN ([trivum](https://www.trivum.com/en/Feature-KNX-integration)).

**Pro tip:** agree the VLAN, IGMP querier and multicast rules with the network installer before commissioning, not after.

### 5. Specify feedback depth in writing

Feedback is what separates good from average integration. KNX text uses DPT 16, which holds only 14 characters, so long track names get cut ([1Home docs](https://www.1home.io/docs/en/server/sonos/control-from-knx)). Documented depth varies a lot: 1Home to Sonos sends play state, volume, modes, source, service, current and next item as text, and duration. Audiofy and CasaTunes send title, artist and album. AmpVortex's published core objects are mute, volume and source per zone; richer metadata is claimed only for some models with no object list published.

**Pro tip:** ask the vendor for the full group object list (with DPTs) for the exact model and firmware before you quote.

### 6. Design keypad-first

Clients mostly use the basics from the wall: on/off, volume, a favourite or radio station. Home Assistant community users asked for exactly that: a default volume, a default playlist, and radio on short press with volume on long press of one MDT button ([HA Community](https://community.home-assistant.io/t/knx-media-player-control/777660)). Browsing playlists belongs in the app.

**Pro tip:** give each room one clear audio button set (on/off, volume up/down, favourite) and leave everything else to the app and the panel.

### 7. Doorbell = duck or chime, not intercom audio

In the documentation found, doorbell handling is a KNX trigger, not intercom audio piped through the amplifiers. 1Home exposes a Duck object that lowers Sonos volume and restores it after 10 s by default. CasaTunes plays doorbell chimes by index. trivum and Audiofy support paging started by a KNX telegram ([1Home docs](https://www.1home.io/docs/en/server/sonos/control-from-knx), [CasaTunes](https://casatunes.com/support/docs/casatunes-knx-integration), [trivum features](https://www.trivum.com/trivum/docs/en/trivum-features.html), [Thinknx wiki](https://www.thinknx.com/wiki/doku.php?id=audiofy)).

**Pro tip:** link the doorbell group address to a duck or mute plus a chime. If the client wants intercom voice on the speakers, confirm it with the intercom and audio vendors first.

### 8. Follow-me = presence sensors + scenes

Follow-me audio is assembled, not switched on. The KNX Association describes it as the presence sensors already used for lighting and HVAC driving audio routing through scenes, and recommends centralised systems for new builds and distributed systems for retrofits and larger homes ([knx.org](https://knx.org/news/follow-me-audio-how-knx-smart-homes-redefining-multiroom-av)). A documented 24-room villa in Augsburg (2024) runs 14 music zones with presence-driven follow-me ([projects.knx.org](https://projects.knx.org/en/detail/PRJ004048)).

**Pro tip:** add a follow-me on/off object per user or zone, and time-outs, so music does not jump to every room someone passes through.

## 3 mistakes that ruin it

### Mistake 1: Trusting "native KNX" without the object list

"Native" can mean a TP port on the device or only KNXnet/IP over the LAN. AmpVortex is a good example: its 16060 product page says KNX needs "a separate gateway", while its March 2026 blog says the amp natively supports KNXnet/IP ([AmpVortex 16060](https://www.ampvortex.com/product/ampvortex-16060/), [AmpVortex KNX deep dive](https://www.ampvortex.com/ampvortex-multi-room-streaming-amplifier-knx-control/)). Both are true: the amp has no TP terminal, so a TP installation still needs a KNX IP router. Its published core objects are only mute, volume and source per zone.

**Fix:** before quoting, get in writing: connection type (TP, routing or tunnelling), the ETS file or web config, the full object list with DPTs, the firmware version, and KNX Secure support.

### Mistake 2: Building the whole system on a cloud bridge

The richest Sonos-to-KNX bridge found, 1Home, uses the official Sonos Cloud API, so keypad control depends on the internet and on Sonos ([1Home KNX-Sonos](https://www.1home.io/knx-sonos)). Sonos API changes have already broken a KNX controller once (2018), and the 2024 app relaunch hit integrators hard.

**Fix:** where the client insists on a consumer brand, document the dependency, keep local fallbacks (amplifier power and a local favourite), and prefer local bridges where they exist.

### Mistake 3: Waiting for Matter to solve audio

Matter 1.5 (November 2025) added cameras, closures and energy features but no speaker or casting device type ([CSA](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/)). A streaming-speaker type was reported "in development" in January 2025, with no date ([9to5Mac](https://9to5mac.com/2025/01/02/smart-speakers-are-coming-to-matter-but-theres-a-big-catch-for-apples-homepod/)).

**Fix:** design audio control on KNX group objects today. Use Matter bridges (such as 1Home) for voice and app control of the rest of the home.

## Reference data

Prices and firmware are as found on the vendor pages in late 2026. Unverified vendor claims are marked.

### Solution comparison

| Solution | Family | KNX connection | Config tool | Feedback to KNX | Zones per unit | Cloud or local | Price found |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Thinknx Audiofy P1/P4](https://www.thinknx.com/wiki/doku.php?id=audiofy) | Native TP | TP port on device | Web page, no ETS file | Title, artist, album (14 chars); volume, source, tone, paging | 4 (up to 12 with expansions) | Local | Not found |
| [Revox Multiuser 3.0 KNX Gateway](https://revox.com/en-ch/products/multiuser-3-0-knx-gateway) | Native TP gateway | Bus-powered TP + PoE LAN | Free ETS database | Status, scenes 1-64; text not stated | 15 rooms/gateway, 30/server | Local | CHF 647 (gateway only) |
| [Zennio AudioInRoom](https://www.knxwarehouse.com/en/zennio-zmu-auir.html) | Native TP | Bus device | Not stated | Volume and mute only | 2 | Local (Bluetooth/aux) | EUR 231.63 ex VAT |
| [Basalte Asano](https://ivoryegg-au-preprod-images.s3.amazonaws.com/site_files/44_Basalte_Asano_Brochure.pdf) | Native TP | KNX on device | "Entirely through KNX" (2016 source) | Source, volume, priority override | 1 to 4; up to 60 rooms | Local | Not found |
| [trivum](https://trivum.com/trivum/docs/en/mcenter-feature-knx.html) | Native KNXnet/IP | Routing via KNX IP router | Browser UI with KNX monitor, no ETS | Zone status, source, volume, text info | 4 (AudioActuator-4, SC344m) | Local | Not found |
| [AmpVortex 16060](https://www.ampvortex.com/product/ampvortex-16060/) | Native KNXnet/IP (firmware Mar 2026) | Routing recommended; tunnelling possible; IP router needed for TP | ETS .knxprod + app | Mute, volume, source per zone; metadata claimed for some models (unverified) | 8 zones, 16 x 65 W | KNX local; streaming services online | USD 1,799 |
| [CasaTunes](https://casatunes.com/support/docs/casatunes-knx-integration) | Native KNXnet/IP (software) | Tunnelling | CasaTunes UI, CSV export to ETS | Title, artist, album, playlist; transport, tone | Up to 64 zones | Not stated | Not found |
| [1Home Server / IoT Gateway + Sonos](https://www.1home.io/docs/en/server/sonos/control-from-knx) | Bridge | IP to KNX | 1Home mapper | Richest: state, volume, modes, source, service, current/next item, duration | Per Sonos player | Sonos Cloud API | EUR 1,299 / 599 + VAT |
| [ise smart connect KNX Sonos](https://www.ise.de/en/products/smart-connect-series/sonos) | Bridge (DIN rail) | KNX device | ETS | Title, artist, album scrolling text; announcements | 10 rooms, 10 groups | Not stated; S2 support unconfirmed | Not found |
| [Gira X1 + Sonos](https://partner.gira.de/data3/209600Sonos_DE.pdf) | Visualisation server | IP to KNX | Gira GPA + ETS | Near one-way: favourites 1-2 + optional status | Per player | Not stated | Not found |
| [LogicMachine / Wiser for KNX + Sonos](https://kb.logicmachine.net/integration/sonos) | Logic server | Lua scripts | Scripting | Not documented | Per group | Local daemon (needs 60 s keep-alive) | Not found |
| [Home Assistant KNX blueprint](https://community.home-assistant.io/t/knx-media-player-control/777660) | Open-source bridge | HA KNX integration | YAML blueprint | Song, album, artist | Any media player | Local (HA) | Free (labour) |
| [ABB IQTouch 7 + APP-Control Server](https://new.abb.com/low-voltage/products/building-automation/product-range/abb-i-bus-knx/products/visualisation-display-and-signalling/abb-iq-touch-7) | Panel + server | Via APP-Control Server | ABB tools | Functions not listed | Sonos / BluOS | Not stated | Not found |
| [Busch-Jaeger IP touch 10 (H8237)](https://busch-jaeger.de/en/products/ip-touch) | Panel | KNXnet/IP tunnelling (needs IP router or interface) | ABB/BJ tools | Audio with KNX interface or Sonos; up to 100 functions | n/a | Not stated | Not found |

### KNX data types used for audio

From the CasaTunes KNX object map, the most detailed public one found ([CasaTunes](https://casatunes.com/support/docs/casatunes-knx-integration)):

| Function | DPT | Notes |
| --- | --- | --- |
| Absolute volume and volume status | 5.001 | 0-100 % |
| Volume step, next/previous | 1.001 | 1-bit |
| Volume ramp (dimming style) | 3.007 / 3.008 | Hold-to-change on a rocker |
| Relative volume change | 6.010 | Signed count |
| Source / favourite / chime index | 5.010 | 0-255 |
| Title, artist, album, playlist text | 16.000 / 16.001 | 14 characters maximum |
| Track duration and position | 12.001 | Used by 1Home ([1Home docs](https://www.1home.io/docs/en/server/sonos/control-from-knx)) |

### Network rules of thumb

- Typical KNX IP interfaces: 1 to 4 tunnels; some routers offer up to 8 ([xxter](https://www.xxter.com/does-a-knx-ip-gateway-support-multiple-simultaneous-tunnel-connections/), [HMS](https://www.hms-networks.com/p/inknxrtr0080000-knx-ip-secure-router-and-interface)).
- Routing multicast address 224.0.23.12, UDP port 3671. Needs IGMP snooping set up correctly and no Wi-Fi client isolation ([AmpVortex](https://www.ampvortex.com/ampvortex-multi-room-streaming-amplifier-knx-control/)).
- None of the audio product pages reviewed mention KNX Secure. Treat Secure support as unconfirmed until the vendor says so in writing.
- The KNX Association is promoting KNX Cloud Connect instead of exposing port 3671 to the internet ([knx.org L+B 2026](https://knx.org/news/show-report-light-building-2026)).

### Cost per zone (hardware only, from published prices)

| Option | Approx. per zone | What's included |
| --- | --- | --- |
| Zennio AudioInRoom | ~EUR 116 ex VAT | Bluetooth/aux, volume and mute; no streaming |
| AmpVortex 16060 | ~USD 225 | Streaming + 2 x 65 W amp per zone; KNX IP router extra |
| Sonos Amp + 1Home IoT Gateway | ~USD 800 per Amp + EUR 599 gateway once | Streaming + amp; KNX via cloud bridge ([Engadget](https://www.engadget.com/audio/sonos-introduces-amp-multi-for-complicated-residential-installs-191000421.html)) |

Speakers, cabling, racks and labour are extra. No public per-zone prices were found for trivum, Basalte or Audiofy: ask a distributor.

### Sizing by project scale

| Scale | Typical options |
| --- | --- |
| 1-2 small zones (bathroom, hotel room) | Zennio AudioInRoom |
| 2-4 zones | trivum RP321/RP341 class, Audiofy P1, or Sonos Amp + 1Home |
| 6-12 zones | AmpVortex 16060 (8 zones), Audiofy P4 + expansions (12) |
| 16+ zones | 2 x AmpVortex 16060, Revox (30 rooms/server), CasaTunes (64), Basalte Asano (60), stacked trivum |
| Commercial / hospitality | 70/100 V amplifiers with background-music services, e.g. AmpVortex PP4650 (KNX listed, no detail) ([Hotel Online](https://www.hotel-online.com/news/ampvortex-launches-power-pool-commercial-amplifier-pp4650-introducing-saas-driven-streaming-architecture-and-fully-integrated-automation-ready-audio-platform)) |

## How professionals do it

| DIY approach | Professional KNX approach |
| --- | --- |
| Control music only from a phone app | Keypad on/off, volume and favourite per room on KNX group addresses; app for browsing |
| Smart speakers in each room | Ceiling or in-wall speakers on a central multi-zone amplifier, controlled over KNX |
| Any IP interface, add clients until it stops working | Tunnel budget in the design; KNX IP router and routing for audio and backbone |
| "It plays" is the acceptance test | Object list with DPTs agreed up front; feedback (state, volume, text) tested on every panel |
| Doorbell rings over the music | Doorbell group address ducks or mutes the zone and plays a chime |
| Motion sensor turns music on | Presence-based follow-me with per-user enable, delays and time-outs, through KNX scenes |
| Rely on the speaker brand's cloud | Local control path first; cloud bridges documented as a dependency |
| Default network settings | VLAN, IGMP snooping and multicast agreed with the network installer |

## Design and spec checklist

Use this on a real project. The first block covers the client, the second the vendor, the third commissioning.

**Ask the client**

- [ ] Which rooms need music, and which are background only (bathroom, outdoor)?
- [ ] Which brand or app do they already use (Sonos, Spotify, Apple Music)? Is it a must?
- [ ] What must work from the wall: on/off, volume, favourite, radio?
- [ ] Doorbell behaviour: duck, mute, or chime?
- [ ] Follow-me wanted? For whom, and in which rooms?
- [ ] Quiet hours or volume limits (children's rooms, outdoor at night)?
- [ ] TV or cinema audio in the same system, or separate?

**Ask the audio vendor (in writing)**

- [ ] Connection type: native TP, KNXnet/IP routing, tunnelling, or bridge?
- [ ] ETS product file or web configuration?
- [ ] Full group object list with DPTs for this model and firmware
- [ ] Which status and text values come back to KNX (DPT 16)?
- [ ] KNX Secure support
- [ ] Does keypad control work without internet?
- [ ] Zones per unit, power per channel, rack space and heat

**Design and commissioning**

- [ ] Tunnel budget written down (panels, servers, ETS, remote access, audio)
- [ ] KNX IP router for routing; IGMP snooping and VLAN agreed with the network installer
- [ ] Speaker and amp sizing per zone, with spare channels for growth
- [ ] Group address structure for audio (one middle group per zone)
- [ ] Scenes: all off, party, goodnight, doorbell duck
- [ ] Test feedback on every panel and keypad, including 14-character text
- [ ] Hand-over notes: cloud dependencies, firmware versions, logins

## Glossary

| Term | Meaning |
| --- | --- |
| KNX TP | KNX over twisted-pair bus cable (the green cable) |
| KNXnet/IP | KNX carried over an Ethernet/IP network |
| Tunnelling | A one-to-one KNXnet/IP connection to an IP interface; each uses a slot |
| Routing | KNXnet/IP over multicast (224.0.23.12:3671); uses no tunnel slots |
| KNX IP router | Device linking the TP bus to the IP network, usually with routing and some tunnels |
| Group address (GA) | The KNX address a command or status is sent to |
| DPT | Datapoint type: the data format of a group object (e.g. 5.001 = percent) |
| DPT 16 | 14-character text, used for track and source names |
| .knxprod / ETS database | Product file imported into ETS to configure a device |
| ETS | Engineering Tool Software, used to program KNX |
| IGMP snooping | Switch feature that sends multicast only where it is needed |
| Ducking | Temporarily lowering music volume, e.g. for a doorbell |
| Follow-me audio | Music that moves with a person between rooms, driven by presence sensors |
| Zone | One independently controlled audio area, usually a stereo channel pair |
| 70/100 V line | Constant-voltage speaker system used in commercial buildings |
| Matter | Smart-home standard; no speaker device type as of version 1.5 |

## Closing

Good KNX audio feels simple to the client: press a button, the music starts, the panel shows what is playing, the doorbell interrupts politely. Behind that is a clear choice of connection type, a planned network, and an object list agreed before anything is ordered.

If you are planning a KNX home or building and want audio, lighting, security and IoT to work as one system, I help global projects plan and integrate intelligent building technologies that stay simple to run and maintain. Send me a message.

## Sources

Accessed November-December 2026.

- [KNX Association: Follow-me audio (Oct 2025)](https://knx.org/news/follow-me-audio-how-knx-smart-homes-redefining-multiroom-av)
- [KNX Association: Light+Building 2026 show report](https://knx.org/news/show-report-light-building-2026)
- [KNX project PRJ004048, Augsburg villa](https://projects.knx.org/en/detail/PRJ004048)
- [AmpVortex-16060 product page](https://www.ampvortex.com/product/ampvortex-16060/)
- [AmpVortex: KNX control deep dive](https://www.ampvortex.com/ampvortex-multi-room-streaming-amplifier-knx-control/)
- [AmpVortex: KNX support firmware](https://www.ampvortex.com/ampvortex-series-for-knx-support/)
- [trivum KNX documentation](https://trivum.com/trivum/docs/en/mcenter-feature-knx.html)
- [trivum KNX integration feature](https://www.trivum.com/en/Feature-KNX-integration)
- [trivum features](https://www.trivum.com/trivum/docs/en/trivum-features.html)
- [Thinknx Audiofy wiki](https://www.thinknx.com/wiki/doku.php?id=audiofy)
- [Revox Multiuser 3.0 KNX Gateway](https://revox.com/en-ch/products/multiuser-3-0-knx-gateway)
- [Zennio AudioInRoom (KNX Warehouse)](https://www.knxwarehouse.com/en/zennio-zmu-auir.html)
- [Basalte Asano brochure (2016)](https://ivoryegg-au-preprod-images.s3.amazonaws.com/site_files/44_Basalte_Asano_Brochure.pdf)
- [CasaTunes KNX integration](https://casatunes.com/support/docs/casatunes-knx-integration)
- [1Home: Sonos control from KNX](https://www.1home.io/docs/en/server/sonos/control-from-knx)
- [1Home: KNX-Sonos](https://www.1home.io/knx-sonos)
- [ise smart connect KNX Sonos](https://www.ise.de/en/products/smart-connect-series/sonos)
- [Gira X1 Sonos app note](https://partner.gira.de/data3/209600Sonos_DE.pdf)
- [LogicMachine Sonos integration](https://kb.logicmachine.net/integration/sonos)
- [Home Assistant community: KNX media player control](https://community.home-assistant.io/t/knx-media-player-control/777660)
- [ABB IQTouch 7](https://new.abb.com/low-voltage/products/building-automation/product-range/abb-i-bus-knx/products/visualisation-display-and-signalling/abb-iq-touch-7)
- [Busch-Jaeger IP touch](https://busch-jaeger.de/en/products/ip-touch)
- [xxter: KNX IP tunnel connections](https://www.xxter.com/does-a-knx-ip-gateway-support-multiple-simultaneous-tunnel-connections/)
- [HMS KNX IP Secure router](https://www.hms-networks.com/p/inknxrtr0080000-knx-ip-secure-router-and-interface)
- [Schneider Community: Sonos API change (2018)](https://community.se.com/t5/SpaceLogic-KNX-Forum/New-Sonos-API-important/td-p/95562)
- [Sonos Community: app effect on integrators (2024)](https://en.community.sonos.com/general-feedback-and-conversation-229090/sonos-app-it-s-effect-on-general-clients-and-integrators-like-myself-6899623)
- [CSA: Matter 1.5](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/)
- [9to5Mac: speakers coming to Matter (Jan 2025)](https://9to5mac.com/2025/01/02/smart-speakers-are-coming-to-matter-but-theres-a-big-catch-for-apples-homepod/)
- [Engadget: Sonos Amp Multi](https://www.engadget.com/audio/sonos-introduces-amp-multi-for-complicated-residential-installs-191000421.html)
- [Hotel Online: AmpVortex PP4650](https://www.hotel-online.com/news/ampvortex-launches-power-pool-commercial-amplifier-pp4650-introducing-saas-driven-streaming-architecture-and-fully-integrated-automation-ready-audio-platform)
