---
title: "Soldering and Desoldering: Make a Joint You Can Test"
date: 2026-12-17T09:22:10+03:30
description: "Choose solder and flux, practice through-hole and surface-mount joints, remove parts and verify a repaired track."
layout: single
author_profile: true
ShowToc: true
url: 2026/12/17/soldering-and-rework/
shortlink: https://g.omid.dev/IUcqf3Z
categories:
  - Electronics
tags:
  - Hardware
  - Electronics Repair
series:
  id: practical-electronics
  title: "Practical Electronics"
  order: 4
  label: "Soldering and rework"
  role: part
seeAlso:
  - /2026/12/03/home-electronics-bench/
  - /2026/12/13/measuring-electronic-circuits/
  - /2026/12/20/design-a-battery-indicator-light/
---

A bead of solder can sit neatly around a resistor lead without ever joining the copper underneath. Viewed from above it looks convincing. Tilt the board under a lamp and you may see a sharp boundary where the bead rests on the pad.

The skill to practice is getting molten solder to spread over **both** surfaces. That's called wetting. You'll make two joints, check them, then undo your work on purpose.

## Set up a board you can afford to lose

Use a new piece of stripboard, a 1.5 kΩ resistor and a 3.3 kΩ replacement. Stripboard has parallel copper tracks on the underside. Choose two separate tracks, with unused tracks between them, and mark a spare hole on each as a test point. Verify continuity along each track and isolation between them using the [meter setup](/2026/12/13/measuring-electronic-circuits/). Measure the loose resistors too.

~~~text
Copper side, before soldering

test X  o──o──o──●──o    first lead
        o──o──o──o──o    unused strip
        o──o──o──o──o    unused strip
        o──o──o──o──o    unused strip
test Y  o──o──o──●──o    second lead
~~~

The resistor body will span the tracks on the other side. Choose a spacing that fits without straining the leads. No batteries or power supply are needed. Keep the solderless breadboard away from the iron.

### Heat, fumes and materials

Clamp the board over a heat-resistant surface. Wear eye protection. Put the iron stand within easy reach on the side of your dominant hand. Route the cable so it can't drag the iron across the bench.

