---
title: "MECH 208 -- Introduction to Technical Computing"
collection: teaching
layout: sectioned-course
section_links:
  - id: learning-matlab-through-engineering-applications
    label: "Learning MATLAB"
    short: "Learning MATLAB"
  - id: matlab-challenges
    label: "MATLAB challenges"
    short: "MATLAB challenges"
  - id: selected-student-work
    label: "Student work"
    short: "Student work"
  - id: responsible-use-of-artificial-intelligence
    label: "Responsible use of AI"
    short: "AI use"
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
permalink: /teaching/mech208
venue: "California State University, Chico, Department of Mechanical and Mechatronic Engineering and Advanced Manufacturing"
date: 2024-08-01
location: "Chico, CA"
---

For many students, MECH 208 is their first experience with programming. When some students told me they wanted harder problems, I redesigned the labs to give everyone a chance to tackle one. We start with guided MATLAB exercises and build toward engineering questions students will encounter in later courses.

## Learning MATLAB through engineering applications

I developed a series of MATLAB Live Scripts that put equations, code, and plots side by side. Students begin with variables, vectors, and matrices, then write functions, use loops, read data from files, and fit curves. In one lab, students write a loop to determine how long a motor casing takes to cool after shutdown.

I use representative operating conditions to help students develop a sense of scale. A program can run without errors and still predict an implausible cooling time. I want students to notice that and know where to look for the cause.

## MATLAB challenges

Selected labs include a required MATLAB Challenge. Every student attempts it, and I award partial credit for progress toward a solution.

In Lab 7, students use numerical optimization and root finding to compare two flight models. In Lab 8, they use logical indexing to check vehicle speed, battery charge, and motor temperature before calculating how much energy an electric vehicle can recover during braking.

In a later lab, students integrate velocity readings to estimate a rocket’s position and use numerical differentiation to estimate acceleration from the same data.

## Selected student work

These excerpts from three Fall 2026 MATLAB Live Scripts are shared anonymously with permission.

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%, 310px),1fr));gap:1.5em;margin:1.4em 0;">
  <div style="min-width:0;">
    <h3 class="lab-heading">Lab 7: Flight model calibration</h3>
    <figure style="display:block;width:100%;margin:0;text-align:left;">
      <a href="/images/mech208-student-lab7.webp" aria-label="Enlarge flight model comparison"><img width="1600" height="1200" decoding="async" loading="lazy" src="/images/mech208-student-lab7.webp" alt="The calibrated trajectory passes through the measurement at two seconds, peaks lower, and reaches the ground sooner than the ideal trajectory." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
      <figcaption style="margin-top:.6em;text-align:left;">The calibrated model passes through the measured height of 12 m at 2 s. It predicts landing about 0.72 s earlier than the ideal model.</figcaption>
    </figure>
  </div>
  <div style="min-width:0;">
    <h3 class="lab-heading">Lab 12: Rocket motion</h3>
    <figure style="display:block;width:100%;margin:0;text-align:left;">
      <a href="/images/mech208-student-lab12.webp" aria-label="Enlarge rocket velocity and position plots"><img width="1600" height="1200" decoding="async" loading="lazy" src="/images/mech208-student-lab12.webp" alt="Velocity peaks at 40 meters per second at seven seconds and stays positive. Position increases throughout the ten-second interval." style="display:block;width:100%;height:auto;margin:0 auto;background:white;"></a>
      <figcaption style="margin-top:.6em;text-align:left;">The rocket slows after 7 s but continues to climb. Its velocity stays positive, so each interval adds to its altitude.</figcaption>
    </figure>
  </div>
</div>

### Lab 8: Regenerative braking in an electric vehicle

Raising the motor’s recovery limit from 0.65 to 0.90 kWh increased total stored energy by 14.77% across 12 braking events. Why did only two events account for the entire gain?

**Student explanation**

> “Increasing motor capacity improves recovery only during events 2 and 11. These events are eligible and exceed the original motor capacity. Disabled events remain disabled because the operating limits are unchanged. Other eligible events already recover their full potential energy, so increasing motor capacity does not improve their recovery.”

**AI disclosure from the same submission**

> “ChatGPT helped me understand how logical indexing is used in Section 4, Tasks 2 and 5 to select eligible braking events, keep disabled events at zero, and limit energy recovery to the motor's capacity without using if statements or loops”

## Responsible use of artificial intelligence

Students may use generative AI on MATLAB Challenges to debug code, clarify unfamiliar syntax, or compare approaches. They must document which tool they used and how it helped. They remain responsible for understanding their code, checking the results, and explaining their reasoning.

## Student perspectives

In course evaluations from Fall 2024 through Spring 2026, students described how worked examples helped them get started on lab assignments. Some also wanted more time in lecture to follow what each line of code did.

## Topics covered

- MATLAB fundamentals, arrays, and matrix operations
- Functions, logical indexing, conditionals, and loops
- File input and output, data visualization, and curve fitting
- Linear systems, root finding, and optimization
- Numerical integration, differentiation, and ordinary differential equations

## Course details

- **Units:** 3 (one lecture and two lab sections)
- **Offered:** Every semester since Fall 2024
- **Fall 2026 enrollment:** 46 students across both lab sections
- **Prerequisite:** MATH 121 Analytic Geometry and Calculus
- **Recommended:** PHYS 204A Mechanics
- **Textbook:** William J. Palm, *Introduction to MATLAB for Engineers*
