// data.js
const THEME_KEY = "portfolio-theme";
const NAV_WIDTH_KEY = "portfolio-nav-width";
const TRAILBLAZER_URL = "https://www.salesforce.com/trailblazer/fka50vtwlibhq5qk6l";

const salesforceAchievements = [
    "Salesforce Agentblazer Champion 2025",
    "Salesforce Agentblazer Champion 2026",
    "Salesforce Agentforce Innovator 2026",
    "Salesforce Developer 2025",
    "Salesforce Ranger",
    "Superbadge: Prompt Builder Templates",
    "Superbadge: Apex Specialist",
    "Superbadge: Object Relationships",
    "Superbadge: Agentforce Service"
];

const certificationsData = [
    {
        title: "Supervised Machine Learning: Regression and Classification",
        issuer: "DeepLearning.AI / Coursera",
        date: "Oct 2024",
        category: "AI & Machine Learning",
        description: "Completed certification on Supervised Machine Learning covering regression, classification, and core ML concepts.",
        verifyLink: "https://coursera.org/share/c09a5509cab60763f12d4c7680c7e8ca",
        previewType: "ML"
    },
    {
        title: "The Complete SQL Bootcamp: Go from Zero to Hero",
        issuer: "Udemy",
        date: "June 2026",
        category: "Database",
        description: "Comprehensive SQL certification covering queries, joins, aggregations, and database design. Certificate Earned.",
        verifyLink: "#",
        previewType: "SQL",
        offline: true
    },
    {
        title: "Introduction to NoSQL Databases",
        issuer: "NPTEL",
        date: "2024",
        category: "Database",
        description: "Completed certification on NoSQL database concepts and implementations.",
        verifyLink: "doc/nosql.pdf",
        previewType: "DB"
    },
    {
        title: "Database Management System Part - 1",
        issuer: "NPTEL",
        date: "2024",
        category: "Database",
        description: "Completed certification on fundamental database management system concepts.",
        verifyLink: "doc/db1.pdf",
        previewType: "DB"
    },
    {
        title: "Database Management System Part - 2",
        issuer: "NPTEL",
        date: "2024",
        category: "Database",
        description: "Completed advanced certification on database management systems.",
        verifyLink: "doc/db2.pdf",
        previewType: "DB"
    },
    {
        title: "Programming Using Java",
        issuer: "NPTEL",
        date: "2024",
        category: "Programming",
        description: "Completed certification on Java programming fundamentals and applications.",
        verifyLink: "doc/java.pdf",
        previewType: "Java"
    }
];

const publicationsData = [
    {
        title: "IoT-Driven Smart Irrigation for Precision Agriculture: Challenges and Prototype Demonstration",
        conference: "Global AI Summit 2025 (Technically Co-sponsored by IEEE UP Section)",
        date: "Mar 2026",
        paperLink: "https://ieeexplore.ieee.org/abstract/document/11410721",
        certificateLink: "doc/IEEE.pdf"
    }
];


