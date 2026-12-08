
const IM={"k1": "assets/93bb6e8c814b0f04.webp", "k2": "assets/5be53cc7423ec827.webp", "k3": "assets/b70fb86655917059.webp", "k4": "assets/c065de6e141484a0.webp", "k5": "assets/2ac5fa6e9e826b2e.webp", "k6": "assets/85eb4728bde7f6a8.webp", "k7": "assets/c0ae4ab5922111ff.webp", "hero": "assets/f62e9db499767691.webp"};
function openLessonDialog(d){if(typeof d.showModal==='function'){try{d.showModal();return;}catch(e){}}d.setAttribute('open','');d.classList.add('compat-dialog');d.setAttribute('aria-modal','true');document.body.classList.add('compat-dialog-open');d.querySelector('button')?.focus();}
function closeLessonDialog(d){if(!d.open&&!d.hasAttribute('open'))return;if(d.classList.contains('compat-dialog')){d.removeAttribute('open');d.classList.remove('compat-dialog');document.body.classList.remove('compat-dialog-open');d.dispatchEvent(new Event('close'));}else if(typeof d.close==='function')d.close();}
const $=s=>document.querySelector(s),H=(e,h)=>e.innerHTML=h,esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* V3.0: shared lifecycle and validation. All assets remain embedded. */
const hooks={beforeBook:[],afterBook:[],afterGo:[],beforePage:[]};
const runHooks=(name,...args)=>hooks[name].forEach(fn=>fn(...args));
const keyboardTarget=e=>e.target instanceof Element&&!!e.target.closest('button,input,textarea,select,summary,a,[contenteditable],[role="slider"],[role="dialog"],dialog');
const keyBlocked=e=>e.defaultPrevented||e.isComposing||e.repeat||keyboardTarget(e)||document.querySelector('dialog[open],#story-focus-overlay')||document.body.classList.contains('student-role')||!document.querySelector('#prep-screen')?.hidden;
const clone=x=>JSON.parse(JSON.stringify(x));
const validIndex=(i,n)=>Number.isInteger(i)&&i>=0&&i<n;
const roleParam=new URLSearchParams(location.search).get('role'),studentRole=roleParam==='student',independentRole=roleParam==='independent',staticHosting=location.hostname.endsWith('.github.io');if(independentRole)document.body.classList.add('independent-role');
const DEFAULT_ORDER=['3','6','1','7','4','2','5'];
let storageNotice=()=>{}, scheduleSave=()=>{};

let cur=0,done={};
const CHAPTER_ICONS=["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3h3v3a2 2 0 1 0 4 0V3h2v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3h5v3a2 2 0 1 0 4 0Z\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 3h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7l-4 4V3Z\"/><path d=\"M19 9h1a2 2 0 0 1 2 2v10l-4-4h-6a2 2 0 0 1-2-2\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3v18m-5 0h10M3 7h18M5 7l-3 8h6L5 7Zm14 0-3 8h6l-3-8Z\"/><path d=\"M2 15a3 3 0 0 0 6 0m8 0a3 3 0 0 0 6 0\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m4 7 8 7 8-7\"/></svg>"];
function steps(){const groups=[[1,'故事拼圖與課文大意','故事排序'],[3,'觀點與行為','觀點與行為'],[5,'寄給敘里奧的一封信','寄給敘里奧']];H($('#steps'),groups.map(([n,t,label],i)=>{const active=cur===n||(n===1&&cur===2);return `<button type="button" data-go="${n}" class="chapter-link ${active?'on':''}" aria-label="第${i+1}關，${t}" title="${t}" ${active?'aria-current="step"':''}>${CHAPTER_ICONS[n===5?3:i]}<small>第 ${i+1} 關</small><span>${label}</span></button>`;}).join(''));}
function mark(i){done[i]=1;steps()}
function go(n){if(n===4)n=5;if(!validIndex(n,6))return;cur=n;document.body.classList.toggle("home-mode",n===0);document.body.classList.toggle("book-mode",n===2);document.body.classList.toggle("story-mode",n===1&&$('#t1').classList.contains("review-mode"));if(n===2)requestAnimationFrame(()=>{sizeBook();fitBookSummaries()});document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('on',s.id==='t'+n));steps();scrollTo(0,0);try{history.replaceState(null,'','#t'+n)}catch(e){}runHooks('afterGo',n);scheduleSave()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){navigate(+b.dataset.go)}});

$('#lp').src=IM.hero;

/* 第一關 */
let snd=true,AC;
function tone(f,d=.12,ty='sine',v=.14,w=0,sl=0){if(!snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume().catch(()=>{});const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+w;o.type=ty;o.frequency.setValueAtTime(f,s);if(sl)o.frequency.exponentialRampToValueAtTime(f*sl,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(AC.destination);o.start(s);o.stop(s+d)}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest('button,#book-frame');if(b&&!b.disabled&&b.id!=='sd'&&!b.classList.contains('cd')){SFX.step();}},true);
const vib=p=>{};
const SFX={pick:()=>{tone(520,.09,'triangle');vib(12)},swap:()=>{tone(300,.15,'sine',.14,0,2);tone(460,.1,'triangle',.1,.09);vib([14,30,14])},bad:()=>{tone(170,.28,'sawtooth',.08,0,.7);vib([60,40,60])},ok:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.3,'triangle',.13,i*.12));vib([30,50,30,50,140])},step:()=>tone(440,.07,'sine',.08)};
$('#sd').onclick=e=>{snd=!snd;const b=e.currentTarget;b.setAttribute('aria-pressed',snd);b.title=snd?'關閉音效':'開啟音效';SFX.step()};
const AN=['1','2','3','4','5','6','7'],NU='①②③④⑤⑥⑦',
STORY_HT=['疲累的爸爸','深夜的油燈','責備與擔心','睡不著的夜晚','身後的人影','顫抖的擁抱','一頭白髮'],
CL=['一切從爸爸的疲累開始，敘里奧看在眼裡。','當全家入睡，他悄悄做了一件事。','祕密藏不住，家裡的氣氛變了。','被誤會的夜裡，他心裡很掙扎。','直到某個夜晚，有人站在他的身後。','真相大白的那一刻。','誤會解開之後，天亮了。'],
DA=['十二歲的敘里奧是家中長子，爸爸是鐵路局員工，雖然生活拮据，但重視敘里奧的課業。','爸爸為了增加收入，開始兼職抄訂單。敘里奧想幫忙，卻被爸爸以學業為重拒絕。','敘里奧晚上偷偷進書房，模仿爸爸的筆跡幫忙抄寫。爸爸沒有發現筆跡不同，還因為收入增加而高興不已。','爸爸發現燈油用多了，讓敘里奧心裡一陣緊張，但爸爸沒有發現敘里奧暗中幫忙抄寫。','敘里奧因睡眠不足，複習功課總是打瞌睡，因而遭到爸爸責備。但他覺得不幫忙就好像偷用了家中的錢，無法停止抄寫計畫。','敘里奧抄寫訂單時，發出聲響，驚醒爸爸。爸爸終於發現真相，感到無限的懊悔和慈愛。','敘里奧發現爸爸將額頭貼近他的胸口酣睡，度過一夜時光。'];
let summaryWork={};
const PUZZLE_ANCHOR=3;
function anchorTimeline(v){const order=Array.isArray(v)?v.slice():Array(7).fill(null);const found=order.indexOf(AN[PUZZLE_ANCHOR]);if(found!==PUZZLE_ANCHOR){const displaced=order[PUZZLE_ANCHOR];order[PUZZLE_ANCHOR]=AN[PUZZLE_ANCHOR];if(found>=0)order[found]=displaced;else if(displaced){const empty=order.indexOf(null);if(empty>=0)order[empty]=displaced;}}return order;}
let od=anchorTimeline(),sel=null,bad=[],pop=[];
const PUZZLE_EMPTY_ICON='<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="22" height="15" rx="3" stroke-dasharray="3 3"/><path d="M16 27V10m-5 5 5-5 5 5M8 23h3m10 0h3"/></svg>';
function validTimeline(v){return Array.isArray(v)&&v.length===7&&v.every(x=>x===null||AN.includes(x))&&new Set(v.filter(Boolean)).size===v.filter(Boolean).length}
function puzzleAt(order,p){if(validIndex(p,7))return order[p];if(p>=7&&p<14){const id=DEFAULT_ORDER[p-7];return order.includes(id)?null:id;}return null;}
function movePuzzle(order,a,b){if(!Number.isInteger(a)||!Number.isInteger(b)||a===b||a===PUZZLE_ANCHOR||b===PUZZLE_ANCHOR||!puzzleAt(order,a)||b<0||b>14)return false;const id=puzzleAt(order,a);if(b<7){const previous=order[b];order[b]=id;if(a<7)order[a]=previous;return true;}if(a<7){const other=puzzleAt(order,b);order[a]=other;return true;}return false;}
function puzzleMarkup(order,selected,errors=[],pops=[]){const count=order.filter(Boolean).length;
 const card=(c,p)=>`<button type="button" class="cd${selected===p?' sel':''}${errors.includes(p)?' bad':''}${pops.includes(p)?' pop':''}${c?'':' puzzle-empty'}${p===PUZZLE_ANCHOR?' puzzle-anchor':''}" draggable="${!!c&&p!==PUZZLE_ANCHOR}" ${p===PUZZLE_ANCHOR?'aria-disabled="true"':''} data-p="${p}" aria-pressed="${selected===p}" aria-label="${c?STORY_HT[Number(c)-1]+(p<7?'，第'+(p+1)+'格':'，待排序圖片'):'第'+(p+1)+'格，請將下方圖片放入'}">${c?`<img loading="lazy" decoding="async" src="${IM['k'+c]}" alt=""><b>${STORY_HT[Number(c)-1]}</b>${p===PUZZLE_ANCHOR?'<small class="puzzle-anchor-label">已提供</small>':''}`:PUZZLE_EMPTY_ICON+'<span>放入圖片</span>'}</button>`;
 return `<div class="puzzle-heading"><strong>故事時間軸</strong><small class="puzzle-status" aria-live="polite">已放入 ${count}／7</small></div><div class="puzzle-timeline-scroll"><div class="puzzle-timeline">${order.map((c,i)=>`<div class="slot"><span class="n" aria-hidden="true">${i+1}</span>${card(c,i)}</div>`).join('')}</div></div><div class="puzzle-heading"><strong>待排序圖片</strong><small>第 4 格已提供・拖曳或點選其餘圖片</small></div><div class="puzzle-tray">${DEFAULT_ORDER.map((c,i)=>order.includes(c)?'':`<div class="slot">${card(c,i+7)}</div>`).join('')}</div>${count?'<button type="button" class="puzzle-return" data-p="14"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h11a5 5 0 0 1 0 10H9M4 10l5-5M4 10l5 5"/></svg>將選取的圖片移回下方</button>':''}`;
}
function paintPuzzle(root,order,selected,errors=[],pops=[]){const old=root.querySelector('.puzzle-timeline-scroll'),left=old?.scrollLeft||0;H(root,puzzleMarkup(order,selected,errors,pops));root.querySelector('.puzzle-timeline-scroll').scrollLeft=left;}
const G=$('#g');
function r1(){paintPuzzle(G,od,sel,bad,pop);pop=[]}
function attachTimeline(root,getOrder,getPick,setPick,onMove,redraw){let drag=null,suppress=0;const pos=e=>{const b=e.target.closest('[data-p]');return b&&root.contains(b)&&Number(b.dataset.p)!==PUZZLE_ANCHOR?Number(b.dataset.p):null;};const targetAt=(x,y)=>{const b=document.elementFromPoint(x,y)?.closest('[data-p]');return b&&root.contains(b)&&Number(b.dataset.p)!==PUZZLE_ANCHOR?Number(b.dataset.p):null;};const cleanup=()=>{root.classList.remove('dr');root.querySelectorAll('.lift,.over').forEach(x=>x.classList.remove('lift','over'));};const hover=p=>{root.querySelectorAll('.over').forEach(x=>x.classList.remove('over'));if(p!==null)root.querySelector(`[data-p="${p}"]`)?.classList.add('over');};
 root.onclick=e=>{if(performance.now()<suppress){e.preventDefault();return;}const p=pos(e);if(p===null)return;const pick=getPick();if(pick===null){if(!puzzleAt(getOrder(),p))return;setPick(p);SFX.pick();redraw();}else if(p===pick){setPick(null);redraw();}else if(p<7||pick<7){onMove(pick,p);}else if(puzzleAt(getOrder(),p)){setPick(p);SFX.pick();redraw();}if(e.detail===0)root.querySelector(`[data-p="${p}"]`)?.focus({preventScroll:true});};
 root.ondragstart=e=>{const p=pos(e);if(p===null||!puzzleAt(getOrder(),p)){e.preventDefault();return;}e.dataTransfer.setData('application/x-story-card',String(p));e.dataTransfer.effectAllowed='move';e.target.closest('[data-p]')?.classList.add('lift');root.classList.add('dr');SFX.pick();};root.ondragend=cleanup;root.ondragover=e=>{const p=pos(e);if(p!==null){e.preventDefault();hover(p);}};root.ondrop=e=>{e.preventDefault();const raw=e.dataTransfer.getData('application/x-story-card'),p=pos(e);cleanup();if(/^\d+$/.test(raw)&&p!==null)onMove(Number(raw),p);};
 root.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||!e.isPrimary||innerWidth<700)return;const p=pos(e);if(p===null||!puzzleAt(getOrder(),p))return;drag={id:e.pointerId,from:p,x:e.clientX,y:e.clientY,active:false};});root.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;if(!drag.active&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<9)return;if(!drag.active){drag.active=true;root.classList.add('dr');root.querySelector(`[data-p="${drag.from}"]`)?.classList.add('lift');try{root.setPointerCapture(e.pointerId)}catch{}SFX.pick();}hover(targetAt(e.clientX,e.clientY));if(e.cancelable)e.preventDefault();});function finish(e,cancel=false){if(!drag||drag.id!==e.pointerId)return;const d=drag;drag=null;if(!d.active)return;suppress=performance.now()+550;const t=targetAt(e.clientX,e.clientY);cleanup();if(!cancel&&t!==null)onMove(d.from,t);if(e.cancelable)e.preventDefault();}root.addEventListener('pointerup',e=>finish(e));root.addEventListener('pointercancel',e=>finish(e,true));
}
function sw(a,b){if(reviewed||!movePuzzle(od,a,b))return;sel=null;bad=[];pop=[b];G.classList.remove('dr');H($('#m1'),'');$('#m1').className='msg';H($('#rc1'),'');SFX.swap();r1();scheduleSave();}
attachTimeline(G,()=>od,()=>sel,v=>sel=v,sw,r1);
function celebrate(){document.querySelectorAll('.cd').forEach((b,i)=>{b.style.animationDelay=i*.12+'s';b.classList.add('win')});for(let i=0;i<40;i++){const e=document.createElement('i');e.className='em';e.style.cssText=`left:${Math.random()*100}vw;--d:${2.2+Math.random()*2}s;--s:${6+Math.random()*9}px;animation-delay:${Math.random()*.9}s`;document.body.appendChild(e);setTimeout(()=>e.remove(),5500)}}
// Scene illustrations and meaning paragraphs are different teaching units.
// DA is the sole summary source (teacher manual pp.148–150).
const SCENE_LINKS=Object.freeze([
 {pages:[120,121],start:120,primary:1,byPage:{120:[1,2],121:[2]}},
 {pages:[121,122],start:121,primary:3,byPage:{121:[3],122:[3,4]}},
 {pages:[122,123],start:122,primary:5,byPage:{122:[5],123:[5]}},
 {pages:[123,124],start:123,primary:5,byPage:{123:[5],124:[6]}},
 {pages:[123,124,125],start:124,primary:6,byPage:{123:[6],124:[6],125:[6]}},
 {pages:[124,125],start:124,primary:6,byPage:{124:[6],125:[6]}},
 {pages:[125],start:125,primary:7,byPage:{125:[7]}}
]);
const STORY_PAGES=SCENE_LINKS.map(x=>x.pages.length===1?String(x.pages[0]):x.pages[0]+'～'+x.pages[x.pages.length-1]);
let reviewed=false;
function showStory(silent=false){
 if(reviewed)return;
 const oldRects=new Map([...G.querySelectorAll('.cd:not(.puzzle-empty)')].map(b=>[puzzleAt(od,+b.dataset.p),b.querySelector('img').getBoundingClientRect()]));
 reviewed=true;od=[...AN];sel=null;bad=[];pop=[];G.classList.remove('dr');G.hidden=true;
 $('#t1').classList.add('review-mode');document.body.classList.add('story-mode');$('#m1').className='msg';H($('#m1'),'');
 $('#answer').hidden=true;$('#ck').hidden=true;$('#n1').hidden=false;
 H($('#rc1'),`<div class="story-review"><h3>故事大意 <small>點選插圖，對照課本與意義段</small></h3><div class="story-pairs">${AN.map((c,i)=>`<article class="story-pair" role="button" tabindex="0" aria-label="展開第${i+1}幕故事與課文" aria-expanded="false" style="--delay:${i*55}ms"><div class="story-picture"><img loading="lazy" decoding="async" data-story-id="${c}" src="${IM['k'+c]}" alt="${STORY_HT[i]}"><span class="story-number">${i+1}</span></div><div class="story-copy"><strong>${STORY_HT[i]}</strong><p>${DA[SCENE_LINKS[i].primary-1]} <span class="story-page">（課本第${STORY_PAGES[i]}頁）</span></p></div></article>`).join('')}</div></div>`);
 mark(1);if(!silent)SFX.ok();scheduleSave();
 beginReviewDock();
 if(!silent&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  requestAnimationFrame(()=>{document.querySelectorAll('[data-story-id]').forEach((img,i)=>{const a=oldRects.get(img.dataset.storyId),b=img.getBoundingClientRect();if(!a||!b.width)return;const dx=a.left-b.left,dy=a.top-b.top,dist=Math.hypot(dx,dy)||1,over=Math.min(11,dist*.035);img.animate([{transformOrigin:'top left',transform:`translate(${dx}px,${dy}px) scale(${a.width/b.width},${a.height/b.height})`,offset:0,easing:'cubic-bezier(.25,.7,.35,1)'},{transformOrigin:'top left',transform:`translate(${-dx/dist*over}px,${-dy/dist*over}px) scale(1.025)`,offset:.78,easing:'ease-in-out'},{transformOrigin:'top left',transform:`translate(${dx/dist*2}px,${dy/dist*2}px) scale(.997)`,offset:.91,easing:'ease-out'},{transformOrigin:'top left',transform:'none',offset:1}],{duration:1150,delay:i*55,fill:'backwards'});});});
 }
}
$('#ck').onclick=()=>{if(od.some(c=>!c)){const m=$('#m1');m.className='msg';H(m,'請先將七張圖片全部放入上方格子，再檢查答案。');return;}bad=od.map((c,i)=>c!=AN[i]?i:-1).filter(i=>i>=0);sel=null;if(!bad.length){showStory();return;}r1();const m=$('#m1');m.className='msg bad';H(m,`有 ${7-bad.length} 張在正確的位置。<br>第 ${bad[0]+1} 格的提示：${CL[bad[0]]}`);SFX.bad()};
$('#answer').onclick=()=>showStory();

