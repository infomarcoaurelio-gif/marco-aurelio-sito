(function(){
'use strict';
const rail=document.getElementById('ba-rail'),grid=document.getElementById('ba-grid'),gallery=document.getElementById('ba-gallery-dialog'),viewer=document.getElementById('ba-viewer'),picture=document.getElementById('ba-picture'),zoomButton=document.getElementById('ba-zoom'),hint=document.getElementById('ba-hint'),name=document.getElementById('ba-name'),contact=document.getElementById('ba-contact');
const works=Array.from(rail.querySelectorAll('.ba-tile')).map(b=>({it:b.dataset.titleIt,en:b.dataset.titleEn,thumb:b.querySelector('img').getAttribute('src'),image:b.dataset.image,detail:b.dataset.detail}));
let current=0,zoomed=false,serial=0,trigger=null,down=null;
const english=()=>document.documentElement.lang==='en';
const title=w=>english()?w.en:w.it;
function updateLabels(){const w=works[current],en=english();name.textContent=title(w)+' · '+(current+1)+' / '+works.length;zoomButton.textContent=zoomed?(en?'− Full photograph':'− Fotografia completa'):(en?'＋ Enlarge detail':'＋ Ingrandisci dettaglio');hint.textContent=en?'Drag to explore the detail':'Trascina per esplorare il dettaglio';zoomButton.setAttribute('aria-pressed',String(zoomed));contact.href='https://wa.me/393482762842?text='+encodeURIComponent(en?'Hello, I would like to know more about '+title(w)+'.':'Ciao, vorrei informazioni su '+title(w)+'.');const img=picture.querySelector('img');if(img)img.alt=title(w);}
function resetZoom(){serial++;zoomed=false;picture.classList.remove('ba-zoomed');picture.scrollTop=picture.scrollLeft=0;updateLabels()}
function display(index){current=(index+works.length)%works.length;resetZoom();let img=document.createElement('img');img.src=works[current].image;img.draggable=false;picture.replaceChildren(img);updateLabels();if(!viewer.open)viewer.showModal();}
function toggleZoom(){if(!viewer.open)return;if(zoomed){display(current);return;}zoomed=true;picture.classList.add('ba-zoomed');updateLabels();const img=picture.querySelector('img'),token=++serial;function center(){if(token!==serial||!viewer.open||!zoomed)return;requestAnimationFrame(()=>{if(token!==serial||!viewer.open||!zoomed)return;picture.scrollLeft=(picture.scrollWidth-picture.clientWidth)/2;picture.scrollTop=(picture.scrollHeight-picture.clientHeight)/2;});}img.addEventListener('load',center,{once:true});img.src=works[current].detail;if(img.complete)center();}
function openGrid(){if(!gallery.open){gallery.showModal();document.body.style.overflow='hidden';}}
document.getElementById('ba-all').addEventListener('click',openGrid);
grid.append(...Array.from(rail.children).map(x=>{const clone=x.cloneNode(true);clone.querySelector('img').loading='lazy';return clone;}));
function clickTile(e){const tile=e.target.closest('.ba-tile');if(!tile)return;trigger=tile;display(Number(tile.dataset.index));document.body.style.overflow='hidden';}
rail.addEventListener('click',clickTile);grid.addEventListener('click',clickTile);
document.getElementById('ba-grid-close').addEventListener('click',()=>gallery.close());document.getElementById('ba-view-close').addEventListener('click',()=>viewer.close());
gallery.addEventListener('close',()=>{if(!viewer.open)document.body.style.overflow='';});
viewer.addEventListener('close',()=>{resetZoom();if(!gallery.open)document.body.style.overflow='';if(trigger)trigger.focus({preventScroll:true});});
zoomButton.addEventListener('click',toggleZoom);document.getElementById('ba-prev').addEventListener('click',()=>display(current-1));document.getElementById('ba-next').addEventListener('click',()=>display(current+1));
picture.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,id:e.pointerId,zoom:zoomed};});
picture.addEventListener('pointercancel',()=>{down=null;});
picture.addEventListener('pointerup',e=>{if(!down||down.id!==e.pointerId)return;const d=down;down=null;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(d.zoom||zoomed)return;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){display(current+(dx<0?1:-1));return;}if(Math.hypot(dx,dy)<12&&e.target.tagName==='IMG')toggleZoom();});
picture.addEventListener('click',e=>{if(e.detail===0&&!zoomed&&e.target.tagName==='IMG')toggleZoom();});
document.addEventListener('keydown',e=>{if(!viewer.open)return;if(e.key==='ArrowRight'&&!zoomed){e.preventDefault();display(current+1)}else if(e.key==='ArrowLeft'&&!zoomed){e.preventDefault();display(current-1)}});new MutationObserver(updateLabels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});updateLabels();

