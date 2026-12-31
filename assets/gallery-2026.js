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
})();
