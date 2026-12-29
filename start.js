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
 await load('fieldbook.js?v=15')
})().catch(e=>{document.getElementById('startup').textContent='Preview could not load. Refresh to retry. '+e.message})
