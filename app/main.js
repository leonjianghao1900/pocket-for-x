const {app,BrowserWindow,Menu,dialog,shell,session}=require('electron')
const mac=process.platform==='darwin'
const home='https://x.com/home'
let win
function allowed(url){
 try {
  const u=new URL(url)
  return u.protocol==='https:' && /(^|\.)(x\.com|twitter\.com|t\.co|accounts\.google\.com|appleid\.apple\.com|account\.apple\.com|arkoselabs\.com)$/.test(u.hostname)
 } catch {return false}
}
async function external(url){
 if(!/^https?:\/\//i.test(url)||!win)return
 const {response}=await dialog.showMessageBox(win,{message:'用默认浏览器打开外部链接？',detail:url,buttons:['取消','打开'],cancelId:0,defaultId:0})
 if(response===1) await shell.openExternal(url).catch(()=>{})
}
function launch(){
 const ses=session.fromPartition('persist:pocket')
 ses.setPermissionRequestHandler((wc,permission,answer)=>answer(false))
 ses.setPermissionCheckHandler(()=>false)
 win=new BrowserWindow({width:438,height:850,minWidth:350,minHeight:480,autoHideMenuBar:true,title:'Pocket for X',backgroundColor:'#10151b',webPreferences:{session:ses,sandbox:true,contextIsolation:true,nodeIntegration:false,webviewTag:false}})
 win.on('closed',()=>{win=null})
 const w=win.webContents
 function go(url){w.loadURL(url).catch(()=>{})}
 function guard(e,url){if(!allowed(url)){e.preventDefault();external(url)}}
 w.on('will-navigate',guard)
 w.on('will-redirect',guard)
 w.setWindowOpenHandler(({url})=>{
  if(allowed(url))setImmediate(()=>go(url))
  else external(url)
  return {action:'deny'}
 })
 w.on('did-fail-load',async(e,code,msg,url,main)=>{
  if(!main||code===-3||!win)return
  const r=await dialog.showMessageBox(win,{message:'无法连接 X，请检查网络',detail:msg,buttons:['重试','关闭'],cancelId:1})
  if(!w.isDestroyed()&&r.response===0)go(allowed(url)?url:home)
 })
 const back=()=>{if(w.navigationHistory.canGoBack())w.navigationHistory.goBack();else go(home)}
 const item=(label,accelerator,click)=>({label,accelerator,click})
 Menu.setApplicationMenu(Menu.buildFromTemplate([
 ...(mac?[{role:'appMenu'}]:[]),{label:'导航',submenu:[
 item('返回',mac?'Cmd+[':'Alt+Left',back),
 item('前进',mac?'Cmd+]':'Alt+Right',()=>w.navigationHistory.goForward()),
 ...['home','explore','notifications','messages','i/bookmarks','compose/post'].map((route,i)=>item(['首页','探索','通知','私信','书签','发帖'][i],'CmdOrCtrl+'+(i+1),()=>go('https://x.com/'+route))),
 {role:'reload'},{role:'close'}]},
 {role:'editMenu'},{label:'显示',submenu:[item('恢复窄屏','CmdOrCtrl+Shift+M',()=>{win.unmaximize();win.setSize(438,850)}),{role:'resetZoom'},{role:'zoomIn'},{role:'zoomOut'},{role:'togglefullscreen'}]}]))
 w.on('context-menu',(event,p)=>{
 const menu=[]
 if(p.isEditable)menu.push({role:'cut'},{role:'paste'})
 if(p.selectionText)menu.push({role:'copy'})
 if(p.linkURL)menu.push({label:'复制链接',click:()=>require('electron').clipboard.writeText(p.linkURL)})
 menu.push({label:'返回',click:back},{role:'reload'})
 Menu.buildFromTemplate(menu).popup({window:win})
 })
 go(home)
}
app.whenReady().then(()=>{launch();app.on('activate',()=>{if(!win)launch()})})
app.on('window-all-closed',()=>{if(!mac)app.quit()})