r1();
/* Pointer proximity magnification, independent of drag animations. */
function clearDock(root){root.querySelectorAll('.dock-hot').forEach(n=>n.classList.remove('dock-hot'));root.querySelectorAll('[style*="--dock-scale"]').forEach(n=>n.style.removeProperty('--dock-scale'));root.querySelectorAll('.slot').forEach(n=>n.style.removeProperty('z-index'));}
function magnifyDock(root,e,containerSelector,targetSelector,hotSelector){
 if(e.pointerType!=='mouse'||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 if(root===G&&G.classList.contains('dr')){clearDock(root);return;}
 const focus=e.target.closest(hotSelector);if(!focus||!root.contains(focus)){clearDock(root);return;}
 const chosen=focus.closest(containerSelector);if(!chosen)return;
 const items=[...root.querySelectorAll(containerSelector)];
 const index=items.indexOf(chosen);
 items.forEach((item,i)=>{const target=item.querySelector(targetSelector);if(!target)return;
   const nearby=Math.abs(i-index)===1&&(root!==G||Math.abs(item.offsetTop-chosen.offsetTop)<8);
   target.style.setProperty('--dock-scale',i===index?(root===G?'1.10':'1.14'):'1');
   item.classList.toggle('dock-hot',i===index);
 });
}
G.addEventListener('pointerover',e=>magnifyDock(G,e,'.slot','.cd','.cd'));G.addEventListener('pointermove',e=>magnifyDock(G,e,'.slot','.cd','.cd'));
G.addEventListener('pointerleave',()=>clearDock(G));G.addEventListener('dragstart',()=>clearDock(G));
const reviewRoot=$('#rc1');
let hoverRow=null,focusOverlay=null,focusRow=null,reviewReady=false,reviewToken=0,lastDockPointer=null;
function clearReviewDock(){hoverRow=null;lastDockPointer=null;const list=reviewRoot.querySelector('.story-pairs');if(list)list.style.removeProperty('grid-template-rows');reviewRoot.querySelectorAll('.story-pair').forEach(r=>{r.classList.remove('dock-hot');r.removeAttribute('data-dock-level');r.style.removeProperty('--row-image');r.style.removeProperty('--row-text');});}
function beginReviewDock(){clearReviewDock();reviewReady=false;const token=++reviewToken,list=reviewRoot.querySelector('.story-pairs');const delay=matchMedia('(prefers-reduced-motion: reduce)').matches?0:2120;setTimeout(()=>{if(token!==reviewToken||list!==reviewRoot.querySelector('.story-pairs'))return;reviewReady=true;list.dataset.dockReady='true';},delay);}
function closeReviewZoom(restore=false){if(!focusOverlay)return;focusOverlay._fitObserver?.disconnect();focusOverlay._readerObserver?.disconnect();focusOverlay.remove();focusOverlay=null;const old=focusRow;focusRow=null;if(old){old.setAttribute('aria-expanded','false');if(restore&&old.isConnected)old.focus({preventScroll:true});}}
function showReviewHover(row){if(!reviewReady||hoverRow===row||focusOverlay||!row.isConnected)return;
 const list=reviewRoot.querySelector('.story-pairs'),rows=[...list.querySelectorAll('.story-pair')],index=rows.indexOf(row);if(index<0)return;hoverRow=row;
 const weights=rows.map((_,i)=>{const d=Math.abs(i-index);return d===0?1.50:d===1?1.15:1;});
 const fixed=matchMedia('(min-width:850px) and (min-height:600px)').matches;
 rows.forEach((r,i)=>{const d=Math.abs(i-index),w=weights[i];r.dataset.dockLevel=String(d===0?3:d===1?2:0);r.classList.toggle('dock-hot',d===0);r.style.setProperty('--row-image',String(w));r.style.setProperty('--row-text',String(w));});
 if(fixed)list.style.gridTemplateRows=weights.map(w=>`minmax(0,calc((100% - 30px) / 7.8 * ${w}))`).join(' ');
}
reviewRoot.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!matchMedia('(hover:hover) and (pointer:fine)').matches||focusOverlay||!reviewReady)return;const row=e.target.closest('.story-pair');if(lastDockPointer&&lastDockPointer[0]===e.clientX&&lastDockPointer[1]===e.clientY)return;lastDockPointer=[e.clientX,e.clientY];if(row)showReviewHover(row);else clearReviewDock();});
reviewRoot.addEventListener('pointerleave',clearReviewDock);
function toggleReviewZoom(row){
 if(!reviewed||!row.isConnected)return;
 if(focusRow===row){closeReviewZoom(true);return;}
 closeReviewZoom();clearReviewDock();focusRow=row;
 const scenes=[...reviewRoot.querySelectorAll('.story-pair')];let index=scenes.indexOf(row);if(index<0)return;
 const overlay=document.createElement('div');overlay.id='story-focus-overlay';overlay.className='integrated-focus';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-labelledby','integrated-title');overlay.tabIndex=-1;
 overlay.innerHTML=`<div class="integrated-shell"><div class="integrated-heading"><div class="integrated-picture"><img id="integrated-scene-img" alt=""></div><div class="integrated-caption"><h2 id="integrated-title"></h2><p id="integrated-meta"></p></div><button type="button" data-close aria-label="返回課文大意">返回課文大意</button></div><div class="integrated-content"><div class="integrated-reader-wrap"><div class="integrated-reader"><div class="integrated-paper"><img id="integrated-book-img" alt=""><div id="integrated-marks" aria-hidden="true"></div><svg class="summary-ink" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-label="段落螢光筆標記"></svg></div></div><details class="integrated-pages page-float compact-menu"><summary id="integrated-page-label" title="拖曳移動，點選換頁">頁碼</summary><div class="menu-panel page-options" id="integrated-page-list"></div></details><div class="integrated-zoom" aria-label="課文縮放"><button type="button" data-zoom="out" aria-label="縮小課文">−</button><button type="button" data-zoom="reset" aria-label="恢復課文原尺寸">100%</button><button type="button" data-zoom="in" aria-label="放大課文">＋</button></div></div><div class="integrated-summary"><div id="integrated-para-list" role="group" aria-label="選擇意義段"></div><button type="button" class="summary-show" data-summary-toggle aria-pressed="true">隱藏參考大意</button><div class="integrated-summary-body"><span id="integrated-summary-label"></span><div id="integrated-summary-text"></div></div><label class="summary-note-label">書寫備註<textarea data-summary-note rows="2" placeholder="補充連接語句，整理自己的段落大意"></textarea></label></div></div><div class="scene-navigation integrated-navigation"><button type="button" data-prev>↑ 上一幕</button><span role="status"></span><button type="button" data-next>↓ 下一幕</button><button type="button" data-full-reader>完整課本筆記</button></div></div><div class="summary-floating-ink"><button type="button" id="summary-pen" aria-label="展開段落畫筆" title="展開段落畫筆" aria-controls="summary-ink-dock" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m4 20 4-1L20 7l-3-3L5 16l-1 4Zm10-13 3 3M4 20h16"/></svg></button><div class="summary-ink-dock" id="summary-ink-dock" role="toolbar" aria-label="段落書寫工具" hidden><button type="button" data-summary-highlight aria-pressed="false" title="螢光筆（再次點擊返回瀏覽）" aria-label="螢光筆"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 14 9-9 4 4-9 9H8zM8 14l-4 4v3h3l4-4M3 22h10"/></svg></button><button type="button" data-summary-undo title="復原" aria-label="復原"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5M4 9h9a7 7 0 0 1 7 7v3"/></svg></button></div></div>`;
 document.body.append(overlay);focusOverlay=overlay;requestAnimationFrame(()=>window.placeFloatingPen?.());
 const q=sel=>overlay.querySelector(sel),prev=q('[data-prev]'),next=q('[data-next]');let page=120,para=1,readerZoom=1;const reader=q('.integrated-reader'),paper=q('.integrated-paper');function fitReader(){const w=reader.clientWidth,h=reader.clientHeight;const stacked=matchMedia('(max-width:760px),(max-height:530px)').matches;const base=stacked?Math.min(w,500):Math.min(w,h*1510/1893);if(base>0){paper.style.width=Math.round(base*readerZoom)+'px';paper.style.height='auto';reader.classList.toggle('zoomed-reader',readerZoom>1);}q('[data-zoom=reset]').textContent=Math.round(readerZoom*100)+'%';q('[data-zoom=out]').disabled=readerZoom<=.75;q('[data-zoom=in]').disabled=readerZoom>=3;}function zoomReader(v){readerZoom=Math.max(.75,Math.min(3,v));fitReader();if(readerZoom===1){reader.scrollTop=0;reader.scrollLeft=0;}}

 const ink=q('.summary-ink'),note=q('[data-summary-note]'),highlight=q('[data-summary-highlight]'),toggleSummary=q('[data-summary-toggle]');let stroke=null,strokeKey=null;
 const workKey=()=>page+':'+para;const work=()=>summaryWork[workKey()]||(summaryWork[workKey()]={strokes:[],note:''});
 function drawSummaryInk(){ink.replaceChildren();for(const line of work().strokes){const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','M'+line.map(p=>p.join(' ')).join(' L'));path.setAttribute('stroke','#f8d51a');path.setAttribute('stroke-opacity','.42');path.setAttribute('stroke-width','25');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');path.setAttribute('fill','none');ink.append(path);}}
 function pos(e){const r=ink.getBoundingClientRect();return [Math.round(Math.max(0,Math.min(1000,(e.clientX-r.left)/r.width*1000))),Math.round(Math.max(0,Math.min(1000,(e.clientY-r.top)/r.height*1000)))];}
 const summaryPen=q('#summary-pen'),summaryDock=q('#summary-ink-dock');
 const summaryBrowse=document.createElement('button');summaryBrowse.type='button';summaryBrowse.dataset.summaryBrowse='';summaryBrowse.textContent='瀏覽';summaryDock.append(summaryBrowse);const summarySource=mountRadialInk(summaryDock,summaryPen,[{id:'browse',label:'瀏覽',direct:'[data-summary-browse]'},{id:'highlight',label:'螢光筆',direct:'[data-summary-highlight]'},{id:'undo',label:'復原',direct:'[data-summary-undo]'}]);summaryBrowse.onclick=()=>{highlight.setAttribute('aria-pressed','false');ink.classList.remove('inking');summaryDock._radialRefresh();};
 summaryPen.onclick=()=>{const open=summaryDock.hidden;summaryDock.hidden=!open;summaryPen.setAttribute('aria-expanded',String(open));summaryPen.title=open?'收合段落畫筆':'展開段落畫筆';summaryPen.setAttribute('aria-label',summaryPen.title);if(!open){highlight.setAttribute('aria-pressed','false');ink.classList.remove('inking');}};
highlight.onclick=()=>{const on=highlight.getAttribute('aria-pressed')!=='true';highlight.setAttribute('aria-pressed',String(on));ink.classList.toggle('inking',on);summaryDock._radialRefresh();};
 q('[data-summary-undo]').onclick=()=>{work().strokes.pop();drawSummaryInk();scheduleSave();};
 ink.addEventListener('pointerdown',e=>{if(!ink.classList.contains('inking')||!e.isPrimary)return;e.preventDefault();e.stopPropagation();stroke=[pos(e),pos(e)];strokeKey=workKey();work().strokes.push(stroke);try{ink.setPointerCapture(e.pointerId)}catch(_){}drawSummaryInk();});
 ink.addEventListener('pointermove',e=>{if(!stroke||strokeKey!==workKey())return;e.preventDefault();const p=pos(e);if(stroke.length<500)stroke.push(p);drawSummaryInk();});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])ink.addEventListener(type,()=>{if(stroke){stroke=null;strokeKey=null;scheduleSave();}});
 note.addEventListener('input',()=>{work().note=note.value;scheduleSave();});
 toggleSummary.onclick=()=>{const body=q('.integrated-summary-body');body.hidden=!body.hidden;toggleSummary.textContent=body.hidden?'顯示參考大意':'隱藏參考大意';toggleSummary.setAttribute('aria-pressed',String(!body.hidden));if(!body.hidden)requestAnimationFrame(fitIntegratedText);};
 function fitIntegratedText(){
  const text=q('#integrated-summary-text');text.style.fontSize='';
  if(getComputedStyle(text).writingMode==='horizontal-tb')return;
  let size=parseFloat(getComputedStyle(text).fontSize);
  while((text.scrollWidth>text.clientWidth+1||text.scrollHeight>text.clientHeight+1)&&size>20){text.style.fontSize=(--size)+'px';}
 }
 const fitObserver=new (window.ResizeObserver||class{observe(){} disconnect(){}})(fitIntegratedText);
 fitObserver.observe(q('.integrated-summary-body'));overlay._fitObserver=fitObserver;const readerObserver=new (window.ResizeObserver||class{observe(){} disconnect(){}})(fitReader);readerObserver.observe(q('.integrated-reader-wrap'));overlay._readerObserver=readerObserver;requestAnimationFrame(fitReader);
 function paintPage(target,preferred){
  const link=SCENE_LINKS[index];if(!link.pages.includes(target))return;
  const data=BOOK_DATA.find(b=>b.page===target);if(!data)return;
  page=target;const available=link.byPage[page];para=available.includes(preferred)?preferred:available[0];
  const img=q('#integrated-book-img');if(img.getAttribute('src')!==data.img)img.src=data.img;img.alt=`課本第${page}頁`;
  q('#integrated-page-label').textContent=`第 ${page} 頁 ▾`;
  q('#integrated-page-list').innerHTML=link.pages.map(p=>`<button type="button" data-integrated-page="${p}" aria-pressed="${p===page}">${p}</button>`).join('');
  q('#integrated-para-list').innerHTML=available.map(n=>`<button type="button" data-integrated-para="${n}" aria-pressed="${n===para}">${NU[n-1]} 大意</button>`).join('');
  q('#integrated-para-list').hidden=available.length<2;
  q('#integrated-summary-label').textContent=NU[para-1]+'大意';q('#integrated-summary-text').textContent=DA[para-1];fitIntegratedText();
  note.value=work().note;drawSummaryInk();q('#integrated-marks').innerHTML=data.marks.map(m=>`${m.label?`<span class="book-structure" style="left:${m.x}%;top:${m.labelY}%">${m.label}</span>`:''}<span class="book-num${m.num===para?' active-para':''}" style="left:${m.x}%;top:${m.numY}%">${m.num}</span>`).join('');
 }
 function showScene(position){
  if(position<0||position>=scenes.length)return;
  focusRow?.setAttribute('aria-expanded','false');index=position;focusRow=scenes[index];focusRow.setAttribute('aria-expanded','true');
  const link=SCENE_LINKS[index],id=AN[index];q('#integrated-scene-img').src=IM['k'+id];q('#integrated-title').textContent=(index+1)+'．'+STORY_HT[index];
  q('#integrated-meta').textContent='課本第'+STORY_PAGES[index]+'頁｜選擇頁碼與段落大意';
  paintPage(link.start,link.primary);prev.disabled=index===0;next.disabled=index===scenes.length-1;q('[role=status]').textContent=`第 ${index+1}／${scenes.length} 幕`;
  if(document.activeElement===prev&&prev.disabled)next.focus();if(document.activeElement===next&&next.disabled)prev.focus();
 }
 showScene(index);
 overlay.addEventListener('click',e=>{
  e.stopPropagation();const target=e.target.closest('button');
  if(target?.matches('[data-prev]'))showScene(index-1);
  else if(target?.matches('[data-next]'))showScene(index+1);
  else if(target?.matches('[data-close]')||e.target===overlay)closeReviewZoom(true);
  else if(target?.matches('[data-zoom]'))zoomReader(target.dataset.zoom==='reset'?1:readerZoom+(target.dataset.zoom==='in'?.25:-.25));
  else if(target?.matches('[data-integrated-page]')){const n=Number(target.dataset.integratedPage);paintPage(n,para);q('.integrated-pages').open=false;q('#integrated-page-label').focus();}
  else if(target?.matches('[data-integrated-para]')){const n=Number(target.dataset.integratedPara);paintPage(page,n);q(`[data-integrated-para="${n}"]`)?.focus();}
  else if(target?.matches('[data-full-reader]')){closeReviewZoom();bookShown=true;summaryShown=true;changeBook(BOOK_DATA.findIndex(x=>x.page===page));renderBook();navigate(2);}
 });
 overlay.addEventListener('keydown',e=>{
  e.stopPropagation();
  if(e.target.matches('textarea,input'))return;if(e.key==='Escape'){e.preventDefault();closeReviewZoom(true);}
  else if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();showScene(index+(e.key==='ArrowUp'?-1:1));}
  else if(e.key==='Tab'){const buttons=[...overlay.querySelectorAll('button:not(:disabled),summary,textarea')].filter(x=>x.getClientRects().length);if(!buttons.length)return;const current=buttons.indexOf(document.activeElement);e.preventDefault();buttons[current<0?(e.shiftKey?buttons.length-1:0):(current+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus();}
 });
 overlay.focus({preventScroll:true});SFX.pick();
}
reviewRoot.addEventListener('click',e=>{const row=e.target.closest('.story-pair');if(row)toggleReviewZoom(row);});
reviewRoot.addEventListener('keydown',e=>{const row=e.target.closest('.story-pair');if(row&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();toggleReviewZoom(row);}});
document.addEventListener('click',e=>{if(!e.target.closest('#rc1 .story-pair,#story-focus-overlay')){closeReviewZoom();clearReviewDock();}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeReviewZoom(true);clearReviewDock();}});
window.addEventListener('resize',clearReviewDock);

/* Active lesson modules are defined below; retired role-play/form modules removed. */
const n0=/^#t[0-5]$/.test(location.hash)?Number(location.hash.slice(2)):0;

/* 課文結構筆記：課本圖像 + 教師手冊位置標註 */
const BOOK_DATA=[{"page":120,"img":"assets/b912d067204b79ba.webp","marks":[{"num":1,"label":"背景","x":53.7558,"labelY":1.4894,"numY":9.9455},{"num":2,"label":"開始","x":33.3333,"labelY":1.4894,"numY":9.9455}]},{"page":121,"img":"assets/27ddf2b4c42b360a.webp","marks":[{"num":3,"label":"發展","x":57.8638,"labelY":1.4894,"numY":9.9455}]},{"page":122,"img":"assets/a1bdf215f13aedea.webp","marks":[{"num":4,"label":"","x":79.3427,"labelY":1.4895,"numY":9.9456},{"num":5,"label":"","x":52.1126,"labelY":1.4895,"numY":9.9456}]},{"page":123,"img":"assets/733d7e57efe72995.webp","marks":[{"num":6,"label":"高潮","x":34.1549,"labelY":1.4895,"numY":9.9456}]},{"page":124,"img":"assets/44121c31931ae399.webp","marks":[]},{"page":125,"img":"assets/f009e709482ae804.webp","marks":[{"num":7,"label":"結局","x":53.4037,"labelY":32.3572,"numY":40.8133}]}];
const SUMMARY_POS={
120:[{n:1,x:57.5,y:19,h:65},{n:2,x:.8,y:18,h:64}],
121:[{n:3,x:.8,y:17,h:69}],
122:[{n:4,x:92.1,y:15,h:65},{n:5,x:.5,y:15,h:73}],
123:[{n:6,x:.7,y:17,h:68}],
124:[],
125:[{n:7,x:.8,y:43,h:48}]
};
let bookIndex=0, bookShown=false, summaryShown=false;
function renderBook(){
 runHooks('beforeBook');
 const p=BOOK_DATA[bookIndex];
 document.querySelector('.main-pages summary').textContent='第 '+p.page+' 頁 ▾';
 const img=$('#book-img'); if(img.getAttribute('src')!==p.img)img.src=p.img; img.alt=`課本第${p.page}頁`;
 H($('#book-pages'),BOOK_DATA.map((b,i)=>`<button type="button" data-book-page="${i}" class="${i===bookIndex?'sel':''}" aria-current="${i===bookIndex?'page':'false'}">${b.page}</button>`).join(''));
 H($('#book-annotations'),p.marks.map(m=>`${m.label?`<span class="book-structure" style="left:${m.x}%;top:${m.labelY}%">${m.label}</span>`:''}<span class="book-num" style="left:${m.x}%;top:${m.numY}%">${m.num}</span>`).join(''));
 H($('#book-summaries'),(SUMMARY_POS[p.page]||[]).map(m=>`<div class="book-summary" data-side="${m.x>50?'right':'left'}" style="top:4%;height:92%" aria-label="第${m.n}段大意"><span class="book-summary-title">${NU[m.n-1]}大意</span>${DA[m.n-1]}</div>`).join(''));
 $('#book-stage').classList.toggle('has-summary',summaryShown && (SUMMARY_POS[p.page]||[]).length>0);
 $('#book-annotations').hidden=!bookShown; $('#book-overview').hidden=!bookShown;$('#book-summaries').hidden=!summaryShown;
 $('#book-summary-toggle').textContent=summaryShown?'隱藏大意':'顯示大意';$('#book-summary-toggle').setAttribute('aria-pressed',summaryShown);
 $('#book-prev').disabled=bookIndex===0; $('#book-next').disabled=bookIndex===BOOK_DATA.length-1;
 $('#book-toggle').textContent=bookShown?'隱藏課本筆記':'顯示課本筆記'; $('#book-toggle').setAttribute('aria-pressed',bookShown);$('#book-frame').setAttribute('aria-pressed',bookShown);
 requestAnimationFrame(()=>{sizeBook();fitBookSummaries()});
 $('#book-status').textContent=`課本第 ${p.page} 頁｜${bookShown||summaryShown?[bookShown?'筆記顯示中':'',summaryShown?'大意顯示中':''].filter(Boolean).join('・')+(p.page===124?'（本頁延續高潮，沒有新段落標記）':''):'課本原貌'}`;
 runHooks('afterBook');scheduleSave();
}
function fitBookSummaries(){
 if(!summaryShown)return;
 if(matchMedia('(max-width:849px), (max-height:599px)').matches){document.querySelectorAll('.book-summary').forEach(el=>el.style.fontSize='');return;}
 document.querySelectorAll('.book-summary').forEach(el=>{
  el.style.fontSize='';
  let size=parseFloat(getComputedStyle(el).fontSize);
  while((el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1)&&size>18){size-=1;el.style.fontSize=size+'px';}
 });
}
const summaryResize=new (window.ResizeObserver||class{observe(){}})(()=>fitBookSummaries());
summaryResize.observe($('#book-stage'));
$('#book-img').addEventListener('load',fitBookSummaries);
function changeBook(i){if(validIndex(i,BOOK_DATA.length)&&i!==bookIndex){runHooks('beforePage',i);bookIndex=i;renderBook();}}
function toggleBook(){bookShown=!bookShown;renderBook();}
$('#book-prev').onclick=()=>changeBook(bookIndex-1); $('#book-next').onclick=()=>changeBook(bookIndex+1);
$('#book-pages').onclick=e=>{const b=e.target.closest('[data-book-page]');if(b)changeBook(+b.dataset.bookPage)};
$('#book-toggle').onclick=toggleBook;$('#book-summary-toggle').onclick=()=>{summaryShown=!summaryShown;renderBook();};$('#book-frame').onclick=null;
$('#book-frame').onkeydown=null;
renderBook();


function sizeBook(){
 const stage=$('#book-stage'); if(!stage||!stage.clientHeight)return;
 const max=summaryShown && !document.body.classList.contains('tablet-reading') && (SUMMARY_POS[BOOK_DATA[bookIndex].page]||[]).length ? stage.clientWidth*.50 : stage.clientWidth;
 stage.style.setProperty('--page-width',Math.floor(Math.min(max,stage.clientHeight*1510/1893))+'px');
}
const bookFit=new (window.ResizeObserver||class{observe(){}})(()=>{sizeBook();fitBookSummaries()});bookFit.observe($('#book-stage'));
const ROOM_URI='assets/08cccbb89af6cdbb.webp',DOOR_URI='assets/b9908d9e44bed4b1.webp';
const UNLIT_URI="assets/9e8ebc2d28f42cd5.webp";
/* Legacy transition images are not preloaded. */
const STORY_ART={"version":"1.2","roles":{"father":{"neutral":{"label":"常態（自然微笑）","file":"characters/father/father_neutral.webp","src":"assets/fb44b61414239403.webp"},"tired":{"label":"疲憊","file":"characters/father/father_tired.webp","src":"assets/9258698ddbb2d684.webp"},"serious":{"label":"嚴肅期許","file":"characters/father/father_serious.webp","src":"assets/5708af6f6eca6480.webp"},"angry":{"label":"生氣責備","file":"characters/father/father_angry.webp","src":"assets/8266f3b70c9ac4b5.webp"},"disappointed":{"label":"失望憂心","file":"characters/father/father_disappointed.webp","src":"assets/5e055abf2115d372.webp"},"surprised":{"label":"震驚","file":"characters/father/father_surprised.webp","src":"assets/18232b35faa3575c.webp"},"remorseful":{"label":"懊悔落淚","file":"characters/father/father_remorseful.webp","src":"assets/e7e2d8b26bae50b7.webp"},"resting":{"label":"安然休息","file":"characters/father/father_resting.webp","src":"assets/7e7cacdc5156370f.webp"},"affectionate":{"label":"慈愛溫柔","file":"characters/father/father_affectionate.webp","src":"assets/8579ca4cb638b1a1.webp"}},"syrio":{"neutral":{"label":"常態（自然微笑）","file":"characters/syrio/syrio_neutral.webp","src":"assets/6a410f4efa5297a7.webp"},"hopeful":{"label":"期待","file":"characters/syrio/syrio_hopeful.webp","src":"assets/1feaaa3cd978d9ee.webp"},"determined":{"label":"下定決心","file":"characters/syrio/syrio_determined.webp","src":"assets/c6f2d32336182e2e.webp"},"pleased":{"label":"暗自歡喜","file":"characters/syrio/syrio_pleased.webp","src":"assets/b43c291bcc9bc1ac.webp"},"exhausted":{"label":"疲倦","file":"characters/syrio/syrio_exhausted.webp","src":"assets/0a295fce285ebf82.webp"},"frightened":{"label":"驚慌","file":"characters/syrio/syrio_frightened.webp","src":"assets/66794f09b3c10927.webp"},"hurt":{"label":"委屈難過","file":"characters/syrio/syrio_hurt.webp","src":"assets/39747dfbc64ecfa6.webp"},"conflicted":{"label":"內心掙扎","file":"characters/syrio/syrio_conflicted.webp","src":"assets/f83c5480f3c18014.webp"},"relieved":{"label":"感動釋然","file":"characters/syrio/syrio_relieved.webp","src":"assets/1306dc5e7850eb95.webp"}}},"transitions":{"door":{"duration_ms":1000,"frames":[{"file":"transitions/door/00_door.webp","at_ms":0,"src":"assets/3063b76206cc4f43.webp"},{"file":"transitions/door/01_door.webp","at_ms":100,"src":"assets/2bcb92349e101456.webp"},{"file":"transitions/door/02_door.webp","at_ms":220,"src":"assets/7b9cfde4e83448c3.webp"},{"file":"transitions/door/03_door.webp","at_ms":340,"src":"assets/5b65bcb38ef59414.webp"},{"file":"transitions/door/04_door.webp","at_ms":470,"src":"assets/5ff00bd6c38323b6.webp"},{"file":"transitions/door/05_door.webp","at_ms":610,"src":"assets/0a0f8e1477aa719d.webp"},{"file":"transitions/door/06_door.webp","at_ms":740,"src":"assets/6e542788cd9e72d0.webp"},{"file":"transitions/door/07_door.webp","at_ms":860,"src":"assets/84afef5f53ec8761.webp"}],"audio":"audio/door.wav","audioSrc":"assets/5360bb0ba7fced40.wav"},"lamp":{"duration_ms":1000,"dark":"transitions/lamp/lamp_dark.webp","lit":"transitions/lamp/lamp_lit.webp","strikes_ms":[140,360,600],"ignite_ms":600,"spark_position_percent":[62,55],"audio":"audio/lamp.wav","audioSrc":"assets/fda8d25d8dadd55b.wav","darkSrc":"assets/9e8ebc2d28f42cd5.webp","litSrc":"assets/f62e9db499767691.webp"},"reflection":{"duration_ms":1000,"frames":[{"file":"transitions/reflection/00_wall.webp","at_ms":0,"src":"assets/8fcac4affd309205.webp"},{"file":"transitions/reflection/01_wall.webp","at_ms":150,"src":"assets/39309717c965ac9d.webp"},{"file":"transitions/reflection/02_wall.webp","at_ms":305,"src":"assets/cf6e0d2e7b258bce.webp"},{"file":"transitions/reflection/03_wall.webp","at_ms":460,"src":"assets/18e3c89607fe52d5.webp"},{"file":"transitions/reflection/04_wall.webp","at_ms":625,"src":"assets/0b507efc0afaacec.webp"},{"file":"transitions/reflection/05_wall.webp","at_ms":780,"src":"assets/656e32dd536bec33.webp"}],"audio":"audio/reflection.wav","audioSrc":"assets/a29892cd45940443.wav"},"letter":{"duration_ms":1000,"frames":[{"file":"transitions/letter/00_folded.webp","at_ms":0,"src":"assets/e27ea9875201c1c9.webp"},{"file":"transitions/letter/01_unfolding.webp","at_ms":170,"src":"assets/8973528cff32a060.webp"},{"file":"transitions/letter/02_blank.webp","at_ms":350,"src":"assets/75f69cfda15e4059.webp"},{"file":"transitions/letter/03_writing.webp","at_ms":540,"src":"assets/aea00f9a80dc111a.webp"},{"file":"transitions/letter/04_written.webp","at_ms":760,"src":"assets/addb9588bad5b9cf.webp"}],"audio":"audio/letter.wav","audioSrc":"assets/page-turn-v4110.wav"}},"backgrounds":{"desktop_16x9":"backgrounds/desktop_16x9.webp","tablet_3x4":"backgrounds/tablet_3x4.webp","phone_9x16":"backgrounds/phone_9x16.webp","tablet_4x3":"backgrounds/tablet_4x3.webp"},"note":"常態 neutral：自然放鬆、嘴角微微上揚。情緒是教學用的視覺詮釋，不是課文的逐字分類。","scene_presets":[{"scene":1,"father":"tired","syrio":"hopeful"},{"scene":2,"father":"neutral","syrio":"pleased"},{"scene":3,"father":"angry","syrio":"hurt"},{"scene":4,"father":"disappointed","syrio":"conflicted"},{"scene":5,"father":"surprised","syrio":"frightened"},{"scene":6,"father":"remorseful","syrio":"relieved"},{"scene":7,"father":"resting","syrio":"relieved"}],"backgroundSources":{"desktop_16x9":"assets/8bcf0742164d10a6.webp","tablet_3x4":"assets/5221298ebfb82840.webp","phone_9x16":"assets/b17dba31a1dcff39.webp","tablet_4x3":"assets/e1079f784395c155.webp"},"art_direction":{"character_style":"approved warm watercolor front-facing chibi; fixed hair, eyebrows, moustache, freckles, outfit; keep approved eight emotional assets byte-identical","neutral":"gentle closed-mouth smile; eyes relaxed; no letters, pictograms or labels in portraits","transition_style":"no embedded title, timecode, sound word or instructional text; each scene focuses on one event","lamp":"original fixed glass chimney and brass-base table oil lamp, never a handheld lantern","audio":"independent WAV; three match strikes, third lights the lamp; door latch and hinge; respect mute","reflection":"Anxious father and son sit on either side of a wall; turn toward one another with gentle but unresolved sadness, never smiling."}};
window.STORY_ART=STORY_ART;window.getExpressionAsset=(role,emotion="neutral")=>{const r=STORY_ART.roles[role];return r?(r[emotion]||r.neutral).src:""};

