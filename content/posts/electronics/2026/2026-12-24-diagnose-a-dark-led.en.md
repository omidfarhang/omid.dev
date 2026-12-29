---
title: "Electronic Troubleshooting: From a Dark LED to an Intermittent Board"
date: 2026-12-24T01:20:16+03:30
description: "Work through eight fault cases, from a dark LED and broken return to a board that resets under load. Learn how to verify a repair."
layout: single
author_profile: true
ShowToc: true
url: 2026/12/24/diagnose-a-dark-led/
shortlink: https://g.omid.dev/Hq1HPZm
categories:
  - Electronics
tags:
  - Electronics Repair
  - Troubleshooting
series:
  id: practical-electronics
  title: "Practical Electronics"
  order: 6
  label: "Troubleshooting"
  role: part
seeAlso:
  - /2026/12/03/home-electronics-bench/
  - /2026/12/20/design-a-battery-indicator-light/
---

The switch clicks. The LED stays dark. You fit a new LED and the light comes back. Did the old LED fail?

Possibly. You also moved two leads, disturbed the board and pressed on the battery connector. If a loose contact was the cause, the fault may return the next time you pick up the box.

Let's keep those clues intact long enough to learn something.

Use the first three cases with your lamp, then try the shared return, button and voltage divider on separate areas of the board. The reset and enclosure cases are diagnostic walkthroughs. For each, cover the explanation after the first set of readings and choose the next two probe points. The useful skill is being able to say what each possible result would rule out.

## Define a small, safe search area

Begin with the [three-AA indicator](/2026/12/20/design-a-battery-indicator-light/). The following cases use calculated or illustrative readings. Don't reproduce faults by shorting wires, heating parts or opening other equipment.

~~~text
P (+) ── S1 ── A ── R1 (1.5 kΩ) ── B ── D1 ── 0 V (−)
                                        anode → cathode
~~~

Take a photo before moving anything. Record whether the light is always dark, dim, or intermittent. Was it ever working in this configuration? On a new build, compare each row with the [connection table](/2026/12/10/schematics-and-datasheets/). On a previously working board, start with what moved or changed.

Disconnect the pack for inspection. Check cell direction, the LED cathode, the resistor bands and whether a jumper stops one row short. Look for metal scraps and unintended connections across R1. Stop if you find heat damage, leaking cells or a possible short. Resolve those before applying power.

For voltage checks use black in COM and red in V/Ω on DC volts. Reconnect only after inspection. Close S1. Start with black at pack negative. Compare with the [working readings](/2026/12/13/measuring-electronic-circuits/), taken under the same conditions.

## Turn a complaint into a test

“The light is unreliable” could describe at least four different failures. It sometimes fails to start. It always starts but gradually fades. It goes out when the lid closes. Or the light stays on but a separate function stops responding. Each complaint suggests a different first observation.

Write one sentence that somebody else could reproduce: “With S1 closed and the tray resting flat, the light goes out when the battery cable is lifted at the plug.” Keep the words *bad plug* out of the sentence until you have evidence. Lifting the cable can move a breadboard, a battery spring and several jumpers at once.

| First observation | Two credible causes | A test that separates them |
|---|---|---|
| Dark since assembly | Wrong row or reversed LED | Trace the return independently of the diode, then check its orientation |
| Dims when another branch operates | Weak supply or shared return loss | Compare the voltage directly at the holder with the voltage at the board |
| Starts only when pressed | Damaged conductor or conductive pressure on a joint | Support the board, then move only the disconnected cable while checking continuity |
| Works on the bench but fails in the case | Strained harness or misplaced mounting hardware | Inspect the unpowered assembly at each stage of fitting the lid |

### Change one thing, and keep a way back

Before unplugging a multiwire connector, photograph the latch and mark its orientation. Put loose screws in groups by location. The long screw from one corner can reach a track when fitted in a shallow hole elsewhere. Keep removed parts until the replacement has passed the original test.

