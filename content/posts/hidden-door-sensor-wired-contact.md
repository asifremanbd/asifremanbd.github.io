---
title: "Hidden door sensor: 7 tips for an invisible install, 3 mistakes to avoid"
date: 2026-12-03T09:30:00+06:00
slug: "hidden-door-sensor-wired-contact"
label: "Hidden door sensor"
description: "Want a door sensor nobody can see? 7 ways to hide a wired reed contact in an interior door, plus 3 mistakes that make it fail."
image: "/social/2026-12-03-hidden-door-sensor/ig01.jpg"
tags: ["KNX", "door contacts", "access control", "smart buildings"]
---

To hide a door sensor completely, put it in the frame before anything else goes on. The reed switch and its cable go into the fixed frame. The magnet goes into the edge of the door leaf.

Once the door is closed, nothing shows. You only see two small round faces if you open the door and look at the edge. This is easy when the door is not hung yet: you can drill, run cable and test before the frame and trim close everything up.

![Hidden door sensor checklist](/social/2026-12-03-hidden-door-sensor/pin1.jpg)

## Why it matters

A surface-mounted contact on an interior door looks like an afterthought. On flush, painted joinery it is the first thing people notice.

Wireless sensors hidden in the door edge solve the look, but bring back batteries. Every battery swap means pulling the sensor out of a painted pocket.

A wired contact recessed into the frame needs no battery and reports the door state directly to your controller. The catch: it only works if a few details are right before the frame is closed up.

## 7 tips for an invisible install

### 1. Keep the door leaf passive

Put the reed switch and its cable in the fixed frame. Only the magnet goes into the door. Nothing in the leaf needs power, so no cable has to flex across the hinge gap every time the door moves.

**Pro tip:** If the leaf truly needs power (a monitored lock, a reader), that is a different job. See tip 7.

### 2. Top of the frame, near the latch side

