const prompts=['今天还差什么？','晚饭吃什么？','不想运动怎么办？','我有点累']
const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
let messages=[],call=null
function report(){
 const a=summary(today()), missing=[]
 if(!a.foods.length)missing.push('饮食')
 if(!a.runs.length)missing.push('运动')
 if(!a.kg)missing.push('体重')
 return (a.foods.length?`今天记了 ${a.foods.length} 条饮食，合计 ${a.n[0]} 千卡，蛋白质 ${a.n[1]} 克，脂肪 ${a.n[2]} 克。`:'')+
 (a.runs.length?`运动 ${a.mins} 分钟，记录消耗 ${a.burn} 千卡。`:'')+
 (missing.length?'还没记录'+missing.join('、')+'。想先记哪一项？':'今天的饮食、运动和体重都记过啦。现在感觉怎么样？')
}
function answer(q){
 if(/痛|累|疲|病|难受|经期|姨妈|休息/.test(q))return '今天先照顾自己，累了就休息，不必勉强运动。如果不适持续或加重，请及时就医。'
 if(/节食|绝食|不吃|催吐|断食/.test(q))return '别用挨饿或加练来补偿一顿饭。可以先规律吃饭，遇到饮食困扰时请找专业人士聊聊。'
 if(/吃什么|食谱|推荐|吃啥|怎么吃|饿/.test(q)){
 const r=recipes[/早/.test(q)?2:/午/.test(q)?0:5]
 return '可以试试'+r[0]+'。一份用'+r[7]+'。在食谱页可以看做法并按份数记录。'
 }
 if(/不想|偷懒|没动力/.test(q))return '要不要从一首歌的时间开始？换双舒服的鞋，走一小圈。觉得累就停下来，回来再记一下感受。'
 if(/监督|记录|打卡|多少|今天|还差|复盘|摄入|消耗/.test(q))return report()
 if(/运动|走|跑|锻炼|减脂/.test(q))return period(today())?'今天有经期记录。看看自己的状态，舒服的话散散步，想休息也可以。':'可以选快走或骑车，从舒服的节奏开始。如果愿意，先散步十分钟，回来告诉我感觉怎么样。'
 if(/提醒|叫我/.test(q))return '点右上角的小铃铛，选个方便的时间，把每日打卡提醒导入日历。'
 return '我现在能帮你复盘打卡、选食谱或聊聊运动。你可以问我“今天还差什么？”'
}
function doubaoLink(){
 const label=ic('phone',19)+'豆包语音通话'
 const apple=/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)
 if(!apple)return '<button class="primary" data-act="shortcut">'+label+'</button>'
 const href='shortcuts://run-shortcut?name='+encodeURIComponent('减脂教练')
 return '<a class="primary doubao" href="'+href+'" rel="noreferrer">'+label+'</a>'
}
function shortcutHelp(){
 modal('豆包语音通话','<p>在 iPhone 或 iPad 的「快捷指令」里，新建一条名为「减脂教练」的指令，操作选择「豆包」里的「语音通话」。先在快捷指令里运行一次，按系统提示授权。</p><p>在已配置的设备上用 Safari 打开轻伴，点「豆包语音通话」。轻伴只调用指令名称，不传送日记，也不读取通话内容。</p><button class="soft" data-act="call">使用轻伴自带语音</button>')
}
function coach(){return title('小桃陪练',doubaoLink())+`
 <section class="panel coach"><div class="intro"><img src="./peach.png" alt="小桃"><b>小桃 · 日常陪练</b><small>本地关键词问答 · 聊天记录仅本次打开可见</small></div><div class="voice-links"><button class="link" data-act="call">轻伴自带语音</button><button class="link" data-act="shortcut">豆包通话设置</button></div><div id="msgs" aria-live="polite"></div>
 <div class="chips">${prompts.map((x,i)=>`<button data-act="ask${i}">${x}</button>`).join('')}</div>
 <form id="talk"><input placeholder="和小桃说说今天的感受…" aria-label="消息" maxlength="300" required><button class="primary">发送</button></form></section>`}
