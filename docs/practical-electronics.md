# Practical Electronics: editorial plan and workshop reference

English • Electronics • beginner to first independent low-energy repair. The numbered links open the article sources. Each exit check supplies evidence for the next lesson.

## Curriculum decisions

Keep seven parts. The original sequence asked readers to diagnose signals before they could identify a measurement point. Move documentation from fifth to third, then measure before soldering so the reader can verify a joint. Introduce current, resistance and power in the parts lesson instead of postponing them to design. Add a working baseline, a loaded measurement, tolerance limits, deliberately introduced opens and a repeatable acceptance test. These bridge the gap between assembling a kit and diagnosing a fault.

Separate buying from operation (1/4), identifying a part from interpreting guaranteed limits (2/3), checking a joint from locating a fault (5/7), and predicting normal operation from explaining deviations (6/7). Offer independent instrument labs after the meter exercises. The existing Hardware Debugging series is further reading, not a beginner lab. No new reading path.

## Article briefs

### 1. [Home bench](../content/posts/electronics/2026/2026-12-03-home-electronics-bench.en.md)

First-time builder; no tools assumed. Set up and check a portable bench within a budget.

1. Work area: clean, hot and storage zones; battery and static precautions.
2. Purchasing: minimum kit, additions by task, deferred instruments.
3. Dry run: stage the parts, label a drawer, rehearse disconnection.

Check flux extraction and ESD grounding guidance. Use a kit table; optional overhead photo of lead routing. Exit: identify the disconnect and all parts for 2.

### 2. [Components](../content/posts/electronics/2026/2026-12-06-electronic-components-in-context.en.md)

Bench ready; basic division. Explain component behavior and justify a substitute.

1. Loop: voltage, current, resistance, heat; estimate LED current.
2. Parts by function: storage, switching, protection and interfaces.
3. Identification: markings, polarity, failure clues and isolated checks.

Check LED characteristics and transistor drive conditions. Draw the series loop; optional macro of cropped LED leads. Exit: predict a resistor change and identify the datasheet question for 3.

### 3. [Documentation](../content/posts/electronics/2026/2026-12-10-schematics-and-datasheets.en.md)

Can identify a resistor and LED. Translate a drawing into a connection list.

1. Symbols: references, junctions, repeated labels and return.
2. Physical mapping: breadboard groups, package orientation and pin numbers.
3. Evidence: reconcile operating conditions, limits and example applications.

Check Kingbright drawing and TI logic pin table. Pair node map with a pin exercise; optional overhead breadboard photo. Exit: give probe pairs for 4.

### 4. [Measurement](../content/posts/electronics/2026/2026-12-13-measuring-electronic-circuits.en.md)

Can trace a node. Obtain and defend a voltage reading.

1. Meter setup: modes, jacks, reference and expected scale.
2. Live checks: drops, inferred current, error bounds and loading.
3. Instrument choice: current limiting, time domain, passive and digital tests.

Check meter connection guidance and scope earth paths. Use a probe table and arithmetic check; optional photo of COM and V sockets. Exit: save the baseline for 7 and learn unpowered checks for 5.

### 5. [Soldering](../content/posts/electronics/2026/2026-12-17-soldering-and-rework.en.md)

Can check continuity. Make, inspect and remove a practice joint.

1. Setup: ventilation, materials, tip and fixture.
2. Transfer heat: through-hole sequence, wetting, inspection and electrical checks.
3. Recover: wick versus pump, replacement, surface mount and hot-air limits.

Check fume controls and rework technique. Compare defect symptoms; optional oblique photos of wetting and bridges. Exit: replace a resistor without losing pad continuity. Optional for breadboard work in 6.

### 6. [Design](../content/posts/electronics/2026/2026-12-20-design-a-battery-indicator-light.en.md)

Can calculate a drop and use a meter. Specify and validate a switched light.

1. Requirements: supply envelope, current ceiling and margin.
2. Prototype: simulation, build order, loaded checks and fault isolation.
3. Extensions: logic interfaces, regulation and board transfer.

Check component limits against 3; recalculate worst cases. Use design comparison and acceptance table; optional layout photo. Exit: give 7 a known-good circuit and pass criteria.

### 7. [Repair](../content/posts/electronics/2026/2026-12-24-diagnose-a-dark-led.en.md)

Can compare predictions with measurements. Localize and verify a repair.

1. Triage: reproduce, inspect and partition the current path.
2. Cases: distinguish missing feed, downstream open and excess resistance.
3. Restore: isolate suspect, replace, retest and record intermittent behavior.