const ART_TRANSITION_SCALE=1.5;
const artAudio=new Map();
/* Decode only the next transition, never every frame on startup. */
function playArtSound(key,enabled=true){if(!enabled)return;try{let a=artAudio.get(key);if(!a){a=new Audio(STORY_ART.transitions[key].audioSrc);a.volume=.72;artAudio.set(key,a);}a.currentTime=0;a.play().catch(()=>{});}catch(_){}}
function playArtTransition(root,key,enabled=true){
 const data=STORY_ART.transitions[key],reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const frames=key==='lamp'?[{src:data.darkSrc,at_ms:0},{src:data.litSrc,at_ms:Math.round(data.ignite_ms*ART_TRANSITION_SCALE)}]:data.frames.map(f=>({...f,at_ms:Math.round((f.at_ms||0)*ART_TRANSITION_SCALE)}));
 root.className=root.id==='preview'?'art-preview-overlay active art-transition':'active art-transition';root.innerHTML='';
 const scene=document.createElement('div');scene.className='art-scene art-'+key;scene.style.setProperty('--art-backdrop',`url("${frames[frames.length-1].src}")`);
 const stage=document.createElement('div');stage.className='art-stage';
 const images=frames.map((f,i)=>{let img=document.createElement('img');img.src=f.src;img.alt='';if(i===(reduced?frames.length-1:0))img.classList.add('current');stage.append(img);return img;});
 scene.append(stage);root.append(scene);const timers=[];
 if(!reduced){frames.slice(1).forEach((f,i)=>timers.push(setTimeout(()=>{images[i].classList.remove('current');images[i+1].classList.add('current');},f.at_ms)));
 if(key==='lamp'){let flash=document.createElement('div'),match=document.createElement('div');flash.className='art-flash';match.className='art-match';stage.append(match,flash);data.strikes_ms.map(ms=>Math.round(ms*ART_TRANSITION_SCALE)).forEach((ms,i)=>{timers.push(setTimeout(()=>{match.className='art-match';void match.offsetWidth;match.classList.add('strike');},Math.max(0,ms-60)));timers.push(setTimeout(()=>{flash.className='art-flash';void flash.offsetWidth;flash.classList.add(i===2?'ignite':'pulse');},ms));});}}
 playArtSound(key,enabled);
 return ()=>timers.forEach(clearTimeout);
}
let moving=false;
function navigate(n){
 if(n===4)n=5;
 if(moving||n===cur||!validIndex(n,6)||studentRole)return;
 const from=cur,overlay=$('#scene-transition');moving=true;
 const art=from===0&&n===1?'door':(from===1||from===2)&&n===3?'lamp':from===3&&n===5?'letter':null;
 const duration=art?1500:420;
 let stop=()=>{};
 const clear=()=>{try{stop();}finally{overlay.className='';H(overlay,'');moving=false;}};
 setTimeout(clear,duration);
 setTimeout(()=>{try{go(n);}catch(err){console.error(err);clear();}},art?1200:240);
 try{if(art)stop=playArtTransition(overlay,art,snd);else{overlay.className='active simple';H(overlay,'');}if((from===1||from===2)&&n===3)mark(2);}catch(err){console.warn('過場載入失敗',err);clear();go(n);}
}

go(n0>=0&&n0<=5?n0:0);


/* Lightweight, touch-friendly 120-degree pen palette. Existing drawing engines remain unchanged. */
function mountRadialInk(dock,anchor,categories){
 const paths={browse:'<path d="M5 3l14 11-7 1-3 6Z"/>',highlight:'<path d="m8 14 9-9 4 4-9 9H8zM8 14l-4 4v3h3l4-4M3 22h10"/>',undo:'<path d="M9 14 4 9l5-5M4 9h9a7 7 0 0 1 7 7v3"/>'};
 const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[k]||paths.browse}</svg>`;
 const source=document.createElement('div');source.className='radial-source';while(dock.firstChild)source.append(dock.firstChild);
 const global=categories.length===6, browseCategory=categories.find(c=>c.id==='browse');
 if(global){categories=categories.filter(c=>c.id!=='browse');categories.splice(2,0,{id:'width',label:'粗細與筆跡',match:b=>/^(width:|shape:)/.test(b.dataset.ink||'')});}
 dock.classList.add('radial-dock');const uid=global?'globalGold':'summaryGold';
 dock.innerHTML=`<svg class="radial-fan" aria-hidden="true"><defs><linearGradient id="${uid}Cream" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#fff9eb"/><stop offset=".45" stop-color="#f8e8ce"/><stop offset="1" stop-color="#e9cfa5"/></linearGradient><linearGradient id="${uid}Gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a96a20"/><stop offset=".25" stop-color="#ffdf92"/><stop offset=".52" stop-color="#b77d25"/><stop offset=".78" stop-color="#ffe8a6"/><stop offset="1" stop-color="#9f661d"/></linearGradient></defs><g class="main-arc"><path/></g><g class="secondary-arc" data-strip="0"><path/></g><g class="secondary-arc" data-strip="1"><path/></g></svg><div class="radial-options" hidden><div class="radial-heading"></div></div>`;
 const panel=dock.querySelector('.radial-options'),heading=panel.firstElementChild,fan=dock.querySelector('.radial-fan'),fanPath=fan.querySelector('.main-arc path'),strips=[...fan.querySelectorAll('.secondary-arc')];panel.append(source);
 for(const p of fan.querySelectorAll('g path')){p.style.fill=`url(#${uid}Cream)`;p.style.stroke=`url(#${uid}Gold)`;p.style.strokeWidth='3';}
 const nodes=categories.map((c,i)=>{const b=document.createElement('button');b.type='button';b.className='radial-category';b.dataset.radial=c.id;b.title=c.label;b.setAttribute('aria-label',c.label);if(['pen','highlight','width','eraser','undo','redo'].includes(c.id)){b.dataset.art=c.id;b.style.setProperty('--button-art',`var(--art-${c.id})`);}b.innerHTML=icon(c.id)+`<small>${c.label}</small>`;b.style.setProperty('--delay',i*18+'ms');dock.append(b);return b;});
 let browse=null;if(global){browse=document.createElement('button');browse.type='button';browse.className='radial-browse';browse.title='返回瀏覽模式';browse.setAttribute('aria-label',browse.title);browse.innerHTML=icon('browse');dock.append(browse);browse.onclick=()=>{source.querySelector('[data-ink=reset]')?.click();active='';refresh();layout();};}
 let active='';function selected(c){return c.direct?source.querySelector(c.direct):null;}
 function refresh(){for(let i=0;i<categories.length;i++){const c=categories[i],b=nodes[i],direct=selected(c);if(c.direct){b.disabled=!direct||direct.disabled;b.removeAttribute('aria-expanded');b.setAttribute('aria-pressed',String(direct?.getAttribute('aria-pressed')==='true'));}else{b.setAttribute('aria-expanded',String(active===c.id));b.setAttribute('aria-pressed',String(!!c.selected?.(source)));}}
 if(browse)browse.setAttribute('aria-pressed',String(source.querySelector('[data-ink=reset]')?.getAttribute('aria-pressed')==='true'));const c=categories.find(c=>c.id===active&&!c.direct);panel.hidden=!c;if(!c){strips.forEach(g=>g.classList.remove('is-visible'));return;}heading.textContent=c.label;for(const b of source.querySelectorAll('button'))b.classList.toggle('radial-filtered',!(c.match(b)&&(!['pen','highlight'].includes(c.id)||(b.classList.contains('swatch')||b.classList.contains('thick')))&&(c.id!=='eraser'||!b.classList.contains('thick'))));for(const g of source.querySelectorAll('.ink-group')){const visible=[...g.querySelectorAll('button')].some(b=>!b.classList.contains('radial-filtered')&&!b.hidden);g.classList.toggle('radial-filtered',!visible);}}
 function layout(){if(dock.hidden||!anchor.getClientRects().length)return;const ar=anchor.getBoundingClientRect(),vw=innerWidth,vh=innerHeight,span=2*Math.PI/3,rad=global?145:105,half=span/2,margin=27;let cx=ar.left+ar.width/2,cy=ar.top+ar.height/2;const preferred=Math.atan2(vh/2-cy,vw/2-cx),angles=Array.from({length:72},(_,i)=>i*Math.PI/36);const visible=panel.hidden?[]:[...source.querySelectorAll('button')].filter(b=>!b.hidden&&!b.classList.contains('radial-filtered')&&!b.closest('.ink-group[hidden]'));
 const color=visible.filter(b=>b.classList.contains('swatch')),widths=visible.filter(b=>b.classList.contains('thick')),other=visible.filter(b=>!color.includes(b)&&!widths.includes(b));
 // Independent concentric strips: colour first, then thickness. On narrow displays split the outer arc by angle; other controls sit on the inner strip.
 const outer=rad+70,groups=[];if(color.length)groups.push({items:color,r:outer,start:-half,end:widths.length?half/3:half});if(widths.length)groups.push({items:widths,r:outer,start:color.length?half*.40:-half,end:half});if(other.length)groups.push({items:other,r:widths.length?rad-66:outer,start:-half,end:half});
 // If both colour and thickness occupy the outer radius, use two concentric rings if there are six colours. Width options use the inner radius with shape controls on a separate side when needed.
 const ptsFor=(d,r,n,a,b)=>Array.from({length:n},(_,i)=>{let t=d+(n===1?(a+b)/2:a+(b-a)*(i+.5)/n);return [r*Math.cos(t),r*Math.sin(t)];});
 const outline=(d,r,a,b)=>Array.from({length:33},(_,i)=>{let t=d+a+(b-a)*i/32;return [r*Math.cos(t),r*Math.sin(t)];});
 let best=null;for(const d of angles){const main=ptsFor(d,rad,nodes.length,-half,half);const gp=groups.map(g=>ptsFor(d,g.r,g.items.length,g.start,g.end));const all=[...main,...gp.flat(),...outline(d,rad+28,-half,half),...groups.flatMap(g=>outline(d,g.r+24,g.start,g.end))];let minX=Math.min(-margin,...all.map(p=>p[0]-4)),maxX=Math.max(margin,...all.map(p=>p[0]+4)),minY=Math.min(-margin,...all.map(p=>p[1]-4)),maxY=Math.max(margin,...all.map(p=>p[1]+4));const clamp=(v,l,h)=>Math.max(l,Math.min(Math.max(l,h),v));let x=clamp(cx,4-minX,vw-4-maxX),y=clamp(cy,4-minY,vh-4-maxY);const loss=Math.hypot(x-cx,y-cy)*3+Math.abs(Math.atan2(Math.sin(d-preferred),Math.cos(d-preferred)))*2+Math.max(0,maxX-minX-vw+8)*50+Math.max(0,maxY-minY-vh+8)*50;if(!best||loss<best.loss)best={d,main,gp,x,y,loss};}
 const {d,main,gp,x,y}=best; // Shift the hub as a unit only when screen edge requires it; never independently clamp arc buttons.
 if(Math.abs(x-cx)>.5||Math.abs(y-cy)>.5){const wrap=anchor.parentElement;wrap.style.left=(ar.left+x-cx)+'px';wrap.style.top=(ar.top+y-cy)+'px';wrap.style.bottom='auto';cx=x;cy=y;}
 const at=(r,t)=>`${(cx+r*Math.cos(t)).toFixed(2)} ${(cy+r*Math.sin(t)).toFixed(2)}`;
 // Annular sector with independently rounded caps (small quadratic corner fillets).
 function arc(r0,r1,a,b){const f=.034;return `M${at(r0+4,a)} L${at(r1-4,a)} Q${at(r1,a)} ${at(r1,a+f)} A${r1} ${r1} 0 0 1 ${at(r1,b-f)} Q${at(r1,b)} ${at(r1-4,b)} L${at(r0+4,b)} Q${at(r0,b)} ${at(r0,b-f)} A${r0} ${r0} 0 0 0 ${at(r0,a+f)} Q${at(r0,a)} ${at(r0+4,a)} Z`;}
 fan.setAttribute('viewBox',`0 0 ${vw} ${vh}`);fanPath.setAttribute('d',arc(rad-28,rad+28,d-half,d+half));nodes.forEach((node,i)=>{const [px,py]=main[i],xx=cx+px,yy=cy+py;node.style.left=xx+'px';node.style.top=yy+'px';node.style.setProperty('--dx',-px*.6+'px');node.style.setProperty('--dy',-py*.6+'px');});
 // Browsing is a separate small button inside the opening, not attached to the central cross.
 if(browse){let opts=Array.from({length:36},(_,i)=>{const t=d+Math.PI/2+i*Math.PI/18;return [cx+52*Math.cos(t),cy+52*Math.sin(t)];});let q=opts.map(([x,y])=>{const loss=Math.max(0,23-x,x-vw+23,23-y,y-vh+23)*1000+gp.flat().reduce((sum,[px,py])=>sum+Math.max(0,46-Math.hypot(cx+px-x,cy+py-y))*10,0);return {x,y,loss};}).sort((a,b)=>a.loss-b.loss)[0];browse.style.left=q.x+'px';browse.style.top=q.y+'px';}
 strips.forEach((g,i)=>{g.classList.remove('is-visible');});groups.forEach((g,i)=>{g.items.forEach((b,j)=>{b.style.setProperty('--arc-x',(cx+gp[i][j][0])+'px');b.style.setProperty('--arc-y',(cy+gp[i][j][1])+'px');});if(i<2){strips[i].firstElementChild.setAttribute('d',arc(g.r-23,g.r+23,d+g.start,d+g.end));strips[i].classList.add('is-visible');}});
 }
 nodes.forEach((b,i)=>b.addEventListener('click',()=>{const c=categories[i];if(c.direct){selected(c)?.click();refresh();layout();return;}active=active===c.id?'':c.id;refresh();layout();}));
 dock._radialLayout=layout;dock._radialRefresh=()=>{refresh();if(!dock.hidden)layout();};dock._radialReset=()=>{active='';refresh();};const observer=new MutationObserver(()=>{if(dock.hidden){active='';refresh();}else{refresh();layout();}});observer.observe(dock,{attributes:true,attributeFilter:['hidden']});refresh();return source;
}

/* Shared draggable pen position; a drag never toggles the pen. */
(()=>{let pos=null,gesture=null,skipClick=null,skipUntil=0,touchClick=null,touchUntil=0;
 try{const v=JSON.parse(localStorage.getItem('shaonian-pen-position')||'null');if(Array.isArray(v)&&v.length===2&&v.every(n=>Number.isFinite(n)&&n>=0&&n<=1))pos=v;}catch(_){}
 const clamp=(v,a,b)=>Math.max(a,Math.min(Math.max(a,b),v));
 function place(){for(const button of document.querySelectorAll('#global-pen,#summary-pen')){if(!button.getClientRects().length)continue;const wrap=button.parentElement,dock=wrap.querySelector('[role=toolbar]');if(pos){const x=8+pos[0]*Math.max(0,innerWidth-button.offsetWidth-16),y=8+pos[1]*Math.max(0,innerHeight-button.offsetHeight-16);wrap.style.left=x+'px';wrap.style.top=y+'px';wrap.style.bottom='auto';}const r=button.getBoundingClientRect();if(dock&&!dock.hidden){if(dock._radialLayout){dock._radialLayout();continue;}let w=dock.offsetWidth,h=dock.offsetHeight;dock.style.left=clamp(r.left+r.width/2-w/2,8,innerWidth-w-8)+'px';dock.style.top=clamp(r.top-h-10>=8?r.top-h-10:r.bottom+10,8,innerHeight-h-8)+'px';dock.style.bottom='auto';}}}
 window.placeFloatingPen=place;
 document.addEventListener('pointerdown',e=>{const b=e.target.closest('#global-pen,#summary-pen');if(!b||!e.isPrimary||e.button!==0)return;skipClick=null;touchClick=null;const r=b.getBoundingClientRect();gesture={button:b,id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top,moved:false};},true);
 document.addEventListener('pointermove',e=>{const g=gesture;if(!g||g.id!==e.pointerId)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.moved&&Math.hypot(dx,dy)<7)return;if(!g.moved){try{g.button.setPointerCapture(e.pointerId)}catch(_){}}g.moved=true;g.button.classList.add('dragging');e.preventDefault();const maxX=Math.max(1,innerWidth-g.button.offsetWidth-16),maxY=Math.max(1,innerHeight-g.button.offsetHeight-16);pos=[clamp((g.left+dx-8)/maxX,0,1),clamp((g.top+dy-8)/maxY,0,1)];place();},true);
 function end(e){const g=gesture;if(!g||g.id!==e.pointerId)return;gesture=null;g.button.classList.remove('dragging');if(g.moved){skipClick=g.button;skipUntil=performance.now()+500;try{localStorage.setItem('shaonian-pen-position',JSON.stringify(pos))}catch(_){}e.preventDefault();try{g.button.releasePointerCapture(e.pointerId)}catch(_){}}else if(e.type==='pointerup'&&e.pointerType==='touch'){e.preventDefault();g.button.click();touchClick=g.button;touchUntil=performance.now()+700;}}
 document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);document.addEventListener('click',e=>{const b=e.target.closest('#global-pen,#summary-pen');if(!b)return;if((b===skipClick&&performance.now()<skipUntil)||(e.isTrusted&&b===touchClick&&performance.now()<touchUntil)){e.preventDefault();e.stopImmediatePropagation();skipClick=null;return;}requestAnimationFrame(place);},true);
 addEventListener('resize',place);document.addEventListener('fullscreenchange',()=>requestAnimationFrame(place));hooks.afterGo.push(()=>requestAnimationFrame(place));requestAnimationFrame(place);
})();

