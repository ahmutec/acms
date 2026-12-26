(function(){
if(location.hash!=='#staff')return;
const css=document.createElement('style');css.textContent='#tb,header .nav,#goHome{display:none!important}#bulk{max-width:1060px;margin:12px auto;padding:14px;background:#fff;border:2px dashed #076c2a;border-radius:12px}#bulk p{white-space:pre-line}body{padding-bottom:70px}';document.head.append(css);
const t=document.querySelector('header .t1');if(t)t.textContent='Registrar';
const bar=document.getElementById('tb2'),box=document.createElement('div');box.id='bulk';box.hidden=true;
box.innerHTML='<b>Bulk upload (Excel)</b> <button type="button" class="btn" id="sm">Download sample</button> <input type="file" id="xl" accept=".xlsx,.xls,.csv"><p id="bm">program: degree, diploma_regular, diploma_extension</p>';
bar.parentElement.after(box);
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(b)box.hidden=b.dataset.t!=='new'});
const HD=['first','middle','last','sex','phone','program','year','level','term'],$=i=>document.getElementById(i);
$('sm').onclick=()=>{if(!window.XLSX)return alert('Internet connection needed');const b=XLSX.utils.book_new();XLSX.utils.book_append_sheet(b,XLSX.utils.aoa_to_sheet([HD,['Ahmed','Ali','Hassan','M','0911000000','degree','1','','1']]),'Students');XLSX.writeFile(b,'students-sample.xlsx')};
$('xl').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{
const w=XLSX.read(await f.arrayBuffer()),rows=XLSX.utils.sheet_to_json(w.Sheets[w.SheetNames[0]],{defval:'',raw:false}).map((r,i)=>{const o={line:i+2};HD.forEach(h=>o[h]=String(r[h]??'').trim());if(/^[79]\d{8}$/.test(o.phone))o.phone='0'+o.phone;return o});
if(!rows.length||!confirm('Register '+rows.length+' students? Delete the sample row first.'))return;
let n=0,err=[];for(let i=0;i<rows.length;i+=50){$('bm').textContent='Uploading… '+i+'/'+rows.length;const d=await api({action:'rg_bulk',token:T(),rows:rows.slice(i,i+50)});n+=d.added;err.push(...d.errors)}
$('bm').textContent=n+' registered\n'+err.join('\n');
}catch(x){$('bm').textContent=x.message}finally{e.target.value=''}};
})();