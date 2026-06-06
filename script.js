/* ============================================================
   Kishore N — site logic
   Content comes from data.js (the SITE_DATA object).
   No server needed — this runs by opening index.html directly.
   ============================================================ */

function ytId(url){
  const m=String(url).match(/(?:v=|youtu\.be\/|embed\/)([\w-]{6,})/);
  return m?m[1]:String(url).trim();
}

/* ---------- FILMOGRAPHY ---------- */
(function(){
  const row=document.getElementById('filmRow');
  row.innerHTML='';
  SITE_DATA.films.forEach(f=>{
    const card=document.createElement('div');
    card.className='film-card';
    card.innerHTML=`<img src="${f.poster}" alt="${f.title}" loading="lazy">
      <div class="film-meta"><h3>${f.title}</h3><span>${f.genre} · ${f.year}</span></div>`;
    row.appendChild(card);
  });
})();

/* ---------- SHOWREEL + TRAILERS (YouTube player) ---------- */
(function(){
  const list=document.getElementById('trailerList');
  const wrap=document.getElementById('videoWrap');
  const facade=document.getElementById('videoFacade');
  const thumb=document.getElementById('facadeThumb');
  const trailers=SITE_DATA.trailers;
  if(!trailers.length)return;
  // running from a double-clicked file? then YouTube embeds are blocked → open on YouTube instead
  const isLocalFile=(location.protocol==='file:');
  let current=ytId(trailers[0].youtube_id);

  function setThumb(id){
    // maxres first, fall back to hqdefault if it 404s
    thumb.onerror=()=>{thumb.onerror=null;thumb.src=`https://i.ytimg.com/vi/${id}/hqdefault.jpg`;};
    thumb.src=`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  }
  function embedHTML(id){
    const origin=encodeURIComponent(location.origin||'');
    return `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&origin=${origin}" title="Trailer"
      frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  }
  function play(id){
    if(isLocalFile){
      // YouTube blocks embeds opened from a local file. Show a notice instead of a silent redirect.
      wrap.innerHTML=`<div class="video-notice">
        <p><strong>Preview only</strong></p>
        <p>YouTube can't play inside the page when this file is opened directly from your computer.</p>
        <p>Once the site is hosted online (e.g. GitHub Pages), the trailer plays right here.</p>
        <p><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">▶ Watch the trailer on YouTube</a></p>
      </div>`;
      return;
    }
    wrap.innerHTML=embedHTML(id);
  }
  // initial facade
  setThumb(current);
  facade.onclick=()=>play(current);

  // trailer list
  list.innerHTML='';
  trailers.forEach((t,i)=>{
    const id=ytId(t.youtube_id);
    const item=document.createElement('div');
    item.className='trailer-item'+(i===0?' active':'');
    item.innerHTML=`<div class="trailer-thumb">▶</div>
      <div class="trailer-info"><h4>${t.title}</h4><span>${t.duration}</span></div>`;
    item.onclick=()=>{
      current=id;
      // rebuild facade (in case a previous one was playing) then load
      wrap.innerHTML=`<div id="videoFacade" class="video-facade">
        <img id="facadeThumb" src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="Play trailer">
        <button class="facade-play" aria-label="Play"><span>▶</span></button></div>`;
      document.getElementById('videoFacade').onclick=()=>play(id);
      play(id);
      document.querySelectorAll('.trailer-item').forEach(el=>el.classList.remove('active'));
      item.classList.add('active');
    };
    list.appendChild(item);
  });
})();

