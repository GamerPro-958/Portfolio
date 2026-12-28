/*
  Dhruv's portfolio • Writing
  Save as blog.js beside dhruv-portfolio.html. Load ONCE before </body>:
  Use an external script tag with src="./blog.js".
  Or paste the contents inside a script tag at that location.
  This file takes over #blogGrid and .blog-head a. No edits to the old POSTS required.
*/
(() => {
  'use strict';
  // EDIT HERE. First three featured entries appear on the homepage.
  // These are draft posts. Dates are blank until you publish (e.g. '2026-12-27').
  // Each [heading, paragraph, optional further paragraphs...] is one section.
  // Use a unique permanent lowercase slug for each post. Image paths are relative to the HTML.
  const articles = [
    {
      slug:'jarvis', category:'AI', date:'', featured:true, image:'images/jarvis.jpg',
      title:'Six months building J.A.R.V.I.S.',
      intro:'I started with a question from Iron Man. How much of a personal assistant could I build myself?',
      sections:[
        ['One request, two ways','With a keyboard, I can look at a command before I send it. When I speak, the assistant has to work with what it heard. Giving J.A.R.V.I.S. both voice and text input made that difference hard to ignore.',
        'Imagine asking an assistant to open something. If it gets the request wrong, I want to know whether it heard the wrong words or misunderstood the right ones. Typing the same request gives me a way to separate those two questions.'],
        ['What I would build next','I spent about six months on this project. The feature I would explore next is a small preview of what the assistant thinks I asked it to do. A chance to correct a request before it runs would make the assistant much easier to trust.']
      ]
    },
    {
      slug:'studentos', category:'Software', date:'', featured:true, image:'images/studentos.png',
      title:'153.5 hours behind StudentOS',
      intro:'A month of SwiftUI, student feedback and a question I ask every evening. What should I work on first?',
      sections:[
        ['The problem on my desk','A small assignment due tomorrow and a large project due Friday can compete for the same evening. Sorting by deadline gives one answer. Thinking about how much work is left can give a very different one.',
        'That everyday decision shaped StudentOS. I wanted a place where students could see their assignments, schedule and grades together, then choose what to work on.'],
        ['Building it during co-op','During my 153.5-hour placement with the Career Education Council, I built the iOS app in SwiftUI and connected it to Google Classroom. The dashboard, agenda and focus timer each cover a different part of that evening routine.'],
        ['A better test','The placement also gave me a chance to test the app with real users. My favourite question for a future test is simple. If someone opens StudentOS with 20 minutes before dinner, can they decide what to start without asking me where to tap?']
      ]
    },
    {
      slug:'icarus', category:'Games', date:'', featured:true, image:'images/icarus.png',
      title:'The making of ICARUS',
      intro:'What a team game project taught me about the distance between a working feature and a playable game.',
      sections:[
        ['A shared project','My team built ICARUS for the DPCDSB Game Development Competition. I spent around 20 hours on the project. Working in GameMaker meant we could see how code, sprites, sound and rooms fit together in one place.'],
        ['The first minute','When you already know the controls, it is surprisingly easy to miss what a new player might find confusing. I like to think about what the first minute communicates without any help from the developers.',
        'Can a player tell what they control? Does the game respond clearly to an input? Those are questions I would put at the centre of the next playtest.'],
        ['Two ways to look at a game','A playable build shows the result. The project files tell another story. They show how we split the game into objects, events and scripts, and how small decisions made by different people became one experience.']
      ]
    },
    {
      slug:'robot-arm', category:'Robotics', date:'', image:'', art:'arm',
      title:'What a servo angle leaves out',
      intro:'Building a robotic arm for Skills Ontario made me think about what happens after the code runs.',
      sections:[
        ['From a model to a mechanism','For the 2026 Skills Ontario qualifiers, I worked on the robotic arm. My role included 3D modelling, mechanical assembly and programming servo movements in C++.',
        'A servo command gives you an angle. The useful question is where the end of the arm will be. That depends on the lengths of the links, the position of the joints and the way the parts are mounted.'],
        ['Why I enjoy hardware','Even a small change in a joint angle can move the tip several centimetres on a long arm. I can work through that on paper, model it and then see it on the physical robot. That connection is one reason I want to study computer engineering.']
      ]
    },
    {
      slug:'puck-robot', category:'Robotics', date:'', image:'', art:'puck',
      title:'When the puck moves off the line',
      intro:'One change in where a puck could end up forced us to rethink our autonomous robot for 2027.',
      sections:[
        ['A useful assumption','Our early idea used the black line beneath the starting pucks. The robot could stop at a known position and use a slide to push a puck toward the left-side exit. That made the first four pucks a fairly predictable problem.'],
        ['What happens after four?','A puck returned by the other team can land away from that line. The sensor might find the line perfectly and still tell us nothing about where the puck is.'],
        ['The next prototype','We are exploring a mecanum drivetrain and an intake that can collect scattered pucks. I want to test the pickup separately from the rest of the robot. Starting with different offsets and approach angles should tell us how accurately the drivetrain needs to line up. This design is still in development.']
      ]
    },
    {
      slug:'portfolio', category:'Software', date:'', image:'images/personal-portfolio.png',
      title:'The small details behind this site',
      intro:'A jumping close button and a stubborn search highlight made two surprisingly useful debugging lessons.',
      sections:[
        ['The travelling close button','When I opened a project, the close button started inside the card and jumped to the corner of the screen. The giveaway was the timing. It moved exactly when the opening animation finished.',
        'The animation temporarily made the transformed card the positioning reference for the button. When the transform disappeared, the reference changed. Giving the card position: relative kept that reference stable.'],
        ['Remembering a choice','My command palette had a similar problem. Every time I opened it, the highlight went back to About. I was resetting the selected index to zero. Removing that reset and tracking which command was clicked made the menu feel more predictable.'],
        ['A habit worth keeping','Now when a control looks right at first, I try the second interaction too. I reopen the menu, switch projects or scroll back up. That is often where the interesting bugs appear.']
      ]
    }
  ];
  const transitionMs = 2000; // Set to 0 to disable the card transition.
  const grid=document.querySelector('#blogGrid'), launch=document.querySelector('#blog .blog-head a');
  if(!grid || !launch || document.querySelector('#dsBlog')) return;
  const homeTitle=document.title, root=document.documentElement;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const css=document.createElement('style');
  css.textContent=`
  /* The original page remains laid out, so pinned sections and scroll positions survive. */
  html.ds-open{overflow:hidden!important}
  .ds-open body>.ds-behind{visibility:hidden!important;pointer-events:none!important}
  .ds-open body>.ds-behind *{visibility:hidden!important}
  #dsBlog[hidden],#dsBlog [hidden],#dsWarp[hidden]{display:none!important}
  #dsBlog{position:fixed;inset:0;z-index:8200;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;
    scrollbar-color:var(--teal) var(--bg);scrollbar-width:thin;scroll-padding-top:115px}
  #dsBlog:focus{outline:none}
  #dsBlog .ds-shell{width:min(90%,var(--maxw));margin:auto;padding:138px 0 135px}
  #dsBlog .nav-inner{position:fixed;top:18px;left:50%;transform:translateX(-50%);width:min(94%,var(--maxw));z-index:5}
  #dsBlog .ds-tools,#dsBlog .ds-filters,#dsBlog .ds-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
  #dsBlog .ds-row{justify-content:space-between;gap:18px;margin:35px 0 18px}
  #dsBlog h1{font-size:clamp(42px,6vw,88px);line-height:1.04;letter-spacing:-.038em;margin:12px 0 20px}
  #dsBlog .ds-ink{background:linear-gradient(110deg,var(--teal),#5387fc,var(--violet));background-clip:text;color:transparent}
  #dsBlog .ds-pill,#dsBlog input,#dsBlog select{font:500 14px 'Satoshi',system-ui;color:var(--text);
    border:1px solid var(--panel-line-strong);background:var(--panel);backdrop-filter:blur(18px);border-radius:32px;padding:11px 18px}
  #dsBlog input{flex:1;min-width:0;padding:14px 20px}
  #dsBlog select{cursor:pointer;max-width:100%}
  #dsBlog option{background:var(--bg-2);color:var(--text)}
  #dsBlog .ds-pill:hover,#dsBlog .ds-pill[aria-pressed=true]{border-color:var(--teal);color:var(--teal)}
  #dsBlog .ds-pill[aria-pressed=true]{background:color-mix(in srgb,var(--teal) 11%,transparent)}
  #dsBlog .ds-counter{font:12px 'JetBrains Mono',monospace;color:var(--text-dim);margin-inline-start:auto}
  #dsBlog .ds-copy,#dsBlog .ds-lead{color:var(--text-dim);line-height:1.65;font-size:18px}
  #dsBlog .ds-lead{max-width:630px}
  #dsBlog .ds-empty{grid-column:1/-1;padding:42px 25px;text-align:center;border:1px dashed var(--panel-line-strong);border-radius:22px}
  .ds-post{min-width:0;text-align:left}
  .ds-post .pbody{display:flex;flex:1;flex-direction:column;align-items:flex-start;position:relative}
  .ds-post .meta{flex-wrap:wrap;row-gap:5px}
  .ds-post .meta span{color:var(--text-dim)}
  .ds-post p{margin-bottom:18px;line-height:1.6}
  .ds-post .read{margin-top:auto;display:inline-flex;gap:7px;align-items:center}
  .ds-post .read i{font-style:normal;transition:transform .3s}
  .ds-post:hover .read i{transform:translateX(5px)}
  .ds-post:focus-within{outline:2px solid var(--teal);outline-offset:3px}
  .ds-art{position:relative;overflow:hidden;background:radial-gradient(circle at 75% 30%,#263871,transparent 55%),linear-gradient(125deg,#072f35,#070913)}
  .ds-art img,.ds-art svg{display:block;width:100%;height:100%;object-fit:cover;transition:transform .65s var(--ease)}
  .ds-post:hover .ds-art :is(img,svg){transform:scale(1.045)}
  #dsBlog .ds-reader{max-width:820px;margin:auto}
  #dsBlog .ds-reader h1{font-size:clamp(36px,5vw,66px);line-height:1.08}
  #dsBlog .ds-reader .ds-art{height:clamp(175px,32vw,355px);border-radius:24px;margin:32px 0}
  #dsBlog .ds-paper{padding:clamp(22px,4vw,48px);border:1px solid var(--panel-line);background:var(--panel);border-radius:24px;backdrop-filter:blur(23px)}
  #dsBlog .ds-paper h2{font-size:clamp(23px,3vw,31px);line-height:1.15;margin:36px 0 14px}
  #dsBlog .ds-paper h2:first-child{margin-top:0}
  #dsBlog .ds-paper p{font-size:clamp(17px,1.5vw,19px);line-height:1.8;margin:14px 0;color:var(--text);overflow-wrap:anywhere}
  #dsBlog .ds-paper p:last-child{margin-bottom:0}
  #dsBlog .ds-next{color:var(--teal);font-weight:600;max-width:100%;text-align:left}
  #dsBlog .ds-meter{position:fixed;left:0;top:0;width:100%;height:2px;transform-origin:left;background:linear-gradient(90deg,var(--teal),var(--violet));z-index:6}
  html.ds-open .music-btn{z-index:8300}
  html.ds-open.ds-reading .music-btn.visible{transform:translateY(110px);opacity:0;pointer-events:none}
  #dsBlog{scrollbar-color:var(--teal) transparent}
  #dsBlog :is(.ds-pill,.icon-btn){position:relative;overflow:hidden;transition:background .25s,border-color .25s,color .25s,transform .3s var(--ease)}
  #dsBlog .ds-wave{pointer-events:none;position:absolute;width:12px;height:12px;background:var(--teal);border-radius:50%;animation:dsRipple .55s ease-out forwards}
  @keyframes dsRipple{from{transform:translate(-50%,-50%);opacity:.26}to{transform:translate(-50%,-50%) scale(26);opacity:0}}
  #dsBlog input:focus{outline:0;border-color:var(--teal);box-shadow:0 0 0 3px #36e3cb12}
  #dsBlog .ds-sort{position:relative;z-index:4}
  #dsBlog .ds-sort-toggle{display:flex;align-items:center;gap:12px;min-height:48px;font-weight:600}
  #dsBlog .ds-sort-toggle span{min-width:82px;text-align:left}
  #dsBlog .ds-sort-toggle svg{width:17px;height:17px;color:var(--teal);transition:transform .25s}
  #dsBlog .ds-sort-toggle[aria-expanded=true]{border-color:var(--teal);background:color-mix(in srgb,var(--bg) 92%,var(--teal))}
  #dsBlog .ds-sort-toggle[aria-expanded=true] svg:last-child{transform:rotate(180deg)}
  #dsBlog .ds-options{position:absolute;top:calc(100% + 9px);right:0;padding:6px;width:202px;background:var(--bg-2);background:color-mix(in srgb,var(--bg-2) 94%,transparent);border:1px solid color-mix(in srgb,var(--teal) 29%,transparent);box-shadow:0 16px 46px #02061445;border-radius:19px;backdrop-filter:blur(25px);animation:dsDrop .22s ease-out}
  #dsBlog .above .ds-options{top:auto;bottom:calc(100% + 9px)}
  #dsBlog .ds-options button{display:flex;align-items:center;justify-content:space-between;width:100%;color:var(--text-dim);font:600 14px 'Satoshi',system-ui;padding:13px 14px;border-radius:13px;transition:background .18s,color .18s}
  #dsBlog .ds-options button:is(:hover,:focus-visible){color:var(--text);background:color-mix(in srgb,var(--text) 8%,transparent)}
  #dsBlog .ds-options button[aria-checked=true]{color:var(--teal);background:color-mix(in srgb,var(--teal) 11%,transparent)}
  #dsBlog .ds-options button[aria-checked=true]::after{content:'✓'}
  #dsBlog .ds-options button:focus-visible{outline:1px solid var(--teal)}
  @keyframes dsDrop{from{opacity:0;transform:translateY(-6px) scale(.98)}}
  @media(max-width:700px){#dsBlog .ds-options{left:0;right:auto}}
  @media(prefers-reduced-motion:no-preference){
    #dsBlog .ds-ink{background-size:180% 100%;animation:dsFlow 6s ease-in-out infinite alternate}
    #dsBlog .ds-filters .ds-pill:hover{transform:translateY(-2px)}
    #dsBlog .ds-post:hover .ds-art :is(img,svg){transform:scale(1.09) translate(var(--dx,0px),var(--dy,0px))}
    #dsBlog .ds-post:hover{border-color:color-mix(in srgb,var(--teal) 42%,transparent)}
    #dsBlog .ds-next{transition:transform .3s}
    #dsBlog .ds-next:hover{transform:translateX(4px)}
  }
  @keyframes dsFlow{to{background-position:100% 50%}}
  @media(prefers-reduced-motion:reduce){#dsBlog .ds-options{animation:none}}

  #dsWarp{position:fixed;inset:0;width:100%;height:100%;z-index:9998;background:transparent;pointer-events:all;overflow:hidden;touch-action:none}
  @media(max-width:700px){
    #dsBlog .ds-shell{padding-top:114px}
    #dsBlog .ds-pill,#dsBlog select{font-size:13px;padding:10px 12px}
    #dsBlog .ds-tools{gap:6px}
    #dsBlog .ds-counter{width:100%;margin-top:6px}
    #dsBlog .ds-row input{flex-basis:100%;font-size:16px}
    #dsBlog .ds-row{margin-top:25px;gap:12px}
    #dsBlog .nav-inner{gap:6px;padding:8px 10px}
    #dsBlog .ds-tools .ds-pill{padding:10px}
    #dsBlog .brand{font-size:15px}
    #dsBlog .ds-brand-name{display:none}
  }
  @media(prefers-reduced-motion:reduce){.ds-post *{transition:none!important}}
  `;
  document.head.append(css);
  const view=document.createElement('main');
  view.id='dsBlog'; view.hidden=true; view.tabIndex=-1;
  view.setAttribute('data-lenis-prevent','');
  view.innerHTML=`
    <div class="ds-meter"></div>
    <div class="nav-inner">
      <a class="brand" href="#blog" data-home aria-label="Back to portfolio"><span class="dot"></span><span class="ds-brand-name">Dhruv.</span></a>
      <div class="ds-tools">
        <button type="button" class="ds-pill" data-find aria-label="Search all articles">Search</button>
        <button type="button" class="icon-btn" data-theme-switch aria-label="Toggle theme"></button>
        <a href="#blog" class="ds-pill" data-home>← Portfolio</a>
      </div>
    </div>
    <div class="ds-shell">
      <div class="ds-archive">
        <div class="eyebrow">Writing / Archive</div>
        <h1>Thoughts, ideas<br><span class="ds-ink">&amp; experiences.</span></h1>
        <p class="ds-lead">Notes on building software, making robots move and learning from the things that break along the way.</p>
        <div class="ds-row">
          <input type="search" aria-label="Search articles" placeholder="Search articles…" autocomplete="off">
          <div class="ds-sort">
            <button class="ds-pill ds-sort-toggle" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="dsSortMenu">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><path d="M2 5h16M2 10h11M2 15h6"/></svg>
              <span>Newest first</span>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><path d="m5 8 5 5 5-5"/></svg>
            </button>
            <div class="ds-options" id="dsSortMenu" hidden role="menu" aria-label="Sort articles">
              <button role="menuitemradio" aria-checked="true" tabindex="-1" data-sort="new">Newest first</button>
              <button role="menuitemradio" aria-checked="false" tabindex="-1" data-sort="old">Oldest first</button>
              <button role="menuitemradio" aria-checked="false" tabindex="-1" data-sort="az">Title A–Z</button>
            </div>
          </div>
        </div>
        <div class="ds-filters" role="group" aria-label="Categories"></div>
        <div class="blog-grid"></div>
      </div>
      <div class="ds-reader" hidden></div>
    </div>`;
  const warp=document.createElement('div');
  warp.id='dsWarp';warp.hidden=true;warp.setAttribute('aria-hidden','true');warp.setAttribute('data-lenis-prevent','');warp.onwheel=e=>e.preventDefault();
  document.body.append(view,warp);
  const q=s=>view.querySelector(s);
  const archive=q('.ds-archive'), reader=q('.ds-reader'), search=q('input');
  const filters=q('.ds-filters'), results=q('.blog-grid'), counter=document.createElement('span');
  counter.className='ds-counter';counter.setAttribute('role','status');
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const route=p=>'#all-posts/'+p.slug;
  const time=p=>Math.max(1,Math.ceil(p.sections.flat().join(' ').trim().split(/\s+/).length/220))+' min read';
  const date=p=>p.date ? new Date(p.date+'T12:00:00').toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'}) : '';
  const meta=p=>[date(p),time(p)].filter(Boolean).join(' · ');
  function artwork(p){
    const drawing=p.art==='arm'
      ? '<path d="M195 193h107m-85 0v-24h63v24m-44-24 35-93 99 25 26-40m-11 20 25 20 20-25m-45 5-22-18 18-20"/><circle cx="271" cy="76" r="14"/><circle cx="370" cy="101" r="10"/>'
      : '<path d="M80 171H570M80 78H570M144 115H305l46-61h65m-20-14 20 14-20 14" stroke-dasharray="7 9"/><rect x="250" y="88" width="115" height="92" rx="14"/><circle cx="305" cy="134" r="24"/><ellipse cx="480" cy="120" rx="31" ry="18"/>';
    return '<div class="pimg ds-art">'+(p.image?'<img alt="" loading="lazy" src="'+esc(p.image)+'">':
      '<svg viewBox="0 0 600 240" aria-hidden="true" fill="none" stroke="#60e6d6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+drawing+'</svg>')+'</div>';
  }
  function card(p){
    const el=document.createElement('article');el.className='card post ds-post';el.setAttribute('data-cursor','');
    el.innerHTML=artwork(p)+'<div class="pbody"><div class="meta">'+esc(p.category)+'<span>'+esc(meta(p))+'</span></div><h3>'+esc(p.title)+'</h3><p>'+esc(p.intro)+'</p><a class="read" href="'+route(p)+'" aria-label="Read '+esc(p.title)+'">Read article <i>→</i></a></div>';
    el.onclick=e=>{if(!e.target.closest('a')&&!getSelection().toString()) el.querySelector('a').click()};
    el.onmousemove=e=>{
      const r=el.getBoundingClientRect();
      if(!motion.matches&&view.contains(el)){
        el.style.setProperty('--dx',((e.clientX-r.left)/r.width-.5)*12+'px');
        el.style.setProperty('--dy',((e.clientY-r.top)/r.height-.5)*8+'px');
      }
      el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px');
    };
    return el;
  }
  launch.href='#all-posts';launch.textContent='All posts →';
  grid.replaceChildren(...articles.filter(p=>p.featured).slice(0,3).map(card));
  if(typeof tiltify==='function'&&!motion.matches) tiltify();
  let selected='All';
  function renderList(){
    const term=search.value.trim().toLowerCase();
    const matches=articles.filter(p=>(selected==='All'||p.category===selected)&&
      [p.title,p.category,p.intro,...p.sections.flat()].join(' ').toLowerCase().includes(term));
    if(sort.value==='az') matches.sort((a,b)=>a.title.localeCompare(b.title));
    else if(sort.value==='old') matches.reverse().sort((a,b)=>a.date.localeCompare(b.date));
    else matches.sort((a,b)=>b.date.localeCompare(a.date));
    counter.textContent=matches.length+' '+(matches.length===1?'article':'articles');
    filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===selected)));
    results.replaceChildren(...matches.map(card));
    if(!matches.length) results.innerHTML='<div class="ds-empty">No matching posts. <button class="ds-next" type="button">Clear filters</button></div>';
    if(typeof tiltify==='function'&&!motion.matches)tiltify();
    revealItems(results.children);
    requestAnimationFrame(meter);
  }
  for(const label of ['All',...new Set(articles.map(p=>p.category))]){
    const b=document.createElement('button');b.className='ds-pill';b.textContent=label;
    b.onclick=()=>{selected=label;renderList()};filters.append(b);
  }
  filters.append(counter);
  results.addEventListener('click',e=>{if(e.target.matches('button.ds-next')){search.value='';selected='All';renderList();search.focus()}});
  const trigger=q('.ds-sort-toggle'),menu=q('.ds-options'),box=q('.ds-sort');
  const choices=[...menu.querySelectorAll('button')];
  const sort={value:'new'};
  function closeSort(focus=false){
    menu.hidden=true;trigger.setAttribute('aria-expanded','false');
    if(focus)trigger.focus({preventScroll:true});
  }
  function openSort(){
    menu.hidden=false;trigger.setAttribute('aria-expanded','true');
    const rect=trigger.getBoundingClientRect();
    box.classList.toggle('above',innerHeight-rect.bottom<menu.offsetHeight+16&&rect.top>menu.offsetHeight+100);
    choices.find(b=>b.dataset.sort===sort.value).focus({preventScroll:true});
  }
  trigger.onclick=()=>menu.hidden?openSort():closeSort(true);
  choices.forEach(b=>b.onclick=()=>{
    sort.value=b.dataset.sort;
    choices.forEach(o=>o.setAttribute('aria-checked',String(o===b)));
    trigger.querySelector('span').textContent=b.textContent.trim();
    closeSort(true);renderList();
  });
  box.onkeydown=e=>{
    if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
    e.preventDefault();
    if(menu.hidden)return openSort();
    const i=choices.indexOf(document.activeElement);
    choices[e.key==='Home'?0:e.key==='End'?choices.length-1:(i+(e.key==='ArrowUp'?-1:1)+choices.length)%choices.length].focus();
  };
  box.onfocusout=e=>{if(!box.contains(e.relatedTarget))closeSort()};
  view.addEventListener('pointerdown',e=>{if(!box.contains(e.target))closeSort()});
  let hideTimer;
  view.addEventListener('scroll',()=>{
    if(!open||motion.matches)return;
    root.classList.add('ds-reading');
    clearTimeout(hideTimer);hideTimer=setTimeout(()=>root.classList.remove('ds-reading'),240);
  },{passive:true});
  const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      const el=entry.target;observer.unobserve(el);
      if(!motion.matches&&warp.hidden)el.animate([{opacity:0,translate:'0 26px',scale:'.97'},{opacity:1,translate:'0 0',scale:'1'}],
        {duration:540,delay:Number(el.dataset.delay||0),easing:'cubic-bezier(.18,.75,.25,1)',fill:'backwards'});
    }
  },{root:view,threshold:.035}):null;
  function revealItems(items){
    observer?.disconnect();
    if(!motion.matches)Array.from(items).forEach((el,i)=>{if(!warp.hidden&&el.getBoundingClientRect().top<innerHeight)return;el.dataset.delay=(i%3)*62;observer?.observe(el)});
  }
  search.oninput=renderList;
  view.addEventListener('click',e=>{
    const b=e.target.closest('.ds-pill,.icon-btn');
    if(!b||motion.matches)return;
    const r=b.getBoundingClientRect(),wave=document.createElement('i');
    wave.className='ds-wave';wave.style.left=(e.detail?e.clientX-r.left:r.width/2)+'px';wave.style.top=(e.detail?e.clientY-r.top:r.height/2)+'px';
    b.append(wave);setTimeout(()=>wave.remove(),560);
  });

  function meter(){
    const max=view.scrollHeight-view.clientHeight;
    q('.ds-meter').style.transform='scaleX('+(max>0?view.scrollTop/max:0)+')';
  }
  view.addEventListener('scroll',meter,{passive:true});addEventListener('resize',meter);
  function showArticle(p){
    const next=articles[(articles.indexOf(p)+1)%articles.length];
    reader.innerHTML=`
      <a class="ds-next" href="#all-posts" data-list>← All posts</a>
      <div class="ds-row"><span class="eyebrow">${esc(p.category)}</span><button class="ds-pill" data-copy>Copy link</button></div>
      <h1>${esc(p.title)}</h1>
      <p class="ds-copy">Dhruv Singh · ${esc(meta(p))}</p>
      ${artwork(p)}
      <div class="ds-paper">${p.sections.map(([h,...body])=>'<h2>'+esc(h)+'</h2>'+body.map(t=>'<p>'+esc(t)+'</p>').join('')).join('')}</div>
      <div class="ds-row"><a href="#all-posts" data-list class="ds-pill">← All posts</a>
      ${articles.length>1?'<a class="ds-next" href="'+route(next)+'">Next · '+esc(next.title)+' →</a>':''}</div>`;
    q('[data-copy]').onclick=async e=>{
      const btn=e.currentTarget;
      try{await navigator.clipboard.writeText(location.href);btn.textContent='Copied ✓'}
      catch{prompt('Copy this link',location.href)}
      setTimeout(()=>btn.textContent='Copy link',1800);
    };
  }
  // Move the actual covers through a shallow fan, keeping the page behind them.
  async function flyCards(reverse,swap){
    if(!transitionMs||motion.matches||document.hidden)return swap();
    const w=innerWidth,h=innerHeight,dir=reverse?-1:1;
    const width=Math.min(378,w*.44,h*.58),height=width*.59;
    const veil=document.createElement('div');
    veil.style.cssText='position:absolute;inset:0;background:radial-gradient(ellipse at 40% 52%,#123033,transparent 52%),radial-gradient(ellipse at 68% 46%,#211d46,transparent 47%),#05070e';
    if(root.dataset.theme==='light')veil.style.background='linear-gradient(125deg,#d3f8f2,#f6faff,#e4dfff)';
    warp.replaceChildren(veil);
    warp.hidden=false;
    const hidden=new Map();
    function covers(){
      return [...(open?view:grid).querySelectorAll('.ds-art')].map(el=>{
        const r=el.getBoundingClientRect();
        const link=el.closest('article')?.querySelector('.read');
        const post=link?getPost(link.hash):getPost(location.hash);
        return {el,r,post};
      }).filter(o=>o.post&&o.r.width&&o.r.bottom>0&&o.r.top<h).slice(0,3);
    }
    function hide(el){
      if(!hidden.has(el))hidden.set(el,el.style.opacity);
      el.style.opacity='0';
    }
    const from=covers();
    const posts=[...new Set([...from.map(o=>o.post),...articles.filter(p=>p.featured),...articles])].slice(0,3);
    const cards=posts.map((post,i)=>{
      const tile=document.createElement('div');
      tile.innerHTML=artwork(post);
      const art=tile.firstElementChild;
      art.style.cssText='position:absolute;inset:0;width:100%;height:100%;border-radius:inherit';
      const img=art.querySelector('img');
      if(img)img.loading='eager';
      const side=posts.length===3&&from.length===1?[0,-1,1][i]:i-(posts.length-1)/2;
      tile.style.cssText='position:absolute;top:0;left:0;overflow:hidden;border-radius:19px;will-change:transform;transform-origin:center;z-index:'+(10-Math.round(Math.abs(side)*2));
      const shine=document.createElement('div');
      shine.style.cssText='position:absolute;inset:0;border-radius:inherit;border:1px solid #a1f6ff88;background:linear-gradient(112deg,transparent 36%,#caffff38 50%,transparent 64%);background-size:320% 100%';
      tile.append(shine);warp.append(tile);
      const source=from.find(o=>o.post===post);
      if(source)hide(source.el);
      return {tile,shine,post,side,source};
    });
    const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
    const mix=(a,b,t)=>a+(b-a)*t;
    let switched=false;
    const start=performance.now();
    function paint(t){
      const first=t<.5;
      if(!first&&!switched){
        switched=true;swap();
        const to=covers();
        cards.forEach(c=>{
          c.target=to.find(o=>o.post===c.post);
          if(c.target)hide(c.target.el);
        });
      }
      const u=first?t*2:(1-t)*2;
      veil.style.opacity=smooth(u*1.45);
      for(const {tile,shine,side,source,target} of cards){
        const end=first?source:target;
        const r=end?.r;
        const p=smooth((u-.065*(1+side*dir*(first?1:-1)))/.87);
        const arc=Math.sin(p*Math.PI);
        const x=mix(r?r.left+r.width/2:w*(.5+side*.57),w/2+side*width*.68,p)+dir*arc*width*.07;
        const y=mix(r?r.top+r.height/2:h*(first?1.18:-.18),h*.48+Math.abs(side)*height*.18,p)-arc*height*.26;
        const scale=1-.11*Math.abs(side)+.045*Math.sin(t*Math.PI);
        const tw=mix(r?.width||width*.68,width*scale,p),th=mix(r?.height||height*.68,height*scale,p);
        tile.style.width=tw+'px';tile.style.height=th+'px';
        tile.style.opacity=end?1:smooth(p*1.65);
        tile.style.transform='translate3d('+(x-tw/2)+'px,'+(y-th/2)+'px,0) perspective(1000px) rotateY('+(side*-19*p+dir*arc*(first?-18:18))+'deg) rotateX('+(arc*12)+'deg) rotateZ('+(side*10*p+dir*arc*3)+'deg)';
        tile.style.boxShadow='0 22px 45px rgba(0,0,0,'+p*.38+'),0 0 36px rgba(72,208,231,'+p*.11+')';
        shine.style.opacity=p;
        shine.style.backgroundPosition=(100-100*smooth((t-.16-side*.045)/.68))+'% 50%';
      }
    }
    try{
      paint(0);
      await new Promise((resolve,reject)=>{
        function draw(now){
          try{
            const t=document.hidden?1:Math.min(1,Math.max(0,(now-start)/transitionMs));
            paint(t);
            if(t===1)resolve();else requestAnimationFrame(draw);
          }catch(err){reject(err)}
        }
        requestAnimationFrame(draw);
      });
    }finally{
      hidden.forEach((value,el)=>el.style.opacity=value);
      warp.hidden=true;warp.replaceChildren();
    }
  }
  // Hash routing keeps the homepage mounted. The archive has its own scroll area.
  let open=false, busy=false, pending=false, current='', listY=0, lastFocus, homeY=0, oldRestore;
  const isBlog=s=>s==='#all-posts'||s.startsWith('#all-posts/');
  const getPost=s=>articles.find(p=>route(p)===s);
  const behind=new Set();
  const homeNodes='body > :is(section,footer,nav,.marquee,.pin-spacer,#mMenu,#scrollProgress,#modal,#cmdk)';
  function coverHome(){
    document.querySelectorAll(homeNodes).forEach(el=>{
      if(!el.inert){behind.add(el);el.inert=true;el.classList.add('ds-behind')}
    });
  }
  function syncTheme(){
    q('[data-theme-switch]').textContent=root.dataset.theme==='light'?'☾':'☀';
  }
  const homeBtn=q('.ds-tools [data-home]');
  homeBtn.style.transition='transform .25s var(--ease),color .25s';
  homeBtn.onpointermove=e=>{
    if(motion.matches||e.pointerType!=='mouse')return;
    const r=homeBtn.getBoundingClientRect();
    homeBtn.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.22)+'px)';
  };
  homeBtn.onpointerleave=()=>homeBtn.style.transform='';
  q('[data-theme-switch]').onclick=()=>{document.querySelector('#themeBtn')?.click();syncTheme()};
  function revealPage(hash,initial){
    
    const article=getPost(hash);
    if(!open){
      if(!initial&&!lastFocus)lastFocus=launch;
      homeY=window.scrollY;
      oldRestore=history.scrollRestoration;
      history.scrollRestoration='manual';
      if(typeof lenis!=='undefined'&&lenis)lenis.stop();
      root.classList.add('ds-open');
      coverHome();
      open=true;view.hidden=false;syncTheme();renderList();
    }
    if(current==='#all-posts')listY=view.scrollTop;
    archive.hidden=!!article;reader.hidden=!article;
    closeSort();
    if(article){showArticle(article);revealItems(reader.querySelectorAll('.ds-art,.ds-paper>*,.ds-row:last-child'))}
    else revealItems(results.children);
    document.title=(article?article.title:'All posts')+' · Dhruv Singh';
    view.scrollTop=article?0:listY;
    view.focus({preventScroll:true});
    if(!initial&&!motion.matches&&warp.hidden){
      const nodes=article?[q('.ds-reader h1')]:[...archive.children].slice(0,-1);
      nodes.forEach((el,i)=>el.animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],
        {duration:410,delay:Math.min(i,7)*55,easing:'ease-out',fill:'backwards'}));
    }
    meter();
  }
  function revealHome(hash){
    if(!open)return;
    closeSort();observer?.disconnect();root.classList.remove("ds-reading");
    view.hidden=true;open=false;root.classList.remove('ds-open');
    behind.forEach(el=>{el.inert=false;el.classList.remove('ds-behind')});behind.clear();
    document.title=homeTitle;
    const y=lastFocus?homeY:document.querySelector('#blog').getBoundingClientRect().top+scrollY-70;
    if(typeof lenis!=='undefined'&&lenis){lenis.start();lenis.scrollTo(y,{immediate:true,force:true})}
    else window.scrollTo(0,y);
    history.scrollRestoration=oldRestore||'auto';
    (lastFocus?.isConnected?lastFocus:launch).focus({preventScroll:true});
    lastFocus=null;listY=0;
  }
  async function update(initial=false){
    if(busy){pending=true;return}
    const hash=location.hash;
    if(hash===current&&!initial)return;
    const show=isBlog(hash);
    if(!show&&!open){current=hash;return}
    busy=true;
    const swap=()=>{if(show)revealPage(hash,initial);else revealHome(hash);current=hash};
    try{
      if(initial||show===open)swap();
      else await flyCards(!show,swap);
    }finally{
      busy=false;warp.hidden=true;
      if(pending||location.hash!==current){pending=false;update()}
    }
  }
  function go(hash){
    if(busy)return;
    if(!open){
      lastFocus=document.activeElement===document.body?launch:document.activeElement;
      listY=0;
    }
    if(hash!==location.hash){
      const state={dsBlog:true,from:location.hash};
      history.pushState(state,'',hash);
    }
    update();
  }
  function backToList(){
    if(history.state?.dsBlog&&history.state.from==='#all-posts')history.back();
    else go('#all-posts');
  }
  function backToHome(){
    if(history.state?.dsBlog&&!isBlog(history.state.from||'')&&lastFocus)history.back();
    else {history.pushState(null,'','#blog');update()}
  }
  function navigate(e){
    const link=e.target.closest('a');
    if(!link||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button!==0)return;
    const hash=link.getAttribute('href')||'';
    if(!isBlog(hash)&&!link.hasAttribute('data-home'))return;
    e.preventDefault();
    if(busy)return;
    if(link.hasAttribute('data-home'))backToHome();
    else if(link.hasAttribute('data-list'))backToList();
    else go(hash);
  }
  document.querySelector('#blog').addEventListener('click',navigate,true);
  view.addEventListener('click',navigate);
  function find(){
    if(archive.hidden)go('#all-posts');
    view.scrollTop=0;search.focus({preventScroll:true});
  }
  q('[data-find]').onclick=find;
  window.addEventListener('keydown',e=>{
    if(!open&&!busy)return;
    if(busy){e.preventDefault();e.stopImmediatePropagation();return}
    if(e.key==='Escape'&&!menu.hidden){e.preventDefault();e.stopImmediatePropagation();closeSort(true);return}
    if(e.key==='Escape'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){
      e.preventDefault();e.stopImmediatePropagation();
      if(e.key!=='Escape')find();
      else if(!reader.hidden)backToList();
      else if(search.value){search.value='';renderList()}
      else backToHome();
    }
  },true);
  addEventListener('popstate',()=>update());
  addEventListener('hashchange',()=>update());
  new MutationObserver(()=>{if(open)coverHome()}).observe(document.body,{childList:true});
  update(true);
})();

