'use strict';
const $=id=>document.getElementById(id)
const screens=['day','map','study','kitchen','discover']
function route(){
 const name=screens.includes(location.hash.slice(1))?location.hash.slice(1):'day'
 screens.forEach(s=>$(s).hidden=s!==name)
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+name))
 window.scrollTo(0,0)
}
addEventListener('hashchange',route)
const go=s=>{location.hash=s;route()}
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>go(b.dataset.open))
const photo=(src,title)=>'<img alt="'+title+'" src="images/'+src+'.webp">'
function button(host,label,fn,style=''){
 const b=document.createElement('button');b.textContent=label;b.className=style;b.onclick=fn;host.append(b);return b
}
function switches(id,choices,on,select){
 $(id).replaceChildren()
 choices.forEach((c,i)=>button($(id),c,()=>select(i),i===on?'on':'').setAttribute('aria-pressed',i===on))
}
const stories=[
 ['library','Study','Boston Public Library','A quiet room in the middle of a city','Compare the long sightline of a reading room with a courtyard framed by arcades. Which one makes you more aware of people passing by?','Stand near the entrance, then take the same view from a seated position. Compare what falls outside your field of vision.','https://www.bpl.org/'],
 ['museum','Art','Museum of Fine Arts','The museum starts before the first painting','Look at the stairs, columns and entrance. A building can direct your gaze and slow your pace before you encounter a single work.','Sketch the route from pavement to doorway. Mark the exact point where the entrance begins to dominate your view.','https://www.mfa.org/'],
 ['common','History','Boston Common','Who gets to use a common?','Trace the difference between a shared grazing ground, a site for public assemblies and a place to spend an afternoon. What physical signs of those uses survive?','Look for edges, formal paths and gathering spaces. Compare your observations with the historical account before inferring why a path was built.','https://www.nps.gov/bost/learn/historyculture/boston-common.htm']
]
const meals=[
 ['toast','Europe','Catalan','Pa amb tomàquet','10 min','Toast 4 slices of bread. Rub with half a garlic clove and 2 ripe tomatoes. Finish with olive oil and salt.','A Catalan way to soften yesterday’s bread. Rub the tomato just before serving to keep a crisp edge.','https://spanishsabores.com/super-simple-pan-con-tomate-recipe/'],
 ['cheese','Americas','Brazilian','Pão de queijo','30 min','Blend 170 g tapioca starch, 160 ml milk, 80 ml oil, an egg, 66 g grated cheese and a pinch of salt. Divide into greased mini muffin molds. Bake at 400°F for 15–20 minutes until golden.','Associated with Minas Gerais, this cheese bread gets its elastic center from cassava starch. Leave space for each roll to puff.','https://www.simplyrecipes.com/recipes/easy_brazilian_cheese_bread/'],
 ['hummus','West Asia','Levantine','Hummus bi tahini','15 min','Blend 240 g cooked chickpeas, 45 g tahini, one garlic clove and 30 ml lemon juice. Add 35 ml cold water in stages. Finish with salt and olive oil.','Several communities claim this dish. This serving shows a Lebanese style. Taste the paste before adding extra lemon.','https://www.themediterraneandish.com/how-to-make-hummus/']
]
function feature(host,x,label,text,action,fn){
 host.innerHTML=photo(x[0],x[2])+'<small>'+label+'</small><h3>'+x[3]+'</h3><p>'+text+'</p>'
 button(host,action,fn)
}
const link=(u,txt)=>'<a target="_blank" rel="noopener noreferrer" href="'+u+'">'+txt+' ↗</a>'
let pick=0
function picks(){
 const x=stories[pick],y=meals[(pick+1)%3]
 feature($('lead'),x,x[1]+' · '+x[2],x[4],'Read & explore',()=>{showStories(pick+1);go('discover')})
 $('picks').innerHTML='<article></article><article></article><article></article>'
 const [a,b,c]=$('picks').children
 feature(a,stories[(pick+1)%3],'Explore · Boston',stories[(pick+1)%3][4],'View on map',()=>{place((pick+1)%3);go('map')})
 feature(b,y,y[2]+' · '+y[4],y[6],'Open recipe',()=>openMeal(y))
 feature(c,stories[(pick+2)%3],'Field notes',stories[(pick+2)%3][4],'Open story',()=>{showStories((pick+2)%3+1);go('discover')})
}
$('next').onclick=$('shuffle').onclick=()=>{pick=(pick+1)%3;picks()}
;[['09:30','Waves & acoustics','study'],['12:15','Lunch · tomato toast','kitchen'],['15:00','Reading at Copley Square','map']].forEach(([t,n,s])=>{
 let b=button($('agenda'),'',()=>s==='kitchen'?openMeal(meals[0]):s==='map'?(place(0),go(s)):go(s),'entry')
 b.innerHTML='<b>'+t+'</b>'+n+' →'
})
$('go').onclick=()=>{
 const q=$('find').value.trim().toLowerCase()
 const m=meals.find(a=>a.slice(1,6).join(' ').toLowerCase().includes(q)),s=stories.findIndex(a=>a.slice(0,4).join(' ').toLowerCase().includes(q))
 if(q&&m)return openMeal(m)
 if(q&&s>=0){place(s);return go('map')}
 if(/waves|physics|sound|class/.test(q))return go('study')
 $('match').textContent='Try “toast”, “museum” or “waves”.'
}
$('find').onkeydown=e=>{if(e.key==='Enter')$('go').click()}
function place(i){
 switches('layers',['Study','Art','Outdoors'],i,place)
 document.querySelectorAll('[data-pin]').forEach(b=>{b.classList.toggle('on',+b.dataset.pin===i);b.onclick=()=>place(+b.dataset.pin)})
 let x=stories[i]
 $('place').innerHTML=photo(x[0],x[2])+'<small>'+['Copley Square','Huntington Avenue','Downtown'][i]+'</small><h2>'+x[2]+'</h2><p>'+x[4]+'</p>'+link(x[6],'Official guide')
}
let mode=0,line=0
const lecture=[
 ['00:12','Play two tones at 440 Hz and 442 Hz. Listen for the slow change in loudness.','Two cycles of relative phase per second. The tones are close enough to hear one sound swelling.','Why can the envelope change much more slowly than either tone?','The relative phase advances at the difference of the two frequencies.'],
 ['01:08','Add the waves first. The fast carrier sits at their average frequency.','For equal amplitudes, the sum is 2 cos(2πt) sin(2π·441t). Time is measured in seconds.','What is the average frequency here?','441 Hz. The carrier oscillates much faster than the envelope.'],
 ['02:31','A negative amplitude flips the phase. Both signs can produce a loud peak.','The absolute value of cos(2πt) peaks twice a second. Beat frequency is 2 Hz.','What happens if the higher tone moves to 445 Hz?','Five beats per second, assuming the listener still resolves the beating.']
]
function study(){
 switches('modes',['Lecture','Research','Practice'],mode,i=>{mode=i;study()})
 $('lines').replaceChildren()
 lecture.forEach(([t,s],i)=>button($('lines'),'',()=>{line=i;study()},'entry'+(i===line?' on':'')).innerHTML='<b>'+t+'</b>'+s)
 const [t,s,n,q,a]=lecture[line]
 $('mode').textContent=['Linked note','Research question','Check your understanding'][mode]
 $('paper').innerHTML='<small>'+t+' · Example '+(line+1)+'</small>'+(mode===0?n:mode===1?q+'<p>Compare the ideal two-tone model with a recording of two tuning forks. Which assumptions are hardest to keep fixed?</p>':q+'<details><summary>Reveal answer</summary>'+a+'</details>')
}
function openMeal(x){$('region').value=x[1];$('recipeSearch').value='';cuisines();$('cuisine').value=x[2];kitchen();go('kitchen')}
function cuisines(){
 $('cuisine').replaceChildren(new Option('All cuisines'))
 meals.filter(x=>!$('region').selectedIndex||x[1]===$('region').value).forEach(x=>$('cuisine').add(new Option(x[2])))
 kitchen()
}
function kitchen(){
 const list=meals.filter(x=>(!$('region').selectedIndex||x[1]===$('region').value)&&(!$('cuisine').selectedIndex||x[2]===$('cuisine').value)&&x.slice(1,6).join(' ').toLowerCase().includes($('recipeSearch').value.trim().toLowerCase()))
 $('dishes').replaceChildren()
 const x=list[0]
 $('meal').innerHTML=x?'<article class="feature">'+photo(x[0],x[3])+'<div><small>'+x[2]+' · '+x[4]+' · Serves two</small><h2>'+x[3]+'</h2><p>'+x[6]+'</p><details '+(list.length===1?'open':'')+'><summary>Ingredients & method</summary><p>'+x[5]+'</p>'+link(x[7],'Recipe reference')+'</details></div></article>':'No matching dishes. Try a different cuisine or clear the search.'
 if(list.length>1)list.forEach(m=>{let b=document.createElement('article');$('dishes').append(b);feature(b,m,m[2]+' · '+m[4],m[6],'Recipe',()=>openMeal(m))})
}
$('region').onchange=cuisines;$('cuisine').onchange=$('recipeSearch').oninput=kitchen
let topic=0
function showStories(i){
 topic=i;switches('channels',['All','Study','Art','History','Watch'],i,j=>{ $('search').value='';showStories(j) })
 $('stories').replaceChildren()
 stories.forEach((x,j)=>{
 if(i&&i!==4&&j!==i-1||!x.slice(1,6).join(' ').toLowerCase().includes($('search').value.toLowerCase()))return
 const art=document.createElement('article');$('stories').append(art)
 feature(art,x,i===4?'Watch · Storyboard demo':x[1]+' · '+x[2],i===4?x[5]:x[4],'View on map',()=>{place(j);go('map')})
 art.insertAdjacentHTML('beforeend',i===4?'<p class="quiet">Sample cover only · Playback disabled</p>':'<details><summary>Field exercise</summary><p>'+x[5]+'</p>'+link(x[6],'Source')+'</details>')
 })
 if(!$('stories').children.length)$('stories').textContent='No matches in the sample edition.'
}
$('search').oninput=()=>showStories(topic)
picks();place(0);study();cuisines();showStories(0);route()