;
// app.js
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const paths={
sun:'M17 12a5 5 0 1 0-10 0 5 5 0 0 0 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
menu:'M3 6h18M3 12h18M3 18h18',
code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
download:'M12 2v13m-5-5 5 5 5-5M3 15v5h18v-5',
github:'M9 22v-4C3 20 4 15 1 15m14 7v-4c0-1-.3-2-1-2.5 5-.5 7-2.5 7-7 0-1.5-.6-2.8-1.6-3.8.2-1 .2-2-.3-3.2-1.5 0-3 1-4 1.6a14 14 0 0 0-6.2 0C8 2.5 6 1.5 5 1.5c-.5 1-.6 2.2-.3 3.2C3.6 5.7 3 7 3 8.5c0 4.5 2 6.5 7 7-.7.5-1 1.5-1 2.5',
linkedin:'M3 9h3v12H3zM4.5 3a1.6 1.6 0 1 0 .01 0M10 9h3v1.6c3-3.6 8-2 8 3V21h-3v-6.5c0-3.7-5-3.7-5 0V21h-3z',
mail:'M2 5h20v14H2zM2 6l10 7 10-7',
pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
folder:'M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2z',
award:'M19 9a7 7 0 1 0-14 0 7 7 0 1 0 14 0M8 15l-1 7 5-3 5 3-1-7',
stack:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
phone:'M7 2h10q1 0 1 1v18q0 1-1 1H7q-1 0-1-1V3q0-1 1-1M11 19h2',
sprout:'M3 21h18M12 21Q12 9 2 9q0 7 9 7M12 17Q10 3 22 3q0 10-10 10',
pause:'M8 5v14M16 5v14',play:'M7 4l12 8-12 8z'}
function icon(k){return '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'}
all('i').forEach(el=>el.outerHTML=icon(el.dataset.icon))
$('#count').textContent=all('.skill-badges span').length
try{document.body.classList.toggle('light',localStorage.theme==='light')}catch{}
function themeIcon(){
 const light=document.body.classList.contains('light')
 paths.moon='M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z'
 $('#theme').innerHTML=icon(light?'moon':'sun')
 $('#theme').setAttribute('aria-label',light?'Use dark theme':'Use light theme')
}
themeIcon()
$('#theme').onclick=()=>{const light=document.body.classList.toggle('light');themeIcon();try{localStorage.theme=light?'light':'dark'}catch{}}
const menu=$('#menu'),nav=$('nav')
function toggle(on){menu.setAttribute('aria-expanded',on);nav.classList.toggle('show',on);if(!on)$('#more').open=compact.matches}
menu.onclick=()=>toggle(!nav.classList.contains('show'))
document.addEventListener('click',e=>{if(!e.target.closest('nav,#menu')||e.target.closest('a'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function current(){
 const id=scrollY+innerHeight>=document.documentElement.scrollHeight-2?'contact':all('section').filter(s=>s.getBoundingClientRect().top<150).pop()?.id||'hero'
 all('nav a').forEach(a=>{
  const active=a.hash==='#'+id
  a.classList.toggle('active',active)
  if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
 })
}
addEventListener('scroll',current,{passive:true});current()
const dialog=$('dialog'),pages=$('#pages')
function docs(file,title){return '<button class="btn" data-file="'+file+'">Preview '+title.toLowerCase()+'</button><a class="link" download href="doc/'+file+'.pdf">'+icon('download')+' Download PDF</a>'}
all('[data-doc]').forEach(d=>d.innerHTML=docs(d.dataset.doc,d.dataset.title))
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-file]');if(!btn)return
 const f=btn.dataset.file
 $('#title').textContent=btn.textContent.slice(8)
 $('dialog a').href='doc/'+f+'.pdf'
 const images=['UnifyCX','InternshipCertificate'].includes(f)?[f+'.webp']:f==='resume'?['resume-1.jpg','resume-2.jpg']:[f+'-1.jpg']
 pages.innerHTML=images.map((src,i)=>'<img src="doc/'+src+'" alt="'+f+' page '+(i+1)+'">').join('')
 pages.className='';$('#zoom').textContent='Zoom';dialog.showModal();pages.scrollTo(0,0)
})
$('#zoom').onclick=()=>{$('#zoom').textContent=pages.classList.toggle('zoom')?'Fit':'Zoom'}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}
$('.sf ul').innerHTML=salesforceAchievements.map(s=>'<li>'+s+'</li>').join('')
let category='All'
const search=$('.filters input')
function filter(){
 const list=certificationsData.filter(c=>(category==='All'||category===c.category)&&[c.title,c.issuer,c.description].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))
 $('#results').innerHTML=list.map(c=>'<details><summary>'+c.title+'<small>'+c.issuer+' · '+c.date+'</small></summary><p>'+c.description+'</p>'+(c.offline?'Offline credential':c.verifyLink.startsWith('doc/')?'<div class="docs">'+docs(c.verifyLink.slice(4,-4),'certificate')+'</div>':'<a class="link" href="'+c.verifyLink+'">Verify credential</a>')+'</details>').join('')||'<p>No matching certificates. Try another category or search term.</p>'
}
for(const name of ['All',...new Set(certificationsData.map(c=>c.category))]){
 const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',name===category)
 b.onclick=()=>{category=name;all('.filters button').forEach(el=>el.setAttribute('aria-pressed',el===b));filter()}
 $('.filters div').append(b)
}
search.oninput=filter;filter()
$('form').onsubmit=e=>{
 e.preventDefault()
 const data=Object.fromEntries(new FormData(e.target))
 location.href='mailto:shodhankumarshetty963@gmail.com?subject='+encodeURIComponent(data.subject)+'&body='+encodeURIComponent(data.message+'\n\n'+data.name+'\n'+data.email)
}
const compact=matchMedia("(max-width:1000px)");function expandMenu(){toggle(false)} compact.onchange=expandMenu;expandMenu()

