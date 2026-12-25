---
title: "MECH 498 -- Introduction to Aerospace Propulsion"
collection: teaching
type: "Undergraduate elective"
teaching_term: "Developed and first offered Fall 2026"
permalink: /teaching/mech498
venue: "California State University, Chico, Department of Mechanical and Mechatronic Engineering and Advanced Manufacturing"
date: 2026-08-01
location: "Chico, CA"
---

I developed this elective for mechanical engineering students who want to understand how jet engines work. When I first taught it in Fall 2026, all 25 students were new to aerospace engineering. We started with concepts they already knew from thermodynamics and fluid mechanics. By the end of the semester, their task was to design a turbojet engine for supersonic cruise.

## From fundamentals to propulsion systems

I often begin with a question students can reason through before reaching for an equation. Why did turbojets replace propellers for high-speed flight? What happens as the blade tips approach the speed of sound? Students use hand calculations and MATLAB to test their predictions and explain the results.

- **Thermodynamics.** Stagnation properties, conservation laws, entropy, and losses.
- **Compressible flow.** Isentropic, Fanno, and Rayleigh flow, shocks, and boundary layers.
- **Engine performance.** Ramjet, turbojet, and turbofan cycles, efficiency, and range.
- **Turbomachinery.** Velocity triangles, blade work, and axial compressor design.

## Selected teaching examples

### Ramjet performance

Does the flight speed that maximizes specific thrust also minimize fuel consumption per unit of thrust? Students compare the peaks of the blue curves with the lowest points of the orange curves. They then investigate how losses in the inlet, combustion chamber, and nozzle affect engine performance.

<figure style="display:block;width:100%;max-width:620px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech498-ramjet.webp" aria-label="Enlarge ramjet performance plot"><img src="/images/mech498-ramjet.webp" width="1600" height="1199" alt="For each of three maximum temperatures, specific thrust peaks at a lower Mach number than the minimum in thrust-specific fuel consumption." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Specific thrust (blue, left axis) and thrust-specific fuel consumption (orange, right axis) versus flight Mach number. Line styles distinguish three maximum temperatures.</em></figcaption>
</figure>

<link rel="stylesheet" href="/assets/css/ramjet-chart.css">
<figure id="ramjet-chart" hidden>
  <p>Try it yourself. Raise the maximum temperature or add losses, and watch where each curve peaks or bottoms out.</p>
  <div class="ramjet-controls">
    <div class="wide">
      <label for="ramjet-mach">Flight Mach number <output for="ramjet-mach"></output></label>
      <input type="range" id="ramjet-mach" name="mach" min="1" max="8" step="0.01" value="2" autocomplete="off">
    </div>
    <div class="wide">
      <label for="ramjet-tmax">Maximum temperature <output for="ramjet-tmax"></output></label>
      <input type="range" id="ramjet-tmax" name="tmax" min="1800" max="3000" step="50" value="2000" autocomplete="off">
    </div>
    <p>Total pressure kept through each component</p>
    <div>
      <label for="ramjet-inlet">Inlet <output for="ramjet-inlet"></output></label>
      <input type="range" id="ramjet-inlet" name="inlet" min="70" max="100" step="1" value="100" autocomplete="off">
    </div>
    <div>
      <label for="ramjet-combustor">Combustion chamber <output for="ramjet-combustor"></output></label>
      <input type="range" id="ramjet-combustor" name="combustor" min="70" max="100" step="1" value="100" autocomplete="off">
    </div>
    <div>
      <label for="ramjet-nozzle">Nozzle <output for="ramjet-nozzle"></output></label>
      <input type="range" id="ramjet-nozzle" name="nozzle" min="70" max="100" step="1" value="100" autocomplete="off">
    </div>
  </div>
  <div class="ramjet-values">
    <span>Specific thrust <strong class="ramjet-thrust"></strong></span>
    <span>Fuel consumption <strong class="ramjet-tsfc"></strong></span>
    <button type="button">Reset</button>
  </div>
  <svg role="img" aria-label="Specific thrust and thrust-specific fuel consumption versus flight Mach number for the selected temperature and pressure losses. The values at the selected Mach number appear above the plots."></svg>
  <p class="ramjet-key">Dashed line: same temperature, no pressure losses</p>
  <figcaption><em>Calculated for γ = 1.4, 220 K ambient air, and a fuel heating value of 45,000 kJ/kg, with exhaust expanded to ambient pressure. Pressure losses are held constant at every Mach number, a simplification.</em></figcaption>
</figure>
<script defer src="/assets/js/ramjet-chart.js"></script>

### Axial compressor aerodynamics