/* ---------- AWARDS ---------- */
(function(){
  const grid=document.getElementById('awardGrid');
  grid.innerHTML='';
  // a single laurel branch as SVG; mirrored via CSS for the right side
  const laurel=`<svg class="laurel-svg" viewBox="0 0 70 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M58 14 C36 22 22 48 22 78 C22 108 36 130 56 140" fill="none" stroke="var(--gold)" stroke-width="2.2" stroke-linecap="round"/>
    <g fill="var(--gold)">
      <ellipse cx="50" cy="22" rx="8" ry="4" transform="rotate(-55 50 22)"/>
      <ellipse cx="40" cy="33" rx="9" ry="4.4" transform="rotate(-44 40 33)"/>
      <ellipse cx="32" cy="46" rx="9.5" ry="4.6" transform="rotate(-30 32 46)"/>
      <ellipse cx="27" cy="61" rx="10" ry="4.8" transform="rotate(-16 27 61)"/>
      <ellipse cx="25" cy="78" rx="10" ry="4.8" transform="rotate(-2 25 78)"/>
      <ellipse cx="27" cy="95" rx="10" ry="4.8" transform="rotate(12 27 95)"/>
      <ellipse cx="32" cy="111" rx="9.5" ry="4.6" transform="rotate(26 32 111)"/>
      <ellipse cx="40" cy="125" rx="9" ry="4.4" transform="rotate(40 40 125)"/>
      <ellipse cx="50" cy="135" rx="8" ry="4" transform="rotate(52 50 135)"/>
    </g>
  </svg>`;
  SITE_DATA.awards.forEach(a=>{
    const c=document.createElement('div');
    c.className='award-card';
    c.innerHTML=`<div class="laurel-left">${laurel}</div>
      <div class="award-text">
        <h3>${a.title}</h3>
        ${a.sub?`<p class="award-sub">${a.sub}</p>`:''}
        ${a.detail?`<p>${a.detail}</p>`:''}
        ${a.year?`<p class="yr">${a.year}</p>`:''}
      </div>
      <div class="laurel-right">${laurel}</div>`;
    grid.appendChild(c);
  });
})();

/* ---------- WHAT I DO (service cards) ---------- */
(function(){
  const wrap=document.getElementById('serviceCards');
  if(!wrap)return;
  wrap.innerHTML='';
  SITE_DATA.services.forEach((s,i)=>{
    const c=document.createElement('div');
    c.className='service-card';
    c.style.animationDelay=(i*0.06)+'s';
    c.innerHTML=`<span class="svc-ic">${s.icon}</span>
      <div class="svc-body"><h4>${s.title}</h4><p>${s.desc}</p></div>`;
    wrap.appendChild(c);
  });
})();

/* ---------- MEDIA SECTIONS (Ilaiyaraaja / Celebrities / Launch / Trailer) ---------- */
(function(){
  const wrap=document.getElementById('mediaSections');
  wrap.innerHTML='';
  const order=[],groups={};
  SITE_DATA.media.forEach(r=>{
    if(!groups[r.section]){groups[r.section]=[];order.push(r.section);}
    groups[r.section].push(r);
  });
  const icons={'Interaction with Ilaiyaraaja':'🎵','Celebrities About Director':'🌟','Launch Events':'🎉','Behind the Scenes':'🎬'};
  order.forEach(name=>{
    const block=document.createElement('div');
    block.className='media-block';
    const cards=groups[name].map(item=>{
      const isVideo=item.link&&item.link!=='#'&&/youtu/.test(item.link);
      return `<a class="media-card${isVideo?' is-video':''}" href="${item.link||'#'}" ${item.link&&item.link!=='#'?'target="_blank" rel="noopener"':''}>
        <div class="media-thumb"><img src="${item.thumb}" alt="${item.title}" loading="lazy" onerror="this.style.display='none';this.parentNode.classList.add('media-fallback')">${isVideo?'<span class="play-badge">▶</span>':''}</div>
        <span class="media-cap">${item.title}</span>
      </a>`;
    }).join('');
    block.innerHTML=`<h2 class="section-title">${icons[name]||'🎬'} ${name.toUpperCase()}</h2>
      <div class="media-row">${cards}</div>`;
    wrap.appendChild(block);
  });
})();

/* ---------- NAV behaviour ---------- */
const nav=document.getElementById('nav');
window.addEventListener('scroll',()=>nav.classList.toggle('scrolled',window.scrollY>40));
const hb=document.getElementById('hamburger'),links=document.getElementById('navLinks');
hb.onclick=()=>links.classList.toggle('open');
links.querySelectorAll('a').forEach(a=>a.onclick=()=>links.classList.remove('open'));

/* ---------- contact form (mailto, no backend) ---------- */
document.getElementById('sendBtn').onclick=()=>{
  const n=document.getElementById('cName').value;
  const e=document.getElementById('cEmail').value;
  const m=document.getElementById('cMsg').value;
  const body=encodeURIComponent(`Name: ${n}\nEmail: ${e}\n\n${m}`);
  window.location.href=`mailto:director.kishore.n@gmail.com?subject=${encodeURIComponent('Website enquiry from '+(n||'visitor'))}&body=${body}`;
};

/* ---------- scroll reveal ---------- */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)en.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('section').forEach(s=>{s.classList.add('reveal');io.observe(s)});
