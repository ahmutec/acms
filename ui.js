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
  const ids=['btnTranscript','btnCertificate','btnBoth','btnGrade','btnEdit','btnPrint'];
  const sel=document.createElement('select'); sel.id='actSel';
  sel.add(new Option('Actions · الإجراءات',''));
  ids.forEach(id=>{const b=document.getElementById(id); if(!b)return;
    sel.add(new Option(b.textContent.replace(ICON,'').trim(),id)); b.style.display='none';});
  sel.onchange=()=>{const b=document.getElementById(sel.value); sel.value='';
    if(b&&!b.hidden&&!b.disabled)b.click();};
  bar.prepend(sel);
}
if(page==='admin.html'){
  document.querySelectorAll('#topnav a[href="fee.html"],#topnav a[href="Teacher.html"]').forEach(a=>a.remove());
  actions();
  const em=new URLSearchParams(location.search).get('embed');
  if(em){const t=setInterval(()=>{const nav=$('#topnav'),btn=$('#topnav [data-pg="'+em+'"]');
    if(btn&&nav.offsetParent){btn.click();document.body.classList.add('embed');clearInterval(t);}},400);}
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
  [['','Registration · التسجيل'],['admin.html?embed=current','Students · الطلاب'],['admin.html?embed=tc1','Teachers data · المعلمون'],
   ['admin.html?embed=tc2','Course assign · توزيع المقررات'],['admin.html?embed=tc3','Period allotment · الحصص'],['admin.html?embed=tc5','Semester results · النتائج'],
   ['Teacher.html','Marklist approval · اعتماد الدرجات'],['students-list.html','Registered students, slip, ID · المسجّلون'],['fee.html','Cashier · أمين الصندوق'],['admin.html','Admin · الإدارة']]
  .forEach(([h,t])=>{const a=document.createElement('a');a.href=h||'#staff';a.textContent=t;nav.append(a);
    if(h!=='admin.html')a.onclick=e=>{e.preventDefault();document.body.classList.toggle('framed',!!h);if(h)frame.src=h;
      nav.querySelectorAll('a').forEach(x=>x.classList.toggle('on',x===a));};});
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
    opts.forEach(o=>{const m=meta.get(o.value), i=m.label.lastIndexOf(' · ');
      let t=m.entry||(i>0?m.label.slice(i+3):m.label);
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
if(page==='admin.html'){
  const load=(src)=>new Promise((ok,no)=>{if(window.html2pdf)return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s);});
  const sel=$('#actSel');
  if(sel){
    sel.add(new Option('Download PDF · تنزيل','pdf'));
    const old=sel.onchange;
    sel.onchange=async()=>{if(sel.value!=='pdf')return old(); sel.value='';
      const out=$('#output'); if(!out.textContent.trim())return alert('Open a transcript or certificate first · افتح السجل أو الشهادة أولا');
      await load('https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js');
      const land=out.firstElementChild&&out.firstElementChild.offsetWidth>out.firstElementChild.offsetHeight;
      html2pdf().set({filename:'awolia-record.pdf',margin:0,html2canvas:{scale:2},jsPDF:{unit:'mm',format:'a4',orientation:land?'landscape':'portrait'},pagebreak:{mode:['css','legacy']}}).from(out).save();};
  }
  const csv=t=>t.replace(/^\ufeff/,'').split(/\r?\n/).filter(x=>x.trim()).map(l=>(l.match(/("([^"]|"")*"|[^,]*)(,|$)/g)||[]).map(c=>c.replace(/,$/,'').replace(/^"|"$/g,'').replace(/""/g,'"').trim()));
  setInterval(()=>{
    // editor buttons sit below the transcript / certificate
    const ed=$('#editor'), bar=$('#editor .ed-tools'), dock=$('#edDock');
    if(bar){if(dock)dock.remove(); bar.id='edDock'; $('#output').after(bar);}
    else if(dock&&(ed.hidden||!ed.innerHTML.trim()))dock.remove();
    // CSV import for each semester: title, arabic, code, cr
    document.querySelectorAll('#suPane [data-sem]').forEach(card=>{
      if(card.querySelector('.imp'))return;
      const lab=document.createElement('label'); lab.className='imp'; lab.textContent='Import courses (CSV: title, Arabic, code, Cr) · استيراد المقررات ';
      const f=document.createElement('input'); f.type='file'; f.accept='.csv'; lab.append(f); card.append(lab);
      f.onchange=async()=>{
        const rows=csv(await f.files[0].text()).filter(r=>r[0]&&!/^(course )?title$/i.test(r[0])), body=card.querySelector('tbody'), tpl=body.querySelector('tr[data-crs]');
        if(!rows.length||!tpl)return;
        body.replaceChildren(...rows.map((r,i)=>{const tr=tpl.cloneNode(true); tr.cells[0].textContent=i+1;
          ['title','ar','code','cr'].forEach((k,j)=>{const x=tr.querySelector('[data-k="'+k+'"]'); if(x)x.value=r[j]||'';}); return tr;}));
        f.value=''; alert(rows.length+' courses loaded. Check them, then press Submit · راجع ثم اضغط إرسال');
      };
    });
  },600);
}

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

/* server messages in English · Arabic, and student photos in the marklist and student dashboard */
(function(){
  const M={'ለዲፓርትመንት ሄድ እና ለሬጅስትራር ብቻ':'Department head and Registrar only · لرئيس القسم والمسجل فقط',
  'መምህሩ ገና አላረጋገጠም ወይም ፈቃድ የለዎትም':'Not confirmed by the teacher, or no permission · لم يؤكد المعلم أو لا صلاحية','ለሬጅስትራር ብቻ':'Registrar only · للمسجل فقط',
  'ሁሉም ኮርሶች በዲፓርትመንት መረጋገጥና በሬጅስትራር መጽደቅ አለባቸው':'All courses need department confirmation and registrar approval · يجب تأكيد القسم واعتماد المسجل',
  'በትራንስክሪፕት ሺት ላይ ተማሪው የለም':'student not on the transcript sheet · الطالب غير موجود','ኮርሱ በሺቱ ላይ የለም':'course not on the sheet · المقرر غير موجود','ማርኩ አልተሟላም':'mark incomplete · الدرجة ناقصة',
  'ሺቱ ላይ ሌላ ዋጋ አለ':'sheet has another value · قيمة مختلفة','ቅድመ እይታ፦ የሚጻፉ ማርኮች':'Preview, marks to write · معاينة:','ተላልፏል፦':'Transferred · تم الترحيل:','ያልተላለፉ':'Not transferred · لم يرحل',
  'ለዚህ ገጽ ፈቃድ የለዎትም':'No permission for this page · لا صلاحية','ቀናት፣ ክፍለጊዜ (1-12)፣ ደቂቃ (20-180) እና መጀመሪያ ሰዓት ያስተካክሉ':'Check days, periods (1-12), minutes (20-180) and start time · راجع الإعدادات',
  'የሬጅስትራር አካውንት እዚህ አይቀየርም':'The registrar account cannot be changed here · لا يمكن تغيير حساب المسجل','መምህሩ አልተገኘም':'Teacher not found · المعلم غير موجود',
  'መጀመሪያ የመምህሩን የኮርስ ምደባ ያጥፉ':'Remove the course assignments of this teacher first · احذف توزيع المقررات أولا','የመግቢያ መታወቂያ:':'Login ID · المعرف:','ጊዜያዊ የይለፍ ቃል:':'Temporary password · كلمة المرور المؤقتة:',
  'ሁሉንም ይሙሉ (ክፍለጊዜ 1-10)':'Fill all fields (periods 1-10) · املأ كل الحقول'};
  const f=window.fetch, photos={};
  const post=o=>f(window.ARMS_API,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(o)}).then(r=>r.json()).then(j=>{if(j.ok)Object.assign(photos,j.data)}).catch(()=>{});
  const img=src=>{const i=new Image();i.src=src;i.className='stPhoto';return i};
  window.fetch=function(u,o){return f.apply(this,arguments).then(async r=>{
    let q={};try{q=JSON.parse(o.body)}catch(e){}
    if(q.action==='mk_grid')post({action:'dash_photos',token:q.token,assignId:q.assignId});
    if(q.action==='dash_student')post({action:'dash_photos',token:q.token}).then(()=>{const p=Object.values(photos)[0];if(p&&!$('.stPhoto'))document.body.prepend(img(p));});
    if(!String(u).includes('script.google'))return r;
    let t=await r.clone().text(); if(!/[\u1200-\u137F]/.test(t))return r;
    Object.keys(M).sort((a,b)=>b.length-a.length).forEach(k=>t=t.split(k).join(M[k]));
    return new Response(t,{status:200});
  });};
  setInterval(()=>{
    if(page==='Teacher.html')document.querySelectorAll('td').forEach(td=>{const p=photos[td.textContent.trim()];if(p&&!td.querySelector('img'))td.prepend(img(p));});
    const ph=['registrar','registrarAr'];
    ph.forEach((k,i)=>document.querySelectorAll('[data-f="'+k+'"],#ra_'+k).forEach(x=>{if(!i&&x.placeholder!=='Ahmed Muhye')x.placeholder='Ahmed Muhye';}));
  },700);
})();