/* 離線書寫工具：每頁獨立、向量筆畫 + 像素遮罩 */
(()=>{
 const frame=$('#book-frame'), paper=$('#book-paper'), bookCanvas=$('#book-ink'), stage=$('#book-stage'), dock=$('#ink-dock'), menu=$('#ink-pop'), penButton=$('#global-pen');
 const radialSource=mountRadialInk(dock,penButton,[
 {id:'browse',label:'瀏覽',match:b=>/^(reset|minus|plus)$/.test(b.dataset.ink||''),selected:r=>r.querySelector('[data-ink=reset]')?.getAttribute('aria-pressed')==='true'},
 {id:'pen',label:'原子筆',match:b=>/^(pen:|width:|shape:)/.test(b.dataset.ink||''),selected:r=>!!r.querySelector('[data-ink^="pen:"][aria-pressed=true]')},
 {id:'highlight',label:'螢光筆',match:b=>/^(highlight:|width:|shape:)/.test(b.dataset.ink||''),selected:r=>!!r.querySelector('[data-ink^="highlight:"][aria-pressed=true]')},
 {id:'eraser',label:'橡皮擦',match:b=>/^(object$|pixel$|width:)/.test(b.dataset.ink||''),selected:r=>!!r.querySelector('[data-ink=object][aria-pressed=true],[data-ink=pixel][aria-pressed=true]')},
 {id:'undo',label:'復原',direct:'[data-ink=undo]'}, {id:'redo',label:'重做',direct:'[data-ink=redo]'}]);
 const pens=[['紅','#e03535'],['藍','#245bd9'],['綠','#19864a'],['橘','#ed7925'],['紫','#8243c6'],['黃','#f4c400']], highlights=[['黃','#ffe326'],['綠','#81e650'],['紫','#c68aff']];
 const states=Array.from({length:BOOK_DATA.length},()=>({items:[],undo:[],redo:[]}));
 const stageStates={}, stageCanvases={};
 for(const n of [0,1,3,4,5]){const c=document.createElement('canvas');c.className='stage-ink';c.setAttribute('aria-label','本關書寫圖層');$('#t'+n).appendChild(c);stageCanvases[n]=c;stageStates[n]={items:[],undo:[],redo:[],height:0};}
 let canvas=bookCanvas,ctx=canvas.getContext('2d'),W=1200,H=1504;
 function surface(){canvas=cur===2?bookCanvas:stageCanvases[cur];if(!canvas)return;W=1200;const a=stageStates[cur];if(cur!==2&&!a.height){const r=canvas.getBoundingClientRect();a.height=Math.min(12000,Math.max(1,Math.round(W*(r.height||700)/(r.width||1000))));}H=cur===2?1504:a.height;const small=matchMedia('(max-width:760px), (pointer:coarse)').matches;const ratio=Math.min(1,Math.sqrt((small?1500000:6000000)/(W*H)));const pw=Math.max(1,Math.round(W*ratio)),ph=Math.max(1,Math.round(H*ratio));if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph;}ctx=canvas.getContext('2d');if(ctx)ctx.setTransform(pw/W,0,0,ph/H,0,0);}
 let tool='browse',shape='curve',pc=0,hc=0,width=1,zoom=1,gesture=null,longTimer=null,tapTimer=null,lastTap=0,menuOpen=false,dockOpen=false;
 const now=()=>cur===2?states[bookIndex]:stageStates[cur], copy=x=>x.slice();
 surface();
 function snapshot(){const a=now();a.undo.push(copy(a.items));if(a.undo.length>50)a.undo.shift();a.redo=[];}
 function undo(){const a=now();if(!a.undo.length)return;a.redo.push(copy(a.items));a.items=a.undo.pop();paint();sync();}
 function redo(){const a=now();if(!a.redo.length)return;a.undo.push(copy(a.items));a.items=a.redo.pop();paint();sync();}
 function colorButtons(colors,type,selected){return colors.map(([name,c],i)=>`<button type="button" class="swatch" data-ink="${type}:${i}" style="--sw:${c}" title="${type==='pen'?'原子筆':'螢光筆'}・${name}" aria-label="${type==='pen'?'原子筆':'螢光筆'}${name}" aria-pressed="${tool===type&&selected===i}"><i></i></button>`).join('')}
 function buttons(){return `<div class="ink-group"><button type="button" data-ink="reset" aria-pressed="${tool==='browse'&&zoom===1}" title="${cur===2?'恢復原始尺寸並返回瀏覽模式 (0)':'返回瀏覽模式 (V)'}" aria-label="返回瀏覽模式">${cur===2?'100%':'<svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 11-7 1-3 6Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'}</button></div><div class="ink-group"><label>螢光筆</label>${colorButtons(highlights,'highlight',hc)}</div><div class="ink-group"><label>原子筆</label>${colorButtons(pens,'pen',pc)}</div><div class="ink-group"><button type="button" data-ink="shape:line" title="直線" aria-label="直線" aria-pressed="${shape==='line'&&['pen','highlight'].includes(tool)}"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20L20 4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button><button type="button" data-ink="shape:curve" title="曲線／自由書寫" aria-label="曲線／自由書寫" aria-pressed="${shape==='curve'&&['pen','highlight'].includes(tool)}"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18C8 3 11 4 13 12S19 21 21 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div><div class="ink-group">${[0,1,2].map((n)=>`<button type="button" class="thick" data-ink="width:${n}" aria-label="${['細','中','粗'][n]}" title="${['細','中','粗'][n]}" aria-pressed="${width===n}" style="--th:${2+3*n}px"><i></i></button>`).join('')}</div><div class="ink-group"><button type="button" data-ink="object" aria-pressed="${tool==='object'}" title="物件橡皮擦：整筆擦除" aria-label="物件橡皮擦"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13 13 4a2 2 0 0 1 3 0l5 5a2 2 0 0 1 0 3l-8 8H9L4 15a1.5 1.5 0 0 1 0-2Z" fill="currentColor"/><path d="m8 10 8 8" stroke="var(--pp)" stroke-width="1.7"/></svg></button><button type="button" data-ink="pixel" aria-pressed="${tool==='pixel'}" title="像素橡皮擦：局部擦除" aria-label="像素橡皮擦"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13 13 4a2 2 0 0 1 3 0l5 5a2 2 0 0 1 0 3l-8 8H9L4 15a1.5 1.5 0 0 1 0-2Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m8 10 8 8" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 2"/><path d="M13 9h2v2h-2zM16 12h2v2h-2z" fill="currentColor"/></svg></button></div><div class="ink-group"><button type="button" data-ink="undo" title="上一步 Ctrl+Z" aria-label="上一步" ${now().undo.length?'':'disabled'}><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5M4 9h9a7 7 0 0 1 7 7v3"/></svg></button><button type="button" data-ink="redo" title="下一步 Ctrl+Shift+Z" aria-label="下一步" ${now().redo.length?'':'disabled'}><svg class="tool-icon" style="transform:scaleX(-1)" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5M4 9h9a7 7 0 0 1 7 7v3"/></svg></button></div><div class="ink-group" ${cur!==2?'hidden style="display:none"':''}><label>課文放大</label><button type="button" data-ink="minus" title="縮小 (-)">−</button><span class="ink-zoom-readout" aria-live="polite" ${zoom===1?'hidden':''}>${Math.round(zoom*100)}%</span><button type="button" data-ink="plus" title="放大 (+)">＋</button></div>`}
 function patchToolbar(root,markup){const template=document.createElement('template');template.innerHTML=markup;const old=[...root.querySelectorAll('[data-ink]')],next=[...template.content.querySelectorAll('[data-ink]')];if(old.length!==next.length||old.some((b,i)=>b.dataset.ink!==next[i].dataset.ink||b.innerHTML!==next[i].innerHTML)){const focus=root.contains(document.activeElement)?document.activeElement.dataset.ink:null;root.replaceChildren(template.content);if(focus)root.querySelector(`[data-ink="${focus}"]`)?.focus({preventScroll:true});return;}old.forEach((b,i)=>{const n=next[i];for(const attr of ['aria-pressed','aria-label','title']){if(n.hasAttribute(attr))b.setAttribute(attr,n.getAttribute(attr));else b.removeAttribute(attr)}b.disabled=n.disabled;});}
 function sync(){patchToolbar(radialSource,buttons());if(menuOpen)patchToolbar(menu,buttons()+'<button type="button" data-ink="close" class="ink-pop-close">關閉</button>');frame.classList.toggle('inking',cur===2&&tool!=='browse');frame.classList.toggle('erasing',cur===2&&['object','pixel'].includes(tool));for(const [n,c] of Object.entries(stageCanvases)){c.classList.toggle('inking',+n===cur&&tool!=='browse');c.classList.toggle('erasing',+n===cur&&['object','pixel'].includes(tool));}penButton.classList.toggle('active',tool!=='browse');penButton.setAttribute('aria-expanded',String(dockOpen));penButton.title=dockOpen?'收合畫筆工具':'展開畫筆工具';penButton.setAttribute('aria-label',penButton.title);dock.hidden=!dockOpen;dock._radialRefresh();}
 function setZoom(z,reset=false){const old=zoom;zoom=Math.min(3,Math.max(1,z));const cx=(frame.scrollLeft+frame.clientWidth/2)/old,cy=(frame.scrollTop+frame.clientHeight/2)/old;paper.style.width=(zoom*100)+'%';paper.style.height=(zoom*100)+'%';frame.classList.toggle('zoomed',zoom>1);if(reset||zoom===1){frame.scrollLeft=0;frame.scrollTop=0}else{frame.scrollLeft=cx*zoom-frame.clientWidth/2;frame.scrollTop=cy*zoom-frame.clientHeight/2}sync();}
 function drawPath(pts){ctx.beginPath();ctx.moveTo(...pts[0]);if(pts.length===2){ctx.lineTo(...pts[1]);return}for(let i=1;i<pts.length-1;i++){const mid=[(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2];ctx.quadraticCurveTo(pts[i][0],pts[i][1],mid[0],mid[1])}ctx.lineTo(...pts[pts.length-1])}
 function extendStrokePoints(arr,next,step){const prev=arr[arr.length-1];if(!prev){arr.push(next);return;}const dx=next[0]-prev[0],dy=next[1]-prev[1],d=Math.hypot(dx,dy);if(!d){return;}const cuts=Math.max(1,Math.floor(d/step));for(let i=1;i<cuts;i++){const t=i/cuts;arr.push([prev[0]+dx*t,prev[1]+dy*t])}arr.push(next)}
 let paintFrame=0;function queuePaint(){if(!paintFrame)paintFrame=requestAnimationFrame(()=>{paintFrame=0;paint()});}function paint(){if(paintFrame){cancelAnimationFrame(paintFrame);paintFrame=0;}if(!ctx)return;ctx.clearRect(0,0,W,H);for(const a of now().items){ctx.save();ctx.globalCompositeOperation=a.type==='pixel'?'destination-out':'source-over';ctx.globalAlpha=a.type==='highlight'?.34:1;ctx.strokeStyle=a.color||'#000';ctx.fillStyle=a.color||'#000';ctx.lineWidth=a.size;ctx.lineCap='round';ctx.lineJoin='round';const pts=a.points;if(pts.length===1){ctx.beginPath();ctx.arc(pts[0][0],pts[0][1],a.size/2,0,Math.PI*2);ctx.fill()}else{drawPath(pts);ctx.stroke()}ctx.restore()}}
 function point(e){const r=canvas.getBoundingClientRect();return [Math.max(0,Math.min(W,(e.clientX-r.left)/Math.max(1,r.width)*W)),Math.max(0,Math.min(H,(e.clientY-r.top)/Math.max(1,r.height)*H))]}
 function dist(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],d=dx*dx+dy*dy,t=d?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/d)):0;return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
 function eraseObject(p){let items=now().items;for(let i=items.length-1;i>=0;i--){let a=items[i];if(a.type==='pixel')continue;let hit=a.points.some((q,j)=>dist(p,q,a.points[j+1]||q)<a.size/2+[12,24,40][width]);if(hit){items.splice(i,1);return true}}return false}
 function clearLong(){clearTimeout(longTimer);longTimer=null}
 function openMenu(x,y){clearTimeout(tapTimer);tapTimer=null;lastTap=0;menuOpen=true;menu.hidden=false;sync();const r=menu.getBoundingClientRect();menu.style.left=Math.max(8,Math.min(x+12,innerWidth-r.width-8))+'px';menu.style.top=Math.max(8,Math.min(y+12,innerHeight-r.height-8))+'px';SFX.step()}
 function closeMenu(){menuOpen=false;menu.hidden=true;}
 function tap(){const t=performance.now();if(t-lastTap<320&&tapTimer){clearTimeout(tapTimer);tapTimer=null;lastTap=0;bookShown=false;summaryShown=false;renderBook();SFX.step();return}lastTap=t;tapTimer=setTimeout(()=>{tapTimer=null;if(!bookShown){bookShown=true}else if(!summaryShown){summaryShown=true}else{bookShown=true;summaryShown=true}renderBook();SFX.step()},320)}
 function begin(e){if(moving||gesture||!e.isPrimary||e.button>0||e.target.closest('button,summary,.compact-menu,input,textarea,select,a,iframe,[contenteditable=true]')||menu.contains(e.target))return;closeMenu();surface();let onPage=cur===2?frame.contains(e.target):tool!=='browse';gesture={id:e.pointerId,x:e.clientX,y:e.clientY,onPage,started:false,long:false,sl:frame.scrollLeft,st:frame.scrollTop,initial:onPage?point(e):null};if(tool!=='browse'||(cur===2&&(zoom>1||e.pointerType==='mouse'))){try{e.currentTarget.setPointerCapture(e.pointerId)}catch{};e.preventDefault()}longTimer=setTimeout(()=>{if(!gesture||gesture.started)return;gesture.long=true;openMenu(gesture.x,gesture.y)},1000)}
 function startDraw(g,p){snapshot();g.started=true;if(tool==='object'){eraseObject(g.initial);eraseObject(p)}else{const type=tool, size=type==='pen'?[4,8,14][width]:type==='highlight'?[22,38,62][width]:[18,36,65][width], color=type==='pen'?pens[pc][1]:type==='highlight'?highlights[hc][1]:'#000';g.stroke={type,size,color,shape:type==='pixel'?'curve':shape,points:[g.initial,p]};now().items.push(g.stroke)}paint()}
 function move(e){const g=gesture;if(!g||g.id!==e.pointerId||g.long)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.started&&Math.hypot(dx,dy)<5)return;clearLong();if(!g.onPage){g.started=true;return}if(tool==='browse'){g.started=true;if(cur===2&&zoom>1){frame.classList.add('panning');frame.scrollLeft=g.sl-dx;frame.scrollTop=g.st-dy}return}let p=point(e);if(!g.started)startDraw(g,p);else if(tool==='object'){eraseObject(p);queuePaint()}else if(g.stroke){if(g.stroke.shape==='line')g.stroke.points=[g.initial,p];else extendStrokePoints(g.stroke.points,p,tool==='highlight'?10:6);queuePaint()}e.preventDefault()}
 function end(e){const g=gesture;if(!g||g.id!==e.pointerId)return;clearLong();gesture=null;frame.classList.remove('panning');if(g.long)return;if(!g.started){if(g.onPage&&tool!=='browse'){startDraw(g,g.initial);sync()}else if(cur===2)tap()}else sync();scheduleSave();if(tool!=='browse'||(cur===2&&(zoom>1||e.pointerType==='mouse')))e.preventDefault()}
 for(const target of [stage,...Object.keys(stageCanvases).map(n=>$('#t'+n))]){target.addEventListener('pointerdown',begin);target.addEventListener('pointermove',move);target.addEventListener('pointerup',end);target.addEventListener('pointercancel',()=>{clearLong();gesture=null;frame.classList.remove('panning');sync();scheduleSave()});}
 document.addEventListener('contextmenu',e=>{if(studentRole||e.target.closest('input,textarea,[contenteditable=true],iframe'))return;e.preventDefault();clearLong();if(!menu.contains(e.target))openMenu(e.clientX,e.clientY);});
 penButton.addEventListener('click',()=>{closeMenu();dockOpen=!dockOpen;if(!dockOpen)tool='browse';sync();});
 function action(e){const b=e.target.closest('[data-ink]');if(!b)return;const [a,v]=b.dataset.ink.split(':');if(a==='pen'){tool=a;pc=+v}else if(a==='highlight'){tool=a;hc=+v}else if(a==='width')width=+v;else if(a==='shape'){shape=v;if(!['pen','highlight'].includes(tool))tool='pen';}else if(['browse','object','pixel'].includes(a))tool=a;else if(a==='undo')undo();else if(a==='redo')redo();else if(a==='plus')setZoom(zoom+.25);else if(a==='minus')setZoom(zoom-.25);else if(a==='reset'){tool='browse';if(cur===2)setZoom(1,true);}else if(a==='close')closeMenu();sync()}
 dock.addEventListener('click',action);menu.addEventListener('click',action);document.addEventListener('pointerdown',e=>{if(menuOpen&&!menu.contains(e.target)&&!stage.contains(e.target)&&!penButton.contains(e.target))closeMenu()});
 window.resetBookPage=function(){clearLong();clearTimeout(tapTimer);tapTimer=null;lastTap=0;gesture=null;frame.classList.remove('panning');closeMenu();const a=now();a.items=[];a.undo=[];a.redo=[];tool='browse';shape='curve';width=1;pc=0;hc=0;bookShown=false;summaryShown=false;setZoom(1,true);renderBook();};
 let lastPage=bookIndex;hooks.beforeBook.push(()=>{if(bookIndex!==lastPage){clearTimeout(tapTimer);tapTimer=null;lastTap=0;lastPage=bookIndex;setZoom(1,true);closeMenu()}});hooks.afterBook.push(()=>{if(cur===2){surface();paint();sync()}});
 hooks.afterGo.push(n=>{closeMenu();clearLong();clearTimeout(tapTimer);tapTimer=null;lastTap=0;gesture=null;tool='browse';surface();paint();sync()});
 window.resetStageInk=function(){if(cur===2)return;const a=now();a.items=[];a.undo=[];a.redo=[];a.height=0;tool='browse';closeMenu();surface();paint();sync();};
 document.addEventListener('keydown',e=>{if(keyBlocked(e)||moving)return;let k=e.key;if(cur!==2){if(k==='Escape'||k.toLowerCase()==='v'&&!e.ctrlKey&&!e.metaKey){tool='browse';closeMenu();sync();return}if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='z'){e.preventDefault();e.shiftKey?redo():undo();return}if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='y'){e.preventDefault();redo();return}}if(cur===2){if(k==='Escape'){closeMenu();tool='browse';sync();return}if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='z'){e.preventDefault();e.shiftKey?redo():undo();return}if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='y'){e.preventDefault();redo();return}if(e.ctrlKey||e.metaKey||e.altKey)return;if(k==='+'||k==='='){e.preventDefault();setZoom(zoom+.25);return}if(k==='-'||k==='−'){e.preventDefault();setZoom(zoom-.25);return}if(k==='0'){e.preventDefault();tool='browse';setZoom(1,true);return}if(k.toLowerCase()==='v'){tool='browse';sync();return}if(k==='ArrowRight'){e.preventDefault();changeBook(bookIndex-1);SFX.step();return}if(k==='ArrowLeft'||k===' '){e.preventDefault();if(bookIndex<BOOK_DATA.length-1){changeBook(bookIndex+1);SFX.step()}else if(k===' ')navigate(3);return}}else if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&k===' '){e.preventDefault();if(cur===1&&!reviewed)$('#ck').click();else if(cur<5)navigate(cur===1?3:cur+1)}});
 window.inkState={export:()=>({book:states.map(a=>a.items),stages:Object.fromEntries(Object.entries(stageStates).map(([n,a])=>[n,{items:a.items,height:a.height}]))}),restore(data){if(!data)return;const safe=items=>Array.isArray(items)?items.filter(a=>a&&['pen','highlight','pixel'].includes(a.type)&&Number.isFinite(a.size)&&a.size>0&&Array.isArray(a.points)&&a.points.length&&a.points.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))):[];states.forEach((a,i)=>{a.items=safe(data.book?.[i]);a.undo=[];a.redo=[]});Object.entries(stageStates).forEach(([n,a])=>{a.items=safe(data.stages?.[n]?.items);a.height=Math.min(12000,Math.max(0,Number(data.stages?.[n]?.height)||0));a.undo=[];a.redo=[]});surface();paint();sync();},busy:()=>tool!=='browse'||zoom>1||menuOpen};
 sync();paint();
})();
/* Reset just the currently active activity. */
$('#redo-stage').addEventListener('click',()=>{
 if(moving)return;
 if(cur!==2)window.resetStageInk();
 if(cur===0){go(0);scheduleSave();return;}
 if(cur===1){reviewReady=false;reviewToken++;clearReviewDock();closeReviewZoom();reviewed=false;od=anchorTimeline();sel=null;bad=[];pop=[];G.hidden=false;G.classList.remove('dr');$('#t1').classList.remove('review-mode');document.body.classList.remove('story-mode');$('#answer').hidden=false;$('#ck').hidden=false;$('#n1').hidden=true;H($('#m1'),'');$('#m1').className='msg';H($('#rc1'),'');document.querySelectorAll('.em').forEach(x=>x.remove());delete done[1];r1();}
 else if(cur===2){window.resetBookPage();}
 else if(cur===3){delete done[3];resetNotes();}
 else if(cur===4){delete done[4];resetGraph();}
 else if(cur===5){delete done[5];resetLetter();}
 steps();scrollTo(0,0);scheduleSave();
});

/* Menu and fullscreen */
(()=>{const menu=$('#directory'),toggle=$('#directory-toggle'),fs=$('#fullscreen-toggle');
function directory(open){menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open))}
toggle.addEventListener('click',()=>directory(menu.hidden));menu.addEventListener('click',e=>{if(e.target.closest('[data-go]'))directory(false)});document.addEventListener('pointerdown',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!toggle.contains(e.target))directory(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')directory(false)});
let fallback=false;function isFull(){return !!(document.fullscreenElement||document.webkitFullscreenElement||fallback)}function syncFull(){const full=isFull();fs.querySelector('span').textContent=full?'退出全螢幕':'全螢幕';fs.title=fs.querySelector('span').textContent;fs.setAttribute('aria-label',fs.title);fs.querySelector('path').setAttribute('d',full?'M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5':'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5')}
fs.addEventListener('click',async()=>{try{if(isFull()){if(fallback){fallback=false;document.body.classList.remove('presentation-fallback')}else{const f=document.exitFullscreen||document.webkitExitFullscreen;if(f)await f.call(document)}}else{const el=document.documentElement,f=el.requestFullscreen||el.webkitRequestFullscreen;if(!f)throw new Error('not supported');await f.call(el)}}catch(e){alert('目前瀏覽器不支援網頁原生全螢幕。手機可使用橫向顯示，或從 Safari／Chrome 的瀏覽器選單加入主畫面。')}syncFull()});document.addEventListener('fullscreenchange',syncFull);document.addEventListener('webkitfullscreenchange',syncFull);syncFull();})();