function showMessages(){
 const box=$('#msgs')
 box.innerHTML=[report(),...messages].map((s,i)=>`<div class="bubble ${i%2?'user':''}">${esc(s)}</div>`).join('')
 box.scrollTop=box.scrollHeight
 $('#talk').onsubmit=e=>{e.preventDefault();sendText($('#talk input').value);$('#talk').reset()}
}
function sendText(s){if(!s.trim())return;messages.push(s,answer(s));showMessages()}
function callOptions(){
 modal('和小桃语音聊天',`<div class="intro"><img src="./peach.png" alt="小桃"><b>今天想聊点什么？</b></div>
 <p>基础语音使用浏览器听写和朗读，按关键词答复。语音可能由系统或浏览器服务商处理。</p>
 ${Speech&&window.speechSynthesis?'<button class="primary wide" data-act="listen">开始基础语音</button>':'<p>当前浏览器没有提供语音识别或朗读，可以改用文字。</p>'}
 <button class="soft" data-go="3">文字陪练</button>`)
}
function startCall(status){
 modal('小桃陪练',`<div class="intro calling"><img src="./peach.png" alt="小桃"><b id="state">${status}</b><small id="elapsed">00:00</small></div><div id="speech" aria-live="polite"></div><div class="foot"><button class="soft" data-act="mute">静音</button><button class="primary end" data-act="close">${ic('phone')}挂断</button></div>`)
 const c=call={muted:false,started:Date.now()}
 c.timer=setInterval(()=>{let n=Math.floor((Date.now()-c.started)/1000);$('#elapsed').textContent=pad(Math.floor(n/60))+':'+pad(n%60)},1000)
 return c
}
function stopCall(){
 const c=call;if(!c)return;call=null
 clearInterval(c.timer);clearTimeout(c.wait);c.rec?.abort();if(c.rec)window.speechSynthesis.cancel()

}
dialog.addEventListener('close',stopCall)
window.addEventListener('pagehide',stopCall)
function fail(c,msg){if(call!==c)return;stopCall();modal('语音已结束','<p>'+esc(msg)+'</p><button class="soft" data-go="3">使用文字陪练</button>')}
function mute(){
 if(!call)return
 call.muted=!call.muted
 $('[data-act=mute]').textContent=call.muted?'取消静音':'静音'
 $('#state').textContent=call.muted?'麦克风已静音':'通话中'

 if(call.rec){if(call.muted)call.rec.abort();else if(!speechSynthesis.speaking)call.hear()}
}
function listen(){
 const c=startCall('正在启动基础语音…'),rec=c.rec=new Speech()
 rec.lang='zh-CN'
 const error=()=>fail(c,'未能继续听写，请检查麦克风权限、网络和浏览器语音支持。')
 c.hear=()=>{if(call!==c||c.muted)return;try{rec.start()}catch{error()}}
 rec.onstart=()=>{if(call===c)$('#state').textContent='正在听 · 基础语音'}
 rec.onerror=e=>{if(e.error!=='aborted'&&e.error!=='no-speech')error()}
 rec.onresult=e=>{
 if(call!==c||c.muted)return
 const q=e.results[0][0].transcript,a=answer(q)
 $('#speech').innerHTML='<div class="bubble user">'+esc(q)+'</div><div class="bubble">'+esc(a)+'</div>'
 $('#state').textContent='小桃在说话'
 const msg=new SpeechSynthesisUtterance(a);msg.lang='zh-CN'
 c.replying=true;msg.onend=()=>{c.replying=false;c.hear()};msg.onerror=error;speechSynthesis.speak(msg)
 }
 rec.onend=()=>{if(call===c&&!c.replying&&!c.muted){$('#state').textContent='等待说话…';c.wait=setTimeout(c.hear,500)}}
 c.hear()
}
render()
