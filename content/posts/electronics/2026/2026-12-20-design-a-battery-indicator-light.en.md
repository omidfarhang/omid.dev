---
title: "Circuit Design and Prototyping: From a Battery Light to a Sensor Input"
date: 2026-12-20T19:33:44+03:30
description: "Design a battery indicator, a voltage divider, a filter and an amplifier. Check worst cases and verify a prototype before ordering a board."
layout: single
author_profile: true
ShowToc: true
url: 2026/12/20/design-a-battery-indicator-light/
shortlink: https://g.omid.dev/cRSRXw0
categories:
  - Electronics
tags:
  - Circuit Design
  - Practical Electronics
series:
  id: practical-electronics
  title: "Practical Electronics"
  order: 5
  label: "Circuit design"
  role: part
seeAlso:
  - /2026/12/03/home-electronics-bench/
  - /2026/12/17/soldering-and-rework/
  - /2026/12/24/diagnose-a-dark-led/
---

The light works with a 1.5 kΩ resistor. Could you make it brighter with 1 kΩ? Probably. Should you order a hundred boards with that change? First decide what the circuit must do when the cells are fresh and the resistor happens to be at the low end of its tolerance.

The first two builds use the three-AA holder and resistors from [the starter kit](/2026/12/03/home-electronics-bench/). We'll use a simulator or a pencil for the filter and amplifier before asking what hardware would actually work. Keep the test circuits separate. A working breadboard from the previous exercise is valuable evidence when a new version fails.

## Give the circuit a job

Build a red indicator that shows whether a manual switch is closed. It should be visible from an arm's length at your desk, go dark when opened and draw **no more than 4 mA** in normal use. Use three alkaline AA cells. For this project, accept a loaded supply of 3.6 to 5.0 V. These are design choices, not universal battery limits.

The light only reports its own current path. If you later connect a motor in parallel with the light, a glowing LED won't prove that the motor runs.

