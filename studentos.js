// StudentOS • set this to the PUBLIC Web application client ID, never a secret.
(()=>{
const WEB_CLIENT_ID = '534711299170-bfasq74emk1e2be1e4tlu02o4s9r0jm2.apps.googleusercontent.com';
if(document.getElementById('sos-preview'))return;
const host=document.createElement('div');host.id='sos-preview';document.body.append(host);
const root=host.attachShadow({mode:'open'}),q=s=>root.querySelector(s);
const programs=[["University of Toronto", "Computer Engineering", ["MHF4U", "MCV4U", "SPH4U", "SCH4U", "ENG4U"]], ["University of Waterloo", "Computer Science", ["MHF4U", "MCV4U", "ENG4U"]], ["Western University", "Ivey AEO Business", ["ENG4U", "MHF4U"]], ["Queen's University", "Health Sciences", ["SCH4U", "SBI4U", "ENG4U", "MHF4U"]], ["McMaster University", "Health Sciences", ["ENG4U", "MHF4U", "SBI4U", "SCH4U"]], ["York University", "Business Administration", ["ENG4U", "MHF4U"]], ["Toronto Metropolitan University", "Business Management", ["ENG4U", "MHF4U"]], ["Carleton University", "Computer Science", ["ICS4U", "MHF4U", "ENG4U"]], ["University of Ottawa", "Biomedical Science", ["SCH4U", "SBI4U", "ENG4U", "MHF4U"]], ["Wilfrid Laurier University", "Business Administration", ["ENG4U", "MHF4U"]]];
const icon='data:image/png;base64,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';
const names=['Home','Tasks','Agenda','Timer','Grades','Pathway'];
const paths=['M3 10 12 3l9 7v11h-6v-7H9v7H3Z','M3 5l2 2 3-4M11 5h10M3 12l2 2 3-4M11 12h10M3 19l2 2 3-4M11 19h10','M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M8 15h2m4 0h2','M12 3a9 9 0 1 0 .01 0M12 7v5l4 2','M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z','M1 9l11-5 11 5-11 5ZM6 12v5q6 5 12 0v-5M22 10v7','M5 12l5 5 9-10','M12 5v14M5 12h14','M6 6l12 12M6 18 18 6','M14 5l-7 7 7 7','M10 5l7 7-7 7','M2 9q10-9 20 0M6 13q6-6 12 0M10 17q2-2 4 0M12 20h.1'];
const I=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>';
root.innerHTML=`<style>
:host{all:initial}*{box-sizing:border-box}dialog{border:none;padding:0;margin:auto;width:100%;max-width:none;height:100dvh;max-height:none;background:transparent;color:white;font:15px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;letter-spacing:-.02em;overscroll-behavior:contain}
dialog[open]{display:grid;place-items:center}dialog::backdrop{background:#050813ba;backdrop-filter:blur(16px)}
button,input,select{font:inherit;color:inherit;letter-spacing:inherit}button{background:none;border:none;padding:0;cursor:pointer;text-align:inherit;transition:transform .18s,background .18s}button:active{transform:scale(.955)}:focus-visible{outline:2px solid #48dfdc;outline-offset:2px}
svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round;stroke-linecap:round;vertical-align:middle;flex:none}
#shell{position:relative;width:min(396px,93vw,max(355px,51dvh));height:min(826px,95dvh);border-radius:56px;padding:10px;background:linear-gradient(115deg,#92929d,#20212b 15%,#696975 49%,#1f1e28 78%,#999);box-shadow:inset 0 0 0 2px #81818b,inset 0 0 0 4px #16151c,inset 0 0 0 10px #050508,0 35px 95px #0009;animation:arrive .52s cubic-bezier(.17,.88,.28,1)}
@keyframes arrive{from{transform:perspective(900px) rotateY(-19deg) translateY(60px) scale(.9);opacity:0}}
#screen{--accent:#9b6bff;--panel:#ffffff13;--line:#ffffff24;--ink:white;--base:#1b1731;position:relative;height:100%;overflow:hidden;border-radius:46px;color:var(--ink);background:radial-gradient(ellipse at 5% 0%,color-mix(in srgb,var(--accent) 69%,transparent),transparent 55%),radial-gradient(ellipse at 105% 70%,#506ee349,transparent 58%),var(--base);display:flex;flex-direction:column;color-scheme:dark}
#screen.light{--ink:#241e46;--panel:#ffffffa8;--line:#fff9;--base:#f4f2ff;color-scheme:light}
#exit,.round{display:grid;place-items:center;border-radius:50%;width:38px;height:38px;background:var(--panel,#ffffff18);border:1px solid var(--line,#ffffff36);flex:none}
#exit{position:absolute;top:4px;right:-58px}#exit:hover{background:#ffffff40}
header{display:flex;align-items:center;justify-content:space-between;padding:13px 26px 10px;height:50px;font-size:14px;font-weight:700;flex:none}header svg{width:16px;height:16px}
#island{position:absolute;left:50%;transform:translateX(-50%);width:106px;border-radius:21px;background:#020204;height:30px;text-align:center;color:#99ffe4;font-size:12px;pointer-events:none}#island:empty:after{content:'';position:absolute;right:10px;top:10px;border-radius:50%;background:#0a0b18;box-shadow:inset 2px 2px 3px #1a2140;width:10px;height:10px}
main{flex:1;overflow:auto;overscroll-behavior:contain;padding:14px 16px 110px;scrollbar-width:none;overflow-wrap:anywhere}
nav{position:absolute;display:flex;bottom:20px;left:10px;right:10px;padding:6px 4px;border-radius:26px;border:1px solid var(--line);background:color-mix(in srgb,var(--base) 83%,transparent);backdrop-filter:blur(24px);box-shadow:0 8px 28px #09072033}
nav button{flex:1;min-width:0;display:grid;justify-items:center;gap:4px;padding:8px 0;font-size:10px;font-weight:600;border-radius:20px}nav .on,.on,.primary{background:color-mix(in srgb,var(--accent) 74%,#382881);color:white}
#homebar{position:absolute;bottom:0;height:20px;width:120px;left:calc(50% - 60px)}#homebar:after{content:'';display:block;height:4px;background:currentColor;border-radius:5px}
h1,h2,p{margin:0}h1{font-size:clamp(22px,6vw,26px);line-height:1.14;letter-spacing:-.045em}h2{font-size:18px;margin:19px 0 10px;letter-spacing:-.035em}small,.sub{display:block;opacity:.78;font-size:12px;line-height:1.5;margin-top:3px}b{font-weight:650}strong{font-size:27px;letter-spacing:-.045em}
.row,.box,.strip,.seg{display:flex;gap:10px;align-items:center}.row{justify-content:space-between}.grow{flex:1;min-width:0}.box,.metric,.seg,.panel,input,select{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:14px;width:100%;margin:9px 0;box-shadow:0 5px 18px #140b4712}
.strip{overflow:auto;scrollbar-width:none;scroll-snap-type:x proximity;margin:10px -16px 0;padding:0 16px}
.metric{flex:0 0 max(135px,38%);padding:13px;scroll-snap-align:center;min-height:124px}.metric strong{display:block;margin-top:13px}.metric b{font-size:12px}.metric svg{width:17px;margin-right:4px}
.tag{font-size:11px;border-radius:10px;padding:5px 8px;font-weight:650;background:var(--panel)}
.tick{width:24px;height:24px;flex:none;border:1.8px solid var(--tone);border-radius:50%;display:grid;place-items:center}.done{background:var(--tone);color:#111634}.done+b,.strike{text-decoration:line-through;opacity:.65}
.track{background:#8784ac45;border-radius:9px;height:5px;margin-top:9px;overflow:hidden}.track i{display:block;height:100%;border-radius:9px}
.seg{padding:4px;gap:1px;border-radius:16px;margin:17px 0}.seg button{flex:1;padding:10px 2px;font-weight:600;font-size:12px;text-align:center;border-radius:12px}
.primary{width:100%;font-weight:650;padding:14px;border-radius:16px;text-align:center;margin:9px 0}
input,select{display:block;margin:6px 0 14px;font-size:16px;min-height:44px;border-radius:15px;min-width:0}option{color:var(--ink);background:var(--base)}
.ring{width:min(235px,65vw);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;margin:25px auto;background:conic-gradient(#77e4cd var(--fill,0%),#9992c354 0)}.ring>div{background:var(--base);width:92%;height:92%;border-radius:50%;display:grid;align-content:center;text-align:center}.ring strong{font-size:47px;font-variant-numeric:tabular-nums}
#splash{position:absolute;inset:0;z-index:4;display:grid;place-content:center;text-align:center;background:linear-gradient(150deg,#9179ff,#4631af);color:white;padding:24px}#splash img{width:92px;border-radius:23px;margin:0 auto 18px;box-shadow:0 10px 32px #24147d66}
[hidden]{display:none!important}
@media(max-width:560px),(max-height:675px){#shell{width:min(100vw,408px);height:100dvh;border-radius:0;padding:0;box-shadow:none}#screen{border-radius:0}header{padding-right:55px;padding-left:18px}#exit{top:9px;right:9px;z-index:6;width:32px;height:32px;background:#15132aa8;color:white}#island{width:80px;left:45%}nav{bottom:max(20px,env(safe-area-inset-bottom))}}
@media(prefers-reduced-motion:reduce){#shell{animation:none}}
.intro{text-align:center;padding:0 5px}.intro .sub{font-size:15px;margin:12px auto;max-width:290px}.hero{display:grid;place-items:center;margin:clamp(20px,6vh,56px) auto 28px}.hero img,.hero svg{width:98px;height:98px;border-radius:25px;box-shadow:0 14px 38px #18084455}.hero svg{background:#ffffff20;padding:22px}.dots{display:flex;justify-content:center;margin:24px 0 8px}.dots button{padding:8px 4px}.dots button:before{content:'';display:block;width:7px;height:7px;border-radius:10px;background:#aaa9}.dots .active:before{width:24px;background:var(--ink)}.google,.guest{width:100%;border-radius:16px;padding:13px;text-align:center;font-weight:600;margin:6px 0;background:var(--panel)}.google{background:white;color:#30284c;border:1px solid #dedce7}.intro small,[role=status]{font-size:12px;margin:10px 0;line-height:1.5}nav button,.tick,.primary,.round{transition:background .26s,transform .26s cubic-bezier(.19,1.55,.35,1)}.metric:nth-child(1) svg{color:#75f3d5}.metric:nth-child(2) svg{color:#ffd585}.metric:nth-child(3) svg{color:#ffa4cc}
</style>
<dialog aria-label="StudentOS interactive demo" data-lenis-prevent><div id="shell"><button id="exit" aria-label="Close demo">${I(8)}</button><div id="screen">
<header><span id="clock"></span><button id="island" tabindex="-1"></button><span>▴▴ ${I(11)} ▰</span></header>
<main data-lenis-prevent></main><nav></nav><button id="homebar" aria-label="Home"></button>
<div id="splash"><img src="${icon}" alt=""><h1>StudentOS</h1><p>Your story, written one focused hour at a time.</p></div></div></div></dialog>`;
const dlg=q('dialog'),main=q('main'),screen=q('#screen'),nav=q('nav');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const date=(n=0,d=new Date())=>{d=new Date(d);d.setDate(d.getDate()+n);return d};
const key=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const fmt=d=>d.toLocaleDateString('en-US',{month:'short',day:'numeric'});
const today=key(date()),colors=['#72e5da','#ffc579','#ff90b6','#b6adff','#83caff'];
const gpa=x=>[[90,4],[85,3.9],[80,3.7],[77,3.3],[73,3],[70,2.7],[67,2.3],[63,2],[60,1.7],[57,1.3],[53,1],[50,.7],[0,0]].find(([n])=>x>=n)[1];
const avg=(scores,convert=x=>x)=>scores.reduce((a,[x,w])=>a+convert(x)*w,0)/(scores.reduce((a,[,w])=>a+w,0)||1);
let courses=[['SPH4U','Physics',[[92,30],[85,20]]],['MHF4U','Advanced Functions',[[96,50]]],['ENG4U','English',[[86,25]]],['ICS4U','Computer Science',[[94,20]]]];
let tasks=[['Motion lab report',0,today,'16:00',1,120],['Trigonometry practice',1,today,'20:30',0,40],['Essay outline',2,key(date(1)),'17:00',0,50],['Review sorting algorithms',3,today,'10:00',2,30]];
let events=[['Robotics club',3,today,'15:00'],['Study group',1,key(date(1)),'14:30']];
let tab=0,filter=0,day=date(),mode=0,minutes=[25,5,15],left=1500,until=0,studied=0,interval,splash,previous;
const status=['Pending','In Progress','Completed'],modes=['Focus','Short break','Long break'];
const btn=(a,t,c='',label='')=>'<button type="button" data-a="'+a+'" class="'+c+'" '+(label?'aria-label="'+esc(label)+'"':'')+'>'+t+'</button>';
const head=(t,a='')=>'<div class="row"><h1>'+t+'</h1>'+a+'</div>';
const seg=(arr,i,a)=>'<div class="seg">'+arr.map((s,j)=>btn(a+':'+j,s,i===j?'on':'')).join('')+'</div>';
const track=(x,i)=>'<div class="track"><i style="width:'+x+'%;background:'+colors[i%5]+'"></i></div>';
const plus=a=>live?"":btn(a,I(7),'round','Add '+a);
const school=i=>esc(courses[i][0]);
function priority(t){
 const h=(new Date(t[2]+'T'+t[3])-Date.now())/36e5;
 const v=(h<0?50:h<24?40:h<72?25:h<168?12:4)+12+(t[5]>=180?15:t[5]>=60?8:3);
 return v>=70?'Urgent':v>=45?'High':v>=25?'Medium':'Low';
}
function task(t){
 const i=tasks.indexOf(t),done=t[4]===2;
 if(live)return '<div class="box">'+I(done?6:1)+'<div class="grow"><b>'+esc(t[0])+'</b><small>'+school(t[1])+' · '+(t[2]?fmt(new Date(t[2]+'T12:00'))+' '+t[3]:'No deadline')+'</small><small>'+esc(t[6])+'</small></div></div>';
 return '<div class="box" style="--tone:'+colors[t[1]%5]+'">'+btn('tick:'+i,done?I(6):'','tick '+(done?'done':''),'Toggle '+t[0])+btn('edit:'+i,'<b class="'+(done?'strike':'')+'">'+esc(t[0])+'</b><small>'+school(t[1])+' · '+(t[2]===today?'Today':fmt(new Date(t[2]+'T12:00')))+' · '+t[3]+'</small>','grow')+'<span class="tag">'+(done?'Done':priority(t))+'</span></div>';
}
function course(c,i){
 const mark=avg(c[2]);
 return btn('marks:'+i,'<div class="grow"><b>'+esc(c[1])+'</b><small>'+school(i)+'</small>'+track(mark,i)+'</div><b>'+(c[2].length?mark.toFixed(1)+'%':'—')+'</b>'+I(10),'box');
}
function time(){return [Math.floor(left/60),left%60].map(x=>String(x).padStart(2,'0')).join(':')}
const guest={courses,tasks,events};
let goal=60,live=false,token='',expires=0,updated=0,generation=0,loading=false,abort,problem='',page=0,waiting=false;
const scopes=['classroom.courses.readonly','classroom.coursework.me.readonly'].map(s=>'https://www.googleapis.com/auth/'+s);
const slides=[
 ['Your Academic Life. Organized.','Manage assignments, schedules, grades and goals all in one place.',0],
 ['Track Your Progress','Monitor your GPA, achievements and academic improvement.',4],
 ['Focus On What Actually Matters.','Set a weekly time goal to focus on work and studying.',3],
 ['Set Your Priorities Straight.','StudentOS automatically prioritizes your assignments and tasks to keep you on point with your classes.',1],
 ['The Future Starts Now.','Explore course requirements for university programs across Ontario.',5],
 ['Set Your Daily Focus Goal','How many minutes a day do you want to spend heads-down studying?',3]
];
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function intro(n=0){
 page=n;nav.hidden=true;q('#homebar').hidden=true;
 const [title,body,i]=slides[n];
 main.innerHTML='<section class="intro"><div class="row"><b>StudentOS</b>'+btn('guest','Skip tour')+'</div><div class="hero">'+(n?I(i):'<img alt="" src="'+icon+'">')+'</div><h1>'+title+'</h1><p class="sub">'+body+'</p>'+(n===5?seg(['30m','1h','2h','3h'],[30,60,120,180].indexOf(goal),'goal'):'')+'<div class="dots">'+slides.map((_,j)=>btn('slide:'+j,'',j===n?'active':'','Slide '+(j+1))).join('')+'</div>'+btn(n===5?'guest':'slide:'+(n+1),n===5?'Get Started':'Continue','primary')+btn('guest','Explore as Guest','guest')+btn('connect','Connect Google Classroom','google')+'<small>Optional read-only access to your courses, work and marks. Cleared when you close the demo.</small><p role="status"></p></section>';
 main.scrollTop=0;animateIn(q('.hero'));
}
function animateIn(el){if(!reduced())el.animate([{opacity:0,transform:'translateY(22px) scale(.88)'},{opacity:1,transform:'translateY(-3px) scale(1.03)',offset:.7},{transform:'none'}],{duration:480,easing:'ease-out'})}
function notice(msg){
 problem=msg;const el=q('[role=status]');if(el){el.textContent=msg;el.scrollIntoView({block:'nearest'})}
}
function panel(){
 return '<div class="panel"><b>Google Classroom</b><small>'+(live?'Read-only · '+courses.length+' courses · '+tasks.length+' assignments · '+new Date(updated).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}):'Switch from sample data to your own classes. Data clears on close.')+'</small><p role="status">'+esc(problem)+'</p>'+(live?'<div class="row">'+btn('sync','Refresh','primary')+btn('disconnect','Disconnect','primary')+'</div>':btn('connect','Connect Google Classroom','google'))+'</div>';
}
function clearLive(){
 generation++;abort?.abort();waiting=false;loading=false;token='';expires=updated=0;live=false;problem='';filter=0;
 ({courses,tasks,events}=guest);main.replaceChildren();
}
function startGuest(){clearLive();tab=0;day=date();render()}
function connect(){
 if(waiting||loading)return;
 if(!WEB_CLIENT_ID)return notice('Setup needed: add a Web application client ID to studentos.js. Guest mode is ready.');
 if(location.protocol!=='https:'&&location.hostname!=='localhost')return notice('Open the hosted HTTPS site or localhost to connect.');
 const id=++generation;
 const fail=()=>{if(id!==generation)return;waiting=false;notice('Could not connect. Check your Google permissions, school policy and browser popup settings.')};
 if(!window.google?.accounts?.oauth2){
   waiting=true;notice('Loading Google sign-in…');
   const js=document.createElement('script');js.src='https://accounts.google.com/gsi/client';
   js.onload=()=>{if(id===generation){waiting=false;notice('Ready. Tap Connect Google Classroom again to choose your account.')}};
   js.onerror=fail;document.head.append(js);return
 }
 waiting=true;notice('Choose your Google account in the popup.');
 try{
 const api=window.google.accounts.oauth2;
 const client=api.initTokenClient({client_id:WEB_CLIENT_ID,scope:scopes.join(' '),include_granted_scopes:false,
 error_callback:fail,callback:r=>{
   if(id!==generation)return;
   waiting=false;
   if(r.error||!r.access_token||!api.hasGrantedAllScopes(r,...scopes))return fail();
   token=r.access_token;expires=Date.now()+(Number(r.expires_in)||3600)*1000-30000;sync()
 }});
 client.requestAccessToken({prompt:'select_account'});
 }catch{fail()}
}
async function list(path,field,params,signal){
 const out=[];let next;
 do{
  const url=new URL('https://classroom.googleapis.com/v1/courses'+path);
  url.search=new URLSearchParams(params);if(next)url.searchParams.set('pageToken',next);
  if(signal.aborted)throw Error('cancel');
  const res=await fetch(url,{signal,headers:{Authorization:'Bearer '+token},cache:'no-store',credentials:'omit',redirect:'error'});
  if(!res.ok)throw Error(String(res.status));
  const data=await res.json();out.push(...(data[field]||[]));next=data.nextPageToken;
 }while(next);
 return out
}
async function sync(){
 if(loading||!token)return;
 const id=generation;abort=new AbortController();const signal=abort.signal;loading=true;notice('Syncing active classes…');
 try{
  const entries=await list('','courses',{studentId:'me',courseStates:'ACTIVE',fields:'nextPageToken,courses(id,name)'},signal);
  const nextCourses=[],nextTasks=[];
  for(const [i,cl] of entries.entries()){
   const path='/'+encodeURIComponent(cl.id)+'/courseWork';
   const [work,subs]=await Promise.all([
    list(path,'courseWork',{fields:'nextPageToken,courseWork(id,title,dueDate,dueTime,maxPoints)'},signal),
    list(path+'/-/studentSubmissions','studentSubmissions',{userId:'me',fields:'nextPageToken,studentSubmissions(courseWorkId,state,assignedGrade,late)'},signal)
   ]);
   const byId=new Map(subs.map(s=>[s.courseWorkId,s])),scores=[];
   nextCourses.push([cl.name.match(/\b[A-Z]{3}\d[A-Z]\b/i)?.[0].toUpperCase()||'Class '+(i+1),cl.name,scores]);
   for(const w of work){
    const sub=byId.get(w.id)||{},d=w.dueDate,t=w.dueTime;
    const due=d?(t?new Date(Date.UTC(d.year,d.month-1,d.day,t.hours||0,t.minutes||0)):new Date(d.year,d.month-1,d.day)):null;
    const state=['TURNED_IN','RETURNED'].includes(sub.state)?2:sub.state==='RECLAIMED_BY_STUDENT'?1:0;
    const grade=Number.isFinite(sub.assignedGrade)?sub.assignedGrade:null;
    if(grade!==null&&w.maxPoints>0)scores.push([Math.min(100,Math.max(0,100*grade/w.maxPoints)),w.maxPoints,w.title]);
    nextTasks.push([w.title,i,due?key(due):'',due&&t?due.toTimeString().slice(0,5):'',state,30,(sub.state||'Unsubmitted').replaceAll('_',' ').toLowerCase()+(sub.late?' · late':'')+(grade!==null?' · '+grade+(w.maxPoints?'/'+w.maxPoints:''):'')]);
   }
  }
  if(id!==generation)return;
  if(!live){tab=0;filter=0;day=date()}
  courses=nextCourses;tasks=nextTasks;events=[];updated=Date.now();live=true;problem=entries.length?'':'No active student courses found.';render(true);
 }catch(e){
  if(id!==generation)return;
  if(e.message==='401'||!live){startGuest();tab=1;render()}
  notice(e.message==='403'?'Access denied. Check Classroom API access, account permissions and school policy.':e.message==='401'?'Session expired. Reconnect to continue.':'Sync failed. Check your connection and retry.');
 }finally{if(id===generation)loading=false}
}
function disconnect(){
 const access=token;startGuest();
 if(access)window.google?.accounts?.oauth2?.revoke(access,()=>{});
}
setInterval(()=>{
 if(!dlg.open||!live)return;
 if(Date.now()>=expires){startGuest();tab=1;render();notice('Session expired. Reconnect to continue.')}
 else if(!document.hidden&&Date.now()-updated>300000&&!nav.hidden&&tab!==3)sync()
},30000);
let startX=0;
main.ontouchstart=e=>startX=e.touches[0].clientX;
main.ontouchend=e=>{const dx=e.changedTouches[0].clientX-startX;if(q('.intro')&&Math.abs(dx)>55)intro(Math.max(0,Math.min(5,page-Math.sign(dx))))};


