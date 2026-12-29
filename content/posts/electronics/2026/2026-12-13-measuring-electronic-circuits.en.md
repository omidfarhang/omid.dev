---
title: "How to Measure a Circuit Without Changing the Answer"
date: 2026-12-13T17:00:18+03:30
description: "Measure voltage and current, capture button bounce on a scope and distinguish circuit faults from instrument errors."
layout: single
author_profile: true
ShowToc: true
url: 2026/12/13/measuring-electronic-circuits/
shortlink: https://g.omid.dev/KXgSxSn
categories:
  - Electronics
tags:
  - Hardware
  - Troubleshooting
series:
  id: practical-electronics
  title: "Practical Electronics"
  order: 3
  label: "Measurement"
  role: part
seeAlso:
  - /2026/12/03/home-electronics-bench/
  - /2026/12/10/schematics-and-datasheets/
  - /2026/12/17/soldering-and-rework/
---

“The meter says 2.80 volts.” Across the battery, that would be surprisingly low for three fresh alkaline cells. Across the resistor in our red light, it's close to the prediction. A reading needs two addresses and a description of what the circuit was doing.

You can work through the first half with the [starter meter and lamp](/2026/12/03/home-electronics-bench/#the-first-circuit). The direct current measurement is optional. The second half is a set of independent bench exercises; start with the instrument you have access to. Return the circuit to its original wiring between exercises.

## Prepare the circuit and the meter

Use the [four-node breadboard layout](/2026/12/10/schematics-and-datasheets/): three alkaline AA cells in series, positive P through switch S1 to A, 1.5 kΩ resistor R1 from A to B, then the WP7113LID red LED from B to pack negative (0 V), cathode at 0 V. With the pack disconnected, check the resistor value, polarity and row assignments. Make sure no wire bypasses R1.

Inspect the leads. Put black in **COM**, red in **V/Ω**. Select DC volts (V with a solid line over a dashed one). On a manual meter choose the next range above 5 V, often 20 V. Leave the current sockets empty. [Fluke's DC voltage guide](https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-measure-dc-voltage-with-a-digital-multimeter) shows the connections.

A voltmeter goes across two points. An ammeter has a low-resistance path and goes in series, which requires opening the circuit. **Never put a meter set up for current across the pack.** We'll get current from a voltage instead. Use resistance, continuity and diode modes only with the pack disconnected.

### A one-minute check that prevents a wasted afternoon

Before trusting a zero reading, try the meter on a known working cell. If the result is implausible, check the probe sockets, range, battery indicator and any HOLD annunciator on the display. Repeat the check after an unexpected result. It's possible to spend half an hour tracing a voltage that never reaches the instrument because a clip has detached inside its boot.

Write each voltage as **red point minus black point**. An isolated handheld meter displays that difference even when neither probe is on pack negative. Suppose A is at 4.50 V and B at 1.70 V relative to 0 V. Red on A and black on B should give +2.80 V. Reverse the probes and the display should read −2.80 V. A minus sign by itself is no evidence of a fault.

### Three jobs for an unpowered meter

Remove the holder connection entirely. If you built the separate timing circuit in [Part 2](/2026/12/06/electronic-components-in-context/), discharge its capacitor through its resistor and verify near-zero voltage before resistance tests. These instructions apply to the small practice circuits only.

**Continuity** answers a narrow question: is the resistance below this meter's audible threshold? Touch the tips together to hear the normal response. Check a jumper from metal end to metal end, then from the adjacent connected holes after fitting it. A working jumper and a bad breadboard contact can pass the first test and fail the second.

**Resistance** tells you more about the path. Measure the shorted leads first. If they show 0.3 Ω, a reading of 0.4 Ω on a switch leaves only about 0.1 Ω above that baseline. Probe pressure and contact oxidation can account for a difference of that size. A two-wire handheld meter is a poor judge of milliohms. For this switch, check voltage loss while the lamp operates.

**Diode mode** sources a small test current and reports a voltage. Test the loose LED both ways. Separate a display of OL, meaning outside the meter's measurement capability in this setup, from 0.000 V, a very small drop. If you see the latter both ways, separate the tips and verify the indication changes. You may be measuring the metal of your own clips.

Return the selector to DC volts before reconnecting the battery. With a manual meter, announce the range to yourself along with the units. Reading “1.50” from a photograph of the display is frustrating when the range selector was cropped out.

## Make a record while the light works

Open S1, insert the cells according to the holder markings and connect the pack. Secure black to 0 V. Touch red to P without spanning nearby contacts. A minus sign means red is at the lower potential. Check lead colors and cell orientation before continuing. If the pack is outside the 3.6–5.0 V range chosen for this project, stop and check it.

Record P, then close S1. If the LED stays dark, switch off, disconnect and check the layout before [diagnosing it](/2026/12/24/diagnose-a-dark-led/). Otherwise take these readings. The last column is an **illustrative calculation**, not a set of bench measurements.

| S1 | Red | Black | Question | Example |
|---|---|---|---|---:|
| Open | P | 0 V | Pack at rest? | 4.52 V |
| Closed | P | 0 V | Pack supplying current? | 4.50 V |
| Closed | A | 0 V | Supply reaching R1? | 4.50 V |
| Closed | B | 0 V | LED forward voltage? | 1.70 V |
| Closed | A | B | Drop across R1? | 2.80 V |
| Closed | P | A | Drop across S1? | 0.00 V |

Switch off before repositioning clips. Restore the indicated state to read. A displayed zero means the meter can't resolve a drop here. It doesn't prove the switch has zero resistance.

Add the three component drops: 0.00 + 2.80 + 1.70 = 4.50 V. Compare with the **loaded** pack reading. This is Kirchhoff's voltage law applied to one loop. If the figures disagree appreciably, check the probe order and whether the circuit changed between readings.

Divide the resistor drop in volts by resistance in kilohms to get milliamperes: 2.80 ÷ 1.50 ≈ **1.87 mA**. Use your measured resistance if available. This works because there's only one intended current path.

## Measure current without losing track of the circuit

A resistor already in the branch makes a useful current sensor. You know its resistance and can measure the voltage it develops while the circuit operates. This is often easier than opening the branch. The important phrase is *in the branch*. A second lamp sharing the same supply changes what a reading near the battery means.

~~~text
             ┌──[ R1 ]── D1 ───┐
Pack + ── X ─┤                 ├── 0 V
             └──[ R2 ]── D2 ───┘
~~~

If the first drop is 2.8 V across 1.5 kΩ and the second is 2.7 V across 3.3 kΩ, the currents are about 1.87 mA and 0.82 mA. A meter inserted at X would see their sum, about 2.69 mA, assuming negligible disturbance. A measurement across R1 alone can't tell you what D2 draws.

### Optional: put a fused meter in series

Do this only with the single battery lamp, a meter whose manual documents a suitable fused DC milliampere input, and leads you can secure. Skip it if any of those conditions are missing. Keep R1 in the circuit throughout.

1. Unplug the pack. Open the link between S1 and R1. Leave the switch open.
2. Keeping black in COM, move red to the correct fused input. Select a DC current range comfortably above the calculated maximum of about 3.51 mA, for example 20 mA if available. Verify the socket and range in the manual.
3. Connect red to the switch end of the gap and black to the resistor end. Trace the loop: pack, switch, meter, resistor, LED, return. Check that neither probe can slip.
4. Connect the pack, close S1 briefly and record the reading. If the light stays dark, disconnect before investigating. Don't move the leads around looking for a voltage in this configuration.
5. Open S1 and remove the pack. **Move red back to V/Ω and select DC volts immediately.** Remove the meter from the circuit and restore the link.

An ammeter measures the drop across an internal sensing resistor. That resistor, the fuse and the leads consume some of the available voltage, called the burden voltage. A difference between the two current estimates doesn't automatically mean the meter is inaccurate. You've changed the circuit.

For example, imagine 100 mV of extra drop. Holding the LED voltage fixed for a rough check, that's 0.100 V ÷ 1.5 kΩ ≈ 0.067 mA less current. The range with the most digits can have a larger burden than the next range up. Check the instrument specification if the change matters.

## Lab: find a loss that continuity misses

Leave the meter in DC voltage mode. With the pack removed, add a 220 Ω resistor between the pack positive lead and the switch input. Keep the original 1.5 kΩ resistor. Label the upstream point P and the new point just after the 220 Ω resistor F. This is a controlled way to imitate unwanted series resistance, without damaging a contact.

With S1 open, very little current flows. A measurement from P to F should be close to zero. Close S1 and measure P to F again. The additional resistor now carries the lamp current. Using 4.5 V and an estimated 1.7 V LED drop, expect 2.8 V ÷ 1.72 kΩ ≈ 1.63 mA. That gives about **0.36 V** across the extra resistor. The light may still look quite ordinary.

Measure across R1. Divide that drop by 1.5 kΩ and compare with the P–F drop divided by 0.22 kΩ. The answers should agree within the limits of the resistors and meter. If the calculated currents differ greatly, check whether you measured A to B or A to 0 V.

Remove the pack and restore the original wiring. In a real repair you'd use the same technique across one connector, switch or length of cable at a time. The load has to be operating for a series resistance to reveal itself as a voltage loss.

## How many digits deserve your trust?

Resolution is the smallest displayed step. Precision describes agreement among repeated measurements. Accuracy describes agreement with the true value. A meter can repeat the same wrong number all afternoon.

Suppose a meter manual specifies ±(0.5% of reading + 2 counts) on a range with 0.01 V steps. At 2.80 V that gives 0.014 V plus 0.02 V, or ±0.034 V under the specified conditions. This is a hypothetical specification. Look up your own range and its conditions.

If R1 is known only to ±5%, combine the low voltage with the high resistance and vice versa. The resulting bounds are 2.766 ÷ 1.575 ≈ 1.76 mA and 2.834 ÷ 1.425 ≈ 1.99 mA. Reporting 1.866667 mA hides more than it reveals. These are endpoint estimates, not a statistical confidence interval.

### When the probe becomes a component

Imagine two 10 MΩ resistors in series across 4.5 V. The midpoint should sit at 2.25 V. A meter with 10 MΩ input resistance connected from midpoint to return sits in parallel with the lower resistor. Two equal parallel resistances give half the value, so the lower arm becomes 5 MΩ. The meter now sees 4.5 × 5 ÷ (10 + 5) = **1.5 V**.

The meter can be accurate and still disturb the circuit. Its effect across 1.5 kΩ is much smaller. That's one reason to start with this lamp.

## When the meter misses the event

A flicker can come and go between display updates. An oscilloscope draws voltage against time. On this standalone battery circuit, remove other external connections, use a compensated 10× probe with the channel set to match, and connect its ground clip only to 0 V. Probe A with DC coupling. Start around 1 V per division and 1 ms per division. Trigger on a falling edge near half the pack voltage to catch a switch opening. Adjust the time scale to see whether the edge repeats.

On a conventional bench scope, ground clips usually share protective earth. Putting a second clip on B can short the LED to return. Never lift protective earth. Read [Tektronix's probe primer](https://www.tek.com/en/documents/whitepaper/abcs-of-probes-primer) before adding equipment.

| If you need to… | Instrument and first decision |
|---|---|
| Repeat a test at a fixed supply voltage | Disconnect the cells entirely. With bench output off, set 4.5 V and a 5 mA limit if the supply supports it accurately. Check polarity before enabling. If it enters current limit, switch off and investigate. |
| Apply a repeatable signal | A function generator can drive a suitable test input. Verify amplitude, offset and load setting on the scope first; an assumed 50 Ω load can mislead you on a high-impedance input. |
| Compare a passive part to its specification | An LCR meter measures inductance, capacitance or resistance. Match test frequency and fixture compensation to the specification. Use isolated, discharged parts. |
| Check capacitor losses | An ESR meter estimates equivalent series resistance. Parallel capacitors can mask a bad one. Compare like parts at the same frequency. |
| Check a sequence of digital states | A logic analyzer timestamps threshold crossings. Verify input limits, logic threshold, shared reference and sampling rate. Use a scope if the voltage shape matters. |

### Start with a signal you already know

A probe marked 10× divides the voltage before it reaches the scope. Make sure the scope knows the setting or the displayed voltage may be wrong by a factor of ten. A passive probe also contains an adjustable compensation network. Connect it to the scope's own probe-check output and its designated reference as described in the instrument manual. Use the high-impedance input setting intended for the probe.

Look at the square wave. If each step rounds off slowly before reaching the plateau, the probe may be undercompensated. A pronounced spike before the plateau can mean overcompensation. Adjust the probe's compensation trimmer with the supplied tool until the top is flat, following the manufacturer's instructions. Check each channel you intend to use. Don't adjust internal scope calibration controls.

Read the grid manually once. A wave spanning three vertical divisions at 1 V per division is 3 V peak to peak. One full cycle spanning five horizontal divisions at 200 µs per division takes 1 ms. Frequency is one divided by period, so that's 1,000 cycles per second, or 1 kHz. These are example settings. Use the values printed by your scope's reference output.

### Capture one press of a button

The [button circuit in Part 3](/2026/12/10/schematics-and-datasheets/) makes a better source of clear switching edges than the lamp alone. Build it separately using a 10 kΩ resistor from P to KEY and a normally open pushbutton from KEY to 0 V. No chip is needed. Check the button contacts with the cells out. Power only from the isolated AA pack. Ground the probe at 0 V and put its tip at KEY.

Set the display so 0 V and the full battery voltage fit. Use DC coupling, which preserves the steady level. AC coupling can make a sustained change look like a pulse that drifts back to the baseline. Check that KEY is high when released and low when held. If it never changes, diagnose the switch with the meter before adjusting the trigger.

Choose a falling edge on the connected channel, with the trigger level between the two states. Place the trigger marker about a quarter of the way across the screen to leave some history. Arm a single acquisition, then press the button. If nothing appears, verify the event crosses the chosen level in the chosen direction.

~~~text
Illustrative contact bounce, time runs to the right

High ─────────┐  ┌─┐     ┌┐
              │  │ │     ││
Low           └──┘ └─────┘└────────────
              ↑           ↑
          first fall   settles low
~~~

Count the downward crossings. A circuit counting each falling edge could register three presses here. Measure the time from the first fall to the last transition. If you see just one edge, change the time scale and capture several presses. A clean trace on one press doesn't establish a worst-case bounce time.

If a spike changes dramatically when you shorten the probe ground lead, investigate pickup in the measurement loop. Long leads can act as antennas. To compare two points on this same battery circuit, put both channel ground clips at 0 V, one tip at each point and use channel subtraction for their difference. The inputs still have to stay within their individual limits.

## Using a bench supply as a diagnostic tool

A supply display shows what the source is doing. A meter on the board shows what the load actually receives. Use both if a circuit resets unexpectedly. Start with the pack physically removed, output disabled and the leads disconnected from the project. Follow the supply's own procedure for setting the limit. Don't improvise by shorting the terminals.

For a supply capable of accurate low-current regulation, try a 1.5 kΩ, ¼ W resistor **alone** at 4.5 V with a 5 mA limit. Its nominal current is 3 mA. The supply should be in constant-voltage mode. If its display only resolves 0.01 A, a display of 0.00 A is plausible. Measure the resistor voltage instead.

Disable the output. If the instrument supports it, lower the limit to 2 mA and enable it again. A supply that regulates in constant-current mode should settle near 3 V because 0.002 A × 1,500 Ω = 3 V. A supply with cutoff protection may switch off instead. Observe the status indicator. Disable the output, restore the intended settings and disconnect.

You now have two explanations for a low rail: the source itself may have reduced its voltage, or the voltage may have been lost on the way to the board. Measure at the terminals and at the load in the same operating state. Those readings separate the two possibilities.

## A first signal-generator exercise

Keep the battery, computer and project disconnected. Connect a generator to a scope using the instruments' intended grounded bench arrangement. Set the generator's load setting to high impedance for a high-impedance scope input. Start with the generator output off, a 1 kHz sine wave, 1 V peak to peak and zero DC offset. Verify the scope input settings and ratings, then enable the output.

At 200 µs per division you should see about five divisions per cycle. The peaks should be about 0.5 V above and below zero. A generator configured to quote its amplitude into a 50 Ω termination may deliver roughly twice the displayed amplitude to a high-impedance input. If the size is wrong, check the load setting and probe factor before suspecting the generator.

Change to a square wave and look at the slopes. Set duty cycle to 25% if available. At 1 kHz, one complete cycle lasts 1 ms and the high interval should last about 250 µs. Check with time cursors. Disable the output afterward. A signal centered on zero would swing negative, so don't transfer those settings directly to a single-supply logic input.

## Decide whether a digital trace is telling the whole story

A logic analyzer reduces each sampled voltage to a state using its input threshold. It can show that an edge occurred but can hide an input lingering near the threshold. If you borrow one, check the absolute input rating before connecting it to the button circuit. A device intended for 3.3 V signals may be damaged by the pack. Check the computer's ground path too.

For a paper example, suppose you need to see pulses as short as 10 µs. At 100,000 samples per second the samples themselves are 10 µs apart. You may get only one point in a pulse, a poor basis for measuring its width. At one million samples per second you get about ten. Check the actual rate with all required channels active and leave enough memory for the waiting time.

A protocol decoder can turn a row of edges into bytes. Save the raw capture before changing decoder settings. If two channels appear to carry nonsense, verify the clock and data assignments, voltage levels and sampling edge. A decoder reporting an error may be faithfully describing a badly configured capture.

### Where to put the probe on a crowded board

Return to the [3.3 V sensor drawing](/2026/12/10/schematics-and-datasheets/#read-a-sensor-board-from-the-connector-in). You can work through the readings on paper. For a real module, use its documented compatible controller and supply. Leave the lamp battery disconnected. Check instrument input limits and shared grounds, including the path through a USB-connected computer.

Secure the unpowered board on an insulating support. A clip on an exposed header or a wire fitted to a test pad gives you somewhere to connect without balancing a sharp tip between adjacent pins. Attach the return first. Look from the side to make sure the hook hasn't caught the next pin too. If the only access is under a chip, use the drawing to find another point on that net.

Here's a useful sequence for the first few seconds of a capture:

1. Check the local supply against board return. A missing 3.3 V rail makes the signal readings hard to interpret.
2. Look at SDA and SCL while the controller is idle. With the pull-ups present and both lines released, expect both near 3.3 V.
3. Capture a request. A falling SDA while SCL remains high marks a start. Count nine clock pulses for the address byte and its acknowledgment. For this example the controller sends the first eight bits and releases SDA for the ninth. A responding sensor pulls SDA low during that ninth high clock period.

A meter reading of 2 V on SDA during traffic could be an average of perfectly healthy lows and highs. A logic analyzer might decode the address but leave you wondering why some transfers fail. Zoom in on one rising edge with the scope. The downward edge may be steep while the upward edge curves gently as a resistor charges the wiring and input capacitance. A probe adds capacitance of its own. If attaching it makes a marginal bus fail, record that observation before changing parts.

For a first measurement, use the time between 30% and 70% of the rail on the rising edge. On 3.3 V that's about 0.99 V to 2.31 V. Many scopes default to 10% and 90%. Check those settings before comparing with [the design calculation](/2026/12/20/design-a-battery-indicator-light/#choosing-the-two-resistors-on-the-sensor-board).

## Compare two capacitors fairly

Take two loose, discharged capacitors of the same type and nominal value. If the LCR meter offers fixture correction, perform its open and short procedures with the actual test leads in place as the manual specifies. Keep the same frequency, test level and series or parallel equivalent model for both parts. For a small capacitor, the fixture itself can contribute an appreciable fraction of the measured capacitance.

Record the capacitance and loss measurements with the frequency. A capacitor's ESR at one frequency and its specified impedance at another are different quantities. Don't condemn a part by comparing the two numbers directly. A handheld meter's small test signal also won't reproduce every effect of DC operating voltage.

### Leave an observation another person could repeat

Instead of “switch bad,” write something like “S1 closed, light connected, red P, black A, DC volts: 0.36 V; same pair with S1 still closed and load disconnected: near zero.” In the added-resistor exercise that evidence includes the whole P-to-A path. Move the red probe to F before blaming S1. A measurement can be correct and the diagnosis one connection too broad.

Save your table with a photo and the actual resistor value. The [repair lesson](/2026/12/24/diagnose-a-dark-led/) starts with that record. Disconnect the pack before moving a single wire.
