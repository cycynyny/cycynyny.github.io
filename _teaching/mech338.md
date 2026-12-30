---
title: "MECH 338 -- Heat Transfer"
collection: teaching
layout: sectioned-course
section_links:
  - id: engineering-problem-solving
    label: "Engineering problem-solving"
    short: "Problem-solving"
  - id: thermal-design-of-a-finned-electric-water-heater
    label: "Thermal design project"
    short: "Thermal design"
  - id: student-perspectives
    label: "Student perspectives"
    short: "Perspectives"
  - id: topics-covered
    label: "Topics covered"
    short: "Topics covered"
  - id: course-details
    label: "Course details"
    short: "Course details"
type: "Undergraduate course"
teaching_term: "Teaching since Fall 2024"
permalink: /teaching/mech338
venue: "California State University, Chico, Department of Mechanical and Mechatronic Engineering and Advanced Manufacturing"
date: 2024-08-01
location: "Chico, CA"
---

Where will a heater run hottest? How long will a hot part take to cool in water? In MECH 338, I use questions like these to introduce conduction, convection, and radiation. Students sketch the system, identify where energy enters and leaves, and decide which assumptions they can justify.

## Engineering problem-solving

Can a single temperature describe a cooling sphere? In class, I ask students to predict how the center and surface temperatures change when two spheres of the same size, one polystyrene and one copper, cool under the same conditions.

The Biot number compares the resistance to conduction inside the sphere with the resistance to convection at its surface. When it is below 0.1, we can usually treat the temperature as uniform throughout the sphere as it cools. This approximation is called the lumped capacitance method.

<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:1.25em;margin:1.4em auto;max-width:820px;">
  <figure style="display:block;flex:1.25 1 300px;min-width:0;max-width:420px;margin:0;text-align:center;">
    <a href="/images/mech338-cooling-spheres.webp" aria-label="Enlarge the lecture sketch comparing two cooling spheres"><img width="1065" height="998" decoding="async" src="/images/mech338-cooling-spheres.webp" alt="The center of the polystyrene sphere stays warmer than its surface. In copper the center and surface temperature curves nearly coincide." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
    <figcaption style="margin-top:0.6em;"><em>From my lecture notes. The center (blue) and surface (black) cool together in copper under the conditions shown.</em></figcaption>
  </figure>
  <figure style="display:block;flex:1 1 270px;min-width:0;max-width:350px;margin:0;text-align:center;">
    <a href="/images/mech338-biot-calculation.webp" aria-label="Enlarge the handwritten brass sphere calculation"><img width="1104" height="1644" decoding="async" loading="lazy" src="/images/mech338-biot-calculation.webp" alt="Handwritten solution for a brass sphere in a water bath. A Biot number of 0.018 justifies using a single temperature, estimated at 166.4 °F after two minutes." style="display:block;width:100%;height:auto;margin:0 auto;"></a>
    <figcaption style="margin-top:0.6em;"><em>In Homework 5, a student checks the same assumption for a brass sphere before predicting its temperature after two minutes. Shared anonymously with permission.</em></figcaption>
  </figure>
</div>

## Thermal design of a finned electric water heater

For the Fall 2026 computational project, I asked students whether a stainless steel heater plate could stay below 100 °C while supplying 80 kW/m² to water at 20 °C. They used symmetry to model a small section of the plate, wrote energy balances for 27 nodes, and solved the resulting equations in MATLAB.

<figure style="display:block;width:100%;max-width:585px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech338-heater-geometry.webp" aria-label="Enlarge finned heater geometry and grid"><img width="1380" height="816" decoding="async" loading="lazy" src="/images/mech338-heater-geometry.webp" alt="Finned heater geometry and grid. The red region spans half a fin and half the gap to the next fin. The grid has 27 numbered nodes." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>From the project handout. The two symmetry planes bound the section students modeled.</em></figcaption>
</figure>

The model predicted a maximum temperature of 110.7 °C for a bare plate. Adding fins brought that prediction down to about 82.5 °C. Students checked that convection removed the full 320 W per meter supplied to the modeled section.

<figure style="display:block;width:100%;max-width:295px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech338-temperature.webp" aria-label="Enlarge temperature map of the fin and plate"><img width="837" height="915" decoding="async" loading="lazy" src="/images/mech338-temperature.webp" alt="Temperature map of the fin and plate. The tip is coolest and the bottom surface midway between fins is hottest." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>The hottest point lies midway between fins, where heat must travel farthest along the plate to reach a fin.</em></figcaption>
</figure>

### How fine should the grid be?

Students tested four grid spacings. One student extended the study to six, increasing the number of nodes from 27 to 14,721. The predicted peak temperature changed by just 0.85 °C. For deciding whether the plate stayed below 100 °C, the original grid was sufficient.

<figure style="display:block;width:100%;max-width:740px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech338-grid-refinement.webp" aria-label="Enlarge grid refinement plot"><img width="1299" height="849" decoding="async" loading="lazy" src="/images/mech338-grid-refinement.webp" alt="Grid refinement plot. The maximum temperature approaches 82.53 °C as the spacing decreases from 1 to 0.03125 mm." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Each point represents a separate calculation. The finest grid is on the left.</em></figcaption>
</figure>

### When does a simpler model work?

Using the fin base temperature from the two-dimensional model, students applied one-dimensional fin theory. In the example below, the two methods agreed on the heat loss from the fin to within 0.25%. Students still needed the full plate model to locate the hot spot between fins.

<figure style="display:block;width:100%;max-width:740px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech338-fin-profiles.webp" aria-label="Enlarge fin temperature profiles"><img width="1377" height="911" decoding="async" loading="lazy" src="/images/mech338-fin-profiles.webp" alt="Fin temperature profiles. The centerline, surface, and average temperatures closely follow the one-dimensional prediction from base to tip." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Temperature along the fin, from the base at 0 mm to the tip at 6 mm.</em></figcaption>
</figure>

*The three student plots are reproduced anonymously with permission. The fin temperature plot’s legend was reformatted for readability. Select any figure to enlarge it.*

## Student perspectives

In course evaluations from Fall 2024 through Spring 2026, students often described how working through examples helped them understand where equations come from and when to use them. They also valued connections to current engineering problems. On MATLAB assignments, some students appreciated the freedom to develop their own solutions, while others wanted more guided practice before working independently.

## Topics covered

- Conduction: steady-state and transient analysis, including numerical methods for 2D problems
- Convection: internal and external flows, forced and natural
- Radiation: blackbody, gray surfaces, view factors
- Combined-mode heat transfer
- Heat exchangers: LMTD and NTU methods
- Fins and extended surfaces

## Course details

- **Units:** 3 (1 lecture + 1 activity section)
- **Offered:** Every semester since Fall 2024
- **Prerequisites:** CIVL 321 Fluid Mechanics, MATH 260 Elementary Differential Equations, and MECH 332 Thermodynamics
