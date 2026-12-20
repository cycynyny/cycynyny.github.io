---
layout: archive
title: "Research"
permalink: /research/
author_profile: true
---

My work at Chico State brings together thermal-fluid research, engineering education, and [hands-on outreach](/outreach/). I work with students through the Carroll A. Curtis Thermal-Fluids Laboratory and the Chico Rocketry and Aerospace Club (CRAC).

## Thermal fluids and rocketry

### Thermal behavior of solid rocket motors
{: #thermal-response-in-small-scale-rocket-systems}

*CSU Research, Scholarship and Creative Activity (RSCA) Grant · 2026–2027 · $7,656 · Principal investigator*

When does the outside of a solid rocket motor reach its highest temperature? At Chico State, I study how heat moves through the motor casing during and after firing. Dr. Dennis O’Connor and I co-advise undergraduate honors researchers Saira Gill and Alex Chavez on this project.

In Fall 2026, Saira and Alex developed a transient thermal model in ANSYS Mechanical and examined how mesh resolution and time step affected their predictions. In their preliminary simulation, the outer casing reached its peak temperature about eight seconds after the applied heating ended.

<figure style="display:block;width:100%;max-width:620px;margin:1.5em auto;text-align:center;">
  <a href="/images/rsca-temperature-7-5s.png" aria-label="View the full-resolution temperature contour"><img src="/images/rsca-temperature-7-5s.png" width="1420" height="680" alt="Simulated motor cross section at 7.5 seconds. The inner surface is hotter than the outer casing." style="display:block;width:100%;height:auto;margin:0 auto;"></a>
  <figcaption style="margin-top:0.6em;text-align:center;"><em>Figure 1. Predicted temperature distribution at the end of heating (7.5 s). Preliminary simulation by Saira Gill and Alex Chavez.</em></figcaption>
</figure>

In Spring 2027, we plan to compare the model’s predictions with temperature measurements from static tests. We also plan to conduct flight tests later at the 2027 Intercollegiate Rocket Engineering Competition (IREC).

### Student research and presentations

- **Fin flutter in high-powered rocketry.** Alex Chavez received a 2025 Chico State Student Award for Research & Creativity for this work and co-authored the [2026 AIAA ASCEND paper](/publication/2026-c4-fin-flutter).
- **Vibration-based detection of defects in metal additive manufacturing.** John Elliott was first author on the [2025 ASME IMECE paper](/publication/2025-c6-vibrational). A Chico State Student Award for Research & Creativity supported his conference travel.
- **Surrogate drag modeling.** Pablo Adame, Ariana McAvoy, Enrique Borgzinner, and Kyle Chen presented the project at the [2026 CSU Statewide Student Research Competition](/people/#student-achievements). [Paper](/publication/2026-c1-surrogate-drag) · **Accepted** at ASME IMECE 2026.

## Supercritical CO₂ heat transfer

How far must carbon dioxide travel through a tube before its inlet conditions stop influencing local heat transfer? During my graduate research at Embry-Riddle Aeronautical University, I used computational fluid dynamics (CFD) to study this question for supercritical carbon dioxide (sCO₂) cooling in horizontal tubes.

Near the pseudocritical temperature, a small temperature change can cause a large change in fluid properties. As a result, the local heat transfer coefficient can keep changing even after the influence of the inlet has faded.

<figure style="display:block;width:100%;max-width:620px;margin:1.5em auto;text-align:center;">
  <img src="/images/sco2-entrance-regions.svg?v=2" alt="Black arrows show supercritical CO₂ flowing from an insulated inlet into a cooled tube. Blue arrows show heat leaving the wall downstream of the dashed line." style="display:block;width:100%;height:auto;margin:0 auto;">
  <figcaption style="margin-top:0.6em;text-align:center;"><em>Figure 2. Schematic of the computational domain for supercritical CO₂ cooling in a horizontal circular tube.</em></figcaption>
</figure>

### Where does the flow become fully developed?

**Before cooling begins**, the velocity profile develops along the insulated inlet. My [hydrodynamic development study](https://doi.org/10.1080/10407782.2023.2287534) found that this process required about 60 tube diameters under the cooling conditions studied. A shorter inlet could affect the heat transfer predictions downstream.

**Once cooling begins**, a second question arises. How do we decide when the thermal entrance region ends? In a [2025 study](https://doi.org/10.2514/6.2025-2844), we found that the usual estimate of 10 tube diameters could be too short. In one low-heat-flux case, the estimated length reached about 35 diameters using a 1% convergence criterion.

Our [2026 paper on criterion sensitivity](https://doi.org/10.2514/1.T7535) compared four ways of identifying thermal development. We examined how the estimated length changes when we track wall temperature or heat transfer coefficient against bulk temperature or enthalpy.

### How reliable is the comparison with experiments?

The same CFD solution can appear to agree more or less closely with an experiment depending on which temperatures enter the heat transfer calculation. My [work on model validation](https://doi.org/10.1115/1.4051637) showed why researchers should match the measurement locations and averaging methods used in the experiment.

### Collaborative research

In studies led by Nicholas C. Lopes, I contributed to investigations of [thermal boundary conditions](https://doi.org/10.1016/j.ijheatfluidflow.2024.109310), [water-cooled heat exchangers](https://doi.org/10.2514/1.T7211), and [neural networks and heat transfer correlations](https://doi.org/10.1016/j.applthermaleng.2024.125360).

[View all publications](/publications/)

## Engineering Education

### AI literacy in the engineering curriculum

*Chico State Office of Faculty Development · AI Curriculum Challenge · Fall 2025 · $12,000 · Co-principal investigator*

I co-led a project to integrate AI literacy across the mechanical engineering, mechatronic engineering, and advanced manufacturing curriculum. In MECH 208, I redesigned programming labs so that AI acts as a coach rather than an answer key. Guided prompts, expected-output comparisons, and common-error diagnostics help students debug on their own, building confidence in independent coding while reducing unproductive trial and error and answer copying.


## Outreach

Explore [Launchpad Chico](/outreach/#launchpad-chico){: #launchpad-chico } and [student-designed engineering outreach](/outreach/#student-designed-engineering-outreach){: #student-designed-engineering-outreach }.
