// Exercise the production gesture handlers and release logic using a manual
// clock. No browser, network, rendering library or device simulator is needed.
const vm = require('node:vm'), fs=require('node:fs'), assert=require('node:assert/strict');
const code=fs.readFileSync('src/catalog.js','utf8');
let time=0, frame, tail, counter=0, events={},buttons={};
const noop=()=>{};
const elem=()=>({
  addEventListener:(type,fn)=>{events[type]=fn},
  classList:{add:noop,remove:noop},setPointerCapture:noop,hasPointerCapture:()=>false,
  getBoundingClientRect:()=>({width:680}),closest:()=>null,style:{}
});
const $=k=>buttons[k]??=elem();
const env={window:elem(),strip:elem(),studio:elem(),track:elem(),$: $,layout:{monitor:{compact:false}},
  clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),ar:false,reading:false,current:'projects',moving:true,slide:0,raf:0,
  cards:[0,1,2,3],exhibits:['a','b','c','d'].map(name=>({name})),text:x=>x,
  requestAnimationFrame:f=>{frame=f;return ++counter},cancelAnimationFrame:()=>frame=null,
  setTimeout:f=>{tail=f;return ++counter},clearTimeout:()=>tail=null,
  performance:{now:()=>time}};
const core=code.slice(code.indexOf('let drag='),code.indexOf('function paintStory'));
const logic=code.match(/const indexOfSlide=.*;/)[0]+core+`
renderDeck=()=>{};setActiveCard=()=>{};
bindCatalog();
({stride,position:()=>positionInDeck,sliding:()=>!!glide,held:()=>!!drag,resetStrip,
 reset:()=>{slide=0;resetStrip()},releaseTarget,changeSlide,indexOfSlide,jumpTo})`;
const h=vm.runInNewContext(logic,env);
function send(type,x,y=200,dt=24,arrow=false){
 time+=dt;
 events['pointer'+type]({type:'pointer'+type,button:0,isPrimary:true,pointerId:6,timeStamp:time,clientX:x,clientY:y,target:{closest:()=>arrow}});
}
function wheel(x,y=0,dt=17){
 time+=dt;events.wheel({deltaX:x,deltaY:y,deltaMode:0,cancelable:true,preventDefault:noop,timeStamp:time});
}
function step(ms){time+=ms;const run=frame;frame=null;run?.(time)}
function settle(n){tail?.();step(740);assert.equal(env.slide,n);assert.equal(h.position(),n);assert(!h.held()&&!h.sliding())}
const pixels=()=>h.position()*h.stride(),near=(x,y)=>assert.ok(Math.abs(x-y)<.001,x+' vs '+y);
send('down',500);send('move',499,204);send('move',380,201);near(pixels(),120);send('up',380);settle(1);
send('down',266);send('move',383);send('up',383);settle(0);
// Reversal beyond the next card follows by exactly 65 pixels.
send('down',790);send('move',42);near(pixels(),748);send('move',107);near(pixels(),683);send('up',107);settle(1);
h.reset();send('down',450);send('move',310);send('up',450);settle(0);
send('down',450);send('up',370);settle(1);
send('down',440);send('move',460,201,260);send('up',460,201,145);settle(1);
send('down',440);send('move',359);send('cancel',359);settle(1);
send('down',440);send('move',439,233);send('up',351,252);settle(1);
send('down',430);send('move',550);events.blur();settle(1);
h.reset();h.changeSlide(1);step(174);const before=pixels();
assert(before>100&&before<h.stride()*.5);
send('down',300);near(pixels(),before);send('move',392);near(pixels(),before-92);send('up',392);settle(0);
h.changeSlide(1);step(286);send('down',480);send('move',370);send('up',370);settle(1);
h.reset();for(let i=0;i<9;i++)h.changeSlide(-1);step(360);assert(h.indexOfSlide(Math.round(h.position()))>=0);settle(3);
h.jumpTo(1);settle(1);
h.reset();wheel(-37);wheel(-48);wheel(-9);near(pixels(),-94);settle(3);
wheel(2,0,110);settle(3);wheel(1,260);settle(3);
env.ar=true;h.reset();send('down',389);send('move',472);near(pixels(),83);send('up',472);settle(1);
wheel(70,0,345);near(pixels(),h.stride()-70);settle(0);
env.moving=false;h.changeSlide(-1);settle(3);env.ar=false;h.reset();
env.layout.monitor.compact=true;send('down',337);send('move',216);near(pixels(),121);send('up',216);settle(1);
console.log('Verified drag distance, interrupted snaps, cancellation, wrapping, delayed release, wheel tails, direction and reduced motion.');

// A fresh pull back near the original card must cancel stale flick speed.
env.moving=true;env.layout.monitor.compact=false;h.reset();
send('down',510);send('move',275,201,60);send('move',350,200,18);send('up',350,200,10);settle(0);
h.reset();send('down',720);send('move',230);send('move',-160);send('up',-160,200,3);settle(2);
h.reset();send('down',550);send('move',404,201,30);send('up',404,201,10);step(162);
const catchPoint=h.position();
send('down',403);send('move',491);near(h.position(),catchPoint-88/h.stride());send('up',491);settle(0);
console.log('Verified short reversal, long flick and interrupted drag.');