For an intermittent problem, document the undisturbed state before reseating anything. A connector wiped clean by unplugging and reinserting it can work for days. That improvement tells you the area deserves attention. It doesn't identify which contact failed or whether the contact will remain reliable.

### Choose a direction to trace

Start at the source when everything is dead. A missing supply can make several perfectly good parts appear faulty. Start at the output when other functions work and only one load has failed. Split the circuit near the middle when you can predict what a good midpoint should do.

On a long chain, testing halfway can eliminate several stages at once. That only works if the downstream stage isn't dragging the midpoint down. A low regulator output, for example, might mean a failed regulator or excessive demand from the next stage. Always ask what is connected to the point you're testing.

## Split the circuit at A

Measure P first. If the pack itself is low, compare it with the switch open. A pack that looks fine at rest but falls sharply under load calls for disconnection and a wiring check before trying fresh cells. A weak cell or poor holder contact can also cause that pattern. If accessible, compare the voltage at the holder output with the board input under normal load. A significant difference points to the intervening leads or connector.

If P is healthy, measure A. This single reading separates much of the supply path from the load. Now choose a test that could prove your first idea wrong.

### Case 1: P is 4.50 V and A is near zero

Measure directly from P to A, red at P. Nearly the entire pack voltage is lost across a path that should be closed. A failed switch is one possibility. So is a switch lead pushed into the wrong row.

Disconnect the pack. Isolate the switch and check continuity at its actual terminals in both positions. If the switch changes cleanly between open and closed, check each jumper end to end and then from each switch terminal to its intended board point. A good switch and a failed end-to-end path can coexist.

To practice, disconnect power on a known-good board, remove the jumper feeding S1 and keep its loose end clear. Restore power for voltage tests only. With a feed missing, A may float: it has no firm connection to a defined voltage. The meter itself can influence it. Use the disconnected continuity check to establish where the break is. Restore the jumper with power removed.

### Case 2: P, A and B all read about 4.50 V

The voltage across R1 is nearly zero. If R1 is intact and correctly connected, very little current flows. B is being pulled up through R1, yet the LED isn't conducting appreciably.

Check the path from B through the LED to return. A cathode sitting in an unused row and an internally open LED can give much the same readings. Disconnect the pack and check continuity from the cathode lead to the negative connection. If that path is good, verify orientation and test the isolated LED in diode mode against a known-good identical part.

You can model a broken return safely by moving the cathode to an empty, isolated row with power disconnected. When you restore power, the meter from B to 0 V provides a tiny return path through its own input resistance. That's why “about 4.50 V” is a better prediction than an exact equality.

### Case 3: The LED glows faintly

Suppose P is 4.50 V, A is 2.50 V and B is 1.60 V. R1 drops 0.90 V. With 1.5 kΩ that means 0.60 mA. The other **2.00 V** disappeared between P and A.

A series resistance of 2.00 V ÷ 0.00060 A ≈ 3.33 kΩ would explain the loss at that operating point. This is an equivalent resistance, not proof that the switch contains a 3.33 kΩ resistor. Measure across each contact and lead under load to find where the voltage changes.

For a controlled exercise, disconnect the pack and insert a 3.3 kΩ resistor in series between P and S1, keeping R1 in place. Use a spare row to make the junction. Predict which part will show the largest drop. Reconnect and measure each drop. The added resistor carries the same current as R1, so its drop should be about **2.2 times** R1's, even if your LED voltage differs from the example.

## Case 4: two functions fail together

Consider a battery indicator and the [remote button](/2026/12/10/schematics-and-datasheets/) on a single board. Both work until the indicator is switched on. Then the light glows weakly and the button's voltage levels shift. Replacing the button first would be an expensive way to discover a common return problem.

~~~text
holder + ── lead ── P ─┬── indicator ──┬── G ── return lead ── holder −
                       └── button ─────┘
~~~

G is the board's local return. Normally it's so close to holder negative that you draw them as one node. During fault-finding, give the two ends of the wire separate names. Use the same switch state for every measurement.

