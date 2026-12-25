/* 451: в changelog «С чего всё ■■■■■■■■.» Клик по квадратам -> error451.html
   Кириллица записана кодами символов, чтобы кодировка файла ничего не сломала */
(()=>{
const S=c=>String.fromCharCode(...c);
const VSE=S([1074,1089])+'['+S([1105,1077])+']';           // всё / все
const NACH=S([1085,1072,1095,1072,1083,1086,1089,1100]);   // началось
const RE=new RegExp('('+VSE+'\\s+|\\ball\\s+|\\bit\\s+)('+NACH+'|began|begun|begin|started|starts|start)(?![A-Za-z])','i');
const SKIP=/^(SCRIPT|STYLE|TEXTAREA|INPUT|BUTTON|A|TITLE|NOSCRIPT|OPTION)$/;
const css=document.createElement('style');
css.textContent='.ec451{display:inline-block;height:.78em;vertical-align:-.1em;cursor:pointer;background:currentColor}';
document.head.appendChild(css);
function ok(n){
  if(!RE.test(n.data))return false;
  for(let e=n.parentElement;e&&e!==document.body;e=e.parentElement)
    if(SKIP.test(e.tagName)||e.classList.contains('ec451')||e.id==='egg')return false;
  return true;
}
function scan(){
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),list=[];let n;
  while(n=w.nextNode())if(ok(n))list.push(n);
  list.forEach(n=>{
    const m=RE.exec(n.data),at=m.index+m[1].length,len=m[2].length;
    const s=document.createElement('span');s.className='ec451';s.style.width=(len*.6).toFixed(2)+'em';s.setAttribute('aria-label','451');
    const f=document.createDocumentFragment();
    f.append(n.data.slice(0,at),s,n.data.slice(at+len));n.replaceWith(f);
  });
}
let q=null;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();
new MutationObserver(()=>{clearTimeout(q);q=setTimeout(scan,250)}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{
  if(!e.target.closest||!e.target.closest('.ec451'))return;
  const f=document.createElement('div');f.className='tpf';document.documentElement.appendChild(f);
  setTimeout(()=>location.href='error451.html',350);
},true);
})();
