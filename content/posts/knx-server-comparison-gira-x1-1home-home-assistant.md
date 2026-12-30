---
title: "KNX Server Comparison 2027: Gira X1 vs 1Home vs Home Assistant, and 8 Checks Before You Specify"
date: 2026-12-27T17:15:00+06:00
slug: "knx-server-comparison-gira-x1-1home-home-assistant"
label: "KNX server choice"
description: "Gira X1, 1Home, Jung Visu Pro or Home Assistant? 8 checks, verified limits and 3 mistakes to avoid before you specify a KNX server for a client home."
image: "/social/2026-12-27-knx-server-comparison/hero-text.jpg"
tags: ["KNX", "KNX server", "Gira X1", "1Home", "Home Assistant", "Matter", "smart home installation", "building automation"]
---

![An open distribution board with DIN-rail KNX devices and green bus cable in a utility room](/social/2026-12-27-knx-server-comparison/hero-text.jpg)

*Last verified: 27 December 2026. Limits, prices and features change; re-check before you specify.*

## The one rule: the bus runs the house, the server runs the app

A KNX server should never be the thing that keeps the lights on. Switching, dimming, blinds and heating belong on the KNX bus, device to device. The server adds the app, remote access, scenes, logic and links to other systems such as Matter, audio and cameras.

Once that line is clear, choosing a KNX server becomes a narrower question: which box gives this client the app, the integrations and the handover they need, within limits you have checked.

This guide compares the servers most often specified in a residential KNX system: Gira X1, 1Home Server, Jung Visu Pro, Loxone as a front end, and Home Assistant. Every limit below was checked against the manufacturer’s own page in December 2026.

## Why the server choice matters

The server is the part of a KNX system the client touches every day, and the part most likely to need attention after handover. It decides which app the family opens, whether the house can be reached from outside, and who has to act when a security update arrives.

