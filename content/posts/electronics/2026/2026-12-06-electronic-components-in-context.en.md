---
title: "Electronic Components: How to Identify, Test and Choose Them"
date: 2026-12-06T15:13:12+03:30
description: "Read component markings, time a capacitor, build a transistor switch and decide whether a replacement part will work."
layout: single
author_profile: true
ShowToc: true
url: 2026/12/06/electronic-components-in-context/
shortlink: https://g.omid.dev/xaKsBae
categories:
  - Electronics
tags:
  - Circuit Design
  - Practical Electronics
series:
  id: practical-electronics
  title: "Practical Electronics"
  order: 1
  label: "Components"
  role: part
seeAlso:
  - /2026/12/03/home-electronics-bench/
  - /2026/12/10/schematics-and-datasheets/
---

Take a 1.5 kΩ resistor and a red light-emitting diode (LED) from the [starter kit](/2026/12/03/home-electronics-bench/). Both have two wires, called leads. You can turn the resistor around without changing the light. Turn the LED around and the light can go out. Before connecting anything, let's work out why.

Use this chapter in two passes. For the first build, read the loop, resistor and diode sections, then follow [the drawing in Part 3](/2026/12/10/schematics-and-datasheets/). Come back with the optional [parts drawer](/2026/12/03/home-electronics-bench/#a-small-parts-drawer-for-other-projects) for the timing and transistor labs. The relay and transformer examples are reading exercises. You don't need to buy either.

For any powered experiment here, use only the isolated three-AA holder. Disconnect it before moving wires. Check the board groups first and keep exposed leads apart. For voltage readings, use black in COM, red in V/Ω and the DC voltage range above 5 V. Only use resistance or diode mode with power removed and capacitors discharged.

## Follow the complete loop

~~~text
pack + → closed switch → resistor → LED → pack −
~~~

The arrows show conventional current in the external circuit. The cells complete the loop internally. Open the switch and you break the path. You can still have voltage across the pack with no current flowing through the lamp.

Voltage measures the difference in electrical potential **between** two points, in volts (V). Current measures how much charge passes **through** a point per second, in amperes (A). A milliampere (mA) is one thousandth of an ampere. In this single path, the same steady current passes through the resistor and the LED. The resistor doesn't use up some current and pass the rest along.

A resistor relates those two quantities. For a resistance R in ohms (Ω), the voltage across it is V = I × R. One kilohm (kΩ) equals 1,000 Ω. If you measure 3 V across 1,500 Ω, the current is 3 ÷ 1,500 = 0.002 A, or 2 mA.

### Why the LED needs a resistor

A diode conducts much more readily in one direction. In normal forward operation, conventional current enters the anode and leaves the cathode. An LED emits light as it conducts. A small increase in its forward voltage can produce a large increase in current. Never try it straight across the cells.

The [Kingbright WP7113LID datasheet](https://www.kingbrightusa.com/images/catalog/SPEC/WP7113LID.pdf) gives a typical forward voltage of 1.7 V at 2 mA and 25 °C. Use that as a first estimate. With a nominal 4.5 V pack and negligible switch drop:

- The resistor gets about 4.5 − 1.7 = **2.8 V**.
- Current through both parts is about 2.8 ÷ 1,500 = **1.87 mA**.
- Power converted to heat in the resistor is voltage times current: 2.8 × 0.00187 ≈ **0.0052 W**, or 5.2 milliwatts.

That's comfortably below the resistor's ¼ W rating at ordinary room temperature. The calculation borrows a voltage specified at a slightly different current. [Part 4](/2026/12/13/measuring-electronic-circuits/) shows how to replace that estimate with a reading.

Move the resistor to the cathode side in your drawing. Does the LED lose its protection? No. Both parts still carry the same current. A wire *around* the resistor would be a different matter: it would bypass the protection.

## Identify what a component controls

For the loose-part checks below, plug black into COM and red into V/Ω. Select Ω for resistance, choosing a range above the marked value if needed. Touch one probe to each terminal of the disconnected part. Keep your fingers off the bare metal. A display of OL can mean the resistance exceeds the selected range, so check the range before concluding that the path is broken.

### Resistance and position

On a four-band resistor, brown, green, red, gold means digits 1 and 5, multiplied by 100, with ±5% tolerance. That allows 1,425 to 1,575 Ω. A five-band part may use three significant digits. Check the marking scheme before declaring a part faulty.

A potentiometer has a resistive track between two end terminals and a movable contact called the wiper. Across a battery, the track divides the voltage; the wiper selects a point along it. As an unpowered exercise, measure between the ends while turning the shaft, then between one end and the wiper. Only the second reading should change appreciably. A wiper can reach almost zero resistance to an end. Keep a fixed limiting resistor in any adjustable LED circuit.

### Reading a resistor without guessing which end is first

Lay three parts on white paper: the 1.5 kΩ and 3.3 kΩ resistors from the first order, and a 10 kΩ resistor. Keep their labeled bags nearby. Rotate a four-band part so that the gold band is on the right. Read from the other end. For this exercise the third band tells you how many zeros to append.

| Digit | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| Color | Black | Brown | Red | Orange | Yellow | Green | Blue | Violet | Gray | White |

Orange, orange, red gives 33 followed by two zeros, or 3,300 Ω. Brown, black, orange gives 10 followed by three zeros. Now look at a five-band 1% version of 1.5 kΩ: brown, green, black, brown, brown. The first **three** digits give 150, the multiplier adds one zero and the last brown means ±1%. Gold and silver in the multiplier position mean divide by ten and a hundred respectively. The position of a color matters as much as the color.

If the bands are crowded, faded or hard to distinguish, measure the loose part. A resistor reading 3.28 kΩ belongs in the 3.3 kΩ bag, assuming the marked tolerance includes that value. A resistor reading 330 Ω belongs somewhere else. One missing zero could increase the current in an LED branch by roughly a factor of ten.

### One resistance, three different faces

Cover the two chip resistors on the right and read the bands on the left. Now uncover the chips. Which one has the same resistance as the part with wire leads?

{{< figure src="/images/2026/12/4k7-resistor-markings.webp" link="/images/2026/12/4k7-resistor-markings.webp" width="1536" height="1024" alt="From left to right: an axial resistor with yellow, violet, red and gold bands, a chip resistor marked 472 and another marked 4701." caption="All three are 4.7 kΩ. On the axial resistor, gold tells you the tolerance (±5%). On the chips, the last digit tells you the multiplier." >}}

- **Left:** Yellow and violet give 47. Red multiplies it by 100, giving 4,700 Ω.
- **Middle:** Read **472** as 47 × 100 Ω. You'll see this marking on the two pull-ups in our [sensor board example](/2026/12/10/schematics-and-datasheets/#read-a-sensor-board-from-the-connector-in).
- **Right:** Read **4701** as 470 × 10 Ω. The zero belongs to the number you multiply.

Now hide the final 1 on the right. What would **470** mean on its own? The zero becomes the multiplier digit, so you get 47 × 1 = **47 Ω**. If you fitted that part in place of 472, you'd have one hundredth of the intended resistance.

Some precision resistors have a sixth band. Read the first five as before, then check what the manufacturer assigns to the last one. In the [Vishay color code chart](https://www.vishay.com/docs/20143/colorcod.pdf), a brown sixth band denotes a temperature coefficient of 100 parts per million per degree. At that limit, a 1 kΩ resistor changing temperature by 30 °C could shift by about 3 Ω. Its tolerance describes how close it starts to the stated value. The extra band describes how it may move as it warms.

### When there's a letter in the code

The R in **4R7** stands where you'd put a decimal point: 4.7 Ω. **R100** gives 0.100 Ω. You might find the latter in the path carrying current to a load. The resistance of ordinary meter leads can be large enough to swamp that reading. A part marked **0** or **000** is often an intentional link. Look at the schematic before deciding you've found a short.

Now try **01C**. There's no sensible way to append C zeros. In the EIA-96 system the first two characters are an **index**. Look up 01 in the [Bourns marking table, page 3](https://www.bourns.com/pdfs/CRP0603.pdf#page=3) to get 100. In the multiplier key, C means ×100. The answer is 10,000 Ω. For practice, look up **18B** before reading on.

Index 18 gives 150 and B multiplies by ten. That gives 1.5 kΩ, the same value as the lamp resistor. The code alone doesn't establish the power rating. Check the marking scheme for the actual series, especially if the part has a logo, a short letter code or no marking.

### What fits between the pads?

A through-hole resistor normally gives you some freedom to bend its leads. A chip resistor has metal terminations at the ends of its body. Both must overlap the copper pads. The four digits on a supplier's **package** line answer a different question from four digits printed on the part.

| Imperial package | Metric name | Approximate body size |
|---|---|---|
| 1206 | 3216 | 3.2 × 1.6 mm |
| 0805 | 2012 | 2.0 × 1.25 mm |
| 0603 | 1608 | 1.6 × 0.8 mm |
| 0402 | 1005 | 1.0 × 0.5 mm |

A listing that says **0603 metric** can mean a body only 0.6 × 0.3 mm. Open the dimension drawing before choosing a footprint. Two resistors that fit the same pads can have different permitted power, working voltage and pulse ratings. [Part 6](/2026/12/20/design-a-battery-indicator-light/#choosing-the-two-resistors-on-the-sensor-board) shows how to check what the board actually asks of them.

### What the coating hides

Inside a common axial film resistor, a resistive layer sits on an insulating core. Current follows that layer between metal end caps. Cutting a spiral in the layer makes the path longer and trims the resistance. Other designs use a length of resistance wire or a metal strip. These construction choices matter: a wire winding can behave like a small inductor at high frequencies, and a resistor meant to sense current may have very little resistance but carry substantial current.

The power rating tells you how much heating the manufacturer allows under stated conditions. Consider a 100 Ω resistor directly across 5 V **on paper**. It would draw 50 mA and dissipate 0.25 W. A quarter-watt part would already be at its nominal rating before allowing for tolerance, a warm enclosure or a higher supply. Choose a higher rating with margin and check the manufacturer's derating curve, which shows how the allowable power changes with temperature. Don't use your fingers as a thermometer.

For the light, a 1.5 kΩ, 1%, ¼ W replacement is straightforward. A 1.5 kΩ, 2 W resistor can also limit the same small current, but its thick leads may damage breadboard springs. A 150 Ω, 2 W part is a poor substitute despite its impressive power rating. It would allow far more current.

### Lab: build two resistances with the same pair of parts

Take two 10 kΩ resistors. No cells are needed. Check the connected groups on the board as [described in Part 1](/2026/12/03/home-electronics-bench/#four-checks-before-your-first-build). Use one group per letter below. A dot represents a connection.

~~~text
Series:     X ●──[10 kΩ]──● M ──[10 kΩ]──● Y

Parallel:   X ●──[10 kΩ]──● Y
              │           │
              └──[10 kΩ]──┘
~~~

In the first arrangement there is one path from X to Y. Measure between X and Y, then X and M. Expect about 20 kΩ and 10 kΩ. A manual 20 kΩ range may stop just below 20 kΩ, so move to a higher range if necessary.

Now move the leads so that both left ends share X and both right ends share Y. The same applied voltage would send current down both branches. Two equal branches draw twice the current, so they look like half the resistance: about 5 kΩ. Lift one end of either part. The reading should return to about 10 kΩ.

This is the first trick to remember when repairing a board. The meter sees every available path between its probes. Both resistors can be perfectly good even though measuring directly across either installed resistor gives half the printed value.

### A knob that gets louder in the wrong direction

A three-terminal potentiometer has two ways to disappoint you. The knob may work backwards, or most of the useful change may occur in the last few degrees. With the part disconnected, find the two terminals whose resistance stays constant. Mark them L and H. The third is the wiper W. Measure L–W and W–H at the same shaft position. The two readings should add to roughly L–H.

At half travel a linear 10 kΩ control should split into roughly 5 kΩ and 5 kΩ. An audio taper deliberately divides unevenly so a listener can make small changes at low volume. Swapping the two outer connections in a divider reverses the direction; it won't turn an audio taper into a linear one. If a reading jumps to open at the same point on several sweeps, check the clips and then suspect a worn track or intermittent wiper.

For a replacement, check total resistance, taper, shaft shape, mounting thread and pin spacing. A part that fits the hole but won't take the knob is an easy purchasing mistake.

## Capacitors: what changes with time?

A capacitor stores energy in an electric field. Current into it changes its voltage. This lets a small capacitor near a chip supply a brief pulse of current while the supply wiring catches up. Capacitance is measured in farads, often microfarads (µF) or nanofarads (nF). Check voltage rating, polarity and dielectric type. A stripe often marks negative on an aluminum electrolytic but can mark positive on a tantalum part.

Picture two conducting surfaces with an insulating layer, the dielectric, between them. Connecting a source through a resistor moves charge onto one surface and away from the other. No steady stream of electrons needs to cross the insulation. As the voltage rises, less voltage remains across the resistor, so charging slows down. A real dielectric leaks a little. This matters when you expect a capacitor to hold a voltage for a long time.

The unit conversions are worth writing inside the parts box: 1 µF = 1,000 nF and 1 nF = 1,000 pF. A 100 nF ceramic and a 100 µF electrolytic differ by a factor of a thousand. The two often sit next to each other on a board and do quite different jobs.

### Which two capacitors have the same value?

Look for two markings that tell you the capacitance is 100 nF. Then find the capacitor you'd need to check for polarity before connecting it.

{{< figure src="/images/2026/12/capacitor-markings.webp" link="/images/2026/12/capacitor-markings.webp" width="1418" height="1024" alt="An orange disc marked 104, a yellow dipped capacitor, a red box marked 104J, a black cylinder marked 100 µF 16 V with a minus stripe on the left, and a tiny unmarked tan chip." caption="From left to right: a ceramic disc, a leaded multilayer ceramic, a film capacitor, an aluminum electrolytic and a surface-mount ceramic." >}}

The orange disc and the red box share the code **104**. Read it as 10 followed by four zeros in picofarads: 100,000 pF, or **100 nF**. The **J** on the red capacitor adds a tolerance of ±5%, so its specified range is 95 to 105 nF.

On the black cylinder, **100 µF** is the capacitance and **16 V** is the voltage rating. Follow the stripe with the minus signs down to the left lead. That's the negative terminal. The stripe still tells you which lead is which after someone trims them to the same length.

What about the yellow part and the tiny chip? Neither shows a value from this angle. Keep the labeled packets handy. Color and size alone won't settle the question.

### Four ways to use the same behavior

A chip drawing a sudden pulse of current needs a short path to a local source of charge. A **decoupling capacitor** connects between its supply and return, physically close to the pins. Long wires have inductance, so a capacitor at the far end of a breadboard may be less effective than the same part beside the chip. Start with the chip manufacturer's layout and value recommendations.

A larger **reservoir capacitor** helps support the rail for a longer interval. Suppose a load needs an extra 1 mA for 10 ms. If a 100 µF capacitor alone supplies that current, its ideal voltage change is current × time ÷ capacitance: 0.001 × 0.010 ÷ 0.0001 = 0.1 V. Real losses add to the drop. Increasing capacitance also increases the charge the source must deliver at startup.

A **coupling capacitor** sits in the signal path. It allows the receiving circuit to establish its own steady operating voltage while changes pass through. The resistance on each side matters. Too small a coupling capacitor can weaken bass in an audio circuit. Replacing every one with a much larger part can lengthen the startup transient.

A **timing capacitor** charges through a known resistance. A later circuit can act when the voltage crosses a threshold. The same combination can smooth a noisy signal. [Part 6](/2026/12/20/design-a-battery-indicator-light/) develops that idea into a filter.

### Choose the construction before choosing a substitute

| Family | What's inside | A good starting use | What to check |
|---|---|---|---|
| Multilayer ceramic | Stacked metal electrodes separated by ceramic | Short local supply paths | Some types lose substantial effective capacitance under DC voltage |
| Film | Thin insulating film between electrodes | Stable signal and timing networks | Physical size, tolerance and lead spacing |
| Aluminum electrolytic | Oxide dielectric on foil, with an electrolyte | Larger supply reservoirs | Polarity, ripple current, temperature, lifetime and ESR |
| Solid tantalum | Oxide on a porous tantalum anode | Compact polarized storage where specified | Polarity marking, surge limits and recommended voltage margin |

Ceramic labels such as C0G and X7R describe different dielectric behavior. A small C0G part is useful where stability matters. A high-capacitance X7R part can fit a surprising amount of capacitance into a small package, but check the manufacturer's curve at the actual operating voltage. A nominal 10 µF part measured with little or no DC applied may deliver much less in service.

A practical replacement example: an original 100 µF, 10 V aluminum electrolytic sits on a 5 V rail. A 100 µF, 16 V part of the same general type is a candidate. Check the diameter, height, temperature rating, permitted ripple current and impedance at the relevant frequency. Some regulators rely on a specified range of capacitor resistance for stability. The lowest available ESR isn't automatically best.

### The little tan part beside the chip

A multilayer ceramic capacitor (MLCC) often has two metal ends and no lettering. Hold two different values from the same package family side by side and you may see no difference. The printed **C1** beside one on a board is its name on the drawing. It doesn't tell you its capacitance.

On our sensor board, one end of C1 goes to the chip's supply pin and the other goes to return. That suggests local decoupling. The parts list specifies 100 nF. Without that list, the connections would give you a good idea of its job and very little evidence for the exact value. Measuring across it while it's installed may include every other capacitor on the same rail.

### Lab: watch a capacitor charge

Use only the three-AA holder, a 100 kΩ resistor, a new 100 µF, 16 V aluminum electrolytic and a DC voltmeter. If the optional parts aren't in your drawer, work through the predicted readings first. Do this on a separate area of the board, with the lamp disconnected.

~~~text
Pack + ──[100 kΩ]──● T
                   │ +
                100 µF
                   │ −
Pack − ────────────● 0 V
~~~

With the pack disconnected, check the capacitor stripe against its markings. Connect negative to 0 V and positive to T. Attach black to 0 V and red to T in DC voltage mode. Start with the capacitor near zero. Connect the pack and start a timer together. You won't need to move either probe.

The time constant, written τ, is resistance in ohms times capacitance in farads: 100,000 × 0.0001 = **10 seconds**. For an ideal capacitor initially at zero and a 4.5 V source:

| Elapsed time | Fraction of the final voltage | Approximate reading |
|---|---:|---:|
| 0 s | 0% | 0 V |
| 10 s | 63% | 2.84 V |
| 20 s | 86% | 3.89 V |
| 30 s | 95% | 4.28 V |
| 50 s | 99.3% | 4.47 V |

Real readings depend on capacitor tolerance, leakage, meter input resistance and supply voltage. If the reading jumps immediately, check whether you're probing the pack side of the resistor. If it stays low, disconnect and inspect the polarity and row assignments. Don't reverse the capacitor as an experiment.

Disconnect the pack completely. Move the free supply end of the 100 kΩ resistor to 0 V. The capacitor now discharges through the resistor. After ten seconds expect about 37% of its starting voltage. Leave the resistor in place and verify near-zero voltage with the meter before changing parts. Don't bridge the terminals with a tool. This exercise applies to this small battery circuit only.

Repeat with 10 µF. The time constant falls to one second. Your display may struggle to follow the first few seconds. That's an instrument limitation you'll meet again in Part 4.

### Why a capacitance reading can look fine

Equivalent series resistance (ESR) represents loss as if a small resistor sat inside the capacitor. A current step produces an immediate voltage step across that resistance, followed by the slower change from charging or discharging. High ESR can therefore upset a supply even if the capacitance seems reasonable.

A swollen or leaking can is a reason to stop using a part. A flat top doesn't establish health. Capacitance, ESR and leakage answer different questions. A second good capacitor in parallel can conceal high ESR. For a meaningful comparison, isolate the suspect on the unpowered, discharged practice board and test at the specified frequency. A brief continuity tone while a capacitor charges is inconclusive.

## Inductors, transformers and relays

An inductor stores energy in a magnetic field. Changing its current quickly can produce a large voltage. That's why a DC relay coil often has a protective diode across it, oriented to block during normal drive and conduct when the driver turns off. Inductance is measured in henries. A low resistance reading may be perfectly normal for a coil; it tells you little about inductance or magnetic saturation.

A transformer couples windings through changing magnetic flux. A steady battery connection won't provide a continuous transformed output and can overheat a winding. Leave transformer testing out of this experiment.

### Reading the two current ratings on an inductor

A winding has ordinary wire resistance. At steady current it heats just like a resistor. The core also has a limit: beyond a certain current, its ability to support additional magnetic flux falls and the effective inductance drops. A switching regulator can then see a much faster rise in current than expected.

Look for the temperature-rise current and the saturation current in a replacement's data. Check the criteria behind both numbers. One supplier may define saturation at a different percentage drop in inductance than another. Compare the heating limit with the effective winding current and the saturation limit with the peak, allowing margin. Two parts marked 10 µH can behave very differently in the same converter.

For a transformer, the ratio of turns gives an ideal first estimate of the AC voltage ratio. On paper, 100 turns feeding 50 turns gives about half the input voltage on the second winding under light load. That says nothing about permitted frequency, current, insulation or whether the windings share a connection. Continuity can identify a broken winding. It cannot certify isolation.

### Read a relay as two separate devices

One pair of pins drives the coil. The others belong to a mechanical switch. On a changeover relay, COM is the moving contact, NC the contact connected to it with the coil at rest, and NO the contact that closes when energized. Look for a bottom-view warning on the case diagram.

With a loose, unpowered, non-latching relay and its datasheet, find the coil pair and measure its resistance. Then check COM to NC and COM to NO. The first should conduct, the second should be open. A click during operation would tell you the mechanism moved. It wouldn't tell you whether a damaged contact can carry the intended load.

As a paper example, a 5 V coil measuring 125 Ω would need about 40 mA once settled. Compare that number with the available driver current before choosing a driver. The contact rating printed in large letters is unrelated to the current the coil needs. A built-in suppression diode makes the coil connection polarity-sensitive.

## Diodes beyond the indicator

A small-signal diode such as the 1N4148 is useful for steering small currents. A rectifier is chosen to carry a specified forward current and withstand reverse voltage and surges. A Schottky diode may offer a lower forward drop at the operating current, often at the expense of more reverse leakage. A Zener diode is designed to operate in reverse breakdown under controlled current. These functions explain why two devices with the same band on one end aren't necessarily substitutes.

### Lab: compare two forward drops

Take a loose 1N4148 and the red LED. Select diode mode with the leads in COM and V/Ω. Check your manual for probe polarity. On a typical digital meter put red on the unbanded end of the 1N4148 and black on the band. Record the display, then reverse the probes. Repeat with the LED using the cathode marking.

A silicon signal diode often gives a forward reading around 0.6 to 0.7 V at modest test current, but temperature and the meter matter. The red LED generally needs more voltage. Some meters make it glow faintly; others show an overrange indication in both directions because they cannot supply enough voltage. Compare with another identical LED on the same meter. A reading close to zero both ways on a loose part suggests a short; verify your tips aren't touching.

For a replacement LED, consider color, beam angle, lens size and light output at the actual design current. A blue part that fits the same holes may leave less voltage across the resistor. Each LED in a parallel display should generally have its own branch resistor so differences in forward voltage don't concentrate current in one part.

## Switching and amplification

A mechanical switch joins contacts. A relay uses a coil to move contacts, so the coil voltage and the contact ratings answer different questions. A transistor lets an electrical signal control current without moving parts.

For an NPN bipolar junction transistor used as a low-side switch, the load sits between supply positive and collector, with the emitter at the return. The driver must supply sufficient base current through a suitable resistor. Look up the base and collector currents used to specify the on-state voltage.

For an N-channel MOSFET in the same role, the important voltage is gate relative to source. Look for a guaranteed on-resistance at the gate voltage the driver can actually provide. The threshold voltage describes the onset of conduction under specified conditions. It doesn't promise a good switch. The gate also needs a defined off state and takes charge to switch.

### Lab: let a small current switch a larger one

Use the three-AA pack, an optional 2N3904, a 10 kΩ resistor, a 100 kΩ resistor and the existing lamp components. This is a separate build. Read the [onsemi lead drawing](https://www.onsemi.com/pdf/datasheet/2n3904-d.pdf) for the exact package in hand; don't copy a row of pins from a picture of another transistor.

~~~text
Pack + ──[1.5 kΩ]── LED anode → cathode ── Q1 collector

Pack + ── S1 ──[10 kΩ]──●───────────────── Q1 base
                        │
                     [100 kΩ]
                        │
0 V ────────────────────●───────────────── Q1 emitter
~~~

The three Q1 labels are separate leads of one transistor. Leave the pack disconnected while assembling. Put each transistor leg in a separate group. Check the emitter goes to return. The 100 kΩ resistor holds the base near the emitter when S1 opens. The 10 kΩ resistor limits base drive when S1 closes. The LED still needs its own resistor.

At an illustrative 4.5 V, assuming 0.7 V from base to emitter, about (4.5 − 0.7) ÷ 10 kΩ = 0.38 mA flows through the drive resistor. About 0.007 mA goes through the 100 kΩ resistor. With a 1.7 V LED and an assumed 0.1 V across the conducting transistor, the LED current is about 1.8 mA. These are estimates. The switch carries the drive current while the transistor carries the LED current.

Power up with S1 open, then close it. If the LED doesn't light, disconnect and recheck the pin order and LED polarity. Once you're comfortable with [voltage measurements](/2026/12/13/measuring-electronic-circuits/), compare base and collector voltages relative to the emitter in both states. A low collector voltage when on is expected. With the switch open, the unlit LED makes the collector a poor place to expect an exact voltage.

### Why a switch makes a poor amplifier

In that experiment the transistor is driven toward two extremes: cutoff, where little collector current flows, and saturation, where the collector voltage has little room to fall. A small change in base current at either extreme may do very little to the output.

An amplifier needs room in both directions. A designer sets a steady operating point, called the bias, so a small signal can move the output above and below its resting value. In a common-emitter stage, more collector current produces more drop across a collector resistor, so the collector voltage falls. That inversion is a useful clue when tracing a signal. A flat top or bottom on a waveform can mean the signal has reached one of the limits. [Part 6](/2026/12/20/design-a-battery-indicator-light/) works through a different amplifier where the gain is set by two resistors.

### Choosing between transistor families

A PNP transistor can switch from the positive side when its base is driven sufficiently below its emitter through a suitable resistor. Turning it off requires bringing the base back toward its emitter. Swapping an NPN for a PNP while leaving the wiring intact won't give that behavior.

For a MOSFET, compare two hypothetical listings. One promises 0.05 Ω only at a gate-to-source voltage of 10 V. Another promises 0.12 Ω at 2.5 V. For a 3.3 V controller whose guaranteed high output exceeds 2.5 V under the intended drive conditions, the second provides more useful evidence. At 0.5 A its estimated conduction loss at the stated resistance is I²R = 0.03 W. Check the hot resistance, switching losses and package thermal limits too. This calculation is a selection example, not a breadboard load test.

A MOSFET gate can retain charge after a wire is removed. Give it a resistor to the intended off potential. The internal body diode can also conduct in one direction even with the transistor off. That explains why a diode-mode reading across drain and source isn't automatically evidence of failure.

## Integrated circuits, protection and connections

An integrated circuit (IC) combines devices in one package. A regulator IC, for example, tries to hold an output voltage steady. Check its input range, required input-to-output margin, heat dissipation and specified capacitors. Two three-legged packages can put the input on different legs.

A connector adds two possibilities a drawing rarely emphasizes: reversed pin order and poor contact. A fuse opens a circuit under specified overcurrent conditions. Match its current, voltage, speed and breaking capacity to the original specification. Never bridge it. A blown fuse is a reason to find the cause.

### Three leads and a two-letter mystery

A small black SOT-23 package with three leads might contain a transistor, a pair of diodes or a regulator. Start with the letter printed **beside** it on the board. Then follow the copper. Does one pin connect through a resistor to a control signal, another to a load and the third to return? A transistor switch is a plausible candidate.

Photograph the top mark under light coming from the side. Keep any logo and pin-one mark in the picture. Search the manufacturer's marking information, then compare the proposed pinout with all three connections. A matching abbreviation on a different package is weak evidence. On tiny LEDs and diodes, check the maker's polarity drawing too. A dot on an IC can locate pin one; a stripe on a diode often identifies a cathode. Neither convention tells you which end of an unfamiliar surface-mount LED is positive.

### A regulator is part of a circuit

Imagine a sensor board that needs 3.3 V from a three-cell pack. At 4.5 V a linear regulator has 1.2 V to spare. At 3.6 V it has only 0.3 V. The smallest difference it needs to maintain regulation is called dropout. Look up the **maximum** dropout at the sensor's peak current and temperature. A regulator can behave perfectly with fresh cells and lose regulation near the end of the pack's useful life.

Next check the required input and output capacitors, the enable pin and whether current can flow backwards if an external cable drives the output. On a schematic an enable pin may look like an extra signal you can ignore. On the board, leaving it floating can turn the entire supply into an intermittent fault. Read the recommended circuit before deciding how to connect it.

### Lab: find the contacts inside a pushbutton

A small four-leg tactile button often contains only two electrical groups. Place it loose on the tray, number its pins clockwise on a sketch and use continuity mode to check every pair while released. Mark connections already present. Press the button and repeat. On a common version, two pairs are permanently joined and pressing bridges the pairs.

Choose one terminal from each group. Confirm the pair reads open until pressed. On the breadboard, repeat the test after insertion. If it now reads closed all the time, the board may be connecting the selected pins. This catches a common error before you spend an hour looking for a software fault.

### Decide what a replacement must preserve

A connector has a pitch, a locking shape and a pin assignment. Check all three. Draw the mating face of each half before moving wires. A view from behind reverses the apparent order. On the disconnected assembly, establish which contact reaches the return wire and label it. Never infer polarity from whether a plug fits.

For a fuse, the time-current curve describes how long an overload can persist before the fuse opens. A motor's startup pulse and a sustained fault are different demands. A larger current rating or a slow-blow substitution can leave wiring unprotected. Use the specified replacement, and keep troubleshooting of mains equipment outside this workshop.

## How to read the packet

Take the [optional parts drawer](/2026/12/03/home-electronics-bench/#a-small-parts-drawer-for-other-projects) as a shopping exercise. A seller lists a **104 ceramic** and a **0.1 µF ceramic**. Do you need both? As you saw in the [capacitor photo](#which-two-capacitors-have-the-same-value), 104 means 100 nF, which is 0.1 µF. Check the voltage rating and lead spacing, then buy one packet.

On a **10 µF, 16 V** aluminum electrolytic, 10 µF is the capacitance and 16 V is the rated voltage. You can use it on a 4.5 V supply. Check the negative stripe before connecting it. A 100 µF, 16 V part has ten times the capacitance; in a simple resistor-capacitor timer with the same resistance, that makes the charging time to the same fraction of supply roughly ten times longer.

Now compare the drawings for the [onsemi 2N3904](https://www.onsemi.com/pdf/datasheet/2n3904-d.pdf) and [2N3906](https://www.onsemi.com/pdf/datasheet/2n3906-d.pdf). Both come in the same small plastic TO-92 case, but the first is NPN and the second PNP. They need opposite control polarities. Start with the 2N3904 for the low-side switch described above. Before plugging it in, match the flat face to the manufacturer's drawing and identify the emitter, base and collector. A similar-looking transistor can put those leads in a different order.

## What can a quick test prove?

Disconnect the supply before resistance, continuity or diode tests. Work only on the simple battery circuit here. Other equipment can retain charge.

| Suspicion | Useful first check | What remains uncertain |
|---|---|---|
| Resistor has drifted | Measure with one lead isolated | A parallel path can make an installed part read low |
| LED is open | Try diode mode both ways out of circuit | Some meters lack enough test voltage; compare a known good identical LED |
| Connector is unreliable | Check continuity while gently moving the disconnected lead | A contact can pass that tiny current and fail under load |
| Capacitor has deteriorated | Check capacitance and equivalent series resistance under appropriate conditions | Neither alone establishes leakage at working voltage |

Try replacing 1.5 kΩ with 3.3 kΩ on paper. Using the same approximation gives about 0.85 mA. Expect less light, but don't promise half the apparent brightness. To decide which way the LED goes after somebody trims both leads, turn to [the package drawing](/2026/12/10/schematics-and-datasheets/).
