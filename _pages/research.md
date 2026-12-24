---
layout: archive
title: "Research"
permalink: /research/
author_profile: true
---

<style>
/* Research archive only. Sizes scale with the site's base type. */
#main .archive {
  --research-heading: #303940;
  --research-muted: #575f66;
  --research-rule: #d6dce0;
}
html[data-theme="dark"] #main .archive {
  --research-heading: #fff;
  --research-muted: #e1e5e8;
  --research-rule: #797f84;
}
#main .archive > h1.page__title {
  font-size: 1.778em;
  line-height: 1.18;
  margin-bottom: .5em;
  color: var(--research-heading);
}
#main .archive > h2 {
  font-size: 1.5em;
  line-height: 1.24;
  margin: 1.25em 0 .5em;
  color: var(--research-heading);
}
#main .archive > h2 ~ h2 {
  border-top: 1px solid var(--research-rule);
  margin-top: 1.65em;
  padding-top: 1.05em;
}
#main .archive > h3 {
  font-size: 1.222em;
  line-height: 1.3;
  margin: 1.55em 0 .42em;
  color: var(--research-heading);
}
#main .archive > h2 + h3 { margin-top: .85em; }
#main .archive > h3 + p, #main .archive > h2 + p { margin-top: 0; }
#main .archive > p.research-project { margin: .72em 0; }
#main .archive > h3 + p.research-project { margin-top: 0; }
#main .archive > p.research-funding, #main .archive > figure > figcaption {
  color: var(--research-muted);
  font-size: .889em;
  line-height: 1.45;
}
#main .archive > p.research-funding { margin-bottom: .85em; }
#main .archive > p.research-funding + p { margin-top: 0; }
@media (max-width: 48em) {
  #main .archive > h1.page__title { font-size: 1.7em; }
  #main .archive > h2 { font-size: 1.4em; }
  #main .archive > h3 { font-size: 1.19em; }
  #main .archive > h2 ~ h2 { margin-top: 1.35em; padding-top: .9em; }
  #main .archive > p.research-funding, #main .archive > figure > figcaption { font-size: max(.9em, 15px); }
}
</style>

My work at Chico State brings together thermal-fluid research, engineering education, and [hands-on outreach](/outreach/). I work with students through the Carroll A. Curtis Thermal-Fluids Laboratory and the Chico Rocketry and Aerospace Club (CRAC).

<span id="thermal-fluids-and-rocketry"></span>

## Aerospace engineering and rocketry

At Chico State, I work with undergraduate researchers and the Chico Rocketry and Aerospace Club to study how rockets respond to heat, aerodynamic forces, and launch loads. Our recent projects follow a rocket from motor firing through its climb toward peak altitude.