How does the same airflow look to an observer moving with a rotor blade and one standing beside the engine? Students draw velocity triangles in both frames of reference, then use them to explain how the rotor transfers energy to the air and how the stator redirects the flow.

<figure style="display:block;width:100%;max-width:620px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech498-compressor.webp" aria-label="Enlarge compressor velocity diagram"><img src="/images/mech498-compressor.webp" width="1600" height="1089" alt="Velocity triangles at the rotor inlet and exit show the relationship between absolute velocity, blade speed, and relative velocity. The stator turns the flow toward the axial direction." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Velocity triangles through an axial compressor stage. Black arrows show absolute velocity, teal arrows show velocity relative to the rotor, and orange arrows show blade speed.</em></figcaption>
</figure>

## Engineering documentation and professional practice

During my graduate studies at Embry-Riddle Aeronautical University, I learned from professors who brought decades of industry experience into the classroom. Their emphasis on precision, consistency, and professional engineering documentation continues to influence how I teach.

In MECH 498, students follow a prescribed engineering documentation format for homework assignments and project reports. Handwritten work requires uppercase lettering, complete problem statements, clearly organized calculations, and appropriate references. Students are expected to minimize errors and present their work with sufficient clarity for another engineer to follow and verify their reasoning.

My goal is to help students develop the discipline and attention to detail that professional engineering practice demands.

<figure style="display:block;width:100%;max-width:620px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech498-engineering-documentation.webp" aria-label="Enlarge the handwritten engineering analysis"><img src="/images/mech498-engineering-documentation.webp" width="1082" height="984" alt="Handwritten problem statement, labeled sketch of an oblique shock reflecting from a wall, and the first steps of the solution with a numbered equation." style="display:block;width:100%;height:auto;margin:0 auto;"></a>
  <figcaption style="margin-top:0.6em;"><em>An example of handwritten engineering analysis from MECH 498, illustrating the documentation standards expected throughout the course. Reproduced with student permission.</em></figcaption>
</figure>

## Final design project

Each student designs a turbojet to deliver 50 kN of thrust at Mach 2 and an altitude of 11 km. Students build a MATLAB Live Script to evaluate the engine cycle and size the first compressor stage. In a technical report, they explain their assumptions and defend their design choices.

### Which inlet preserves more total pressure?

One student compared a pitot inlet with a wedge inlet. The pitot inlet slows the flow through a single normal shock. The wedge splits the compression between an oblique shock and a normal shock, reducing the total pressure loss.

<figure style="display:block;width:100%;max-width:660px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech498-project-inlet.webp" aria-label="Enlarge the inlet pressure recovery plot"><img src="/images/mech498-project-inlet.webp" width="1129" height="743" loading="lazy" alt="The wedge inlet recovery curve peaks at 16.4 degrees and stays above the horizontal pitot inlet line throughout the 6 to 20 degree range." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>The best wedge angle in the student’s study was 16.4°. At that angle the inlet recovered 87.6% of the freestream total pressure, compared with 69.9% for the pitot inlet.</em></figcaption>
</figure>

### How does the flow change from hub to tip?

The student found an eight-stage compressor design that met all seven requirements. None of the designs tested met them with fewer stages. The first-stage rotor turns at one angular speed, but its tip travels faster than its hub. The velocity triangles show how the flow meets the blade at each radius.

<figure style="display:block;width:100%;max-width:740px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech498-project-rotor.webp" aria-label="Enlarge the rotor sections and velocity triangles"><img src="/images/mech498-project-rotor.webp" width="1299" height="1299" loading="lazy" alt="Rotor blade sections with inlet and exit velocity triangles at the hub, mean radius, and tip. Blade speed increases from 289 to 369 to 448 m/s." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>The three rotor sections use the same velocity scale. Green arrows show blade speed, blue arrows show absolute velocity, and orange arrows show velocity relative to the blade.</em></figcaption>
</figure>

The design passed all seven required checks. When the student examined the stator from hub to tip, a concern emerged. The de Haller number, a measure of how much the flow slows through the blade row, fell from 0.738 at the mean radius to 0.692 at the hub. The 0.72 minimum applied only at the mean radius, but the lower hub value flagged a risk of flow separation.

*Figures and results from a Fall 2026 student project, shared anonymously with permission. Select either figure to enlarge it.*

## Course details

- **Units:** 3
- **First offered:** Fall 2026
- **Next offered:** Spring 2027
- **Prerequisites:** MECH 332 Thermodynamics and CIVL 321 Fluid Mechanics
- **Recommended:** MECH 338 Heat Transfer
- **Textbook:** Hill and Peterson, *Mechanics and Thermodynamics of Propulsion*, 2nd ed.
- **Optional reference:** Farokhi, *Aircraft Propulsion*, 2nd ed.