function render(keep=false){
 q("#homebar").hidden=false;
 const y=main.scrollTop;nav.hidden=false;
 nav.innerHTML=names.map((s,i)=>btn('tab:'+i,I(i)+s,tab===i?'on':'')).join('');
 const pending=tasks.filter(t=>t[4]!==2).sort((a,b)=>(a[2]+a[3]).localeCompare(b[2]+b[3])),due=pending.filter(t=>t[2]===today);
 const overall=avg(courses.flatMap(c=>c[2]),gpa).toFixed(2);
 let html='';
 if(tab===0){
 const h=date().getHours();
 html=head('Good '+(h<12?'morning':h<17?'afternoon':'evening')+(live?'':', Alex'),btn('tab:6',live?'GC':'AS','round','Profile'))+(live?panel():'<small>Let’s drive this to completion. · Guest</small>')+'<div class="strip">'+
 [[1,"Today's Tasks",due.length,'pending today'],[4,'GPA',overall,'out of 4.0'],[2,'Upcoming',pending.length,'deadlines'],[3,'Focus Timer',time(),until?'Running':'Paused'],[1,'Completed',Math.round(100*(tasks.length-pending.length)/(tasks.length||1))+'%','of all tasks']].map(([i,t,n,d],j)=>btn('tab:'+i,'<b>'+I(i)+' '+t+'</b><strong '+(i===3?'class="time"':'')+'>'+n+'</strong><small>'+d+'</small>','metric')).join('')+'</div><div class="row"><h2>Today’s Focus</h2>'+plus('task')+'</div>'+(due.map(task).join('')||'<div class="box">All clear for today!</div>')+'<div class="row"><h2>Course Overview</h2>'+btn('tab:4','See all →')+'</div>'+courses.map(course).join('');
 }else if(tab===1){
 html=head('Tasks',plus('task'))+seg(['All',...status],filter,'filter')+(tasks.filter(t=>!filter||t[4]===filter-1).map(task).join('')||'<p>No tasks here yet.</p>')+panel();
 }else if(tab===2){
 const weekday=day.getDay(), lessons=!live&&weekday>0&&weekday<6?['08:30','09:50','12:00','13:20'].map((t,i)=>[courses[i][1],i,key(day),t]):[];
 let rows=[...events,...tasks,...lessons].filter(t=>t[2]===key(day)).sort((a,b)=>a[3].localeCompare(b[3]));
 html=head('Agenda',plus('event'))+'<div class="row">'+btn('week:-7',I(9),'round','Previous week')+'<h2>'+day.toLocaleDateString('en-US',{month:'long',year:'numeric'})+'</h2>'+btn('week:7',I(10),'round','Next week')+'</div><div class="seg">'+Array.from({length:7},(_,i)=>{const n=i-day.getDay(),d=date(n,day);return btn('day:'+n,'SMTWTFS'[i]+'<br>'+d.getDate(),n?'':'on')}).join('')+'</div>'+btn('today','Today')+'<h2>'+fmt(day)+'</h2>'+(rows.map(t=>tasks.includes(t)?task(t):lessons.includes(t)?'<div class="box"><b>'+t[3]+'</b><div>'+esc(t[0])+'<small>'+school(t[1])+' · Class</small></div></div>':btn('event:'+events.indexOf(t),'<b>'+t[3]+'</b>'+esc(t[0])+' · '+school(t[1]),'box')).join('')||'Nothing scheduled.');
 }else if(tab===3){
 html=head('Study')+seg(modes,mode,'mode')+'<div class="ring"><div><small>'+modes[mode]+'</small><strong class="time">'+time()+'</strong></div></div><div class="row">'+btn('play',until?'Pause':left<minutes[mode]*60?'Resume':'Start','primary')+btn('reset','Reset','primary')+'</div>'+btn('duration','Duration · '+minutes[mode]+' min →','box')+'<div class="panel">Daily Goal · '+studied+' / '+goal+' min'+track(Math.min(100,studied*100/goal),0)+'</div>';
 }else if(tab===4){
 html=head('GPA Tracker')+'<div class="panel"><small>Overall GPA</small><strong>'+overall+'</strong> / 4.0<small>Weighted across graded work · Estimated GPA</small></div><div class="row"><h2>Courses</h2>'+(live?'':btn('course','+ Add course'))+'</div>'+courses.map(course).join('');
 }else if(tab===5){
 html=head('Pathway')+'<p class="sub">Sample Ontario programs · Course codes from Grades determine progress. Verify requirements with each university.</p>'+programs.map(([u,p,r])=>{const has=k=>courses.some(c=>c[0]===k),n=r.filter(has).length;return '<details class="panel"><summary><b>'+esc(u)+'</b><small>'+esc(p)+' · '+n+'/'+r.length+' courses</small>'+track(100*n/r.length,0)+'</summary>'+r.map(k=>'<p style="margin-top:10px">'+(has(k)?'✓':'○')+' '+k+'</p>').join('')+'</details>'}).join('');
 }else{
 html=head('Profile',btn('tab:0',I(8),'round','Back'))+'<div class="box"><img width="52" style="border-radius:12px" src="'+icon+'" alt=""><div>'+(live?'Classroom<small>Connected':'Alex Smith<small>Grade 12 · Demo account')+'</small></div></div><h2>Appearance</h2>'+seg(['Dark','Light'],+screen.classList.contains('light'),'theme')+'<h2>Accent colour</h2><div class="row">'+['Purple','Blue','Pink','Teal'].map((x,i)=>btn('accent:'+i,'<span style="font-size:30px;color:'+accents[i]+'">●</span>','round',x)).join('')+'</div><h2>About this demo</h2><p>Guest edits last until reload. Classroom access is read-only. Grades use a points-based estimate.</p>'+panel();
 }
 main.innerHTML=html;main.scrollTop=keep?y:0;tick();
 if(!keep&&!matchMedia('(prefers-reduced-motion: reduce)').matches)main.animate([{opacity:.4,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:330,easing:'cubic-bezier(.17,.86,.35,1.18)'});
}
const accents=['#9b6bff','#388cff','#df549c','#129e93'];
function tick(){
 q('#clock').textContent=date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',hour12:true}).split(' ')[0];
 if(until){
 left=Math.max(0,Math.ceil((until-Date.now())/1000));
 if(!left){until=0;if(!mode)studied+=minutes[0];left=minutes[mode]*60;if(tab===3&&!q('form'))render()}
 }
 q('#island').textContent=until?time():'';
 root.querySelectorAll('.time').forEach(el=>el.textContent=time());
 q('.ring')?.style.setProperty('--fill',100*(1-left/(60*minutes[mode]))+'%');
}
function form(a,i){
 const field=(label,name,value='',type='text',extra='')=>'<label>'+label+'<input required maxlength="55" name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+extra+'></label>';
 const select=(label,name,values,n)=>'<label>'+label+'<select name="'+name+'">'+values.map((v,j)=>'<option value="'+j+'" '+(j===n?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>';
 const isEvent=a==='event',list=isEvent?events:tasks,t=list[i],course=courses[i];
 let body='',title='',save,remove;
 if(a==='marks'){
 title=esc(course[0]);body=course[2].map(([x,w,n],j)=>'<div class="box"><div class="grow">'+esc(n||'Assessment '+(j+1))+'<small>Weight '+w+'</small></div>'+x+'%</div>').join('')+'<h2>Add grade</h2>'+field('Assessment','title')+field('Grade (%)','score','','number','min="0" max="100" step=".1"')+field('Weight','weight',10,'number','min=".1" max="100" step=".1"');save=f=>course[2].push([+f.score,+f.weight,f.title]);
 }else if(a==='course'){
 title='Add course';body=field('Course name','title')+field('Course code','code','','text','placeholder="MCV4U"');save=f=>{const code=f.code.toUpperCase();if(courses.some(c=>c[0]===code))return 'Course already added.';courses.push([code,f.title,[]])};
 }else if(a==='duration'){
 title='Set duration';body=field('Minutes','minutes',minutes[mode],'number','min="1" max="120"');save=f=>{minutes[mode]=+f.minutes;until=0;left=minutes[mode]*60};
 }else{
 title=(t?'Edit ':'New ')+(isEvent?'event':'task');
 body=field('Title','title',t?.[0])+select('Course','course',courses.map(c=>c[1]),t?.[1]||0)+field('Date','date',t?.[2]||(isEvent?key(day):today),'date')+field('Time','time',t?.[3]||'16:00','time')+(isEvent?'':select('Status','status',status,t?.[4]||0)+field('Estimated minutes','minutes',t?.[5]||30,'number','min="1" max="1440"'));
 save=f=>{let row=[f.title,+f.course,f.date,f.time];if(!isEvent)row.push(+f.status,+f.minutes);if(t)list[i]=row;else list.push(row);filter=0;if(isEvent)day=new Date(f.date+'T12:00')};
 if(t)remove=()=>list.splice(i,1);
 }
 nav.hidden=true;main.innerHTML=head(title,btn('cancel',I(8),'round','Cancel'))+'<form class="panel">'+body+'<p role="alert"></p><button class="primary">Save</button></form>'+(remove?btn('delete','Delete','box'):'');main.scrollTop=0;
 if(live&&a==='marks'){q('form').innerHTML=body.split('<h2>')[0]||'No published marks.';return}
 if(remove)q('[data-a="delete"]').onclick=()=>{remove();render()};
 q('form').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));for(const k in f)f[k]=f[k].trim();const msg=Object.values(f).includes('')?'Please fill in all fields.':save(f);if(typeof msg==='string')q('[role=alert]').textContent=msg;else render()};
}
root.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b||!b.isConnected)return;
 const [a,v]=b.dataset.a.split(':'),i=Number(v);
 switch(a){
 case 'slide':return intro(i);
 case 'goal':goal=[30,60,120,180][i];return intro(5);
 case 'guest':return startGuest();
 case 'connect':return connect();
 case 'sync':return sync();
 case 'disconnect':return disconnect();
 case 'tab':tab=i;break;
 case 'filter':filter=i;break;
 case 'tick':tasks[i][4]=tasks[i][4]===2?0:2;break;
 case 'week':case 'day':day=date(i,day);break;
 case 'today':day=date();break;
 case 'theme':screen.classList.toggle('light',!!i);break;
 case 'accent':screen.style.setProperty('--accent',accents[i]);break;
 case 'play':if(until){tick();until=0}else until=Date.now()+left*1000;break;
 case 'mode':mode=i;
 case 'reset':until=0;left=minutes[mode]*60;break;
 case 'cancel':break;
 default:return form(a,i);
 }
 render(a==='tick'||a==='play'||a==='accent');
});
let oldOverflow;
function openDemo(){
 if(dlg.open)return;
 previous=document.activeElement;oldOverflow=document.documentElement.style.overflow;
 document.documentElement.style.overflow='hidden';dlg.showModal();tab=0;intro();
 q('#splash').hidden=matchMedia('(prefers-reduced-motion: reduce)').matches;
 splash=setTimeout(()=>q('#splash').hidden=true,1100);interval=setInterval(tick,250);
}
dlg.addEventListener('wheel',e=>e.stopPropagation(),{passive:true});
function close(){if(dlg.open)dlg.close()}
dlg.onclose=()=>{clearLive();clearInterval(interval);clearTimeout(splash);document.documentElement.style.overflow=oldOverflow;previous?.focus({preventScroll:true})};
dlg.onclick=e=>{if(e.target===dlg)close()};
q('#exit').onclick=close;q('#homebar').onclick=()=>{tab=0;render()};
window.StudentOSDemo={open:openDemo,close};
window.addEventListener('click',e=>{
 if(e.composedPath().includes(host))return;
 const b=e.target.closest?.('a,button,[data-studentos]');
 if(!b)return;
 if(b.matches('[data-studentos],[href="#studentos-demo"]')||/^try\s*studentos\b/i.test(b.textContent.trim())){
 e.preventDefault();e.stopImmediatePropagation();openDemo()
 }
},true);
window.addEventListener('keydown',e=>{if(dlg.open){e.stopImmediatePropagation();if(e.key==='Escape'){e.preventDefault();close()}}},true);
})();
