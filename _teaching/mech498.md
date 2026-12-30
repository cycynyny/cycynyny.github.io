---
title: "MECH 498 -- Introduction to Aerospace Propulsion"
collection: teaching
layout: sectioned-course
section_links:
  - id: from-fundamentals-to-propulsion-systems
    label: "Propulsion fundamentals"
    short: "Fundamentals"
  - id: selected-teaching-examples
    label: "Teaching examples"
    short: "Teaching examples"
  - id: engineering-documentation-and-professional-practice
    label: "Engineering documentation"
    short: "Documentation"
  - id: final-design-project
    label: "Final design project"
    short: "Final design project"
  - id: course-details
    label: "Course details"
    short: "Course details"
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
  <a href="/images/mech498-ramjet.webp" aria-label="Enlarge ramjet performance plot"><img width="1600" height="1199" decoding="async" src="/images/mech498-ramjet.webp" alt="For each of three maximum temperatures, specific thrust peaks at a lower Mach number than the minimum in thrust-specific fuel consumption." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Specific thrust (blue, left axis) and thrust-specific fuel consumption (orange, right axis) versus flight Mach number. Line styles distinguish three maximum temperatures.</em></figcaption>
</figure>

### Axial compressor aerodynamics

How does the same airflow look to an observer moving with a rotor blade and one standing beside the engine? Students draw velocity triangles in both frames of reference, then use them to explain how the rotor transfers energy to the air and how the stator redirects the flow.

<figure style="display:block;width:100%;max-width:620px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech498-compressor-matched-colors.webp" aria-label="Enlarge compressor velocity diagram"><img width="1600" height="1089" decoding="async" loading="lazy" src="/images/mech498-compressor-matched-colors.webp" alt="Velocity triangles at the rotor inlet and exit show the relationship between absolute velocity, blade speed, and relative velocity. The stator turns the flow toward the axial direction." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Velocity triangles through an axial compressor stage. Blue arrows show absolute velocity, orange arrows show velocity relative to the rotor, and green arrows show blade speed.</em></figcaption>
</figure>

## Engineering documentation and professional practice

During my graduate studies at Embry-Riddle Aeronautical University, I learned from professors who brought decades of industry experience into the classroom. Their emphasis on precision, consistency, and professional engineering documentation continues to influence how I teach.

In MECH 498, students follow a prescribed engineering documentation format for homework assignments and project reports. Handwritten work requires uppercase lettering, complete problem statements, clearly organized calculations, and appropriate references. Students are expected to minimize errors and present their work with sufficient clarity for another engineer to follow and verify their reasoning.

My goal is to help students develop the discipline and attention to detail that professional engineering practice demands.

<figure style="display:block;width:100%;max-width:620px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech498-engineering-documentation.webp" aria-label="Enlarge the handwritten engineering analysis"><img width="1082" height="984" decoding="async" loading="lazy" src="/images/mech498-engineering-documentation.webp" alt="Handwritten problem statement, labeled sketch of an oblique shock reflecting from a wall, and the first steps of the solution with a numbered equation." style="display:block;width:100%;height:auto;margin:0 auto;"></a>
  <figcaption style="margin-top:0.6em;"><em>An example of handwritten engineering analysis from MECH 498, illustrating the documentation standards expected throughout the course. Reproduced with student permission.</em></figcaption>
</figure>

## Final design project

Each student designs a turbojet to deliver 50 kN of thrust at Mach 2 and an altitude of 11 km. Students build a MATLAB Live Script to evaluate the engine cycle and size the first compressor stage. In a technical report, they explain their assumptions and defend their design choices.

### Which inlet preserves more total pressure?

In a Fall 2026 project, one student compared a pitot inlet with a wedge inlet. The pitot inlet slows the flow through a single normal shock. The wedge splits the compression between an oblique shock and a normal shock, reducing the total pressure loss.

<figure style="display:block;width:100%;max-width:660px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech498-project-inlet.webp" aria-label="Enlarge the inlet pressure recovery plot"><img width="1129" height="743" decoding="async" loading="lazy" src="/images/mech498-project-inlet.webp" alt="The wedge inlet recovery curve peaks at 16.4 degrees and stays above the horizontal pitot inlet line throughout the 6 to 20 degree range." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>The best wedge angle in the student’s study was 16.4°. At that angle the inlet recovered 87.6% of the freestream total pressure, compared with 69.9% for the pitot inlet.</em></figcaption>
</figure>

