// Blue-hour map only. Keep illustration coordinates consistent with the
// shoreline and facade hit targets. Neither room art nor routes live here.
const headlands=[
 {
   band:[0,116,1586,352],
   ridge:'M0 310L84 300L166 312L259 301L331 316L388 304L471 317L542 317L547 254L555 242L563 254L568 311L602 315L671 315L750 321L815 305L863 313L923 316L988 320L1044 325L1094 322L1152 330L1211 329L1278 337L1354 342L1447 343L1499 350L1586 348',
   // Crown centres, horizontal and vertical radii, and wind exposure.
   shrubs:[
     [273,454,41,13,.58],[309,437,31,12,.61],[391,404,22,8,.43],[481,421,30,11,.46],[521,421,16,9,.49],
     [608,428,26,9,.44],[660,439,21,6,.38],[781,458,31,11,.57],[838,447,32,12,.64],
     [1180,481,29,12,.58],[1112,539,23,7,.47],[1375,606,25,13,.63],[1421,626,19,11,.63],
     [745,563,41,15,.83],[697,576,20,9,.76],[782,550,30,11,.69],[842,529,36,13,.76],
     [885,532,22,11,.67],[979,582,28,17,.78],[943,580,12,11,.7],
     [131,573,18,17,.83],[110,613,29,17,.76],[150,684,21,11,.85],
     [331,752,33,18,1],[382,759,36,15,.94],[448,763,28,15,1],[504,782,34,12,1],
     [640,718,12,11,.99],[701,669,15,9,.89],[1287,693,23,9,.82]
   ]
 },
 {
   band:[0,311,898,585],
   ridge:'M0 532L54 528L115 531L176 526L230 528L304 537L364 528L406 539L462 540L520 543L576 546L626 554L682 551L721 558L780 561L843 572L898 572',
   shrubs:[
     [111,702,26,14,.56],[153,714,20,8,.55],[256,709,21,7,.53],[397,749,16,11,.52],
     [431,758,19,12,.55],[465,753,24,11,.65],[73,798,26,13,.62],[121,802,20,10,.64],
     [159,808,29,12,.72],[224,811,29,12,.68],[318,809,34,12,.7],[383,827,30,10,.73],
     [465,847,20,10,.71],[515,870,25,18,.78],[460,901,19,13,.75],[495,893,23,13,.83],
     [595,938,19,15,.77],[624,923,14,8,.76],[706,837,16,9,.63],[740,825,20,9,.64],
     [721,888,21,12,.77],[13,1022,13,18,.91],[165,1121,30,16,1],[218,1132,27,13,1],
     [264,1145,27,12,1],[297,1167,25,14,1],[385,1077,12,10,.89],[417,1028,12,10,.82]
   ]
 }
];

// Reuse the mask's spare blue channel. Small local quads restrict shading
// work to the sky and selected foliage, even during a high-resolution trip.
function markHeadland(ctx,profile){
 const [x,y,w]=profile.band;
 const sky=new Path2D(profile.ridge+'L'+w+' '+y+'H'+x+'Z');
 ctx.save();
 ctx.globalCompositeOperation='lighter';
 ctx.clip(sky);
 ctx.fillStyle='#0000ff';ctx.fill(sky);
 ctx.globalCompositeOperation='source-over';
 ctx.lineJoin='round';
 for(const [d,b] of [[35,215],[25,159],[17,92],[10,37],[5,0]]){
   ctx.strokeStyle='rgb(0,0,'+b+')';ctx.lineWidth=d;
   ctx.stroke(new Path2D(profile.ridge));
 }
 ctx.restore();
 for(const [cx,cy,rx,ry,strength] of profile.shrubs){
   ctx.save();ctx.translate(cx,cy);ctx.scale(rx,ry);
   const ramp=ctx.createRadialGradient(0,0,.025,0,0,1);
   const blue='rgba(0,0,255,';
   ramp.addColorStop(0,blue+strength+')');
   ramp.addColorStop(.54,blue+(.94*strength)+')');
   ramp.addColorStop(1,blue+'0)');
   ctx.fillStyle=ramp;ctx.fillRect(-1,-1,2,2);ctx.restore();
 }
}