December 2026 gave a clear example. Home Assistant released version 2026.12.2 as a critical security update, and [remote access through Home Assistant Link was switched off for every system on an older version](https://www.nabucasa.com/news/2026-12-10-remote-access-security-update/) until it was updated. Local control kept working. Homes with nobody assigned to install updates lost their remote app.

That is not a reason to avoid one product. It is a reason to decide, before you specify, who owns the server after you leave site.

There are two honest positions, and both are right for some projects:

- **A product server** (Gira X1, 1Home, Jung Visu Pro) is one part number with a manufacturer behind it, fixed limits and a predictable handover.
- **Home Assistant** connects to far more devices and costs nothing to license, but someone must maintain it, and it has no enforced per-user access.

## KNX server comparison (as of December 2026)

Each figure links to the manufacturer page it came from. “Ask the vendor” means the public documentation did not confirm the point.

| Server | What it is | Verified limits | Matter | Cameras and door | Sonos |
| --- | --- | --- | --- | --- | --- |
| [Gira X1](https://partner.gira.com/en/systeme/knx-system/knx-produkte/server/x1.html) | DIN-rail server with the Gira Smart Home app | 250 functions and 1,000 data points; 625 and 2,500 with both paid packs | Ask the vendor | [RTSP and ONVIF IP cameras](https://partner.gira.com/en/systeme/smart-home/update.html) since the 2026 update | Controlled from the Gira app; confirm the speaker count |
| [1Home Server KNX Pro](https://www.1home.io/docs/en/server/1home-server-knx-pro) | DIN-rail server with Matter bridge and its own app | 250 devices bridged to Matter, 100 Matter devices brought in, 150 active automations | Bridge and controller | Ask the vendor | [Mapped to KNX group addresses](https://www.1home.io/docs/en/server/sonos/control-from-knx) |
| [Jung Visu Pro Server](https://www.jung-group.com/lt-LT/p/Visu-Pro-Server-German-German-with-Europlug/JVP-SERVER-H3) | Fanless mini PC; needs a separate KNX interface | 10 clients at the same time | Ask the vendor | Ask the vendor | Ask the vendor |
| [Loxone with KNX Extension](https://shop.loxone.com/enuk/knx-extension.html) | Loxone Miniserver used as the front end | 500 KNX group addresses per Extension | Ask the vendor | Ask the vendor | Ask the vendor |
| [Home Assistant](https://www.home-assistant.io/integrations/knx) | Open-source software on your own hardware; needs a KNX IP interface or router | No licence limit | Controller | [UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect) cameras and [UniFi Access](https://www.home-assistant.io/integrations/unifi_access/) door unlock and doorbell | [Built-in integration](https://www.home-assistant.io/integrations/sonos/) |

Prices move, so check them on the day. As a reference point, [1Home lists the KNX Pro at 999 EUR and the smaller KNX model at 499 EUR](https://1home.io/pricing), both before VAT. Home Assistant itself is free; the hardware and the optional remote access subscription are not.

ThinKnx, Basalte Core, BAB eibPort and Divus are also specified on residential projects. I could not confirm their Matter, Sonos, camera or KNX Secure details from public pages, so put those questions to the vendor in writing before you quote.

## 8 checks before you specify a KNX server

### 1. Unplug the server. Does the house still work?

Every wall switch, dimmer, blind and heating zone should keep working with the server powered off. If a light only switches because the server tells it to, the server has become a single point of failure.

Keep basic functions in KNX programming, as group addresses between devices in ETS. Give the server the things that are allowed to pause: scenes across systems, schedules, notifications and the app.

**Pro tip:** Make the unplug test part of commissioning. Switch off the server and walk the house with the client.

### 2. Count functions, group addresses and screens

Every server has a ceiling, and it is usually lower than the project grows to.

- Gira X1 ships with 250 functions and 1,000 data points. Two paid packs take it to 625 and 2,500, and each pack can be licensed once.
- One Loxone KNX Extension handles up to 500 KNX group addresses.
- Jung Visu Pro Server allows 10 clients at the same time. Phones, tablets and wall panels all count.
- 1Home Server KNX Pro bridges up to 250 devices to Matter and runs up to 150 active automations.

**Pro tip:** Size for the finished house plus a margin, and put any paid expansion pack in the first quote.

### 3. Ask what “Matter” means on this box

Matter support can mean two different jobs. A **bridge** shows KNX devices in Apple Home, Google Home and similar apps. A **controller** brings Matter devices, such as a smart lock, into the KNX system.

1Home Server KNX Pro documents both. Home Assistant is a Matter controller. For the other servers in the table, get the answer from the vendor before the client buys Matter devices.

**Pro tip:** Write the client’s exact wish in the specification: “control KNX lights from Apple Home” or “add a Matter lock to KNX scenes”. They need different features.

### 4. Camera support is not door entry

“Works with IP cameras” usually means the app can show a video stream over RTSP or ONVIF. It does not mean the server can answer the intercom, ring a chime or unlock the door.

Gira X1 gained RTSP and ONVIF camera viewing in its 2026 update. Home Assistant has dedicated integrations for UniFi Protect cameras and for UniFi Access, including door unlock and doorbell events.

**Pro tip:** List the door functions one by one: live video, two-way talk, unlock, ring notification, away from home. Tick each against the vendor’s documentation.

### 5. Decide how deep audio control must go

KNX controls audio; it does not carry it. What matters is how much of the audio system the server exposes: play and pause only, or favourites, grouping and volume feedback on a wall button.

1Home documents Sonos players mapped to KNX group addresses, with status sent back to the bus. The 1Home IoT Gateway page states that its Sonos link uses the Sonos cloud, so it needs an internet connection. Gira X1 controls Sonos from the Gira app; confirm how many speakers your version supports.

**Pro tip:** Ask the client where they will press play. If the answer is “the wall switch”, you need group addresses and feedback, not only an app tile. For the design side, see [8 KNX audio rules that work](https://asifreman.com/posts/knx-multi-room-audio-design-rules/).

### 6. Agree who installs updates, and how remote access works

Remote access is where a server meets the internet, so it is where updates matter most. Gira pairs the X1 with the Gira S1 for remote access and voice assistants. 1Home, Jung and Home Assistant each have their own route.

The December 2026 Home Assistant update showed the cost of leaving this open: systems that were not updated lost remote access until someone installed the fix.

**Pro tip:** Put one name next to “installs security updates” in the handover document, with a response time. Offer it as a maintenance agreement if the client wants you to hold it.

### 7. Check for real user permissions

A rental guest, a cleaner or a child with a tablet should not reach heating valves or system settings. Hiding a button on a dashboard is not the same as blocking access.

In Home Assistant, [users without admin rights can still see and operate every exposed device](https://github.com/orgs/home-assistant/discussions/1171); dashboards only control what is shown. Product servers generally separate installer and user accounts, so confirm the roles your project needs.

**Pro tip:** For rentals and staffed homes, list the roles first (owner, family, guest, staff, installer) and choose the server that can enforce them.

### 8. Define the handover bundle

The next integrator, or the next owner, can only maintain the house with the right files. Without them, a small change turns into a rebuild.

The bundle should hold:

- The ETS project file for the KNX system
- The KNX Secure keyring, if Secure devices are used. Jung Visu Pro and Home Assistant both need it to connect securely
- The server project or backup (for example the Gira Project Assistant project)
- Administrator logins, and the account that owns remote access

**Pro tip:** Name the handover bundle in the contract and deliver it at sign-off, not on request. For a wider look at project planning, see [local voice control on KNX: 8 things to plan](https://asifreman.com/posts/local-voice-control-knx-planning/).

## 3 mistakes to avoid

### Mistake 1: Promising door unlock because the server “supports cameras”

A video stream on the app is the easy part. Talk, ring and unlock depend on the intercom system and on a specific integration.

**Fix:** Quote door entry as its own line, tested against the exact intercom model, and demonstrate it before handover.

### Mistake 2: Building the same scene in two systems

A product server and Home Assistant can work well side by side. Trouble starts when both hold the evening scene or the heating schedule. After the next ETS change, one copy is updated and the other is not.

**Fix:** Give each system one job. For example, the server owns the family app and Matter; Home Assistant owns cameras and energy dashboards. Every automation lives in one place.

### Mistake 3: Leaving a remotely reachable server with no update owner

A server that can be reached from the internet needs updates for as long as it runs. With no named owner, the first the client hears of it is when the remote app stops, or worse.

**Fix:** Agree the update owner and the method at handover, and record the installed version in the handover document.

## Which KNX server fits which project

Use this as a starting point, then run the 8 checks against the real brief.

| Project | Where to start | Why |
| --- | --- | --- |
| Apartment or small home; client wants Apple Home or Google Home | 1Home Server or Gira X1 | One DIN-rail product, a ready app, little to maintain |
| Large villa with cameras, door entry and energy monitoring | A product server for the family app, plus Home Assistant for the extra integrations | Each system does one job; check function and group address limits first |
| Holiday let or staffed home | A product server with separate user roles | Guests and staff must be blocked from settings, not only shown fewer buttons |
| Home built for resale | A widely known product server with a complete handover bundle | The next owner can find an integrator who knows it |
| Technical owner who wants to maintain it personally | Home Assistant on top of a complete KNX installation | Widest device support and no licence cost; the owner accepts the update duty |

## Checklist: 8 questions before you specify

Homeowners can put the same questions to their installer.

- [ ] With the server switched off, do all switches, blinds and heating still work?
- [ ] Are the function, group address and client limits above the size of the finished house?
- [ ] Is Matter needed as a bridge, a controller or both, and does this server do it?
- [ ] Which door functions are confirmed: video, talk, unlock, ring, away from home?
- [ ] How deep is audio control, and does it work without internet?
- [ ] Who installs security updates, and how does remote access work?
- [ ] Can guests, staff and children be blocked from settings?
- [ ] Is the handover bundle (ETS project, KNX Secure keyring, server backup, logins) written into the contract?

## KNX server FAQ

### What is a KNX server, and does every KNX system need one?

A KNX server adds an app, remote access, scenes, logic and links to other systems on top of the KNX bus. A KNX system works without one, because devices talk to each other directly. Most homes add a server for the phone app and for integrations such as Matter, audio and cameras.

### Is Home Assistant a good KNX server?

It is a capable one. Its KNX integration has been [officially endorsed by the KNX Association since 2023](https://www.home-assistant.io/blog/2023/06/27/knx-collaboration), and it connects to more third-party devices than the product servers. The trade-offs are the update duty and the lack of enforced per-user access.

### Gira X1 or 1Home: which should I choose?

Choose by the brief. Gira X1 brings the Gira Smart Home app, a logic editor and, since 2026, IP camera viewing, with up to 625 functions when expanded. 1Home Server KNX Pro is built around Matter in both directions and Sonos mapped to KNX group addresses. Run both through the 8 checks above.

### Does a KNX smart home installation work without internet?

Yes, if it is designed that way. The bus and a local server keep working. What stops is whatever depends on a cloud: voice assistants, some remote access routes and some audio links.

### How much does a KNX server add to the KNX system cost?

It depends on the model and its licences. As a reference, 1Home lists 499 EUR and 999 EUR before VAT for its two KNX servers as of December 2026. Add expansion packs, a remote access module where needed, and commissioning time.

### Can a KNX system work with Matter?

Yes, through a server or gateway that acts as a Matter bridge, a Matter controller or both. Confirm which role you need before buying devices.

## Closing

The right KNX server is the one whose limits, integrations and handover match the brief, checked on paper before anything is ordered. Keep the house running on the bus, give the server a clear job, and name who looks after it.

If you are planning a KNX system and want the design, KNX programming and server choice worked out before site work starts, I help global projects integrate automation, IoT, security and intelligent building technologies. Send me a message.

## Sources

Accessed 27 December 2026.

- [Gira X1 product page](https://partner.gira.com/en/systeme/knx-system/knx-produkte/server/x1.html)
- [Gira Smart Home updates](https://partner.gira.com/en/systeme/smart-home/update.html)
- [Gira X1 data sheet](https://katalog.gira.de/en/datenblatt.html?id=658482)
- [1Home Server KNX Pro overview](https://www.1home.io/docs/en/server/1home-server-knx-pro)
- [1Home: control Sonos from KNX](https://www.1home.io/docs/en/server/sonos/control-from-knx)
- [1Home IoT Gateway](https://www.1home.io/iot-gateway)
- [1Home pricing](https://1home.io/pricing)
- [Jung Visu Pro Server](https://www.jung-group.com/lt-LT/p/Visu-Pro-Server-German-German-with-Europlug/JVP-SERVER-H3)
- [Jung Visu Pro software and KNX Secure keyring](https://www.jung-group.com/en-DE/p/JUNG-Visu-Pro-Software-Full-version/JVP-V)
- [Loxone KNX Extension](https://shop.loxone.com/enuk/knx-extension.html)
- [Home Assistant KNX integration](https://www.home-assistant.io/integrations/knx)
- [Home Assistant UniFi Protect](https://www.home-assistant.io/integrations/unifiprotect) and [UniFi Access](https://www.home-assistant.io/integrations/unifi_access/)
- [Home Assistant and the KNX Association](https://www.home-assistant.io/blog/2023/06/27/knx-collaboration)
- [Nabu Casa: update Home Assistant to keep remote access](https://www.nabucasa.com/news/2026-12-10-remote-access-security-update/)
- [Home Assistant discussion on per-user access control](https://github.com/orgs/home-assistant/discussions/1171)

<script type="application/ld+json">{"@context": "https://schema.org", "@type": "TechArticle", "headline": "KNX Server Comparison 2027: Gira X1 vs 1Home vs Home Assistant, and 8 Checks Before You Specify", "description": "Gira X1, 1Home, Jung Visu Pro or Home Assistant? 8 checks, verified limits and 3 mistakes to avoid before you specify a KNX server for a client home.", "datePublished": "2026-12-27", "dateModified": "2026-12-27", "mainEntityOfPage": "https://asifreman.com/posts/knx-server-comparison-gira-x1-1home-home-assistant/", "image": "https://asifreman.com/social/2026-12-27-knx-server-comparison/hero-text.jpg", "author": {"@type": "Person", "name": "Asif Reman", "url": "https://asifreman.com/about/"}, "publisher": {"@type": "Person", "name": "Asif Reman"}, "about": ["KNX server", "KNX system", "Gira X1", "1Home", "Home Assistant"]}</script>
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What is a KNX server, and does every KNX system need one?", "acceptedAnswer": {"@type": "Answer", "text": "A KNX server adds an app, remote access, scenes, logic and links to other systems on top of the KNX bus. A KNX system works without one, because devices talk to each other directly. Most homes add a server for the phone app and for integrations such as Matter, audio and cameras."}}, {"@type": "Question", "name": "Is Home Assistant a good KNX server?", "acceptedAnswer": {"@type": "Answer", "text": "It is a capable one. Its KNX integration has been officially endorsed by the KNX Association since 2023, and it connects to more third-party devices than the product servers. The trade-offs are the update duty and the lack of enforced per-user access."}}, {"@type": "Question", "name": "Gira X1 or 1Home: which should I choose?", "acceptedAnswer": {"@type": "Answer", "text": "Choose by the brief. Gira X1 brings the Gira Smart Home app, a logic editor and, since 2026, IP camera viewing, with up to 625 functions when expanded. 1Home Server KNX Pro is built around Matter in both directions and Sonos mapped to KNX group addresses. Run both through the 8 checks above."}}, {"@type": "Question", "name": "Does a KNX smart home installation work without internet?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, if it is designed that way. The bus and a local server keep working. What stops is whatever depends on a cloud: voice assistants, some remote access routes and some audio links."}}, {"@type": "Question", "name": "How much does a KNX server add to the KNX system cost?", "acceptedAnswer": {"@type": "Answer", "text": "It depends on the model and its licences. As a reference, 1Home lists 499 EUR and 999 EUR before VAT for its two KNX servers as of December 2026. Add expansion packs, a remote access module where needed, and commissioning time."}}, {"@type": "Question", "name": "Can a KNX system work with Matter?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, through a server or gateway that acts as a Matter bridge, a Matter controller or both. Confirm which role you need before buying devices."}}]}</script>