window.LESSON_RECTS={"120": {"爸爸，我來替你寫吧！": [[11.15, 19.759, 3.521, 28.09]]}, "121": {"心裡既歡喜又有些恐懼。": [[49.296, 73.13, 3.521, 11.236], [42.488, 11.332, 3.521, 19.663]], "昨晚工作三小時裡，比平常多做三分之一。": [[22.066, 22.526, 3.521, 53.413]], "敘里奧等爸爸睡了以後": [[56.103, 30.995, 3.521, 28.09]], "你的學業比訂單更重要，我不願剝奪你的時間。": [[83.333, 47.849, 3.521, 36.517], [76.526, 11.332, 3.521, 22.472]], "模仿爸爸的筆跡寫了起來": [[49.296, 39.422, 3.521, 30.899]], "不，你應該專心學習": [[83.333, 19.759, 3.521, 25.281]]}, "122": {"這次成功的經驗大大的鼓舞了敘里奧。": [[84.39, 16.95, 3.521, 47.753]], "奇怪！近來燈油突然用多了。": [[70.775, 45.04, 3.521, 36.517]], "敘里奧心裡一陣緊張": [[63.967, 11.332, 3.521, 25.284]], "喂！快起來做功課！": [[23.122, 19.759, 3.521, 25.281]]}, "123": {"以前他是個用功的好孩子，現在完全變了。": [[25.587, 61.894, 3.521, 22.472], [18.779, 11.333, 3.521, 30.899]], "敘里奧難過極了": [[73.239, 53.467, 3.521, 19.663]], "我們一家的希望都寄託在你身上，你讓我太失望了！": [[80.047, 16.95, 3.521, 64.607]], "他硬是把真相吞回去，不做辯解。": [[66.432, 33.804, 3.521, 42.135]], "敘里奧聽了，心如刀割。": [[18.779, 45.04, 3.521, 30.899]]}, "124": {"爸爸！原諒我！原諒我！": [[19.484, 73.13, 3.521, 11.236], [12.676, 11.332, 3.521, 19.663]], "又情不自禁的執筆書寫。": [[67.136, 75.939, 3.521, 8.427], [60.329, 11.332, 3.521, 22.472]]}, "125": {"我全明白了！孩子，是我對不起你呀！": [[78.873, 45.009, 3.521, 39.326], [72.066, 42.2, 3.521, 8.427]], "原來爸爸把額頭貼近他的胸口，正在酣睡": [[38.028, 64.672, 3.521, 19.663], [31.221, 42.203, 3.521, 30.896]], "早晨醒來，他看見一頭白髮靠在床沿上。": [[44.836, 56.245, 3.521, 28.09], [38.028, 42.2, 3.521, 22.472]]}};
/* Four-stage teaching extension. Original puzzle, book, drawing and transitions remain. */
Object.entries({"121": {"敘里奧清楚自己無法說服爸爸，不再固執己見，但心中已產生了想法。": [[69.714, 14.579, 3.429, 8.77], [69.714, 73.462, 3.429, 8.77], [62.857, 8.884, 3.429, 19.362]], "不，你應該專心學習，你的學業比訂單更重要，我不願剝奪你的時間。": [[83.429, 14.92, 3.429, 67.312], [76.429, 8.884, 3.429, 24.601]]}, "122": {"喂！快起來做功課！": [[23.143, 15.376, 3.429, 29.385]], "爸爸擊掌向他吼叫。": [[23.143, 45.444, 3.429, 11.731], [16.286, 8.884, 3.429, 13.212]]}, "123": {"你最近行為反常，和從前判若兩人，我們一家的希望都寄託在你身上，你讓我太失望了！": [[86.857, 41.002, 3.429, 41.344], [80.0, 8.884, 3.429, 72.437]], "爸爸，事實不是這樣的。": [[73.286, 15.604, 3.429, 35.194]], "敘里奧難過極了，但為了助爸爸一臂之力，他硬是把真相吞回去，不做辯解。": [[73.286, 51.367, 3.429, 30.866], [66.429, 8.884, 3.429, 64.692]], "敘里奧繼續拖著疲憊偷偷的工作": [[59.571, 14.692, 3.429, 39.636]], "父親依然見了他就動怒。": [[59.571, 54.67, 3.429, 27.79], [52.714, 8.884, 3.429, 4.67]], "讓他覺得不幫忙，好像偷用了一個銅幣，受不了內心煎熬，無法停息。": [[46.0, 8.884, 3.429, 73.462], [39.143, 8.884, 3.429, 13.554]], "以前他是個用功的好孩子，現在完全變了。": [[25.571, 57.859, 3.429, 24.487], [18.714, 8.884, 3.429, 32.916]], "敘里奧聽了，心如刀割。": [[18.714, 42.711, 3.429, 28.132]], "以前他只要咳一聲，爸爸就會非常擔心，如今竟然不愛他了。": [[18.714, 71.185, 3.429, 11.162], [11.857, 8.884, 3.429, 67.426]]}}).forEach(([p,rects])=>Object.assign(window.LESSON_RECTS[p]??={},rects));
Object.entries({"120": {"爸爸，我來替你寫吧！": [[11.14, 15.6, 3.43, 31.5]]}, "122": {"這次成功的經驗大大的鼓舞了敘里奧。": [[84.43, 14.5, 3.43, 47.1]], "奇怪！近來燈油突然用多了。": [[70.71, 41.2, 3.43, 39.8]], "敘里奧心裡一陣緊張": [[63.86, 9, 3.43, 27]]}}).forEach(([p,rects])=>Object.assign(window.LESSON_RECTS[p],rects));
const DEFAULT_EVENTS=[
 {t:'提出幫忙，父親拒絕',p:[120,121],s:[5,85,10],f:[95,0,5],se:'爸爸，我來替你寫吧！',fe:'你的學業比訂單更重要，我不願剝奪你的時間。',sm:'擔憂、想分擔',fm:'關心'},
 {t:'第一次偷偷抄寫',p:[121],s:[10,40,50],f:null,se:'心裡既歡喜又有些恐懼。',fe:'敘里奧等爸爸睡了以後',sm:'歡喜、恐懼',fm:'無法判斷'},
 {t:'父親為工作成果高興',p:[121,122],s:[35,45,20],f:[5,25,70],se:'這次成功的經驗大大的鼓舞了敘里奧。',fe:'昨晚工作三小時裡，比平常多做三分之一。',sm:'受到鼓舞',fm:'高興'},
 {t:'父親發現燈油用多了',p:[122],s:[65,30,5],f:[5,15,80],se:'敘里奧心裡一陣緊張',fe:'奇怪！近來燈油突然用多了。',sm:'緊張',fm:'困惑'},
 {t:'打瞌睡，遭到責備',p:[122,123],s:[60,30,10],f:[95,5,0],se:'敘里奧難過極了',fe:'我們一家的希望都寄託在你身上，你讓我太失望了！',sm:'委屈、難過',fm:'失望、生氣'},
 {t:'晚餐時的誤解',p:[123],s:[85,15,0],f:[95,5,0],se:'敘里奧聽了，心如刀割。',fe:'以前他是個用功的好孩子，現在完全變了。',sm:'心痛、失落',fm:'失望'},
 {t:'決定停止，卻再次抄寫',p:[124],s:[20,40,40],f:null,se:'又情不自禁的執筆書寫。',fe:'',sm:'矛盾、掙扎',fm:'無法判斷'},
 {t:'父親發現真相',p:[124,125],s:[10,90,0],f:[100,0,0],se:'爸爸！原諒我！原諒我！',fe:'我全明白了！孩子，是我對不起你呀！',sm:'激動',fm:'懊悔、慈愛'},
 {t:'清晨的陪伴',p:[125],s:[10,90,0],f:[100,0,0],se:'早晨醒來，他看見一頭白髮靠在床沿上。',fe:'原來爸爸把額頭貼近他的胸口，正在酣睡',sm:'由學生推論',fm:'由陪伴行為推論'}
];
let lessonEvents=clone(DEFAULT_EVENTS);
const noteTasks=[{"name":"聽兩人的話","q":"同樣是抄訂單，父子各自的觀點是什麼？","p":[120,121],"lines":[["s",120,"爸爸，我來替你寫吧！","敘里奧的觀點：想為爸爸分憂。"],["s",121,"敘里奧清楚自己無法說服爸爸，不再固執己見，但心中已產生了想法。","敘里奧的觀點：為爸爸分憂也很重要。"],["f",121,"不，你應該專心學習，你的學業比訂單更重要，我不願剝奪你的時間。","爸爸的觀點：學業比訂單重要。"]]},{"name":"追出誤會","q":"父子各自的行為與反應，為什麼會引發後續的衝突？","p":[121,122,123,124],"lines":[["s",121,"模仿爸爸的筆跡寫了起來","敘里奧的行為：偷偷抄寫訂單。"],["s",122,"這次成功的經驗大大的鼓舞了敘里奧。","後續引發的衝突：成功經驗鼓舞敘里奧繼續抄寫。"],["s",122,"敘里奧心裡一陣緊張","敘里奧的反應：擔心祕密被發現。"],["f",122,"奇怪！近來燈油突然用多了。","爸爸的反應：察覺異狀，尚未發現真相。"],["f",122,"喂！快起來做功課！","爸爸的行為：催促做功課。"],["f",122,"爸爸擊掌向他吼叫。","爸爸的反應：責備。"],["f",123,"你最近行為反常，和從前判若兩人，我們一家的希望都寄託在你身上，你讓我太失望了！","爸爸的反應：認為孩子不再用功，感到失望。"],["s",123,"爸爸，事實不是這樣的。","敘里奧的反應：想解釋。"],["s",123,"敘里奧難過極了，但為了助爸爸一臂之力，他硬是把真相吞回去，不做辯解。","敘里奧的行為：難過卻隱瞞真相。"],["s",123,"敘里奧繼續拖著疲憊偷偷的工作","敘里奧的行為：仍然幫忙。"],["f",123,"父親依然見了他就動怒。","爸爸的反應：動怒。"],["s",123,"讓他覺得不幫忙，好像偷用了一個銅幣，受不了內心煎熬，無法停息。","敘里奧的反應：內心煎熬，無法停止。"],["f",123,"以前他是個用功的好孩子，現在完全變了。","爸爸的觀點：認為孩子變了。"],["s",123,"敘里奧聽了，心如刀割。","敘里奧的反應：心痛。"],["s",123,"以前他只要咳一聲，爸爸就會非常擔心，如今竟然不愛他了。","敘里奧的觀點：以為爸爸不愛他了。"],["s",124,"又情不自禁的執筆書寫。","敘里奧的行為：再次執筆。"]]},{"name":"重讀轉折","q":"哪一刻改變了爸爸對敘里奧的看法？","p":[122,123,124,125],"lines":[["s",124,"爸爸！原諒我！原諒我！","敘里奧的反應：請求原諒。"],["f",125,"我全明白了！孩子，是我對不起你呀！","爸爸的反應：發現真相，懊悔。"],["f",125,"原來爸爸把額頭貼近他的胸口，正在酣睡","爸爸的行為：陪伴敘里奧。"],["s",125,"早晨醒來，他看見一頭白髮靠在床沿上。","敘里奧看見爸爸的白髮。"]]},{"name":"換個情境","q":"與家人意見不同時，我們的觀點、行為與結果相符嗎？","p":[],"lines":[]}];
const letterPrompts=[['理解你的情緒','敘里奧，我能理解你的感受。當你得知年事已高的父親需要兼職時，你一定感到','情緒',0],['理解你的出發點','我也理解你最初願意抄寫訂單，是因為','原因',0],['理解你','我也知道，當父親不知道你的付出，反而責備你時，你的感受一定是','情緒',0],['試著理解父親','但從你父親的角度來看，','請從課文找出父親仍關心敘里奧的證據，至少30字',30],['嘗試溝通','也許下次有類似的事情，我們可以嘗試','提出與父親溝通的具體方式，至少30字',30]];
const htmlEsc=v=>esc(String(v??''));const countChars=v=>Array.from(v.trim().replace(/[\s\p{P}\p{S}]/gu,'')).length;
let lessonNote=0,notePage=120,revealed={s:false,f:false},graphMode='s',graphSelected=[0,'s'],graphEdit=false,letterStep=0,letterStyle='classic',letterParts=['','','','',''],letterDone=false,finalShown=false;
const pageImage=n=>BOOK_DATA.find(x=>x.page===+n)?.img||'';
function marginNotes(n,lines){const has=(k,frag)=>lines.some(l=>l[0]===k&&l[3].includes(frag));const notes=[];if(n===121){if(has('s','觀點'))notes.push(['s','敘里奧的觀點：為爸爸分憂也很重要。','left']);if(has('f','觀點'))notes.push(['f','爸爸的觀點：學業比訂單重要。','right']);}if(n===122&&has('s','後續引發的衝突'))notes.push(['s','後續引發的衝突','right']);if(n===123){if(lines.some(l=>l[0]==='s'))notes.push(['s','敘里奧的行為與反應','left']);if(lines.some(l=>l[0]==='f'))notes.push(['f','爸爸的行為與反應','right']);}return notes.map(([k,t,side])=>`<span class="margin-evidence ${k} ${side}">${t}</span>`).join('');}
const pageBook=(n,lines=[],id='evidence',annotate=false)=>{const current=lines.filter(l=>l[1]===n&&window.LESSON_RECTS?.[n]?.[l[2]]?.length);return `<div class="evidence-book ${annotate?'annotated-evidence':''}" id="${id}"><div class="evidence-paper"><img src="${pageImage(n)}" alt="課本第${n}頁">${current.flatMap((l,i)=>(window.LESSON_RECTS[n][l[2]]||[]).map((r,j)=>`<span class="evidence-mark ${l[0]}" style="left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%"></span>${annotate&&j===0?`<span class="evidence-pin ${l[0]}" style="left:${r[0]+r[2]/2}%;top:${r[1]}%">${i+1}</span>`:''}`)).join('')}${annotate?marginNotes(n,current):''}</div>${annotate&&current.length?`<div class="evidence-notes"><b>課文重點</b><div class="evidence-key"><span class="s">綠色・敘里奧</span><span class="f">黃色・爸爸</span></div>${current.map((l,i)=>`<p class="${l[0]}"><span>${i+1}</span>${htmlEsc(l[3])}</p>`).join('')}</div>`:''}</div>`;};
// Page choices follow the right-to-left reading order of the printed book.
function pageButtons(pages,current,action){
 const choices=pages.map(n=>`<button type="button" aria-current="${n===current?'page':'false'}" ${action==='ref'?`data-ref-page="${n}"`:`data-lesson="${action}:${n}"`}>${n}</button>`).join('');
 return `<details class="page-float compact-menu"><summary title="點選換頁，拖曳移動">第 ${current} 頁 ▾</summary><div class="menu-panel page-options" dir="rtl">${choices}</div></details>`;
}
const navBtns=(prev,next)=>`<div class="lesson-bottom"><button data-go="${prev}">← 上一部分</button><button class="pri" data-go="${next}">前往${next===4?'第三關':'第四關'} ▶</button></div>`;
const mount=(n)=>{const section=$('#t'+n);const old=section.querySelector('.stage-ink');[...section.children].filter(x=>x!==old).forEach(x=>x.remove());const div=document.createElement('div');div.className='lesson-content';section.insertBefore(div,old);return div;};
const noteRoot=mount(3),graphRoot=mount(4),letterRoot=mount(5);
const builtStages=new Set();
let life=['','','','','',''];
/* Emotion choices: existing character artwork, lightweight neutral SVG faces for life reflection. */
let emotionChoices={},lifeEmotions={};let emotionOverviewOpen=false;let lifeEmotionUnlocked=false,lifeEmotionPrompted=false;
const publicEmotions=[['happy','開心','M25 39 Q32 47 39 39','M22 28q3-4 6 0 M36 28q3-4 6 0',''],['angry','生氣','M25 44 Q32 39 39 44','M23 30h1 M40 30h1','M18 23l10 5 M46 23l-10 5'],['sad','難過','M25 44 Q32 37 39 44','M23 30h1 M40 30h1','M19 25l9-4 M36 21l9 4'],['worried','擔心','M26 43q3-4 6 0t6 0','M23 30h1 M40 30h1','M19 25q4-5 9-4 M36 21q5-1 9 4'],['afraid','害怕','M28 42q0-6 4-6t4 6q-4 4-8 0','M22 29h2 M40 29h2','M18 22q5-5 10-2 M36 20q5-3 10 2'],['surprised','驚訝','M32 36a5 6 0 1 0 0 12a5 6 0 1 0 0-12','M23 29h1 M40 29h1','M19 20q5-4 9 0 M36 20q5-4 9 0'],['guilty','愧疚','M26 44q6-4 12 0','M20 31q4 3 8 1 M36 32q4 2 8-1','M19 24l9-4 M36 20l9 4'],['calm','安心','M25 40 Q32 45 39 40','M20 30q4 4 8 0 M36 30q4 4 8 0','']];
const emotionGroups=[[0],[1,2,3,4,5,6],[7,8]];
function publicFace(id){const f=publicEmotions.find(x=>x[0]===id);if(!f)return '';const [k,label,mouth,eyes,brows]=f;return `<svg viewBox="0 0 64 64" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="27" fill="#f5d7a0" stroke="#a67845" stroke-width="2"/><g fill="none" stroke="#634627" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"><path d="${eyes}"/><path d="${mouth}"/>${brows?`<path d="${brows}"/>`:''}</g>${k==='sad'?'<path d="M20 34q-5 7 0 9q5-2 0-9" fill="#71a7cb"/>':k==='afraid'||k==='worried'?'<path d="M48 12q-5 7 0 9q5-2 0-9" fill="#71a7cb"/>':k==='guilty'||k==='happy'?'<circle cx="16" cy="37" r="4" fill="#d88b72" opacity=".6"/><circle cx="48" cy="37" r="4" fill="#d88b72" opacity=".6"/>':''}</svg>`;}
function emotionOptions(role){return role==='life'?publicEmotions.map(x=>({id:x[0],label:x[1],art:publicFace(x[0])})):Object.entries(STORY_ART.roles[role]).filter(([id])=>id!=='neutral').map(([id,v])=>({id,label:v.label,art:`<img loading="lazy" decoding="async" src="${v.src}" alt="">`})).concat([{id:'neutral',label:'平靜',art:`<img loading="lazy" decoding="async" src="${STORY_ART.roles[role].neutral.src}" alt="">`},{id:'unknown',label:'無法判斷',art:'<span class="emotion-unknown" aria-hidden="true">?</span>'}]);}
function selectedEmotion(kind,key){return (kind==='life'?lifeEmotions:emotionChoices)[key]||'';}
function emotionButton(kind,key,role){const v=selectedEmotion(kind,key),o=emotionOptions(role).find(x=>x.id===v);return `<button type="button" class="emotion-choice" data-emotion-kind="${kind}" data-emotion-key="${key}" data-emotion-role="${role}" aria-pressed="${!!o}" aria-label="${kind==='life'?(key==='s'?'我的情緒':'家人可能的情緒'):(role==='syrio'?'敘里奧的情緒':'父親的情緒')}：${o?o.label:'選擇情緒'}">${o?o.art:'<span class="emotion-plus" aria-hidden="true">＋</span>'}<span>${o?o.label:'選擇情緒'}</span></button>`;}
function emotionRow(i){return `<div class="emotion-event"><div class="emotion-event-title">${i+1}. ${htmlEsc(DEFAULT_EVENTS[i].t)}</div><div class="emotion-role"><small>敘里奧</small>${emotionButton('story',i+':s','syrio')}</div><div class="emotion-role"><small>父親</small>${emotionButton('story',i+':f','father')}</div></div>`;}
function emotionBlock(step){return `<div class="emotion-section" aria-label="角色情緒選擇"><h3>他們當時的感受</h3>${emotionGroups[step].map(emotionRow).join('')}${step===2?`<details class="emotion-overview" ${emotionOverviewOpen?'open':''}><summary>情緒總覽・${Object.keys(emotionChoices).length}/18</summary><div data-emotion-overview>${DEFAULT_EVENTS.map((_,i)=>emotionRow(i)).join('')}</div></details>`:''}</div>`;}
function lifeTextReady(){return life.every(v=>String(v||'').trim().length>0);}
function lifeReadyCount(){return life.filter(v=>String(v||'').trim().length>0).length;}
function lifeEmotionInner(key){const label=key==='s'?'我的情緒':'家人可能的情緒';if(!lifeTextReady())return `<small>${label}</small><div class="emotion-lock" aria-hidden="true"><span class="emotion-lock-icon">🔒</span><span>先完成文字輸入，再選情緒</span><b>${lifeReadyCount()}/6</b></div>`;return `<small>${label}</small>${emotionButton('life',key,'life')}`;}
function lifeEmotionBlock(key){return `<div class="emotion-life" data-life-emotion-wrap="${key}">${lifeEmotionInner(key)}</div>`;}
function refreshLifeEmotionVisibility(){const ready=lifeTextReady();for(const wrap of noteRoot.querySelectorAll('[data-life-emotion-wrap]'))wrap.innerHTML=lifeEmotionInner(wrap.dataset.lifeEmotionWrap);if(ready&&!lifeEmotionUnlocked){lifeEmotionUnlocked=true;if(!lifeEmotionPrompted){lifeEmotionPrompted=true;const first=noteRoot.querySelector('[data-emotion-kind="life"][data-emotion-key="s"]')||noteRoot.querySelector('[data-emotion-kind="life"]');if(first)requestAnimationFrame(()=>{first.classList.add('emotion-unlocked');setTimeout(()=>first.classList.remove('emotion-unlocked'),1800);openEmotionPicker(first);});}}else if(!ready){lifeEmotionUnlocked=false;}}
function refreshEmotionButtons(){for(const b of noteRoot.querySelectorAll('[data-emotion-kind]')){const t=document.createElement('template');t.innerHTML=emotionButton(b.dataset.emotionKind,b.dataset.emotionKey,b.dataset.emotionRole);b.replaceWith(t.content.firstElementChild);}const summary=noteRoot.querySelector('.emotion-overview summary');if(summary)summary.textContent='情緒總覽・'+Object.keys(emotionChoices).length+'/18';refreshLifeEmotionVisibility();}
function openEmotionPicker(b){const {emotionKind:kind,emotionKey:key,emotionRole:role}=b.dataset;const prev=selectedEmotion(kind,key);const label=kind==='life'?(key==='s'?'我的情緒':'家人可能的情緒'):(role==='syrio'?'敘里奧':'父親')+'｜'+DEFAULT_EVENTS[Number(key.split(':')[0])].t;const dialog=document.createElement('dialog');dialog.className='emotion-dialog';dialog.setAttribute('aria-label',label);dialog.innerHTML=`<div class="emotion-dialog-header"><h3>${htmlEsc(label)}</h3><button type="button" data-emotion-close aria-label="關閉">×</button></div><div class="emotion-grid">${emotionOptions(role).map(o=>`<button type="button" class="emotion-option" data-emotion-value="${o.id}" aria-pressed="${o.id===prev}">${o.art}<span>${o.label}</span></button>`).join('')}</div><div class="emotion-dialog-footer"><button type="button" data-emotion-clear>清除選擇</button></div>`;document.body.append(dialog);dialog.addEventListener('close',()=>{dialog.remove();const target=[...noteRoot.querySelectorAll('[data-emotion-kind]')].find(x=>x.dataset.emotionKind===kind&&x.dataset.emotionKey===key);target?.focus({preventScroll:true});},{once:true});dialog.addEventListener('click',e=>{if(e.target.closest('[data-emotion-close]')){closeLessonDialog(dialog);return;}const choice=e.target.closest('[data-emotion-value]'),clear=e.target.closest('[data-emotion-clear]');if(!choice&&!clear)return;const dest=kind==='life'?lifeEmotions:emotionChoices;if(clear)delete dest[key];else dest[key]=choice.dataset.emotionValue;refreshEmotionButtons();scheduleSave();closeLessonDialog(dialog);});openLessonDialog(dialog);}
noteRoot.addEventListener('click',e=>{const b=e.target.closest('[data-emotion-kind]');if(b)openEmotionPicker(b);});noteRoot.addEventListener('toggle',e=>{if(e.target.matches('.emotion-overview'))emotionOverviewOpen=e.target.open;},true);

function notePageBlock(task,lines){return `<div class="reader-surface">${pageBook(notePage,lines.filter(x=>x[1]===notePage),'note-evidence',true)}${pageButtons(task.p,notePage,'np')}</div>`}
let noteReferenceOpen=true;
function renderNotes(){builtStages.add(3);
 const task=noteTasks[lessonNote];
 if(task.p.length&&!task.p.includes(notePage))notePage=task.p[0];
 let content='';
 if(lessonNote<3){
  const lines=task.lines.filter(line=>revealed[line[0]]);
  const prompts=[
   ['讀敘里奧主動開口的那一句。他留意到爸爸的什麼難處？','讀爸爸拒絕的那一句。他想替孩子保留什麼？'],
   ['爸爸拒絕以後，敘里奧怎麼做？被責備時，他又怎麼回應？','爸爸看到孩子打瞌睡時說了什麼？他當時知道孩子夜裡做了什麼嗎？'],
   ['翻到第 124～125 頁。找出爸爸發現真相前後，對待敘里奧的兩個不同動作。','再回到第 123 頁。現在重讀爸爸的話，你會怎麼解釋他當時的誤會？']
  ];
  const cards=['s','f'].map((key,index)=>{
   const label=lessonNote===2?['發現真相','回頭重讀'][index]:['敘里奧','父親'][index];
   const evidence=task.lines.filter(line=>line[0]===key).map(line=>`<button class="clue-line" data-lesson="np:${line[1]}"><small>對照第 ${line[1]} 頁</small><strong>「${line[2]}」</strong><span>${line[3]}</span></button>`).join('');
   const reading=['爸爸發現夜裡替他抄寫的人是敘里奧，這才明白孩子為什麼總是疲倦。','爸爸看到的是白天的疲倦，敘里奧知道的是夜裡的付出。兩人根據不同的線索理解同一件事。'][index];
   return `<article class="character-note ${key}"><h3>${label}</h3><p>${prompts[lessonNote][index]}</p><button aria-expanded="${revealed[key]}" data-lesson="reveal:${key}">${revealed[key]?'收起':'展開'}${lessonNote===2?'參考想法':'課文線索'}</button>${revealed[key]?(lessonNote===2?`<p>${reading}</p>${evidence}`:evidence):''}</article>`;
  }).join('');
  const stems=['我從「＿＿」看出敘里奧在意＿＿，爸爸在意的卻是＿＿。','敘里奧因為＿＿而＿＿。爸爸只看到＿＿，所以以為＿＿。','原先我以為＿＿。讀到第＿＿頁的＿＿之後，我現在認為＿＿。'];
  content=`<div class="inquiry-layout work-reference"><div class="inquiry-talk"><div class="task partner-first"><b>跟同桌討論、說說看</b><p class="partner-instruction">先從課本找線索，和同桌討論下列問題，再由老師揭露課文線索，一起核對答案。</p><div>${stems[lessonNote]}</div></div>${cards}${emotionBlock(lessonNote)}${lessonNote===2?'<div class="chips"><button data-lesson="vote:son">敘里奧觀點投票</button><button data-lesson="vote:father">父親觀點投票</button><button data-lesson="nt:3">換個情境</button></div>':''}</div><aside id="note-reference" ${noteReferenceOpen?'':'hidden'}>${notePageBlock(task,lines)}</aside></div>`;
 }else{content=`<div class="work-reference"><div class="life-form"><label>事件<input data-life="0" placeholder="例如：使用平板的時間" value="${htmlEsc(life[0])}"></label>${[['s','我',1,2],['f','家人',3,4]].map(x=>`<div class="character-note ${x[0]}"><h3>${x[1]}</h3>${lifeEmotionBlock(x[0])}<label>${x[0]==='s'?'我的觀點':'家人可能的觀點'}<textarea data-life="${x[2]}" rows="2">${htmlEsc(life[x[2]])}</textarea></label><label>${x[0]==='s'?'我的行動':'家人的行動'}<textarea data-life="${x[3]}" rows="2">${htmlEsc(life[x[3]])}</textarea></label></div>`).join('')}<label>結果<textarea data-life="5" rows="2">${htmlEsc(life[5])}</textarea></label><blockquote>如果可以重來，你會先問對方哪一句話？</blockquote></div><aside id="note-reference" ${noteReferenceOpen?'':'hidden'}><h3>參考情境</h3><p>孩子用平板查作業，家人走過時，只看到他在滑螢幕。也可以自願分享自己的經驗。</p></aside></div>`;}
 noteRoot.innerHTML=`<div class="reading-title"><h2>第二關｜觀點與行為</h2><details class="compact-menu"><summary>${lessonNote+1}．${task.name} ▾</summary><div class="menu-panel">${noteTasks.map((x,i)=>`<button class="${lessonNote===i?'sel':''}" data-lesson="nt:${i}">${i+1} ${x.name}</button>`).join('')}</div></details><p class="lead">${task.q}</p><button class="ref-trigger" data-lesson="noteRef" aria-controls="note-reference" aria-expanded="${noteReferenceOpen}">${noteReferenceOpen?'收起':'顯示'}${lessonNote===3?'參考情境':'課本'}</button></div>${content}<div class="lesson-bottom"><button data-go="1">← 故事與課文大意</button>${lessonNote<2?`<button class="pri" data-lesson="nt:${lessonNote+1}">下一步：${noteTasks[lessonNote+1].name} →</button>`:'<button class="pri" data-go="5">前往第三關 ▶</button>'}</div>`;if(lessonNote===3)refreshLifeEmotionVisibility();if(typeof syncNoteMode==='function')syncNoteMode();}