| Red | Black | Illustrative reading with the lamp on |
|---|---|---:|
| Holder + | Holder − | 4.50 V |
| Holder + | P | 0.04 V |
| G | Holder − | 0.82 V |
| P | G | 3.64 V |

The numbers account for the whole loop: 0.04 + 3.64 + 0.82 = 4.50 V. The board receives only 3.64 V. Most of the missing voltage appears along the negative lead. If you had clipped black to G for every measurement, you might have mistaken a bad return for weak batteries.

Keep black at holder negative. Follow the return path with red from the holder toward G. If the wire before a connector reads 0.02 V and the board immediately after it reads 0.81 V, about 0.79 V appears across that short section. Isolate power before inspecting the crimp, mating contact and solder joints.

A safe rehearsal uses a 1 kΩ resistor in series with the return of the original lamp. Leave the 1.5 kΩ resistor in place. Label the LED cathode G and the other side of the new resistor holder negative. At an estimated LED drop of 1.7 V, expect roughly 1.12 mA and a return loss of about 1.12 V. The result needn't match the table. The lesson is where you find the drop. Remove the extra resistor with power disconnected.

## Case 5: a button reads high forever

The button has a 10 kΩ pull-up to P, a cable to the switch and a separate return conductor. KEY should be near P with the button released and near 0 V when pressed. Suppose it stays high. Use the isolated three-AA button circuit with no external controller connected. Keep the meter's black lead on the main board return and follow the two wires out to the button while it's pressed.

| Voltage at the signal terminal of the button | Voltage at its return terminal | Next check |
|---|---|---|
| High | Low | The contact isn't joining the two terminals. Check the selected pins and the switch itself. |
| High | High | The switch may be closed but the return is broken. Check the return conductor. |
| Low | Low | If KEY on the board is still high, inspect the signal conductor between the board and the switch. |

These interpretations assume one fault, an intact pull-up and a pressed switch. A loose connector can break both wires. If the results change every time you touch a probe, secure the cable and repeat before drawing a conclusion.

Disconnect the pack and remove the cable at both ends. Test each conductor end to end, then test between the two conductors for an unintended connection. Check the loose switch on its own. This takes longer than a single beep across the assembled button but separates three possible failures.

If KEY behaves correctly at the receiving pin and a press still produces several actions, change the question. A meter showing stable high and low levels doesn't tell you how many times the signal crossed a threshold. Capture a single press using [Part 4's scope exercise](/2026/12/13/measuring-electronic-circuits/). Compare the settling time with the [debounce rule](/2026/12/20/design-a-battery-indicator-light/). Replacing a perfectly ordinary mechanical switch may simply reproduce the same bounce.

## Case 6: a healthy divider falls to the wrong voltage

A board uses two 10 kΩ resistors to produce half of 4.5 V. With the next module plugged in, the midpoint reads 1.50 V instead of 2.25 V. Both resistors have the correct color bands. Is one defective?

Look at the upper resistor. It drops 3.00 V, which means about 0.30 mA flows into the junction. The lower resistor has 1.50 V across it, so it takes about 0.15 mA. Another 0.15 mA must leave through a different path. A 1.50 V drop at 0.15 mA corresponds to **10 kΩ**.

Power down, remove the load and repeat the powered measurement on the divider by itself. If it returns to 2.25 V, the next module behaves like a significant load. That could be an accidental resistor, an intended pull-down or the normal input resistance of a device. Check the receiving circuit's documentation before declaring it damaged.

You can reproduce this case with the three resistors in [Part 6](/2026/12/20/design-a-battery-indicator-light/). The repair may belong in the design: add a suitable buffer or change the divider and recalculate current consumption. Replacing both resistors with tighter-tolerance versions won't remove the load.

## From a breadboard to a soldered connection

On a printed board, a copper track replaces a jumper. A plated hole called a via can carry the connection to another layer. Identify the two accessible ends on the drawing. With power removed, test between distant points, then narrow the gap until you find the section that fails. A probe pressed on a cracked joint can temporarily close it.