### How does the flow change from hub to tip?

The student found an eight-stage compressor design that met all seven requirements. None of the designs tested met them with fewer stages. The first-stage rotor turns at one angular speed, but its tip travels faster than its hub. The velocity triangles show how the flow meets the blade at each radius.

<figure style="display:block;width:100%;max-width:740px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech498-project-rotor.webp" aria-label="Enlarge the rotor sections and velocity triangles"><img width="1299" height="1299" decoding="async" loading="lazy" src="/images/mech498-project-rotor.webp" alt="Rotor blade sections with inlet and exit velocity triangles at the hub, mean radius, and tip. Blade speed increases from 289 to 369 to 448 m/s." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>The three rotor sections use the same velocity scale. Green arrows show blade speed, blue arrows show absolute velocity, and orange arrows show velocity relative to the blade.</em></figcaption>
</figure>

<link rel="stylesheet" href="/assets/css/rotor-blade.css">
<figure id="rotor-blade" hidden>
  <p>Select a radius from hub to tip to see how the blade section and velocity triangles change. Drag the blade to rotate the view.</p>
  <div class="blade-controls">
    <div>
      <label for="blade-radius">Radius (m) <strong data-value="radius"></strong></label>
      <input type="range" id="blade-radius" min="0.3133" max="0.4857" step="0.0001" value="0.3995" autocomplete="off">
    </div>
    <div class="blade-stops">
      <button type="button" name="hub">Hub</button>
      <button type="button" name="mean">Mean</button>
      <button type="button" name="tip">Tip</button>
    </div>
  </div>
  <div class="blade-views">
    <canvas role="img" aria-label="Twisted rotor blade with its leading and trailing edges labeled and the selected section outlined"></canvas>
    <svg viewBox="0 0 270 470" role="img" aria-label="Blade section at the selected radius with velocity triangles at the rotor inlet and exit"></svg>
    <div class="blade-values" aria-live="polite">
      <p class="blade-key"><span style="--line: var(--absolute)">Absolute velocity, V (m/s)</span><span style="--line: var(--relative)">Relative velocity, W (m/s)</span><span style="--line: var(--blade)">Blade speed, U (m/s)</span></p>
      <dl>
        <dt>Blade speed (m/s)</dt><dd data-value="speed"></dd>
        <dt>Rotor flow turning (°)</dt><dd data-value="turning"></dd>
        <dt>Degree of reaction</dt><dd data-value="reaction"></dd>
        <dt>Rotor de Haller (≥ 0.72)</dt><dd data-value="rotor"></dd>
        <dt>Stator de Haller (≥ 0.72)</dt><dd data-value="stator"></dd>
      </dl>
      <p class="blade-warning"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 1.5 21h21L12 3Zm0 6.5V15m0 2.4v1.2"/></svg>Higher risk of stator separation</p>
    </div>
  </div>
  <figcaption><em>LE is the leading edge and TE is the trailing edge. Rotor inlet is 1, rotor exit (stator inlet) is 2, and stator exit is 3. Calculated from the project’s mean-radius design, assuming free vortex flow and constant axial velocity. Blade thickness and chord are schematic. The project applied the 0.72 de Haller criterion only at the mean radius.</em></figcaption>
</figure>
<script defer src="/assets/js/rotor-blade.js"></script>

The design satisfied all seven required checks. The student’s hub-to-tip analysis, however, showed increased diffusion in the stator near the hub. The stator de Haller number, V₃/V₂, defined as the ratio of outlet to inlet velocity, decreased from 0.738 at the mean radius to 0.692 at the hub. The 0.72 minimum applied only at the mean radius, so the design met the requirement. The lower hub value nevertheless indicates stronger flow deceleration and a higher risk of boundary layer separation.

## Course details

- **Units:** 3
- **First offered:** Fall 2026
- **Next offered:** Spring 2027
- **Prerequisites:** MECH 332 Thermodynamics and CIVL 321 Fluid Mechanics
- **Recommended:** MECH 338 Heat Transfer
- **Textbook:** Hill and Peterson, *Mechanics and Thermodynamics of Propulsion*, 2nd ed.
- **Optional reference:** Farokhi, *Aircraft Propulsion*, 2nd ed.
