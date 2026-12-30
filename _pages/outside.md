---
layout: sectioned-archive
title: "Outside the Office"
permalink: /outside/
author_profile: true
section_links:
  - id: books
    label: Books
    short: Books
  - id: ai-and-technology
    label: Technology
    short: Technology
  - id: cooking
    label: Cooking
    short: Cooking
  - id: travel
    label: Travel
    short: Travel
---

## Books

Most of my reading is nonfiction, particularly books about technology, human behavior, creativity, and the way we live and work. Every now and then, I pick up a novel that reminds me why people read fiction.

<style>
.reading-shelf { container-type:inline-size; }
.finished-books { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1.25em 12px; }
@container (min-width: 465px) { .finished-books { grid-template-columns:repeat(3,minmax(0,1fr)); } }
@container (min-width: 780px) { .finished-books { grid-template-columns:repeat(6,minmax(0,1fr)); } }
.reading-shelf .book-entry { text-align:center; min-width:0; }
.reading-shelf .book-entry a { display:block; width:100%; max-width:130px; margin:0 auto; }
.reading-shelf .book-entry img { display:block; width:100%; height:auto; aspect-ratio:13/19; object-fit:contain; margin:0 auto; }
.reading-shelf .book-label { font-size:0.85em; line-height:1.4; margin-top:6px; text-wrap:balance; overflow-wrap:anywhere; }
.reading-shelf .current-book { width:min(100%,210px); margin:0 auto; }
.reading-shelf .current-book a { max-width:160px; }
.reading-shelf .current-book img { aspect-ratio:160/246; }
</style>

### Currently Reading

<div class="reading-shelf">
  <div class="book-entry current-book">
    <a href="https://www.goodreads.com/book/show/256293907" target="_blank" rel="noopener">
      <img width="160" height="246" decoding="async" src="/images/previews/books/the-agi-chronicles-160.webp" srcset="/images/previews/books/the-agi-chronicles-160.webp 1x, /images/previews/books/the-agi-chronicles-320.webp 2x" alt="The AGI Chronicles by Kevin Roose on Goodreads">
    </a>
    <div class="book-label"><i>The AGI Chronicles</i><br>Kevin Roose</div>
  </div>
</div>

### Books I've Read

<div class="reading-shelf">
<div class="finished-books">
  <div class="book-entry">
    <a href="https://www.goodreads.com/book/show/198678736-co-intelligence" target="_blank" rel="noopener">
      <img width="130" height="190" decoding="async" loading="lazy" srcset="/images/previews/books/co-intelligence-130.webp 130w, /images/previews/books/co-intelligence-260.webp 260w" sizes="130px" src="/images/books/co-intelligence.jpeg" alt="Cover of Co-Intelligence by Ethan Mollick">
    </a>
    <div class="book-label"><i>Co-Intelligence</i><br>Ethan Mollick</div>
  </div>
  <div class="book-entry">
    <a href="https://www.goodreads.com/book/show/18373.Flowers_for_Algernon" target="_blank" rel="noopener">
      <img width="130" height="190" decoding="async" loading="lazy" srcset="/images/previews/books/flowers-algernon-130.webp 130w, /images/previews/books/flowers-algernon-260.webp 260w" sizes="130px" src="/images/books/flowers-algernon.jpg" alt="Cover of Flowers for Algernon by Daniel Keyes">
    </a>
    <div class="book-label"><i>Flowers for Algernon</i><br>Daniel Keyes</div>
  </div>
  <div class="book-entry">
    <a href="https://www.goodreads.com/book/show/231148075-the-art-of-spending-money" target="_blank" rel="noopener">
      <img width="130" height="190" decoding="async" loading="lazy" srcset="/images/previews/books/art-of-spending-money-130.webp 130w, /images/previews/books/art-of-spending-money-260.webp 260w" sizes="130px" src="/images/books/art-of-spending-money.jpg" alt="Cover of The Art of Spending Money by Morgan Housel">
    </a>
    <div class="book-label"><i>The Art of Spending Money</i><br>Morgan Housel</div>
  </div>
  <div class="book-entry">
    <a href="https://www.goodreads.com/book/show/197773418-slow-productivity" target="_blank" rel="noopener">
      <img width="130" height="190" decoding="async" loading="lazy" srcset="/images/previews/books/slow-productivity-130.webp 130w, /images/previews/books/slow-productivity-260.webp 260w" sizes="130px" src="/images/books/slow-productivity.jpeg" alt="Cover of Slow Productivity by Cal Newport">
    </a>
    <div class="book-label"><i>Slow Productivity</i><br>Cal Newport</div>
  </div>
  <div class="book-entry">
    <a href="https://www.goodreads.com/book/show/3228917-outliers" target="_blank" rel="noopener">
      <img width="130" height="190" decoding="async" loading="lazy" srcset="/images/previews/books/outliers-130.webp 130w, /images/previews/books/outliers-260.webp 260w" sizes="130px" src="/images/books/outliers.jpg" alt="Cover of Outliers by Malcolm Gladwell">
    </a>
    <div class="book-label"><i>Outliers</i><br>Malcolm Gladwell</div>
  </div>
  <div class="book-entry">
    <a href="https://www.goodreads.com/book/show/60965426-the-creative-act" target="_blank" rel="noopener">
      <img width="130" height="190" decoding="async" loading="lazy" srcset="/images/previews/books/creative-act-130.webp 130w, /images/previews/books/creative-act-260.webp 260w" sizes="130px" src="/images/books/creative-act.jpg" alt="Cover of The Creative Act by Rick Rubin">
    </a>
    <div class="book-label"><i>The Creative Act</i><br>Rick Rubin</div>
  </div>
