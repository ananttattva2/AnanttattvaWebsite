import {spawn} from 'node:child_process';
import path from 'node:path';
const browser=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--remote-debugging-port=0','--user-data-dir='+path.resolve('.preview-browser-cdp'),'about:blank'],{stdio:['ignore','ignore','pipe'],windowsHide:true});
let ws;
try{
 const endpoint=await new Promise((resolve,reject)=>{let log='';const timer=setTimeout(()=>reject(Error('DevTools startup timeout')),12000);browser.stderr.on('data',chunk=>{log+=chunk;const match=log.match(/DevTools listening on (ws:\/\/[^\s]+)/);if(match){clearTimeout(timer);resolve(match[1])}});browser.on('error',reject)});
 const port=new URL(endpoint).port;
 const tabs=await (await fetch('http://127.0.0.1:'+port+'/json')).json();
 ws=new WebSocket(tabs.find(tab=>tab.type==='page').webSocketDebuggerUrl);await new Promise((resolve,reject)=>{ws.addEventListener('open',resolve,{once:true});ws.addEventListener('error',reject,{once:true})});
 let id=0;const pending=new Map();const errors=[];const urls=new Map();
 ws.addEventListener('message',event=>{const message=JSON.parse(event.data);if(message.id&&pending.has(message.id)){pending.get(message.id)(message);pending.delete(message.id)}if(message.method==='Network.requestWillBeSent')urls.set(message.params.requestId,message.params.request.url);if(message.method==='Runtime.exceptionThrown')errors.push(message.params.exceptionDetails.exception?.description||message.params.exceptionDetails.text);if(message.method==='Network.loadingFailed')errors.push('Network: '+message.params.errorText+' '+message.params.type+' '+urls.get(message.params.requestId))});
 const send=(method,params={})=>new Promise(resolve=>{const requestId=++id;pending.set(requestId,resolve);ws.send(JSON.stringify({id:requestId,method,params}))});
 await send('Runtime.enable');await send('Network.enable');await send('Page.enable');await send('Page.navigate',{url:'http://127.0.0.1:5173/'});await new Promise(resolve=>setTimeout(resolve,9000));
 const result=await send('Runtime.evaluate',{expression:'JSON.stringify({title:document.title,rootText:document.getElementById("root")?.innerText.slice(0,200),scriptCount:document.scripts.length})',returnByValue:true});
 await send('Runtime.evaluate',{expression:'document.querySelector(".video-story-track").scrollIntoView({block:"center"})'});await new Promise(resolve=>setTimeout(resolve,800));
 const before=await send('Runtime.evaluate',{expression:'document.querySelector(".video-story-track").scrollLeft',returnByValue:true});await new Promise(resolve=>setTimeout(resolve,1600));const after=await send('Runtime.evaluate',{expression:'document.querySelector(".video-story-track").scrollLeft',returnByValue:true});
 console.log(JSON.stringify({errors,result:result.result?.result?.value,scrollBefore:before.result?.result?.value,scrollAfter:after.result?.result?.value}));
 await send('Browser.close');
}finally{ws?.close();browser.kill()}
