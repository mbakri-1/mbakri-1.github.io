// The same room is used in the glazed facade, during the walk and at rest.
// Local coordinates face the bay, with positive Y down. The origin sits
// inside the bronze mobile, 18 units from the visitor at the end of the walk.
const rotundaGLSL=`
 const vec2 printSize=vec2(1586.,992.);
 const vec2 mobileOrigin=vec2(1105.,477.);
 const vec3 brassLight=vec3(1.,.562,.227);
 float arch(float d,float s){return lobe(d*s);}
 float cove(float d){return 1.42*arch(d,56.)+.57*arch(d,11.)+.21*arch(d,2.)+.08*arch(d,.61);}
 vec3 outsideBay(vec3 d,vec3 ro){
   // A distant, continuous environment. The shoreline moves much less
   // than the window framing close to the viewer.
   float u=atan(d.x,d.z);
   float v=d.y/length(d.xz);
   vec2 bay=vec2(.49+.68*u+.00062*ro.x,.495+v*1.38+ro.y*.0011);
   vec3 sea=texture2D(panorama,clamp(bay,.001,.999)).rgb;
   sea*=vec3(.92,.93,1.04);
   sea=mix(sea,vec3(.014,.056,.148),1.-smoothstep(-.16,.13,bay.y));
   sea=mix(sea,vec3(.022,.046,.105),smoothstep(.91,.998,bay.y));
   return sea;
 }
 // A circular rear wall joined tangentially to two side returns. Rays
 // through the outer facade panes can miss the back arc. Intersect the
 // real side pane in that case. Use one continuous length along the glass
 // for the vertical posts, ceiling light and floor reflections.
 vec2 glassArc(vec2 o,vec2 d,float radius){
   float a=dot(d,d),b=dot(o,d);
   float det=b*b-a*(dot(o,o)-radius*radius);
   float z=(-b+sqrt(max(0.,det)))/a;
   vec2 hit=o+d*z;
   if(det>=0.&&hit.y>=0.&&z>.0)return vec2(z,atan(hit.x,hit.y));
   float side=d.x>=0.?1.:-1.;
   float depth=(radius-side*o.x)/max(abs(d.x),.00001);
   depth=clamp(depth,.001,4096.);
   float tail=max(0.,-o.y-d.y*depth);
   return vec2(depth,side*(1.57079633+tail/radius));
 }
 float arcGap(vec2 p,float radius){
   return radius-length(vec2(p.x,max(0.,p.y)));
 }
 // A radially glazed drum. Thin bronze edges frame the views. Mullions
 // are intersected at the shell and reflected into the local stone plane.
 vec3 panes(vec3 p,vec3 d,vec3 ro,float cap,float floorH,float curve){
   vec3 c=outsideBay(d,ro);
   float x=curve*7.25+.5;
   float pane=abs(fract(x+.5)-.5);
   float seam=pane*5.1;
   float border=min(p.y+cap,floorH-p.y);
   float edge=min(seam-.105,border-.117);
   float shade=.31*arch(border,3.)+.12*arch(border,1.1);
   float shadow=.37*arch(seam,10.)+.18*arch(seam,5.1);
   c*=1.-min(.89,shade+shadow);
   vec3 inlet=vec3(.125,.18,.26);
   c+=inlet*(.13*arch(seam-.29,6.)+.069*arch(seam-.58,14.));
   c+=brassLight*(.072*arch(border-.19,11.)+.021*arch(seam-.102,26.));
   // Very faint reflections of the suspended light and circular cornice.
   float arc=p.y+cap-.46-.84*cos(curve*2.41)-.012*ro.z;
   c+=brassLight*(.099*arch(arc,22.)+.041*arch(arc,3.1))*smoothstep(.02,.42,border);
   vec3 black=vec3(.012,.018,.035)+inlet*(.12*arch(edge+.027,101.)+.063*arch(edge+.09,64.));
   black+=brassLight*(.164*arch(edge+.014,270.)+.057*arch(edge+.086,130.));
   float aa=clamp(.00063*length(p-ro),.013,.062);
   return mix(black,c,smoothstep(-aa,aa,edge));
 }
 vec3 grain(vec2 point){
   // Use only the timber strip from the original canopy.
   vec2 uvWood=vec2(.615,.053)+.5*vec2(.099,.076)*sin(point*vec2(.33,.55)+vec2(.21*point.y,.13*point.x));
   vec3 wood=texture2D(pavilionMap,uvWood).rgb;
   return wood*.77+vec3(.034,.017,.009);
 }
 vec3 canopy(vec3 p,float wall,float cap){
   float radius=length(p.xz);
   vec3 wood=grain(p.xz);
   vec3 light=vec3(1.,.66,.32);
   float d=wall-.63;
   float joint=abs(fract((p.z+.093*p.x)*.89)-.5);
   wood*=.77+.48*arch(d,1.2)+.46*arch(radius-10.,.91);
   wood*=1.-.13*arch(joint,24.);
   float reach=length(p-eye+vec3(0.,0.,arrival.x));
   float aa=clamp(.000114*sq(reach),.044,.944);
   float line=arch(d,1./aa)*(.106/aa);
   float rim=(.84*line+.43*arch(d,3.3)+.207*arch(d,.93))*smoothstep(-51.,-20.,p.z);
   float nearDisc=.14*arch(radius-10.2,1.2)+.052*arch(radius-11.,.33);
   // The entry is lit indirectly by the curved cove and the art canopy.
   float bounce=arch(p.x,.092)*arch(p.z+19.,.067);
   return wood+light*(rim+nearDisc+.069*bounce)+brassLight*.095*arch(radius-9.8,.59);
 }
 vec3 honed(vec3 p,vec3 ro,vec3 reflected,float wall,float fh){
   vec2 tile=abs(fract(p.xz*vec2(.127,.18)+.5)-.5);
   vec2 pat=.5+.5*sin(vec2(.137*p.x-.021*p.z,.291*p.z+.066*p.x));
   vec3 vein=texture2D(hall,vec2(.287,.749)+pat*vec2(.392,.245)).rgb;
   float grain=dot(vein,vec3(.23,.37,.18));
   vec3 floorColor=vec3(.019,.029,.05)+vein*vec3(.215,.205,.219);
   float r=length(p.xz*vec2(1.,1.85));
   float reflection=.286+.14*grain+.29*arch(wall,1.38);
   floorColor=mix(floorColor,reflected*vec3(.86,.80,.81),reflection);
   float seam=min(tile.x,tile.y);
   floorColor*=1.-.23*arch(seam,620.);
   floorColor*=.81+.19*smoothstep(5.,10.,r);
   float depth=p.z-.5;
   float spill=.58*arch(r-6.06,2.3)+.22*arch(r-5.95,.55);
   float glow=arch(p.x*1.6,1.)+.72*arch(abs(p.x)-4.,1.15);
   float ray=spill+.26*glow*arch(depth+5.,.17)+.185*cove(wall-.25)*smoothstep(-47.,-14.,p.z);
   ray+=.048*arch(p.x,.13)*arch(depth+12.,.125);
   ray+=.087*arch(wall-.74,1.23);
   float lamp=arch(p.x,.149)*arch(depth+6.2,.205);
   ray+=.182*lamp+.033*arch(p.x,.14)*arch(depth+19.,.083);
   vec3 color=floorColor+brassLight*ray*(.31+2.55*grain);
   color+=vec3(.25,.78,.81)*.158*arch(p.x+3.4,.88)*arch(depth+4.3,.29);
   color+=vec3(.97,.68,1.)*.147*arch(p.x-3.74,.9)*arch(depth+4.,.27);
   return color;
 }
 // Both discs have a top, cylindrical edge and recessed emitter. Side
 // walls remain visible at an oblique approach and disappear behind us.
 vec4 ellipse(vec3 ro,vec3 d,float h,float thickness,vec2 halfSize,bool top){
   float signY=top?-1.:1.;
   vec2 o=ro.xz/halfSize;
   vec2 v=d.xz/halfSize;
   float a=dot(v,v),b=dot(o,v),q=b*b-a*(dot(o,o)-1.);
   if(q<0.)return vec4(0.);
   float nearHit=(-b-sqrt(q))/a;
   float farHit=(-b+sqrt(q))/a;
   float strike=(h-ro.y)/(abs(d.y)<.00001?.00001:d.y);
   if(strike>=nearHit&&strike<=farHit&&strike>0.){
     vec2 u=(ro+d*strike).xz/halfSize;
     float r=length(u);
     if(top){
       vec3 wood=grain(u*8.1)*(.89+.51*arch(1.-r,4.));
       wood+=brassLight*(cove((r-.966)*5.7)+.21*arch(r-.91,6.));
       return vec4(wood,1.);
     }
     // Polar stretch keeps the polished marble detail inside the inlay.
     vec2 st=vec2(1100.,835.)+vec2(352.,40.)*u;
     vec3 stone=texture2D(pavilionMap,st/printSize).rgb;
     stone+=brassLight*(.36*arch(r-.991,115.)+.094*arch(r-.978,225.));
     return vec4(stone,1.);
   }
   if(nearHit<0.)return vec4(0.);
   vec3 p=ro+d*nearHit;
   float e=(p.y-h)*signY;
   if(e<0.||e>thickness)return vec4(0.);
   float under=thickness-e;
   float x=p.x/halfSize.x;
   vec3 body=vec3(.071,.047,.039)*(.38+.42*arch(x+.42,3.)+.72*arch(x-.63,12.));
   body+=brassLight*(.46*arch(e,98.)+.175*arch(e-.068,109.)+.86*cove(under-.074));
   return vec4(body,1.);
 }
 vec3 jewel(vec3 color,vec3 ro,vec3 d,vec3 orb,float z,vec3 light,float hanger){
   vec2 center=(orb.xy-mobileOrigin)/64.*(1.+z/18.);
   float size=orb.z/64.*(1.+z/18.);
   vec3 v=vec3(center,z)-ro;
   vec2 u=(d.xy*v.z-v.xy)/size;
   float wire=abs(u.x)*size;
   float y=d.y*v.z+ro.y;
   if(y<center.y&&y>hanger){
     float w=clamp(.00062*v.z,.008,.048);
     color=mix(color,vec3(.76,.575,.374),.65*(1.-smoothstep(.004,.011+w,wire))*.009/w);
     float crimp=abs(y-hanger-.017);
     color+=brassLight*.7*arch(wire,29.)*arch(crimp,50.);
   }
   float r=length(u);
   if(r>1.52)return color;
   vec2 normal=u;
   float nz=sqrt(max(0.,1.-r*r));
   vec2 gaze=normalize(v).xy-normalize(vec3(center,18.+z)).xy;
   vec2 viewShift=(.05+.15*nz)*gaze;
   vec2 sampleUV=(orb.xy+orb.z*(normal+viewShift*(1.-r*r)))/printSize;
   vec3 body=texture2D(pavilionMap,sampleUV).rgb;
   float caustic=length(normal+vec2(.29,.74)-gaze*.75);
   body+=light*(.22*arch(caustic,12.)+.106*arch(r-.95,31.));
   body+=vec3(.13,.185,.24)*arch(normal.x-.58+gaze.x,46.)*nz*abs(normal.x);
   color+=light*.15*arch(r-1.,8.);
   float aa=clamp(.00104*v.z/size,.008,.074);
   return mix(color,body,1.-smoothstep(.989-aa,.989+aa,r));
 }
 vec3 pavilionRoom(vec3 ray){
   vec2 meter=projectSheet.xy/printSize*64.;
   vec3 ro=vec3(eye.xy/meter,eye.z-arrival.x);
   vec3 d=vec3(ray.xy/meter,1.);
   float tall=arrival.w;
   float h=6.22+3.65*tall;
   float cap=7.66+5.9*tall;
   const float radius=38.;
   const vec2 axis=vec2(0.,-27.5);
   vec2 o=ro.xz-axis;
   vec2 span=glassArc(o,d.xz,radius);
   float farT=span.x,curve=span.y;
   vec3 v=ro+farT*d;
   float floorT=(h-ro.y)/max(.00001,d.y);
   float ceilingT=(-cap-ro.y)/min(-.00001,d.y);
   vec3 c;
   if(ceilingT<farT){
     vec3 p=ro+ceilingT*d;
     c=canopy(p,arcGap(p.xz-axis,radius),cap);
   }else if(floorT<farT){
     vec3 p=ro+floorT*d;
     float wall=arcGap(p.xz-axis,radius);
     vec3 mirror=v;mirror.y=2.*h-v.y;
     vec3 refl=panes(mirror,vec3(d.x,-d.y,d.z),ro,cap,h,curve);
     vec3 dim=vec3(.088,.093,.151)+brassLight*.074;
     refl=mix(refl,dim,smoothstep(-.7,cap+.24,-mirror.y));
     refl=mix(refl,dim,smoothstep(0.,7.,wall)*.52);
     c=honed(p,ro,refl,wall,h);
   }else c=panes(v,d,ro,cap,h,curve);
   float top=-6.58-4.62*tall;
   vec4 disc=ellipse(ro,d,top,cap+top,vec2(11.75,4.12),true);
   if(disc.a<.5)disc=ellipse(ro,d,h-.66,.665,vec2(5.94,2.53),false);
   c=mix(c,disc.rgb,disc.a);
   c=jewel(c,ro,d,vec3(1114.,292.,77.),.46,vec3(1.,.58,.19),top);
   c=jewel(c,ro,d,vec3(877.,581.,74.),-1.31,vec3(.47,1.,.89),top);
   c=jewel(c,ro,d,vec3(1344.,623.,74.),-.76,vec3(.95,.74,.99),top);
   return c*mix(.84,1.,smoothstep(.346,.68,arrival.z));
 }
`;

