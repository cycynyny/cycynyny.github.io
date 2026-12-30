---
layout: archive
title: "Outreach"
permalink: /outreach/
author_profile: true
---

<style>
#launchpad-chico, #student-designed-engineering-outreach { scroll-margin-top:5rem; }
#main .workshop-photo { display:block; width:100%; max-width:650px; margin:1.2em auto; }
.workshop-photo a, .workshop-photo img { display:block; width:100%; height:auto; cursor:zoom-in; }
#main .workshop-photo figcaption { width:100%; text-align:center; text-wrap:balance; margin:.45em 0 0; font-family:inherit; }
#workshop-viewer { position:fixed; inset:0; margin:auto; width:min(96vw,1100px); max-height:94dvh; overflow:auto; padding:10px; border:0; background:#171a1c; color:white; text-align:center; }
#workshop-viewer::backdrop { background:#000d; }
#workshop-viewer img { display:block; margin:auto; width:auto; max-width:100%; max-height:68dvh; }
#workshop-viewer button { display:block; margin:0 0 4px auto; min-height:44px; padding:0 12px; background:transparent; color:inherit; border:0; cursor:pointer; font:inherit; }
#workshop-description { font-size:var(--detail-scale); line-height:1.45; margin:.6em auto; max-width:75ch; }
html:has(#workshop-viewer[open]) { overflow:hidden; }
</style>

I work with undergraduate students and local schools to introduce students to engineering through rocketry. These partnerships give high school students opportunities to explore engineering firsthand while helping Chico State students develop their technical communication, leadership, and mentoring skills.

## Launchpad Chico
{: #launchpad-chico}

*University–High School Rocketry Partnership*
{: .research-project}

**University Foundation Governors’ Award** · 2026–2027 · $11,590<br>
Co-principal investigator with [Dr. Dennis O’Connor](https://apps.csuchico.edu/directory/Employee/dmoconnor)
{: .research-funding}

Launchpad Chico connects the [Chico Rocketry and Aerospace Club (CRAC)](https://csuchico.campuslabs.com/engage/organization/chico-rocketry-and-aerospace-club) at Chico State with the Rocketry Club at Chico High School. The partnership began in October 2025 and provides opportunities for undergraduate students to mentor high school students in engineering design, manufacturing, and rocketry.

As co-principal investigator, I lead the day-to-day implementation of the project, including grant administration, coordination with Chico High School, equipment purchasing, workshop organization, and undergraduate student mentorship.

During Fall 2026, the two clubs held joint meetings, participated in school and campus visits, and conducted workshops using [OpenRocket](https://openrocket.info/), an open-source rocket design and flight simulation platform.

<figure class="workshop-photo">
  <a href="/images/outreach/openrocket-chico-high.webp" aria-label="Enlarge the OpenRocket workshop photograph" aria-haspopup="dialog">
    <img width="2048" height="1536" decoding="async" loading="lazy" srcset="/images/previews/outreach/openrocket-chico-high-650.webp 650w, /images/previews/outreach/openrocket-chico-high-1300.webp 1300w" sizes="(max-width: 700px) 92vw, 650px" src="/images/outreach/openrocket-chico-high.webp" alt="A CRAC member demonstrates a projected rocket model as a student follows along at a computer.">
  </a>
  <figcaption>OpenRocket workshop at Chico High School · Fall 2026</figcaption>
</figure>

The award supports the purchase of rocket kits, motors, and assembly materials for Chico High School students. Chico High School will provide machining and fabrication tooling for the joint workshops.

Activities planned for Spring 2027 include machining and fabrication workshops, rocket design and assembly, technical demonstrations, and flight testing.

**In the news**

[Chico State Rocketry Team Soars to Best-Ever Finish at International Competition](https://today.csuchico.edu/chico-state-rocketry-team-soars-to-best-ever-finish-at-international-competition/)<br>
*Chico State Today*

## Student-Designed Engineering Outreach
{: #student-designed-engineering-outreach}

*Rocketry Virtual Reality Experience*
{: .research-project}

**Strategic Investment for Innovation in Academic Affairs** · 2026–2027<br>
Chico State Office of Academic Affairs<br>
Principal investigator: Dr. Stephanie Lawson
{: .research-funding}

Four undergraduate members of CRAC are developing a virtual reality (VR) experience for prospective students and incoming freshmen. The project aims to capture 360° onboard footage of a high-powered rocket flight, allowing visitors to experience a launch from the rocket’s perspective through a VR headset.

As a faculty advisor to CRAC, I coordinate the student team, manage equipment purchasing and budget allocation, and provide technical guidance on camera integration, aerodynamics, and structural design. The initiative provides $5,000 in equipment funding and undergraduate student stipends for CRAC.

The team has acquired a 360° camera and a VR headset and is completing the design of a custom camera housing. Flight testing and video recording are planned for Spring 2027, with additional opportunities at IREC 2027.

The completed experience is intended for Choose Chico and future university recruitment and community outreach events.

[Student research and faculty advising →](/people/#faculty-advising)

<dialog id="workshop-viewer" aria-label="OpenRocket workshop" aria-describedby="workshop-description">
  <button type="button" autofocus>Close ×</button>
  <img alt="OpenRocket demonstration at Chico High School">
  <div id="workshop-description">A Chico State Rocketry and Aerospace Club member introduces Chico High School students to rocket design and flight simulation using OpenRocket.</div>
</dialog>
<script>
(function () {
  const viewer = document.getElementById('workshop-viewer');
  if (!viewer.showModal) return;
  document.querySelector('.workshop-photo a').addEventListener('click', function (event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    viewer.querySelector('img').src = event.currentTarget.href;
    viewer.showModal();
  });
  viewer.querySelector('button').onclick = () => viewer.close();
  viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
})();
</script>