Check all cases against 3 and 6. Use simulated fault readings and a repair log; optional photo of the displaced link after the exercise. Exit: explain what evidence rules out a second cause.

## Editorial review — December 24, 2026

All seven English manuscripts have been edited. No physical bench tests were performed. The lamp is the common starting point. The following extensions give readers other circuits on which to use each skill.

| Chapter | Added practice and evidence | Boundary |
|---|---|---|
| 2 | Compare series and parallel resistance, time a capacitor, map pushbutton pins and switch a lamp with a 2N3904. | RC values are ideal predictions; the transistor pin drawing must match the package. |
| 3 | Trace a remote button through a cable, read hysteresis and reconstruct a two-branch schematic. | Switching thresholds in the thought experiment are illustrative. |
| 4 | Compare direct and inferred current, capture switch bounce, check supply limiting and characterize a generated signal. | Meter-only route first; fused current measurement and advanced instruments optional. |
| 5 | Compare six joints, choose a removal method and bridge a known break on a practice strip. | The bridge exercise only applies to a confirmed low-energy connection. |
| 6 | Load a divider, check an RC filter at tolerance limits, model an amplifier and design a button state rule. | Amplifier and filter predictions require a real device model or measurement before production. |
| 7 | Diagnose eight cases, including return loss, cable faults, loading, resets and intermittent connections. | Cases 7–8 are paper examples. Only deliberate, resistor-limited faults on the isolated trainer are proposed. |

The first review below covers the core lesson in each chapter.

| Part | Technical and teaching review | Limit or follow-up |
|---|---|---|
| 1 | Separated the portable tray from the hot bench; checked ESD Association workstation guidance. | Purchase priorities assume no existing tools. Local prices vary. |
| 2 | Introduced the loose-part meter setup before the first optional test. Checked the 1.87 mA estimate against Kingbright WP7113LID V.10A. | The diode voltage is a typical value at a nearby current. |
| 3 | Cross-checked the node table, cathode orientation and TI SN74HC14 Rev. L top view. Distinguished maximum stress from normal operation. | Check the actual breadboard strips and package before wiring. |
| 4 | Compared the voltage setup with Fluke and scope grounding with Tektronix. Recalculated loading and error bounds. | Instrument accuracy and bandwidth depend on the reader's model. |
| 5 | Checked HSE extraction guidance and Adafruit defect examples. Moved probes beyond both joints so the test includes the copper. | No universal iron or hot-air setting; follow the material and tool guidance. |
| 6 | Checked resistor tolerance at maximum supply with zero assumed LED drop. Separated calculated margin from observed brightness. | Visibility at the low endpoint needs a physical test. |
| 7 | Checked three fault paths against the node map. Added a floating-node caveat and distinguished repeatability from proof of long-term reliability. | The cases are teaching examples, not reported repairs. |

## Companion example: a 3.3 V sensor breakout

Introduce the board and carrier tape in 1, identify its 472 resistors and unmarked ceramic in 2, trace it in 3, capture a request in 4, practice the same resistor value on separate scrap in 5, size the pull-ups in 6 and isolate a broken data track in 7. No extra purchase is required.

Use J3 pins 1–4 for 3V3, SDA, SCL and GND. R5 and R6 pull SDA and SCL up to 3.3 V; C1 is a 100 nF bypass at U3. This is a separate paper example, never powered by the lamp pack. The 100 pF bus estimate is per signal, unrelated to C1. The repair case uses illustrative observations.

## Shared knowledge and boundaries

Use three series alkaline AA cells (nominal 4.5 V), S1, R1 (1.5 kΩ, ±5%, ¼ W) and D1 (WP7113LID). P is pack positive; A follows S1; B joins resistor to LED anode; 0 V is pack negative. A node is a connected conductor group. A drop is a difference between two named points; current flows through a branch. An open interrupts a path; a short joins points through unintended low resistance. Reserve “earth” for protective earth. Use V, mA, Ω and mW consistently.

Treat all numbers as calculations or illustrative cases unless identified as manufacturer data. No personal bench claims, price assumptions or field repairs. Keep powered breadboard builds on the isolated pack, with series protection in the LED branch. Use the explicitly described bench supply or generator exercises separately with the pack removed. No mains, high-energy packs, charged equipment or live rework. Optional photographs require actual hardware; text diagrams and tables must suffice without them. No author-specific decision blocks the manuscript.
