/* Touch navigation: history stack for tabs/sub-views/popups so Android
   back button + edge swipe-back return to the previous in-app screen
   instead of exiting. Plus horizontal swipe between main tabs / surahs.
   Vertical scrolling is never intercepted (passive listeners, no preventDefault). */
(function(){
"use strict";
var TABS=["home","calendar","quran","adhkar","settings"];
function $(s){return document.querySelector(s)}
function $$(s){return [...document.querySelectorAll(s)]}
function snapshot(){
 var active=$(".tab.active");
 var tool=$$(".tool-panel").find(p=>!p.hidden);
 var panel=$$(".set-panel").find(p=>!p.hidden);
 return {laq:1,
  tab:active?active.id.replace("tab-",""):"home",
  tool:tool?tool.id.replace("tool-",""):null,
  adhkarDetail:!$("#adhkarDetail").hidden,
  adhkarTitle:$("#adhkarDetailTitle").textContent,
  sheet:!$("#sheet").hidden,
  panel:panel?panel.id:null,
  calPicker:!$("#calPicker").hidden,
  listenSurahs:$("#listenSurahs")?!$("#listenSurahs").hidden:false,
  tour:!!$("#tourBox"),
  scroll:window.scrollY};
}
function sig(s){return [s.tab,s.tool,s.adhkarDetail,s.adhkarTitle,s.sheet,s.panel,s.calPicker,s.listenSurahs,s.tour].join("|")}
var restoring=false,lastSig=null,lastSnap=null,pendingScroll=null;
function restore(s){
 if(!s||!s.laq)return;
 restoring=true;
 /* popups first */
 $("#sheet").hidden=!s.sheet;
 var tour=$("#tourBox");if(tour&&!s.tour)tour.remove();
 $("#calPicker").hidden=!s.calPicker;
 if($("#listenSurahs"))$("#listenSurahs").hidden=!s.listenSurahs;
 $$(".set-panel").forEach(p=>p.hidden=p.id!==s.panel);
 $("#adhkarDetail").hidden=!s.adhkarDetail;
 $("#adhkarHome").hidden=s.adhkarDetail;
 if(s.tool)$$(".tool-panel").forEach(p=>p.hidden=p.id!=="tool-"+s.tool);
 /* tab (showTab resets scroll; restore after) */
 if(typeof showTab==="function")showTab(s.tab);
 else $$(".tab").forEach(t=>t.classList.toggle("active",t.id==="tab-"+s.tab));
 lastSnap=snapshot();lastSig=sig(lastSnap);
 var y=s.scroll||0;
 requestAnimationFrame(()=>{window.scrollTo(0,y);restoring=false;});
}
window.addEventListener("popstate",e=>{restore(e.state)});
/* observe view changes -> push history entry (debounced) */
var timer=null;
function check(){
 if(restoring)return;
 var s=snapshot(),g=sig(s);
 if(lastSig===null){lastSig=g;lastSnap=s;
   try{history.replaceState(s,"")}catch(e){}return}
 if(g!==lastSig){
   /* save scroll of previous screen into its history entry is not possible
      after the fact; keep previous snapshot scroll updated continuously */
   lastSig=g;lastSnap=s;
   try{history.pushState(s,"")}catch(e){}
 }
}
/* keep current entry's scroll fresh (throttled) so back restores position */
var scrollTimer=null;
window.addEventListener("scroll",()=>{
 if(restoring||scrollTimer)return;
 scrollTimer=setTimeout(()=>{scrollTimer=null;
  if(restoring)return;var s=snapshot();
  if(sig(s)===lastSig){lastSnap=s;try{history.replaceState(s,"")}catch(e){}}},250);
},{passive:true});
new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(check,60)})
 .observe(document.body,{subtree:true,attributes:true,attributeFilter:["hidden","class"],childList:true});
check();
/* ---- touch gestures ---- */
var startX=0,startY=0,startT=0,startTarget=null;
document.addEventListener("touchstart",e=>{
 var t=e.changedTouches[0];startX=t.clientX;startY=t.clientY;startT=Date.now();startTarget=e.target;
},{passive:true});
document.addEventListener("touchend",e=>{
 var t=e.changedTouches[0],dx=t.clientX-startX,dy=t.clientY-startY,dt=Date.now()-startT;
 if(dt>600||Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.6)return; /* vertical scroll / tap: ignore */
 var el=startTarget;
 if(el&&el.closest&&el.closest("input,select,textarea,.chips,#bottomNav,.sheet-card,#tourBox,.drag-handle,[type=range]"))return;
 var w=window.innerWidth,edge=startX<28||startX>w-28;
 var s=snapshot();
 if(edge){ /* swipe from either edge = back (matches Android gesture) */
   if(sig(s)!==sig({tab:"home",tool:null,adhkarDetail:false,adhkarTitle:"",sheet:false,panel:null,calPicker:false,listenSurahs:false,tour:false}))
     history.back();
   return;
 }
 if(s.sheet||s.tour)return;
 if(s.tab==="reader"){ /* swipe between surahs: RTL, swipe right = next */
   if(typeof curSurah!=="undefined"&&typeof openSurah==="function"){
     var n=curSurah+(dx>0?1:-1);
     if(n>=1&&n<=114)openSurah(n,1);
   }
   return;
 }
 var i=TABS.indexOf(s.tab);if(i<0)return;
 /* RTL: swipe left moves to next tab, swipe right to previous */
 var j=i+(dx<0?1:-1);
 if(j>=0&&j<TABS.length&&typeof showTab==="function")showTab(TABS[j]);
},{passive:true});
/* expose for tests */
window.__laqNav={snapshot:snapshot,restore:restore,sig:sig};
})();