Parallel paths can fool a continuity or resistance check. If the result would change your repair decision, isolate one lead and repeat. On the [practice stripboard](/2026/12/17/soldering-and-rework/), compare the resistor leads with the far ends of the tracks. A correct value at the leads and an open circuit at the far ends directs attention to the joints and copper.

Replace one confirmed bad part at a time. Match value, tolerance, rating, polarity and physical fit. If the fault is a worn breadboard contact, move the whole node to a sound strip and mark the bad one. Replacing the LED won't fix the strip.

## Case 7: a board starts, then resets

This is a paper case for a low-voltage sensor board. Its external supply is steady at the source, a regulator supplies 3.3 V and a sensor wakes periodically. The controller restarts just as the sensor wakes. A multimeter on the regulated rail shows 3.29 V.

Two hypotheses fit. The input to the regulator may dip briefly below what it needs, or the input may remain steady while the output falls. A third possibility is that the rail stays healthy and the reset comes from a control signal or software. Decide what evidence would separate them before ordering a regulator.

On a suitable isolated test setup, a technician could capture the regulator input and output relative to the same board return, using the scope precautions in [Part 4](/2026/12/13/measuring-electronic-circuits/). In this example, suppose the input is 4.40 V at rest, drops to 3.05 V for 2 ms and recovers. The output falls to 2.85 V during the same interval. Those numbers are illustrative. Compare the dip and duration to the actual controller's reset specifications before claiming a cause.

A conventional linear regulator cannot hold 3.3 V from 3.05 V. Find out what happened upstream. If the holder stays near 4.40 V during that interval, examine the connecting path. If the holder also dips, check the source under the expected load and whether demand is excessive. If the input had stayed high throughout, you'd review output loading, enable state, current limiting and the specified capacitors.

### Isolate a branch without creating a new fault

Remove power before disconnecting a module. Read the interface drawing. A disconnected supply with signal wires still attached can allow current to enter through input protection structures. A missing module may also remove the only pull-up on a bus. Disconnect interfaces in the manner intended by the design and record what normal behavior is possible without the module.

Suppose the board stops resetting when the sensor is removed. That shows an association with sensor operation. It doesn't prove a bad sensor. A healthy sensor may be the first load large enough to expose a poor battery contact. Compare its expected peak demand with the supply budget and reproduce the original condition after the repair.

### The sensor that never answers