### Heat transfer through a rocket motor casing
{: #thermal-response-in-small-scale-rocket-systems}

*CSU RSCA Grant · 2026–2027 · $7,656 · Principal investigator*
{: .research-funding}

A rocket motor’s outer casing can keep warming after the heat source shuts off. Heat stored in the liner continues to move outward. [Alex Chavez](https://www.linkedin.com/in/alexchavez1125/) and [Saira Gill](https://www.linkedin.com/in/sairarkgill/) are studying this delay in their MECH 499H honors project, which I co-advise with Dr. Dennis O’Connor.

In Fall 2026, Alex and Saira built a transient thermal model in ANSYS Mechanical. They applied heat for the first 7.5 seconds of a 60-second simulation. Preliminary simulations indicated that the outer casing would reach its peak temperature of 34.75 °C at 15.94 seconds, about 8.4 seconds after heating ended.

<figure style="max-width:760px;margin:1.5em auto;text-align:center;">
  <a href="/images/rocketry-casing.png" aria-label="Open full-size figure. Motor cross sections at 7.500 and 15.685 seconds on a shared scale from 21.951 to 62.800 °C. The casing warms as the inner surface cools."><img src="/images/rocketry-casing.png" alt="Motor cross sections at 7.500 and 15.685 seconds on a shared scale from 21.951 to 62.800 °C. The casing warms as the inner surface cools." style="display:block;width:100%;height:auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>At the end of heating, the inner surface is hotter than the outer casing. About eight seconds later, the temperature difference across the wall has narrowed. Both views share the same scale. ANSYS Mechanical 2026 R1 · Alex Chavez and Saira Gill · Fall 2026.</em></figcaption>
</figure>

Alex and Saira also checked how the mesh and time step affected the predicted peak. The next step is to compare the simulated temperature history with measurements from static tests planned for Spring 2027.

### How much do airbrakes change drag?

A rocket team can deploy airbrakes during ascent to limit how high the rocket climbs. To understand how much control the airbrakes provide, John Elliott and colleagues used computational fluid dynamics to simulate four deployment settings on the Chico State team’s rocket, SERVAL.

<figure style="max-width:620px;margin:1.5em auto;text-align:center;">
  <a href="/images/rocketry-pathlines.png" aria-label="Open full-size figure. Simulated flow paths around the partially deployed airbrakes on SERVAL."><img src="/images/rocketry-pathlines.png" alt="Simulated flow paths around the partially deployed airbrakes on SERVAL." style="display:block;width:100%;height:auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Simulated airflow around SERVAL with the airbrakes 66% deployed. Elliott et al., ASME IMECE 2026, Fig. 7.</em></figcaption>
</figure>

At both speeds studied, the predicted drag coefficient roughly doubled from fully retracted to fully deployed. The reference area increased by only 8.6%. To predict drag, the team had to account for how the deployed airbrakes altered the flow around the rocket.

<figure style="max-width:740px;margin:1.5em auto;text-align:center;">
  <a href="/images/rocketry-drag.png" aria-label="Open full-size figure. From zero to full deployment, predicted drag coefficient rises from 0.369 to 0.733 at Mach 0.30 and from 0.377 to 0.762 at Mach 0.77."><img src="/images/rocketry-drag.png" alt="From zero to full deployment, predicted drag coefficient rises from 0.369 to 0.733 at Mach 0.30 and from 0.377 to 0.762 at Mach 0.77." style="display:block;width:100%;height:auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Predicted drag coefficients from Elliott et al., ASME IMECE 2026, Table 5. Lines connect simulated cases.</em></figcaption>
</figure>

<span id="student-research-and-presentations"></span>

### Other undergraduate research

**Flight altitude.** Kyle Chen, Ariana McAvoy, Pablo Adame, and Enrique Borgzinner presented their [surrogate drag model](/publication/2026-c1-surrogate-drag) at the 2026 CSU Statewide Student Research Competition. Their model uses CFD results to estimate the highest altitude a rocket will reach.
{: .research-project}

**Fin flutter.** Saira Gill and colleagues modeled how elliptical rocket fins respond to aerodynamic forces. Alex Chavez received a 2025 Chico State Student Award for Research &amp; Creativity for this work and co-authored the [2026 AIAA ASCEND paper](/publication/2026-c4-fin-flutter).
{: .research-project}

**Structural failure.** Parker Truscott and colleagues compared a simplified model with finite element simulations to predict where a cantilever beam might fail under launch loads.
{: .research-project}

In November 2026, Chico State students presented the airbrake, drag modeling, and structural failure projects at ASME IMECE in Vancouver. [Meet the student researchers →](/people/#student-achievements)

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
{: .research-funding}

I co-led a project to integrate AI literacy across the mechanical engineering, mechatronic engineering, and advanced manufacturing curriculum. In MECH 208, I redesigned programming labs so that AI acts as a coach rather than an answer key. Guided prompts, expected-output comparisons, and common-error diagnostics help students debug on their own, building confidence in independent coding while reducing unproductive trial and error and answer copying.


## Outreach

Explore [Launchpad Chico](/outreach/#launchpad-chico){: #launchpad-chico } and [student-designed engineering outreach](/outreach/#student-designed-engineering-outreach){: #student-designed-engineering-outreach }.
