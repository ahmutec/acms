(function(){
const page=location.pathname.split('/').pop(), $=s=>document.querySelector(s);
const ICON=/(?![🏠🔑✔✕☰])\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*\s*/gu;
function clean(){
  document.querySelectorAll('button,a,label,h2,h3,summary,option,.ddT').forEach(el=>el.childNodes.forEach(n=>{
    if(n.nodeType!==3)return;
    const t=n.nodeValue.replace(ICON,'');
    if(t!==n.nodeValue&&el.textContent.replace(ICON,'').trim())n.nodeValue=t;
  }));
  const nav=$('#topnav');
  if(nav){
    const n=[...nav.children].filter(e=>!e.hidden&&!e.classList.contains('burger')&&getComputedStyle(e).display!=='none').length;
    document.body.classList.toggle('vnav',n>6);
  }
}
function actions(){
  const bar=$('.panel.actions'); if(!bar)return;
  const ids=['btnTranscript','btnCertificate','btnBoth','btnGrade','btnEdit','btnPrint','btnPdf'];
  const sel=document.createElement('select'); sel.id='actSel';
  sel.add(new Option('Actions · الإجراءات',''));
  ids.forEach(id=>{const b=document.getElementById(id); if(!b)return;
    sel.add(new Option(b.textContent.replace(ICON,'').trim(),id)); b.style.display='none';});
  sel.onchange=()=>{const b=document.getElementById(sel.value); sel.value='';
    if(b&&!b.hidden&&!b.disabled)b.click();};
  bar.prepend(sel);
  // the list follows the buttons (their text changes with the language)
  setInterval(()=>[...sel.options].forEach(o=>{const b=o.value&&document.getElementById(o.value); if(!b)return;
    const c=b.cloneNode(true), hide=document.documentElement.lang==='ar'?'.enx':'.arx'; c.querySelectorAll(hide).forEach(x=>x.remove());
    const t=c.textContent.replace(ICON,'').trim(); if(o.textContent!==t)o.textContent=t;}),600);
}
if(page==='admin.html'){
  document.querySelectorAll('#topnav #topnav a[href="Teacher.html"]').forEach(a=>a.remove());
  actions();
  const em=new URLSearchParams(location.search).get('embed');
  if(em){const t=setInterval(()=>{const btn=$('#topnav [data-pg="'+em+'"]');
    const app=$('#appView'); if(btn&&app&&!app.hidden&&!btn.hidden){btn.click();document.body.classList.add('embed');clearInterval(t);}},400);}
}else{
  // spinner on the clicked button while its request runs (admin.html has its own)
  let last=null,n=0; const f=window.fetch;
  document.addEventListener('click',e=>{last=e.target.closest('button')},true);
  window.fetch=function(){const b=last; n++; if(b)b.setAttribute('aria-busy','true');
    return f.apply(this,arguments).finally(()=>{if(!--n)document.querySelectorAll('[aria-busy]').forEach(x=>x.removeAttribute('aria-busy'));});};
}
if(page==='registration.html'&&location.hash!=='#staff'){const a=document.createElement('a');a.href='apply.html';a.textContent='Apply step by step · التسجيل خطوة بخطوة';a.className='btn';document.body.prepend(a);}
if(page==='registration.html'&&location.hash==='#staff'){
  const nav=document.createElement('nav'); nav.id='regNav';
  const frame=document.createElement('iframe'); frame.id='regFrame'; frame.title='Registrar';
  const st=document.createElement('style');
  st.textContent='#regNav{display:flex;flex-wrap:wrap;align-items:flex-start;gap:10px;padding:10px;background:#076c2a;border-bottom:4px solid #fbd203;overflow:visible}#regNav .m{display:contents}#regNav button,#regNav>a{font:700 15px system-ui;border:0;border-radius:8px;padding:10px 18px;background:#fff;color:#076c2a;cursor:pointer;text-decoration:none}#regNav .m.open>button{background:#fbd203;color:#05005c}#regNav>a{order:1}#regNav .s{display:none;order:2;flex-basis:100%;flex-wrap:wrap;gap:8px}#regNav .m.open .s{display:flex}#regNav .s a:not(#_){padding:8px 14px!important;border-radius:8px!important;background:#e6f4ec!important;color:#044a1c!important;border-color:#e6f4ec!important;text-decoration:none}';
  document.head.append(st);
  const show=h=>{document.body.classList.toggle('framed',!!h);if(h)frame.src=h;nav.querySelectorAll('.m').forEach(m=>m.classList.remove('open'));};
  [['Registration · التسجيل',[['Register',''],['Slip','students-list.html#slip'],['ID card','students-list.html#id']]],
   ['Teachers · المعلمون',[['Mark list','Teacher.html'],['Attendance','Teacher.html#attendance']]]].forEach(([t,items])=>{
    const m=document.createElement('div');m.className='m';const b=document.createElement('button');b.type='button';b.textContent=t;
    const s=document.createElement('div');s.className='s';
    b.onclick=()=>{const o=!m.classList.contains('open');nav.querySelectorAll('.m').forEach(x=>x.classList.remove('open'));m.classList.toggle('open',o);};
    items.forEach(([n,h])=>{const a=document.createElement('a');a.href=h||'#staff';a.textContent=n;a.onclick=e=>{e.preventDefault();show(h)};s.append(a);});
    m.append(b,s);nav.append(m);});
  const home=document.createElement('a');home.href='index.html';home.textContent='Home · الرئيسية';nav.append(home);
  document.body.prepend(nav,frame);
}
// program + academic entry for every batch list
function programs(){
  const meta=new Map(((window.ARMS_SHEETS&&window.ARMS_SHEETS())||[]).map(s=>[s.id,s]));
  if(!meta.size)return;
  ['sheetSel','edSheet','lsSheet','suScope'].forEach(id=>{
    const sel=document.getElementById(id); if(!sel)return;
    const opts=[...sel.options].filter(o=>meta.has(o.value)); if(!opts.length)return;
    let pg=sel._pg;
    if(!pg||!pg.isConnected){
      pg=sel._pg=document.createElement('select'); pg.className='pgSel'; pg.setAttribute('aria-label','Program');
      (sel._cs||sel).before(pg);
      pg.onchange=()=>{programs(); const cur=sel.selectedOptions[0];
        if(cur&&cur.hidden){const first=[...sel.options].find(o=>!o.hidden&&meta.has(o.value));
          if(first){sel.value=first.value; sel.dispatchEvent(new Event('change',{bubbles:true}));}}};
    }
    const types=new Map(opts.map(o=>{const m=meta.get(o.value);return [m.type,m.typeLabel.split(' – ')[0]]}));
    const sig=JSON.stringify([...types]);
    if(pg.dataset.sig!==sig){
      const keep=types.has(pg.value)?pg.value:(meta.get(sel.value)||meta.get(opts[0].value)).type;
      pg.replaceChildren(...[...types].map(([v,t])=>new Option('Program: '+t,v))); pg.value=keep; pg.dataset.sig=sig;
    }
    opts.forEach((o,n)=>{const m=meta.get(o.value), clean=v=>String(v??'').replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g,'').trim();
      const label=clean(m.label), i=label.lastIndexOf(' · ');
      // first value that really has text, so a batch is never shown as an empty row
      let t=[m.entry,i>0?label.slice(i+3):label,label,m.name,m.title,m.year,m.typeLabel].map(clean).find(Boolean)||'Batch '+(n+1);
      if(id!=='sheetSel'&&m.group==='former')t+=' (former · سابق)';
      if(o.textContent!==t)o.textContent=t;
      if(o.hidden!==(m.type!==pg.value))o.hidden=m.type!==pg.value;
    });
  });
}
setInterval(programs,700);
let q; new MutationObserver(()=>{clearTimeout(q);q=setTimeout(clean,100)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
clean();
})();

/* weekly timetable: manual edit, save, send to teachers */
window.ttClick=function(e,el,d,render){
  const b=e.target.closest('[data-tte],[data-ttsave],[data-ttauto]'); if(!b)return false;
  const classes=Object.keys(d.tt.grid).sort(), tables=[...el.querySelectorAll('h3 + .tbwrap table')];
  if(b.dataset.tte!==undefined){
    tables.forEach((t,i)=>{const mine=d.assign.filter(a=>a.class===classes[i]);
      [...t.rows].slice(1).forEach((r,p)=>[...r.cells].slice(1).forEach((c,j)=>{
        const day=d.tt.set.days[j], cur=d.tt.grid[classes[i]][day+'-'+p], s=document.createElement('select'); s.dataset.native=''; s.dataset.c=classes[i]; s.dataset.k=day+'-'+p;
        s.add(new Option('—','')); mine.forEach(a=>s.add(new Option(a.course,a.id,false,!!cur&&cur.c===a.course&&cur.t===a.teacher))); c.replaceChildren(s);}));});
  }else if(b.dataset.ttauto!==undefined){
    if(confirm('Rebuild automatically? · إعادة التوليد تلقائيا؟'))render({action:'tc_save',kind:'ttgrid',data:{reset:true}});
  }else{
    const sel=[...el.querySelectorAll('select[data-c]')]; if(!sel.length){alert('Press Edit first · اضغط تعديل أولا');return true;}
    const grid={}; sel.forEach(s=>{grid[s.dataset.c]=grid[s.dataset.c]||{}; if(s.value)grid[s.dataset.c][s.dataset.k]=s.value;});
    render({action:'tc_save',kind:'ttgrid',data:{grid}});
  }
  return true;
};
(function(){
const page=location.pathname.split('/').pop(), $=s=>document.querySelector(s);
/* plain Users table: no emoji, short dates, worded buttons */
setInterval(()=>{
  document.querySelectorAll('#uTable td, #uTable td *').forEach(el=>el.childNodes.forEach(n=>{
    if(n.nodeType!==3)return; const btn=el.closest('button'); let t=n.nodeValue;
    if(btn){ if(t.includes('✏'))t='Edit'; else if(t.includes('🗑'))t='Delete'; }
    else t=t.replace(/(?![🔑])\p{Extended_Pictographic}\uFE0F?\s*/gu,'').replace(/(\s*·){2,}/g,' ·').replace(/(\d{4}-\d\d-\d\d)T(\d\d:\d\d)[\d:.]*Z/g,(m,d,h)=>{const x=new Date(m),p=v=>String(v).padStart(2,'0');return x.getFullYear()+'-'+p(x.getMonth()+1)+'-'+p(x.getDate())+' '+p(x.getHours())+':'+p(x.getMinutes())});
    if(t!==n.nodeValue)n.nodeValue=t;
  }));
},600);

/* mark list printed in the college format */
if(page==='Teacher.html'){
  let grid=null; const f=window.fetch;
  window.fetch=function(u,o){return f.apply(this,arguments).then(r=>{
    if(o&&/"action":"mk_(grid|save)"/.test(o.body||''))r.clone().json().then(j=>{if(j.ok){grid=j.data;b.hidden=false}}).catch(()=>{});
    return r;});};
  const b=document.createElement('button'); b.className='btn'; b.hidden=true; b.textContent='Print mark list · طباعة كشف الدرجات'; document.body.prepend(b);
  b.onclick=()=>{
    const esc=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const a=grid.assign, cs=grid.config.components, cca=cs.filter(c=>c.group==='cca'), fin=cs.filter(c=>c.group==='final'), max=l=>l.reduce((s,c)=>s+c.max,0);
    const R=['','I','II','III','IV'], tr=(cells,tag='td')=>'<tr>'+cells.map(x=>'<'+tag+'>'+esc(x)+'</'+tag+'>').join('')+'</tr>';
    const head=['Student Code','No','Full Name','Gender',...cca.map(c=>c.label),'Class Room Assessment',...fin.map(c=>c.label),'Total','Grade'];
    const w=open('','_blank'); if(!w)return alert('Allow pop-ups · اسمح بالنوافذ المنبثقة');
    w.document.write('<meta charset="utf-8"><title>Mark list</title><style>@page{size:A4 landscape;margin:8mm}body{font:10pt serif}table{border-collapse:collapse;width:100%}th,td{border:1px solid #000;padding:3px 5px}h2{text-align:center;background:#d0e0e3;-webkit-print-color-adjust:exact;print-color-adjust:exact}</style>'+
      '<h2>Awolia college of Arabic language and literature Mark List ('+esc(a.academicYear)+')</h2><p><b>Instructor:</b> '+esc(a.teacherName)+' &nbsp; <b>Course code:</b> '+esc(a.courseCode)+' &nbsp; <b>CR/HRS:</b> '+esc(Number(a.cr)>0?a.cr:'P/F')+
      '<br><b>Enrolment Type:</b> '+(a.program==='diploma_extension'?'Weekend':'Regular')+' &nbsp; <b>Program:</b> '+(a.program==='degree'?'Degree':'Diploma')+' &nbsp; <b>Year:</b> '+R[a.year]+' &nbsp; <b>Semester:</b> '+R[a.sem]+'</p><table><thead>'+tr(head,'th')+
      tr(['','','','',...cca.map(c=>c.max),max(cca),...fin.map(c=>c.max),max(cs),''],'th')+'</thead>'+
      grid.students.map(s=>tr([s.id,s.no,s.name,s.gender,...cca.map(c=>s.calc.vals[c.key]),s.calc.cca,...fin.map(c=>s.calc.vals[c.key]),s.calc.total,s.calc.grade])).join('')+'</table>');
    w.document.close(); w.focus(); w.print();
  };
}

/* student photos in the marklist and the student dashboard */
(function(){
  if(page!=='Teacher.html'&&page!=='dash_student.html')return;
  const f=window.fetch, photos={};
  const post=o=>f(window.ARMS_API||(typeof API_URL!=='undefined'?API_URL:''),{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(o)}).then(r=>r.json()).then(j=>{if(j.ok)Object.assign(photos,j.data)}).catch(()=>{});
  const img=src=>{const i=new Image();i.src=src;i.className='stPhoto';i.alt='';return i};
  window.fetch=function(u,o){
    let q={};try{q=JSON.parse(o.body)}catch(e){}
    if(q.action==='mk_grid')post({action:'dash_photos',token:q.token,assignId:q.assignId});
    if(q.action==='dash_student')post({action:'dash_photos',token:q.token});
    return f.apply(this,arguments);
  };
  setInterval(()=>{
    if(page==='Teacher.html')document.querySelectorAll('td.sticky2').forEach(td=>{const p=photos[td.textContent.trim()];if(p&&!td.querySelector('img'))td.prepend(img(p));});
    else{const p=Object.values(photos)[0], app=$('#app'); if(p&&app&&app.textContent.trim()&&!app.querySelector('.stPhoto'))app.prepend(img(p));}
  },700);
})();
})();