Now suppose the board stays powered, but the controller reports that the sensor is missing. Follow the [four-pin breakout drawing](/2026/12/10/schematics-and-datasheets/#read-a-sensor-board-from-the-connector-in). The controller sends a request, then waits for the sensor to pull SDA low on the ninth clock. Instead, SDA stays high.

Start by checking the expected address and the state of any address-select pins. Compare like with like: a seven-bit address of 0x48 appears as 0x90 on the wire for a write and 0x91 for a read, because the last bit carries the direction. A decoder that displays 0x48 may be telling you exactly the same thing as a datasheet that lists both bytes.

Next, follow the signal toward the chip. Here are three observations from a paper case:

| Observation | What it establishes | What it leaves open |
|---|---|---|
| 3.3 V across C1 during the request | The local supply rail is present | Is the sensor enabled and out of reset? |
| A clean address at J3.2 and clock at J3.3 | The request reaches the header | Do both signals reach U3? |
| Clock present beside U3, data absent there | The two ends of the data path disagree | Which section lost continuity? |

Disconnect every source, including the controller cable, and check the board is unpowered. From J3.2 to the data end of R5 you get continuity. From there to the test point just before U3 you get an open circuit. You're following copper on the **same** side of the resistor. Measuring across R5 itself would normally give no beep even on a healthy board.

Under magnification you might find a damaged track between the via and the test point. Replacing the sensor wouldn't restore that connection. If you can't reach the break or establish where the internal track runs, substitute a known-good compatible module and keep the failed one labeled for inspection.

What if the data is present at both ends, but the fault appears only after adding a long cable? Try the original short cable at the same clock rate. Compare the [rise time](/2026/12/13/measuring-electronic-circuits/#where-to-put-the-probe-on-a-crowded-board) with the [pull-up calculation](/2026/12/20/design-a-battery-indicator-light/#choosing-the-two-resistors-on-the-sensor-board). A slower clock can make the symptom disappear without telling you whether the cause was extra capacitance or a missing pull-up.

For the retest, ask for a known device identifier if the sensor provides one, then read a changing quantity under a repeatable condition. An acknowledgment proves that something answered at that address. A sensible changing reading gives you evidence that the intended device is doing its job.

## Case 8: the fault disappears on the bench

A portable lamp works with its cover off. With the cover fitted, one corner has to be pressed before the light comes on. Don't start by reheating every joint. You'd erase several clues and risk damaging a good board.

Remove the cells. Photograph the cable route and look for a sharp bend near a soldered end, a flattened section under a post or a plug that the lid can dislodge. Inspect the matching surface of the cover for witness marks. Lay the cable next to its intended channel. A wire that was short enough to pull on a terminal during assembly can look fine when relaxed.

Clip the meter to the two ends of the disconnected conductor. Secure the plugs, then gently move one short section at a time through its ordinary travel. Repeat with the cable held still and the connector supported differently. If the reading changes only when the clip itself moves, fix the test setup before drawing a conclusion.

Imagine the meter repeatedly changes from near zero to open when the wire bends just outside the crimp. Replace the affected lead or properly terminated harness, preserve the pin order and provide strain relief. After reassembly check continuity again with power removed. Only then reconnect the pack and repeat the original test with the cover fitted.

An intermittent connection may change too briefly to sound the beeper. A meter with a documented fast minimum/maximum capture or a scope watching the operating voltage can help. Check the capture interval. “No event recorded” means little if the event was shorter than the instrument can resolve.

## Decide when the board is ready for a new part

Write down the evidence against the original component and the evidence against its connections. An LED that tests the same as a good spare out of circuit but fails only in one row belongs back in the parts tray while you examine the row. A resistor that reads low in circuit but correctly with one lead lifted calls for a search for parallel paths.

When replacement is justified, match the behavior that mattered in the circuit. For a diode, check direction, forward drop and current. For a transistor, compare the actual package pinout and the specified drive conditions. For a capacitor on a regulator, check the permitted capacitance and ESR range as well as polarity and voltage. A replacement that fits can still make the circuit unstable.

After soldering, measure from the next accessible points beyond the repair, as in [the stripboard exercise](/2026/12/17/soldering-and-rework/). Verify the neighboring nets are still isolated. Inspect for a stray strand, solder bridge or clipped lead before connecting the source. If the same part fails again, stop replacing it and look for the stress that caused the first failure.

## Verify the repair under the original conditions

For the lamp exercise, restore the original 1.5 kΩ circuit. Inspect with power off, then repeat the open and closed checks. Record loaded pack voltage, resistor drop and calculated current. Compare brightness at the same distance and lighting. Repeat ten switch cycles and the ordinary movement that used to trigger the symptom.

| Repair log | Example entry |
|---|---|
| Symptom | Dark after moving the tray |
| Evidence | A and B near P; cathode had no continuity to return |
| Change | Moved cathode to the correct return strip |
| Retest | Record actual readings, successful cycles and any recurrence |

Ten successful cycles are evidence about ten trials. If you never reproduced the original symptom, record “could not reproduce” and keep the baseline. That distinction matters the next time the light goes out.

For more complex examples, read [how to approach a device that won't power up](/2024/10/14/how-to-debug-an-electronic-device-that-wont-power-up-a-step-by-step-guide-for-board-level-repair/) and [troubleshooting intermittent faults](/2026/01/01/troubleshooting-intermittent-faults-electronics/). Those articles discuss equipment beyond this battery exercise. The habit to carry forward is to write down what a measurement would mean **before** touching the probe to the board.
