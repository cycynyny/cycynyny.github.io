---
layout: sectioned-archive
title: "Research"
permalink: /research/
author_profile: true
section_links:
  - id: supercritical-co-heat-transfer
    label: Supercritical CO₂ heat transfer
    short: Supercritical CO₂
  - id: aerospace-engineering-and-rocketry
    label: Aerospace engineering and rocketry
    short: Aerospace
  - id: engineering-education
    label: Engineering education and AI literacy
    short: Engineering education
  - id: research-opportunities
    label: Research opportunities
    short: Opportunities
---

My research spans thermal-fluid sciences, aerospace engineering, and engineering education. I use computational modeling and experimental methods to investigate how heat and fluid flow influence the performance of engineering systems, from heat exchangers operating with supercritical carbon dioxide to rocket motors. I am also interested in how engineering students develop the judgment to evaluate computational results as artificial intelligence becomes increasingly accessible.

At Chico State, I direct the Carroll A. Curtis Thermal-Fluids Laboratory and serve as a faculty advisor to the Chico Rocketry and Aerospace Club. Undergraduate researchers are actively involved in my work, from developing numerical models and designing experiments to presenting their findings at professional conferences.

<style>
.outreach-moved { display:none; }
.outreach-moved:target { display:block; }
</style>

## Supercritical CO₂ heat transfer

Engineers designing compact heat exchangers for supercritical carbon dioxide (sCO₂) need to know how far downstream the inlet affects heat transfer. One approach is to look for the point where the heat transfer coefficient levels off. Near the pseudocritical temperature, however, fluid properties change so rapidly that the coefficient can keep changing long after the inlet’s influence has faded.

In my doctoral research at Embry-Riddle Aeronautical University, I used computational fluid dynamics (CFD) to distinguish these effects in horizontal tubes. I examined two distances, each measured from a different starting point.

<figure style="max-width:620px;margin:1.5em auto;text-align:center;">
  <a href="/images/sco2-entrance-regions.svg?v=2" style="display:block;width:100%;" aria-label="Open full-size figure. Insulated inlet followed by uniform wall cooling in a horizontal tube."><img width="620" height="174" decoding="async" src="/images/sco2-entrance-regions.svg?v=2" alt="Insulated inlet followed by uniform wall cooling in a horizontal tube." style="display:block;width:100%;height:auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>The velocity profile develops in the insulated inlet. The thermal entrance region begins at the dashed line, where cooling starts.</em></figcaption>
</figure>

### How much tube length is enough?