</div>
</div>

## Technology and Personal Projects
{: #ai-and-technology }

I enjoy building small tools that make everyday life a little easier. Lately, I’ve been experimenting with AI-assisted programming, web development, and automation. One of my recent projects started with a new freezer in my garage.

### Garage Freezer Inventory

Buying a larger freezer solved one problem and created another. How was I going to remember everything I put in it?

I built a bilingual web application to keep track of what’s in my freezer, how much is left, and how long each item has been stored. Color-coded indicators help me decide what to use first. I also developed a companion iPhone widget so I can check my inventory directly from my home screen.

<style>
#main .section-body > figure.freezer-view { display:block; width:100%; margin:1.25em auto; text-align:center; float:none; }
.freezer-view a { display:block; margin:auto; cursor:zoom-in; width:100%; }
.freezer-view .inventory-screen { max-width:540px; aspect-ratio:1040/934; overflow:hidden; }
.freezer-view .widget-screen { max-width:364px; }
.freezer-view img { display:block; width:100%; height:auto; margin:0; padding:0; border:none; }
#main .section-body > figure.freezer-view > figcaption { font-family:inherit; width:100%; margin:.5em auto 0; text-align:center; text-wrap:balance; }
#main .freezer-note { font-size:var(--detail-scale); color:var(--content-muted); font-style:italic; text-align:center; text-wrap:balance; }
</style>

<figure class="freezer-view">
  <a class="inventory-screen" href="/images/projects/freezer-desktop.webp" aria-label="Enlarge desktop inventory">
    <img width="2080" height="2178" loading="lazy" decoding="async" src="/images/projects/freezer-desktop.webp" alt="Bilingual inventory showing salmon for use soon, dumplings to monitor, and chicken breast in normal storage.">
  </a>
  <figcaption>Garage freezer inventory with color-coded storage indicators.</figcaption>
</figure>

<figure class="freezer-view">
  <a class="widget-screen" href="/images/projects/freezer-widget.webp" aria-label="Enlarge widget preview">
    <img width="728" height="764" loading="lazy" decoding="async" src="/images/projects/freezer-widget.webp" alt="Simulated iPhone widget showing 77 days for salmon, 53 for dumplings, and 48 for chicken breast.">
  </a>
  <figcaption>Companion iPhone widget for checking inventory at a glance.</figcaption>
</figure>

<div class="freezer-note">Both views use fictional inventory data.</div>

## Cooking

Professors do research in the lab. I also do research in my kitchen. Cooking keeps me connected to home and inspires many of the examples I use in my Heat Transfer class.

<div id="cooking-photos" role="region" aria-label="Cooking photos" style="display: flex; overflow-x: auto; gap: 16px; padding: 12px 0;">

  <div style="min-width: 260px; text-align: center;">
    <a href="/images/food/beef-stir-fry.jpg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/food/beef-stir-fry-320.webp 320w, /images/previews/food/beef-stir-fry-640.webp 640w" sizes="260px" src="/images/food/beef-stir-fry.jpg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Beef stir-fried with green peppers, red peppers, and onion in a steel bowl, with chopsticks beside it"></a>
    <p style="font-size:0.85em; margin-top:6px;">青椒牛肉<br>Beef and Green Pepper Stir Fry</p>
  </div>

  <div style="min-width: 260px; text-align: center;">
    <a href="/images/food/lamb-chops.jpg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/food/lamb-chops-320.webp 320w, /images/previews/food/lamb-chops-640.webp 640w" sizes="260px" src="/images/food/lamb-chops.jpg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Spice-rubbed roasted lamb chops on a foil-lined tray over shredded scallions and carrots"></a>
    <p style="font-size:0.85em; margin-top:6px;">烤羊排<br>Roasted Lamb Chops</p>
  </div>

  <div style="min-width: 260px; text-align: center;">
    <a href="/images/food/noodle-bowl.jpg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/food/noodle-bowl-320.webp 320w, /images/previews/food/noodle-bowl-640.webp 640w" sizes="260px" src="/images/food/noodle-bowl.jpg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Bowl of noodles topped with shredded braised bamboo shoots and bok choy, with chopsticks"></a>
    <p style="font-size:0.85em; margin-top:6px;">笋丝拌面<br>Noodles with Braised Bamboo Shoots</p>
  </div>

  <div style="min-width: 260px; text-align: center;">
    <a href="/images/food/fried-rice.jpg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/food/fried-rice-320.webp 320w, /images/previews/food/fried-rice-640.webp 640w" sizes="260px" src="/images/food/fried-rice.jpg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Plate of fried rice with diced ham, egg, corn, and scallions, served with a spoon"></a>
    <p style="font-size:0.85em; margin-top:6px;">火腿蛋炒饭<br>Ham and Egg Fried Rice</p>
  </div>

  <div style="min-width: 260px; text-align: center;">
    <a href="/images/food/bibimbap.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/food/bibimbap-320.webp 320w, /images/previews/food/bibimbap-640.webp 640w" sizes="260px" src="/images/food/bibimbap.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Bowl of bibimbap with seasoned ground beef, spinach, kimchi, julienned carrots, and mushrooms over rice"></a>
    <p style="font-size:0.85em; margin-top:6px;">韩式拌饭<br>Bibimbap</p>
  </div>

  <div style="min-width: 260px; text-align: center;">
    <a href="/images/food/braised-pork-with-potatoes.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/food/braised-pork-with-potatoes-320.webp 320w, /images/previews/food/braised-pork-with-potatoes-640.webp 640w" sizes="260px" src="/images/food/braised-pork-with-potatoes.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Braised meat with potato chunks and onion, garnished with chopped scallions, in a steel bowl"></a>
    <p style="font-size:0.85em; margin-top:6px;">土豆烧牛肉<br>Braised Beef with Potatoes</p>
  </div>

  <div style="min-width: 260px; text-align: center;">
    <a href="/images/food/calamansi-chicken.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/food/calamansi-chicken-320.webp 320w, /images/previews/food/calamansi-chicken-640.webp 640w" sizes="260px" src="/images/food/calamansi-chicken.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Glass baking dish of chicken topped with lime slices, scallions, and minced garlic"></a>
    <p style="font-size:0.85em; margin-top:6px;">青柠蒜香鸡<br>Citrus Garlic Chicken</p>
  </div>

  <div style="min-width: 260px; text-align: center;">
    <a href="/images/food/mouthwatering-chicken.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/food/mouthwatering-chicken-320.webp 320w, /images/previews/food/mouthwatering-chicken-640.webp 640w" sizes="260px" src="/images/food/mouthwatering-chicken.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Sliced chicken in bright red chili oil with scallions and sesame seeds"></a>
    <p style="font-size:0.85em; margin-top:6px;">口水鸡<br>Sichuan Mouth-Watering Chicken</p>
  </div>

  <div style="min-width: 260px; text-align: center;">
    <a href="/images/food/scallion-oil-chicken.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/food/scallion-oil-chicken-320.webp 320w, /images/previews/food/scallion-oil-chicken-640.webp 640w" sizes="260px" src="/images/food/scallion-oil-chicken.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Poached chicken covered with a thick layer of chopped scallions in oil on a white plate"></a>
    <p style="font-size:0.85em; margin-top:6px;">葱油鸡<br>Scallion Oil Chicken</p>
  </div>

  <div style="min-width: 260px; text-align: center;">
    <a href="/images/food/spicy-shredded-chicken.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/food/spicy-shredded-chicken-320.webp 320w, /images/previews/food/spicy-shredded-chicken-640.webp 640w" sizes="260px" src="/images/food/spicy-shredded-chicken.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Shredded chicken tossed with onion, chili, and cilantro in a skillet"></a>
    <p style="font-size:0.85em; margin-top:6px;">椒麻手撕鸡<br>Shredded Spicy Chicken</p>
  </div>

  <div style="min-width: 260px; text-align: center;">
    <a href="/images/food/twice-cooked-pork.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/food/twice-cooked-pork-320.webp 320w, /images/previews/food/twice-cooked-pork-640.webp 640w" sizes="260px" src="/images/food/twice-cooked-pork.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Twice-cooked pork belly slices stir-fried with leeks on a white plate"></a>
    <p style="font-size:0.85em; margin-top:6px;">回锅肉<br>Twice-Cooked Pork</p>
  </div>

</div>

<style>
#travel select { margin:0; width:auto; max-width:54%; min-height:44px; padding:4px 8px; border:1px solid var(--content-rule); border-radius:6px; font-family:inherit; font-weight:400; font-size:16px; color:inherit; background-color:transparent; }
#main .section-body > .trip-heading { display:flex; align-items:center; gap:8px; justify-content:space-between; margin:1.2em 0 .5em; }
.trip-heading small { font-size:15px; font-weight:400; margin-left:auto; margin-right:5px; white-space:nowrap; }
.trip-heading .cook-controls { flex:none; }
.travel-strip { display:flex; overflow-x:auto; gap:16px; padding:2px 0 6px; scrollbar-width:thin; }
.travel-strip a, .travel-strip img { display:block; margin:0; }
@media(max-width:680px) { .trip-heading small { display:none; } }
#travel, #cooking { display:flex; align-items:center; justify-content:space-between; }
.cook-controls { display:flex; align-items:center; gap:6px; }
.cook-controls button { box-sizing:border-box; width:44px; height:44px; display:grid; place-items:center; padding:0; border-radius:50%; border:1px solid var(--content-rule); background:transparent; color:inherit; cursor:pointer; }
.cook-controls button:hover { background:rgba(120,145,155,.13); }
.cook-controls button:focus-visible { outline:3px solid var(--section-current-edge); outline-offset:2px; }
.cook-controls svg { display:block; width:19px; height:19px; }
#figure-viewer .cook-controls { padding:0 12px max(18px,env(safe-area-inset-bottom)); justify-content:center; gap:14px; }
#figure-viewer .cook-controls button { flex:none; padding:0; }
#figure-viewer .cook-label { color:white; text-align:center; font-size:16px; line-height:1.4; width:min(340px,calc(100% - 116px)); text-wrap:balance; }
#figure-viewer .cook-label small { display:block; font-size:14px; color:#c7cdd4; }
@media(max-height:480px) { #figure-viewer .cook-controls { padding-bottom:5px; } #figure-viewer .cook-label { font-size:14px; } }
</style>
<script>
document.addEventListener('DOMContentLoaded', function () {
  setupGallery(document.getElementById('cooking-photos'), document.getElementById('cooking'));
  const menu = document.createElement('select');
  menu.setAttribute('aria-label', 'Jump to a destination');
  menu.add(new Option('Destinations', ''));
  document.querySelectorAll('.travel-strip').forEach(strip => {
    const heading = strip.previousElementSibling;
    const destination = heading.textContent.trim();
    heading.classList.add('trip-heading');
    heading.tabIndex = -1;
    menu.add(new Option(destination, heading.id));
    strip.id = heading.id + '-photos';
    strip.setAttribute('role','region');
    strip.setAttribute('aria-label',destination + ' photos');
    const count = document.createElement('small');
    count.textContent = strip.querySelectorAll('a').length + ' photos';
    heading.append(count);
    setupGallery(strip,heading,destination);
  });
  menu.onchange = () => {
    if (!menu.value) return;
    const target = document.getElementById(menu.value);
    location.hash = menu.value;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
    menu.selectedIndex = 0;
  };
  document.getElementById('travel').append(menu);

  function setupGallery(strip,heading,destination) {
    const links = Array.from(strip.querySelectorAll('a'));
    const controls = (move, name, item) => {
      const bar = document.createElement('span');
      bar.className = 'cook-controls';
      for (const step of [-1, 1]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', (step < 0 ? 'Previous' : 'Next') + ' ' + item);
        button.setAttribute('aria-controls', name);
        button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + (step < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg>';
        button.onclick = () => move(step);
        bar.append(button);
      }
      return bar;
    };
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const scroll = left => strip.scrollTo({left, behavior:reduce.matches ? 'instant' : 'smooth'});
    const offset = i => links[i].parentElement.getBoundingClientRect().left - strip.getBoundingClientRect().left + strip.scrollLeft;
    function advance(step) {
      const max = strip.scrollWidth - strip.clientWidth;
      const x = strip.scrollLeft;
      if (step > 0 && x >= max - 1) return scroll(0);
      if (step < 0 && x <= 1) return scroll(max);
      const stops = links.map((_,i) => offset(i));
      if (step < 0) stops.reverse();
      scroll(stops.find(px => step * (px - x) > 1) ?? (step > 0 ? max : 0));
    }
    heading.append(controls(advance,strip.id, destination ? 'photo in ' + destination : 'dish'));
    const viewer = document.getElementById('figure-viewer');
    if (!viewer) return;
    const photo = viewer.querySelector('img');
    let index = -1;
    const bar = controls(change,viewer.id,destination ? 'photo' : 'dish');
    bar.onclick = event => event.stopPropagation();
    const label = document.createElement('span');
    label.className = 'cook-label';
    label.setAttribute('aria-live','polite');
    label.setAttribute('aria-atomic','true');
    bar.firstChild.after(label);
    function caption() {
      const count = document.createElement('small');
      count.textContent = (index + 1) + ' / ' + links.length;
      if (destination) return label.replaceChildren(destination, count);
      label.replaceChildren(...links[index].nextElementSibling.cloneNode(true).childNodes, count);
    }
    function change(step) {
      index = (index + step + links.length) % links.length;
      if (photo.classList.contains('zoomed')) viewer.querySelector('.zoom').click();
      photo.alt = links[index].querySelector('img').alt;
      photo.src = links[index].href;
      caption();
    }
    links.forEach((link,i) => link.addEventListener('click', () => {
      if (!viewer.open || photo.src !== link.href) return;
      index = i;
      caption();
      viewer.append(bar);
    }));
    viewer.addEventListener('keydown', event => {
      if (index < 0 || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      change(event.key === 'ArrowLeft' ? -1 : 1);
    });
    if (destination) {
      let start;
      const stage = viewer.querySelector('.figure-stage');
      stage.addEventListener('touchstart', event => {
        start = index >= 0 && event.touches.length === 1 && !photo.classList.contains('zoomed') ? event.touches[0] : null;
      }, {passive:true});
      stage.addEventListener('touchend', event => {
        if (!start || index < 0 || photo.classList.contains('zoomed')) return;
        const end = event.changedTouches[0];
        const dx = end.clientX - start.clientX;
        const dy = end.clientY - start.clientY;
        start = null;
        if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) {
          if (event.cancelable) event.preventDefault();
          change(dx < 0 ? 1 : -1);
        }
      }, {passive:false});
    }
    viewer.addEventListener('close', () => {
      if (index < 0) return;
      bar.remove();
      const x = offset(index);
      const width = links[index].parentElement.offsetWidth;
      if (x < strip.scrollLeft || x + width > strip.scrollLeft + strip.clientWidth)
        strip.scrollLeft = x - (strip.clientWidth - width) / 2;
      links[index].focus({preventScroll:true});
      index = -1;
    });
  }
});
</script>

## Travel

<p><em>"The real voyage of discovery consists not in seeking new landscapes, but in having new eyes."</em><br>— Marcel Proust</p>

### New York City, NY

<div class="travel-strip">
  <div style="min-width: 260px;"><a href="/images/travel/NYC/NYC-1.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/NYC/NYC-1-320.webp 320w, /images/previews/travel/NYC/NYC-1-640.webp 640w" sizes="260px" src="/images/travel/NYC/NYC-1.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Aerial view of Lower Manhattan and the Hudson River from an airplane window, with the wing in the foreground"></a></div>
  <div style="min-width: 140px;"><a href="/images/travel/NYC/NYC-9.jpeg" style="cursor:zoom-in"><img width="140" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/NYC/NYC-9-320.webp 320w, /images/previews/travel/NYC/NYC-9-640.webp 640w" sizes="140px" src="/images/travel/NYC/NYC-9.jpeg" style="width:140px; height:200px; object-fit:cover; border-radius:8px;" alt="Three people at a graduation, the one in the middle wearing purple doctoral regalia"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/NYC/NYC-2.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/NYC/NYC-2-320.webp 320w, /images/previews/travel/NYC/NYC-2-640.webp 640w" sizes="260px" src="/images/travel/NYC/NYC-2.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Busy Manhattan avenue with yellow taxis and traffic, seen from above"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/NYC/NYC-3.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/NYC/NYC-3-320.webp 320w, /images/previews/travel/NYC/NYC-3-640.webp 640w" sizes="260px" src="/images/travel/NYC/NYC-3.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Looking straight up between glass skyscrapers toward a cloudy blue sky"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/NYC/NYC-10.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/NYC/NYC-10-320.webp 320w, /images/previews/travel/NYC/NYC-10-640.webp 640w" sizes="260px" src="/images/travel/NYC/NYC-10.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Distant Manhattan skyline beyond rows of low-rise buildings under a blue sky"></a></div>
  <div style="min-width: 140px;"><a href="/images/travel/NYC/NYC-4.jpeg" style="cursor:zoom-in"><img width="140" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/NYC/NYC-4-320.webp 320w, /images/previews/travel/NYC/NYC-4-640.webp 640w" sizes="140px" src="/images/travel/NYC/NYC-4.jpeg" style="width:140px; height:200px; object-fit:cover; border-radius:8px;" alt="Topiary bear made of moss beside potted shrubs at a building entrance"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/NYC/NYC-5.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/NYC/NYC-5-320.webp 320w, /images/previews/travel/NYC/NYC-5-640.webp 640w" sizes="260px" src="/images/travel/NYC/NYC-5.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Outdoor flower stand with rows of colorful bouquets on a city sidewalk"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/NYC/NYC-6.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/NYC/NYC-6-320.webp 320w, /images/previews/travel/NYC/NYC-6-640.webp 640w" sizes="260px" src="/images/travel/NYC/NYC-6.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Corner building covered in pink flowers below large fashion billboards"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/NYC/NYC-7.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/NYC/NYC-7-320.webp 320w, /images/previews/travel/NYC/NYC-7-640.webp 640w" sizes="260px" src="/images/travel/NYC/NYC-7.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Ivy-covered stone building with a bell tower across a wide green lawn"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/NYC/NYC-8.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/NYC/NYC-8-320.webp 320w, /images/previews/travel/NYC/NYC-8-640.webp 640w" sizes="260px" src="/images/travel/NYC/NYC-8.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Gothic stone building with a central tower and arched entrance under a clear sky"></a></div>
</div>

### Washington, D.C.

<div class="travel-strip">
  <div style="min-width: 140px;"><a href="/images/travel/DC/DC-1.jpeg" style="cursor:zoom-in"><img width="140" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/DC/DC-1-320.webp 320w, /images/previews/travel/DC/DC-1-640.webp 640w" sizes="140px" src="/images/travel/DC/DC-1.jpeg" style="width:140px; height:200px; object-fit:cover; border-radius:8px;" alt="Airport terminal concourse with domed ceilings and a large American flag"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/DC/DC-7.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/DC/DC-7-320.webp 320w, /images/previews/travel/DC/DC-7-640.webp 640w" sizes="260px" src="/images/travel/DC/DC-7.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Four people in conference badges in front of the AIAA ASCEND backdrop"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/DC/DC-6.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/DC/DC-6-320.webp 320w, /images/previews/travel/DC/DC-6-640.webp 640w" sizes="260px" src="/images/travel/DC/DC-6.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Four people beside the California pillar at the National World War II Memorial"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/DC/DC-2.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/DC/DC-2-320.webp 320w, /images/previews/travel/DC/DC-2-640.webp 640w" sizes="260px" src="/images/travel/DC/DC-2.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="U.S. Capitol under storm clouds, seen between two parked tour buses"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/DC/DC-3.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/DC/DC-3-320.webp 320w, /images/previews/travel/DC/DC-3-640.webp 640w" sizes="260px" src="/images/travel/DC/DC-3.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Washington Monument rising above trees under a cloudy sky"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/DC/DC-4.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/DC/DC-4-320.webp 320w, /images/previews/travel/DC/DC-4-640.webp 640w" sizes="260px" src="/images/travel/DC/DC-4.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="View down the Reflecting Pool toward the Washington Monument from the Lincoln Memorial steps"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/DC/DC-5.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/DC/DC-5-320.webp 320w, /images/previews/travel/DC/DC-5-640.webp 640w" sizes="260px" src="/images/travel/DC/DC-5.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Jet aircraft hanging above visitors in a museum hall, seen from an upper level"></a></div>
</div>

### Maine and Acadia National Park
{: #acadia-national-park-me }

<div class="travel-strip">
  <div style="min-width: 260px;"><a href="/images/travel/Acadia%20National%20Park/acadia-1.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Acadia-National-Park/acadia-1-320.webp 320w, /images/previews/travel/Acadia-National-Park/acadia-1-640.webp 640w" sizes="260px" src="/images/travel/Acadia National Park/acadia-1.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Yang pointing to a Welcome to Maine sign at the Kittery visitor center in fresh snow"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Acadia%20National%20Park/acadia-2.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Acadia-National-Park/acadia-2-320.webp 320w, /images/previews/travel/Acadia-National-Park/acadia-2-640.webp 640w" sizes="260px" src="/images/travel/Acadia National Park/acadia-2.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Snow-covered Jordan Pond with rounded mountains behind it and a park sign"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Acadia%20National%20Park/acadia-3.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Acadia-National-Park/acadia-3-320.webp 320w, /images/previews/travel/Acadia-National-Park/acadia-3-640.webp 640w" sizes="260px" src="/images/travel/Acadia National Park/acadia-3.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Sun setting over calm ocean water beyond dark coastal rocks"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Acadia%20National%20Park/acadia-4.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Acadia-National-Park/acadia-4-320.webp 320w, /images/previews/travel/Acadia-National-Park/acadia-4-640.webp 640w" sizes="260px" src="/images/travel/Acadia National Park/acadia-4.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="White lighthouse on a wooded cliff above the ocean"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Acadia%20National%20Park/acadia-5.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Acadia-National-Park/acadia-5-320.webp 320w, /images/previews/travel/Acadia-National-Park/acadia-5-640.webp 640w" sizes="260px" src="/images/travel/Acadia National Park/acadia-5.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Lighthouse on a rocky shore in heavy fog, with waves breaking below"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Acadia%20National%20Park/acadia-7.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Acadia-National-Park/acadia-7-320.webp 320w, /images/previews/travel/Acadia-National-Park/acadia-7-640.webp 640w" sizes="260px" src="/images/travel/Acadia National Park/acadia-7.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Weathered wooden summit post carved with elevation 520 feet, surrounded by evergreens"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Acadia%20National%20Park/acadia-6.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Acadia-National-Park/acadia-6-320.webp 320w, /images/previews/travel/Acadia-National-Park/acadia-6-640.webp 640w" sizes="260px" src="/images/travel/Acadia National Park/acadia-6.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="View from a granite summit over a forested shoreline and the sparkling ocean"></a></div>
</div>

### Boston, MA

<div class="travel-strip">
  <div style="min-width: 140px;"><a href="/images/travel/Boston/BOS-1.jpeg" style="cursor:zoom-in"><img width="140" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Boston/BOS-1-320.webp 320w, /images/previews/travel/Boston/BOS-1-640.webp 640w" sizes="140px" src="/images/travel/Boston/BOS-1.jpeg" style="width:140px; height:200px; object-fit:cover; border-radius:8px;" alt="Bunker Hill Monument obelisk with a statue in front under a blue sky with clouds"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Boston/BOS-2.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Boston/BOS-2-320.webp 320w, /images/previews/travel/Boston/BOS-2-640.webp 640w" sizes="260px" src="/images/travel/Boston/BOS-2.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Bronze plaque reading &quot;Don't fire 'til you see the whites of their eyes&quot; at Bunker Hill Monument"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Boston/BOS-3.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Boston/BOS-3-320.webp 320w, /images/previews/travel/Boston/BOS-3-640.webp 640w" sizes="260px" src="/images/travel/Boston/BOS-3.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Boston skyline across the harbor on a sunny day"></a></div>
  <div style="min-width: 140px;"><a href="/images/travel/Boston/BOS-4.jpeg" style="cursor:zoom-in"><img width="140" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Boston/BOS-4-320.webp 320w, /images/previews/travel/Boston/BOS-4-640.webp 640w" sizes="140px" src="/images/travel/Boston/BOS-4.jpeg" style="width:140px; height:200px; object-fit:cover; border-radius:8px;" alt="Yang standing beside the John Harvard statue"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Boston/BOS-5.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Boston/BOS-5-320.webp 320w, /images/previews/travel/Boston/BOS-5-640.webp 640w" sizes="260px" src="/images/travel/Boston/BOS-5.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Red-brick university buildings and bare trees along a curving campus path"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Boston/BOS-6.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Boston/BOS-6-320.webp 320w, /images/previews/travel/Boston/BOS-6-640.webp 640w" sizes="260px" src="/images/travel/Boston/BOS-6.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Tree-lined street of brownstone row houses with parked cars"></a></div>
</div>

### San Francisco, CA

<div class="travel-strip">
  <div style="min-width: 140px;"><a href="/images/travel/SF/SF-3.jpeg" style="cursor:zoom-in"><img width="140" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/SF/SF-3-320.webp 320w, /images/previews/travel/SF/SF-3-640.webp 640w" sizes="140px" src="/images/travel/SF/SF-3.jpeg" style="width:140px; height:200px; object-fit:cover; border-radius:8px;" alt="Looking up a downtown street between glass skyscrapers"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/SF/SF-1.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/SF/SF-1-320.webp 320w, /images/previews/travel/SF/SF-1-640.webp 640w" sizes="260px" src="/images/travel/SF/SF-1.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Golden Gate Bridge across the bay, seen from the shoreline"></a></div>
  <div style="min-width: 140px;"><a href="/images/travel/SF/SF-2.jpeg" style="cursor:zoom-in"><img width="140" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/SF/SF-2-320.webp 320w, /images/previews/travel/SF/SF-2-640.webp 640w" sizes="140px" src="/images/travel/SF/SF-2.jpeg" style="width:140px; height:200px; object-fit:cover; border-radius:8px;" alt="Yang standing on a seawall with the Golden Gate Bridge behind"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/SF/SF-4.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/SF/SF-4-320.webp 320w, /images/previews/travel/SF/SF-4-640.webp 640w" sizes="260px" src="/images/travel/SF/SF-4.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Golden Gate Bridge at sunset from the hills above, with pink clouds"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/SF/SF-5.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/SF/SF-5-320.webp 320w, /images/previews/travel/SF/SF-5-640.webp 640w" sizes="260px" src="/images/travel/SF/SF-5.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="City lights at dusk with the Golden Gate Bridge silhouetted against an orange sky"></a></div>
</div>

### San Diego, CA

<div class="travel-strip">
  <div style="min-width: 140px;"><a href="/images/travel/SD/SD-1.jpeg" style="cursor:zoom-in"><img width="140" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/SD/SD-1-320.webp 320w, /images/previews/travel/SD/SD-1-640.webp 640w" sizes="140px" src="/images/travel/SD/SD-1.jpeg" style="width:140px; height:200px; object-fit:cover; border-radius:8px;" alt="Row of tall palm trees along a street under a blue sky"></a></div>
  <div style="min-width: 140px;"><a href="/images/travel/SD/SD-2.jpeg" style="cursor:zoom-in"><img width="140" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/SD/SD-2-320.webp 320w, /images/previews/travel/SD/SD-2-640.webp 640w" sizes="140px" src="/images/travel/SD/SD-2.jpeg" style="width:140px; height:200px; object-fit:cover; border-radius:8px;" alt="Giant statue of a sailor kissing a nurse on the waterfront"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/SD/SD-3.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/SD/SD-3-320.webp 320w, /images/previews/travel/SD/SD-3-640.webp 640w" sizes="260px" src="/images/travel/SD/SD-3.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Coastal view over hills and neighborhoods toward the ocean under streaky clouds"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/SD/SD-4.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/SD/SD-4-320.webp 320w, /images/previews/travel/SD/SD-4-640.webp 640w" sizes="260px" src="/images/travel/SD/SD-4.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Yang standing on a hilltop overlook above the coast"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/SD/SD-5.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/SD/SD-5-320.webp 320w, /images/previews/travel/SD/SD-5-640.webp 640w" sizes="260px" src="/images/travel/SD/SD-5.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Two turtles sunning on the edge of a lily pond"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/SD/SD-6.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/SD/SD-6-320.webp 320w, /images/previews/travel/SD/SD-6-640.webp 640w" sizes="260px" src="/images/travel/SD/SD-6.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Sea lions resting on rocks and sand beside the surf"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/SD/SD-7.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/SD/SD-7-320.webp 320w, /images/previews/travel/SD/SD-7-640.webp 640w" sizes="260px" src="/images/travel/SD/SD-7.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Rocky shoreline with waves and coastal cliffs in the distance"></a></div>
</div>

### Portland, OR

<div class="travel-strip">
  <div style="min-width: 140px;"><a href="/images/travel/Portland/PL-1.jpeg" style="cursor:zoom-in"><img width="140" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Portland/PL-1-320.webp 320w, /images/previews/travel/Portland/PL-1-640.webp 640w" sizes="140px" src="/images/travel/Portland/PL-1.jpeg" style="width:140px; height:200px; object-fit:cover; border-radius:8px;" alt="Welcome to Portland poster showing the city skyline and Mount Hood"></a></div>
  <div style="min-width: 140px;"><a href="/images/travel/Portland/PL-4.jpeg" style="cursor:zoom-in"><img width="140" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Portland/PL-4-320.webp 320w, /images/previews/travel/Portland/PL-4-640.webp 640w" sizes="140px" src="/images/travel/Portland/PL-4.jpeg" style="width:140px; height:200px; object-fit:cover; border-radius:8px;" alt="Tall two-tier waterfall with a stone footbridge in a mossy gorge"></a></div>
  <div style="min-width: 140px;"><a href="/images/travel/Portland/PL-5.jpeg" style="cursor:zoom-in"><img width="140" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Portland/PL-5-320.webp 320w, /images/previews/travel/Portland/PL-5-640.webp 640w" sizes="140px" src="/images/travel/Portland/PL-5.jpeg" style="width:140px; height:200px; object-fit:cover; border-radius:8px;" alt="Yang standing at a guardrail above a wide river gorge"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Portland/PL-2.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Portland/PL-2-320.webp 320w, /images/previews/travel/Portland/PL-2-640.webp 640w" sizes="260px" src="/images/travel/Portland/PL-2.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="View over the city and river toward distant mountains under a cloudy sky"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Portland/PL-3.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Portland/PL-3-320.webp 320w, /images/previews/travel/Portland/PL-3-640.webp 640w" sizes="260px" src="/images/travel/Portland/PL-3.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Cable-stayed bridge over the river with a faint rainbow in the clouds"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Portland/PL-6.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Portland/PL-6-320.webp 320w, /images/previews/travel/Portland/PL-6-640.webp 640w" sizes="260px" src="/images/travel/Portland/PL-6.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Airport terminal with a wooden slatted ceiling and indoor trees"></a></div>
</div>

### Seattle, WA

<div class="travel-strip">
  <div style="min-width: 140px;"><a href="/images/travel/Seattle/SEA-1.jpeg" style="cursor:zoom-in"><img width="140" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Seattle/SEA-1-320.webp 320w, /images/previews/travel/Seattle/SEA-1-640.webp 640w" sizes="140px" src="/images/travel/Seattle/SEA-1.jpeg" style="width:140px; height:200px; object-fit:cover; border-radius:8px;" alt="Snow-capped Mount Rainier rising beyond a forested road"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Seattle/SEA-2.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Seattle/SEA-2-320.webp 320w, /images/previews/travel/Seattle/SEA-2-640.webp 640w" sizes="260px" src="/images/travel/Seattle/SEA-2.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Yang in front of a plant-covered wall with &quot;the spheres&quot; sign"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Seattle/SEA-3.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Seattle/SEA-3-320.webp 320w, /images/previews/travel/Seattle/SEA-3-640.webp 640w" sizes="260px" src="/images/travel/Seattle/SEA-3.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Orange and yellow autumn trees along a lakeside park path"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Seattle/SEA-4.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Seattle/SEA-4-320.webp 320w, /images/previews/travel/Seattle/SEA-4-640.webp 640w" sizes="260px" src="/images/travel/Seattle/SEA-4.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Seattle skyline and Space Needle lit up at night"></a></div>
  <div style="min-width: 260px;"><a href="/images/travel/Seattle/SEA-5.jpeg" style="cursor:zoom-in"><img width="260" height="200" decoding="async" loading="lazy" srcset="/images/previews/travel/Seattle/SEA-5-320.webp 320w, /images/previews/travel/Seattle/SEA-5-640.webp 640w" sizes="260px" src="/images/travel/Seattle/SEA-5.jpeg" style="width:260px; height:200px; object-fit:cover; border-radius:8px;" alt="Seattle skyline at night reflected in the water"></a></div>
</div>
