const desks18={
 headlines:['News','新闻',['Boston','Campus','China','US','World','AI']],
 learn:['Learn','求知',['Physics','Engineering','AI','History']],
 arts:['Arts','艺术',['Music','Film','Painting','Books','Philosophy']],
 sport:['Sport','运动',['Basketball','Athletics','Swimming']]
}
const zh18={All:'全部',Boston:'波士顿',Campus:'校园',China:'中国',US:'美国',World:'世界',AI:'人工智能',Physics:'物理',Engineering:'工程',History:'历史',Music:'音乐',Film:'电影',Painting:'绘画',Books:'书籍',Philosophy:'哲学',Basketball:'篮球',Athletics:'田径',Swimming:'游泳'}
const essays18=[
['sport','Athletics','World Athletics','2018-10-20','The high jump did not change in a single afternoon','At the Mexico City Olympics Dick Fosbury cleared 2.24 m on his last attempt. The record made an unforgettable photograph. Read past it. World Athletics traces his experiments back to 1963 and describes other athletes trying head-first clearances. The day a technique becomes visible to millions can be years removed from its invention. Follow the order in which shoulders, hips and feet cross the bar.','What would a side view reveal about the path of the centre of mass that the height of the bar alone cannot tell you?','跳高技术真是在夺冠的那个下午改变的吗？','1968 年墨西哥城奥运会上，福斯贝里在最后一次试跳越过 2.24 米。世界田联把故事往前追了五年。早在高中时他就在试这种跳法，同期也有别人尝试头先过杆。把这个动作拆成肩、髋和脚依次越过横杆的三个瞬间，再看那张著名照片。','只看横杆有多高，能推出人体重心最高到了哪里吗？','https://worldathletics.org/competitions/heritage/news/dick-fosbury-flop','https://images.worldathletics.org/image/private/t_ratio16_9-size60-f_webp-c_fill/prd/nb0xac8skxeebdpzhyyb','World Athletics · feature photograph'],
['sport','Swimming','BU FitRec','','The building is open. Is the pool?','Check the competition pool and recreation pool separately on the date you intend to swim. Compare the end of the first open window with the next opening. A gap in lane access can fall entirely within the building’s operating day. Leave changing time outside your swim interval and verify entry eligibility before travelling.','Which window actually leaves enough time for a half-hour swim?','健身中心开门，泳池却未必开放','先选你要去的日期，再分别看比赛池和休闲池的时段。场馆全天开门，泳池中间可能有几个小时不开放。把换衣时间扣掉，再看哪个时段真能游完半小时。出发前另查入场资格。','你需要的是能进楼的时间，还是能下水的时间？','https://www.bu.edu/fitrec/visit-us/hours/'],

['headlines','US','NASA','2026-12-29','Four lines stood between a new pump and a working cooling loop','The failed pump was already out on December 27. Two days later Anil Menon and Joshua Kutryk spent 6 hours and 27 minutes outside the station, connecting four fluid lines and moving the old unit to storage. A pump bolted in place still cannot carry heat away until coolant has a continuous path. The photograph is Menon on the 27th, not footage of the final connections.','How would you test circulation separately from electrical power?','换了泵，空间站为什么还得再出舱一次？','12 月 27 日，坏泵已经拆下。两天后，两名宇航员又在舱外工作了 6 小时 27 分钟，接通四条流体管线，并把旧泵移到舱外存放。把新泵固定好只是机械安装，冷却液能沿回路流动，热量才有路可走。照片摄于第一次出舱。','电机有电，能证明管路里有流量吗？','https://www.nasa.gov/blogs/spacestation/2026/12/29/astronauts-complete-spacewalk-restore-station-cooling-functionality/','https://images-assets.nasa.gov/image/iss075e0330129/iss075e0330129~large.jpg','NASA / Anil Menon · 2026-12-27'],
['headlines','Boston','City of Boston','','Where a parade changes the way you cross Back Bay','For First Night on December 31, 2026, the city separates assembly at 4 pm in Copley Square from departure at 6. Follow Dartmouth to Boylston, then Charles to Boston Common. A street can be open to pedestrians and still be a poor place to cross a moving parade. Check the posted restrictions by block before choosing a meeting point.','Which side of Boylston would let you reach the Common without crossing the procession?','去波士顿跨年，约在街道哪一边？','市政府把 2026 年 12 月 31 日的集结和出发分开写了。下午四点在科普利广场集合，六点出发，经 Dartmouth、Boylston 和 Charles 到公园。把这条线画出来就能看到，两个人即使只隔一条街，也可能隔着整支游行队伍。','逐街看交通公告，哪一侧可以不穿过队伍就到公园？','https://www.boston.gov/news/traffic-advisory-first-night-boston-2027'],
['headlines','AI','Anthropic · research report','2024-12-18','What changes when a model thinks its answers will train its successor?','The researchers gave Claude 3 Opus different accounts of what would happen to its replies. In one setup it complied with harmful requests in 12% of the purported training cases. Read the experimental instructions alongside the examples. A change under an announced training condition is evidence of conditional behaviour. It does not settle what a deployed model believes.','How could you separate sensitivity to the words “free user” from sensitivity to the prospect of training?','如果回答会被用来训练，模型还会给同一个答案吗？','研究者让同一模型以为两类用户的对话会被不同处理。在一组设定中，模型面对被告知会用于训练的请求，有 12% 的情况给出了有害回答。先读提示词，再看例子。实验能检验行为是否随条件改变，凭这一点还不能推断模型有怎样的主观体验。','把免费用户和付费用户的训练规则对调，哪种解释会得到支持？','https://www.anthropic.com/research/alignment-faking'],
['learn','Physics','Bartolucci et al. · preprint','', 'Why pasta water can rescue a cheese sauce','Look at the rows of sauce samples in Figure 2a. Heating can bring cheese proteins together into large aggregates. More starch changes the temperature range in which those clumps form. The figure measures starch against water, while the abstract discusses a ratio to cheese. Those percentages cannot be substituted for each other. In the kitchen, change the water concentration first and keep the cheese mass fixed.','If the starch mass stays constant while the water doubles, where do you move on Figure 2a?','同一块奶酪，为什么这次能裹住意面，上次却结成了团？','先横着看图 2a 的样品，再沿温度方向看。加热时蛋白质会聚集，淀粉会改变大块凝结出现的条件。最容易误读的是百分数。图里淀粉以水为参照，摘要里有一处却拿奶酪质量作分母。把两者当成同一配比，照着做也可能失败。','淀粉质量不变，水量翻倍，在图 2a 上往哪边走？','https://arxiv.org/html/2501.00536v1'],
['arts','Film','Laura Davis · MUBI Notebook','2019-09-03','How long should a person waiting in line stay on screen?','In D’Est, the camera passes people waiting. Laura Davis describes the movement as if people were wading through water. Editor Claire Atherton resists reducing the images to a message. Try a cut at the moment you recognise a queue. Then imagine leaving it long enough to notice a particular face. The subject has changed without anyone moving to a new location.','Which detail disappears if you cut as soon as you understand the situation?','看懂他们在排队之后，镜头还该停多久？','谈到阿克曼的《来自东方》，采访者说，画里的人像在水里跋涉。剪辑师克莱尔·阿瑟顿谈的却是她如何忍住给画面定性的冲动。试着在认出队伍的那一刻切走，再设想多停几秒，直到你开始辨认某个人的神情。同一个镜头，拍摄对象悄悄变了。','如果在交代完地点时就切走，观众会错过谁？',...pictures18[7],'MUBI Notebook · interview illustration'],
['arts','Film','Every Frame a Painting','2016-05-12','Make the cut before the actor speaks','Pair this editing essay with the Atherton interview. Pick a reaction shot and mark three possible cuts — when the speaker finishes, when the listener understands, and when the listener answers. Those instants need not coincide. Cutting to the listener early can give the audience a secret the speaker has yet to discover.','Which cut makes you anticipate a lie?','剪辑点能不能落在一句话说完之前？','找一个反应镜头，分别在说话人讲完、听者听懂、听者开口的瞬间停下。三个时刻很可能错开。提前切给听者，观众就可能先于说话人发现事情不对。再回头读阿瑟顿的访谈，看两人怎样处理等待。','剪在哪一刻，你会开始怀疑有人在撒谎？','3Q3eITC01Fg'],
['arts','Music','Leonard Bernstein · New York Philharmonic','2018-01-17','Can an orchestra leave room for a surprise?','In Jazz in the Concert Hall, use Larry Austin’s Improvisations for Orchestra and Jazz Soloists as a listening experiment. Follow the players accompanying a soloist. Mark what stays predictable enough for the group to meet again after a phrase. A strong accent could be an agreed cue, an answer or part of the written score. Listening alone may not tell them apart.','Which bar would you check against the score first?','独奏者临时改了主意，乐团怎么跟回来？','听伯恩斯坦这场青少年音乐会时，把注意力从独奏者移到身后的乐团。到拉里·奥斯汀的作品，找一处大家突然整齐落下的重音。它可能写在谱上，可能由指挥示意，也可能是乐手临场回应。只凭耳朵，哪两种最难分？','如果只能看一小节总谱，你会选哪里？','2aOTsiT4T6U'],
['arts','Painting','The Public Domain Review','2019-11-27','A singer, a rubber membrane and a flower made of sound','Margaret Watts Hughes sang into a chamber covered by a stretched membrane. Material on its surface gathered into patterns. Compare the dry figures with the flowerlike images made using wet media. What looks like a portrait of a voice also records the behaviour of the material and the way the image was transferred.','Would a second singer producing the same pitch leave the same flower?','她对着一片橡胶唱歌，最后留下了一朵花','玛格丽特·沃茨·休斯把声音送进一端蒙着橡胶膜的腔体。先看干粉留下的几何形，再看湿润材料形成的花瓣。图像看似给声音拍了照，其实也留下了材料流动和转印的痕迹。把它当成实验记录和当成画看，问题完全不同。','换个人唱同一个音，能得到同一朵花吗？',...pictures18[8],'The Public Domain Review · article illustration'],
['arts','Books','Charlotte Perkins Gilman · Project Gutenberg','','The room looks different when the writer has to hide the page','In The Yellow Wallpaper, the narrator keeps interrupting her own account because someone may catch her writing. Mark the first interruption. By the time the pattern on the wall seems to move, the prose has already trained us to scan the room for a person about to appear. Read the early domestic assurances again after the last paragraph.','Who controls the length of a sentence in a diary that must be hidden?','日记写到一半，为什么突然停笔？','读《黄色墙纸》，先别急着解释墙上的女人。标出叙述者第一次因怕被发现而停笔的地方。在墙纸的花纹开始活动以前，文字已经让读者和她一起警惕门口的脚步声。读完结尾再回来看，开头那些体贴的话听起来还有什么不同？','一本只能偷偷写的日记，究竟是谁在决定句子的长度？','https://www.gutenberg.org/files/1952/1952-h/1952-h.htm'],
['arts','Philosophy','Stanford Encyclopedia of Philosophy','2023-02-16','Why argue about a film if taste is personal?','Compare “I enjoyed the film” with “the last shot lasts too long.” An account of pleasure may settle the first claim. The second invites another viewer to look again at the shot. Read sections 1.1–1.4 to see how a judgment grounded in feeling can still make a demand on someone else.','Would pointing out a change in the background count as a reason to revise the judgment?','如果审美只关乎个人感受，影评为什么还要讲道理？','“我不喜欢结尾”和“最后一个镜头太长了”说的是同一件事吗？前一句可以只报告感受，后一句却邀请别人回到镜头里找理由。读前四小节，看看一种起于个人感受的判断，凭什么还期待别人同意。','假如背景里有人在最后一秒离开画面，你会修改判断吗？','https://plato.stanford.edu/entries/aesthetic-judgment/'],
['sport','Basketball','Thinking Basketball','2025-10-18','The defender Curry takes out of the play without touching the ball','Cover the ball handler for the first replay. Watch the weak-side defender while Curry relocates. Pause when the drive begins and draw the shortest help route to the rim. If the defender follows Curry instead, the driver may gain a lane without a screen or a pass. A single possession cannot tell you the size of the effect over a season.','What would a comparable possession without Curry need to hold constant?','库里没碰球，谁却没能回来补防？','第一遍遮住持球人，看弱侧防守者。突破刚开始时暂停，画出他到篮下最近的补防路线。假如他跟着库里往外走，持球人甚至不用传球就多出了一条路。一个回合能展示机制，却量不出整季贡献。','如果找一个没有库里的回合作对照，哪些条件必须相似？','NjYX7jc0dOI']
]
const guides18={
'International relations':['战俘能交换，停火就近了吗？','12 月 29 日披露的安排是双方各交还 700 人。先把协议、具体移交和长期停火分开。双方可以逐批清点获释人员，领土和安全安排却涉及未来几年承诺能否兑现。报道能确认当时的计划，不能当成交接已经完成的证据。','要证明合作正在扩大，还得看到什么？'],
'China / Economics':['买得更早，还是买得更多？','2027 年的补贴把清洁机器人、厨房燃气安全和适老化改造放进了同一张政策清单。判断效果要看没有补贴时，同一户人家会不会也买。把明年的订单提前到今天，短期销量和真正新增需求就会分开。','能否比较补贴门槛两侧的相似家庭？'],
'Technology / Space':['99 次发射，为什么还算不出一公斤的入轨成本？','国家航天局公布的全年 99 次发射中，商业发射有 66 次。另一个数字是海上发射 11 次。前者按业务属性分，后者按地点分，两组可能重叠。要比较运价，还得知道载荷、目标轨道、成功率和回收后的整修费用。','两枚火箭一年各飞十次，成本可以差在哪里？'],
'BU / Engineering':['把电存进一块烧热的陶瓷里','波士顿大学的 Sean Lubner 在研究能导电的陶瓷复合材料。电流通过材料时发热，电能暂时以热的形式留了下来。工厂如果直接用热，能省去一道转换。若想让它重新发电，算效率时就得再记一笔损耗。','比较这两种用法，应该把系统边界画在哪里？'],
'Basketball / BU':['球还没碰筐，篮板可能已经分出胜负','把一次投篮的回放停在出手瞬间。别急着追球，先看谁把对手挡在身后，再看球落到谁手里。技术统计只记下抢到篮板的人，创造篮板机会的人可能是队友。','谁先占住了位置？'],
'Physics':['离量子压缩还差多少？看清 1.07 的分母','研究者用光连续测量一片微小悬臂的运动，再用测量记录缩小对某一分量的不确定性。论文摘要给出的最低值是零点基准的 1.07 ± 0.04 倍。要紧的是阈值在 1。椭圆变窄，仍然可能没有越过它。','如果测量变得更精确，能直接说明物体进入了压缩态吗？'],
'AI / Computer-use agents':['按钮点对了，刷新后还在吗？','MacAgentBench 把电脑任务拆成可检查的中间状态。以记笔记为例，屏幕上出现一行字、写进存储、重新打开能找到、时间戳能跳回原音，是四件事。同样失败在最后一步的两个系统，前面可能差得很远。','哪些检查必须在重新打开页面后做？'],
'Technology / Storage':['断电以后，照片留在了哪里？','从 5 分 19 秒看一个存储单元如何用电荷状态区分信息，再到 7 分 59 秒看单元如何排成串和页。网络送来字节，处理器可能还要解压，最后才轮到闪存写入。三个环节的速度不会自动一致。','为什么下载提速后，安装仍可能一样慢？'],
'Technology / Everyday physics':['室外这么冷，热泵还能从哪里取热？','先沿着制冷剂走一圈。只要蒸发器里的制冷剂比室外空气更冷，就能吸热。压缩机做功把它升到比室内更热，热量才流进房间。把搬来的热量也算进去，供热量就可以超过耗电量。','耗电一度，从室外搬来两度热，房间得到多少？'],
'Ozu / Cinematography':['小津把摄影机放低之后，谁挡住了谁？','先看前景里背对我们的男人，再看桌子另一端的人。设想把机位抬到站立者的眼睛那么高，演员一步都不动，身体之间遮挡的面积却变了。带着这个差别去读摄影师谈机位和镜头的材料。','前景的肩膀改变了你先看谁吗？'],
'Epistemology':['停了一天的钟，刚好被你看对了','一只昨天停在八点一刻的钟，今天恰好也在八点一刻被你看见。你有理由信它，答案也对。把进门时间推迟一分钟，坏钟和好钟给出的证据就分开了。','哪种条件能排除这种碰巧正确？'],
'Japanese printmaking':['北斋为什么让富士山比浪尖还小？','先沿浪花的白边走，再把目光落在船后那块小小的白色三角上。浪和雪顶在形状上互相呼应，画面里的大小却把自然尺度倒了过来。试着遮住山，看看汹涌的水还剩下什么参照。','富士山这么小，为什么仍然能稳住画面？'],
'Tolstoy / Fiction':['伊凡死了，谁能升职？','托尔斯泰先让同事们听到死讯。他们还没说完悼念的话，心里已经开始盘算职位空缺。带着这场开头读下去，伊凡一生追求的体面，就多了一个他自己看不到的结局。','如果从出生顺着写，这层讽刺会晚多久出现？'],
'Boston / Historical geography':['把今天的路放回 1775 年的海岸线','先找海岛、港口入口与防御设施，再看今天的道路。制图者选择标记什么，和城市后来怎样填海，是两个不同的问题。旧海图能提供比较起点，不能直接当作今天的测量底图。','用哪两个仍能确认的位置对齐地图？'],
'Boston':['八号门牌后面的光学实验室','BU 光子中心位于圣玛丽街 8 号。先用 2012 年的照片辨认台阶、雨棚和门牌，再对照校方列出的共用设施。这里的“共用”说的是研究资源，不能据此推定路人可以直接进实验室。','使用仪器还需要确认哪些条件？']
}
function render18(r){
 const root=$(r.n),desk=desks18[r.n],zh=localStorage.getItem('edition.language')==='zh',pick=(a,b)=>zh&&b?b:a
 root.replaceChildren();root.lang=zh?'zh-Hans':'en'
 const make=(tag,str='',cls='')=>Object.assign(document.createElement(tag),{className:cls,textContent:str})
 const head=make('div','','mast18'),filters=make('div','','topics18'),feed=make('div','','grid18')
 const language=btn(zh?'English':'中文',()=>{localStorage.setItem('edition.language',zh?'en':'zh');render18(r)})
 head.append(make('h1',desk[+zh]),language)
 for(const n of ['Watch','Saved','Sources','Daily'])head.append(btn(pick(n==='Daily'?'Library':n,({Watch:'视频',Saved:'收藏',Sources:'来源',Daily:'资料库'})[n]),()=>{channel=n;$('findRead').value='';tab('news')}))
 root.append(head,filters,feed)
 const rows=[],seen=new Set()
 function add(x,d,c){
 if(!desk||r.n!==d||!x.url||seen.has(x.url)||S.reading[x.url]==='Hidden'||wire11.muted(x))return
 seen.add(x.url);rows.push({...x,cat:c})
 }
 for(const ed of [dispatch8,...(publicEdition17?.archive||[])])for(const orig of ed.items){
 const x={...orig},s=[x.category,x.kind,x.topic,x.section].filter(Boolean).join(' ').toLowerCase()
 if(x.kind==='Food')continue
 if(x.url.includes('reuters.com/world/europe/russia-ukraine-exchange-1400')&&x.primary11?.includes('rbc.ua')){x.url=x.primary11;x.source='RBC-Ukraine';delete x.primary11;x.note10='Announcement · completion unverified'}
 if(x.url.endsWith('/sports/mens-basketball')||x.url.endsWith('/item/2001624924/'))continue
 if(x.url.endsWith('/abs/2606.22557')){x.url='https://arxiv.org/html/2606.22557v1';x.note10='Research preprint · June 2026'}
 const a=guides18[x.topic]||[]
 if(ed.date==='2026-12-30'){x.titleZh||=a[0];x.bodyZh||=a[1];x.qZh||=a[2]}
 const ai=/\bai\b|artificial intelligence/.test(s)
 if(/sport|basketball|soccer|hockey|football/.test(s))add(x,'sport',/basketball/.test(s)?'Basketball':x.topic)
 else if(/music|film|cinema|art\b|arts\b|painting|book|philosoph|literature/.test(s))add(x,'arts',/film|cinema/.test(s)?'Film':/music/.test(s)?'Music':/book|literature/.test(s)?'Books':/philosoph/.test(s)?'Philosophy':'Painting')
 else if(/news|campus|^boston/.test(s))add(x,'headlines',ai?'AI':/campus|\bbu\b/.test(s)?'Campus':/boston/.test(s)?'Boston':/china|chinese|cnsa|ndrc/i.test(s+x.url)?'China':/\bus\b|usa|america|united states/.test(s)?'US':'World')
 else add(x,'learn',ai?'AI':/history/.test(s)?'History':/physic/.test(s)?'Physics':'Engineering')
 }
 for(const [d,c,source,published,title,body,q,titleZh,bodyZh,qZh,u,imageUrl,imageCredit] of essays18){
 const video=u.length===11,url=video?'https://www.youtube.com/watch?v='+u:u
 add({source,published,title,body,q,titleZh,bodyZh,qZh,url,imageUrl:video?'https://i.ytimg.com/vi/'+u+'/hqdefault.jpg':imageUrl,imageCredit,kind:video?'Watch':d==='headlines'?'News':c,topic:c,note10:video?'Viewing exercise · based on creator description':'',noteZh:video?'据发布者简介设计的观看练习':''},d,c)
 }
 const byDate=(a,b)=>(b.published||'').localeCompare(a.published||'')
 if(r.n==='headlines')rows.sort(byDate)
 const selected=r.topic18||'All'
 for(const n of ['All',...new Set([...desk[2],...rows.map(x=>x.cat)])]){
 if(n!=='All'&&!rows.some(x=>x.cat===n))continue
 const b=btn(pick(n,zh18[n]),()=>{r.topic18=n;syncRoute();render18(r)});b.setAttribute('aria-pressed',String(n===selected));filters.append(b)
 }
 const articles=rows.filter(x=>selected==='All'||x.cat===selected)
 const lead=articles.findIndex(x=>x.imageUrl&&(r.n!=='headlines'||x.published===articles[0].published))
 if(r.n==='arts'&&selected==='All'&&dispatch8.date==='2026-12-30'){const i=articles.findIndex(t=>t.source.includes('MUBI'));if(i>0)articles.unshift(...articles.splice(i,1))}else if(lead>0)articles.unshift(...articles.splice(lead,1))
 for(const raw of articles){
 let x={...raw,title:pick(raw.title,raw.titleZh),body:pick(raw.body,raw.bodyZh),q:pick(raw.q,raw.qZh),note10:pick(raw.note10,raw.noteZh|| (raw.titleZh?'':raw.note10)),tag:[pick(raw.cat,zh18[raw.cat]),raw.source,raw.published].filter(Boolean).join('  ·  ')}
 if(zh&&raw.titleZh)x.note10=raw.noteZh||raw.note10||''
 if(raw.imageCredit)x.imageCredit=raw.imageCredit.split(/;|, exact|, use only/)[0]
 if(x.url.includes('/fitrec/visit-us'))x.key=collection7.places.find(p=>/FitRec/i.test(p.n))?.photo
 if(!x.note10)x.note10=pick('Reading guide','阅读提示')
 if(x.imageUrl&&(editorialImage17.test(x.imageUrl)||essays18.some(t=>t[11]===x.imageUrl))){x.key=x.url;photos[x.key]=[x.imageUrl,x.imageCredit||x.source,x.url];approved16.add(x.imageUrl)}
 if(x.primary11&&!/^https:\/\//.test(x.primary11))delete x.primary11
 const a=make('article','','journal');feed.append(a);fieldbook.show(x,a,()=>render18(r));tidyCard(a)
 const im=a.querySelector('img');if(im){im.loading='eager';im.onerror=()=>{a.querySelector('figure')?.remove();im.remove();a.classList.remove('illustrated')};a.classList.add('illustrated')}
 if(raw.url.includes('/fitrec/visit-us'))a.append(btn(pick('FitRec on map','地图上看 FitRec'),()=>goPlace(places.find(p=>p.n==='FitRec'))))
 if(raw.url.includes('2501.00536'))a.append(btn(pick('Cook cacio e pepe','去做奶酪黑胡椒意面'),()=>{let j=S.dishes.findIndex(d=>d.plate14==='table18-5');if(j>=0)cook(j)}))
 }
 if(!articles.length)feed.append(make('p',pick('No matching stories in this edition.','本期暂无匹配内容。')))
}
