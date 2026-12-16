'use strict'
const $ = s=>document.querySelector(s), dialog=$('dialog')
const paths={
 home:'M3 10 12 3l9 7v9q0 2-2 2h-5v-7h-4v7H5q-2 0-2-2Z',
 chart:'M3 20h18M5 16v-5m7 5V4m7 12V8',
 book:'M12 6Q7 3 2 5v14q6-2 10 1 4-3 10-1V5q-5-2-10 1v14',
 chat:'M5 18Q1 15 3 8Q5 3 12 3q9 0 9 9t-12 8l-6 1Zm3-7v2m4-5v8m4-6v4',
 bell:'M3 18q2-2 2-7 0-8 7-8t7 8q0 5 2 7ZM10 21q2 2 4 0M12 2v1',
 settings:'M4 7h9m4 0h3M4 17h3m4 0h9M17 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M7 17a2 2 0 1 1 4 0 2 2 0 1 1-4 0',
 date:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4M8 14h1m3 0h1m3 0h1m-9 3h1m3 0h1',
 flame:'M12 22C5 22 1 15 8 8q0 4 2 4 4-4 2-10 11 8 7 16-2 4-7 4Z',
 plus:'M12 5v14M5 12h14',x:'M6 6l12 12M6 18 18 6',
 meal:'M2 11h20q-1 8-10 8T2 11ZM8 21h8M5 11q-1-5 5-5 4 0 4 5M8 6Q7 1 3 3q-1 3 3 5M13 8l6-6m-3 9 6-6',
 run:'M3 15Q9 13 11 4l5 4q-1 4 4 3l2 6q0 3-3 3H4q-3 0-2-4ZM3 17h18M9 10l3 2m-5 0 3 2',
 weight:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM7 8q5-4 10 0l-2 4H9ZM12 12l1-3',
 drop:'M12 2Q4 12 4 15a8 7 0 1 0 16 0Q20 12 12 2ZM8 15q0 2 2 3',
 phone:'M5 3h3l2 5-2 3q2 4 6 5l2-2 5 2v3q0 3-4 2Q5 18 3 7q-1-4 2-4Z',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
 sun:'M8 14a4 4 0 1 1 8 0M3 15h18M6 19h12M12 3v3M4 7l2 2m14-2-2 2',
 noon:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
 cup:'M4 7h13v7q0 5-6 5h-1q-6 0-6-5ZM17 8q8 0 2 6h-2M8 2v2m5-2v2',
 mic:'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 11q0 7 7 7t7-7M12 18v4',
 prev:'M15 5l-7 7 7 7', next:'M9 5l7 7-7 7',edit:'M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4',
 refresh:'M4 10a8 8 0 0 1 14-3l2 3m0-6v6h-6M20 14a8 8 0 0 1-14 3l-2-3m0 6v-6h6',
}
function ic(k,n=21){return `<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`}
const pad=n=>String(n).padStart(2,'0'), key=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-'),today=()=>key(new Date()),date=s=>new Date(s+'T12:00:00')
function shift(s,n){let d=date(s);d.setDate(d.getDate()+n);return key(d)}
const fmt=s=>date(s).toLocaleDateString('zh-CN',{month:'long',day:'numeric'}),round=n=>Math.round(n*10)/10
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pages=['今日','趋势','食谱','陪练'], mealNames=['早餐','午餐','晚餐','加餐'], kinds=['饮食','运动','体重','经期'], fields=['热量','蛋白质','脂肪','碳水'], colors=['#30a87b','#f6a054','#ad8ae8','#55accf']
const recipes=[
 ['香煎鸡胸糙米饭',1,20,464,41,12,48,'鸡胸肉 150g、熟糙米饭 150g、西兰花 100g、胡萝卜与小番茄各 50g、油 5g','鸡胸切薄片，用黑胡椒腌一下。|西兰花和胡萝卜焯熟。|平底锅刷油，将鸡胸两面煎至熟透，配糙米饭和蔬菜。'],
 ['柠香三文鱼配土豆',2,30,485,32,23,37,'三文鱼 130g、土豆 180g、芦笋 100g、油 5g、柠檬两片','土豆切块拌油，200℃ 烤至金黄熟软。|芦笋焯熟，鱼排两面煎至熟透。|装盘，挤上柠檬汁。'],
 ['莓果燕麦酸奶碗',0,5,335,22,7,46,'原味希腊酸奶 170g、即食燕麦 40g、蓝莓与草莓各 50g','将燕麦和酸奶拌匀，静置几分钟。|洗净水果，草莓切半，和蓝莓一起铺在酸奶上。'],
 ['牛油果鸡蛋吐司',0,10,409,21,21,34,'全麦吐司 60g、鸡蛋 2 个、牛油果 60g、油 3g','吐司烤至微脆，铺上牛油果片。|平底锅刷油，把鸡蛋煎熟后放上吐司，撒上胡椒。'],
 ['彩椒虾仁藜麦碗',1,15,412,37,10,44,'虾仁 120g、熟藜麦 150g、彩椒 100g、玉米粒 50g、油 5g','彩椒切丁，玉米粒煮熟。|热锅加油，将虾仁炒熟，放入彩椒和玉米粒翻炒。|铺在热藜麦上，按口味调味。'],
 ['番茄豆腐盖饭',2,15,432,23,15,51,'北豆腐 180g、番茄 200g、熟米饭 140g、油 5g、葱花少许','番茄和豆腐切块。|锅中加油，将番茄炒出汁，加入豆腐和少量水。|焖至熟透收汁，盖在米饭上，撒葱花。']
]
const names=['快走','散步','慢跑','休闲骑行','力量训练','瑜伽','其他'], mets=[4.8,3,7.5,4,3.5,2.3,0]
let day=today(),tab=0,filter=-1,offset=0,metric=0,span=7,db={days:{},periods:[],goals:[]},timer
const LOCAL='qingban-diary-v1'
try{const raw=localStorage.getItem(LOCAL);if(raw)db=readDiary(raw)}catch{setTimeout(()=>toast('浏览器存储不可用，请检查隐私设置'),200)}
const entry=s=>db.days[s]||{foods:[],runs:[]},period=s=>db.periods.find(p=>p.start<=s&&(!p.end||s<=p.end))
const recent=s=>Object.keys(db.days).filter(t=>t<=s&&entry(t).kg).sort().at(-1)
function summary(s){
 const a=entry(s),sum=(list,f)=>round(list.reduce((v,i)=>v+f(i),0))
 return {...a,n:fields.map((_,i)=>sum(a.foods,f=>f.n[i])),mins:sum(a.runs,r=>r.time),burn:sum(a.runs,r=>r.burn)}
}
function toast(t){if(dialog.open){let error=$('dialog .error');if(!error){error=document.createElement('p');error.className='error';error.setAttribute('role','alert');($('dialog .foot')||dialog).prepend(error)}error.textContent=t;error.scrollIntoView({block:'nearest'});return}$('aside').textContent=t;$('aside').className='show';clearTimeout(timer);timer=setTimeout(()=>$('aside').className='',3100)}
function save(t='记录已保存'){
 let message=t
 try{localStorage.setItem(LOCAL,JSON.stringify(db))}catch{message='存储失败，记录仅在本页临时可用'}
 dialog.close();render();toast(message)
}
function iconBtn(k,act,title){return `<button class="icon" data-act="${act}" aria-label="${title}" title="${title}">${ic(k)}</button>`}
function photo(i){return `<div class="photo" style="background-position:${i%2*100}% ${Math.floor(i/2)*50}%"></div>`}
const pick=()=>`<button class="pick" data-act="date">${ic('date',18)} ${fmt(day)} · 周${'日一二三四五六'[date(day).getDay()]}</button>`
function render(){
 $('nav').innerHTML=pages.map((t,i)=>`<button data-go="${i}" class="${tab===i?'active':''}">${ic(['home','chart','book','chat'][i])}${t}</button>`).join('')
 $('.actions').innerHTML=iconBtn('bell','alarm','打卡提醒')+iconBtn('settings','prefs','目标与数据')
 $('main').innerHTML=[dashboard,trend,menu,coach][tab]()
 if(tab===3)showMessages()
}
function title(t,extra=pick()){return `<div class="row title"><h1>${t}</h1>${extra}</div>`}
function section(t,b=''){return `<div class="row section"><h2>${t}</h2>${b}</div>`}
function dashboard(){
 const a=summary(day),p=period(day),now=day===today(),goal=db.goals[0],pct=goal?Math.min(100,100*a.n[0]/goal):0
 const info=[a.foods.length+' 条记录',a.mins+' 分钟',a.kg?a.kg+' kg':'未记录',p?'第 '+(1+Math.round((date(day)-date(p.start))/86400000))+' 天':'未标记']
 const list=[[0,1,2],[3,4,5],[2,4,1]][offset]
 return title(now?'今日概览':'当日概览',`<div class="row dates">${now?'':'<button data-act="today" class="link">回到今天</button>'}${iconBtn('prev','prev','前一天')}${pick()}${now?'':iconBtn('next','next','后一天')}</div>`)+`
 <div class="grid top">
 <section class="panel nutrition">${section('营养摄入',`<button class="link" data-act="prefs">${ic('edit',15)} ${db.goals.some(Boolean)?'调整目标':'设置目标'}</button>`)}
 <div class="nutri">
 <div class="circle"><svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="62" stroke="#e4f3ec"/><circle cx="70" cy="70" r="62" stroke="#2da476" pathLength="100" stroke-dasharray="${pct} 100" stroke-linecap="round" transform="rotate(-90 70 70)"/></svg>
 <div>${ic('flame',25)}<strong>${a.n[0]}</strong><small>${goal?'/ '+goal+' ':''}千卡</small></div></div>
 <div class="bars">${[1,2,3].map(i=>`<div style="--c:${colors[i]}"><div class="row"><span><i></i>${fields[i]}</span><span><b>${a.n[i]}</b>${db.goals[i]?' / '+db.goals[i]:''} g</span></div><div class="track"><div style="width:${db.goals[i]?Math.min(100,100*a.n[i]/db.goals[i]):0}%"></div></div></div>`).join('')}</div></div>
 </section>
 <section class="panel peach">
 <div class="peachcopy"><div class="tag">${ic('chat',17)} 专属陪练</div><h2>嗨，我是小桃！</h2><p>${p?'今天按自己的节奏来吧。':a.runs.length?'运动辛苦了，一起复盘吧。':a.foods.length?'这顿吃得怎么样？':'今天想先做点什么？'}</p>
 ${doubaoLink()}</div>
 <img src="./peach.png" alt="戴耳机的小桃"><span class="star">✦</span></section>
 </div>
 <div class="shortcuts">${kinds.map((t,i)=>`<button class="panel quick c${i}" data-act="add${i}"><span class="tile">${ic(['meal','run','weight','drop'][i],27)}</span><span><b>记${t}</b><small>${info[i]}</small></span>${ic('plus',19)}</button>`).join('')}</div>
 <div class="grid bottom"><div>
 <section class="panel">${section('饮食记录',`<small>共 ${a.n[0]} 千卡</small>`)}
 ${mealNames.map((t,i)=>`<div class="foodrow"><div class="row"><span class="label">${ic(['sun','noon','moon','cup'][i])}${t}</span><span class="row"><small>${a.foods.some(f=>f.type===i)?round(a.foods.reduce((x,f)=>x+(f.type===i?f.n[0]:0),0))+' 千卡':'未记录'}</small><button class="plus" data-act="meal${i}" aria-label="添加${t}">${ic('plus',18)}</button></span></div>
 ${a.foods.map((f,j)=>f.type===i?logLine('food'+j,f.name,f.n[0]+' 千卡'):'').join('')}</div>`).join('')}</section>
 <section class="panel exercise">${section('运动记录',`<button class="link" data-act="help">什么是减脂运动？</button>`)}
 <div class="row"><span class="label">${ic('run')} ${a.mins} 分钟</span><span class="row"><small>消耗 ${a.burn} 千卡</small><button class="plus" data-act="add1" aria-label="添加运动">${ic('plus',18)}</button></span></div>
 ${a.runs.map((r,j)=>logLine('run'+j,r.name+' · '+r.time+' 分钟',(r.auto?'约 ':'')+r.burn+' 千卡')).join('')}</section>
 </div><section class="panel suggest">${section('推荐食谱',`<button class="link" data-act="refresh">${ic('refresh',16)} 换一组</button>`)}
 ${list.slice(0,3).map(i=>recipeCard(i,true)).join('')}<button class="soft" data-go="2">查看全部食谱</button></section></div>`
}
function logLine(act,t,info){return `<button class="logline row" data-act="${act}"><span>${esc(t)}</span><small>${info} ${ic('edit',15)}</small></button>`}
function recipeCard(i,mini=false){
 const [t,,time,kcal,protein]=recipes[i]
 return `<button class="${mini?'mini':'panel dish'}" data-act="recipe${i}">${photo(i)}<div><b>${t}</b><small>${ic('flame',16)}${kcal} 千卡　${ic('time',15)}${time} 分钟</small>${mini?'':`<span class="pill">蛋白质 ${protein} g</span>`}</div></button>`
}
function menu(){return title('减脂食谱')+`<div class="tabs">${['全部',...mealNames.slice(0,3)].map((t,i)=>`<button class="${filter===i-1?'active':''}" data-act="filter${i}">${t}</button>`).join('')}</div><div class="dishes">${recipes.map((r,i)=>filter===-1||r[1]===filter?recipeCard(i):'').join('')}</div><p>营养值为每份估算，实际会随食材和烹调方式变化。</p>`}
function modal(t,html){
 dialog.innerHTML=section(t,iconBtn('x','close','关闭'))+html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function form(t,content,submit,del,label='保存记录'){
 modal(t,`<form>${content}<div class="foot">${del?'<button type="button" class="delete">删除</button>':''}<button class="primary">${label}</button></div></form>`)
 $('dialog form').onsubmit=e=>{e.preventDefault();submit(Object.fromEntries(new FormData(e.currentTarget)))}
 if(del)$('.delete').onclick=()=>{if(confirm('确定删除这条记录吗？')){del();save('记录已删除')}}
}
const num=(k,t,v='',min=0,max=9999,step=0.1,required=true)=>`<label>${t}<input name="${k}" type="number" inputmode="${step===1?'numeric':'decimal'}" min="${min}" max="${max}" step="${step}" value="${v??''}" ${required?'required':''} placeholder="${required?'请输入':'选填'}"></label>`
const select=(k,t,choices,v)=>`<label>${t}<select name="${k}">${choices.map((x,i)=>`<option value="${i}" ${v==i?'selected':''}>${x}</option>`).join('')}</select></label>`
const dateField=(name,t,v,req=true)=>`<label>${t}<input type="date" name="${name}" min="1900-01-01" max="${today()}" value="${v||''}" ${req?'required':''}></label>`
const heading=t=>t+' · '+fmt(day)
function writeEntry(data){db.days[day]=data;save()}
function meal(type=1,j=-1,recipe){
 const a=entry(day),f=a.foods[j],n=f?.n||recipe?.slice(3,7)||[],name=f?.name||recipe?.[0]||''
 form(heading(f?'编辑饮食':'记饮食'),select('type','餐次',mealNames,f?.type??type)+`
 <label>食物或餐点<input name="name" required maxlength="50" placeholder="例如 鸡胸肉沙拉" value="${esc(name)}"></label>
 ${recipe?num('qty','份数',1,0.1,20):''}
 <div class="pair">${fields.map((t,i)=>num('n'+i,t+(i?' (g)':' (千卡)'),n[i],0,50000,0.1,i===0)).join('')}</div>
 <p>${recipe?'调整份数会按比例更新营养估值。':'可按餐录入总量。未填的营养素按 0 计。'}</p>`,data=>{
 if(!data.name.trim())return toast('请填写食物名称')
 a.foods[j<0?a.foods.length:j]={type:+data.type,name:data.name.trim()+(recipe?' × '+data.qty+' 份':''),n:fields.map((_,i)=>+data['n'+i])};writeEntry(a)
 },f?()=>a.foods.splice(j,1):null)
 if(recipe)$('[name=qty]').oninput=e=>n.forEach((x,i)=>$('[name=n'+i+']').value=round(x*e.target.value))
}
function workout(j=-1){
 const a=entry(day),r=a.runs[j],kg=entry(recent(day)).kg
 form(heading(r?'编辑运动':'记运动'),select('type','运动项目',names,r?.type||0)+`
 <label id="other">项目名称<input name="other" maxlength="30" value="${esc(r?.type===6?r.name:'')}"></label>`+
 num('time','时长（分钟）',r?.time||30,1,1440,1)+num('burn','运动消耗（千卡）',r?.auto?'':r?.burn,0,50000,0.1,false)+
 '<p id="estimate"></p><p>可直接填写设备数据。估算参考成人 MET 值，含运动期间的静息消耗，实际因人和强度而异。</p>',d=>{
 let auto=d.burn==='',burn=auto?estimate():+d.burn
 if(auto&&!burn)return toast('请填写消耗，或先记录体重并选择常见运动')
 if(d.type==='6'&&!d.other.trim())return toast('请填写运动名称')
 a.runs[j<0?a.runs.length:j]={name:d.type==='6'?d.other.trim():names[d.type],type:+d.type,time:+d.time,burn,auto};writeEntry(a)
 },r?()=>a.runs.splice(j,1):null)
 const el=$('form').elements,estimate=()=>Math.round(mets[el.type.value]*kg*el.time.value/60)
 function update(){
 $('#other').hidden=el.type.value!=='6'
 $('#estimate').textContent=estimate()?'留空则按 '+kg+' kg 估算为 '+estimate()+' 千卡。':kg?'请填写本次消耗。':'还没有体重记录，请直接填写消耗。'
 }
 $('form').oninput=update;update()
}
function weight(){
 const a=entry(day)
 form(heading('记体重'),num('kg','体重（kg）',a.kg,1,700,0.01),d=>{a.kg=+d.kg;writeEntry(a)},a.kg?()=>delete a.kg:null)
}
function cycle(j=db.periods.indexOf(period(day))){
 const p=db.periods[j]
 form(p?'编辑经期':'记经期',dateField('start','开始日期',p?.start||day)+dateField('end','结束日期（进行中可留空）',p?.end,false)+
 (db.periods.length?'<h3>经期记录</h3>'+db.periods.map((x,i)=>`<button class="soft" type="button" data-act="cycle${i}">${x.start} 至 ${x.end||'今天 · 进行中'}</button>`).join(''):''),d=>{
 if(d.end&&d.start>d.end)return toast('结束日期不能早于开始日期')
 if(db.periods.some((x,i)=>i!==j&&x.start<=(d.end||today())&&d.start<=(x.end||today())))return toast('日期重叠，请先调整已有记录')
 db.periods[j<0?db.periods.length:j]={start:d.start,end:d.end};db.periods.sort((a,b)=>b.start.localeCompare(a.start));save()
 },p?()=>db.periods.splice(j,1):null)
}
function recipeView(i){
 const [name,m,time,kcal,protein,fat,carb,ingredients,steps]=recipes[i]
 modal(name,`${photo(i)}<p>${mealNames[m]} · ${time} 分钟 · 每份约 ${kcal} 千卡</p>
 <b>蛋白质 ${protein} g　脂肪 ${fat} g　碳水 ${carb} g</b><h3>一人份食材</h3><p>${ingredients}</p><h3>做法</h3><ol>${steps.split('|').map(t=>'<li>'+t+'</li>').join('')}</ol><button class="primary wide" data-act="eat${i}">记入 ${fmt(day)} 的饮食</button>`)
}
function prefs(){
 form('每日目标与数据',`<p>可按个人计划填写目标，留空只记录数值。</p><div class="pair">${fields.map((t,i)=>num('n'+i,t+(i?' (g)':' (千卡)'),db.goals[i]||'',0.1,50000,0.1,false)).join('')}</div>
 <h3>本机数据</h3><p>无需账号，记录只保存在本机当前浏览器。换设备、换网址或清理缓存前，请先导出备份并妥善保管。</p>
 <button type="button" class="soft" data-act="export">导出全部记录（JSON）</button>
 <button type="button" class="soft" data-act="restore">导入轻伴备份</button><input type="file" id="backup" accept=".json,application/json" hidden>`,d=>{db.goals=fields.map((_,i)=>+d['n'+i]);save('目标已更新')},null,'保存目标')
}
function download(content,name,mime){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:mime}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function alarm(){
 form('每日打卡提醒',`<label>每天提醒时间<input name="at" type="time" value="${db.at||'20:30'}" required></label><p>下载后请导入系统日历并允许日历通知。提醒每天重复，修改或取消已导入的提醒请在日历中操作。</p>`,d=>{
 db.at=d.at
 const stamp=new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z',dt=today().replaceAll('-','')+'T'+d.at.replace(':','')+'00'
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Qingban//Daily//ZH','BEGIN:VEVENT','UID:daily-'+d.at.replace(':','')+'@qingban.local','DTSTAMP:'+stamp,'DTSTART:'+dt,'DURATION:PT10M','RRULE:FREQ=DAILY','SUMMARY:轻伴 · 今天过得怎么样？','DESCRIPTION:和小桃聊聊今天的饮食和运动。',...(/^https?:$/.test(location.protocol)?['URL:'+new URL('./',location.href).href]:[]),'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:轻伴打卡','END:VALARM','END:VEVENT','END:VCALENDAR','']
 download(lines.join('\r\n'),'轻伴每日提醒.ics','text/calendar;charset=utf-8');save('请在日历中确认导入')
 },null,'下载日历提醒')
}
function trend(){
 const labels=['体重','摄入','消耗','蛋白质','脂肪','碳水'],unit=['kg','千卡','千卡','g','g','g'][metric]
 const days=Array.from({length:span},(_,i)=>shift(day,i+1-span))
 const values=days.map(s=>{let a=summary(s);return [a.kg,a.foods.length?a.n[0]:null,a.runs.length?a.burn:null,...a.n.slice(1).map(x=>a.foods.length?x:null)][metric]})
 const set=values.filter(x=>x!=null),max=Math.max(...set),min=Math.min(...set)
 const dots=values.flatMap((v,i)=>v==null?[]:[[18+i*564/(span-1),max===min?78:130-108*(v-min)/(max-min)]])
 return title('记录趋势')+`<section class="panel"><div class="row">${select('metric','查看指标',labels,metric)}<div class="tabs">${[7,30].map(n=>`<button class="${span===n?'active':''}" data-act="span${n}">${n} 天</button>`).join('')}</div></div>
 <h3>${set.length?'记录日均值　'+round(set.reduce((a,b)=>a+b,0)/set.length)+' '+unit:'还没有'+labels[metric]+'记录'}</h3>
 ${set.length?`<svg class="plot" viewBox="0 0 600 150"><path stroke="#e8eeea" d="M0 22H600M0 76H600M0 130H600"/><polyline points="${dots.join(' ')}" fill="none" stroke="#26a87a" stroke-width="3"/>${dots.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#26a87a" stroke="white"/>`).join('')}</svg><div class="row"><small>${fmt(days[0])}</small><small>${fmt(day)}</small></div><p>最高 ${max} ${unit}　最低 ${min} ${unit}　·　只统计有记录的日期</p>`:'<p>点击下方日期，可以补记当天的数据。</p>'}</section>
 <section class="panel">${section('每日明细','<button class="link" data-act="add3">经期记录</button>')}${days.map((s,i)=>`<button class="logline row" data-act="day${i}"><span>${fmt(s)} ${period(s)?'<span class="pink">经期</span>':''}</span><b>${values[i]??'—'} ${unit}</b></button>`).reverse().join('')}</section>`
}
document.addEventListener('change',e=>{if(e.target.name==='metric'){metric=+e.target.value;render()}})
function goto(i){dialog.close();tab=i;render();window.scrollTo(0,0)}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.go!==undefined){if(+b.dataset.go===0)day=today();return goto(+b.dataset.go)}
 const k=b.dataset.act;if(!k)return
 const [,name,v]=k.match(/^([a-z]+)(\d*)$/),i=+v
 const actions={close:()=>dialog.close(),date:()=>form('查看日记',dateField('date','日期',day),d=>{day=d.date;dialog.close();render()},null,'查看'),
 today:()=>{day=today();render()},prev:()=>{day=shift(day,-1);render()},next:()=>{if(day<today())day=shift(day,1);render()},
 add:()=>[()=>meal([10,15,24].findIndex(h=>new Date().getHours()<h)),()=>workout(),weight,()=>cycle()][i](),
 meal:()=>meal(i),food:()=>meal(null,i),run:()=>workout(i),cycle:()=>cycle(i),recipe:()=>recipeView(i),eat:()=>meal(recipes[i][1],-1,recipes[i]),
 prefs,alarm,restore:()=>$('#backup').click(),export:()=>download(JSON.stringify(db,null,2),'轻伴-'+today()+'.json','application/json'),
 filter:()=>{filter=i-1;render()},refresh:()=>{offset=(offset+1)%3;render()},span:()=>{span=i;render()},day:()=>{day=shift(day,i+1-span);goto(0)},
 help:()=>modal('什么是减脂运动？','<p>快走、骑车、游泳、力量训练等都可以成为减脂计划的一部分。运动能增加能量消耗，长期体脂变化还取决于整体饮食和日常活动。</p><p>可以先选喜欢、能坚持的活动，比如在感觉舒适时散步 10 分钟。身体不适时先休息。</p><p>运动消耗只是全天消耗的一部分，不能直接用摄入减去运动来判断热量缺口。</p><a href="https://www.cdc.gov/healthy-weight-growth/physical-activity/index.html" target="_blank" rel="noreferrer">了解更多 · CDC</a>'),
 shortcut:shortcutHelp,call:callOptions,listen:listen,mute:mute,ask:()=>sendText(prompts[i])}
 actions[name]?.()
})

let lastToday=today()
function rollover(){if(!dialog.open&&lastToday!==today()){if(day===lastToday)day=today();lastToday=today();render()}}
window.addEventListener('focus',rollover);setInterval(rollover,30000)
