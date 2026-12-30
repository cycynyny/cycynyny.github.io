---
layout: archive
title: "People"
permalink: /people/
author_profile: true
---

<style>
.people-layout { --mast:65px; display:grid; grid-template-columns:minmax(0,1fr) 12em; gap:2em; }
.people-body { grid-area:1/1; min-width:0; }
.people-nav { grid-area:1/2; align-self:start; position:sticky; top:calc(var(--mast) + 1em); font-size:var(--detail-scale); color:var(--content-heading); max-height:calc(100dvh - var(--mast) - 2em); overflow:auto; }
.people-nav strong,.people-nav a { display:block; padding:.4em .7em; }
.people-nav a { text-decoration:none; border-left:2px solid var(--content-rule); }
.people-nav a:hover,.people-nav a:focus-visible { text-decoration:underline; }
.people-nav a[aria-current] { color:var(--section-current-text); background:var(--section-current-bg,#2f7f93); border-color:var(--section-current-edge); font-weight:600; }
.people-nav a:last-child { border:0; margin-top:.5em; }
.people-nav button { display:none; }
.archive .people-body h2 + h3 { margin-top:1.2em; }
@media(max-width:74em) {
  .people-layout { display:block; }
  .people-nav { position:sticky; top:var(--mast); z-index:8; background:var(--global-bg-color,#fff); border-bottom:1px solid var(--content-rule); max-height:calc(100dvh - var(--mast) - .5em); }
  .people-layout .people-nav { overflow:visible; max-height:none; }
  .people-nav #people-links { position:absolute; top:100%; inset-inline:0; background:var(--global-bg-color,#fff); border-bottom:1px solid var(--content-rule); max-height:calc(100dvh - var(--mast) - 4.5rem); overflow:auto; }
  .people-nav strong { display:none; }
  .people-nav button { display:flex; justify-content:space-between; align-items:center; text-align:left; gap:.3em; width:100%; min-height:44px; padding:.45em .1em; background:none; border:0; color:inherit; font:inherit; cursor:pointer; }
  .people-nav button::after { content:"▾"; }
  .people-nav button[aria-expanded=true]::after { content:"▴"; }
  .people-nav button[aria-expanded=false] + div { display:none; }
  .people-nav a { padding:.65em; min-height:44px; }
  .people-layout .people-body h2[id] { scroll-margin-top:calc(var(--mast) + 4.5rem); }
}
.archive h2[id] { scroll-margin-top:5rem; text-wrap:balance; }
.people-entry { margin:0 0 1.08em; text-wrap:pretty; }
.people-entry b { font-weight:600; color:var(--content-heading); }
.people-degree, .people-photos figcaption, .people-controls span {
  font-size:var(--detail-scale); line-height:1.45; color:var(--content-muted);
}
.people-degree::before { content:" · "; }
.people-entry > span:last-child { display:block; margin-top:.1em; }
.people-photos { display:flex; gap:1em; overflow-x:auto; scroll-snap-type:x mandatory; padding-bottom:.6em; }
.people-photos figure { display:block; min-width:min(100%, 17em); margin:0; flex:0 0 calc((100% - 2em)/3); scroll-snap-align:start; }
.people-photos figure img { display:block; width:100%; aspect-ratio:1.5; object-fit:contain; margin:0; }
.people-photos figcaption { text-align:center; margin:.4em 0 0; font-family:inherit; font-style:normal; }
.people-photos figcaption > span {
  display:block;
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
}
.people-controls { display:flex; align-items:center; gap:.5em; margin-top:.4em; }
.people-controls span { flex:1; }
.people-controls button { font:inherit; border:1px solid var(--content-rule); border-radius:4px; background:transparent; color:inherit; min-width:44px; min-height:44px; cursor:pointer; }
.people-controls button:hover { background:#80808024; }
#people-viewer { position:fixed; inset:0; margin:auto; width:min(96vw,1100px); padding:12px; border:0; background:#171a1c; color:white; max-height:94vh; overflow:auto; }
#people-viewer::backdrop { background:#000d; }
#people-viewer img { display:block; max-height:72vh; max-width:100%; margin:auto; }
#people-viewer span { color:white; }
html:has(#people-viewer[open]) { overflow:hidden; }
@media(max-width:48em) {
  .people-degree { display:block; }
  .people-degree::before { content:none; }
  .people-photos figure { flex-basis:83%; }
}
#people-viewer .people-controls { flex-wrap:wrap; justify-content:center; }
#people-viewer .people-controls span { flex-basis:100%; text-align:center; }
</style>
<div class="people-layout">
<nav class="people-nav" aria-label="People sections">
<strong>On this page</strong>
<button type="button" aria-controls="people-links" aria-expanded="true"><span>On this page</span></button>
<div id="people-links">
<a href="#current-research-students">Current students</a>
<a href="#research-in-action">Gallery</a>
<a href="#student-achievements">Student achievements</a>
<a href="#former-research-students">Former students</a>
<a href="#faculty-advising">Faculty advising</a>
<a href="#research-opportunities">Research opportunities</a>
<a href="#top">↑ Back to top</a>
</div>
</nav>
<div class="people-body">

<p>I mentor undergraduate researchers in the Carroll A. Curtis Thermal-Fluids Laboratory at Chico State and serve as a faculty advisor to the <a href="https://csuchico.campuslabs.com/engage/organization/chico-rocketry-and-aerospace-club">Chico Rocketry and Aerospace Club (CRAC)</a> with <a href="https://apps.csuchico.edu/directory/Employee/dmoconnor">Dr. Dennis O’Connor</a>. Students use simulations, analytical calculations, and experiments to answer questions that arise as they design and build rockets.</p>
<h2 id="current-research-students">Current Research Students</h2>
<h3>Undergraduate research assistants</h3>
<p>Dr. O’Connor and I co-advise Alex Chavez and Saira Gill on their MECH 499H honors project. They are investigating why a rocket motor casing can continue to heat up after the motor stops firing. I guide the thermal simulations and help the students select and acquire equipment for experiments.</p>
<p class="people-entry"><b><a href="https://www.linkedin.com/in/alexchavez1125/">Alex Chavez</a></b><span class="people-degree">B.S. Mechanical Engineering · Expected May 2027</span><span>Alex runs the thermal simulations for the honors project. He also performed the computational fluid dynamics (CFD) simulations for the team’s airbrake study and the finite element and modal analyses for its fin-flutter study.</span></p>
<p class="people-entry"><b><a href="https://www.linkedin.com/in/sairarkgill/">Saira Gill</a></b><span class="people-degree">B.S. Mechatronic Engineering · Expected May 2027</span><span>Saira proposed fin shapes to test and carried out the analytical calculations for the fin-flutter study. Her calculations provided a check on the numerical results.</span></p>
<h3>Undergraduate researchers and contributors</h3>
<p class="people-entry"><b>Pablo Adame</b><span class="people-degree">B.S. Mechanical Engineering</span><span>I guided Pablo’s simulation work for two studies of how aerodynamic drag affects the maximum altitude a rocket reaches. He also helps teach the student-led ANSYS workshops.</span></p>
<p class="people-entry"><b>Enrique Borgzinner</b><span class="people-degree">B.S. Mechanical Engineering · Expected May 2027</span><span>Dr. O’Connor and I co-advised Enrique, who worked with Kyle Chen to check simulation data and interpret results for two studies of rocket altitude. A former CRAC president, he continues to advise newer members on technical questions.</span></p>
<p class="people-entry"><b>John Elliott</b><span class="people-degree">B.S. Mechatronic Engineering · Expected May 2028</span><span>Dr. O’Connor and I co-advise John. He wrote the manuscript for the team’s airbrake study and was first author of an earlier paper on detecting voids in metal parts made by additive manufacturing. He serves as CRAC president.</span></p>
<p class="people-entry"><b>Parker Truscott</b><span class="people-degree">B.S. Mechanical Engineering · Expected May 2028</span><span>Parker developed an onboard test rig for the International Rocket Engineering Competition (IREC) and leads CRAC’s payload team for IREC 2027. She helped write the airbrake paper, and I advised her on simulation questions. Dr. O’Connor was her primary advisor for her research on structural failure under launch loads.</span></p>
<p><a href="/research/#aerospace-engineering-and-rocketry">Explore aerospace engineering and rocketry research →</a></p>
<h2 id="research-in-action">Student Research Gallery</h2>
<div class="people-gallery">
<div class="people-photos" aria-label="Research photographs" role="region" tabindex="0"><figure><a href="/images/conferences/MECH499H-Gill-Chavez.webp"><img width="2048" height="1536" decoding="async" loading="lazy" srcset="/images/previews/conferences/MECH499H-Gill-Chavez-480.webp 480w, /images/previews/conferences/MECH499H-Gill-Chavez-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/MECH499H-Gill-Chavez.webp" alt="Two students presenting an Ansys temperature plot of a rocket motor casing."></a><figcaption data-full="Saira Gill and Alex Chavez present their study of rocket motor casing temperatures at their MECH 499H honors research final presentation."><span>Saira Gill and Alex Chavez</span><span>MECH 499H Honors Research</span></figcaption></figure>
<figure><a href="/images/conferences/2026IREC-prelaunch.webp"><img width="2048" height="1536" decoding="async" loading="lazy" srcset="/images/previews/conferences/2026IREC-prelaunch-480.webp 480w, /images/previews/conferences/2026IREC-prelaunch-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2026IREC-prelaunch.webp" alt="Club members holding their rocket together indoors before launch."></a><figcaption data-full="Chico Rocketry and Aerospace Club members hold their rocket before launch at the 2026 International Rocket Engineering Competition (IREC)."><span>CRAC team before launch</span><span>IREC 2026</span></figcaption></figure>
<figure><a href="/images/conferences/2026CSC2-airbrakes.webp"><img width="2048" height="1536" decoding="async" loading="lazy" srcset="/images/previews/conferences/2026CSC2-airbrakes-480.webp 480w, /images/previews/conferences/2026CSC2-airbrakes-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2026CSC2-airbrakes.webp" alt="Two students with an airbrake assembly and a poster showing numerical results."></a><figcaption data-full="John Elliott and Parker Truscott present “Analysis of Airbrake Performance Through Numerical Methods” at the 2026 CSC² STEM Undergraduate Research Poster Symposium."><span>John Elliott and Parker Truscott</span><span>CSC² STEM Poster Symposium 2026</span></figcaption></figure>
<figure><a href="/images/conferences/2026IMECE-Vancouver-6415268b.webp"><img width="2048" height="1536" decoding="async" loading="lazy" srcset="/images/previews/conferences/2026IMECE-Vancouver-6415268b-480.webp 480w, /images/previews/conferences/2026IMECE-Vancouver-6415268b-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2026IMECE-Vancouver-6415268b.webp" alt="Four members of the Chico State delegation wearing conference badges outside a ballroom in Vancouver"></a><figcaption data-full="ASME IMECE 2026 · Vancouver, BC, Canada"><span>Vancouver, BC, Canada</span><span>ASME IMECE 2026</span></figcaption></figure>
<figure><a href="/images/conferences/2026IMECE-Elliott-58d8ebcb.webp"><img width="2048" height="1536" decoding="async" loading="lazy" srcset="/images/previews/conferences/2026IMECE-Elliott-58d8ebcb-480.webp 480w, /images/previews/conferences/2026IMECE-Elliott-58d8ebcb-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2026IMECE-Elliott-58d8ebcb.webp" alt="John Elliott beside the title slide for the study of rocket airbrakes and drag coefficients"></a><figcaption data-full="John Elliott presenting rocket airbrake research · ASME IMECE 2026"><span>John Elliott — Rocket airbrakes</span><span>ASME IMECE 2026</span></figcaption></figure>
<figure><a href="/images/conferences/2026IMECE-Truscott-f4bd1db0.webp"><img width="2048" height="1536" decoding="async" loading="lazy" srcset="/images/previews/conferences/2026IMECE-Truscott-f4bd1db0-480.webp 480w, /images/previews/conferences/2026IMECE-Truscott-f4bd1db0-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2026IMECE-Truscott-f4bd1db0.webp" alt="Parker Truscott at the lectern beside the IMECE opening slide in Vancouver"></a><figcaption data-full="Parker Truscott presenting aerospace structural failure research · ASME IMECE 2026"><span>Parker Truscott — Structural failure</span><span>ASME IMECE 2026</span></figcaption></figure>
<figure><a href="/images/conferences/2026IREC-1.jpeg"><img width="1504" height="1003" decoding="async" loading="lazy" srcset="/images/previews/conferences/2026IREC-1-480.webp 480w, /images/previews/conferences/2026IREC-1-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2026IREC-1.jpeg" alt="Team members holding their rocket on stage"></a><figcaption data-full="Chico State rocketry team · IREC 2026"><span>Chico State rocketry team</span><span>IREC 2026</span></figcaption></figure>
<figure><a href="/images/conferences/2026ASCEND-1.jpeg"><img width="2673" height="2005" decoding="async" loading="lazy" srcset="/images/previews/conferences/2026ASCEND-1-480.webp 480w, /images/previews/conferences/2026ASCEND-1-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2026ASCEND-1.jpeg" alt="Group at the ASCEND conference backdrop"></a><figcaption data-full="Chico State delegation · AIAA ASCEND 2026"><span>Chico State delegation</span><span>AIAA ASCEND 2026</span></figcaption></figure>
<figure><a href="/images/conferences/2026ASCEND-2.jpeg"><img width="3105" height="2329" decoding="async" loading="lazy" srcset="/images/previews/conferences/2026ASCEND-2-480.webp 480w, /images/previews/conferences/2026ASCEND-2-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2026ASCEND-2.jpeg" alt="Students and faculty beside a projected fin-flutter title slide"></a><figcaption data-full="Elliptical fin design and flutter · AIAA ASCEND 2026"><span>Elliptical fins and flutter</span><span>AIAA ASCEND 2026</span></figcaption></figure>
<figure><a href="/images/conferences/2026ASCEND-3.jpeg"><img width="2758" height="2068" decoding="async" loading="lazy" srcset="/images/previews/conferences/2026ASCEND-3-480.webp 480w, /images/previews/conferences/2026ASCEND-3-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2026ASCEND-3.jpeg" alt="Four attendees posing behind large blue AIAA letters at ASCEND 2026"></a><figcaption data-full="Conference group · AIAA ASCEND 2026"><span>Conference group</span><span>AIAA ASCEND 2026</span></figcaption></figure>
<figure><a href="/images/conferences/2026CSU-ResearchSymposium-1.JPG"><img width="2694" height="1800" decoding="async" loading="lazy" srcset="/images/previews/conferences/2026CSU-ResearchSymposium-1-480.webp 480w, /images/previews/conferences/2026CSU-ResearchSymposium-1-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2026CSU-ResearchSymposium-1.JPG" alt="Students standing beside a projected slide on surrogate drag modeling for high-powered rocketry"></a><figcaption data-full="Rocket drag modeling · CSU Student Research Competition 2026"><span>Rocket drag modeling</span><span>CSU Research Competition 2026</span></figcaption></figure>
<figure><a href="/images/conferences/2026CSU-ResearchSymposium-2.JPG"><img width="2733" height="1822" decoding="async" loading="lazy" srcset="/images/previews/conferences/2026CSU-ResearchSymposium-2-480.webp 480w, /images/previews/conferences/2026CSU-ResearchSymposium-2-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2026CSU-ResearchSymposium-2.JPG" alt="Student researchers in front of the San José State University sign at the 2026 CSU Student Research Competition"></a><figcaption data-full="San José State University · CSU Student Research Competition 2026"><span>San José State University</span><span>CSU Research Competition 2026</span></figcaption></figure>
<figure><a href="/images/conferences/2026CSU-ResearchSymposium-3.JPG"><img width="2730" height="1820" decoding="async" loading="lazy" srcset="/images/previews/conferences/2026CSU-ResearchSymposium-3-480.webp 480w, /images/previews/conferences/2026CSU-ResearchSymposium-3-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2026CSU-ResearchSymposium-3.JPG" alt="Student researchers in front of a blue and gold balloon wall at the 2026 CSU Student Research Competition"></a><figcaption data-full="Student researchers · CSU Student Research Competition 2026"><span>Student researchers</span><span>CSU Research Competition 2026</span></figcaption></figure>
<figure><a href="/images/conferences/2025IMECE-1.JPG"><img width="1440" height="1083" decoding="async" loading="lazy" srcset="/images/previews/conferences/2025IMECE-1-480.webp 480w, /images/previews/conferences/2025IMECE-1-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2025IMECE-1.JPG" alt="Six attendees in business attire with conference badges at ASME IMECE 2025"></a><figcaption data-full="Chico State delegation · ASME IMECE 2025"><span>Chico State delegation</span><span>ASME IMECE 2025</span></figcaption></figure>
<figure><a href="/images/conferences/2025IMECE-2.JPG"><img width="1440" height="1080" decoding="async" loading="lazy" srcset="/images/previews/conferences/2025IMECE-2-480.webp 480w, /images/previews/conferences/2025IMECE-2-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2025IMECE-2.JPG" alt="Speaker at the conference lectern beside the opening slide"></a><figcaption data-full="Conference session · ASME IMECE 2025"><span>Conference session</span><span>ASME IMECE 2025</span></figcaption></figure>
<figure><a href="/images/conferences/2025IMECE-3.JPG"><img width="1440" height="1080" decoding="async" loading="lazy" srcset="/images/previews/conferences/2025IMECE-3-480.webp 480w, /images/previews/conferences/2025IMECE-3-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2025IMECE-3.JPG" alt="Presenter beside a slide showing the computational mesh around a rocket"></a><figcaption data-full="Rocket simulation mesh · ASME IMECE 2025"><span>Rocket simulation mesh</span><span>ASME IMECE 2025</span></figcaption></figure>
<figure><a href="/images/conferences/2025SSDM.jpeg"><img width="2501" height="3336" decoding="async" loading="lazy" srcset="/images/previews/conferences/2025SSDM-480.webp 480w, /images/previews/conferences/2025SSDM-800.webp 800w" sizes="(max-width: 48em) 83vw, 340px" style="height:auto" src="/images/conferences/2025SSDM.jpeg" alt="Conference group riding a carousel at ASME SSDM 2025"></a><figcaption data-full="Conference outing · ASME SSDM 2025"><span>Conference outing</span><span>ASME SSDM 2025</span></figcaption></figure></div><div class="people-controls"><span>Select a photo to enlarge it. 17 photos in total.</span><button aria-label="Previous photos">‹</button><button aria-label="Next photos">›</button></div>
<dialog id="people-viewer" aria-label="Photo viewer"><img alt=""><div class="people-controls"><span aria-live="polite"></span><button aria-label="Previous photo">‹</button><button aria-label="Next photo">›</button><button aria-label="Close">×</button></div></dialog>
</div>
<script>
(function () {
if (!window.HTMLDialogElement) return;
const strip=document.querySelector('.people-photos'), photos=[...strip.querySelectorAll('a')],box=document.getElementById('people-viewer'),big=box.querySelector('img');
let index=0,start;
function show(i){index=(i+photos.length)%photos.length;const p=photos[index];big.src=p.href;big.alt=p.querySelector("img").alt;box.querySelector('span').textContent=p.nextElementSibling.dataset.full+' ('+(index+1)+' of '+photos.length+')'}
photos.forEach((p,i)=>p.onclick=e=>{e.preventDefault();show(i);box.showModal()});
strip.nextElementSibling.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>strip.scrollBy({left:(i?1:-1)*(photos[1].offsetLeft-photos[0].offsetLeft),behavior:'smooth'}));
box.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>i===2?box.close():show(index+(i?1:-1)));
box.onkeydown=e=>{if(e.key==='ArrowRight')show(index+1);if(e.key==='ArrowLeft')show(index-1)};
box.onclick=e=>{if(e.target===box)box.close()};
box.ontouchstart=e=>start=e.touches[0].clientX;
box.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>45)show(index+(dx<0?1:-1))};
})();
</script>
<h2 id="student-achievements">Student Achievements</h2>
<h3>Presentations and awards</h3>
<p><strong>November 2026 · ASME IMECE, Vancouver, BC, Canada</strong><br>John Elliott presented the team’s airbrake research, and Parker Truscott presented her study of structural failure under launch loads. A third presentation covered the use of CFD data to predict rocket altitude.</p>
<p><strong>May 2026 · AIAA ASCEND, Washington, D.C.</strong><br>Saira Gill and Benjamin Nelson presented their research on elliptical rocket fins. Alex Chavez joined them to answer questions about the simulations.</p>
<p><strong>April 2026 · CSU Statewide Student Research Competition, San José, CA</strong><br>At San José State University, Chico State’s team presented a model that uses aerodynamic drag to predict a rocket’s maximum altitude.</p>
<p><strong>March 2026 · Student Research and Creative Project Symposium, Chico, CA</strong><br>The rocket flight modeling team earned <a href="https://www.csuchico.edu/graduatestudies/events/student-research-symposium/2026-top-presenters.shtml">first place in its undergraduate session</a> at Chico State and qualified for the statewide competition.</p>
<p><strong>November 2025 · ASME IMECE, Memphis, TN</strong><br>Enrique Borgzinner presented research on rocket apogee prediction, and David Nguiffo presented a study on vibration-based detection of defects in metal additive manufacturing.</p>
<p><strong>Fall 2025 · Chico State Student Awards for Research &amp; Creativity</strong><br>Alex Chavez received a Catalyst award for research on fin flutter and vibration. John Elliott received a travel award to attend ASME IMECE in Memphis.</p>
<p><a href="/publications/#conference-papers">View conference papers →</a></p>
<h3>Student-led technical mentorship</h3>
<p>Every other week, Alex Chavez leads a two-hour workshop on the fundamentals of ANSYS. The workshops began with the rocketry club and now welcome students from across campus. Alex and Saira Gill also mentor newer club members as they take on design and simulation work.</p>
<h2 id="former-research-students"><span id="research-collaborations"></span><span id="collaborators"></span>Former Research Students</h2>
<h3>Class of 2026</h3>
<p class="people-entry"><b>Kyle Chen</b><span class="people-degree">B.S. Computer Engineering</span><span>Kyle was first author of the ASME IMECE 2026 paper on using CFD results to estimate aerodynamic drag and predict a rocket’s maximum altitude.</span></p>
<p class="people-entry"><b>Benjamin Nelson</b><span class="people-degree">B.S. Mechanical Engineering</span><span>Dr. O’Connor and I jointly advised Benjamin on rocket fin flutter. He performed finite element analyses to verify Saira Gill’s analytical calculations. He is pursuing a master’s degree at the University of Minnesota Twin Cities.</span></p>
<p class="people-entry"><b>David Nguiffo</b><span class="people-degree">B.S. Mechanical Engineering · MBA</span><span>David was first author of an AIAA SciTech 2026 paper on turbulence modeling for aerodynamic noise prediction. He also co-authored studies of rocket airbrakes and structural testing.</span></p>
<p class="people-entry"><b>Elizabeth Rodriguez</b><span class="people-degree">B.S. Computer Science</span><span>Primarily advised by <a href="https://apps.csuchico.edu/directory/Employee/dmoconnor">Dr. Dennis O’Connor</a>, Elizabeth contributed code to our research on structural testing. Her research experiences include an NSF REU through Johns Hopkins University in 2025 and a DOE SULI internship at the National Laboratory of the Rockies in 2026.</span></p>
<h3>Class of 2025</h3>
<p class="people-entry"><b>Samaher Shaheen</b><span class="people-degree">B.S. Mechanical Engineering</span><span>Primarily advised by Dr. Dennis O’Connor, Samaher was first author of a paper on vibration-based testing of aerospace structures and co-authored a study of defects in additively manufactured parts. She is pursuing a master’s degree at the University of Utah.</span></p>
<p class="people-entry"><b>Forest Siewert</b><span class="people-degree">B.S. Mechanical Engineering</span><span>Dr. O’Connor and I jointly advised Forest. I guided his CFD simulations of Tesla-type valves designed to reduce backflow in rotary detonation engines. Forest presented this research at ASME SSDM 2025 in Houston, TX and is pursuing a Ph.D. at the University of Utah.</span></p>
<p class="people-entry"><b>Kevin Walsh</b><span class="people-degree">M.S. Mechanical Engineering, Embry-Riddle Aeronautical University</span><span>I mentored Kevin in supercritical CO₂ heat transfer research while at Embry-Riddle Aeronautical University. He later published a <a href="https://doi.org/10.2514/6.2026-2271">first-author paper at AIAA SciTech 2026</a> on adiabatic entrance length selection for supercritical CO₂ flows.</span></p>
<h2 id="faculty-advising">Faculty Advising</h2>
<h3>Chico Rocketry and Aerospace Club</h3>
<p class="course-term">Faculty advisor · 2024–present</p>
<p>I advise students on heat transfer, aerodynamics, and flight simulation. Dr. O’Connor guides the team’s work on structural mechanics and vibration.</p>
<p>In June 2026, CRAC placed 23rd among 141 teams at the International Rocket Engineering Competition in Midland, Texas, its best finish to date. The team launched and recovered its rocket in the 10,000-foot category.</p>
<p><a href="https://today.csuchico.edu/chico-state-rocketry-team-soars-to-best-ever-finish-at-international-competition/">Read the Chico State Today feature →</a></p>
<h2 id="research-opportunities">Research Opportunities</h2>
<p>Chico State students interested in joining a project can <a href="/research/#research-opportunities">explore undergraduate research opportunities</a> or <a href="mailto:ychao@csuchico.edu">email me</a>.</p>
</div>
</div>
<script>
(function(){
  const nav=document.querySelector('.people-nav'),button=nav.querySelector('button');
  const links=[...nav.querySelectorAll('a')].slice(0,-1);
  const headings=links.map(a=>document.getElementById(a.hash.slice(1)));
  const mast=document.querySelector('.masthead');
  const expanded=()=>button.getAttribute('aria-expanded')==='true';
  function toggle(open){button.setAttribute('aria-expanded',String(open));}
  toggle(false);
  button.onclick=()=>toggle(!expanded());
  nav.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(!a || e.button!==0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return;
    e.preventDefault();
    e.stopPropagation();
    toggle(false);
    const target=headings[links.indexOf(a)];
    if(location.hash!==a.hash)history.pushState(null,'',a.hash);
    const offset=(mast?mast.offsetHeight:65)+button.offsetHeight+18;
    const top=target?window.scrollY+target.getBoundingClientRect().top-offset:0;
    window.scrollTo({top:top,behavior:'instant'});
    const focusTarget=target||document.querySelector('h1');
    if(focusTarget){
      focusTarget.setAttribute('tabindex','-1');
      focusTarget.focus({preventScroll:true});
    }
    update();
  },true);
  nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget))toggle(false);});
  nav.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded()){toggle(false);button.focus();}});
  document.addEventListener('click',e=>{if(!nav.contains(e.target))toggle(false);});
  function resize(){
    nav.parentElement.style.setProperty('--mast',(mast?mast.offsetHeight:65)+'px');
    update();
  }
  function update(){
    const edge=(mast?mast.offsetHeight:65)+button.offsetHeight+36;
    let current=-1;
    headings.forEach((h,i)=>{if(h.getBoundingClientRect().top<=edge)current=i;});
    if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3){
      const requested=links.findIndex(a=>a.hash===location.hash);
      current=requested>=0 && headings[requested].getBoundingClientRect().top>=edge-45 ? requested : links.length-1;
    }
    links.forEach((a,i)=>{
      if(i===current)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
    button.firstElementChild.textContent=current<0?'On this page':'Sections · '+links[current].textContent;
  }
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('hashchange',update);
  window.addEventListener('resize',resize);
  window.addEventListener('load',resize);
  resize();
})();
</script>
