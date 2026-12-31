/* Each flight uses a constant lens and one camera. The coastal illustration
   leads into the window, then the ray intersects surfaces at their own depths. */
// Submit both shaders together. The map, local fonts and room textures
// can decode while a parallel driver builds the program.
let pendingCamera=null;
// Decoding a large WebP in texImage2D stalls the first frame on some
// browsers. Share a single asynchronous decode between hover, idle and
// click. Release the temporary pixels on upload, or after an abandoned trip.
const stagedArt=new WeakMap();
function stageArt(im){
 const src=im.src,old=stagedArt.get(im);
 if(old?.src===src)return old;
 old?.release();
 const entry={src,ready:false,bitmap:null,release(){
   clearTimeout(entry.expiry);
   entry.bitmap?.close();entry.bitmap=null;
 }};
 stagedArt.set(im,entry);
 entry.promise=Promise.resolve().then(async()=>{
   if(!window.createImageBitmap||navigator.deviceMemory<=4)return im.decode();
   try{
     // A packed preview can decode the compressed bytes directly. Avoid
     // waiting for a DOM paint and then converting the same WebP twice.
     const blob=src.startsWith('data:image/')&&Uint8Array.fromBase64
      ?new Blob([Uint8Array.fromBase64(src.slice(src.indexOf(',')+1))],{type:src.slice(5,src.indexOf(';'))}):null;
     const bitmap=await createImageBitmap(blob||im);
     if(stagedArt.get(im)!==entry||im.src!==src){bitmap.close();return}
     entry.bitmap=bitmap;
     entry.expiry=setTimeout(entry.release,2500);
   }catch{return im.decode()}
 }).catch(error=>{
   if(stagedArt.get(im)===entry)stagedArt.delete(im);
   throw error;
 }).finally(()=>entry.ready=true);
 return entry;
}

