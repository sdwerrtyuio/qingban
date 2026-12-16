const standalone=window.matchMedia('(display-mode: standalone)')
const iphone=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)
const embedded=/MicroMessenger|Weibo|QQ\/|DingTalk|BytedanceWebview|Lark|; wv\)/i.test(navigator.userAgent)
let installEvent,justInstalled=false
function displayInstall(){
 const b=document.querySelector('#install')
 b.hidden=Boolean(standalone.matches||navigator.standalone||justInstalled||location.protocol==='file:')
}
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault()
 installEvent=event
 displayInstall()
})
window.addEventListener('appinstalled',()=>{justInstalled=true;installEvent=null;displayInstall()})
standalone.addEventListener?.('change',displayInstall)
window.addEventListener('pageshow',displayInstall)
function appUrl(){return new URL('./',location.href).href}
async function copyHomeUrl(){
 const b=document.querySelector('#copyUrl')
 try{await navigator.clipboard.writeText(appUrl());b.textContent='已复制网址'}
 catch{const input=document.querySelector('#homeUrl');input.hidden=false;input.select();b.textContent='长按上方网址复制'}
}
async function installHome(){
 if(installEvent&&!iphone&&!embedded&&/Android/.test(navigator.userAgent)){
  const event=installEvent;installEvent=null
  try{await event.prompt();return}catch{/* Give browser menu instructions. */}
 }
 const android=/Android/.test(navigator.userAgent)
 const safariStep=embedded||/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent)?'复制网址到 Safari 打开，再点 Safari 的「共享」。':'在 Safari 轻点地址栏旁的「共享」按钮。如果只看到「…」，先点它再选「共享」。'
 const steps=iphone?[safariStep,'向下滑动，选择「添加到主屏幕」。找不到时，点「编辑操作」把它加回来。','名称保留为「轻伴」。如有「作为网页 App 打开」，请开启，再点「添加」。']:android?[
 embedded?'复制网址，用 Chrome 打开。':'在 Chrome 打开轻伴，点右上角的「⋮」。',
 '选择「添加到主屏幕」或「安装应用」。','按系统提示确认，把轻伴添加到桌面。'
 ]:['把网址复制到手机浏览器打开。','iPhone 或 iPad 请在 Safari 里点「共享」，选择「添加到主屏幕」。','安卓手机请在浏览器菜单选择「安装应用」或「添加到主屏幕」。']
 modal('添加到桌面',`<div class="app-preview"><img src="./icon.png" alt=""><div><b>轻伴</b><small>饮食与运动日记</small></div></div>
 <ol class="install-steps">${steps.map(s=>'<li>'+s+'</li>').join('')}</ol>
 <p class="install-note">如果已在浏览器记过日记，建议先从右上角设置导出备份。桌面版若没有旧记录，可导入恢复。</p>
 <input id="homeUrl" readonly hidden aria-label="轻伴网址" value="${esc(appUrl())}">
 <button class="soft" id="copyUrl">复制轻伴网址</button><button class="primary wide" data-act="close">知道了</button>`)
 document.querySelector('#copyUrl').onclick=copyHomeUrl
}
document.querySelector('#install').onclick=installHome
displayInstall()