;
// globe.js
(()=>{
 const globe=$('#globe'),c=globe.getContext('2d'),spin=$('#spin')
 const {sin,cos,PI}=Math,rad=PI/180,tau=2*PI
 // Simplified coastlines for the decorative network illustration.
 const land=[
 [-168,66,-154,71,-126,70,-107,74,-84,70,-94,61,-80,54,-74,63,-55,50,-69,45,-81,33,-80,25,-86,30,-96,27,-96,20,-87,21,-84,13,-76,8,-83,8,-91,15,-105,20,-117,32,-125,42,-124,50,-140,60,-153,59,-166,55,-159,64],
 [-80,9,-72,12,-61,10,-50,2,-35,-6,-41,-20,-52,-34,-64,-42,-68,-55,-75,-50,-72,-33,-76,-16,-81,-6],
 [-73,77,-53,83,-19,81,-22,70,-44,59,-52,68],
 [-17,15,-11,29,-5,36,12,37,24,32,33,31,44,12,52,12,49,4,42,-4,40,-15,32,-28,24,-35,17,-34,11,-18,13,-7,8,4,1,6,-10,5,-17,12],
 [-10,36,-9,44,-2,44,-5,49,5,52,9,56,18,55,22,60,14,65,8,57,5,61,14,68,27,71,40,67,51,69,65,68,77,73,100,77,113,71,135,71,147,72,169,69,179,65,168,60,163,52,156,50,161,60,142,54,137,46,129,42,129,35,124,39,122,30,116,22,109,21,108,11,104,9,101,15,100,5,104,1,99,5,97,17,91,22,87,21,81,16,78,8,75,11,72,21,66,25,57,27,55,24,59,21,52,16,44,12,40,20,35,30,29,36,21,39,23,36,19,40,14,45,16,39,11,42,8,44,3,42,-1,37],
 [112,-22,122,-18,131,-12,138,-16,142,-11,154,-26,149,-37,140,-39,132,-32,115,-35],
 [95,6,105,-4,115,-8,110,-9,102,-5],[109,2,118,7,119,-4,114,-5,109,-2],
 [130,-2,144,-3,151,-10,141,-9],[121,19,126,7,122,8],[130,31,141,44,145,44,140,36],
 [44,-15,50,-12,47,-25,43,-24],[-8,51,-5,59,1,51],[166,-47,179,-37,175,-44], [80,10,82,6,80,5]
 ]
 function inside(p,x,y){
  let hit=false
  for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)
   if((p[i+1]>y)!=(p[j+1]>y)&&x<(p[j]-p[i])*(y-p[i+1])/(p[j+1]-p[i+1])+p[i])hit=!hit
  return hit
 }
 const xyz=(x,y)=>[sin(x*rad)*cos(y*rad),sin(y*rad),cos(x*rad)*cos(y*rad)]
 const dots=[]
 for(let lat=-56;lat<83;lat+=1.52)for(let lon=-180;lon<180;lon+=1.52/cos(lat*rad))
  if(land.some(p=>inside(p,lon,lat)))dots.push(xyz(lon,lat))
 const cities=[[74.9,12.9],[103.8,1.3],[139.7,35.7],[55.3,25.2],[.1,51.5],[151,-34],[18,-34],[-74,41],[-122,37],[-46,-23],[78,28],[114,22]].map(p=>xyz(...p))
 const paths=[[0,1],[0,2],[0,3],[0,4],[0,6],[1,5],[3,4],[2,11],[7,8],[7,4],[7,9],[6,9],[10,11],[10,3],[8,2]].map(([i,j])=>
  Array.from({length:66},(_,k)=>{
   const f=k/65,v=cities[i].map((n,l)=>n*(1-f)+cities[j][l]*f)
   const d=(1+.245*sin(PI*f))/Math.hypot(...v)
   return v.map(n=>n*d)
  }))
 let yaw=-1.12,pitch=.32,zoom=1,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=false,frame,time=0,last=0
 const fingers=new Map()
 function render(){
  const w=globe.width,R=w*.362*zoom,light=document.body.classList.contains('light')
  const s=sin(yaw),k=cos(yaw),a=cos(pitch),b=sin(pitch)
  function project([x,y,z]){
   const q=z*k-x*s
   return [(x*k+z*s)*R,(q*b-y*a)*R,q*a+y*b]
  }
  c.setTransform(1,0,0,1,w/2,w/2);c.clearRect(-w/2,-w/2,w,w)
  const halo=c.createRadialGradient(0,0,R*.86,0,0,R*1.33)
  halo.addColorStop(0,'#246af550');halo.addColorStop(.45,'#246af524');halo.addColorStop(1,'#246af500')
  c.fillStyle=halo;c.fillRect(-w/2,-w/2,w,w)
  function circle(x,y,r,fill){c.beginPath();c.arc(x,y,r,0,tau);if(fill){c.fillStyle=fill;c.fill()}else c.stroke()}
  for(let i=0;i<115;i++)circle(w*.46*sin(i*187),w*.46*cos(i*97),w*(.0008+.0006*cos(i)),light?'#275ec462':'#76acff80')
  const ocean=c.createRadialGradient(-R*.22,-R*.32,0,0,0,R)
  ocean.addColorStop(0,'#123b77');ocean.addColorStop(.62,'#071a3d');ocean.addColorStop(.93,'#0c2553');ocean.addColorStop(1,'#215bad')
  circle(0,0,R,ocean)
  c.strokeStyle='#72baff';c.lineWidth=R*.004;circle(0,0,R)
  c.strokeStyle='#669dff44';c.lineWidth=R*.002
  for(let i=0;i<24;i++){
   c.beginPath()
   for(let j=0;j<=96;j++){
    const [x,y,z]=project(i<12?xyz(i*15,j*3.75):xyz(j*3.75,(i-18)*15))
    if(z<=0||j===0)c.moveTo(x,y);else c.lineTo(x,y)
   }
   c.stroke()
  }
  for(const dot of dots){
   const [x,y,z]=project(dot)
   if(z<=0)continue
   const r=R*.0088*(.42+.58*z)
   c.fillStyle=z>.78?'#85cbff':z>.4?'#519bff':'#3d80e9'
   c.fillRect(x-r,y-r,2*r,2*r)
  }
  function beacon(v,r){
   const [x,y,z]=project(v)
   if(z<0&&x*x+y*y<R*R)return
   c.shadowColor='#4deaff';c.shadowBlur=R*.04;circle(x,y,r,'#e5ffff');c.shadowBlur=0
  }
  paths.forEach((path,i)=>{
   c.beginPath();let pen=false
   for(const v of path){
    const [x,y,z]=project(v)
    if(z<0&&x*x+y*y<R*R){pen=false;continue}
    if(pen)c.lineTo(x,y);else c.moveTo(x,y)
    pen=true
   }
   c.strokeStyle=i%3?'#5fdfffce':'#b1adff';c.lineWidth=R*.0047;c.stroke()
   beacon(path[Math.floor((time*.33+i*.433)%1*65)],R*.012)
  })
  cities.forEach((v,i)=>{
   const [x,y,z]=project(v);if(z<0)return
   const p=(time*.52+i*.31)%1
   c.strokeStyle='rgba(86,227,255,'+(1-p)+')';c.lineWidth=R*.004;circle(x,y,R*(.022+p*.065))
   beacon(v,R*(i===0?.023:.014))
  })
 }
 function paint(){if(!frame&&visible&&!document.hidden&&!$('#lab').open)frame=requestAnimationFrame(tick)}
 function tick(now){
  frame=0
  if(!visible||$('#lab').open||dialog.open)return
  const dt=Math.min(60,now-last)
  if(dt>=32||paused||fingers.size){last=now;if(!paused&&!fingers.size){time+=dt/1000;yaw+=dt*.000105}render()}
  if(!paused&&!fingers.size)paint()
 }
 function play(){spin.innerHTML=icon(paused?'play':'pause');spin.setAttribute('aria-label',paused?'Play globe':'Pause globe');paint()}
 spin.onclick=()=>{paused=!paused;play()};play()
 new ResizeObserver(()=>{globe.width=globe.height=Math.min(1100,Math.round(globe.clientWidth*Math.max(1.5,devicePixelRatio)));paint()}).observe(globe)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;paint()}).observe(globe)
 document.addEventListener('visibilitychange',paint)
 $('#theme').addEventListener('click',paint)
 $('#lab').addEventListener('close',paint);dialog.addEventListener('close',paint)
 const clamp=()=>{pitch=Math.max(-1.52,Math.min(1.52,pitch));zoom=Math.max(.6,Math.min(1.75,zoom));paint()}
 globe.onpointerdown=e=>{if(fingers.size<2){globe.setPointerCapture(e.pointerId);fingers.set(e.pointerId,e)}}
 globe.onpointermove=e=>{
  const old=fingers.get(e.pointerId);if(!old)return
  if(fingers.size===1){yaw+=(e.clientX-old.clientX)*4/globe.clientWidth;pitch+=(e.clientY-old.clientY)*4/globe.clientWidth}
  else{const other=[...fingers.values()].find(o=>o!==old),dist=v=>Math.hypot(v.clientX-other.clientX,v.clientY-other.clientY);zoom*=dist(e)/Math.max(1,dist(old))}
  fingers.set(e.pointerId,e);clamp()
 }
 globe.onpointerup=globe.onpointercancel=globe.onlostpointercapture=e=>{fingers.delete(e.pointerId);paint()}
 globe.ondblclick=()=>{yaw=-1.12;pitch=.32;zoom=1;clamp()}
 globe.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();yaw+=e.key==='ArrowRight'?.18:e.key==='ArrowLeft'?-.18:0;pitch+=e.key==='ArrowDown'?.18:e.key==='ArrowUp'?-.18:0;clamp()}}
})()