In [our study of the insulated inlet](https://doi.org/10.1080/10407782.2023.2287534), the velocity profile needed about 60 tube diameters (60D) to develop under the conditions we studied. Shortening this section could change the predicted heat transfer downstream.

The second distance begins where cooling starts. Here, the usual estimate of 10D for thermal development could be too short. In [one low-heat-flux case](https://doi.org/10.2514/6.2025-2844), the thermal entrance region extended about 35D when we used a 1% tolerance.

<figure style="max-width:790px;margin:1.5em auto;text-align:center;">
  <a href="/images/sco2-coefficient.png" style="display:block;width:100%;" aria-label="Open full-size figure. Heat transfer coefficients for different inlet temperatures converge to a common downstream curve with a peak near the pseudocritical temperature."><img width="2160" height="802" decoding="async" loading="lazy" src="/images/sco2-coefficient.png" alt="Heat transfer coefficients for different inlet temperatures converge to a common downstream curve with a peak near the pseudocritical temperature." style="display:block;width:100%;height:auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Each colored segment represents a different inlet temperature. Excluding the developing region reveals a common downstream curve. The heat transfer coefficient h still peaks near the pseudocritical temperature (dashed line). Adapted from Chao et al. (2026), Fig. 2a–b.</em></figcaption>
</figure>

### Where does the inlet’s influence end?

We look for the first point where the heat transfer coefficient comes within a chosen tolerance of the downstream curve and stays there. How much does that choice matter?

In [our 2026 study](https://doi.org/10.2514/1.T7535), we compared four methods. We tracked either wall temperature or the heat transfer coefficient against bulk temperature or bulk enthalpy. For the 6 mm tube cooled at 8 MPa, the two fits shown below gave different results near the pseudocritical temperature.

<figure style="max-width:790px;margin:1.5em auto;text-align:center;">
  <a href="/images/sco2-tolerance.png" style="display:block;width:100%;" aria-label="Open full-size figure. The estimated entrance length peaks near 58 diameters for the temperature fit at 1% tolerance. The enthalpy fit shows a smoother trend."><img width="2160" height="936" decoding="async" loading="lazy" src="/images/sco2-tolerance.png" alt="The estimated entrance length peaks near 58 diameters for the temperature fit at 1% tolerance. The enthalpy fit shows a smoother trend." style="display:block;width:100%;height:auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Each marker gives the estimated thermal entrance length in tube diameters. The dashed lines mark the pseudocritical inlet condition and the 10D benchmark. Both panels use the same simulations and tolerances. Adapted from Chao et al. (2026), Fig. 4.</em></figcaption>
</figure>

Near the peak in the left panel, a 1% tolerance gave an entrance length of about 58D, more than seven times the estimate at 5%. Using bulk enthalpy produced a smoother trend. That difference matters when choosing the length of a test section.

### Comparing simulations with experiments

Two researchers can calculate different heat transfer coefficients from the same CFD solution simply by choosing different wall temperature measurements. In [our validation study](https://doi.org/10.1115/1.4051637), we showed why it matters to sample the simulation at the experimental measurement locations and apply the same averaging procedure.

### Collaborative research

In studies led by Nicholas C. Lopes, I contributed to investigations of [thermal boundary conditions](https://doi.org/10.1016/j.ijheatfluidflow.2024.109310), [water-cooled heat exchangers](https://doi.org/10.2514/1.T7211), and [neural networks and heat transfer correlations](https://doi.org/10.1016/j.applthermaleng.2024.125360).

### Research directions at Chico State

At Chico State, I plan to investigate how upstream conditions affect heat transfer farther along a cooled tube and how experiments can distinguish those effects from changes in fluid properties.

<span id="thermal-fluids-and-rocketry"></span>

## Aerospace engineering and rocketry

My undergraduate researchers and I investigate how rockets respond to heat, aerodynamic forces, and launch loads. Our recent projects follow a rocket from motor firing through its climb toward peak altitude.

### Heat transfer through a rocket motor casing
{: #thermal-response-in-small-scale-rocket-systems}

*CSU RSCA Grant · 2026–2027 · $7,656 · Principal investigator*
{: .research-funding}

A rocket motor’s outer casing can keep warming after the heat source shuts off. Heat stored in the liner continues to move outward. Alex Chavez and Saira Gill are studying this delay in their MECH 499H honors project, which I co-advise with Dr. Dennis O’Connor.

In Fall 2026, Alex and Saira built a transient thermal model in ANSYS Mechanical. They applied heat for the first 7.5 seconds of a 60-second simulation. Preliminary simulations indicated that the outer casing would reach its peak temperature of 34.75 °C at 15.94 seconds, about 8.4 seconds after heating ended.

<figure style="max-width:760px;margin:1.5em auto;text-align:center;">
  <a href="/images/rocketry-casing.png" style="display:block;width:100%;" aria-label="Open full-size figure. Motor cross sections at 7.500 and 15.685 seconds on a shared scale from 21.951 to 62.800 °C. The casing warms as the inner surface cools."><img width="1100" height="620" decoding="async" loading="lazy" src="/images/rocketry-casing.png" alt="Motor cross sections at 7.500 and 15.685 seconds on a shared scale from 21.951 to 62.800 °C. The casing warms as the inner surface cools." style="display:block;width:100%;height:auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>At the end of heating, the inner surface is hotter than the outer casing. About eight seconds later, the temperature difference across the wall has narrowed. Both views share the same scale. ANSYS Mechanical 2026 R1 · Alex Chavez and Saira Gill · Fall 2026.</em></figcaption>
</figure>

Alex and Saira also checked how the mesh and time step affected the predicted peak. The next step is to compare the simulated temperature history with measurements from static tests planned for Spring 2027.

### How much do airbrakes change drag?

A rocket team can deploy airbrakes during ascent to limit how high the rocket climbs. To understand how much control the airbrakes provide, John Elliott and colleagues used computational fluid dynamics to simulate four deployment settings on the Chico State team’s rocket, SERVAL.

<figure style="max-width:620px;margin:1.5em auto;text-align:center;">
  <a href="/images/rocketry-pathlines.png" style="display:block;width:100%;" aria-label="Open full-size figure. Simulated flow paths around the partially deployed airbrakes on SERVAL."><img width="771" height="318" decoding="async" loading="lazy" src="/images/rocketry-pathlines.png" alt="Simulated flow paths around the partially deployed airbrakes on SERVAL." style="display:block;width:100%;height:auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Simulated airflow around SERVAL with the airbrakes 66% deployed. Elliott et al., ASME IMECE 2026, Fig. 7.</em></figcaption>
</figure>

At both speeds studied, the predicted drag coefficient roughly doubled from fully retracted to fully deployed. The reference area increased by only 8.6%. To predict drag, the team had to account for how the deployed airbrakes altered the flow around the rocket.

<figure style="max-width:740px;margin:1.5em auto;text-align:center;">
  <a href="/images/rocketry-drag.png" style="display:block;width:100%;" aria-label="Open full-size figure. From zero to full deployment, predicted drag coefficient rises from 0.369 to 0.733 at Mach 0.30 and from 0.377 to 0.762 at Mach 0.77."><img width="1980" height="700" decoding="async" loading="lazy" src="/images/rocketry-drag.png" alt="From zero to full deployment, predicted drag coefficient rises from 0.369 to 0.733 at Mach 0.30 and from 0.377 to 0.762 at Mach 0.77." style="display:block;width:100%;height:auto;background:white;"></a>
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

## Engineering education and AI literacy
{: #engineering-education}

A rocket is slowing down, but its altitude is still increasing. Is there a bug in the MATLAB code? In my introductory computing course, students can answer that question by checking the sign of the vertical velocity. As long as it remains positive, the rocket is still climbing.

Suppose an AI tool suggests changing the code so that altitude falls as the rocket slows. What evidence would a student use to challenge that advice?

### AI literacy in the engineering curriculum

*AI Curriculum Challenge · Chico State Office of Faculty Development · Fall 2025 · $12,000 · Co-PI*
{: .research-funding}

I co-led a project to integrate AI literacy across mechanical engineering, mechatronic engineering, and advanced manufacturing. In [MECH 208](/teaching/mech208), I redesigned MATLAB labs to give students practice checking their own results. Students may ask AI tools to explain an error message or suggest another approach. They document which tool they used and how it helped and remain responsible for explaining why their solution works.

<figure style="max-width:790px;margin:1.5em auto;">
  <a href="/images/engineering-judgment.svg" style="display:block;width:100%;"><img width="528" height="244" decoding="async" loading="lazy" src="/images/engineering-judgment.svg" style="display:block;width:100%;height:auto;" alt="Developing engineering judgment across the curriculum. MECH 208 students check that altitude increases while vertical velocity is positive. MECH 338 students test whether grid refinement changes the conclusion about the 100 °C limit. MECH 498 students explain inlet pressure recovery using the shock pattern."></a>
</figure>

In [MECH 338](/teaching/mech338), students test whether a finer computational grid changes a thermal design decision. In the [MECH 498](/teaching/mech498) propulsion project, students choose the equations and make their own design decisions. If they consult an AI tool, they explain how they checked, changed, or rejected its suggestions.

### Research directions

Does predicting a physical trend before running a program help students catch errors in AI-generated code? I am particularly interested in whether students carry that habit into unfamiliar engineering problems when they work without AI assistance.

## Research opportunities

### Undergraduate research

I welcome inquiries from Chico State students interested in thermal-fluid sciences, aerospace engineering, and computational modeling. Depending on the project, students may develop numerical models, design experiments, analyze experimental data, and present their findings at regional and national conferences.

If you are interested in joining a research project, please [email me](mailto:ychao@csuchico.edu) with a brief introduction, your academic background, and the research questions or engineering problems that interest you.

[Meet the research students →](/people/)

### Research collaborations

I welcome opportunities to collaborate with faculty, researchers, and industry partners in supercritical fluid heat transfer, aerospace thermal systems, and engineering education. I am particularly interested in collaborations that combine computational and experimental approaches and provide opportunities for undergraduate research.

[View publications →](/publications/) &nbsp; [Contact me →](mailto:ychao@csuchico.edu)

<a class="outreach-moved" id="outreach" href="/outreach/">Visit Outreach →</a>
<a class="outreach-moved" id="launchpad-chico" href="/outreach/#launchpad-chico">Visit Launchpad Chico →</a>
<a class="outreach-moved" id="student-designed-engineering-outreach" href="/outreach/#student-designed-engineering-outreach">Visit student-designed engineering outreach →</a>

<script>
(function () {
  function followLegacyOutreachLink() {
    var oldLink = document.getElementById(window.location.hash.slice(1));
    if (oldLink && oldLink.classList.contains('outreach-moved')) window.location.replace(oldLink.href);
  }
  followLegacyOutreachLink();
  window.addEventListener('hashchange', followLegacyOutreachLink);
})();
</script>