const ratioLabels=['敘里奧','父親','訂單與收入'];
const DEFAULT_DEMO_RATIO=[30,45,25];let demoRatio=[...DEFAULT_DEMO_RATIO];
function ratioBar(values,editable=false,source='demo'){
 const totals=[values[0],values[0]+values[1]];
 return `<div class="ratio-widget${editable&&values[1]<=20?' near-cuts':''}" ${editable?`data-direct-ratio="${source}"`:''}><div class="ratio-track">${values.map((n,j)=>`<span class="barseg c${j}" style="width:${n}%">${n>=13?n+'%':''}</span>`).join('')}${editable?totals.map((n,j)=>`<button type="button" class="ratio-handle h${j}" style="left:${n}%" data-boundary="${j}" role="slider" aria-label="${j===0?'黃與白的分界':'白與藍的分界'}" aria-valuemin="${j?totals[0]:0}" aria-valuemax="${j?100:totals[1]}" aria-valuenow="${n}" aria-valuetext="${n}%">↔</button>`).join(''):''}</div>${editable?`<div class="ratio-reading">${values.map((n,j)=>`<span class="c${j}"><b>${ratioLabels[j]}</b> <output>${n}%</output></span>`).join('')}</div>`:''}</div>`;
}
function graphBars(i,k){
 const v=lessonEvents[i][k];
 if(v&&graphPhase==='group'&&(!studentRole||(graphSelected[0]===i&&graphSelected[1]===k)))return ratioBar(v,true,`${i}:${k}`);
 return `<button class="attention-bar ${v?'':'unknown'}" data-lesson="focus:${i}:${k}" aria-label="${k==='s'?'敘里奧':'父親'}，${v?ratioLabels.map((label,j)=>label+v[j]+'%').join('、'):'無法判斷'}">${v?ratioBar(v):'無法判斷'}</button>`;
}
let cluesOpen=false;
let graphPage=120;
let graphPhase='intro';
let graphHelpOpen=false;

