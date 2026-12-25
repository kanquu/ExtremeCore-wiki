/* 418: слово «зелья» на вики чуть светится. 4 клика, пауза, 1 клик, пауза, 8 кликов -> error418.html */
(()=>{
const RE=/(зелья|potions)/gi; // «зелья» / potions
const SKIP=/^(SCRIPT|STYLE|TEXTAREA|INPUT|BUTTON|A|TITLE|NOSCRIPT|OPTION)$/;
const css=document.createElement('style');
css.textContent='.ec418{text-shadow:0 0 7px rgba(150,110,255,.55);cursor:default;-webkit-user-select:none;user-select:none}';
document.head.appendChild(css);

function ok(n){
  RE.lastIndex=0;if(!RE.test(n.data))return false;
  for(let e=n.parentElement;e&&e!==document.body;e=e.parentElement){
    if(SKIP.test(e.tagName)||e.classList.contains('ec418')||e.id==='egg')return false;
  }
  return true;
}
function scan(){
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),list=[];let n;
  while(n=w.nextNode())if(ok(n))list.push(n);
  list.forEach(n=>{
    const f=document.createDocumentFragment(),t=n.data;let last=0,m;RE.lastIndex=0;
    while(m=RE.exec(t)){
      f.append(t.slice(last,m.index));
      const s=document.createElement('span');s.className='ec418';s.textContent=m[0];f.append(s);
      last=m.index+m[0].length;
    }
    f.append(t.slice(last));n.replaceWith(f);
  });
}
let q=null;
const later=()=>{clearTimeout(q);q=setTimeout(scan,250)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();
new MutationObserver(later).observe(document.body,{childList:true,subtree:true});

// группы кликов: пауза больше 0.7 с = следующая цифра
let groups=[],cnt=0,tm=null;
document.addEventListener('click',e=>{
  if(!e.target.closest||!e.target.closest('.ec418'))return;
  cnt++;clearTimeout(tm);
  tm=setTimeout(()=>{
    groups.push(cnt);cnt=0;groups=groups.slice(-3);
    if(groups.join()==='4,1,8'){
      groups=[];
      const f=document.createElement('div');f.className='tpf';document.documentElement.appendChild(f);
      setTimeout(()=>location.href='error418.html',350);
    }
  },700);
},true);
})();
