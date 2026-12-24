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

Engineers designing compact heat exchangers for supercritical carbon dioxide (sCO₂) need to know how far downstream the inlet affects heat transfer. One approach is to look for the point where the heat transfer coefficient levels off. Near the pseudocritical temperature, however, fluid properties change so rapidly that the coefficient can keep changing long after the inlet’s influence has faded.

In my doctoral research at Embry-Riddle Aeronautical University, I used computational fluid dynamics (CFD) to distinguish these effects in horizontal tubes. I examined two distances, each measured from a different starting point.

<figure style="max-width:620px;margin:1.5em auto;text-align:center;">
  <a href="/images/sco2-entrance-regions.svg?v=2" aria-label="Open full-size figure. Insulated inlet followed by uniform wall cooling in a horizontal tube."><img src="/images/sco2-entrance-regions.svg?v=2" alt="Insulated inlet followed by uniform wall cooling in a horizontal tube." style="display:block;width:100%;height:auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>The velocity profile develops in the insulated inlet. The thermal entrance region begins at the dashed line, where cooling starts.</em></figcaption>
</figure>

### How much tube length is enough?

In [our study of the insulated inlet](https://doi.org/10.1080/10407782.2023.2287534), the velocity profile needed about 60 tube diameters (60D) to develop under the conditions we studied. Shortening this section could change the predicted heat transfer downstream.

The second distance begins where cooling starts. Here, the usual estimate of 10D for thermal development could be too short. In [one low-heat-flux case](https://doi.org/10.2514/6.2025-2844), the thermal entrance region extended about 35D when we used a 1% tolerance.

<figure style="max-width:790px;margin:1.5em auto;text-align:center;">
  <a href="/images/sco2-coefficient.png" aria-label="Open full-size figure. Heat transfer coefficients for different inlet temperatures converge to a common downstream curve with a peak near the pseudocritical temperature."><img src="/images/sco2-coefficient.png" alt="Heat transfer coefficients for different inlet temperatures converge to a common downstream curve with a peak near the pseudocritical temperature." style="display:block;width:100%;height:auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Each colored segment represents a different inlet temperature. Excluding the developing region reveals a common downstream curve. The heat transfer coefficient h still peaks near the pseudocritical temperature (dashed line). Adapted from Chao et al. (2026), Fig. 2a–b.</em></figcaption>
</figure>

### Where does the inlet’s influence end?

We look for the first point where the heat transfer coefficient comes within a chosen tolerance of the downstream curve and stays there. How much does that choice matter?

In [our 2026 study](https://doi.org/10.2514/1.T7535), we compared four methods. We tracked either wall temperature or the heat transfer coefficient against bulk temperature or bulk enthalpy. For the 6 mm tube cooled at 8 MPa, the two fits shown below gave different results near the pseudocritical temperature.

<figure style="max-width:790px;margin:1.5em auto;text-align:center;">
  <a href="/images/sco2-tolerance.png" aria-label="Open full-size figure. The estimated entrance length peaks near 58 diameters for the temperature fit at 1% tolerance. The enthalpy fit shows a smoother trend."><img src="/images/sco2-tolerance.png" alt="The estimated entrance length peaks near 58 diameters for the temperature fit at 1% tolerance. The enthalpy fit shows a smoother trend." style="display:block;width:100%;height:auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Each marker gives the estimated thermal entrance length in tube diameters. The dashed lines mark the pseudocritical inlet condition and the 10D benchmark. Both panels use the same simulations and tolerances. Adapted from Chao et al. (2026), Fig. 4.</em></figcaption>
</figure>

Near the peak in the left panel, a 1% tolerance gave an entrance length of about 58D, more than seven times the estimate at 5%. Using bulk enthalpy produced a smoother trend. That difference matters when choosing the length of a test section.

### Comparing simulations with experiments

Two researchers can calculate different heat transfer coefficients from the same CFD solution simply by choosing different wall temperature measurements. In [our validation study](https://doi.org/10.1115/1.4051637), we showed why it matters to sample the simulation at the experimental measurement locations and apply the same averaging procedure.

### Collaborative research

In studies led by Nicholas C. Lopes, I contributed to investigations of [thermal boundary conditions](https://doi.org/10.1016/j.ijheatfluidflow.2024.109310), [water-cooled heat exchangers](https://doi.org/10.2514/1.T7211), and [neural networks and heat transfer correlations](https://doi.org/10.1016/j.applthermaleng.2024.125360).

### Research directions at Chico State

At Chico State, I plan to investigate how upstream conditions affect heat transfer farther along a cooled tube and how experiments can distinguish those effects from changes in fluid properties.

[View all publications →](/publications/)

## Engineering Education

### AI literacy in the engineering curriculum

*Chico State Office of Faculty Development · AI Curriculum Challenge · Fall 2025 · $12,000 · Co-principal investigator*

I co-led a project to integrate AI literacy across the mechanical engineering, mechatronic engineering, and advanced manufacturing curriculum. In MECH 208, I redesigned programming labs so that AI acts as a coach rather than an answer key. Guided prompts, expected-output comparisons, and common-error diagnostics help students debug on their own, building confidence in independent coding while reducing unproductive trial and error and answer copying.


## Outreach

Explore [Launchpad Chico](/outreach/#launchpad-chico){: #launchpad-chico } and [student-designed engineering outreach](/outreach/#student-designed-engineering-outreach){: #student-designed-engineering-outreach }.
