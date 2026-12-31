// About Me. The original office art supplies the materials, photographed
// details and no-WebGL fallback. All placement is local to the writing desk.
const studyGLSL=`
 // Office desk. Use the original office as a calibrated texture projector.
 // The portrait plane is z=0 and the final lens is 18 units in front of it.
 // Table geometry remains stationary. Positive y points toward the floor.
 const vec2 deskAxis=vec2(.780,.400);
 const float deskLevel=.770;
 const vec2 deskCenter=vec2(.780,-.364);
 const vec2 deskRadius=vec2(.431,7.031);
 vec2 deskUV(vec3 hit){
   return deskAxis+(hit.xy-deskAxis)*(18./(18.+hit.z));
 }
 // Front and rear depths of the upright elliptical shell. The inset
 // cabinet follows the same curvature as the solid walnut top.
 vec2 barrel(vec2 q,vec2 slope,vec2 radius){
   vec2 a=(vec2(q.x,0.)-deskCenter)/radius;
   vec2 b=vec2(slope.x,1.)/radius;
   float k=dot(b,b),p=dot(a,b),h=p*p-k*(dot(a,a)-1.);
   if(h<=0.)return vec2(100.,-100.);
   float r=sqrt(h);
   return vec2(-p-r,-p+r)/k;
 }
 vec3 walnut(vec2 p,vec2 local,float viewAngle){
   const vec3 amber=vec3(1.,.565,.221);
   // The picture and lamp are upright objects. Continue the grain under
   // their feet and keep their contact shadows fixed on the top.
   float x=p.x;
   float extra=max(0.,x-.99);
   float wx=min(.99,x)-extra*.205;
   // Stay on the lit side of the photographed lip where the illustration
   // meets the physical bevel, including the extreme left and right.
   float arc=sqrt(max(0.,1.-sq((wx-.78)/.48)));
   float nearLimit=.837+.157*arc;
   float farLimit=.839-.157*arc;
   float cleanEdge=.711+.012*smoothstep(.82,1.,wx);
   float yEdge=max(cleanEdge,min(nearLimit,farLimit));
   vec2 grainUV=vec2(wx,clamp(p.y,yEdge,nearLimit));
   grainUV.y+=.27*max(0.,yEdge-p.y);
   vec3 sampleWood=texture2D(suite,grainUV).rgb;
   float objects=max(1.-smoothstep(.030,.048,abs(x-.517)),1.-smoothstep(.104,.130,abs(x-.7245)));
   vec2 clean=vec2(wx,.785+.005*sin(p.y*347.+wx*2.));
   vec3 grain=texture2D(suite,clean).rgb;
   grain*=.39+.61*smoothstep(.672,.775,p.y);
   float mask=objects*(1.-smoothstep(.772,.785,p.y));
   sampleWood=mix(sampleWood,grain,mask);
   float z=local.y;
   vec3 endGrain=vec3(.17,.097,.074)*(.87+.064*sin(37.*z+sin(5.*local.x+z)));
   sampleWood=mix(sampleWood,endGrain,.86*smoothstep(.0,.197,extra));
   // Penumbra below the frame, brass lamp pool and grazing reflection.
   float span=1.-smoothstep(.089,.108,abs(x-.724));
   float shadow=arch(p.y-.769,152.)*span;
   float footShade=arch(p.y-.773,64.)*span;
   float warmReflection=arch(p.y-.779,23.)*span;
   float pool=lobe((x-.517)*13.)*lobe((p.y-.756)*16.);
   float glint=lobe((x-.526+.029*viewAngle)*79.)*lobe((p.y-.831)*6.);
   float lampFoot=lobe((x-.517)*38.)*lobe((p.y-.753)*108.);
   sampleWood*=1.-.65*shadow-.24*footShade-.59*lampFoot;
   sampleWood+=amber*(.046*warmReflection+.047*pool+.046*glint);
   sampleWood*=.79+.21*smoothstep(.687,.763,p.y);
   sampleWood+=amber*(.164*pool+.168*glint)*viewAngle;
   return sampleWood;
 }
 vec4 officeDesk(vec2 q,vec2 slope,float travel,float bottom){
   if(slope.y<=.00001||q.y<.516)return vec4(0.);
   vec2 cuts=barrel(q,slope,deskRadius);
   if(cuts.x>cuts.y)return vec4(0.);
   float z=(deskLevel-q.y)/slope.y;
   if(z>cuts.y)return vec4(0.);
   vec3 amber=vec3(1.,.566,.22);
   if(z>=cuts.x){
     vec3 hit=vec3(q.x+slope.x*z,deskLevel,z);
     vec2 local=hit.xz-deskCenter;
     vec2 p=deskUV(hit);
     // The leather cover is slightly raised above the wood. Its projected
     // artwork converges with the calibrated contact print at the stop.
     if(p.y>.777&&p.x>.556&&p.x<.966){
       float cover=deskLevel-.014;
       float ridge=(cover-q.y)/slope.y;
       vec2 book=deskUV(vec3(q.x+slope.x*ridge,cover,ridge));
       float bound=max(abs(p.x-.759)-.155,abs(p.y+.135*(p.x-.759)-.86)-.046);
       p=mix(p,book,1.-smoothstep(-.007,.028,bound));
     }
     vec3 surface=walnut(p,local,travel);
     float rim=1.-length(local/deskRadius);
     float shine=lobe((local.x+.207)*10.);
     surface=surface*(.80+.20*smoothstep(.0,.024,rim));
     surface+=amber*(.10+.26*shine)*lobe(rim*157.);
     return vec4(surface,1.);
   }
   // The visible vertical edge is struck before the horizontal plane.
   float y=q.y+slope.y*cuts.x-deskLevel;
   float thick=.038;
   if(y<thick){
     float x=(q.x+slope.x*cuts.x-deskCenter.x)/deskRadius.x;
     float rim=lobe((y-.004)*328.)+.54*lobe((y-.032)*510.);
     float turn=.31+.47*lobe((x+.47)*2.8)+.26*lobe((x-.55)*4.);
     vec3 edge=vec3(.202,.104,.064)*(.85+.066*sin(y*1422.+x));
     return vec4((edge+amber*rim*.53)*turn,1.);
   }
   vec2 foot=barrel(q,slope,deskRadius*vec2(.948,.935));
   if(foot.x>foot.y)return vec4(0.);
   float h=q.y+slope.y*foot.x-deskLevel;
   bottom=max(.25,bottom);
   if(h>bottom)return vec4(0.);
   float nx=clamp((q.x+slope.x*foot.x-deskCenter.x)/(.948*deskRadius.x),-1.,1.);
   float phi=asin(nx);
   float rib=fract(phi*24.4+.13);
   float edge=smoothstep(.04,.18,rib)*(1.-smoothstep(.74,1.,rib));
   float cover=smoothstep(thick,thick+.043,h);
   float wash=.28+.38*lobe((nx+.57)*3.5)+.31*lobe((nx-.47)*4.);
   vec3 base=vec3(.222,.113,.075)*wash*mix(.34,1.,edge)*(.30+.70*cover);
   float d=bottom-h;
   base+=amber*(.11*lobe((h-thick-.01)*132.)+.34*lobe((d-.021)*298.)+.07*lobe(d*31.));
   return vec4(base,1.-smoothstep(bottom-.005,bottom,h));
 }
 // A continuous glazed arc around the writing desk. Its reflections,
 // champagne trim and inset timber all use the same room coordinates.
 const vec2 wallCenter=vec2(-14.,-22.);
 const float wallRadius=35.;
 const float studyFloor=10.15;
 const float studyCeiling=6.63;
 vec3 outlook(vec3 d,vec3 ro){
   float a=atan(d.x,d.z);
   float altitude=d.y/length(d.xz);
   float compact=projectSheet.z;
   float bearing=mix(.466,.611,compact);
   float horizon=.522+2.664/max(18.,-ro.z);
   vec2 st=vec2(bearing+.666*a+.00062*ro.x,horizon+altitude*1.19+.00072*ro.y);
   vec3 c=texture2D(panorama,clamp(st,.002,.998)).rgb;
   c*=vec3(.916,.95,1.035);
   c=mix(c,vec3(.018,.066,.154),1.-smoothstep(-.1,.13,st.y));
   return mix(c,vec3(.017,.052,.119),smoothstep(.898,.999,st.y));
 }
 vec3 studyPane(vec3 p,vec3 d,vec3 ro,float angle,float floorY){
   vec3 sky=outlook(d,ro);
   float gap=abs(fract(angle*6.46+.33)-.5)*5.42;
   float bounds=min(p.y+studyCeiling,floorY-p.y);
   float edge=min(gap-.122,bounds-.16);
   float rim=arch(edge+.025,84.)+.33*arch(edge+.142,104.);
   vec3 trim=vec3(.011,.017,.032)+vec3(.036,.064,.12)*arch(edge+.06,15.);
   trim+=brassLight*(.147*rim+.08*arch(bounds-.016,32.));
   float ao=.27*arch(gap,5.)+.46*arch(bounds,1.56)+.21*arch(bounds,6.);
   sky*=1.-min(.86,ao);
   sky+=vec3(.047,.076,.103)*arch(gap-.217,13.);
   float line=p.y+studyCeiling-.49-.16*cos(angle*7.);
   sky+=brassLight*(.082*arch(line,27.)+.038*arch(line,3.)+.063*arch(bounds-.22,9.));
   float pixel=clamp(.00069*length(p-ro),.011,.094);
   return mix(trim,sky,smoothstep(-pixel,pixel,edge));
 }
 vec3 studyTop(vec3 p,float border,vec3 ro){
   vec2 point=p.xz;
   // This narrow strip contains only the original ceiling's walnut grain.
   vec2 tex=vec2(.649,.037)+vec2(.079,.028)*sin(vec2(point.x*.21+.12*point.y,point.y*.29-.015*point.x));
   vec3 wood=texture2D(suite,tex).rgb;
   float edge=border-.54;
   float aa=clamp(sq(length(p-ro))*.000122,.039,.91);
   float light=.107*arch(edge,1./aa)/aa+.44*arch(edge,3.91)+.188*arch(edge,1.31);
   float trim=arch(border-.23,10.);
   float band=1.-.22*arch(abs(fract(point.y*.46-.1*point.x)-.5),64.);
   vec3 color=wood*(.28+.57*arch(border,1.1))*band+vec3(.058,.032,.027);
   color+=vec3(1.,.606,.269)*(light+.083*trim)*smoothstep(-43.,-17.,p.z);
   return color;
 }
 // The entry bay spans the full facade, including its two end panes.
 // The inner reading nook is offset to make room for the biography.
 // Register the mullions along the central sightline as we move inside.
 vec3 studyInterior(vec3 ro,vec3 d,float bay,float floorY){
   vec2 axis=mix(wallCenter,vec2(0.,-46.),bay);
   float radius=mix(wallRadius,56.,bay);
   vec2 span=glassArc(ro.xz-axis,d.xz,radius);
   float back=span.x,angle=span.y;
   if(bay>0.){
     float axisAngle=asin(-axis.x/radius);
     angle=(angle-axisAngle)*(radius/wallRadius)+.411516846;
   }
   vec3 v=ro+d*back;
   float top=(-studyCeiling-ro.y)/min(-.00001,d.y);
   float floorT=(floorY-ro.y)/max(.00001,d.y);
   if(top<back){
     vec3 pt=ro+d*top;
     return studyTop(pt,arcGap(pt.xz-axis,radius),ro);
   }
   if(floorT<back){
     vec3 pt=ro+floorT*d;
     float edge=arcGap(pt.xz-axis,radius);
     vec3 w=v;w.y=2.*floorY-v.y;
     vec3 reflectSky=studyPane(w,vec3(d.x,-d.y,d.z),ro,angle,floorY);
     reflectSky=mix(reflectSky,vec3(.06,.035,.03),smoothstep(1.,8.,-w.y));
     vec2 pat=vec2(.477,.852)+.124*sin(vec2(pt.x*.22+.11*pt.z,pt.z*.21-.077*pt.x));
     vec3 stone=texture2D(hall,pat).rgb;
     vec3 mat=vec3(.016,.025,.058)+stone*vec3(.19,.20,.24);
     mat=mix(mat,reflectSky,.16+.18*arch(edge,.43));
     float sun=arch(edge-.41,2.7)*.094+.097*arch(pt.x+4.1,.72)*arch(pt.z+7.,.19);
     mat+=brassLight*sun;
     // Ground the ribbed plinth with a broad contact shadow.
     vec2 base=pt.xz-vec2(.103*projectSheet.x,-.36);
     float foot=length(base/vec2(.43*projectSheet.x,7.));
     if(bay>0.){
       // The polished floor continues to the sill. Use the same hit for
       // reflected mullions, the recessed perimeter and base contact.
       vec3 reflection=reflectSky*vec3(.29,.28,.30);
       vec3 terrazzo=vec3(.067,.075,.098)+stone*.135;
       vec3 lit=terrazzo+reflection*(.31+.47*arch(edge,.24));
       float glint=.089*arch(edge-.68,3.2)+.046*arch(edge-.86,.41);
       float pool=arch(base.x+3.8,.48)*arch(base.y+7.,.146);
       float brass=.149*arch(foot-1.,18.)+.029*arch(foot-1.,2.8);
       float sill=.083*arch(pt.z+47.6,.47);
       lit+=brassLight*(glint+.104*pool+brass+sill);
       // A dim return directly under the wood, with a softer penumbra.
       lit*=1.-.38*arch(foot-.93,5.);
       mat=mix(mat,lit,bay);
     }
     return mat*(.41+.59*smoothstep(.87,1.47,foot));
   }
   return studyPane(v,d,ro,angle,floorY);
 }
 // The photo sits behind a projecting walnut rail. The inner glass has
 // one broad grazing highlight. The photograph always reads left to right.
 vec3 portraitOnDesk(vec3 c,vec2 q,vec2 slope,float pixels){
   vec2 dims=vec2(1585.,992.);
   vec2 st=q*dims;
   vec2 lo=vec2(992.,362.),hi=vec2(1305.,763.);
   vec2 fromEdge=min(st-lo,hi-st);
   float edge=min(fromEdge.x,fromEdge.y);
   if(edge< -42.)return c;
   vec2 rear=(q+slope*.444)*dims;
   vec2 fromRear=min(rear-lo,hi-rear);
   float behind=min(fromRear.x,fromRear.y);
   float side=smoothstep(-pixels,pixels,behind);
   vec3 walnutEdge=vec3(.15,.073,.054)*(.65+.4*arch(st.y-512.,.004));
   walnutEdge+=brassLight*(.4*arch(behind-1.9,.72)+.053*arch(behind-7.,.81));
   c=mix(c,walnutEdge,side);
   if(edge< -pixels)return c;
   vec3 picture=texture2D(suite,clamp(st,lo+1.,hi-1.)/dims).rgb;
   vec2 inner=(st-vec2(1031.,401.))/vec2(234.,323.);
   vec2 rail=min(inner,1.-inner)*vec2(234.,323.);
   float lip=min(rail.x,rail.y);
   if(lip> -pixels){
     vec2 coord=vec2((inner.x-.5)*projectSheet.w+.5,clamp(inner.y,.001,.999));
     vec3 img=texture2D(photo,coord).rgb;
     if(arrival.z<.55){
       vec2 r=vec2(.00145,.0012)*pixels*(1.-smoothstep(.40,.55,arrival.z));
       vec2 skew=vec2(r.x,-r.y);
       img=.24*img+.19*(texture2D(photo,coord+r).rgb+texture2D(photo,coord-r).rgb+
                       texture2D(photo,coord+skew).rgb+texture2D(photo,coord-skew).rgb);
     }
     img*=vec3(1.,.98,.953);
     img*=.87+.13*smoothstep(.0,6.,lip);
     float strip=inner.x+.34*inner.y-.95+.22*slope.x*18.;
     img+=vec3(.038,.046,.059)*arch(strip,6.);
     picture=mix(picture,img,smoothstep(-pixels,pixels,lip));
   }
   picture+=brassLight*.14*arch(edge-2.,1.2);
   return mix(c,picture,smoothstep(-pixels,pixels,edge));
 }
 vec3 taskLamp(vec3 c,vec2 q,vec2 slope,float aa){
   // The lamp stands behind the frame. Calibrate its foot at the same
   // height as the portrait base and use a nearer point for the brass dome.
   vec2 st=deskUV(vec3(q+slope*1.24,1.24))*vec2(1585.,992.);
   if(abs(st.x-819.)>155.||st.y<465.||st.y>775.)return c;
   float radius=clamp((st.x-819.5)/113.,-1.,1.);
   float roll=1.-radius*radius;
   float edge=590.+9.4*roll;
   float reach=.88*sqrt(roll)*smoothstep(502.,568.,st.y)*(1.-smoothstep(590.,606.,st.y));
   vec2 nearer=deskUV(vec3(q+slope*(1.24-reach),1.24-reach))*vec2(1585.,992.);
   float shade=min((1.-length((nearer-vec2(819.5,593.))/vec2(113.6,83.2)))*83.,edge-nearer.y);
   float u=abs(st.x-820.);
   float shaft=36.2+5.3*smoothstep(592.,730.,st.y);
   float stem=min(shaft-u,min(st.y-580.,747.-3.9*sq(u/shaft)-st.y));
   vec2 sampleAt=shade>stem?nearer:st;
   float mask=smoothstep(-aa,aa,max(shade,stem));
   vec3 bronze=texture2D(suite,sampleAt/vec2(1585.,992.)).rgb;
   float emitter=arch(edge-2.-nearer.y,.77)*(1.-smoothstep(100.,116.,abs(nearer.x-819.)));
   bronze+=brassLight*.26*emitter;
   float pool=arch(st.y-600.,.058)*arch(st.x-819.,.011);
   return mix(c,bronze,mask)+brassLight*.166*pool;
 }
 vec3 officeRoom(vec3 ray){
   vec2 size=projectSheet.xy;
   vec3 ro=eye;
   if(projectSheet.w<0.){ro.x=-ro.x;ray.x=-ray.x;}
   ro.z-=arrival.x;
   float distance=-ro.z;
   float t=arrival.z;
   vec2 q=(ro.xy+distance*ray.xy-frameOrigin)/size+.5;
   vec2 slope=ray.xy/size+((walk.zw-frameOrigin)/size+.5-deskAxis)/distance;
   // The phone composition looks down at the desk. Shift the vanishing
   // point with it so the bay stays in view through the upper window.
   vec3 shellEye=ro,look=ray;
   float adjustment=walk.w*smoothstep(.464,.915,t);
   shellEye.y-=adjustment;
   look.y+=adjustment/distance;
   // Fade out only this entry correction. The approved camera, room,
   // portrait and lighting from 55% onward keep their original values.
   float bay=1.-smoothstep(.385,.55,t);
   float floorY=mix(studyFloor,mix(8.60,7.94,portrait),bay);
   slope=mix(slope,ray.xy/size,bay);
   vec3 c=studyInterior(shellEye,look,bay,floorY);
   float amount=1.-smoothstep(.51,.965,t);
   vec4 desk=officeDesk(q,slope,amount,floorY/size.y-.27);
   c=mix(c,desk.rgb,desk.a);
   float aa=clamp(.78*distance/18.,.7,6.);
   c=taskLamp(c,q,slope,aa);
   c=portraitOnDesk(c,q,slope,aa);
   c*=mix(.876,1.,smoothstep(.36,.70,t));
   // Preserve the panoramic window under the copy. A soft falloff protects
   // contrast at the edge of the scene. There is no separate content card.
   vec2 screen=vec2(projectSheet.w<0.?1.-uv.x:uv.x,uv.y);
   float settle=smoothstep(.549,.929,t);
   vec3 ink=vec3(.02745,.07059,.12157);
   if(projectSheet.z>.5){
     float fade=smoothstep(arrival.y*.76,arrival.y,q.y);
     c=mix(c,ink,fade*smoothstep(.603,.952,t));
   }else{
     float side=1.-smoothstep(.246,.529,screen.x-.018*sq(screen.y-.55));
     float shade=.92*side+.1*(1.-smoothstep(.0,.46,screen.x));
     c=mix(c,ink*vec3(.768,.813,.895),min(.971,shade)*settle);
   }
   return mix(c,ink,.32*settle*(1.-smoothstep(.0,.164,screen.y)));
 }
`;