function queueCamera(canvas) {
 if(pendingCamera)return pendingCamera;
 const gl=canvas.getContext('webgl',{antialias:false,depth:false,alpha:true,premultipliedAlpha:false,stencil:false,powerPreference:'low-power'});
 if(!gl) return null;
 const parallel=gl.getExtension('KHR_parallel_shader_compile');
 const program=gl.createProgram();
 function stage(type,src) {
   const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
   gl.attachShader(program,s);gl.deleteShader(s);
 }
 stage(gl.VERTEX_SHADER,'attribute vec2 a; varying vec2 uv; void main(){uv=vec2(a.x,-a.y)*.5+.5; gl_Position=vec4(a,0.,1.);}');
 stage(gl.FRAGMENT_SHADER,`
 precision highp float;
 uniform sampler2D suite;
 uniform sampler2D panorama;
 uniform vec4 walk;
 uniform sampler2D photo;
 uniform sampler2D pavilionMap;
 uniform vec4 arrival;
 uniform vec2 frameOrigin;
 uniform sampler2D hall;
 uniform sampler2D furniture;
 uniform vec4 projectSheet;
 varying vec2 uv;
 uniform sampler2D coast;
 uniform sampler2D table;
 uniform vec3 eye;
 uniform vec3 aim;
 uniform vec2 pivot;
 uniform float projects;
 uniform vec2 format;
 uniform vec2 view;
 uniform float portrait;
 uniform vec2 extents;
 float sq(float x){return x*x;}
 float lobe(float x){return 1./(1.+sq(x));}
 float smoothRange(float a,float b,float x){float u=clamp((x-a)/(b-a),0.,1.);return u*u*(3.-2.*u);}
 vec3 oak(vec2 p){
   float a=sin(13.2*p.y+sin(.7*p.x+3.*p.y)*.6);
   float b=sin(25.*p.y+cos(1.1*p.y+.66*p.x)*.73);
   return vec3(.205,.099,.063)*(.97+.078*a+.035*b);
 }
 vec3 back(vec3 xyz,bool side){
   float u=side?xyz.z:xyz.x,y=xyz.y;
   float t=fract((u+1.6)/3.3);
   vec3 c=vec3(.55,.29,.136)*(.69+.32*t)*(.48+.52*smoothstep(.02,.075,min(t,1.-t)));
   if(!side&&abs(u+1.3)<30.){
     float a=abs(fract((u+1.1*y)*.028)-.5);
     c=mix(vec3(.62,.355,.17),vec3(.94,.79,.55),a*1.12+.4)*.84;
   }
   float tab=abs(abs(u+1.3)-30.);
   float beam=lobe(tab*3.5)*.93+lobe(tab*.26)*.55;
   float wash=lobe((u-10.)*.041)*lobe((y+7.)*.044);
   return c*(.37+.21*smoothRange(23.,14.,y)+.82*wash)*(side?.66:1.)+
       vec3(.98,.61,.25)*(beam+.64*lobe((y-20.)*.9));
 }
 vec3 room(vec3 ray){
   float W=max(23.2,extents.x*1.19),D=max(16.55,extents.y*1.22);
   vec3 hit=eye+ray*((11.-eye.y)/max(ray.y,.000001));
   vec2 v=vec2(hit.x,39.-hit.z);
   if(ray.y>0. && abs(v.x)<W && abs(v.y)<D){
     vec2 q=v/(2.*extents)+.5;
     float edge=min(min(q.x,q.y),min(1.-q.x,1.-q.y));
     if(edge>=0.)return texture2D(table,q).rgb;
     float outer=min(W-abs(v.x),D-abs(v.y));
     return oak(v)*(.69+.31*smoothstep(0.,.018,-edge))+
       vec3(.61,.39,.16)*(.48*lobe((edge+.004)*820.)+.6*lobe(outer*8.));
   }
   float front=39.-D;
   if(eye.z<front && ray.z>0.){
     vec3 b=eye+ray*((front-eye.z)/ray.z);
     float h=b.y-11.;
     if(abs(b.x)<W && h>=0. && h<1.46)
       return oak(b.xy)*1.34+vec3(.58,.39,.16)*(.87*lobe(h*13.)+.85*lobe((h-1.27)*24.));
     vec3 e=eye+ray*((front+2.3-eye.z)/ray.z);
     if(e.y>12.&&e.y<=22.&&abs(e.x)<W*.84){
       float a=fract((e.x+.2)/.56);
       float k=1.-.6*smoothstep(.76,1.,a)-.22*smoothRange(.23,0.,a);
       return vec3(.245,.14,.09)*k*(.51+.56*smoothstep(12.,17.,e.y))*(.35+.65*smoothRange(22.,20.4,e.y))+
           vec3(.96,.51,.21)*(lobe((e.y-12.8)*6.)+.32*lobe((e.y-21.24)*22.));
     }
   }
   float floorD=ray.y>0.?(22.-eye.y)/ray.y:1e6;
   float sideD=abs(((ray.x<0.?-46.:76.)-eye.x)/(abs(ray.x)+.000001));
   float wallD=ray.z>0.?(88.-eye.z)/ray.z:1e6;
   if(floorD<min(sideD,wallD)){
     vec3 p=eye+ray*floorD;
     vec2 a=abs(p.xz-vec2(0.,39.));
     float dist=length(max(vec2(0.),a-vec2(.84*W,D-2.3)));
     float seams=max(lobe((fract((p.x+9.)/16.)-.5)*345.),lobe((fract((p.z+5.)/22.)-.5)*320.));
     float glow=lobe((p.z-7.)/26.)*lobe((p.x-9.)/34.);
     float k=(.73+.47*glow-.16*seams)*(1.-.71*smoothRange(29.,16.,a.x)*smoothRange(29.,17.,a.y));
     return (vec3(.76,.51,.30)*k+vec3(.08,.05,.03))*(.18+.38*smoothstep(0.,.65,dist)+.44*smoothstep(0.,4.6,dist));
   }
   return back(eye+ray*min(sideD,wallD),sideD<wallD);
 }
 // The original illustration is kept at a distance. Close-ups add window
 // trim and folded seams in world units, independent of the map texture.
 // Material variation is fixed to world coordinates, not screen pixels.
 float grainAt(vec2 p){
   vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));
   v+=dot(v,v.yzx+33.33);
   return fract((v.x+v.y)*v.z)-.5;
 }
 float fineGrain(vec2 p){
   vec2 b=floor(p),t=fract(p);t=t*t*(3.-2.*t);
   return mix(mix(grainAt(b),grainAt(b+vec2(1.,0.)),t.x),
              mix(grainAt(b+vec2(0.,1.)),grainAt(b+vec2(1.,1.)),t.x),t.y);
 }
 vec3 coastSample(vec2 st,float mag){
   vec3 mid=texture2D(coast,st).rgb;
   if(mag<1.15)return mid;
   // Narrow the sampling radius as the 4K map becomes magnified.
   // Use the same four taps, and limit contrast along bright coast lights.
   vec2 source=1./mix(format,vec2(898.,1751.),portrait);
   vec2 t=mix(source,1./mix(vec2(3840.,2402.),vec2(1969.,3840.),portrait),
              .62*smoothstep(1.32,5.8,mag));
   vec3 low=.25*(texture2D(coast,st+vec2(t.x,0.)).rgb+texture2D(coast,st-vec2(t.x,0.)).rgb+
       texture2D(coast,st+vec2(0.,t.y)).rgb+texture2D(coast,st-vec2(0.,t.y)).rgb);
   float luma=dot(mid,vec3(.213,.715,.072));
   float headroom=.043-.023*smoothstep(.56,.95,luma);
   vec3 color=mid+clamp((mid-low)*.62,vec3(-headroom),vec3(headroom))*smoothstep(1.15,3.3,mag);
   if(mag>3.){
     vec2 at=st/source;
     float surface=smoothstep(.30,.44,st.y);
     float rock=smoothstep(.008,.08,length(mid-low));
     float fleck=fineGrain(at*vec2(2.94,4.46));
     color+=smoothstep(3.,8.,mag)*surface*fleck*(.008+.062*rock);
   }
   return clamp(color,0.,1.);
 }
 float seam(vec2 p,vec2 a,vec2 b){
   vec2 dir=b-a;return length((p-a)-dir*clamp(dot(p-a,dir)/dot(dir,dir),0.,1.));
 }
 vec3 folded(vec2 st,vec2 p,float x,float gable,float sill){
   float mag=aim.z/max(.0001,-eye.z);
   vec3 col=coastSample(st,mag);
   if(mag<1.5||x< -85.||x>254.||p.y<mix(515.,890.,portrait)||p.y>mix(675.,1050.,portrait))return col;
   vec2 a=mix(vec2(1083.,564.),vec2(644.,952.),portrait);
   vec2 b=mix(vec2(1243.,658.),vec2(769.,1035.),portrait);
   vec2 c=mix(vec2(1043.,639.),vec2(612.,1014.),portrait);
   vec2 d=mix(vec2(1177.,578.),vec2(716.,967.),portrait);
   vec2 e=mix(vec2(1227.,581.),vec2(755.,965.),portrait);
   float u=min(min(seam(p,a,b),seam(p,a,c)),min(seam(p,d,b),seam(p,e,b)));
   u=min(u,min(seam(p,d,mix(vec2(1273.,534.),vec2(793.,897.),portrait)),seam(p,e,mix(vec2(1324.,541.),vec2(832.,921.),portrait))));
   float gain=smoothstep(1.5,4.,mag);
   col+=vec3(.32,.22,.115)*gain*(1.-smoothstep(.04,.21+.57/mag,u));
   vec2 f=mix(vec2(1158.,590.),vec2(703.,976.),portrait);
   vec2 g=mix(vec2(1238.,523.),vec2(793.,897.),portrait);
   vec2 h=mix(vec2(1010.,586.),vec2(586.,966.),portrait);
   float ridge=min(min(seam(p,a,f),seam(p,f,d)),min(seam(p,a,g),seam(p,a,h)));
   ridge=min(ridge,seam(p,h,c));
   col+=gain*vec3(.245,.22,.17)*(1.-smoothstep(.03,.215+.55/mag,ridge));
   float k=abs(fract((p.x*.99+p.y*.34)*.068)-.5);
   if(p.y<gable&&x>0.&&p.y>a.y-.267*(p.x-a.x))col*=1.-.09*gain*(1.-smoothstep(.001,.012+.05/mag,k));
   if(x>0.&&x<158.&&p.y>sill)col*=1.-.54*gain*(1.-smoothstep(.07,.26+.65/mag,abs(sill-p.y+.58)));
   if(x> -57.&&x<161.&&p.y>sill&&p.y-sill<24.){
     float v=p.y-sill;
     float grain=.014*sin(6.7*v+.4*sin(x*.52))+.01*cos(x*.8+v*2.);
     float tile=min(abs(fract((x+v*.76)/23.)-.5)*23.,abs(fract(v/5.)-.5)*5.);
     float strength=gain*(1.-smoothstep(9.,23.,v))*smoothstep(-57.,5.,x)*(1.-smoothstep(116.,161.,x));
     col*=1.+strength*(grain-.32*(1.-smoothstep(.018,.09+.41/mag,tile)));
     col+=vec3(.28,.139,.065)*lobe((v-.83)*3.1)*strength;
   }
   return col;
 }
 // A stationary studio. All intersections are in the same space. The floor
 // recedes past a free-standing table, with a projected texture for the keys.
 // The flat screen itself is a cutout for the live document at its true depth.
 vec4 studioInterior(vec3 ray){
   float r=96.-eye.z;
   vec2 sheet=projectSheet.xy;
   vec2 m=(eye.xy+ray.xy*r)/sheet+.5;
   float time=projectSheet.z;
   bool small=projectSheet.w>.5;
   vec3 gold=vec3(1.,.56,.23);
   vec2 absFrame=abs((m-vec2(.5,.47934))*sheet);
   vec2 halfFrame=vec2(.355,.237)*sheet;
   float screenDistance=min(halfFrame.x-absFrame.x,halfFrame.y-absFrame.y);
   if(screenDistance>=0.){
     vec2 panel=min(m-vec2(.1484,.249),vec2(.8516,.7063)-m);
     float edge=min(panel.x*sheet.x,panel.y*sheet.y);
     if(edge<=0.){
       vec3 rim=texture2D(furniture,m).rgb;
       return vec4(rim+gold*.35*lobe((screenDistance-.012)*84.),1.);
     }
     // Dim architectural reflections on the display. The interface wakes up
     // only once the visitor is inside and approaching the table.
     float u=m.x+.31*m.y+.009*eye.x;
     vec3 glass=vec3(.02,.047,.079)+vec3(.029,.061,.098)*(1.-m.y);
     glass+=vec3(.15,.23,.25)*(.32*lobe((u-.38)*12.)+.12*lobe((u-.8)*27.));
     glass+=gold*.23*lobe((m.y-.691)*190.);
     float alpha=small?1.-smoothstep(.746,.984,time):1.-smoothstep(.59,.878,time);
     return vec4(glass,alpha);
   }
   float yTop=sheet.y*.288;
   float front=80.+16.*.288/.424;
   float rear=80.+16.*.288/.274;
   float deskHalf=sheet.x*.577;
   if(m.x>.4777&&m.x<.5223&&m.y>.708&&m.y<.78)
     return vec4(texture2D(furniture,m).rgb,1.);
   if(ray.y>.00001){
     float d=(yTop-eye.y)/ray.y;
     vec2 coord=eye.xz+ray.xz*d;
     if(d>0.&&coord.y>=front&&coord.y<=rear&&abs(coord.x)<deskHalf){
       vec2 q=vec2(coord.x,yTop)*(16./(coord.y-80.))/sheet+.5;
       vec3 wood=texture2D(furniture,clamp(q,vec2(.006,.774),vec2(.994,.924))).rgb;
       float trim=min(deskHalf-abs(coord.x),coord.y-front);
       wood+=gold*.44*lobe((trim-.064)*46.);
       wood*=.88+.12*smoothstep(0.,.17,trim);
       return vec4(wood,1.);
     }
   }
   if(eye.z<front){
      vec2 f=eye.xy+ray.xy*(front-eye.z);
      if(abs(f.x)<deskHalf&&f.y>=yTop&&f.y<yTop+.59){
        float dh=f.y-yTop;
        return vec4(vec3(.084,.060,.055)+gold*(.79*lobe((dh-.019)*63.)+.15*lobe((dh-.51)*56.)),1.);
      }
      vec2 cabinet=eye.xy+ray.xy*(front+.89-eye.z);
      float y=cabinet.y-yTop;
      float width=abs(cabinet.x);
      if(width<deskHalf-.84&&y>.28&&cabinet.y<15.65){
        float flute=fract(cabinet.x*3.9);
        float grooves=.52+.48*smoothstep(.01,.25,flute)*(1.-smoothstep(.85,.99,flute));
        float end=15.65-cabinet.y;
        vec3 walnut=vec3(.168,.096,.067)*grooves*(.42+.8*smoothstep(.2,1.72,y));
        walnut+=gold*(.44*lobe((y-.77)*3.7)+.25*lobe((end-.88)*6.6));
        return vec4(walnut*min(end*1.7,1.),1.);
      }
   }
   // The large glass wall is well behind the screen. Preserve the horizontal
   // horizon and use a different projection for the polished stone floor.
   float endWall=194.;
   vec2 wallSize=sheet*(114./16.);
   vec2 b=(eye.xy+ray.xy*(endWall-eye.z))/wallSize+.5;
   float floorY=15.65;
   float dx=(floorY-eye.y)/max(ray.y,.00001);
   if(ray.y>0.&&dx<endWall-eye.z){
      vec2 f=eye.xz+ray.xz*dx;
      float t=max(1.,f.y-80.);
      vec2 pos=vec2(f.x,floorY)*16./sheet/t+.5;
      float outside=smoothstep(.8,1.25,pos.y);

      vec3 floorColor=texture2D(hall,clamp(pos,vec2(.001,.635),vec2(.999,.997))).rgb;
      vec3 shadow=vec3(.143,.162,.193)+vec3(.08,.12,.164)*lobe(f.x*.093)+gold*.21*lobe((abs(f.x)-27.)*.24);
      vec3 floor=mix(floorColor,shadow,outside);
      float v=abs(fract(f.y/11.)-.5);
      float g=abs(fract((f.x-1.4)/15.)-.5);
      floor*=1.-(.37*lobe(min(v,g)*320.)+.17*lobe(min(v,g)*91.))*outside;
      vec2 a=max(abs(f-vec2(0.,95.))-vec2(deskHalf-1.,4.),vec2(0.));
      float occlusion=length(a);
      floor*=.22+.78*smoothstep(.1,10.,occlusion);
      floor+=gold*(.062*lobe(occlusion*.125)+.36*lobe((abs(f.x)-28.)*5.));
      return vec4(floor,1.);
   }
   if(min(b.x,b.y)>=0.&&b.x<=1.)return vec4(texture2D(hall,b).rgb,1.);
   float ux=b.x<0.?-b.x:b.x-1.;
   if(b.y<0.)ux=-b.y;
   float v=b.y<0.?b.x:b.y;
   float strip=abs(fract(v*28.)-.5);
   vec3 panels=vec3(.165,.095,.063)*(.55+.45*smoothstep(.0,.12,strip));
   return vec4(panels+gold*(.61*lobe((ux-.01)*155.)+.16*lobe(ux*12.)),1.);
 }
 vec4 workshop(vec3 ray){
   if(eye.z>=0.)return studioInterior(ray);
   float mag=aim.z/max(.0001,-eye.z);
   vec2 st=(eye.xy+ray.xy*(-eye.z)+pivot)/format;
   vec2 p=st*mix(format,vec2(898.,1751.),portrait);
   vec2 center=mix(vec2(475.5,624.),vec2(274.,972.),portrait);
   float x=p.x-center.x;
   float y=p.y-center.y+mix(.157,.212,portrait)*x;
   float side=mix(25.3,19.6,portrait)-abs(x);
   float high=mix(17.5,14.2,portrait)-abs(y);
   float edge=min(side,high);
   float level=smoothstep(1.2,4.3,mag);
   if(edge < -3.2){
     vec3 col=coastSample(st,mag);
     // A second pane, a warm back wall and brushed frames stay sharp at
     // the portal. The light is sampled from the artwork at a distance.
     float k=mix(1.,.784,portrait);
     float X=x/k,Y=y/k;
     float edgeFalloff=1.-smoothstep(118.,189.,abs(X));
     if(level>0.&&edgeFalloff>0.&&Y>-151.&&Y<77.){
       float amp=smoothstep(1.5,5.8,mag)*edgeFalloff;
       float wx=abs(X);
       float post=abs(fract((wx-27.)/26.4+.5)-.5)*26.4;
       float foot=19.8;
       // Curved metal canopy and the recessed window head. Coordinates follow
       // the illustrated roofline, including its slope on the portrait map.
       float brow=-87.3-.098*X+.00065*X*X-.0000013*X*X*X;
       brow+=portrait*(2.1+.035*X);
       float ceiling=brow+12.25;
       float unit=1./(mag*k);
       vec3 sun=vec3(1.,.635,.305);
       vec3 grey=vec3(.10,.13,.144);
       if(Y<ceiling){
          float z=Y-brow;
          float cut=abs(fract((X+1.23*z-.004*z*z)*.043)-.5);
          float seamAmt=1.-smoothstep(.001,.006+.041*unit,cut);
          float slope=.47+.37*lobe((X-15.)*.027)+.24*lobe((X+89.)*.038);
          float brushed=.013*sin(.79*X+z*2.1+sin(.32*X))+ .013*sin(z*3.8-X*.7);
          vec3 skin=vec3(.476,.512,.642)*slope+sun*.21*lobe((X+15.)*.032)+brushed;
          skin*=1.-.23*seamAmt;
          vec3 lip=vec3(.125,.088,.075)+sun*(.26*lobe((z-1.1)*.42)+.078*lobe((z-10.4)*.71));
          lip*=1.-.2*seamAmt;
          vec3 shell=mix(skin,lip,smoothstep(-unit,unit,z));
          shell+=sun*(.39*lobe(z*.39)+.71*lobe(z*1.7));
          shell+=vec3(.77,.68,.42)*(1.-smoothstep(.34,.49+unit,abs(z)));
          float blend=amp*(1.-smoothstep(12.,34.,-z));
          col=mix(col,shell,blend);
       }else if(Y<foot){
          float rib=abs(fract((X+Y*.014)*.38)-.5);
          float window=.5+.5*sin((X-8.)*.077);
          float glow=lobe((Y-17.)*.033);
          float bounce=.63*lobe((X-46.)*.041)+.73*lobe((X+47.)*.044);
          float fluting=1.-.43*(1.-smoothstep(.025,.063+.18*unit,rib));
          float ref=abs(fract((X+Y*.24)/32.)-.5);
          float panel=fract((X+1.5)/33.);
          vec3 wood=vec3(.30,.176,.077)*(.45+.82*glow)*(.62+panel*.36)*fluting;
          float light=.58*lobe((panel-.09)*43.)+.29*lobe((panel-.073)*8.);
          vec3 lit=(wood+sun*(.11+.36*bounce+light))*glow;
          lit+=sun*(.24*lobe((Y-11.)*.36)+.49*lobe((Y-12.)*3.1));
          lit=mix(lit,vec3(.08,.135,.16)+grey*window*.60,smoothstep(9.,50.,-Y));
          vec3 glass=lit+vec3(.13,.198,.221)*(.68+.55*window+.21*cos(X*.247));
          glass+=vec3(.6,.84,.97)*(.13*lobe(ref*9.)+.035*lobe((ref-.24)*27.));
          // Small pendant lights reflected in the upper row of glazing.
          float lamps=length(vec2(post*.185,(Y+30.+.07*X)*2.8));
          glass+=sun*(.88*lobe(lamps)+.18*lobe(lamps*.45));
          glass*=.57+.43*smoothstep(.1,8.,Y-ceiling);
          col=mix(col,glass,amp*.99);
          float cap=min(min(post,abs(Y+18.8)),min(abs(Y+40.),min(foot-Y,Y-ceiling)));
          float thickness=abs(Y+40.)<.85?.245:.69;
          vec3 alu=vec3(.034,.04,.048)+vec3(.24,.186,.117)*lobe((cap-thickness*.7)*11.);
          col=mix(col,alu,amp*(1.-smoothstep(thickness,thickness+.08+unit*.72,cap)));
          col+=sun*.36*amp*lobe((cap-thickness-.21)*8.);
       }else if(Y>=foot){
          float u=abs(fract((X+Y*.59)/29.)-.5)*29.;
          float v=abs(fract((Y-X*.022)/8.)-.5)*8.;
          float grain=.024*sin(2.4*Y+sin(.153*X))*sin(X*.4);
          vec3 stone=vec3(.72,.512,.347)*(.64+.33*lobe(X*.025)+grain);
          stone+=sun*(.39*lobe(X*.043)+.33*lobe(post*.39)+.16*lobe((Y-21.)*.2));
          stone*=1.-.54*(1.-smoothstep(.023,.074+unit*.46,min(u,v)));
          stone*=.72+.28*smoothstep(foot,foot+2.3,Y);
          float runway=35.9-.116*X+.00013*X*X+.24*sin(.047*X);
          float cove=Y-runway;
          float spill=lobe(cove*.54);
          float alias=1.-smoothstep(.16,.3+unit*.52,abs(cove));
          stone+=vec3(1.,.265,.105)*(.6*spill+.51*alias);
          stone+=vec3(.93,.654,.482)*.72*alias;
          col=mix(col,stone,amp*.945*(1.-smoothstep(35.,64.,Y)));
       }
     }
     return vec4(col,1.);
   }
   float aa=.6/mag+.01;
   vec3 brass=vec3(.055,.045,.036)+vec3(.72,.46,.155)*(.1+.76*lobe((edge+2.54)*6.)+.49*lobe((edge+.17)*9.)+.09*sin(edge*4.));
   if(edge< -2.84)brass=mix(coastSample(st,mag),brass,smoothstep(-3.2,-2.84,edge));
   if(edge< -aa)return vec4(brass,1.);
   vec4 interior=studioInterior(ray);
   float refl=(.08+.31*lobe((x*.23+y*.065-.54)*1.35)+.18*lobe((x+12.+.15*y)*.62)+.32*lobe(edge*.4))*smoothstep(1.,60.,-eye.z);
   vec3 tint=mix(vec3(.52,.71,.89),vec3(1.,.61,.27),smoothstep(-14.,12.,y));
   float opacity=mix(1.,refl,smoothstep(-aa,aa,edge));
   vec3 glass=mix(brass,tint,smoothstep(-aa,aa,edge));
   interior.rgb*=1.-.13*lobe(edge*1.2)*smoothstep(0.,18.,-eye.z);
   float coverage=opacity+interior.a*(1.-opacity);
   return vec4((glass*opacity+interior.rgb*interior.a*(1.-opacity))/max(coverage,.001),coverage);
 }
 // Two compact rooms. A common depth for the arrival plane keeps all
 // the art registration independent of the size and position of the labels.
 ${rotundaGLSL}
 ${studyGLSL}
 // A common exterior coating. Keep reflections in the same environment
 // as the glazing, fading continuously as the eye crosses its front plane.
 vec3 bayGlass(vec3 room,vec2 p,float edge,vec3 ray,float width){
   float distance=max(0.,-eye.z);
   float head=smoothstep(0.,43.,distance);
   float u=p.x/width;
   float grazing=smoothstep(.075,1.,abs(u));
   float roll=atan(ray.x,ray.z);
   vec2 st=vec2(.548-.36*u-.16*roll+.00081*eye.x,.501+.0061*p.y+.18*ray.y);
   vec3 reflected=texture2D(panorama,clamp(st,.002,.998)).rgb;
   // Oblique light builds at the jambs. Leave a clearer view along the
   // direction of travel and lose all coating when the lens crosses glass.
   float fresnel=.037+.46*grazing*grazing+.072*arch(edge-.24,2.6);
   float gleam=.028*arch(p.x+.27*p.y+8.+.23*eye.x,.19);
   float amount=head*(fresnel+gleam+.083*smoothstep(40.,236.,distance));
   float recess=arch(max(0.,edge),1.42)*smoothstep(0.,16.,distance);
   vec3 through=room*vec3(.988,.996,1.)*(1.-.105*recess);
   vec3 pane=mix(mix(room,through,head),reflected+vec3(.018,.032,.046),amount);
   pane+=brassLight*head*(.095*arch(edge-.34,9.)+.022*arch(edge-.6,1.5)+.026*arch(p.y-5.,.19));
   return pane;
 }
 // The flat map also depicts this tower. Project a patch of the same
 // coastline *behind* the model so the map cannot leave a second bright
 // silhouette around the spire, roof overhang or flared concrete support.
 vec3 towerBackground(vec3 original,vec2 pt,vec2 st,float strength){
   float X=pt.x,y=pt.y,x=abs(X);
   if(strength<.001||x>98.||y< -90.||y>62.)return original;
   float flare=15.3+40.*exp(-max(0.,y-13.)*.116);
   float width=mix(7.,flare,smoothstep(-32.,-21.,y));
   float cover=1.-smoothstep(width+5.,width+mix(12.,36.,smoothstep(-34.,-21.,y)),x);
   cover*=smoothstep(-90.,-80.,y)*(1.-smoothstep(36.,58.,y));
   if(cover<.001)return original;
   // At the spire preserve the exact brightness of the high sky. At
   // the bottom pick up the land just off the shell on each side.
   float texel=mix(1./1586.,1./898.,portrait);
   float flank=X<0.?-1.:1.;
   float side=mix(16.,38.,smoothstep(-43.,12.,y));
   vec3 nearby=texture2D(coast,st+vec2((flank*side-X*.84)*texel,0.)).rgb;
   vec2 ridge=vec2(226.+1.93*X,414.+.94*y+portrait*29.)/vec2(1983.,793.);
   vec3 cliff=texture2D(panorama,ridge).rgb;
   cliff=cliff*vec3(.42,.57,.63)+vec3(.012,.021,.036);
   float mountain=smoothstep(-34.,-23.,y)*(1.-smoothstep(16.,43.,y));
   vec3 c=mix(nearby,cliff,mountain);
   return mix(original,c,cover*strength);
 }
 // Tower gallery with window reveals, parapet, curved soffit and mast.
 vec4 gallery(vec3 ray){
   if(eye.z>=0.)return vec4(officeRoom(ray),1.);
   float mag=aim.z/max(.0001,-eye.z);
   vec2 st=(eye.xy+ray.xy*(-eye.z)+pivot)/format;
   vec2 pixel=st*mix(format,vec2(898.,1751.),portrait);
   vec2 pt=pixel-mix(vec2(558.6,352.8),vec2(195.,639.1),portrait);
   float X=pt.x, x=abs(X), y=pt.y, aa=max(.001,.86/mag);
   vec3 sun=vec3(1.,.612,.253);
   float level=smoothstep(1.,4.4,mag);
   float wide=46.1;
   float w=wide-x;
   float y2=y+.00062*X*X;
   float edge=min(w,9.65-abs(y2));
   if(edge<0.){
     vec3 c=coastSample(st,mag);
     c=towerBackground(c,pt,st,smoothstep(1.62,4.1,mag));
     vec3 stone=vec3(.404,.336,.313);

     // Both fascias turn with the curved glazing. Thin stepped edges
     // use projected coverage so the lit joints stay smooth in motion.
     float roof=-19.35+x*.087;
     float capLine=abs(roof-y2);
     float limb=smoothstep(3.,13.,mag);
     float fine=0.;
     if(limb>.0&&x<56.&&abs(y2)<62.)
       fine=limb*fineGrain(vec2(X*6.,y2*13.));
     if(x>45.8&&x<47.3&&abs(y2)<9.85){
       float side=abs(x-46.27);
       vec3 jamb=vec3(.105,.075,.065)+sun*(.32*arch(side-.26,16.)+.12*arch(side,2.8));
       c=mix(c,jamb,level*(1.-smoothstep(.44,.46+aa,side)));
     }
     if(x<55.8&&y2< -9.58&&y2>roof-aa){
       float cable=abs(y2+12.7);
       float joint=(abs(fract(.163*X)-.5))/.163;
       float topLip=arch(capLine-.23,11.);
       vec3 ceiling=stone*(.41+.62*smoothstep(-16.,-11.,y2));
       ceiling+=sun*(.71*arch(cable,5.1)+.21*arch(cable,1.82)+.13*arch(cable,.55));
       ceiling+=sun*(.22*arch(capLine-.35,3.)+.31*topLip+.14*arch(y2+9.99,11.));
       ceiling*=1.-.32*arch(joint,14.)-.31*arch(y2+10.19,14.);
       ceiling+=.019*fine+.038*arch(joint-.11,18.);
       float rounded=max(x-53.,0.);
       float bevel=smoothstep(-aa,aa,min(y2-roof,54.7-x)-.25*rounded*rounded);
       ceiling*=1.-.34*smoothstep(50.,54.,x);
       ceiling+=sun*.15*arch(x-53.43,5.);
       c=mix(c,ceiling,level*bevel);
     }
     float s=y2-14.14;
     if(s> -aa&&s<63.&&x<51.){
       float halfW=14.9+35.*exp(-max(0.,s)*.146);
       float k=X/halfW;
       float angle=asin(clamp(k,-1.,1.));
       vec3 concrete=stone*(.88+.49*k-.32*k*k);
       float join=abs(fract(angle*4.3)-.5);
       concrete*=1.-.31*lobe(join*75.);
       concrete+=sun*(.36*lobe((k-.62)*2.9)+.36*lobe(s*.29));
       concrete*=1.-.17*lobe((s-11.)*6.);
       concrete+=.031*fine;
       concrete*=.56+.44*smoothstep(.0,1.13,s);
       float slope=sqrt(1.+sq(.146*(halfW-14.9)));
       float inset=(halfW-x)/slope;
       concrete+=sun*(.186*arch(inset-.14,7.)+.082*arch(inset-.74,2.9));
       c=mix(c,concrete,level*smoothstep(-aa,aa,inset)*(1.-smoothstep(36.,61.,s)));
     }
     if(x<53.5&&y2>=9.3&&s<aa){
       float r=abs(y2-12.7);
       float joint=abs(fract(.163*X)-.5)/.163;
       vec3 lower=stone*(.65+.22*smoothstep(9.65,12.,y2));
       lower+=sun*(.95*arch(r,5.8)+.33*arch(r,1.54)+.10*arch(r,.57));
       lower*=1.-.25*arch(joint,14.)-.46*arch(y2-10.14,13.)-.36*arch(s+.23,11.);
       lower+=sun*(.19*arch(y2-9.94,15.)+.21*arch(s+.09,19.))+.023*fine;
       c=mix(c,lower,level*smoothstep(-aa,aa,min(-s,52.45-x)));
     }
     if(y< -18.6&&y> -91.){
       float left=mix(3.22,3.38,portrait);
       float rad=max(.6,(94.+y)*.064);
       float u=(X+left)/rad;
       vec3 mast=vec3(.233,.219,.237)+sun*(.32+.38*u)+vec3(.29)*lobe((u-.49)*14.);
       float stem=1.-smoothstep(1.-aa/rad,1.+aa/rad,abs(u));
       float base=1.-smoothstep(1.07,1.24,abs(u));
       float collar=arch(y2-roof+.06,3.);
       mast+=sun*(.39*collar+.135*arch(y2-roof+.82,3.)+.13*arch(abs(u)-.92,35.));
       c=mix(c,mast+.021*fine,level*max(stem,base*collar)*smoothstep(-.24,.13,roof-y2));
     }
     float lip=smoothstep(0.,aa*1.7,-edge);
     c=mix(c,vec3(.054,.044,.047)+sun*.17,level*(1.-lip));
     return vec4(c,1.);
   }
   float m=x<13.22?13.22-x:abs(fract(x/13.22+.5)-.5)*13.22;
   float post=min(min(edge-.24,m-.58),w-.36);
   vec3 anodised=vec3(.046,.04,.047)+sun*(.37*lobe((post+.15)*15.)+.1*lobe((post+.48)*15.));
   float transmission=smoothstep(-aa,aa,post);
   // All of the tower panes overlook one study. The sunset is reflected
   // more strongly at the curved edges, independent of each window bay.
   // Once the projected facade has taken over, the map is fully occluded.
   vec3 base=vec3(0.);
   if(level<1.)base=coastSample(st,mag);
   if(level<.001)return vec4(base,1.);
   vec3 glass=bayGlass(officeRoom(ray),pt,post,ray,45.);
   // Retain a little of the tower's cove light in distant panes, easing
   // into the natural bay light before the visitor reaches the threshold.
   float glow=(1.-smoothstep(2.1,12.,mag))*arch(y2-4.,.11);
   glass+=sun*glow*(.174+.126*arch(X,.041));
   float sill=9.65-y2;
   // Recessed track and warm return where the floor meets the facade.
   glass*=1.-.39*arch(sill-.32,3.);
   glass+=sun*(.13*arch(sill-.68,2.4)+.14*arch(sill-.43,12.));
   vec3 outer=mix(vec3(.054,.044,.047)+sun*.17,anodised,smoothstep(.0,aa,edge));
   return vec4(mix(base,mix(outer,glass,transmission),level),1.);
 }
 vec4 rotunda(vec3 ray){
   if(eye.z>=0.)return vec4(pavilionRoom(ray),1.);
   float mag=aim.z/max(.0001,-eye.z);
   vec2 st=(eye.xy+ray.xy*(-eye.z)+pivot)/format;
   vec2 p=st*mix(format,vec2(898.,1751.),portrait)-mix(vec2(981.,468.),vec2(603.,791.),portrait);
   float X=p.x,x=abs(X);
   float y=p.y+.00081*X*X;
   float ceiling=-27.-.147*X-.00052*X*X;
   float foot=23.3;
   float edge=min(min(y-ceiling,foot-y),98.-x);
   float strength=smoothstep(1.15,4.7,mag);
   vec3 c=vec3(0.);
   if(strength<1.||edge<0.)c=coastSample(st,mag);
   float aa=max(.001,.91/mag);
   vec3 sun=vec3(1.,.615,.253);
   if(edge<0.){
     if(y<ceiling&&x<105.){
        float roof=ceiling-y;
        float dx=(X-6.)*.0112;
        float ring=length(vec2(dx,(roof-15.)*.104));
        vec3 lit=vec3(.09,.128,.19)*(.7+.38*cos(dx));
        lit+=sun*(.58*lobe(roof*1.5)+.19*lobe(roof*.4));
        lit+=sun*(1.54*lobe((ring-.88)*38.)+.31*lobe((ring-.88)*9.));
        lit=mix(vec3(.158,.111,.079)+sun*.32,lit,smoothstep(0.,aa*1.8,roof));
        c=mix(c,lit,strength*(1.-smoothstep(16.,31.,roof))*(1.-smoothstep(80.,103.,x)));
     }
     if(y>foot&&x<95.){
       float a=abs(fract(p.x*.055)-.5),b=abs(fract(y*.128)-.5);
       vec3 path=vec3(.478,.313,.216)*(1.-.49*lobe(min(a,b)*112.));
       path+=sun*(.51*lobe((y-foot-.7)*3.)+.24*lobe(x*.086));
       path=mix(vec3(.158,.111,.079)+sun*.32,path,smoothstep(.0,aa*1.8,y-foot));
       c=mix(c,path,strength*(1.-smoothstep(3.,16.,y-foot))*(1.-smoothstep(66.,94.,x)));
     }
     return vec4(c,1.);
   }
   float dist=x<17.?17.-x:abs(fract(x/17.+.5)-.5)*17.;
   float gap=min(dist-.62,edge-.8);
   // No separate images in adjacent panes. Every ray sees the same
   // space behind the glass. Only grazing Fresnel reflections increase.
   if(strength<.001)return vec4(c,1.);
   vec3 panel=bayGlass(pavilionRoom(ray),p,gap,ray,83.);
   // Feather the frame into the adjacent stone by one projected pixel.
   float reveal=smoothstep(.0,aa*2.,edge);
   vec3 metal=vec3(.057,.054,.059)+sun*(.29*lobe((gap+.18)*12.)+.16*lobe((gap+.66)*12.));
   float base=foot-y;
   float lamp=arch(base-.54,3.2);
   panel*=1.-.25*arch(base-.29,2.1);
   panel+=sun*(.12*lamp+.042*arch(base-1.4,1.26));
   vec3 trim=vec3(.158,.111,.079)+sun*.32*arch(edge,4.6);
   c=mix(c,mix(mix(trim,metal,reveal),panel,smoothstep(-aa,aa,gap)),strength);
   return vec4(c,1.);
 }
 vec3 frame(vec3 ray){
   if(eye.z>=0.)return room(ray);
   vec2 pt=eye.xy-eye.z*ray.xy/ray.z;
   vec2 st=(pt+pivot)/format;
   vec2 p=st*mix(format,vec2(898.,1751.),portrait);
   float x=p.x-mix(1086.8,645.7,portrait);
   float gable=mix(570.2+.5515*x,956.1+.602*x,portrait);
   float sill=mix(636.1+.12*x,1011.7+.158*x,portrait);
   float d=min(x,min(sill-p.y,p.y-gable));
   if(d<-.45)return folded(st,p,x,gable,sill);
   float spacing=mix(19.1,15.55,portrait);
   float beam=abs(p.y-mix(594.6+.091*x,974.6+.113*x,portrait));
   float u=p.x-mix(1133.3,682.5,portrait);
   float bar=floor(u/spacing+.5);
   float edge=min(d-1.17,min(beam-.55,bar==0.?999.:abs(u-bar*spacing)-.8));
   vec3 trim=vec3(.086,.066,.043)+vec3(.29,.19,.076)*lobe((edge+.16)*20.);
   float pad=clamp(-eye.z/aim.z*.77,.026,.86);
   if(edge<-pad)return trim;
   vec3 c=room(ray);
   float pane=.5+.5*cos(u*6.283185/spacing);
   float band=abs(u+.37*pt.y+.11*eye.x+4.8);
   float reflection=.054+.086*max(0.,1.-normalize(ray).z)+.05*pane+.115*lobe(band*.32)+.038*lobe((band-6.)*2.4);
   float glaze=smoothstep(0.,34.,-eye.z)*(.61+.39*smoothstep(30.,285.,-eye.z));
   vec3 tint=mix(vec3(.55,.7,.82),vec3(1.,.59,.13),smoothstep(-15.,19.,pt.y));
   c*=1.-.11*glaze*lobe(edge*1.3);
   c=mix(c,tint,glaze*(reflection+.18*smoothRange(2.15,0.,edge)));
   c+=vec3(1.,.57,.07)*glaze*(.055+.114*smoothstep(-2.,18.,pt.y)+.114*lobe((pt.y-7.)*.27));
   return mix(trim,c,smoothstep(-pad,pad,edge));
 }
 void main(){
   vec2 r=(uv-.5)*view/aim.z;
   vec3 ray=vec3(r.x,aim.y+aim.x*r.y,aim.x-aim.y*r.y);
   if(projects>1.5)ray.xz=mat2(walk.x,-walk.y,walk.y,walk.x)*ray.xz;
   if(projects>2.5)gl_FragColor=rotunda(ray/ray.z);
   else if(projects>1.5)gl_FragColor=gallery(ray/ray.z);
   else if(projects>.5)gl_FragColor=workshop(ray);
   else gl_FragColor=vec4(frame(ray),1.);
 }`);
 gl.linkProgram(program);
 gl.flush();
 const ready=()=>!parallel||gl.isContextLost()||gl.getProgramParameter(program,parallel.COMPLETION_STATUS_KHR);
 pendingCamera={gl,program,ready};
 return pendingCamera;
}
function makeCamera(canvas){
 const job=queueCamera(canvas);
 if(!job)return null;
 const {gl,program}=job;
 pendingCamera=null;
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
   const reason=gl.getProgramInfoLog(program);gl.deleteProgram(program);
   throw Error(reason||'Room lighting unavailable');
 }
 gl.useProgram(program);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 let a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 const U=Object.fromEntries(['walk','panorama','arrival','frameOrigin','suite','photo','pavilionMap','hall','furniture','projectSheet','projects','eye','aim','pivot','view','format','portrait','extents','coast','table'].map(n=>[n,gl.getUniformLocation(program,n)]));
 const textures=['coast','table','hall','furniture','suite','photo','pavilionMap','panorama'].map((n,i)=>{
   let t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.uniform1i(U[n],i);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([7,18,31,255]));
   return t;
 });
 const textureLimit=gl.getParameter(gl.MAX_TEXTURE_SIZE);
 const rasterLimit=Math.min(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),...gl.getParameter(gl.MAX_VIEWPORT_DIMS));
 let brassMesh=null;
 let prev=[];
 // Some drivers defer building the blended bronze pipeline until its
 // first draw. Exercise it once on a tiny target so it
 // cannot clear the ocean canvas or interrupt the approach to the Skills room.
 function warmBronze(){
   // Match the canvas format. Some mobile drivers compile a different
   // pipeline for a 16-bit renderbuffer, leaving the first real draw cold.
   const frame=gl.createFramebuffer(),color=gl.createTexture();
   if(!frame||!color){gl.deleteFramebuffer(frame);gl.deleteTexture(color);return}
   try{
     gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,color);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,4,4,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
     gl.bindFramebuffer(gl.FRAMEBUFFER,frame);
     gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,color,0);
     if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)return;
     gl.viewport(0,0,4,4);gl.clear(gl.COLOR_BUFFER_BIT);
     brassMesh(0,0,28,52,0,0,1.23,.77,22,13.8,1290);
     gl.flush();
   }finally{
     gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,textures[6]);
     gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);
     gl.deleteFramebuffer(frame);gl.deleteTexture(color);
   }
 }
 function prepare(images){
   const uploaded=[];
   images.forEach((im,i)=>{
     if(!im)return;
     const source=im.src;
     const staged=stagedArt.get(im);
     if(prev[i]===source){staged?.release();return}
     uploaded.push([i,source]);
     if(i===6&&!brassMesh){
       brassMesh=makeMobile(gl,program,a,buffer);
       warmBronze();
     }
     gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,textures[i]);
     // Retain the full map on modern devices. Older WebGL hardware may
     // support only 2048 wide textures. Fit once per resource in that case.
     let bitmap=staged?.src===source&&staged.bitmap;
     const width=bitmap?.width||im.naturalWidth,height=bitmap?.height||im.naturalHeight;
     const ratio=textureLimit/Math.max(width,height);
     if(ratio<1){
       const fit=document.createElement('canvas');
       fit.width=Math.round(width*ratio);fit.height=Math.round(height*ratio);
       const ctx=fit.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(bitmap||im,0,0,fit.width,fit.height);
       im=fit;bitmap=null;
     }
     const upload=image=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
     try{
       if(bitmap){try{upload(bitmap)}catch{upload(im)}}
       else upload(im);
     }finally{staged?.release()}
   });
   // Avoid a synchronous GPU error query on a cached room visit.
   if(uploaded.length){
     if(gl.getError()!==gl.NO_ERROR)throw Error('Artwork unavailable');
     for(const [i,source] of uploaded)prev[i]=source;
   }

 }
 // Use a smaller idle surface for the ocean. The full-resolution static
 // illustration underneath stays untouched everywhere outside the water.
 let sea=null,seaFailed=false;
 function drawSea(layout,time,energy,pose=null){
   if(seaFailed||!energy)return false;
   try{
     if(!sea)sea=makeSea(gl,a,program,buffer,textures);
     if(!pose){
       const {phone,w,h}=layout;
       const cap=phone?900000:2020000;
       const rate=Math.min(devicePixelRatio,phone?1.65:1.24,Math.sqrt(cap/(w*h)));
       const cw=Math.round(w*rate),ch=Math.round(h*rate);
       if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;gl.viewport(0,0,cw,ch)}
       gl.clear(gl.COLOR_BUFFER_BIT);
     }
     sea(layout,time,energy,pose);
     return true;
   }catch(e){seaFailed=true;console.warn(e.message);return false}
 }
 function draw(progress,layout,scale,lab=null,water=null) {
   const {phone,w,h,mapW,mapH,tableW,tableH}=layout;
   // Supersample ordinary laptop screens. A high-density or 4K display
   // can use its native raster. Pacing can still trim just the moving pass.
   const longest=Math.max(w,h);
   const target=Math.max(devicePixelRatio,Math.min(phone?2.6:1.7,(phone?2160:2304)/longest));
   const budget=phone?4608000:9300000;
   const rate=Math.min(target,phone?3:2.75,3840/longest,rasterLimit/longest,Math.sqrt(budget/(w*h)))*scale;
   let cw=Math.round(w*rate),ch=Math.round(h*rate);
   if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;gl.viewport(0,0,cw,ch)}
   let p=progress;
   p+=.018*soft(0,.215,p)-.049*soft(.304,.838,p)+.031*soft(.765,1,p);
   let W=phone?828:1586,H=phone?1616:992,F=phone?1310:1290;
   let dx=phone?683*W/898:1133.8,dy=phone?1001*H/1751:621;
   let pose,brassView;
   let u=(1-p)**3*(1+3*p),r=31*((F+39)/31)**u, align=1-soft(0,.47,p);
   let pitch=Math.asin(17.5/r)*soft(.04,.43,p)+(Math.PI/2-Math.asin(17.5/31))*soft(.488,1,p);
   let cs=Math.cos(pitch),sn=Math.sin(pitch),k=r/(F+39)*align;
   gl.uniform3f(U.eye,(W*.5-dx)*k,11-r*sn+(H*.5-dy-11)*k,39-r*cs);
   gl.uniform3f(U.aim,cs,sn,F);
   if(water&&!lab)pose=[dx+(W*.5-dx)*k,dy+11-r*sn+(H*.5-dy-11)*k,39-r*cs,1,0,cs,sn];
   gl.uniform2f(U.pivot,dx,dy);gl.uniform2f(U.format,W,H);gl.uniform1f(U.portrait,+phone);
   gl.uniform2f(U.view,W*w/mapW,H*h/mapH);
   gl.uniform2f(U.extents,W*tableW/mapW*15.5/F,H*tableH/mapH*15.5/F);
   const about=lab===office,skills=lab===pavilion;
   gl.uniform1f(U.projects,skills?3:about?2:lab?1:0);
   if(about||skills){
      const art=skills?layout.galleryArt:layout.deskArt;
      const vx=W*w/mapW/F,vy=H*h/mapH/F;
      const px=about?(phone?195*W/898:558.6):(phone?603*W/898:981);
      const py=about?(phone?639.1*H/1751:352.8):(phone?791*H/1751:468);
      const spanX=18*vx*art.width/w, spanY=18*vy*art.height/h;
      const focusX=(.5-(art.left+art.width*.5)/w)*18*vx;
      const focusY=(.5-(art.top+art.height*.5)/h)*18*vy;
      // Both rooms have a shallow, curved plan. The guided routes
      // cross the glazing halfway through and keep a constant lens.
      const stop=skills?52:49;
      // Take a little speed out of the glass crossing. Preserve the
      // halfway position and both end poses, including on reversal.
      const shoulder=progress*(1-progress);
      const travel=progress*progress*(3-2*progress)+((skills?4.065:4.29)+(skills?4.18:4.26)*(.5-progress))*shoulder**2;
      const distance=18*((F+stop)/18)**(1-travel);
      const z=stop-distance;
      const alignMap=Math.max(0,-z)/F*(1-soft(0,.402,progress));
      const stack=about&&office.classList.contains('stacked');
      const center=-(skills?1105/1586-.5:.177)*spanX;
      const vertical=skills?(.5-477/992)*spanY:0;
      const enter=soft(.149,.452,progress);
      const across=soft(.412,.895,progress);
      const side=(about?(phone?2.83:5.06):-(phone?2.2:4.58))*enter*(1-across);
      const lift=(about?2.02:(phone?1.29:1.9))*enter*(1-soft(.46,.852,progress));
      const mirror=art.mirror?-1:1;
      const ex=(W*.5-px)*alignMap+mirror*(side+(focusX+center)*across);
      const ey=(H*.5-py)*alignMap-lift+(focusY+vertical)*soft(stack?.468:.46,.906,progress);
      const pitch=Math.atan2(lift*.74,distance);
      const yaw=Math.atan2(-mirror*side*(skills?.762:phone?.77:.69),distance);
      if(skills)brassView=[ex,ey,z,stop,yaw,pitch,vx,vy,spanX,spanY,F];
      gl.uniform3f(U.eye,ex,ey,z);gl.uniform3f(U.aim,Math.cos(pitch),Math.sin(pitch),F);
      gl.uniform2f(U.pivot,px,py);
      if(water)pose=[px+ex,py+ey,z,Math.cos(yaw),Math.sin(yaw),Math.cos(pitch),Math.sin(pitch)];
      gl.uniform4f(U.walk,Math.cos(yaw),Math.sin(yaw),focusX+center,focusY+vertical);
      gl.uniform2f(U.frameOrigin,center,vertical);
      gl.uniform4f(U.arrival,stop,stack?art.bottom:1,progress,art.dusk||0);
      gl.uniform4f(U.projectSheet,spanX,spanY,stack?1:0,(art.mirror?-1:1)*Math.min(1,.148*art.width/(.325*art.height)));
      (skills?skillPanel:bioPanel).style.opacity=String(skills?soft(.893,.993,progress):soft(.794,.97,progress));
      // Match the live art to the last camera pose exactly on both legs.
      // Text is kept independent of the scaling artwork.
      if(skills&&!lab.hidden&&progress>.893){
        // The sculpture is drawn in WebGL during travel. Only the
        // visible labels need a DOM transform as the camera settles.
        const shot=$('#subjects');
        const dist=stop-z;
        const tx=((focusX+center)*(art.mirror?-1:1)-ex)*w/vx/dist;
        const ty=(focusY+vertical-ey)*h/vy/dist;
        shot.style.transformOrigin='50% '+h*.5+'px';
        shot.style.transform='translate3d('+tx+'px,'+ty+'px,0) scale('+18/dist+')';
      }
   }else if(lab){
      const px=phone?274*W/898:475.5;
      const py=phone?972*H/1751:624.;
      const vx=W*w/mapW/F,vy=H*h/mapH/F;
      const {compact,wide,tall}=layout.monitor;
      const sheetX=compact?24.52:16*vx*wide/w;
      const sheetY=compact?15.36:16*vy*tall/h;
      const close=compact?Math.min(16,.428*sheetY/vy,.676*sheetX/vx):16;
      const stop=96, minimum=close;
      // Constant lens. Travel to the threshold, then continue to the desk.
      const travel=soft(0,1,progress);
      const dist=minimum*Math.pow((F+stop)/minimum,1-travel);
      const z=stop-dist;
      const factor=-Math.min(z,0)/F*(1-soft(0,.407,progress));
      const step=soft(.2,.45,progress)*(1-soft(.46,compact?.76:.88,progress));
      const ex=(W*.5-px)*factor+step*(compact?3.25:4.65);
      const ey=(H*.5-py)*factor-step*2.35-(compact?.02066*sheetY*soft(.53,.9,progress):0);
      gl.uniform3f(U.eye,ex,ey,z);gl.uniform3f(U.aim,1,0,F);gl.uniform2f(U.pivot,px,py);
      if(water)pose=[px+ex,py+ey,z,1,0,1,0];
      gl.uniform4f(U.projectSheet,sheetX,sheetY,progress,+compact);
        lab.style.transform=compact?'none':'translate3d('+(-ex*w/vx/dist)+'px,'+(-ey*h/vy/dist)+'px,0) scale('+(16/dist)+')';
   }
   gl.drawArrays(gl.TRIANGLES,0,3);
   if(brassView&&brassMesh)brassMesh(...brassView);
   if(pose&&progress<.175)drawSea(layout,water.time,water.energy*(1-soft(.029,.175,progress)),pose);
 }
 return {prepare,draw,drawSea,flush:()=>gl.flush()};
}