Start local fume extraction and check airflow before heating solder. Rosin flux fumes can cause occupational asthma. A desk fan can blow them toward someone else. Keep your head out of the plume and follow the [HSE guidance on soldering](https://www.hse.gov.uk/asthma/solderers.htm). If you can't capture the fumes, do the exercise at an equipped bench.

Use electronics-grade flux-cored solder. Flux helps remove surface oxides so the alloy can wet the metal. Plumbing acid flux can corrode a circuit. A lead-free tin-silver-copper alloy generally needs more heat than traditional tin-lead solder. Lead-free solder still produces flux fumes. Keep food away, collect waste and wash your hands thoroughly after handling solder, especially when old joints may contain lead.

Use a temperature-controlled station with a small chisel tip whose flat face can touch the lead and copper together. Start with the setting recommended for your solder and station. A fine needle tip can struggle to transfer heat even at a high setting. Fix the contact area before turning up the temperature.

## Read the label on the reel

A reel marked “0.6 mm, SAC305, flux core” answers three different questions. The diameter tells you how quickly you can feed metal into a small joint. The alloy determines how the metal melts and solidifies. The flux chemistry tells you what happens on the surface and how to deal with the residue.

For small through-hole practice, a wire diameter around 0.5 to 0.8 mm gives useful control. At the same feed length a 1 mm wire delivers four times the volume of a 0.5 mm wire, assuming the same core fraction. If the joint disappears under a ball of solder every time you move your hand, a thinner wire can be easier than trying to feed a fraction of a millimeter.

### What the melting point doesn't tell you

SAC305 contains about 3% silver and 0.5% copper, with the balance mostly tin. It melts over a small range around 217–220 °C. A traditional 63% tin, 37% lead alloy has a eutectic composition: it changes between solid and liquid at about 183 °C without a broad pasty interval. You may encounter either on old or new practice material. Use a labeled electronics wire with a documented process and keep lead-bearing waste separate.

The temperature displayed by the station is measured or controlled near its heater or tip. The joint is farther away, and the board carries heat off while you're working. Setting the display equal to the melting point leaves very little temperature difference to drive heat into the joint. At the other extreme, an excessively hot tip can exhaust the flux and oxidize before wetting occurs.

Think about two pads on the same board. One connects to a narrow signal trace; the other opens into a large copper area. The second is attached to an effective heat sink. A station with enough reserve power and a tip with a wider contact face can maintain temperature better. A larger heater rating doesn't require running the tip hotter.

### Match the flux to the cleanup you can do

| Label | What to establish before use |
|---|---|
| Rosin or activated rosin | Check how active the formulation is and whether the residue needs removal |
| No-clean | Verify the intended heating process and whether residue can remain on this particular assembly |
| Water-soluble | Read the manufacturer's wash, rinse and drying requirements before soldering anything |
| Solder paste | Check the alloy, flux, storage life and reflow instructions; the paste contains metal powder as well as flux |

The flux inside fresh wire reaches the joint as you feed it. When you remelt an old joint much of the original flux has already done its work. A little compatible fresh flux can restore flow without adding a large quantity of metal. If the surface is greasy, clean it before heating. Flux isn't a general-purpose degreaser.

Compare the product descriptions for [Kester 331](https://www.kester.com/products/product/331-flux-cored-wire) and [Kester 282](https://www.kester.com/products/product/282-flux-cored-wire). Both can arrive on a reel that looks like ordinary solder wire. The 331 uses water-soluble flux; the 282 uses mildly activated rosin. Save the label and technical sheet when you split a reel with someone.

## Check the tip before blaming your hands

A typical plated tip has a copper core to conduct heat and an iron layer protecting the working surface. The side of the shaft may deliberately repel solder. Judge the small face designed to carry solder. If the metal rolls into a ball and drops off that face, stop practicing on the board.

Follow the station's cleaning procedure. Apply fresh flux-cored wire to the working face, wipe with the specified cleaner and immediately recoat the surface. If it still won't wet, consult the maker's procedure for recovery or fit a new tip once the station is off and cool. Don't file a plated tip. A rough bright patch of exposed copper may work briefly while sacrificing the protective layer. [Hakko's illustrated guide](https://www.hakko.com/english/support/maintenance/detail.php?seq=181) shows what an oxidized working face looks like.

When pausing, leave a protective coating of solder on the tip and use the stand and sleep setting. At shutdown, clean and re-tin it as directed by the manufacturer. Leaving a bare hot tip in the stand while you search for a missing part is an easy way to start the next joint with an oxidized surface.

### Rehearse the motion while cold

With the station disconnected and cold, put the chisel against the lead and copper. Approach with the solder wire from the other side. If the heater barrel hides the hole, turn the board. You should be able to see the place where the wire touches the work.

~~~text
Side view, before feeding solder

                      resistor lead
                          │
       chisel face  ╲     │     ↙ solder wire
                     ╲    │    /
copper strip    ──────╲───┼────────────
board           ══════════╪════════════
                          │
~~~

The purpose of the thin solder film on the tip is to make a thermal bridge. The bulk of the solder should melt against the heated work. If you carry a blob from the tip to a cold lead, the flux can be spent by the time it arrives and the blob can hide a dry interface.

## Make the first joint

1. Bend the leads with pliers, leaving space at the body. Insert the resistor from the plain side. Hold it in place with a fixture so it can't shift as the solder cools.
2. Clean the hot tip using the station's recommended cleaner. Melt a thin film of fresh solder onto it. This is **tinning**. The film helps heat cross the tiny gaps between surfaces.
3. Lay the flat face against both copper and lead. Feed solder to the junction on the opposite side. When the work is hot enough, the solder will flow toward the heat.
4. Stop feeding once a small slope of solder joins lead to copper. Withdraw the wire, then the iron. Put the iron in its stand. Hold the assembly still until solid.
5. Repeat on the other lead. Once cool, restrain each offcut and trim the lead above the joint without cutting into the solder.

If solder only melts against the iron, stop and let the board cool. Check whether the tip is clean and actually touching the copper. Pressing harder risks peeling the thin copper off its backing.

### Practice a row of joints you can compare

Fit three resistors side by side across the same two strips on a **different** area of scrap board. Here you're comparing the joints visually. The resistors are in parallel, so don't use their combined resistance as the acceptance value for the single-resistor exercise.

Start with the same tip and setting each time. For the first pair concentrate on putting the broad face in contact with both surfaces. On the second pair pay attention to the point where the solder starts to spread. On the last pair concentrate on removing the wire and then the iron without disturbing the lead. Let each pair cool before moving the board.

Photograph all six from the same angle. Can you follow the outline of the lead into the solder? Is there a transition onto the copper, or does the metal seem to end at a sharp lip? Look at the opposite side before deciding a joint is finished. A misplaced lead can land in the next strip and still have the best-looking solder joint on the board.

If only the first joint after a long pause is troublesome, inspect tip condition. If every joint on one strip is difficult, look for contamination, a heavier copper connection or poor access. If the last joints are worse than the first, check the tip and whether the fixture has gradually slipped. Change one thing for the next attempt.

## Inspect with light, then with the meter

Look from two angles under magnification. You want to see where the solder meets the lead and where it thins onto the track. Some lead-free joints have a matte finish. Shine alone tells you little.

{{< figure src="/images/2026/12/through-hole-solder-joints.webp" link="/images/2026/12/through-hole-solder-joints.webp" width="1536" height="1024" alt="Four examples of through-hole soldering on green circuit boards: a smooth concave joint, a rough irregular joint, a bulbous joint with excess solder and a bridge joining adjacent pads." caption="From left to right: good-looking wetting, a suspect rough joint, excessive solder and an unwanted solder bridge." >}}

Look at how the shape changes across these four examples.

- **First:** The solder curves inward between the pad and the lead, forming a smooth fillet (the shaped surface of the joint). You can see where the solder meets both metals.
- **Second:** The uneven surface and abrupt edges deserve a closer look. Inadequate heating, contamination or movement during cooling can produce defective joints. Roughness alone cannot tell you exactly which happened.
- **Third:** A large convex blob hides the interfaces you want to inspect. Even if the joint conducts, remove unnecessary solder so you can judge how well it has wetted the pad and lead.
- **Fourth:** Solder spans two adjacent pads. If the pads belong to different electrical connections, the bridge creates an unintended path. Remove it on the unpowered board and verify isolation afterward.

These are visual inspection examples. You cannot establish complete wetting inside a plated hole or certify workmanship against an assembly standard from this view alone.

| Observation | Likely problem | Next move |
|---|---|---|
| Round bead on the lead, bare copper below | Copper didn't wet | Clean, apply compatible flux and heat both surfaces |
| Ring or crack around the lead | Movement or stress | Secure the part and reflow with flux |
| Solder reaches the neighboring track | Unwanted bridge | Remove excess with braid and retest isolation |
| Copper moves with the lead | Lifted track | Stop heating; use a fresh area for practice |

Compare your work with [Adafruit's photographs of soldering faults](https://learn.adafruit.com/adafruit-guide-excellent-soldering/common-problems).

Measure resistance between **X and Y**, away from both joints. You should get approximately the loose resistor reading. Touching both resistor leads directly could bypass the very joints you're testing. Check each used strip against its unused neighbor for accidental connections. A continuity beep across a 1.5 kΩ resistor is not the goal.

## Remove the resistor without pulling up copper

Before touching braid or a pump, switch on extraction, put your glasses back on and secure the board. A spring pump removes a pool of molten solder quickly. Desoldering braid, also called wick, draws liquid solder into fine copper strands and is useful for a thin film or a bridge.

Prime the pump away from the board. Melt one joint, bring the heat-rated nozzle close and trigger it without striking the track. Let the board cool between attempts. For residue, lay fresh fluxed braid on the joint, place the iron on top and watch the solder travel into the braid. Lift iron and braid together while the solder is molten. Hold the braid by its dispenser or tweezers; copper carries heat along its length.

If the braid sticks, reheat it before lifting. If a lead resists, solder still holds it. For a disposable resistor, cut the leads near the body while cold and restrained, then remove each stub separately with tweezers while its joint is molten. Never pry against a pad.

Check that X and Y are now isolated and each track still conducts to its hole. Fit the 3.3 kΩ replacement. A reading near 3.3 kΩ between the distant points, with adjacent tracks still isolated, verifies the change.

## What changes with surface mount?

On a separate practice board, try a large two-terminal surface-mount resistor such as an imperial 1206. Lightly tin one pad. Hold the part flat with tweezers, remelt that pad and slide the end into place. Let it set, solder the other end, then inspect and touch up the first. If one end rises, reheat the anchored end and realign without forcing it.

Hot air can heat several pads together, but airflow can displace small parts and heat can damage connectors. Use a practice assembly with a known thermal profile, suitable nozzle and measured board temperature before attempting multi-pin removal. The station display doesn't tell you the temperature under the package. Keep batteries and heat-sensitive assemblies away from rework.

### A surface-mount sequence you can inspect

Use a board made for the package, with two exposed pads. The imperial size 1206 refers to a body roughly 0.12 by 0.06 inches. A listing that uses metric size codes can describe a different part with the same digits. Check dimensions before buying the practice board.

Look down on the part. You want some visible copper beyond both metal ends and enough overlap for each end to make a joint. A heavily tinned first pad can leave one end riding high. If it rocks, don't try to force the second end down with solder. Remove the part without twisting, level the excess with flux and wick, and start again.

After both ends have cooled, inspect from the side. A raised end is easy to miss from above. Then check resistance between distant points on the two tracks. If the pad itself hides underneath a package, think about how you would verify the connection before installing it. That's one reason [a good first PCB](/2026/12/20/design-a-battery-indicator-light/) includes accessible test points.

### A practice board that can catch a bad joint

A loose 4.7 kΩ chip resistor can teach you more than a whole row of finished joints if you give yourself two places to test it. Choose a 1206 practice footprint with a separate accessible hole or test point connected to each pad. Check the bare board first. Some training boards connect several footprints into a chain, so find a pair you can measure independently.

~~~text
 X ───── [pad]   gap   [pad] ───── Y
              └─ 472 ─┘
~~~

Before soldering, verify continuity from X to its pad and Y to the other. X to Y should be open. Fit the [4.7 kΩ practice part](/2026/12/03/home-electronics-bench/#a-tray-for-parts-that-disappear-when-you-breathe). Once cool, measure from X to Y on the resistance range. A continuity beeper will usually stay silent for a good 4.7 kΩ joint pair.

Suppose X to Y reads open, but touching the two metal ends directly gives 4.7 kΩ. Leave one probe at X and touch the other to the nearest metal end of the resistor. Repeat from Y. These two short measurements tell you which connection to inspect. If pressing the tip down makes the fault vanish, ease off and look again under magnification.

A chip that starts to stand on one end as solder melts is sometimes called a **tombstone**. Surface tension can pull one end up when the two ends wet unevenly. Let it cool. On the next attempt use less solder on the first pad, check that both ends overlap copper and keep the body flat while the first joint sets. On a production board, compare the two pad sizes and how much copper each feeds before blaming the operator.

Now imagine replacing C1 on the sensor module. A ceramic capacitor can look very much like the practice resistor, but a resistance reading across its ends won't verify 100 nF. Check the packet before fitting it, support the board so it doesn't bend, inspect both ends and check for an unintended supply short. A voltage check across C1 later confirms that the rail is present. Even a missing capacitor can pass that last test.

### Choose the removal method by what needs to survive

| Situation | First choice | Reason to stop |
|---|---|---|
| One disposable through-hole resistor | Cut the body free while cold and remove the stubs separately | The pad starts moving or the stub still needs force |
| One hole full of solder | Pump for the bulk, braid for the surface | The solder inside the hole stays solid while the outside flows |
| Two nearby pads joined by excess solder | Flux and a small piece of clean braid | The braid sticks or begins to pull copper |
| Small two-ended chip component | Heated tweezers if available, or a suitable controlled rework process | One end is still anchored |
| Many closely spaced leads or an exposed pad underneath | Practice a documented process on a suitable training board first | You can't monitor the heat or inspect the resulting joints |

On stripboard you can generally see the entire copper connection. A plated through-hole has a copper sleeve, called a barrel, joining layers. Solder can remain halfway down it after the surface looks clear. Pulling a connector with one pin still attached can tear out the sleeve. The neighboring copper may hide the damage until you try to use the board.

### Why copying a hot-air temperature rarely works

The setting on a hot-air station describes air in a particular heating system. Nozzle size, distance, airflow, copper area and nearby components all affect the temperature at the joint. Increasing airflow can send a neighboring resistor across the bench before the target part moves.

For a first supervised exercise, use a bare practice assembly with no battery, plastic connectors or heat-sensitive accessories. Identify the component's permitted thermal exposure and the alloy's melting range. Use a temperature sensor at the work, secure the board and follow the equipment's setup and cooldown instructions. Watch the neighboring parts as well as the target. A part that still resists lifting isn't ready to move. Stop if you can't establish what is being heated. Don't attempt hidden-joint packages on a board you need.

## A repair exercise: route around a broken strip

Take a separate unpowered piece of scrap stripboard. Find a strip with an existing break, or use two separate strips to represent opposite ends of a broken path. Mark a sound hole on each side L and R. Verify they are open to each other and record which neighboring tracks must stay isolated. For this exercise the intended circuit is simply a connection between L and R.

~~~text
             insulated jumper
           ┌─────────────────┐
L ──o──o───●──o   gap   o──o─●──o── R
    o──o───o──o─────────o──o─o──o     adjacent strip
~~~

Cut a short insulated solid wire that reaches the two sound holes without tension. Form the bends before fitting it. Strip only enough to pass through each hole and make a joint, leaving insulation across the span. Fit the wire from the component side, solder both ends and inspect as before. The copper on either side should support the joint without depending on a loose pad.

Check from L to R, then from each end to the nearby independent strip. The first should behave like a short jumper. The second pair of tests should stay open. If all three beep, the repair created another fault. If only the wire ends beep together, investigate the connection between each wire and its track.

On an actual board, first establish from the drawing that the two ends belong to the same net. A deliberate gap can provide isolation or select a product variant. This small-signal exercise doesn't apply to fuses, safety gaps, high-current tracks or unknown internal layers.

### Prevent the next break

A flexible wire soldered directly to a pad becomes stiff where solder has wicked into the strands. Repeated bending concentrates just beyond that point. Secure the insulated section to the board or enclosure with a proper anchor, leaving a relaxed curve to the connection. A cable tie through suitable mounting holes can keep a pull on the cable from reaching the joint. Don't rely on a larger solder blob for mechanical strength.

## Finish the work and prove the result

Switch off the station and let everything cool. Follow the flux manufacturer's cleaning instructions; some residues require removal. Keep flammable cleaners away from heat, check material compatibility and let the board dry completely. Inspect once more for stray clippings. The same distant-point test will help when you [trace a fault on a board](/2026/12/24/diagnose-a-dark-led/).
