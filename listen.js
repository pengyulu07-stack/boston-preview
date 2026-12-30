const mit=[[0.0, 3.77, "I have two tuning forks, and they"], [3.77, 5.69, "are very similar frequency."], [5.69, 10.2, "So first, I will show you that they are coupled."], [10.2, 14.72, "They are coupled because I gave this guy"], [14.72, 17.11, "some initial condition."], [17.11, 17.94, "It's going."], [17.94, 19.74, "Then I stop it."], [19.74, 22.44, "But there's still sound, because the second one picked up"], [22.44, 24.65, "some energy, and it took off."], [24.65, 26.4, "Of course, you don't see them."], [26.4, 29.94, "So basically, what I'm saying is that I [TONE] give this energy."], [29.94, 31.91, "This one is completely stationary."], [31.91, 35.226, "Now energy is slowly moving to the other one."], [35.226, 37.1, "I stop this guy, and this guy is still going."], [39.46, 41.62, "So the energy is being transferred"], [41.62, 44.02, "by this air oscillating here."], [44.02, 48.37, "The coupling goes through the air to the sound here, right?"], [48.37, 50.26, "And they have very similar frequency."], [50.26, 53.56, "So they are nicely coupled."], [53.56, 56.299, "But what we can also do--"], [56.299, 57.778, "we can [TONE]."], [61.561, 62.06, "Right?"], [62.06, 63.92, "So they're both going."], [63.92, 65.002, "Do you hear the beats?"], [67.894, 68.858, "[TONE]"], [71.268, 73.2, "Not really."], [73.2, 77.34, "In fact, if they would have exactly identical frequency,"], [77.34, 77.84, "right?"], [77.84, 80.09, "If they will be perfectly the same,"], [80.09, 82.59, "then the difference would be 0, and there"], [82.59, 83.7, "will be no beats at all."], [83.7, 85.59, "The period of beats will be infinitely long,"], [85.59, 88.486, "so it will take forever for us to hear anything."], [88.486, 90.36, "So what we can do-- we can break one of them."], [90.36, 95.05, "We can add some sort of weight."], [95.05, 96.1, "Some are here."], [96.1, 98.75, "There's some magic place where it works best."], [98.75, 100.67, "So what I would do is I will break this one."], [100.67, 102.89, "I will modify its frequency."], [102.89, 104.21, "That's another way to modify."], [104.21, 106.001, "I don't have to go to Jupiter to modify it,"], [106.001, 110.28, "because this one is just a little mass here, right?"], [110.28, 111.2, "[TONE]"], [115.07, 115.74, "Ah, cool."], [115.74, 119.46, "AUDIENCE: Is that [INAUDIBLE]?"], [119.46, 123.578, "BOLESLAW WYSLOUCH: Really, this is actually a huge effect."], [123.578, 124.562, "[TONE]"], [126.53, 129.23, "You can clearly see that they are going up and down, up"], [129.23, 132.86, "and down, because the frequency is slightly different."]];
'use strict';
const $=id=>document.getElementById(id), player=$('audio'), menu=$('sessions')
let db,id='mit',url,offset=4283.7,track=[],row,playing=-1,ctx,loading=0
const time=t=>[Math.floor(t/3600),Math.floor(t/60)%60,Math.floor(t)%60].map(n=>String(n).padStart(2,'0')).join(':')
function problem(s){$('notice').textContent=s}
function data(op,key,v){
 return new Promise((res,rej)=>{
 const t=db.transaction('local',op==='get'||op==='getAllKeys'?'readonly':'readwrite'),s=t.objectStore('local')
 const q=op==='put'?s.put(v,key):op==='getAllKeys'?s.getAllKeys():s[op](key)
 t.oncomplete=()=>res(q.result);t.onabort=()=>rej(t.error)
 })
}
const fresh=()=>({notes:[],draft:'',anchor:null,end:null})
let sequence=0
function store(){
 const n=++sequence
 $('status').textContent='Saving…'
 return data('put','notes:'+id,row).then(()=>{if(sequence===n)$('status').textContent='Saved on this device'}).catch(()=>problem('Save failed. Keep a copy of your text before leaving.'))
}
function jump(t){player.currentTime=t;player.play().catch(()=>problem('Press Play to continue.'))}
function button(text,action){let b=document.createElement('button');b.textContent=text;b.onclick=action;return b}
function notes(){
 $('notes').replaceChildren()
 for(let n of row.notes){
 const a=document.createElement('article'),p=document.createElement('p');p.textContent=n.text
 a.append(button('▶ '+time(offset+n.start)+(n.end>n.start+1?' – '+time(offset+n.end):''),()=>jump(n.start)),button('Edit',()=>{if(row.draft.trim())return problem('Save your current note first.');row.draft=n.text;row.anchor=n.start;row.end=n.end;row.edit=n.uid;draft();store()}),button('Delete',()=>{if(!confirm('Delete this note?'))return;row.notes=row.notes.filter(x=>x!==n);if(row.edit===n.uid)clear();notes();store()}),p)
 $('notes').append(a)
 }
}
function draft(){$('draft').value=row.draft;$('stamp').textContent=row.anchor==null?'':time(offset+row.anchor);$('add').disabled=!row.draft.trim()}
function clear(){Object.assign(row,{draft:'',anchor:null,end:null,edit:null});draft()}
$('draft').oninput=()=>{
 row.draft=$('draft').value
 if(!row.draft){clear()}else{
 row.anchor??=player.currentTime
 if(!row.edit)row.end=Math.max(row.anchor,player.currentTime)
 $('stamp').textContent=time(offset+row.anchor);$('add').disabled=!row.draft.trim()
 }
 store()
}
$('add').onclick=()=>{
 if(!row.draft.trim())return
 const n={uid:row.edit||crypto.randomUUID(),text:row.draft.trim(),start:row.anchor,end:row.end}
 row.notes=row.notes.filter(x=>x.uid!==n.uid).concat(n).sort((a,b)=>a.start-b.start)
 clear();notes();store()
}
function tick(){
 const t=player.currentTime
 $('clock').textContent=(offset?'Lecture ':'')+time(t+offset)
 const i=track.findIndex(([a,b])=>a<=t&&b>t)
 if(i===playing)return
 const box=$('cues');box.children[playing]?.classList.remove('on');playing=i
 const b=box.children[i];if(b){b.classList.add('on');if(!box.matches(':hover'))box.scrollTop+=b.getBoundingClientRect().top-box.getBoundingClientRect().top-box.clientHeight/3}
}
player.ontimeupdate=player.onseeked=tick
function captions(){
 const box=$('cues');box.replaceChildren();playing=-1
 for(const [t,,words] of track){const b=button(words,()=>jump(t)),s=document.createElement('time');s.textContent=time(t+offset);b.prepend(s);box.append(b)}
 if(!track.length)box.textContent='No captions attached. Import a matching VTT or SRT, or take notes while listening. No speech recognition runs here.'
 $('source').textContent=id==='mit'?'MIT captions · imported':track.length?'Imported captions':'Local audio'
 tick()
}
async function openTrack(key){
 const token=++loading
 player.pause();const m=key==='mit'?null:await data('get','audio:'+key),r=await data('get','notes:'+key)
 if(token!==loading)return
 if(key!=='mit'&&!m)throw Error('Missing file')
 if(url)URL.revokeObjectURL(url)
 id=menu.value=key;row=r||fresh();offset=m?0:4283.7;track=m?row.cues||[]:mit
 $('title').textContent=m?m.name:'Two tuning forks'
 $('remove').hidden=$('cc').hidden=!m;$('quiz').hidden=!!m
 $('status').textContent='';problem('');player.src=m?(url=URL.createObjectURL(m.blob)):'forks.mp3'
 notes();draft();captions()
}
player.onerror=()=>problem('Cannot play this format here. Try MP3 or WAV.')
menu.onchange=()=>openTrack(menu.value).catch(()=>problem('Could not open this recording.'))
$('file').onchange=async e=>{
 let f=e.target.files[0];if(!f)return;e.target.value=''
 if(!f.size||!f.type.startsWith('audio/'))return problem('Choose an audio file.')
 const key=crypto.randomUUID()
 try{await data('put','audio:'+key,{name:f.name,blob:f});menu.add(new Option(f.name,key));await openTrack(key)}catch{problem('Import failed. Check free device storage.')}
}
$('remove').onclick=async()=>{
 if(id==='mit'||!confirm('Delete this local recording, captions and notes?'))return
 const key=id
 await Promise.all(['audio:','notes:'].map(p=>data('delete',p+key)));menu.querySelector('[value="'+key+'"]').remove();await openTrack('mit')
}
$('subs').onchange=async e=>{
 const f=e.target.files[0],key=id;e.target.value=''
 if(!f||key==='mit')return
 if(f.size>4000000)return problem('Caption file too large.')
 const sec=s=>s.replace(',','.').split(':').reduce((n,x)=>n*60+Number(x),0)
 const result=(await f.text()).replace(/\r/g,'').split(/\n\s*\n/).flatMap(block=>{
 const m=block.match(/^(\d+(?::\d+){1,2}[.,]\d+)\s+-->\s+(\d+(?::\d+){1,2}[.,]\d+).*\n([\s\S]+)/m)
 return m&&sec(m[2])>sec(m[1])?[[sec(m[1]),sec(m[2]),m[3].replace(/<[^>]*>/g,'').trim()]]:[]
 })
 if(key!==id)return
 if(!result.length||result.some(r=>r[0]>=player.duration))return problem('Check the caption format and time range. Existing captions retained.')
 problem('');track=row.cues=result;captions();store()
}
function plot(n){
 const c=$('plot').getContext('2d');c.clearRect(0,0,900,96);c.beginPath()
 for(let i=0;i<=900;i++)c.lineTo(i,92-86*Math.abs(Math.cos(Math.PI*n*i/900)))
 c.strokeStyle='#86242c';c.lineWidth=3;c.stroke()
}
$('check').onclick=()=>{
 let a=$('a').value,b=$('b').value,ok=+a===2&&+b===4
 $('answer').textContent=!a||!b?'Enter both predictions.':ok?'2 and 4 beats per second. Each extra cycle brings the waves back into phase. A half-cycle offset cancels them. Independent sources can interfere without transferring energy between them. Try 438 Hz with 440 Hz. Which pair sounds the same in pulse rate?':'Count how many extra cycles the faster tone completes in one second. Every full cycle restores alignment. Try again.'
 $('model').hidden=!ok;if(ok)plot(2)
}
async function hear(n){
 player.pause();if(ctx)await ctx.close();ctx=new AudioContext();plot(n)
 const g=ctx.createGain(),t=ctx.currentTime;g.connect(ctx.destination);g.gain.value=0;g.gain.linearRampToValueAtTime(.055,t+.03);g.gain.setValueAtTime(.055,t+2.95);g.gain.linearRampToValueAtTime(0,t+3)
 for(const f of [440,440+n]){const o=ctx.createOscillator();o.frequency.value=f;o.connect(g);o.start(t);o.stop(t+3)}
}
$('hear').onclick=()=>hear(2);$('hear4').onclick=()=>hear(4)
$('back').onclick=e=>{if(document.referrer===location.origin+location.pathname.replace(/listen.html$/,'')){e.preventDefault();history.back()}}
async function init(){
 const q=indexedDB.open('boston-listening-v1',1)
 q.onupgradeneeded=()=>q.result.createObjectStore('local')
 db=await new Promise((yes,no)=>{q.onsuccess=()=>yes(q.result);q.onerror=no})
 menu.add(new Option('MIT 8.03 · Lecture 5','mit'))
 for(let k of await data('getAllKeys'))if(k.startsWith('audio:'))menu.add(new Option((await data('get',k)).name,k.slice(6)))
 await openTrack('mit')
}
init().catch(()=>problem('Local storage is unavailable in this profile.'))