;
// Defer the full-size document backgrounds until Experience is close.
const logos=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){
  e.target.classList.add('ready')
  logos.unobserve(e.target)
 }
},{rootMargin:'240px'})
all('.job .logo').forEach(el=>logos.observe(el))

// Keep the optional renderer and model outside the page load event.
let queuedMode=null,labScript
function warmLab(){
 if(labScript)return
 labScript=document.createElement('script')
 labScript.fetchPriority=$('#lab').open?'high':'low'
 labScript.src='strike.js?v=17'
 labScript.onerror=()=>{
  labScript.remove();labScript=null
  const retry=document.createElement('button')
  retry.textContent='Load 3D viewer again'
  retry.onclick=()=>{$('#status').textContent='Loading model…';warmLab()}
  $('#status').replaceChildren(retry)
 }
 document.head.append(labScript)
}
function openLab(){
 if(!$('#lab').open)$('#lab').showModal()
 $('#labOpen').setAttribute('aria-expanded','true')
}
$('#lab').addEventListener('close',()=>{if(!$('#lab').open)$('#labOpen').setAttribute('aria-expanded','false')})
$('#labOpen').onclick=()=>{openLab();warmLab()}
$('#labClose').onclick=()=>$('#lab').close()
all('#lab .views button').forEach((b,i)=>b.onclick=()=>{
 queuedMode=i
 all('#lab .views button').forEach((el,k)=>el.setAttribute('aria-pressed',k===i))
})
requestAnimationFrame(()=>requestAnimationFrame(()=>{if(window.requestIdleCallback)requestIdleCallback(warmLab,{timeout:850});else setTimeout(warmLab,160)}))

let queuedForm=0
all('.variants button').forEach((b,i)=>b.onclick=()=>{queuedForm=i
 all('.variants button').forEach((el,k)=>el.setAttribute('aria-pressed',k===i))
 all('#lab .views button')[5].textContent=['Hollow Earth Drill','Nuclear Pulse','Ice Emergence'][i]
 warmLab()})