Mount the contact in the head of the frame, close to the latch side. Access control standards from universities such as [George Mason](https://tech.aso.gmu.edu/wp-content/uploads/George-Mason-University-Access-Control-Standards.pdf) and [Western Washington](https://fdo.wwu.edu/division-28-electronic-access-control) put it about 6 in (15 cm) from the latch side. Here, the gap opens fastest as the door swings.

**Pro tip:** On a hollow-core door, put the magnet in the solid top rail, not in the hollow part.

### 3. Match the contact to the frame

Steel weakens the magnet's pull. A contact made for timber can read "open" all the time inside a steel frame. Use a steel-rated model instead. For example, Honeywell lists its MPS70WG at a 32 mm gap as standard and 16 mm in steel ([datasheet](https://cdn.adiglobaldistribution.us/adina/Upload_944T-WH_ProductManual.pdf)).

**Pro tip:** Ask the frame supplier what the frame is made of before you order contacts.

### 4. Use the magnet it was tested with, and line it up

The switching gap on a datasheet is measured with the matching magnet, centred on the switch. Move the magnet off-centre and the working gap shrinks. One manufacturer notes that a magnet 1/4 in off the centre line [reduces the make gap by 1/4 in](https://static6.arrow.com/aropdfconversion/704cf469ae7a155abc369bc35f80b0de9bc0809e/doc.pdf).

**Pro tip:** Mark both holes from the same reference line with the door hung, then drill.

### 5. Closed is not locked

A reed tells you the door is shut, not that it is locked. If a rule depends on the lock (away mode, a store room), add a bolt contact behind the strike plate. Commercial standards treat latch monitoring as its own item, a [switch in the lockset](https://uky.edu/cpmd/download/file/fid/80261) separate from the door contact.

**Pro tip:** Use both on doors where you need three states: open, closed, locked.

### 6. Wire it so a fault shows up

Wire the contact so the circuit is closed when the door is shut. A cut cable or loose terminal then shows as "open" instead of hiding. Product labels differ (some call this NO, some NC), so check the datasheet for the state with the magnet present. Pull a spare core to the nearest switch box or binary input.

**Pro tip:** On KNX, reed contacts connect through a [binary input or push-button interface](https://www.jung-group.com/en-DE/p/Magnet-contact/FUS-4410-WW). Set the polarity in ETS.

### 7. Flush designer door? Plan a concealed energy hinge

When the lock itself must report its state, the leaf needs wires. Concealed hinges with built-in cable transfer, such as [Simonswerk TECTUS Energy](https://simonswerk.com/product-brands/tectus/tectus-energy), carry the cable through the hinge with no visible loop.

**Pro tip:** These hinges need extra milling, so put them on the joinery drawing before the door is made.

## 3 mistakes to avoid

### A timber reed in a steel frame

The steel shunts the magnet's field and the contact never closes properly. The result is a door that always reads "open".

**Fix:** Order a steel-rated contact and test the gap before the frame is fixed and filled.

### Mounting on the hinge side

Near the hinges the gap barely changes as the door opens. The door can stand ajar and still read "closed".

**Fix:** Move the contact to the top of the frame, near the latch side.

### Using only a bolt contact

A bolt contact reports "open" whenever someone shuts the door without locking it. Your automation then sees an open door that is actually closed.

**Fix:** Use a reed for closed or open, and the bolt contact only for locked.

## How professionals do it

The same ideas show up in every system; only the input changes.

| Goal | DIY approach | KNX / smart building | Access control / hotel GRMS |
| --- | --- | --- | --- |
| Door open or closed | Battery sensor hidden in the door edge | Recessed reed in the frame to a binary input or push-button interface | Door position switch on its own controller input |
| Door locked | Smart lock app status | Bolt contact behind the strike plate on a second channel | Latch or lock monitoring switch in the lockset |
| Power in the leaf | Avoided | Concealed energy hinge or cable transfer | Power transfer hinge to an electrified lock |
| Fault detection | Low battery alert | Circuit closed when door shut, so a cut cable reads open | Supervised loop with end-of-line resistor |

## Checklist before the door goes in

- [ ] Reed in the frame, magnet in the leaf, no cable in the leaf
- [ ] Contact at the top of the frame, about 15 cm from the latch side
- [ ] Contact rated for the frame material (steel-rated if steel)
- [ ] Matching magnet, holes marked from one reference line
- [ ] Bolt contact added if "locked" matters
- [ ] Circuit closed when the door is shut, polarity set at the input
- [ ] Energy hinge on the joinery drawing if the lock needs power
- [ ] Tested with a meter before trim, filler and paint
- [ ] Fire-rated door? Get the door maker's approval and follow your local code

## The bottom line

A hidden door sensor is mostly a planning job. Decide where the reed goes, what the frame is made of and whether you need "locked" before the door is hung. Then the install takes minutes and nobody ever sees it.

I help global projects integrate automation, IoT, security and intelligent building technologies that stay simple to run and maintain. If you're planning a building where doors, lighting and security need to work together, send me a message.

## Sources

- [George Mason University: Access Control Installation Standards](https://tech.aso.gmu.edu/wp-content/uploads/George-Mason-University-Access-Control-Standards.pdf)
- [Western Washington University: Division 28 Electronic Access Control](https://fdo.wwu.edu/division-28-electronic-access-control)
- [University of Kentucky: Access Control and Door Hardware Standard](https://uky.edu/cpmd/download/file/fid/80261)
- [Honeywell / ADI: magnetic contacts product manual (MPS70WG)](https://cdn.adiglobaldistribution.us/adina/Upload_944T-WH_ProductManual.pdf)
- [Magnetic contact actuation note on centreline offset](https://static6.arrow.com/aropdfconversion/704cf469ae7a155abc369bc35f80b0de9bc0809e/doc.pdf)
- [ASSA ABLOY effeff: Flange reed contact 10382A](https://dach.assaabloy.com/at/en/produktkatalog/effeff-t479586-p100517-flange-reed-contact-10382a-6-00)
- [Gira: magnetic contact datasheet](https://katalog.gira.de/en/datenblatt.html?id=636908)
- [Jung: Magnet contact FUS 4410 WW](https://www.jung-group.com/en-DE/p/Magnet-contact/FUS-4410-WW)
- [Simonswerk: TECTUS Energy](https://simonswerk.com/product-brands/tectus/tectus-energy)