// A flight fades into the distance before it reaches the tower. The birds
// head out singly, in pairs or in a loose trio, followed by open sky.
// These are map seconds. Hidden tabs and room visits do not advance them.
const flights=[
 {start:0,seconds:12.6,size:3},{start:26,seconds:11.4,size:1},
 {start:57,seconds:13.7,size:2},{start:81,seconds:10.8,size:2}
];
const flightOffsets=[{lag:0,scale:1,dy:0},{lag:.84,scale:.76,dy:-13},{lag:1.58,scale:.85,dy:8}];
function flightEase(x){
 const a=Math.min(1,Math.max(0,x));
 return a*a*(3-2*a);
}
function gullFlight(seconds,phone,mode,positions,joints){
 const width=phone?898:1586;
 positions.fill(0);joints.fill(0);
 const cycle=seconds%106;
 let turn=flights.length-1;
 while(turn>0&&cycle<flights[turn].start)turn--;
 const group=flights[turn];
 const since=cycle-group.start;
 const length=group.seconds*(phone?.88:1);
 if(since>length+2.25)return 0;
 const count=Math.max(1,group.size-(mode==='A'?1:0));
 const returning=turn===1||turn===3;
 const sign=returning?1:-1;
 let active=0;
 for(let i=0;i<count;i++){
   const {lag,scale,dy}=flightOffsets[i];
   const u=(since-lag)/length;
   if(u<=0||u>=1)continue;
   const f=returning?1-u:u;
   const k=turn*1.8+i*2.37;
   // The portrait About Me label sits farther in towards the bay.
   const sweep=(1.16*f-.16*f*f);
   const x=width*(1.042-(phone?.487:.623)*sweep)+Math.sin(since*.99+k)*3;
   const altitude=phone?529:287;
   const descent=phone?70:50;
   const crest=Math.sin(Math.PI*f);
   const span=(phone?18:13.8)*scale*(1-.46*f);
   const roll=.115*Math.sin(u*7.1+k)+.085*Math.cos(u*4.2-k);
   const period=3.86+i*.37;
   const beat=(since+i*.49+turn*.84)%period;
   const burst=flightEase(beat/.31)*(1-flightEase((beat-1.12)/.43));
   const phase=beat*(12.4+i*.66)+k;
   const rise=Math.sin(phase);
   const y=altitude-descent*f-crest*(phone?21:15)+Math.sin(u*6.4+k)*6+
      dy+(turn===2?-7:0)-span*.046*burst*rise;
   const opacity=flightEase((1-f)/.24)*flightEase(u/.085)*flightEase((1-u)/.084);
   // Simulate the outer primaries following the elbow. They trail on
   // the upstroke and extend fully as the downstroke carries the body.
   const shoulder=.195+.055*Math.sin(since*2.1+k)+burst*.62*rise;
   const tip=-.055+burst*(.69*Math.sin(phase-.72)-.125);
   const bend=.21*burst*Math.max(0,Math.cos(phase));
   const offset=active*4;
   positions[offset]=x;positions[offset+1]=y;positions[offset+2]=span*sign;
   positions[offset+3]=opacity*(mode==='A'?.69:.91);
   joints[offset]=roll;joints[offset+1]=shoulder;joints[offset+2]=tip;joints[offset+3]=bend;
   active++;
 }
 return active;
}