Use the [four-node drawing](/2026/12/10/schematics-and-datasheets/): P is pack positive, S1 connects P to A, R1 connects A to B, and D1 goes from B to pack negative (0 V), cathode toward negative. Choose the WP7113LID because its [optical data](https://www.kingbrightusa.com/images/catalog/SPEC/WP7113LID.pdf) describes performance at a low current. You still need to judge visibility in the intended light and viewing direction.

## Choose the resistor twice

### First pass: the usual operating point

Aim for about 2 mA at 4.5 V. Using the LED's typical 1.7 V drop at 2 mA gives (4.5 − 1.7) ÷ 0.002 = 1,400 Ω. A stocked 1.5 kΩ resistor is close. The [component lesson](/2026/12/06/electronic-components-in-context/) predicts about 1.87 mA.

### Second pass: bound the current

The largest current occurs with a high supply, low resistance and low forward drop. A maximum LED voltage from the datasheet would give the wrong bound. Instead, give the resistor the **entire** 5 V in the calculation. This conservative check even covers a shorted LED provided R1 remains in series. Don't short the LED to test it.

For a 4 mA ceiling you need at least 5 ÷ 0.004 = 1,250 Ω of actual resistance. A ±5% resistor can be as low as 95% of nominal. Divide 1,250 by 0.95 to get a nominal minimum of about 1,316 Ω.

| Nominal R1 | Minimum R1 | Estimated current at 4.5 V, assuming 1.7 V across D1 | Upper bound at 5 V |
|---|---:|---:|---:|
| 1 kΩ | 950 Ω | 2.80 mA | 5.26 mA |
| 1.5 kΩ | 1,425 Ω | 1.87 mA | 3.51 mA |
| 3.3 kΩ | 3,135 Ω | 0.85 mA | 1.59 mA |

The 1 kΩ choice fails to *guarantee* the limit with this method. That doesn't predict 5.26 mA in normal operation. The 3.3 kΩ option buys lower drain if it passes the visibility test. Start with 1.5 kΩ.

The resistor's worst-case power in this model is V²/R = 25 ÷ 1,425 ≈ 0.0175 W. A ¼ W part has ample room at desk temperature. This calculation can't protect a board where a wire bypasses R1.

## Model one thing at a time

In a circuit simulator, place a DC source, resistor and red LED model in a loop. Tie the negative terminal to the simulator's reference node. Use a wire for the closed switch. Select a DC operating-point analysis, which solves for steady voltages and currents. Record B and the branch current at 3.6, 4.5 and 5.0 V. Repeat with 3.3 kΩ.

For a paper check, hold the LED at 1.7 V. With 1.5 kΩ the endpoints give about 1.27 and 2.20 mA. A curved diode model will give different results. Check which device the simulator actually models before trusting its last digit. Neither model tells you how the lamp looks through a tinted enclosure.

## Build and test the decisions

With the holder empty, check the [breadboard rows](/2026/12/10/schematics-and-datasheets/), measure R1 loose and identify the cathode. Fit the switch, resistor and LED. Check the whole path against the drawing. Start with S1 open. Insert the cells, verify polarity and voltage, then close S1. Use the [DC voltage procedure](/2026/12/13/measuring-electronic-circuits/).

| Test | Evidence to record | Decision |
|---|---|---|
| Open, then close S1 | Off and on appearance at arm's length | Reject a dim or ambiguous indication |
| Closed | Loaded P, drop across R1 and measured R1 | Divide drop by resistance; investigate any result above 4 mA |
| Repeat ten cycles | Missed starts or flicker | Fix contact problems before changing values |
| Lowest intended supply | Visibility at 3.6 V | Leave this test pending if you lack a suitable adjustable supply |

For endpoint tests, unplug the pack completely before substituting a current-limited bench supply. Set a 5 mA limit and change settings with output off. If you have only cells, report the voltage you tested. “Works at 4.48 V” is a useful result. “Works across the range” needs more evidence.

## A second brief: measure half the battery voltage

Suppose a display board needs a signal proportional to battery voltage, but its input can only accept a smaller range. For this exercise we'll build the source of that signal and use a voltmeter as the receiving instrument. Leave any actual controller disconnected.

Set a requirement: at 4.5 V, produce about 2.25 V into a high-resistance meter. At the top of the pack range, 5 V, stay below 2.7 V. Spend no more than 0.3 mA on the divider itself. Use two 10 kΩ, 5% resistors from the parts drawer.

~~~text
 P ───[R3 10 kΩ]───● M ───[R4 10 kΩ]─── 0 V
                   │
            meter red here
            black at 0 V
~~~

### Derive the result before wiring it

The same current runs through both resistors if the meter draws negligible current. Kirchhoff's voltage law says the two drops add up to the pack voltage. Substitute Ohm's law for each drop and you get Vpack = I × R3 + I × R4. Divide by the total resistance to find the current. Multiply that current by R4 to get the voltage across the lower resistor:

**VM = Vpack × R4 ÷ (R3 + R4)**

At 4.5 V and 20 kΩ total, the branch draws 0.225 mA. Half the resistance is below M, so half the voltage is there too. At 5 V the smallest possible total is 19 kΩ, giving about 0.263 mA. The worst case for current passes.

The largest midpoint voltage happens with a **small upper** and **large lower** resistor. At 5 V, use 9.5 kΩ above and 10.5 kΩ below. The result is 2.625 V. That passes the 2.7 V requirement under the stated assumptions. Notice that the combination giving the highest voltage differs from the one giving the highest current.

### Build it, then deliberately load it

Unplug the holder. Use three separate breadboard groups for P, M and 0 V. Measure both resistors loose, fit them as drawn and verify no jumper goes directly from P to 0 V. Reconnect and measure the pack and M. Use your actual resistor values in the formula. A meter with 10 MΩ input resistance changes this particular result only slightly.

Now remove the pack, add a third 10 kΩ resistor from M to 0 V and reconnect. Predict the new reading before touching a probe. The two lower resistors in parallel act like 5 kΩ. At 4.5 V the midpoint falls to **1.5 V**. The extra part acts like a receiving circuit that draws more current than you anticipated.

At M, 0.30 mA arrives through the upper resistor. About 0.15 mA leaves through each lower resistor. That's Kirchhoff's current law: add up the current entering a junction and account for it in the branches leaving. On a real board, missing current may point to a load you left out of the drawing.

The divider meets its original brief with a suitable meter. It makes a poor general supply because the voltage depends on the load. Reducing both resistance values stiffens the output but burns more battery current. A buffer, an active circuit that takes little current from the divider while driving the next stage, offers another solution.

## A third brief: smooth the signal without hiding a change

A sensor moves slowly, but its output also carries a small 1 kHz disturbance. You want to retain changes around 10 Hz and reduce the 1 kHz component to roughly one fifth or less. For this exercise, model a source that can drive the filter easily and a receiver that draws negligible current. We'll revisit both assumptions.

~~~text
 Input ───[10 kΩ]───● Output
                    │
                 100 nF
                    │
 Return ────────────●
~~~

The resistor limits how quickly the capacitor gains or loses charge. A slowly changing input gives the output time to follow. A fast change can come and go while the capacitor voltage has barely moved. This is a first-order low-pass filter.

### Set the frequency scale

Multiply 10,000 Ω by 0.0000001 F. The time constant is 0.001 s, or 1 ms. The corner frequency is **1 ÷ (2πRC)**, about 159 Hz. At that frequency a sine wave emerges with about 70.7% of its original amplitude. The transition is gradual. A 160 Hz signal doesn't suddenly disappear.

For a steady sine wave, divide its frequency by the corner frequency. Square that number, add one, then take the reciprocal square root. This gives the ideal output-to-input amplitude ratio.

| Frequency | Ratio, approximately | Output for 1 V peak to peak |
|---|---:|---:|
| 10 Hz | 0.998 | 998 mV peak to peak |
| 159 Hz | 0.707 | 707 mV peak to peak |
| 1 kHz | 0.157 | 157 mV peak to peak |

The nominal circuit meets the goal. Does the smallest possible time constant still suppress the unwanted signal? With a resistor 5% low and capacitor 20% low, RC is 0.76 ms. At 1 kHz the ratio rises to about 0.205. If 0.20 is a hard limit, choose a tighter capacitor or a slightly longer nominal time constant. For example, 12 kΩ with 100 nF gives about 0.172 at that same worst tolerance corner. Check the 10 Hz response again and decide whether the slower response is acceptable.

### Simulate a change you can measure

In a simulator, start with a voltage source, series resistor and capacitor to the reference node. Set the source's small-signal AC amplitude to 1 V. Run an AC sweep from 1 Hz to 10 kHz and plot the output magnitude. If the vertical scale is in decibels, look for about −3 dB near the corner. An AC sweep computes steady sinusoidal behavior; it won't show startup.

For a second run, change to a pulse source stepping from 0 to 1 V. Start low, delay the first rising edge by 1 ms and keep it high for 10 ms. Run a transient analysis for 15 ms with a maximum step around 20 µs. At 2 ms, one time constant after the rise, expect about 0.63 V. After five time constants expect about 0.99 V. If the trace starts high, check how the simulator calculated its initial operating point.

No scope available? Substitute the [slow 100 kΩ and 100 µF circuit](/2026/12/06/electronic-components-in-context/) on the isolated battery bench. Its ten-second time constant lets a meter show the same shape. This checks the charging principle, not the actual 1 kHz attenuation. For the fast version use the [generator and scope procedure](/2026/12/13/measuring-electronic-circuits/) with no battery attached and both instruments referenced to the filter return. Compare the input and output amplitudes at each frequency.

### A design error you can introduce by combining two good circuits

Connect the filter input to the unloaded midpoint of the earlier divider on paper. From the filter's point of view, that divider acts like a half-supply source in series with 5 kΩ. To see where the resistance comes from, replace the ideal supply **in the drawing only** with a zero-volt source. The two 10 kΩ arms now both reach the reference, so they appear in parallel. Never short a physical battery to do this calculation.

The capacitor now charges through 5 kΩ plus 10 kΩ. Its time constant becomes 1.5 ms and its corner moves to about 106 Hz. The steady voltage can look right while the timing is wrong. This equivalent-source technique is called a Thévenin model. It gives you a compact way to describe what one part of a circuit presents to the next.

## Give a small analog signal room to move

Suppose a sensor produces 0.2 to 1.2 V. You want 0.4 to 2.4 V without drawing significant current from the sensor. A divider can only make the voltage smaller. An operational amplifier, or op-amp, can draw energy from a supply and use feedback to set a predictable gain.

Try this as a **simulation** first. Use an ideal op-amp in a non-inverting configuration. Connect the sensor to the + input. Connect a 10 kΩ feedback resistor from output to the − input and a second 10 kΩ resistor from the − input to return. For a model with supply terminals, use a 4.5 V supply and 0 V return.

~~~text
Sensor ──── (+)╲
               ╲────● Output
         ┌─ (−)╱    │
         │          │
         ●──[10 kΩ]─┘
         │
      [10 kΩ]
         │
        0 V
~~~

If the output is too low, the − input sees less than the + input and the amplifier raises its output. Feeding the output back to the − input counters the difference. While the amplifier is operating correctly, the feedback divider holds its midpoint close to the sensor voltage. Two equal resistors return half the output, so the output needs to be twice the input.

Try 0.2, 0.7 and 1.2 V. Expect 0.4, 1.4 and 2.4 V. Open the feedback connection in the simulation. The − input now sits near zero and a positive input drives a real amplifier toward its positive limit. An unconstrained ideal model may report an absurd voltage. Models only enforce the limitations they contain.

For hardware, check that the supply range includes the weakest battery, the input common-mode range includes every sensor voltage, and the output can swing to both endpoints with the actual load. Check gain stability and bandwidth. For a signal near 0 V, a part marketed as “single supply” still needs those checks. Consult the manufacturer's bypass and layout guidance before transferring the drawing to a board.

## Decide what a button press means

The [remote button](/2026/12/10/schematics-and-datasheets/) pulls KEY low when pressed. A controller should record one press per action. Mechanical contacts can open and close briefly during a single movement. A bare edge counter could record several presses.

A first software design samples every millisecond and accepts a new state only after ten consecutive matching samples. Keep a separate accepted state. If a sample differs from the current candidate, replace the candidate and restart its count at one. Report a press only when a newly accepted state changes from released to pressed. Require a debounced release before the next press.

Try this trace on paper: high at rest, low for three samples, high for two, low for fifty, then high for fifty. The first short low disappears. The long low produces one press, even though the input stays low for many samples. A legitimate pulse lasting five samples would also disappear. Choose the interval from observed bounce and the shortest event that matters. Ten samples is a starting requirement for this example.

For a hardware approach, combine an RC network with a Schmitt-trigger input. Check both the charge and discharge paths, since a closing switch may bypass the charging resistor. Avoid dumping a charged capacitor directly into the contacts. Check the input's guaranteed thresholds and permitted transition rates. A plain slow ramp into an unsuitable digital input can make the original problem worse.

## When the next design needs more

A resistor is enough here because brightness may vary. A digital circuit may need a regulated rail. A proposed 3.3 V linear regulator would have just 0.3 V of headroom at 3.6 V, before wiring losses. Check its maximum dropout at the required load and temperature, its own current consumption and its input and output capacitor requirements. If the input falls below the required output, a linear regulator can't raise it.

The switch has two intended states, but B is an analog voltage that varies continuously. Don't connect it to a digital input and assume “lit” means logic high. Compare the worst-case signal with guaranteed input thresholds and input limits. The separate KEY contact gives a defined logic level even when the LED is disconnected.

### Make a power budget for two operating states

Imagine the sensor board spends 90% of the time drawing 1 mA and the other 10% drawing 21 mA. The average is 0.9 × 1 + 0.1 × 21 = 3 mA. That figure is useful for estimating energy use. The regulator, wiring and local storage still have to deliver the 21 mA peaks. Add the indicator current if it was excluded, plus the regulator's own current. Don't count a branch twice.

A linear regulator dropping 5 V to 3.3 V at 21 mA dissipates about 36 mW from the load current alone. Scale the load to 210 mA and that becomes about 357 mW. The same circuit drawing now poses a different thermal question. Check the package and board layout against the thermal data. If losing this power is unacceptable, consider a switching converter and follow its reference layout closely. A breadboard full of long jumpers is a poor place to reproduce a fast switching power stage.

### Choosing the two resistors on the sensor board

What made [those two 472 parts](/2026/12/10/schematics-and-datasheets/#read-a-sensor-board-from-the-connector-in) a reasonable choice? Each 4.7 kΩ pull-up has two jobs. It must let the sensor pull its line low without drawing too much current. When the sensor lets go, the resistor must charge the line quickly enough for the next bit.

Suppose our 3.3 V board uses standard-mode I²C. Allow 100 pF per line for the devices, tracks and cable together. Assume each device can pull its line down to 0.4 V or less at 3 mA. These are inputs to the example. Check the actual devices before reusing the numbers.

**At the low end**, the smallest acceptable resistance is (3.3 − 0.4) V ÷ 0.003 A, about 967 Ω. With 4.7 kΩ, even a line pulled all the way to zero draws only about 0.70 mA. The resistor dissipates at most about 3.3² ÷ 4,700 = 2.3 mW at nominal values. Now you've got a figure to compare with the chip resistor's rating at the intended temperature.

**At the high end**, use the same charging curve as the filter. The time to go from 30% to 70% of the supply is about 0.847 × R × C. With 4.7 kΩ and 100 pF that's about 398 ns. It fits the 1,000 ns standard-mode limit, but exceeds the 300 ns fast-mode limit. [TI's pull-up calculation note](https://www.ti.com/lit/an/slva689/slva689.pdf) derives both boundaries.

Try a 2.2 kΩ part on paper. Expect about 186 ns and at most 1.5 mA per low line. Before changing the board, check the controller. Does it already have 4.7 kΩ pull-ups to the same rail? Two sets in parallel give 2.35 kΩ, so you might already have the faster rise time. Include all the modules and check tolerances before ordering anything.

### Choose a board you can assemble

For the first layout, put a 1206 and an 0603 footprint side by side on a printout. Lay the actual parts over them. Check the copper against the manufacturer's recommended pad pattern. The board outline may have room for both sizes. Your tweezers also need room beside the connector once it's installed.

For a sensor that comes only in a package with contacts hidden underneath, consider fitting the whole breakout to headers. You'll be able to unplug it while checking the rest of the circuit. If you choose the bare chip, budget for assembly and inspection before shrinking the board. Preserve an accessible point on each signal near the sensor, as well as at the connector. In [the last lesson](/2026/12/24/diagnose-a-dark-led/#the-sensor-that-never-answers) those two points let you check the track between them.

## Turn the prototype into a board

Before ordering a printed circuit board (PCB), draw the schematic and assign each part a footprint, the physical pattern of holes and pads. Print at actual size. Check the switch spacing, battery connector orientation and LED polarity against real parts. Label P, A, B and 0 V as accessible test points. Run electrical and layout rule checks, then compare the routed connections with the four-node table. A rule checker can't know that you want the LED facing the front panel.

### Review the board with a pencil

Trace the path from the battery connector through the switch, resistor and LED and back to the connector. Follow the return just as carefully as the outgoing track. Check the connector drawing from the mating side. Place a polarity mark where it remains visible after fitting the parts. Label the switch positions as seen from outside the case.

Next place a probe tip on each printed test point. Can you reach it when the switch is fitted? Can you clip to 0 V without touching the neighboring positive terminal? Leave space to disconnect the pack and check that the enclosure won't pinch the wires. Compare the paper outline with the actual board supports and mounting holes.

For an analog version, keep the feedback path short and run it away from fast digital transitions. Put bypass capacitors close to their supply pins with a short return. Give signals a continuous return path. A neatly routed trace crossing a gap in its return plane can force the return current to take a long detour.

### Bring up one function at a time

Start with the unpowered board. Inspect both sides under magnification. Check each supply net against its intended destination and look for unexpected continuity between neighboring pads. A capacitor can briefly draw test current, so interpret a momentary beep in the context of the schematic.

On the small indicator board, begin with the switch open. Verify supply polarity at the board before closing it. Then record the resistor drop and LED voltage. On a larger design, arrange removable links so you can validate the supply before attaching expensive loads. If the measured current exceeds your budget, remove power and identify the branch responsible.

| Version | Question to settle | Evidence to keep |
|---|---|---|
| Paper | Does the worst case meet the brief? | Assumptions, tolerances and limits |
| Simulation | Does the model behave as predicted? | Model names, input settings and plots |
| Breadboard | Which prediction fails with real parts? | Node readings, operating conditions and photos |
| First board | Did the layout preserve the design? | Inspection notes and a repeat of the breadboard tests |

A useful release note might read “Revision B moves the ground clip away from the switch; electrical values unchanged.” That tells the next builder exactly what to inspect. If you changed both the filter capacitor and the sensor, record separate tests so you can explain which change moved the cutoff.

Keep the passing breadboard intact. In the [last exercise](/2026/12/24/diagnose-a-dark-led/), you'll use it to find a fault with fewer measurements than a full retest.
