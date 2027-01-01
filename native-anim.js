
(function(){var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function flipify(el){if(!el||reduce)return;var last="";
 setInterval(function(){var txt=el.textContent;if(txt===last||el.dataset.flipping)return;
  var prev=last;last=txt;el.dataset.flipping="1";
  el.innerHTML=[...txt].map(function(c,i){var ch=prev&&prev[i]!==c;
   return '<span class="flip-digit'+(ch?" flip":"")+'">'+c+"</span>"}).join("");
  last=el.textContent;delete el.dataset.flipping;},200);}
flipify(document.querySelector("#countdown"));
flipify(document.querySelector("#tasbihCount"));
var tb=document.querySelector("#tasbihBtn");
if(tb)tb.addEventListener("click",function(){
 if(window.AndroidAdhan&&AndroidAdhan.vibrate)AndroidAdhan.vibrate(15);
 else if(navigator.vibrate)navigator.vibrate(15);});
/* reorderable أذكاري */
function armReorder(){var list=document.querySelector("#adhkarList");
 if(!list||typeof adhkarCat==="undefined"||adhkarCat!=="__fav")return;
 [...list.querySelectorAll(".dhikr")].forEach(function(item,idx){
  if(item.querySelector(".drag-handle"))return;
  var h=document.createElement("button");h.className="drag-handle";h.textContent="⠿";
  h.setAttribute("aria-label","اسحب لإعادة الترتيب");item.prepend(h);
  h.addEventListener("pointerdown",function(e){e.preventDefault();
   var startY=e.clientY,items=[...list.querySelectorAll(".dhikr")],from=items.indexOf(item);
   item.classList.add("dragging");
   function move(ev){var dy=ev.clientY-startY;item.style.transform="translateY("+dy+"px)";
    var to=from;items.forEach(function(it,i){var r=it.getBoundingClientRect();
     if(ev.clientY>r.top&&ev.clientY<r.bottom)to=i;});item.dataset.to=to;}
   function up(){document.removeEventListener("pointermove",move);
    document.removeEventListener("pointerup",up);
    item.classList.remove("dragging");item.style.transform="";
    var to=+(item.dataset.to||from);
    if(to!==from){var fav=favorites();var m=fav.splice(from,1)[0];
     fav.splice(to,0,m);store.set("favAdhkar",fav);renderAdhkarDetail();armReorder();}}
   document.addEventListener("pointermove",move);
   document.addEventListener("pointerup",up);});});}
var list=document.querySelector("#adhkarList");
if(list)new MutationObserver(function(){armReorder()}).observe(list,{childList:true});
armReorder();})();
