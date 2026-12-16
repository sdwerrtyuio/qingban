// Rebuild from known fields only. Files never leave the browser.
function readDiary(raw){
 const data=JSON.parse(raw)
 function check(ok){if(!ok)throw Error('备份格式无效')}
 function record(o){return !!o&&typeof o==='object'&&!Array.isArray(o)}
 function amount(v,max=50000){check(Number.isFinite(v)&&v>=0&&v<=max);return v}
 function index(v,n){check(Number.isInteger(v));return amount(v,n)}
 function text(v){check(typeof v==='string'&&v.length<=150);return v}
 function validDate(s){
  check(typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s))
  check(new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s)
  return s
 }
 function totals(a){check(Array.isArray(a)&&a.length===4);return a.map(x=>amount(x))}
 check(record(data)&&record(data.days)&&Array.isArray(data.periods)&&Array.isArray(data.goals))
 const clean={days:{},periods:[],goals:data.goals.length?totals(data.goals):[]}
 if(data.at!==undefined){check(/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(text(data.at)));clean.at=data.at}
 for(const [date,a] of Object.entries(data.days)){
  check(record(a)&&Array.isArray(a.foods)&&Array.isArray(a.runs))
  const day=clean.days[validDate(date)]={foods:[],runs:[]}
  if(a.kg!==undefined){check(a.kg>0);day.kg=amount(a.kg,700)}
  day.foods=a.foods.map(f=>({type:index(f.type,3),name:text(f.name),n:totals(f.n)}))
  day.runs=a.runs.map(r=>({name:text(r.name),type:index(r.type,6),time:index(r.time,1440),burn:amount(r.burn,200000),auto:r.auto===true}))
 }
 clean.periods=data.periods.map(p=>({start:validDate(p.start),end:p.end===''?'':validDate(p.end)})).sort((a,b)=>b.start.localeCompare(a.start))
 clean.periods.forEach((p,i)=>{
  check(!p.end||p.end>=p.start)
  check(!i||p.end&&p.end<clean.periods[i-1].start)
 })
 return clean
}
function mergeDiary(existing,incoming){
 const next={days:{...incoming.days,...existing.days},periods:[...existing.periods],goals:existing.goals.length?existing.goals:incoming.goals}
 if(existing.at||incoming.at)next.at=existing.at||incoming.at
 for(const p of incoming.periods){
  const overlap=existing.periods.some(x=>(!p.end||x.start<=p.end)&&(!x.end||p.start<=x.end))
  if(!overlap)next.periods.push(p)
 }
 next.periods.sort((a,b)=>b.start.localeCompare(a.start))
 return next
}
document.addEventListener('change',async e=>{
 if(e.target.id!=='backup')return
 const file=e.target.files[0]
 if(!file)return
 e.target.value=''
 if(file.size>12*1024*1024)return toast('文件过大，请检查备份文件。')
 let incoming
 try{incoming=readDiary(await file.text())}
 catch{return toast('无法识别这份备份，请选择轻伴导出的 JSON 文件。')}
 if(!e.target.isConnected||!dialog.open)return
 const next=mergeDiary(db,incoming)
 const count=Object.keys(next.days).length-Object.keys(db.days).length
 const periods=next.periods.length-db.periods.length
 if(!confirm('将新增 '+count+' 天日记和 '+periods+' 条经期记录。重复日期、重叠经期和已有设置均保留本机版本。确认导入？'))return
 try{localStorage.setItem(LOCAL,JSON.stringify(next))}catch{return toast('无法写入本机存储，导入已取消。')}
 db=next;dialog.close();render();toast('导入完成，新增 '+count+' 天日记和 '+periods+' 条经期记录')
})