// Each knot is (x,y,depth,half-width). Geometry is calibrated at the final
// eye, but travels through real depth, including both sides of the orbit.
const bronzePaths=[
 [[1106,237,1.8,3],[1003,251,1.1,4],[921,289,-.12,7],[891,345,-.63,8],[921,389,-.82,6],[1015,434,-.87,5.4],[1089,474,-.92,6.4],[1177,536,-.33,7],[1278,594,.71,8],[1346,620,1.25,4]],
 [[1114,240,1.2,3.8],[1220,230,1.82,3],[1300,244,1.27,3.5],[1351,283,.77,8.7],[1355,327,.31,11],[1312,374,.02,7.7],[1218,416,.27,6],[1085,456,.78,4.8],[991,492,1.23,6.7],[928,546,.24,8.2],[880,579,.31,6]],
 [[1064,460,1.64,3],[961,453,1.96,3],[864,466,2.05,3.3],[779,505,.92,4],[755,562,-.07,5.4],[796,611,-.95,7.4],[919,656,-1.78,8.6],[1090,702,-1.39,7.4],[1216,729,-.86,5.3],[1339,721,-.07,4.2],[1425,683,.14,4.8],[1452,627,.55,5.2],[1428,588,1.44,4.2],[1354,551,1.83,3.05],[1330,578,1.64,3]]
];
function castBrass(paths){
 const rows=[],parts=[];
 for(const knots of paths){
   const first=rows.length/8;
   const sample=t=>{
     const i=Math.floor(t),f=t-i;
     const A=knots[Math.max(0,i-1)],B=knots[i],C=knots[Math.min(i+1,knots.length-1)],D=knots[Math.min(i+2,knots.length-1)];
     return B.map((v,k)=>v+.5*f*(C[k]-A[k]+f*((2*A[k]-5*v+4*C[k]-D[k])+f*(-A[k]+3*v-3*C[k]+D[k]))));
   };
   const count=(knots.length-1)*16;
   for(let i=0;i<=count;i++){
     const [x,y,z,r]=sample(i/16);
     const pre=sample(Math.max(0,i-.1)/16),post=sample(Math.min(count,i+.1)/16);
     const dx=post[0]-pre[0],dy=post[1]-pre[1],len=Math.hypot(dx,dy);
     const axisX=dy/len,axisY=-dx/len;
     const factor=(1+z/18)/64;
     for(const side of [-1,1]){
       rows.push((x-1105+side*axisX*(r+1.15))*factor,(y-477+side*axisY*(r+1.15))*factor,z,side*(r+1.15),
         axisX,axisY,i/count,r);
     }
   }
   parts.push([first,rows.length/8-first]);
 }
 return {vertices:new Float32Array(rows),parts};
}
function makeMobile(gl,main,screen,quad){
 const model=castBrass(bronzePaths);
 const p=gl.createProgram();
 function compile(kind,s){
   const sh=gl.createShader(kind);gl.shaderSource(sh,s);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(p,sh);gl.deleteShader(sh);
 }
 compile(gl.VERTEX_SHADER,`
   attribute vec4 xyz,sect;
   uniform vec3 origin;
   uniform vec4 turn;
   uniform vec2 aperture,units;
   varying vec4 part;
   varying vec4 metal;
   varying vec3 delta;
   void main(){
     part=xyz;metal=sect;
     delta=xyz.xyz-origin;
     vec3 v=vec3(delta.xy*units,delta.z);
     float x=turn.x*v.x-turn.y*v.z,z=turn.y*v.x+turn.x*v.z;
     float y=turn.z*v.y-turn.w*z;
     float depth=turn.w*v.y+turn.z*z;
     gl_Position=vec4(2.*x/aperture.x,-2.*y/aperture.y,0.,depth);
   }
 `);
 compile(gl.FRAGMENT_SHADER,`
   precision highp float;
   varying vec4 part;
   varying vec4 metal;
   varying vec3 delta;
   uniform vec3 origin;
   uniform vec2 units;
   uniform float door,focus,pass;
   float bell(float x){return 1./(1.+x*x);}
   float orb(vec2 center,float r,float z){
     vec2 pos=(center-vec2(1105.,477.))*(1.+z/18.);
     vec2 xy=(origin.xy+delta.xy*((z-origin.z)/delta.z))*64.;
     return length(xy-pos)-r*(1.+z/18.);
   }
   void main(){
     float cut=min(orb(vec2(1114.,292.),77.,.46),min(orb(vec2(877.,581.),74.,-1.31),orb(vec2(1344.,623.),74.,-.76)));
     float aa=clamp(.83*delta.z/18.*focus,.74,3.);
     float alpha=1.-smoothstep(-aa,aa,abs(part.w)-metal.w);
     alpha*=smoothstep(-.7,aa+.22,cut);
     if(door>0.){
       vec2 pt=(origin.xy+delta.xy*(door/delta.z))*units;
       float edge=min(15.-abs(pt.x),min(22.-pt.y,pt.y+25.+pt.x*.147));
       alpha*=smoothstep(.1,1.6,edge)*pass;
     }
     if(alpha<.001)discard;
     float k=metal.z;
     float tilt=metal.x*.67+metal.y*.38;
     float across=part.w/metal.w;
     float bevel=bell((abs(part.w)-metal.w+.88)*1.35);
     float roll=k*18.5+tilt*2.+.64*part.z+.7*delta.x/delta.z;
     float l=.46+.33*sin(roll)+.19*cos(7.*k+.3*across)-.19*across;
     float gloss=bell((sin(roll*.78+.47+.11*across))*7.);
     float fine=bell((sin(roll*1.19+.3*across))*21.);
     vec3 bronze=mix(vec3(.137,.072,.058),vec3(.94,.609,.211),smoothstep(-.06,1.18,l));
     bronze+=vec3(.98,.74,.48)*(.5*gloss+.21*fine+.42*bevel);
     bronze+=vec3(.063,.12,.19)*smoothstep(.51,.98,tilt);
     gl_FragColor=vec4(bronze,alpha);
   }
 `);
 gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 const attr=['xyz','sect'].map(key=>gl.getAttribLocation(p,key));
 const loc=Object.fromEntries(['origin','turn','aperture','units','door','pass','focus'].map(k=>[k,gl.getUniformLocation(p,k)]));
 const mesh=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,mesh);
 gl.bufferData(gl.ARRAY_BUFFER,model.vertices,gl.STATIC_DRAW);
 gl.bindBuffer(gl.ARRAY_BUFFER,quad);
 return (x,y,z,stop,yaw,pitch,vx,vy,sx,sy,focal)=>{
   const magnification=focal/Math.max(.01,-z);
   if(magnification<1.26)return;
   const ux=sx*64/1586,uy=sy*64/992;
   gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,mesh);
   attr.forEach((a,i)=>{gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,4,gl.FLOAT,false,32,i*16)});
   gl.uniform3f(loc.origin,x/ux,y/uy,z-stop);
   gl.uniform4f(loc.turn,Math.cos(yaw),Math.sin(yaw),Math.cos(pitch),Math.sin(pitch));
   gl.uniform2f(loc.aperture,vx,vy);gl.uniform2f(loc.units,ux,uy);
   gl.uniform1f(loc.door,-z);gl.uniform1f(loc.pass,.91*soft(1.26,6,magnification)+.09*soft(-12,0,z));
   gl.uniform1f(loc.focus,1586*18*vx/(sx*gl.drawingBufferWidth));
   gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
   for(let i=model.parts.length-1;i>=0;i--)gl.drawArrays(gl.TRIANGLE_STRIP,...model.parts[i]);
   gl.disable(gl.BLEND);gl.useProgram(main);
   for(const a of attr)if(a!==screen)gl.disableVertexAttribArray(a);
   gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.vertexAttribPointer(screen,2,gl.FLOAT,false,0,0);
 };
}
