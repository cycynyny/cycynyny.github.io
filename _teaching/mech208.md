---
title: "MECH 208 -- Introduction to Technical Computing"
collection: teaching
type: "Undergraduate course"
teaching_term: "Teaching since Fall 2024"
permalink: /teaching/mech208
venue: "California State University, Chico, Department of Mechanical and Mechatronic Engineering and Advanced Manufacturing"
date: 2024-08-01
location: "Chico, CA"
---

For many students, MECH 208 is their first experience with programming. When some students told me they wanted harder problems, I redesigned the labs to give everyone a chance to tackle one. We start with guided MATLAB exercises and build toward engineering questions students will encounter in later courses.

## Learning MATLAB through engineering applications

I developed a series of MATLAB Live Scripts that put equations, code, and plots side by side. Students begin with variables, vectors, and matrices, then write functions, use loops, read data from files, and fit curves. In one lab, students write a loop to determine how long a motor casing takes to cool after shutdown.

I use representative operating conditions to help students develop a sense of scale. A program can run without errors and still predict an implausible cooling time. I want students to notice that and know where to look for the cause.

## MATLAB Challenges

Selected labs include a required MATLAB Challenge. Every student attempts it, and I award partial credit for progress toward a solution. The following examples come from my Fall 2026 course materials.

### Calibrating a flight model

Two seconds after launch, a vehicle is 12 meters above the ground. The ideal model puts it higher. Students use the measurement to calibrate the model, then apply numerical optimization and root finding to determine how the correction changes the peak height and landing time.

<figure style="display:block;width:100%;max-width:540px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech208-flight.webp" aria-label="Enlarge flight model comparison"><img src="/images/mech208-flight.webp" width="1600" height="1200" loading="lazy" alt="The calibrated trajectory passes through the measurement at two seconds, peaks lower, and reaches the ground sooner than the ideal trajectory." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Week 7. The black star marks the measurement used to calibrate the blue curve. The dashed red curve shows the ideal prediction.</em></figcaption>
</figure>

### Regenerative braking in an electric vehicle

Would a motor with greater regenerative braking capacity always recover more energy during braking? Students use logical indexing to check vehicle speed, battery charge, and motor temperature across 12 braking events. They distinguish events where the motor limits energy recovery from those where the control system disables regenerative braking altogether.

## Numerical integration and rocket flight

A rocket slows down after seven seconds. Is it still climbing? In the Week 12 lab, students integrate a series of velocity readings to estimate position. They then use numerical differentiation to estimate acceleration from the same data.

<figure style="display:block;width:100%;max-width:540px;margin:1.4em auto;text-align:center;">
  <a href="/images/mech208-rocket.webp" aria-label="Enlarge rocket velocity and position plots"><img src="/images/mech208-rocket.webp" width="1600" height="1200" loading="lazy" alt="Velocity peaks at 40 meters per second at seven seconds and stays positive. Position increases throughout the ten-second interval." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
  <figcaption style="margin-top:0.6em;"><em>Week 12. After the velocity peaks, the rocket continues to gain altitude at a decreasing rate.</em></figcaption>
</figure>

## Responsible use of artificial intelligence

Students may use generative AI on MATLAB Challenges to debug code, clarify unfamiliar syntax, or compare approaches. They must document which tool they used and how it helped. They remain responsible for understanding their code, checking the results, and explaining their reasoning.

## Student perspectives

In course evaluations from Fall 2024 through Spring 2026, students described how worked examples helped them get started on lab assignments. Some also wanted more time in lecture to follow what each line of code did.

## Topics Covered

- MATLAB fundamentals, arrays, and matrix operations
- Functions, logical indexing, conditionals, and loops
- File input and output, data visualization, and curve fitting
- Linear systems, root finding, and optimization
- Numerical integration, differentiation, and ordinary differential equations

## Course Details

- **Units:** 3 (one lecture and two lab sections)
- **Offered:** Every semester since Fall 2024
- **Fall 2026 enrollment:** 46 students across both lab sections
- **Prerequisite:** MATH 121
- **Recommended:** PHYS 204A
- **Textbook:** William J. Palm, *Introduction to MATLAB for Engineers*