/* Continuous horizontal preview. The full gallery always contains the original 51 works. */
(function autoplayRail(){
 const region=document.getElementById('ba-gallery'),reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const originals=Array.from(rail.children),pause=document.getElementById('ba-pause');
 let stopped=false,frame=0,timer=0,previous=null,position=0,clones=[],visible=true;
 const setPauseLabel=()=>{const label=english()?'Pause gallery':'Ferma la galleria';pause.setAttribute('aria-label',label);pause.title=label};
 setPauseLabel();new MutationObserver(setPauseLabel).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 function clearClones(){clones.forEach(el=>el.remove());clones=[];}
 function stop(){
  if(stopped)return;stopped=true;clearTimeout(timer);cancelAnimationFrame(frame);pause.hidden=true;
  const firstClone=clones[0];
  if(firstClone&&firstClone.offsetLeft>=rail.scrollLeft+rail.clientWidth)clearClones();
  rail.classList.remove('ba-autoplay');
 }
 function extend(){
  if(clones.length)return;
  const step=originals[1].offsetLeft-originals[0].offsetLeft;
  const count=Math.min(originals.length,Math.ceil(rail.clientWidth/Math.max(1,step))+2);
  clones=originals.slice(0,count).map(tile=>{const clone=tile.cloneNode(true);clone.tabIndex=-1;clone.setAttribute('aria-hidden','true');clone.querySelector('img').loading='lazy';return clone});
  rail.append(...clones);
 }
 function tick(now){
  if(stopped)return;
  const elapsed=previous===null?0:Math.min(now-previous,50);previous=now;
  if(visible&&!document.hidden){
   const step=originals[1].offsetLeft-originals[0].offsetLeft;
   position+=elapsed*Math.max(28,Math.min(58,step/4))/1000;
   if(!clones.length&&position>=rail.scrollWidth-rail.clientWidth*2)extend();
   if(clones.length){const cycle=clones[0].offsetLeft-originals[0].offsetLeft;if(cycle>0&&position>=cycle){position%=cycle;rail.scrollLeft=position;clearClones();}}
   rail.scrollLeft=position;
  }
  frame=requestAnimationFrame(tick);
 }
 function start(){
  if(stopped||reduced.matches||originals.length<2||rail.scrollLeft>0||document.hidden){stop();return;}
  position=rail.scrollLeft;rail.classList.add('ba-autoplay');pause.hidden=false;frame=requestAnimationFrame(tick);
 }
 ['pointerdown','touchstart','wheel','keydown','focusin'].forEach(event=>region.addEventListener(event,stop,{passive:true,capture:true}));
 region.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')stop();});
 pause.addEventListener('click',stop);
 if(reduced.addEventListener)reduced.addEventListener('change',()=>{if(reduced.matches)stop()});
 if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;previous=null;}).observe(region);
 document.addEventListener('visibilitychange',()=>{previous=null});
 // Start exactly 2 seconds after this initialisation, unless the visitor has interacted.
 if(!reduced.matches)timer=setTimeout(start,2000);
})();
})();