function renderGraph(){builtStages.add(4);
 const guide=graphPhase==='intro'||graphHelpOpen?`<div class="note-summary-card graph-play-guide" id="graph-play-guide"><h3>小組玩法</h3><ol><li>選一個事件和一位人物，先閱讀右側課本，需要時點「展開線索」核對重點。</li><li>討論他當時最在乎什麼。拖曳長條圖上的兩個分界，把 100% 分給三項：黃代表敘里奧，白代表父親，藍代表訂單與收入。</li><li>準備一句能支持這個分配的理由。輪到小組時，由一人報比例、一人指出課文證據。</li></ol><div class="ratio-demo"><h4>先試拖看看</h4>${ratioBar(demoRatio,true)}</div>${graphPhase==='intro'?'<button class="pri" data-phase="group">開始小組討論</button>':'<button data-phase="help-close">收起小組玩法</button>'}</div>`:'';
 const [i,k]=graphSelected,e=lessonEvents[i];if(!e.p.includes(graphPage))graphPage=e.p[0];const evidence=k==='s'?e.se:e.fe;graphRoot.innerHTML=`<div class="reference-heading"><h2>第三關｜我們在乎的是什麼？</h2><span class="graph-inline-task">${graphPhase==='intro'?'選擇事件與人物，試著分配比例。':graphPhase==='group'?'調整長條圖，準備用課文說明原因。':'說明分配比例與課文依據。'}</span><button type="button" id="clue-switch" aria-controls="graph-clues" aria-expanded="${cluesOpen}">${cluesOpen?'收起線索':'展開線索'}</button></div><div class="graph-controls"><div class="graph-person-picker" role="group" aria-label="選擇人物觀點">${[['s','敘里奧','syrio'],['f','父親','father'],['both','整合比較','']].map(x=>`<button type="button" data-lesson="gm:${x[0]}" aria-pressed="${graphMode===x[0]}" class="${graphMode===x[0]?'sel':''}">${x[2]?`<img src="${getExpressionAsset(x[2],'neutral')}" alt="" decoding="async">`:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h13M3 10h8M3 15h18M3 20h14"/><path d="m19 3 2 2-2 2m-5 1 2 2-2 2"/></svg>'}<span>${x[1]}</span></button>`).join('')}</div><details class="compact-menu"><summary>課堂工具 ▾</summary><div class="menu-panel"><button data-phase="help" aria-expanded="${graphPhase==='intro'||graphHelpOpen}">小組玩法</button><button data-phase="publish" ${graphPhase==='intro'?'disabled':''}>發布這題給學生</button></div></details>${graphPhase==='intro'?'':`<button data-phase="${graphPhase==='group'?'share':'group'}">${graphPhase==='group'?'進入全班分享':'返回小組調整'}</button>`}</div>${guide}<div class="legend"><span class="legend-dot c0"></span>敘里奧的學習與感受 <span class="legend-dot c1"></span>父親 <span class="legend-dot c2"></span>訂單與收入</div><div class="graph-layout ratio-layout"><div class="graph-list">${lessonEvents.map((ev,j)=>`<div class="graph-row ${j===i?'active-event':''}"><b>${j+1}. ${ev.t}</b><small> P.${ev.p.join('～')}</small>${['s','f'].filter(z=>graphMode==='both'||graphMode===z).map(z=>`<div class="graph-line ${j===i&&z===k?'active-line':''}" data-event="${j}" data-person="${z}" tabindex="0" aria-label="${ev.t}，${z==='s'?'敘里奧':'父親'}"><span class="person ${z}">${z==='s'?'敘里奧':'父親'}</span>${graphBars(j,z)}</div>`).join('')}</div>`).join('')}</div><aside id="graph-clues" class="graph-evidence"></aside></div><p class="sub small">比例為可調整的討論示意，不代表實際測量或愛的程度；未有文本依據時不填數值。</p><details class="discussion"><summary>教師討論引導</summary><p>① 想幫助對方以前，我們是否理解對方真正需要什麼？</p><p>② 父子愈來愈難過時，敘里奧照顧好自己了嗎？好好休息與學習是否也能幫助父親？</p><p>③ 父親知道真相前後有何不同？如何讓彼此理解，而不是只把想法藏在心裡？</p></details>${navBtns(3,5)}`;paintClues();}
let letterPage=120;
const LETTER_ASSETS={"classic":{"label":"典雅藍灰","paper":"assets/2d8c5415c2970a0a.webp","envelope":"assets/2b66c112463c72fb.webp"},"floral":{"label":"暖色花語","paper":"assets/3e1bc7afb2b2dcbc.webp","envelope":"assets/165fdd8d9f4c6279.webp"},"forest":{"label":"清新花園","paper":"assets/5d7cb4fe849a91bf.webp","envelope":"assets/6a5d2c19c10b5c05.webp"},"gold":{"label":"金飾花語","paper":"assets/4d52ce0e95e0c56c.webp","envelope":"assets/99874739b21dbf0a.webp"},"royal":{"label":"玫瑰蠟印","paper":"assets/7c23f426e2fe60d4.webp","envelope":"assets/19b314b9c350f99b.webp"}};
const LETTER_THEMES=Object.entries(LETTER_ASSETS).map(([key,item])=>[key,item.label]);
const LETTER_DEFAULT='classic';
function letterThemeLabel(style){return LETTER_ASSETS[style]?.label||LETTER_ASSETS.classic.label;}
function eligibleLetterThemes(parts){const total=parts.reduce((sum,x)=>sum+countChars(x),0);return LETTER_THEMES.slice(0,total>=120?5:total>=100?4:3);}
function validLetterStyle(style,parts){return eligibleLetterThemes(parts).some(([key])=>key===style)?style:LETTER_DEFAULT;}
// A real assignment URL may be supplied by the teacher in the shared URL (upload=...).
const LETTER_UPLOAD_URL=(()=>{try{const raw=new URLSearchParams(location.search).get('upload');if(!raw)return '';const u=new URL(raw);return u.protocol==='https:'?u.href:'';}catch{return '';}})();
function letterUploadHTML(){return LETTER_UPLOAD_URL?`<a class="upload-letter" href="${htmlEsc(LETTER_UPLOAD_URL)}" target="_blank" rel="noopener noreferrer">前往上傳／繳交</a>`:'<span class="sub small">請依老師指定的方式繳交信件。</span>';}
const letterImages=new Map();
function paperImage(style){style=LETTER_ASSETS[style]?style:LETTER_DEFAULT;if(!letterImages.has(style)){const img=new Image();const promise=new Promise((resolve,reject)=>{img.onload=()=>resolve(img);img.onerror=()=>{letterImages.delete(style);reject(Error('信紙載入失敗'));};});letterImages.set(style,promise);img.src=LETTER_ASSETS[style].paper;}return letterImages.get(style);}
function letterBody(parts){return parts.map((x,i)=>x.trim()?letterPrompts[i][1]+x.trim()+(/[。！？]$/.test(x.trim())?'':'。'):'');}
function endingHTML(){return `<div class="ending"><img loading="lazy" decoding="async" src="${IM.k7}" alt="清晨，父親陪伴敘里奧"><div><h2>那些沒有說出口的愛</h2><p>故事的開始，敘里奧沒能真正理解與接納父親的建議；而父親也不知道，孩子每天夜裡默默付出的努力。</p><p>最令人難過的是，他們明明深愛著彼此，也都在替對方擔心，卻因為有些話沒有說清楚，讓誤會越陷越深。</p><p>如果我們總是將自己的想法藏在心裡，或只從自己的角度理解別人，久而久之，或許連一句簡單的關心、一句「我愛你」，都不再那麼容易說出口。</p><h3>愛需要表達，也需要傾聽。</h3><p>每個人表達愛與關懷的方式不同。主動溝通、積極傾聽，理解並尊重彼此的觀點，才能讓關係更美好。</p><p class="ending-action">想一想：在家庭或校園遇到不同意見時，你可以先問對方哪一句話？</p></div></div>`;}
// Draw the same A4 artwork for preview and download, using local system fonts.
// A shared composition routine renders both the live preview and print export.
async function paintLetter(canvas,name,body,style=LETTER_DEFAULT,scale=1){
 const image=await paperImage(style),w=620,h=877;
 canvas.width=w*scale;canvas.height=h*scale;const ctx=canvas.getContext('2d');ctx.scale(scale,scale);
 ctx.fillStyle='#fff9eb';ctx.fillRect(0,0,w,h);ctx.drawImage(image,0,0,w,h);
 const safe={classic:[85,535,95,786],floral:[125,495,175,705],forest:[115,505,155,705],gold:[120,500,195,700],royal:[125,495,190,695]}[style]||[85,535,95,786];
 const [left,right,top,bottom]=safe,width=right-left;const font='"Noto Serif TC","PingFang TC","Microsoft JhengHei",serif';
 ctx.fillStyle=style==='classic'?'#304658':style==='forest'?'#33492c':'#573526';ctx.textAlign='center';ctx.font='bold 22px '+font;ctx.fillText('寄給敘里奧的一封信',w/2,top,width);
 const paragraphs=['親愛的敘里奧：',name?'你好！我是 602 班的'+name+'。':'你好！我是 602 班的＿＿＿。',...body.filter(Boolean)];
 function wrap(p){const lines=[];let line='';for(const c of p){if(c==='\n'||ctx.measureText(line+c).width>width){lines.push(line);line=c==='\n'?'':c;}else line+=c;}lines.push(line);return lines;}
 let size=20,lines,total;const room=bottom-top-70;
 for(;size>=12;size--){ctx.font=size+'px '+font;lines=paragraphs.map(wrap);total=lines.reduce((n,block)=>n+block.length*size*1.47+size*.50,0);if(total<=room)break;}
 const fits=size>=12; if(!fits){size=12;ctx.font=size+'px '+font;lines=paragraphs.map(wrap);}
 ctx.save();ctx.beginPath();ctx.rect(left,top+25,width,bottom-top-55);ctx.clip();ctx.textAlign='left';let y=top+36;
 for(const block of lines){for(const line of block){ctx.fillText(line,left,y);y+=size*1.47;}y+=size*.50;}ctx.restore();
 ctx.textAlign='right';ctx.fillText('602 班　'+(name||'＿＿＿')+' 敬上',right,bottom,width);return fits;
}
async function makeLetterPNG(name,body,style=LETTER_DEFAULT){const canvas=document.createElement('canvas');try{if(!await paintLetter(canvas,name,body,style,4))return null;const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('無法產生圖片');return await setPngPrintResolution(blob);}finally{canvas.width=1;canvas.height=1;}}
// Set 300 dpi so print apps that read PNG metadata can infer the A4 size.
async function setPngPrintResolution(blob){
 const bytes=new Uint8Array(await blob.arrayBuffer()), data=Uint8Array.of(112,72,89,115,0,0,46,35,0,0,46,35,1);let crc=0xffffffff;
 for(const byte of data){crc^=byte;for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}crc^=0xffffffff;
 const chunk=Uint8Array.of(0,0,0,9,...data,crc>>>24,(crc>>>16)&255,(crc>>>8)&255,crc&255), parts=[bytes.slice(0,33),chunk], view=new DataView(bytes.buffer);
 for(let pos=33;pos+12<=bytes.length;){const end=pos+view.getUint32(pos)+12;if(end>bytes.length)throw Error('PNG 格式錯誤');if(String.fromCharCode(...bytes.subarray(pos+4,pos+8))!=='pHYs')parts.push(bytes.subarray(pos,end));pos=end;}
 return new Blob(parts,{type:'image/png'});
}
let letterBlobURL='';
function releaseLetterURL(){if(letterBlobURL)URL.revokeObjectURL(letterBlobURL);letterBlobURL='';}
let authorName='',letterRewardSeen=0;
// Match sticky position to the actual header, including expanded ink tools.
(function syncLetterStickyHeader(){const header=document.querySelector('header');if(!header)return;function update(){document.documentElement.style.setProperty('--letter-sticky-top',Math.ceil(header.getBoundingClientRect().height+12)+'px');}update();if(typeof ResizeObserver==='function')new ResizeObserver(update).observe(header);window.addEventListener('resize',update,{passive:true});})();
/* Native sticky layout stays within the writing section and cannot cover its footer. */
window.syncLetterFollow=()=>{};
function composeLetter(root,student=false){
 releaseLetterURL();root.innerHTML=`<div class="reference-heading"><h2>第三關｜寄給敘里奧的一封信</h2></div><div class="write-columns work-reference live-letter-layout"><form class="writer"><label>我是 602 班的<input name="author" required maxlength="40" placeholder="姓名或署名" value="${htmlEsc(authorName)}"></label>${letterPrompts.map((p,i)=>`<label><b>${i+1}．${p[0]}</b><span>${p[1]}……</span><textarea name="part${i}" required rows="2" placeholder="${htmlEsc(p[2])}">${htmlEsc(letterParts[i])}</textarea></label>`).join('')}<div class="letter-form-actions">${student?'':'<button type="button" data-go="3">回到第二關</button>'}<button type="button" class="pri" data-compose>完成，選擇信紙</button>${student?'':'<button type="button" data-lesson="publish-letter">發布書信任務</button><button type="button" data-lesson="ending:show">課程統整</button>'}</div></form><div class="letter-follow-slot"><aside class="live-letter-aside" aria-label="書信與課文參考"><div class="letter-follow-tools"><button type="button" data-follow-evidence aria-expanded="false">回課本找證據</button><button type="button" data-collapse-preview aria-pressed="true">書信即時預覽</button></div><div class="letter-reference reader-surface" hidden><div data-ref-image></div></div><div class="letter-result live-letter-preview"><div class="letter-preview-head"><b>書信即時預覽</b></div><canvas class="letter-preview-canvas" width="620" height="877" aria-label="書信即時預覽"></canvas><p class="sub small" data-preview-status></p></div></aside></div></div><dialog class="letter-picker" aria-label="選擇信紙與信封"><div class="letter-picker-head"><h2>為你的信選一款信封</h2><button type="button" data-picker-close>返回修改</button></div><div class="letter-reward-notice" role="status" aria-live="polite" hidden></div><div class="letter-picker-grid"><div class="letter-picker-options"><div class="letter-options" role="group" aria-label="信封款式"></div><div class="letter-picker-actions"><div class="letter-action-row" data-letter-actions></div><p class="sub small" role="status" data-export-status></p></div></div><div class="letter-picker-preview"><p>搭配信紙預覽</p><canvas class="letter-preview-canvas" width="620" height="877" aria-label="選款後的書信預覽"></canvas></div></div></dialog>`;
 const form=root.querySelector('form'),result=root.querySelector('.letter-result'),live=result.querySelector('canvas'),dialog=root.querySelector('.letter-picker'),options=dialog.querySelector('.letter-options'),finalCanvas=dialog.querySelector('canvas'),actions=dialog.querySelector('[data-letter-actions]'),exportStatus=dialog.querySelector('[data-export-status]');
 const reference=root.querySelector('.letter-reference');
 function showReference(n){reference.querySelector('[data-ref-image]').innerHTML=pageBook(n,[],'letter-ref')+pageButtons([120,121,122,123,124,125],n,'ref');reference.querySelectorAll('[data-ref-page]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.refPage)===n)));}
 const followAside=root.querySelector('.live-letter-aside'),followButton=followAside.querySelector('[data-follow-evidence]'),collapseButton=followAside.querySelector('[data-collapse-preview]');
 function setLetterPane(mode){reference.hidden=mode!=='reference';result.hidden=mode!=='preview';followAside.dataset.collapsed=String(mode==='none');followButton.setAttribute('aria-expanded',String(mode==='reference'));collapseButton.setAttribute('aria-pressed',String(mode==='preview'));if(mode==='reference'&&!reference.querySelector('img'))showReference(120);if(mode==='preview')updateLive();followAside.scrollTop=0;}
 followButton.onclick=()=>setLetterPane(reference.hidden?'reference':'none');
 collapseButton.onclick=()=>setLetterPane(result.hidden?'preview':'none');
 reference.onclick=e=>{const button=e.target.closest('[data-ref-page]');if(button)showReference(Number(button.dataset.refPage));};
 function collect(){authorName=form.elements.author.value.trim();letterParts=letterParts.map((_,i)=>form.elements['part'+i].value.trim());}
 let previewTimer=0,previewVersion=0,exportVersion=0;let submitted=null,rewardNoticeTimer=0;
 function updateLive(){clearTimeout(previewTimer);const token=++previewVersion;previewTimer=setTimeout(async()=>{try{const name=authorName,body=letterBody(letterParts);await paperImage(LETTER_DEFAULT);if(token!==previewVersion||!live.isConnected)return;const fit=await paintLetter(live,name,body,LETTER_DEFAULT);if(token===previewVersion)result.querySelector('[data-preview-status]').textContent=fit?'':'內容較長，完成後請檢查排版。';}catch{result.querySelector('[data-preview-status]').textContent='預覽載入失敗。';}},90);}
 function closePicker(){closeLessonDialog(dialog);}
 dialog.querySelector('[data-picker-close]').onclick=closePicker;
 dialog.addEventListener('close',()=>{clearTimeout(rewardNoticeTimer);dialog.querySelector('.letter-reward-notice').hidden=true;exportVersion++;releaseLetterURL();actions.innerHTML='';});
 form.oninput=e=>{if(typeof e.target.setCustomValidity==='function')e.target.setCustomValidity('');collect();letterDone=false;letterStyle=validLetterStyle(letterStyle,letterParts);scheduleSave();updateLive();};form.onsubmit=e=>e.preventDefault();
 async function chooseStyle(style){if(!submitted||!eligibleLetterThemes(submitted.parts).some(([key])=>key===style))return;letterStyle=style;scheduleSave();const token=++exportVersion;releaseLetterURL();options.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.style===style)));actions.innerHTML='';exportStatus.textContent='正在排版…';try{await paperImage(style);if(token!==exportVersion||!dialog.open)return;const fit=await paintLetter(finalCanvas,submitted.name,submitted.body,style);if(!fit){exportStatus.textContent='內容超過此款信紙的版面，請返回修改或選擇其他信紙。';return;}const blob=await makeLetterPNG(submitted.name,submitted.body,style);if(token!==exportVersion||!dialog.open||!dialog.isConnected)return;if(!blob){exportStatus.textContent='內容超過一張 A4。';return;}letterBlobURL=URL.createObjectURL(blob);const fname='602_'+submitted.name.replace(/[\\/:*?"<>|]/g,'_');actions.innerHTML=`<a class="save-letter" download="${htmlEsc(fname+'_'+letterThemeLabel(style)+'_給敘里奧的信.png')}" href="${letterBlobURL}">下載我的信・A4 PNG</a>`+letterUploadHTML()+(student?'<button type="button" data-send>送出給老師</button>':'');letterDone=true;scheduleSave();exportStatus.textContent='';if(student){actions.querySelector('[data-send]').onclick=async()=>{const b=actions.querySelector('[data-send]');b.disabled=true;await studentSend('我是602班的'+submitted.name+'。'+submitted.body.join('　'));if(b.isConnected)b.disabled=false;};}}catch{if(token===exportVersion)exportStatus.textContent='信件產生失敗，請重新選擇。';}}
 options.onclick=e=>{const b=e.target.closest('button[data-style]');if(b)chooseStyle(b.dataset.style);};
 root.querySelector('[data-compose]').onclick=()=>{collect();for(const [i,p] of letterPrompts.entries())form.elements['part'+i].setCustomValidity(countChars(letterParts[i])<(p[3]||1)?(p[3]?'請至少寫 30 字。':'請寫下你的想法。'):'');form.elements.author.setCustomValidity(authorName?'':'請先署名。');if(!form.reportValidity())return;submitted={name:authorName,parts:[...letterParts],body:letterBody(letterParts)};const eligible=eligibleLetterThemes(submitted.parts),level=eligible.length,previous=letterRewardSeen;
 const newGold=level>=4&&previous<4,newRoyal=level>=5&&previous<5;
 const notice=dialog.querySelector('.letter-reward-notice');clearTimeout(rewardNoticeTimer);notice.hidden=true;notice.classList.toggle('royal',newRoyal);
 notice.innerHTML=newRoyal?'<strong>你解鎖了珍藏版・玫瑰蠟印！</strong>謝謝你用心把想法寫下來。'+(newGold?' 金飾花語也已解鎖。':''):newGold?'<strong>你解鎖了隱藏版・金飾花語！</strong>你的用心，讓這封信更加特別。':'';
 options.innerHTML=eligible.map(([key,label],i)=>{const gold=i===3,royal=i===4,reveal=gold&&newGold?' reveal-gold':royal&&newRoyal?' reveal-royal':'';return `<button type="button" class="letter-option${reveal}" data-style="${key}" aria-pressed="false" ${royal&&newGold?'style="--reveal-delay:.55s"':''}><img src="${LETTER_ASSETS[key].envelope}" alt="${label}信封"><span>${label}</span>${gold||royal?`<span class="reward-label">${royal?'珍藏版':'隱藏版'}</span><i class="reward-rays" aria-hidden="true"></i><i class="reward-stars" aria-hidden="true"></i>`:''}</button>`;}).join('');
 openLessonDialog(dialog);if(newGold||newRoyal){notice.hidden=false;rewardNoticeTimer=setTimeout(()=>{notice.hidden=true;},2000);letterRewardSeen=level;scheduleSave();}chooseStyle(validLetterStyle(letterStyle,submitted.parts));};
 if(student||cur===5)updateLive();window.syncLetterFollow?.();
 root.refreshLetterPreview=updateLive;
}
function renderLetter(){builtStages.add(5);if(finalShown){releaseLetterURL();letterRoot.innerHTML=endingHTML()+'<button data-lesson="ending:back">返回信件</button><button data-go="0">回到首頁</button>';return;}composeLetter(letterRoot);}
function resetNotes(){noteReferenceOpen=true;lessonNote=0;notePage=120;revealed={s:false,f:false};life=['','','','','',''];emotionChoices={};lifeEmotions={};emotionOverviewOpen=false;lifeEmotionUnlocked=false;lifeEmotionPrompted=false;renderNotes()}
function resetGraph(){lessonEvents=clone(DEFAULT_EVENTS);demoRatio=[...DEFAULT_DEMO_RATIO];cluesOpen=false;graphPhase='intro';graphHelpOpen=false;graphMode='s';graphSelected=[0,'s'];graphPage=120;renderGraph()}
function resetLetter(){authorName='';letterRewardSeen=0;letterStyle='classic';letterParts=['','','','',''];letterDone=false;finalShown=false;renderLetter()}
function ensureLessonStage(n){if(builtStages.has(n))return;const render={3:renderNotes,5:renderLetter}[n];if(!render)return;render();builtStages.add(n);}
hooks.afterGo.unshift(n=>{const wasBuilt=builtStages.has(n);ensureLessonStage(n);if(n===5&&wasBuilt)letterRoot.refreshLetterPreview?.();});
document.addEventListener('input',ev=>{const a=ev.target;if(a.dataset.life!==undefined){life[+a.dataset.life]=a.value;refreshLifeEmotionVisibility();}scheduleSave();});
function evidencePage(i,k){const e=lessonEvents[i],q=k==='s'?e.se:e.fe;return e.p.find(n=>window.LESSON_RECTS?.[n]?.[q]?.length)||e.p[0];}function paintClues(){
 const box=graphRoot.querySelector('#graph-clues');
 if(!box)return;
 box.hidden=false;
 const [i,k]=graphSelected,e=lessonEvents[i],evidence=k==='s'?e.se:e.fe;
 box.innerHTML=`<h3>${i+1}. ${e.t}</h3>${cluesOpen?`<p><b class="person ${k}">${k==='s'?'敘里奧':'父親'}</b>　${k==='s'?e.sm:e.fm}</p><blockquote class="small-quote">${evidence?'「'+htmlEsc(evidence)+'」':'本事件沒有父親當下感受的文本依據。'}</blockquote>`:''}${graphPhase==='share'?'<div class="task">請說說你們的分配，以及支持這個分配的一句課文。其他組抓到什麼不同的細節？</div>':''}<div class="reader-surface">${pageButtons(e.p,graphPage,'gp')}${pageBook(graphPage,cluesOpen&&evidence?[[k,graphPage,evidence,'']]:[],'graph-book')}</div>`;
}
function setGraphFocus(i,k){
 if(studentRole)return;
 if(graphSelected[0]===i&&graphSelected[1]===k)return;
 graphSelected=[i,k];graphPage=evidencePage(i,k);
 const line=graphRoot.querySelector(`.graph-line[data-event="${i}"][data-person="${k}"]`);
 if(!line)return;
 graphRoot.querySelector('.active-line')?.classList.remove('active-line');
 graphRoot.querySelector('.active-event')?.classList.remove('active-event');
 line.classList.add('active-line');line.closest('.graph-row').classList.add('active-event');
 paintClues();
}
function followGraph(target){
 if(studentRole)return;
 const row=target.closest('.graph-row');
 if(!row)return;
 const line=target.closest('.graph-line')||row.querySelector('.active-line')||row.querySelector('.graph-line');
 if(line)setGraphFocus(Number(line.dataset.event),line.dataset.person);
}
graphRoot.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'&&!e.buttons)followGraph(e.target)});
graphRoot.addEventListener('focusin',e=>followGraph(e.target));
graphRoot.addEventListener('pointerdown',e=>followGraph(e.target),true);
graphRoot.addEventListener('click',e=>{
 const toggle=e.target.closest('#clue-switch');
 if(!toggle)return;
 cluesOpen=!cluesOpen;toggle.textContent=cluesOpen?'收起線索':'展開線索';
 toggle.setAttribute('aria-expanded',String(cluesOpen));paintClues();
});
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-lesson]');if(!b)return;const [a,v,w]=b.dataset.lesson.split(':');if(a==='noteRef'){noteReferenceOpen=!noteReferenceOpen;renderNotes();noteRoot.querySelector('.ref-trigger').focus({preventScroll:true})}else if(a==='nt'){lessonNote=+v;noteReferenceOpen=lessonNote<3;notePage=[120,121,124,120][lessonNote];revealed={s:false,f:false};renderNotes()}else if(a==='np'){noteReferenceOpen=true;notePage=+v;renderNotes();}else if(a==='reveal'){revealed[v]=!revealed[v];if(revealed[v]){noteReferenceOpen=true;const line=noteTasks[lessonNote].lines.find(x=>x[0]===v&&x[1]===notePage)||noteTasks[lessonNote].lines.find(x=>x[0]===v);if(line)notePage=line[1];}renderNotes()}else if(a==='gm'){graphMode=v;if(v!=='both'){graphSelected[1]=v;graphPage=evidencePage(graphSelected[0],v);}renderGraph()}else if(a==='ge'){graphEdit=!graphEdit;renderGraph()}else if(a==='focus'){setGraphFocus(+v,w)}else if(a==='gp'){graphPage=+v;paintClues()}else if(a==='ending'){finalShown=v==='show';renderLetter();if(finalShown){setClassPanel(false);publishMode('wait',{},true);}}else if(a==='vote'){publishMode('vote',{question:v==='son'?'敘里奧的行為真的達成他想幫助爸爸的目的嗎？':'父親的行為真的達成他希望孩子專心學習的目的嗎？',options:['有','部分有，部分沒有','沒有','我還需要思考']});}else if(a==='graph-vote'){const [i,k]=graphSelected;publishMode('vote',{question:lessonEvents[i].t+'：你認為'+(k==='s'?'敘里奧':'父親')+'此時最在乎什麼？',options:['敘里奧的學習與感受','父親','訂單與收入','還不能確定']});}else if(a==='publish-letter'){publishMode('letter',{});}});
// Logical four chapters; puzzle and textbook are two subpages of chapter one.
$('#return-summary').onclick=()=>{if(!reviewed)showStory(true);navigate(1);};$('#t1 h2').textContent='第一關｜故事拼圖與課文大意';$('#t2 h2').textContent='第一關｜完整課本筆記';$('#n1').textContent='前往第二關 ▶';$('#n1').dataset.go='3';$('#t2 .book-continue').textContent='前往第二關 ▶';steps();
// Classroom control (standalone student preview, optional real LAN server).
const isStudent=new URLSearchParams(location.search).get('role')==='student';let studentView,teacherKey='',room='',lastState='',pollTimer=null;let localMode={mode:'wait',data:{},rev:0};const apiBase=!staticHosting&&!independentRole&&(location.protocol==='http:'||location.protocol==='https:')?'/api':'';
const panel=document.createElement('div');panel.id='classroom-panel';panel.hidden=true;panel.innerHTML=`<h3>課堂控制 <button id="class-close" style="float:right">關閉</button></h3><p id="class-status" class="sub">單機模式｜可預覽學生端；跨裝置同步需啟動部署包。</p><div class="chips"><button id="class-start">建立課堂／QR Code</button><button data-class="wait">等待上課</button><button data-class="notes">開放筆記</button><button data-class="puzzle">故事拼圖</button><button data-class="letter">書信任務</button><button id="class-preview">學生端預覽</button></div><div id="class-qr"></div><div id="class-results"></div>`;document.body.appendChild(panel);const control=document.createElement('button');control.id='class-toggle';control.textContent='課堂控制';const directoryBox=$('#directory');
directoryBox.append(control);if(independentRole)control.hidden=true;
const recapButton=document.createElement('button');recapButton.textContent='課堂統整';
directoryBox.insertBefore(recapButton,control);
const recap=document.createElement('dialog');recap.className='lesson-recap';recap.setAttribute('aria-label','課堂統整');
recap.innerHTML='<div class="recap-actions"><button type="button" data-recap-close>關閉</button></div><h2>課堂統整</h2><div data-recap-content></div>';
document.body.append(recap);
function closeDirectory(){directoryBox.hidden=true;$('#directory-toggle').setAttribute('aria-expanded','false')}
function closeRecap(){closeLessonDialog(recap);}
recap.querySelector('[data-recap-close]').addEventListener('click',closeRecap);
recap.addEventListener('cancel',e=>{e.preventDefault();closeRecap();});
recap.addEventListener('close',()=>$('#directory-toggle').focus({preventScroll:true}));
recapButton.onclick=()=>{closeDirectory();setClassPanel(false);if(!recap.open){const content=recap.querySelector('[data-recap-content]');if(!content.hasChildNodes())content.innerHTML=endingHTML();openLessonDialog(recap);recap.scrollTop=0;}};
function setClassPanel(open){panel.hidden=!open;control.setAttribute('aria-expanded',String(open));$('#prep-create')?.setAttribute('aria-expanded',String(open));}
control.setAttribute('aria-controls','classroom-panel');control.setAttribute('aria-expanded','false');control.onclick=()=>{closeDirectory();setClassPanel(panel.hidden)};$('#class-close').onclick=()=>setClassPanel(false);
new MutationObserver(()=>{control.setAttribute('aria-expanded',String(!panel.hidden));$('#prep-create')?.setAttribute('aria-expanded',String(!panel.hidden));}).observe(panel,{attributes:true,attributeFilter:['hidden']});
const prep=$('#prep-screen');prep.hidden=true;
if(!isStudent&&n0===0){prep.hidden=false;}$('#prep-go').onclick=()=>{prep.hidden=true;};$('#prep-create').onclick=()=>{const open=panel.hidden;setClassPanel(open);if(open&&!room&&!creatingRoom)$('#class-start').click();};$('#prep-independent').onclick=async()=>{const url=new URL(location.href);url.search='';url.hash='';url.searchParams.set('role','independent');if(LETTER_UPLOAD_URL)url.searchParams.set('upload',LETTER_UPLOAD_URL);if(location.protocol==='file:'){alert('請先將 HTML 放至網站，才可以分享學生網址。');return;}try{await navigator.clipboard.writeText(url.href);$('#prep-independent').textContent='已複製學生網址';}catch{prompt('複製學生自主學習網址',url.href);}};if(staticHosting){$('#prep-create').hidden=true;$('#class-start').hidden=true;$('#class-status').textContent='GitHub Pages 靜態模式：學生可自主學習，尚未連接跨裝置課堂服務。';}if(independentRole){$('#prep-screen h1').textContent='少年筆耕｜自主學習';$('#prep-screen .classroom-guide').hidden=true;}
let bc=null;try{if(typeof BroadcastChannel==='function')bc=new BroadcastChannel('shaonian-demo');}catch(e){/* standalone and sandboxed previews need no channel */}
async function api(path,data){if(!apiBase)throw Error('未啟動伺服器');const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);try{const res=await fetch(apiBase+path,{...(data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{cache:'no-store'}),signal:controller.signal});if(!res.ok)throw Error('連線失敗');return await res.json();}finally{clearTimeout(timer);}}
let publishQueue=Promise.resolve(),revision=0;
function pollSerial(fn,delay){let stopped=false,timer;async function tick(){try{await fn()}finally{if(!stopped)timer=setTimeout(tick,delay)}}tick();return ()=>{stopped=true;clearTimeout(timer)}}

async function publishMode(mode,data,quiet=false){if(studentRole||independentRole)return;revision=Math.max(Date.now(),revision+1);localMode={mode,data,rev:revision};bc?.postMessage(localMode);if(room&&teacherKey){try{const payload={room,key:teacherKey,mode,data};const pending=publishQueue.catch(()=>{}).then(()=>api('/publish',payload));publishQueue=pending;await pending;$('#class-status').textContent=`課堂 ${room}｜已發布 ${mode}`;}catch(e){$('#class-status').textContent='發布失敗，請檢查網路。';}}else{if(!quiet)setClassPanel(true);$('#class-status').textContent='單機預覽已更新；未連線學生裝置。';}}
let creatingRoom=false;
$('#class-start').onclick=async()=>{if(creatingRoom||room)return;creatingRoom=true;$('#class-start').disabled=true;try{const v=await api('/create',{});room=v.room;teacherKey=v.key;const studentURL=new URL(location.href);studentURL.search='';studentURL.hash='';studentURL.searchParams.set('role','student');studentURL.searchParams.set('room',room);const url=studentURL.href;const block=`<img class="class-qr-img" src="/qr?room=${encodeURIComponent(room)}" alt="加入課堂 QR Code"><p>課堂代碼：${room}</p><a href="${htmlEsc(url)}" target="_blank">${htmlEsc(url)}</a>`;$('#class-qr').innerHTML=block;$('#prep-qr').innerHTML=block;$('#class-status').textContent='課堂已建立。學生掃描 QR Code 加入。';pollTimer?.();const activeRoom=room,activeKey=teacherKey;pollTimer=pollSerial(async()=>{try{const r=await api('/results?room='+encodeURIComponent(activeRoom)+'&key='+encodeURIComponent(activeKey));if(room!==activeRoom||teacherKey!==activeKey||!Array.isArray(r.responses))return;const counts=Object.create(null);for(const x of r.responses){const a=String(x.answer);if(a.length<45)counts[a]=(counts[a]||0)+1;}$('#class-results').innerHTML=`<p>已連線 ${r.students} 人｜已提交 ${r.responses.length} 人</p>${Object.entries(counts).map(([a,n])=>`<div class="vote-result"><span>${htmlEsc(a)}　${n} 人</span><div style="width:${n/Math.max(1,r.responses.length)*100}%"></div></div>`).join('')}${r.responses.map((x,i)=>`<details><summary>學生回覆 ${i+1}</summary><p style="white-space:pre-wrap">${htmlEsc(typeof x.answer==='string'?x.answer:JSON.stringify(x.answer))}</p></details>`).join('')}`;}catch{}},1500);}catch(e){$('#class-status').textContent='目前沒有連線服務。請從部署包啟動 server.py 後再建立課堂。';}finally{creatingRoom=false;$('#class-start').disabled=!!room;}};
$('#class-preview').onclick=()=>{const u=new URL(location.href);u.searchParams.set('role','student');if(room)u.searchParams.set('room',room);u.hash='';window.open(u.href,'_blank');setTimeout(()=>bc?.postMessage(localMode),500);};
panel.addEventListener('click',e=>{const b=e.target.closest('[data-class]');if(!b)return;const m=b.dataset.class;publishMode(m,m==='notes'?{page:cur===3?notePage:BOOK_DATA[bookIndex].page,context:cur===3?'view':'summary',lines:cur===3?noteTasks[lessonNote].lines.filter(x=>revealed[x[0]]):[],showBook:bookShown,showSummary:summaryShown}:{});});
if(!isStudent)hooks.afterBook.push(()=>{if(localMode.mode==='notes'&&cur===2)publishMode('notes',{page:BOOK_DATA[bookIndex].page,context:'summary',showBook:bookShown,showSummary:summaryShown});});
function syncNoteMode(){if(window.lessonReady&&cur===3&&localMode.mode==='notes')publishMode('notes',{page:notePage,context:'view',lines:noteTasks[lessonNote].lines.filter(x=>revealed[x[0]])});}
window.lessonReady=true;
let studentId=Math.random().toString(36).slice(2);try{studentId=sessionStorage.getItem('shaonian-student')||studentId}catch{};try{sessionStorage.setItem('shaonian-student',studentId)}catch{};
let submitting=false;
async function studentSend(answer){if(submitting)return;const submittedRevision=localMode.rev;submitting=true;const buttons=[...studentView.querySelectorAll('button:not(:disabled)')];buttons.forEach(b=>b.disabled=true);try{if(room){await api('/answer',{room,id:studentId,answer,rev:submittedRevision})}else{bc?.postMessage({demoAnswer:answer});}if(localMode.rev===submittedRevision){studentView.innerHTML='<div class="student-wait"><h1>已完成任務</h1><p>請專心聽講，等待老師指示。</p></div>';try{sessionStorage.setItem(studentDraftKey()+':sent','1')}catch{}}}catch{alert('提交未確認，作答已保留。請確認連線後再試。');}finally{submitting=false;buttons.forEach(b=>{if(b.isConnected)b.disabled=false;});}}
function renderStudent(state){if(!state||!['wait','notes','vote','letter','puzzle'].includes(state.mode))return;localMode=state;const d=state.data||{};if(studentWasSent()){studentView.innerHTML='<div class="student-wait"><h1>已完成任務</h1><p>請等待老師指示。</p></div>';return;}if(state.mode==='vote'&&d.activity==='ratio'){openGroupTask(d);return;}if(state.mode==='notes'){const pg=BOOK_DATA.some(x=>x.page===Number(d.page))?Number(d.page):120;const p=BOOK_DATA.find(x=>x.page===pg);const summaries=d.showSummary?(SUMMARY_POS[pg]||[]).map(x=>`<p>${NU[x.n-1]} ${DA[x.n-1]}</p>`).join(''):'';studentView.innerHTML=`<div class="student-content"><h2>課本筆記　P.${pg}</h2><div class="chips"><button id="szm">−</button><button id="sz0">100%</button><button id="szp">＋</button></div>${pageBook(pg,(Array.isArray(d.lines)?d.lines:[]).filter(x=>x[1]===pg),'student-book',d.context==='view')}${d.showBook&&p?`<p>${p.marks.map(x=>x.label+' '+x.num).join('　')}</p>`:''}${summaries}${(Array.isArray(d.lines)?d.lines:[]).filter(x=>x[1]===pg).map(x=>`<p>「${htmlEsc(x[2])}」${htmlEsc(x[3])}</p>`).join('')}</div>`;let z=1;const set=()=>{$('#student-book .evidence-paper').style.width=(z*100)+'%';};$('#szm').onclick=()=>{z=Math.max(1,z-.25);set()};$('#szp').onclick=()=>{z=Math.min(3,z+.25);set()};$('#sz0').onclick=()=>{z=1;set()};}else if(state.mode==='vote'){studentView.innerHTML=`<div class="student-content"><h2>${htmlEsc(d.question)}</h2>${(Array.isArray(d.options)?d.options:[]).map(x=>`<button class="student-choice">${htmlEsc(x)}</button>`).join('')}</div>`;studentView.querySelectorAll('.student-choice').forEach(b=>b.onclick=()=>studentSend(b.textContent));}else if(state.mode==='letter'){const saved=readStudentDraft();authorName=typeof saved?.author==='string'?saved.author:'';letterStyle=LETTER_THEMES.some(x=>x[0]===saved?.style)?saved.style:'classic';letterRewardSeen=[4,5].includes(saved?.rewardSeen)?saved.rewardSeen:0;letterParts=validStrings(saved?.parts,5)?saved.parts:['','','','',''];composeLetter(studentView,true);}else if(state.mode==='puzzle'){const saved=readStudentDraft();let order=saved?.timeline===true&&validTimeline(saved.order)?anchorTimeline(saved.order):anchorTimeline(),pick=null;studentView.innerHTML='<div class="student-content"><h2>故事拼圖師</h2><p>第 4 格已提供，將其餘六張圖片放進上方格子。</p><div class="grid puzzle-board" data-student-timeline></div><button id="sp-check" class="pri">檢查答案</button><p id="sp-msg" aria-live="polite"></p></div>';const board=studentView.querySelector('[data-student-timeline]');function draw(){paintPuzzle(board,order,pick);}attachTimeline(board,()=>order,()=>pick,v=>pick=v,(a,b)=>{if(!movePuzzle(order,a,b))return;pick=null;SFX.swap();writeStudentDraft({timeline:true,order});$('#sp-msg').textContent='';draw();},draw);draw();$('#sp-check').onclick=()=>{if(order.some(c=>!c))$('#sp-msg').textContent='請先將七張圖片全部放入上方格子。';else if(order.join('')==='1234567')studentSend('故事拼圖完成');else $('#sp-msg').textContent='再試試看，請調整順序。';};}else studentView.innerHTML='<div class="student-wait"><h1>等待上課</h1><p>請將注意力轉回課堂。</p></div>';}
function adjustBoundary(handle,position){
 const widget=handle.closest('[data-direct-ratio]');
 const source=widget?.dataset.directRatio;const [i,k]=(source||'').split(':');const values=source==='demo'?demoRatio:lessonEvents[Number(i)]?.[k];
 const j=Number(handle.dataset.boundary);if(!Array.isArray(values)||![0,1].includes(j)||!Number.isFinite(position))return;
 const limits=[0,values[0],values[0]+values[1],100];
 const cut=Math.max(limits[j],Math.min(limits[j+2],Math.round(position)));
 values[j]=cut-limits[j];values[j+1]=limits[j+2]-cut;widget.classList.toggle('near-cuts',values[1]<=20);
 const totals=[0,values[0],values[0]+values[1],100];
 widget.querySelectorAll('.barseg').forEach((seg,i)=>{seg.style.width=values[i]+'%';seg.textContent=values[i]>=13?values[i]+'%':'';});
 widget.querySelectorAll('output').forEach((out,i)=>out.value=values[i]+'%');
 widget.querySelectorAll('.ratio-handle').forEach((button,i)=>{
  button.style.left=totals[i+1]+'%';
  for(const [name,n] of [['min',totals[i]],['max',totals[i+2]],['now',totals[i+1]],['text',totals[i+1]+'%']])button.setAttribute('aria-value'+name,n);
 });scheduleSave();
}
let ratioDrag=null;
function dragRatio(e,handle){
 const rect=handle.parentElement.getBoundingClientRect();if(!rect.width)return;
 adjustBoundary(handle,(e.clientX-rect.left-ratioDrag.offset)*100/rect.width);
}
graphRoot.addEventListener('pointerdown',e=>{
 let handle=e.target.closest('.ratio-handle');
 if(!e.isPrimary||e.button!==0)return;
 const direct=e.target.closest('[data-direct-ratio] .ratio-track');
 if(!handle&&direct){const rect=direct.getBoundingClientRect();const options=[...direct.querySelectorAll('.ratio-handle')].map(h=>({h,d:Math.abs(e.clientX-(rect.left+rect.width*Number(h.getAttribute('aria-valuenow'))/100))})).sort((a,b)=>a.d-b.d);if(options[0]?.d<=(e.pointerType==='mouse'?15:24))handle=options[0].h;}
 if(!handle)return;
 const rect=handle.parentElement.getBoundingClientRect(),center=rect.left+rect.width*Number(handle.getAttribute('aria-valuenow'))/100;
 ratioDrag={handle,id:e.pointerId,start:e.clientX,offset:e.clientX-center};try{handle.setPointerCapture(e.pointerId)}catch{}if(e.cancelable)e.preventDefault();
});
graphRoot.addEventListener('pointermove',e=>{if(ratioDrag?.id===e.pointerId){if(Math.abs(e.clientX-ratioDrag.start)>1)dragRatio(e,ratioDrag.handle);return;}const track=e.target.closest('[data-direct-ratio] .ratio-track');if(track){const r=track.getBoundingClientRect();track.style.cursor=[...track.querySelectorAll('.ratio-handle')].some(h=>Math.abs(e.clientX-r.left-r.width*Number(h.getAttribute('aria-valuenow'))/100)<=15)?'ew-resize':'';}});
for(const type of ['pointerup','pointercancel','lostpointercapture'])graphRoot.addEventListener(type,e=>{if(ratioDrag?.id===e.pointerId){if(type==='pointerup'&&Math.abs(e.clientX-ratioDrag.start)>1)dragRatio(e,ratioDrag.handle);ratioDrag=null;}});
graphRoot.addEventListener('keydown',e=>{
 const handle=e.target.closest('.ratio-handle');if(!handle)return;
 const now=Number(handle.getAttribute('aria-valuenow'));
 const move={ArrowLeft:now-1,ArrowDown:now-1,ArrowRight:now+1,ArrowUp:now+1,Home:Number(handle.getAttribute('aria-valuemin')),End:Number(handle.getAttribute('aria-valuemax'))};
 if(e.key in move){e.preventDefault();e.stopPropagation();adjustBoundary(handle,move[e.key]);}
});
graphRoot.addEventListener('click',e=>{
 const action=e.target.closest('[data-phase]')?.dataset.phase;if(!action)return;
 if(action==='publish'){const [i,k]=graphSelected;if(!lessonEvents[i]?.[k]){alert('這個事件缺少文本依據，請選擇可調整比例的題目。');return;}publishMode('vote',{activity:'ratio',i,k,question:lessonEvents[i].t,options:[]});return;}
 if(action==='help'||action==='help-close'){
  if(graphPhase==='intro'){graphRoot.querySelector('#graph-play-guide')?.scrollIntoView({block:'nearest'});return;}
  graphHelpOpen=action==='help'&&!graphHelpOpen;renderGraph();
  graphRoot.querySelector('[data-phase="help"]')?.closest('details')?.querySelector('summary')?.focus({preventScroll:true});return;
 }
 if(!['group','share'].includes(action))return;
 const starting=graphPhase==='intro'&&action==='group';
 if(starting){
  const guide=graphRoot.querySelector('#graph-play-guide');
  if(guide?.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   if(guide.dataset.closing)return;guide.dataset.closing='true';guide.querySelectorAll('button').forEach(b=>b.disabled=true);
   const h=guide.getBoundingClientRect().height;
   guide.style.overflow='hidden';guide.style.boxSizing='border-box';
   const finish=()=>{if(!guide.isConnected||graphPhase!=='intro')return;graphPhase='group';graphHelpOpen=false;renderGraph();scheduleSave();graphRoot.querySelector('.graph-controls')?.scrollIntoView({block:'nearest'});};
   guide.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0,paddingTop:'0px',paddingBottom:'0px',marginTop:'0px',marginBottom:'0px',borderWidth:'0px'}],{duration:230,easing:'ease-in-out',fill:'forwards'}).finished.then(finish,finish);return;
  }
 }
 graphPhase=action;graphHelpOpen=false;renderGraph();scheduleSave();
});
function openGroupTask(d){
 if(!validIndex(d.i,DEFAULT_EVENTS.length)||!['s','f'].includes(d.k)){studentView.textContent='任務資料不完整，請老師重新發布。';return;}lessonEvents=clone(DEFAULT_EVENTS);const saved=readStudentDraft();if(validRatio(saved?.ratio)&&lessonEvents[d.i][d.k])lessonEvents[d.i][d.k]=saved.ratio;graphPhase='group';graphHelpOpen=false;graphMode=d.k;graphSelected=[d.i,d.k];graphPage=evidencePage(d.i,d.k);cluesOpen=false;renderGraph();
 studentView.replaceChildren(graphRoot);
 graphRoot.querySelector('.lesson-bottom')?.remove();
 graphRoot.querySelectorAll('[data-phase],[data-lesson^="gm:"]').forEach(b=>b.hidden=true);
 const send=document.createElement('button');send.textContent='送出小組想法';studentView.appendChild(send);
 send.onclick=()=>{const [i,k]=graphSelected;studentSend(lessonEvents[i].t+'／'+(k==='s'?'敘里奧':'父親')+'：'+(lessonEvents[i][k]?.join('%、')+'%' ).replace('undefined%','無法判斷'));};
}
function validRatio(v){return Array.isArray(v)&&v.length===3&&v.every(x=>Number.isInteger(x)&&x>=0&&x<=100)&&v.reduce((a,b)=>a+b,0)===100}
function validStrings(v,n){return Array.isArray(v)&&v.length===n&&v.every(x=>typeof x==='string')}
function validOrder(v){return Array.isArray(v)&&v.length===7&&[...v].sort().join('')==='1234567'}
function studentDraftKey(){return 'shaonian-v3:student:'+encodeURIComponent(room||'preview')+':'+encodeURIComponent(localMode.rev)+':'+localMode.mode}
function readStudentDraft(){try{return JSON.parse(sessionStorage.getItem(studentDraftKey())||'null')}catch{return null}}
function writeStudentDraft(data){try{sessionStorage.setItem(studentDraftKey(),JSON.stringify(data))}catch{storageNotice('本機無法儲存學生草稿。')}}
function studentWasSent(){try{return sessionStorage.getItem(studentDraftKey()+':sent')==='1'}catch{return false}}
if(isStudent){document.body.classList.add('student-role');prep.hidden=true;studentView=document.createElement('div');studentView.id='student-view';document.body.appendChild(studentView);room=new URLSearchParams(location.search).get('room')||'';const status=document.createElement('p');status.id='student-status';status.setAttribute('role','status');document.body.appendChild(status);renderStudent(localMode);
 if(room&&apiBase){pollTimer=pollSerial(async()=>{try{const r=await api('/state?room='+encodeURIComponent(room)+'&id='+encodeURIComponent(studentId));if(!r||r.rev==null||!['wait','notes','vote','letter','puzzle'].includes(r.mode))throw Error('invalid state');status.textContent='';if(r.rev!==lastState){lastState=r.rev;renderStudent(r)}}catch{status.textContent='連線暫時中斷｜保留目前作答，正在重新連線。';}},1100)}else if(room){status.textContent='跨裝置課堂需要透過伺服器開啟，請向老師確認連線。';}else if(bc){bc.onmessage=e=>{if(e.data?.mode&&e.data.rev!==localMode.rev)renderStudent(e.data)};bc.postMessage({requestState:true});}else{status.textContent='此瀏覽器不支援單機同步預覽。';}
}else if(bc){bc.onmessage=e=>{if(e.data?.requestState)bc.postMessage(localMode);if(e.data?.demoAnswer)$('#class-results').textContent='單機預覽回覆：'+e.data.demoAnswer;};}
// Space advances the current substep rather than skipping a whole stage.
document.addEventListener('keydown',e=>{if(e.key!==' '||e.ctrlKey||e.metaKey||e.altKey||keyBlocked(e)||moving||isStudent)return;if(cur===3){e.preventDefault();e.stopImmediatePropagation();if(lessonNote<2){lessonNote++;noteReferenceOpen=lessonNote<3;notePage=[120,121,124,120][lessonNote];revealed={s:false,f:false};renderNotes()}else navigate(5);}else if(cur===4){e.preventDefault();e.stopImmediatePropagation();if(graphPhase==='intro'){graphRoot.querySelector('[data-phase="group"]')?.click();return;}if(graphMode==='s')graphMode='f';else if(graphMode==='f')graphMode='both';else{navigate(5);return;}graphSelected[1]=graphMode==='f'?'f':'s';renderGraph();}else if(cur===5){e.preventDefault();e.stopImmediatePropagation();if(letterDone)$('#'+ 't5').querySelector('[data-lesson="ending:show"]')?.click();}},true);