// Shader helpers use the field, atlas and contour samplers in ocean.js.
const headlandGLSL=`
 uniform vec4 birds[3], bends[3];
 uniform float countBirds,footprint,travelFade;
 float feather(vec2 p,vec2 a,vec2 b,float root,float tip,float aa){
   vec2 v=b-a;
   float k=clamp(dot(p-a,v)/max(.00001,dot(v,v)),0.,1.);
   float d=length(p-a-v*k)-mix(root,tip,k);
   return 1.-smoothstep(-aa,aa,d);
 }
 vec3 tern(vec3 color,vec2 p,vec4 flight,vec4 frame){
   float span=max(.001,abs(flight.z));
   vec2 r=(p-flight.xy)/span;
   if(max(abs(r.x),abs(r.y))>1.34||flight.w<.002)return color;
   float heading=sign(flight.z);
   float side=sign(r.x);
   float bank=frame.x*side;
   float aa=clamp(.68*footprint/span,.028,.33);
   vec2 wing=vec2(abs(r.x),r.y);
   float nearSide=side*heading;
   float upper=frame.y+bank,lower=frame.z+bank;
   vec2 shoulder=vec2(.04,.018);
   vec2 wrist=shoulder+vec2(.49*cos(upper),-.49*sin(upper));
   vec2 knuckle=wrist+vec2(.22*cos(lower),-.22*sin(lower));
   vec2 tip=knuckle+vec2((.27-frame.w*.4)*cos(lower+.13),-.28*sin(lower)+.104+frame.w*.4);
   // A shallow bank exposes the underside of the nearer wing.
   float fore=.89+.105*nearSide;
   wing.x/=fore;
   float w=feather(wing,shoulder,wrist,.068,.071,aa);
   w=max(w,feather(wing,wrist,knuckle,.072,.051,aa));
   w=max(w,feather(wing,knuckle,tip,.052,.003,aa));
   vec2 body=vec2(r.x*heading,r.y);
   float chest=feather(body,vec2(-.114,.071),vec2(.129,.04),.042,.088,aa);
   float tail=feather(body,vec2(-.10,.053),vec2(-.255,.129),.033,.012,aa);
   float beak=feather(body,vec2(.13,.028),vec2(.25,.01),.052,.006,aa);
   float alpha=max(max(chest,beak),max(tail,w));
   vec3 silhouette=vec3(.021,.047,.084)+vec3(.171,.102,.052)*
     max(0.,nearSide*.39+frame.x)*smoothstep(.29,.86,wing.x);
   return mix(color,silhouette,alpha*flight.w*travelFade);
 }
 // Advect wisps along the bay. Two altitudes have different headings and
 // speeds. The existing horizon, point of sunset and ridge stay registered.
 vec3 evening(vec2 p,vec3 base,float coverage){
   float t=phase.x;
   float h=mix(346.,574.,phone)-p.y;
   float sun=mix(1498.,834.,phone);
   float distanceToSun=abs(p.x-sun);
   float gild=bell(distanceToSun*.0027);
   vec2 q=vec2((p.x+t*3.7)*.0096,(h+.066*(p.x-sun))*.078);
   vec4 flow=wind(q*.352+vec2(t*.014,-t*.007));
   q+=flow.rg*1.09;
   vec4 layer=wind(q+flow.ba*.8);
   vec4 curls=wind(q*2.38+vec2(t*.037,0.)+layer.rg*.57);
   vec4 vapor=wind(q*5.25+vec2(t*.045,t*.018)+curls.rg*.69);
   float f=.72*layer.g+.52*curls.b+.29*vapor.r+.35*flow.b;
   float vaporEdge=smoothstep(.06,.37,f)-smoothstep(.28,.66,f);
   float sunlit=bell((h-63.)*.016)*(.2+.8*gild);
   float front=bell((h-48.)*.022);
   float falloff=smoothstep(3.,29.,h)*(1.-smoothstep(142.,204.,h));
   float clouds=smoothstep(-.09,.52,f);
   vec3 pigment=mix(vec3(.12,.213,.374),vec3(.96,.542,.353),sunlit);
   vec3 shade=mix(vec3(.081,.141,.257),vec3(.303,.274,.428),gild);
   float textureShade=wind(q*vec2(3.4,11.2)+layer.bg).b;
   vec3 sky=mix(base,shade,clouds*(.12+.185*gild)*front);
   sky+=pigment*(.57*vaporEdge+.3*clouds+.18*textureShade)*(.033+.103*sunlit);
   // High threads of cirrus catch the last warm light above the bay.
   vec2 w=vec2((p.x+t*6.5)*.0068,(h-.125*(sun-p.x))*.114+t*.019);
   vec4 low=wind(w*vec2(.6,.38));
   float wisps=wind(w+low.ba*1.1).g+.38*wind(2.71*w+low.rg).a+.74*low.r;
   float high=bell((h-100.+.08*(p.x-sun))*.031);
   sky+=vec3(.31,.32,.41)*(.104*high)*smoothstep(.06,.59,wisps);
   vec3 c=mix(base,sky,coverage*falloff*phase.y);
   if(countBirds>.5)c=tern(c,p,birds[0],bends[0]);
   if(countBirds>1.5)c=tern(c,p,birds[1],bends[1]);
   if(countBirds>2.5)c=tern(c,p,birds[2],bends[2]);
   return c;
 }
 // Tiny sprays of leaves sit above the fixed painted crowns. Each gust
 // reaches neighbouring shrubs in order. A second layer of shorter stems
 // flexes later and casts narrow shadows into the canopy.
 vec3 fronds(vec3 color,vec2 p,float t,float push,float scale,float phaseOffset,float exposure){
   vec2 tile=(p+phaseOffset)/scale;
   vec2 cell=floor(tile);
   vec2 r=fract(tile)-.5;
   vec4 seed=wind(cell+vec2(.5));
   float swing=push*(.65+.65*seed.x)+.097*sin(4.16*t+seed.y*11.+phaseOffset);
   vec2 stem=vec2(seed.x*.28,.30+seed.z*.19);
   vec2 curl=vec2(seed.y*.49-.188*swing,-.12+seed.x*.19+.085*abs(swing));
   vec2 sunward=vec2(curl.x+.15-.13*swing,curl.y-.064+seed.a*.198);
   vec2 left=vec2(curl.x-.14-.093*swing,curl.y-.077-seed.z*.141);
   float aa=clamp(.55*footprint/scale,.043,.23);
   float leaf=feather(r,curl,sunward,.085,.01,aa);
   leaf=max(leaf,.8*feather(r,curl,left,.076,.012,aa));
   float shadow=feather(r,stem,curl,.05,.066,aa);
   float sparkle=clamp(.6+.5*sin(swing*3.1+seed.b*6.2),0.,1.);
   float lit=smoothstep(.05,.38,color.r+color.g*.55);
   vec3 green=mix(vec3(.086,.146,.059),vec3(.69,.554,.099),lit);
   green+=vec3(.36,.235,.097)*sparkle*(.33+.74*lit);
   return mix(color*(1.-.35*exposure*shadow),green,leaf*exposure*(.28+.47*sparkle));
 }
 vec3 grove(vec2 p,vec3 base,float coverage){
   float t=phase.x;
   float windTime=t+p.x*.0047-p.y*.0017;
   float gust=.22+.78*smoothstep(-.93,1.22,sin(windTime*1.23)+.54*sin(windTime*2.17+.73));
   float sway=gust*(.73+.23*sin(windTime*3.4)+.17*cos(p.x*.092+windTime*4.));
   float amount=coverage*phase.y;
   vec3 leaves=fronds(base,p,t,sway,mix(7.4,9.6,phone),.17,amount);
   leaves=fronds(leaves,p,t-.22,sway*.71,mix(4.75,6.73,phone),15.12,amount*.87);
   return leaves;
 }
`;
