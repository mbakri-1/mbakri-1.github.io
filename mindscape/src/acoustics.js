// Existing field recordings, edited and looped for this build.
// The room filter follows the actual path, including reversals. No audio is
// requested, decoded or played before an explicit click on the sound button.
const outsideMix=[1,11600,1,.22];
const roomFilters={
   skills:[.26,1700,.13,.24],
   contact:[.34,2270,.22,.13],
   projects:[.15,760,.06,-.11],
   about:[.21,1160,.10,.16]
};
function roomMix(id,t){
 const [wall,cutoff,air,pan]=roomFilters[id]||outsideMix;
 // Keep the shore distant, even when heading towards the water.
 const crossing=soft(.36,.65,t);
 return {
   waves:.055*(1+(wall-1)*crossing),
   leaves:.034*(1+(air-1)*crossing),
   frequency:11600*Math.pow(cutoff/11600,crossing),
   pan:.22+(pan-.22)*crossing
 };
}
function createCoastSound(){
 let ctx,master,filter,pan,tracks,started,stopTimer;
 let lastRoom='home',lastStep=0;
 let amount=50,appliedRoom=null,appliedStep=-1;
 function setAmount(percent){
   amount=Math.min(100,Math.max(0,percent));
   if(sound&&master&&!document.hidden){
     master.gain.cancelScheduledValues(ctx.currentTime);
     if(amount)approach(master.gain,amount/50,.065);
     else{
       const now=ctx.currentTime,gain=master.gain;
       gain.setValueAtTime(gain.value,now);
       gain.linearRampToValueAtTime(0,now+.025);
     }
   }
 }
 const approach=(param,value,delay=.075)=>param.setTargetAtTime(value,ctx.currentTime,delay);
 function follow(room,t){
   lastRoom=room;lastStep=t;
   if(!master||!sound)return;
   // Outside the doorway the mix holds steady. Avoid rescheduling
   // four Web Audio parameters on every display refresh.
   const step=clamp(t,.36,.65);
   if(appliedRoom===room&&appliedStep===step)return;
   const mix=roomMix(room,step);
   appliedRoom=room;appliedStep=step;
   approach(filter.frequency,mix.frequency);
   approach(tracks[0].level.gain,mix.waves);
   approach(tracks[1].level.gain,mix.leaves);
   if(pan)approach(pan.pan,mix.pan,.13);
 }
 async function readClip(name){
   const path=artPath(name+'.m4a');
   let bytes;
   if(path.startsWith('data:')){
     const decoded=atob(path.slice(path.indexOf(',')+1));
     const data=new Uint8Array(decoded.length);
     for(let i=0;i<decoded.length;i++)data[i]=decoded.charCodeAt(i);
     bytes=data.buffer;
   }else{
     const response=await fetch(path);
     if(!response.ok)throw Error('Missing audio');
     bytes=await response.arrayBuffer();
   }
   return ctx.decodeAudioData(bytes);
 }
 function trimLoop(buffer){
   // Short equal-power overlap also protects against AAC priming samples
   // on decoders that keep padding at one or both ends.
   const offset=Math.round(buffer.sampleRate*.11);
   const n=buffer.length-2*offset;
   const y=ctx.createBuffer(buffer.numberOfChannels,n-offset,buffer.sampleRate);
   for(let c=0;c<y.numberOfChannels;c++){
     const input=buffer.getChannelData(c),out=y.getChannelData(c);
     out.set(input.subarray(offset,n));
     for(let i=0;i<offset;i++){
       const a=i*Math.PI/(offset*2);
       out[i]=Math.cos(a)*input[n+i]+Math.sin(a)*out[i];
     }
   }
   return y;
 }
 function prepareAudio(){
   const AudioEngine=window.AudioContext||window.webkitAudioContext;
   ctx=new AudioEngine({latencyHint:'playback'});
   master=ctx.createGain();master.gain.value=0;
   filter=ctx.createBiquadFilter();filter.type='lowpass';filter.Q.value=-3.5;
   filter.connect(master);master.connect(ctx.destination);
   if(ctx.createStereoPanner){pan=ctx.createStereoPanner();pan.connect(filter)}
   tracks=['shore','leaves'].map((key,i)=>{
     const level=ctx.createGain();level.gain.value=0;
     level.connect(i===0&&pan?pan:filter);
     return {key,level};
   });
   started=Promise.all(tracks.map(track=>readClip(track.key))).then(decoded=>{
     const start=ctx.currentTime+.06;
     tracks.forEach(({level},i)=>{
       const source=ctx.createBufferSource();source.buffer=trimLoop(decoded[i]);
       source.loop=true;source.connect(level);source.start(start);
     });
   });
 }
 async function listen(){
   clearTimeout(stopTimer);
   if(!sound||document.hidden){
     if(!ctx)return;
     approach(master.gain,0,.024);
     const sleep=()=>{if(!sound||document.hidden)ctx.suspend().catch(()=>{})};
     if(document.hidden)sleep();else stopTimer=setTimeout(sleep,150);
     return;
   }
   try{
     if(!ctx)prepareAudio();
     await Promise.all([started,ctx.resume()]);
     if(!sound||document.hidden)return;
     follow(lastRoom,lastStep);
     approach(master.gain,amount/50,.48);
   }catch{
     if(sound)speak(T('Coastal sound unavailable in this browser','صوت الساحل غير متاح في هذا المتصفح'));
   }
 }
 return {listen,follow,setAmount,get amount(){return amount}};
}
const coastalAudio=createCoastSound();