/* Tablet reading mode: a full-width page with a separate, touch-scrollable summary strip. */
(()=>{
 const toggle=document.querySelector('#book-student-view'), panel=document.querySelector('#tablet-summary-panel'), frame=document.querySelector('#book-frame');
 if(!toggle||!panel)return;
 let tablet=false,turnTimer=0;
 function paintPanel(){
  const p=BOOK_DATA[bookIndex], items=SUMMARY_POS[p.page]||[];
  panel.hidden=!tablet||!summaryShown;
  panel.innerHTML=items.length?items.map(m=>`<article class="tablet-summary-card"><b>${NU[m.n-1]}大意</b>${DA[m.n-1]}</article>`).join(''):'<div class="book-summary-panel-empty">本頁沒有新增段落大意，請接續閱讀課文。</div>';
  if(!summaryShown)panel.hidden=true;
 }
 hooks.afterBook.push(paintPanel);
 toggle.addEventListener('click',()=>{
  tablet=!tablet;document.body.classList.toggle('tablet-reading',tablet);
  toggle.setAttribute('aria-pressed',String(tablet));toggle.textContent=tablet?'返回課堂展示':'平板閱讀';
  renderBook();requestAnimationFrame(()=>{sizeBook();fitBookSummaries()});
 });
 hooks.beforePage.push(i=>{
  frame.classList.remove('page-next','page-prev');void frame.offsetWidth;
  frame.classList.add(i>bookIndex?'page-next':'page-prev');
  clearTimeout(turnTimer);turnTimer=setTimeout(()=>frame.classList.remove('page-next','page-prev'),430);
 });
 // Touch users can swipe the page while the individual tablet layout is active.
 let start=null,swiped=false;
 frame.addEventListener('pointerdown',e=>{if(!tablet||!e.isPrimary||e.pointerType==='mouse'||e.button!==0||window.inkState.busy()||moving)return;start={x:e.clientX,y:e.clientY,id:e.pointerId};swiped=false;},{passive:true});
 frame.addEventListener('pointerup',e=>{
  if(!start||e.pointerId!==start.id)return;if(window.inkState.busy()){start=null;return;}const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;
  if(Math.abs(dx)>54&&Math.abs(dx)>Math.abs(dy)*1.25){swiped=true;changeBook(dx<0?bookIndex+1:bookIndex-1);}
 },{passive:true});
 frame.addEventListener('pointercancel',()=>{start=null});
 frame.addEventListener('click',e=>{if(swiped){e.stopImmediatePropagation();swiped=false;}},true);
})();


// Keep popovers inside their available width, and remember a dragged position when changing pages.
(()=>{
 const positions=new Map();
 const owner=el=>el.closest('.integrated-reader-wrap')?'integrated':el.closest('.letter-reference')?'letter':el.closest('.graph-evidence')?'graph':el.matches('.main-pages')?'main':'notes';
 function place(el,x,y){
  const host=el.offsetParent;if(!host)return;
  const w=Math.max(0,host.clientWidth-el.offsetWidth),h=Math.max(0,host.clientHeight-el.offsetHeight);
  el.style.left=Math.round(w*x)+'px';el.style.top=Math.round(h*y)+'px';
 }
 function restore(){document.querySelectorAll('.page-float').forEach(el=>{const pos=positions.get(owner(el));if(pos)place(el,...pos);});}
 let drag=null,skip=null;
 document.addEventListener('pointerdown',e=>{
  const handle=e.target.closest('.page-float>summary');if(!handle||e.button!==0)return;
  const el=handle.parentElement,box=el.getBoundingClientRect();
  drag={el,handle,id:e.pointerId,x:e.clientX,y:e.clientY,dx:e.clientX-box.left,dy:e.clientY-box.top,moved:false};
 });
 document.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const {el,handle}=drag;if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
  drag.moved=true;handle.setPointerCapture(e.pointerId);el.open=false;
  const host=el.offsetParent;if(!host)return;const box=host.getBoundingClientRect(),limit=v=>Math.max(0,Math.min(1,v));
  const pos=[limit((e.clientX-box.left-drag.dx)/Math.max(1,host.clientWidth-el.offsetWidth)),limit((e.clientY-box.top-drag.dy)/Math.max(1,host.clientHeight-el.offsetHeight))];
  positions.set(owner(el),pos);place(el,...pos);
 });
 document.addEventListener('pointerup',()=>{if(drag?.moved){skip=drag.handle;setTimeout(()=>skip=null,0);}drag=null;});
 document.addEventListener('pointercancel',()=>drag=null);
 document.addEventListener('click',e=>{
  if(skip&&skip.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();return;}
  document.querySelectorAll('.compact-menu[open]').forEach(menu=>{if(!menu.contains(e.target)||e.target.closest('button'))menu.open=false;});
  requestAnimationFrame(restore);
 },true);
 document.addEventListener('toggle',e=>{
  const menu=e.target;if(!menu.matches?.('.compact-menu[open]'))return;
  const panel=menu.querySelector('.menu-panel');if(!panel)return;
  panel.style.left='0px';panel.style.top='100%';panel.style.bottom='';
  const rect=panel.getBoundingClientRect(),host=menu.closest('.integrated-reader-wrap,.reader-surface,#book-stage');
  const bounds=host?.getBoundingClientRect(),right=Math.min(innerWidth-5,bounds?.right??Infinity),left=Math.max(4,bounds?.left??0);
  panel.style.maxWidth=Math.max(50,right-left)+'px';
  panel.style.left=Math.max(left-rect.left,Math.min(0,right-rect.right))+'px';
  if(rect.bottom>Math.min(innerHeight,bounds?.bottom??Infinity)&&menu.getBoundingClientRect().top>rect.height){panel.style.top='auto';panel.style.bottom='100%';}
 },true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const menu=document.querySelector('.compact-menu[open]');if(menu){menu.open=false;menu.querySelector('summary').focus();}}});
 window.addEventListener('resize',restore);
})();
/* V3.0: local recovery. Teacher data is never loaded into student mode. */
(()=>{
 const key=independentRole?'shaonian-v3:independent':'shaonian-v3:teacher', status=document.createElement('p');status.id='storage-status';status.setAttribute('role','status');status.className='sub';
 const actions=prep.querySelector('.prep-actions');actions.insertAdjacentHTML('afterbegin','<button type="button" id="resume-lesson">繼續上次進度</button><button type="button" id="new-lesson">開始新課堂（清除本機紀錄）</button>');prep.querySelector('.prep-card').append(status);
 const menuStatus=document.createElement('p');menuStatus.className='sub';menuStatus.id='storage-menu-status';directoryBox.append(menuStatus);
 storageNotice=message=>{status.textContent=message;menuStatus.textContent=message;if(studentRole&&$('#student-status'))$('#student-status').textContent=message;};
 let prior=null, active=false,timer=0,lastSaved='';
 try{prior=JSON.parse(localStorage.getItem(key)||'null');if(![3,4].includes(prior?.version))prior=null;}catch{storageNotice('本機儲存不可用，請勿依賴重新整理後恢復。');}
 const resume=$('#resume-lesson'),fresh=$('#new-lesson');resume.disabled=!prior;
 if(prior)storageNotice('已找到上次課堂紀錄。可繼續，或開始新課堂。');
 function save(){clearTimeout(timer);timer=0;if(!active||studentRole)return;try{const data={version:4,timeline:true,summaryWork,cur,done,od,reviewed,bookIndex,bookShown,summaryShown,lessonNote,notePage,noteReferenceOpen,revealed,life,emotionChoices,lifeEmotions,graphPhase,graphMode,graphSelected,graphPage,cluesOpen,ratios:lessonEvents.map(e=>({s:e.s,f:e.f})),demoRatio,authorName,letterStyle,letterRewardSeen,letterParts,letterDone,finalShown,snd,ink:window.inkState.export()};const serialized=JSON.stringify(data);if(serialized!==lastSaved){localStorage.setItem(key,serialized);lastSaved=serialized;}prior=data;resume.disabled=false;storageNotice('本機進度已儲存（此瀏覽器）。');}catch{storageNotice('本機儲存失敗或容量不足；目前畫面仍保留，請勿重新整理。');}}
 scheduleSave=()=>{if(studentRole){if(localMode.mode==='letter')writeStudentDraft({author:authorName,style:letterStyle,rewardSeen:letterRewardSeen,parts:letterParts});else if(localMode.mode==='vote'&&localMode.data?.activity==='ratio')writeStudentDraft({ratio:lessonEvents[graphSelected[0]]?.[graphSelected[1]]});return;}if(!active)return;clearTimeout(timer);timer=setTimeout(save,450);};
 function restore(data){if(!data)return;active=true;summaryWork=data.summaryWork&&typeof data.summaryWork==='object'?data.summaryWork:{};done=data.done&&typeof data.done==='object'?data.done:{};od=data.timeline===true&&validTimeline(data.od)?anchorTimeline(data.od):data.reviewed?[...AN]:anchorTimeline();r1();if(data.reviewed)showStory(true);bookIndex=validIndex(data.bookIndex,BOOK_DATA.length)?data.bookIndex:0;bookShown=data.bookShown===true;summaryShown=data.summaryShown===true;
 lessonNote=validIndex(data.lessonNote,noteTasks.length)?data.lessonNote:0;noteReferenceOpen=typeof data.noteReferenceOpen==='boolean'?data.noteReferenceOpen:lessonNote<3;notePage=Number(data.notePage)||120;revealed={s:data.revealed?.s===true,f:data.revealed?.f===true};if(validStrings(data.life,6))life=data.life;emotionChoices={};lifeEmotions={};for(let i=0;i<DEFAULT_EVENTS.length;i++)for(const k of ['s','f']){const key=i+':'+k,v=data.emotionChoices?.[key];if(emotionOptions(k==='s'?'syrio':'father').some(o=>o.id===v))emotionChoices[key]=v;}for(const k of ['s','f'])if(publicEmotions.some(o=>o[0]===data.lifeEmotions?.[k]))lifeEmotions[k]=data.lifeEmotions[k];builtStages.delete(3);
 lessonEvents=clone(DEFAULT_EVENTS);lessonEvents.forEach((e,i)=>{for(const k of ['s','f'])if(e[k]&&validRatio(data.ratios?.[i]?.[k]))e[k]=data.ratios[i][k]});if(validRatio(data.demoRatio))demoRatio=data.demoRatio;graphPhase=['intro','group','share'].includes(data.graphPhase)?data.graphPhase:'intro';graphMode=['s','f','both'].includes(data.graphMode)?data.graphMode:'s';graphSelected=validIndex(data.graphSelected?.[0],lessonEvents.length)&&['s','f'].includes(data.graphSelected?.[1])?data.graphSelected:[0,'s'];graphPage=Number(data.graphPage)||120;cluesOpen=data.cluesOpen===true;builtStages.delete(4);
 authorName=typeof data.authorName==='string'?data.authorName.slice(0,40):'';letterStyle=LETTER_THEMES.some(x=>x[0]===data.letterStyle)?data.letterStyle:'classic';letterRewardSeen=[4,5].includes(data.letterRewardSeen)?data.letterRewardSeen:0;if(validStrings(data.letterParts,5))letterParts=data.letterParts;letterDone=data.letterDone===true;finalShown=data.finalShown===true;builtStages.delete(5);snd=data.snd!==false;$('#sd').setAttribute('aria-pressed',String(snd));$('#sd').title=snd?'關閉音效':'開啟音效';window.inkState.restore(data.ink);prep.hidden=true;go(validIndex(data.cur,6)?data.cur:0);renderBook();save();}
 if(studentRole)return;
 resume.onclick=()=>restore(prior);
 fresh.onclick=()=>{if(prior&&!confirm('確定清除上次課堂的本機學習紀錄？'))return;try{localStorage.removeItem(key)}catch{};prior=null;resume.disabled=true;active=true;prep.hidden=true;done={};summaryWork={};emotionChoices={};lifeEmotions={};emotionOverviewOpen=false;builtStages.delete(3);go(0);save();};
 $('#prep-go').onclick=()=>{if(prior){restore(prior);return;}active=true;prep.hidden=true;save();};
 if(n0!==0){if(prior){prep.hidden=false;}else{active=true;save();}}
 document.addEventListener('click',scheduleSave);document.addEventListener('input',scheduleSave);document.addEventListener('pointerup',scheduleSave);document.addEventListener('keyup',scheduleSave);window.addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
})();
// V4.1.1.5: staged warm-up, limited concurrency, no bulk decode.
const warmSeen=new Set(),warmActive=new Map();let warmQueue=[],warmTimer=0,warmGeneration=0;
function transitionSources(key){const t=STORY_ART.transitions[key];return key==='lamp'?[t.darkSrc,t.litSrc]:(t.frames||[]).map(f=>f.src);}
function warmAllowed(){const c=navigator.connection||navigator.mozConnection||navigator.webkitConnection;return !document.hidden&&!c?.saveData&&!['slow-2g','2g'].includes(c?.effectiveType);}
function warmPump(){if(!warmAllowed())return;while(warmActive.size<2&&warmQueue.length){const src=warmQueue.shift();if(!src||warmSeen.has(src)||warmActive.has(src))continue;const img=new Image();img.decoding='async';try{img.fetchPriority='low';}catch(_){}let timeout;const done=ok=>{clearTimeout(timeout);img.onload=img.onerror=null;warmActive.delete(src);if(ok)warmSeen.add(src);warmPump();};warmActive.set(src,img);img.onload=()=>done(true);img.onerror=()=>done(false);timeout=setTimeout(()=>done(false),12000);img.src=src;}}
function warmNext(n){clearTimeout(warmTimer);warmQueue=[];const generation=++warmGeneration;if(studentRole||!warmAllowed())return;const next=n===0?[...transitionSources('door'),...Object.keys(IM).filter(k=>k!=='hero').map(k=>IM[k])]:n===1||n===2?[...transitionSources('lamp'),...BOOK_DATA.map(p=>p.img)]:n===3?[...transitionSources('letter'),LETTER_ASSETS[LETTER_DEFAULT].paper,...LETTER_THEMES.slice(0,3).map(([k])=>LETTER_ASSETS[k].envelope)]:[];warmQueue=[...new Set(next)].filter(src=>!warmSeen.has(src)&&!warmActive.has(src));warmTimer=setTimeout(()=>{if(generation===warmGeneration)warmPump();},450);}
hooks.afterGo.push(warmNext);
// Direct deep links do not pass through the late registered lifecycle hooks.
if(!studentRole){ensureLessonStage(cur);warmNext(cur);}
window.addEventListener('pageshow',()=>{if(!studentRole)warmNext(cur);});
document.documentElement.dataset.lessonReady='yes';
const bootStatus=document.getElementById('boot-status');if(bootStatus)bootStatus.hidden=true;
for(const id of ['prep-go','prep-create','prep-independent']){const b=document.getElementById(id);if(b)b.disabled=false;}
try{performance.mark('lesson-ready');}catch(_){}

const prepBackgroundObserver=new MutationObserver(()=>document.body.classList.toggle('lesson-started',prep.hidden));prepBackgroundObserver.observe(prep,{attributes:true,attributeFilter:['hidden']});document.body.classList.toggle('lesson-started',prep.hidden);
