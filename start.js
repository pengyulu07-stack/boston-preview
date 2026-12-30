'use strict';
(async()=>{
 const parts={"maplibre": ["maplibre0.bin"], "buildings": ["buildings0.bin", "buildings1.bin"], "docx": ["docx0.bin"], "campus": ["campus0.bin", "campus1.bin", "campus2.bin", "campus3.bin"]};
 const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('Could not load '+src));document.body.append(s)})
 const unpack=async files=>{
 const rows=await Promise.all(files.map(async path=>{let r=await fetch(path,{credentials:'omit'});if(!r.ok)throw Error(path);return r.arrayBuffer()}))
 const stream=new Blob(rows).stream().pipeThrough(new DecompressionStream('gzip'))
 const js=URL.createObjectURL(new Blob([await new Response(stream).arrayBuffer()],{type:'text/javascript'}))
 try{await load(js)}finally{URL.revokeObjectURL(js)}
 }
 document.getElementById('safePreview').onclick=()=>{location.hash='safe';location.reload()}
 await Promise.all([load('libraries.js'),load('globe.js'),...Object.values(parts).map(unpack)])
 // Public, source-only editorial data. Never load user records from this origin.
 try{
  const response=await fetch('./public-edition.json',{cache:'no-store',credentials:'omit'});
  if(!response.ok)throw Error('Edition unavailable');
  const data=await response.json();
  const valid=d=>d&&/^\d{4}-\d{2}-\d{2}$/.test(d.date)&&Array.isArray(d.items)&&d.items.every(x=>x&&typeof x.title==='string'&&typeof x.body==='string'&&typeof x.kind==='string'&&typeof x.topic==='string'&&typeof x.source==='string'&&/^https:\/\//.test(x.url));
  if(data.schema!==1||!valid(data))throw Error('Invalid edition');
  data.archive=(data.archive||[]).filter(valid);
  window.BOSTON_PUBLIC_EDITION=data;
 }catch(e){console.warn('Public edition unavailable; showing sample archive.',e.message)}
 await load('table.js?v=21')
 await load('press.js?v=21')
 await load('fieldbook.js?v=21')
})().catch(e=>{document.getElementById('startup').textContent='Preview could not load. Refresh to retry. '+e.message})
