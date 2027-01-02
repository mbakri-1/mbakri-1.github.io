// The water is drawn in map coordinates using the same focal length and pose
// as the building camera. Each crop has its own coastline and occluding rocks.
const coastProfiles=[
 {
  width:1586,height:992,boxes:[[1080,373,1586,600],[1320,600,1586,672],[647,672,1586,992]],
  water:[
   'M1290 378 L1615 378 V554 L1540 542 1517 534 1497 525 1472 518 1456 522 1444 517 1430 516 1413 518 1399 509 1379 494 1364 488 1346 484 1326 487 1304 487 1281 480 1263 476 1239 479 1214 477 1190 469 1154 460 1129 460 1104 451 1087 448 1087 433 1118 432 1132 430 1161 430 1182 434 1206 432 1222 428 1280 428 1319 429 1353 425 1331 421 1309 420 1300 414 1265 411 1237 410 1209 406 1185 407 1172 400 1232 397 1304 397 1358 394 1344 389 1327 388 1315 382Z',
   'M1335 564 L1379 568 1408 562 1418 555 1434 557 1457 566 1497 566 1528 562 1548 564 1615 561 V678 L1574 674 1552 654 1540 648 1527 645 1510 636 1486 630 1466 625 1454 613 1433 605 1413 609 1391 597 1358 591 1340 590Z',
   'M1615 676 V1024 H934 L914 977 894 955 860 945 830 938 808 927 775 918 747 913 706 905 733 904 758 879 770 859 755 855 743 850 731 839 740 838 768 846 794 836 822 828 849 820 877 819 894 811 933 805 950 801 985 799 968 786 937 780 905 773 880 773 862 775 841 764 814 758 796 748 770 745 742 741 716 747 701 748 689 743 669 737 677 731 707 724 723 719 752 716 784 710 780 704 780 698 793 697 844 690 866 682 880 682 899 688 950 693 983 698 1008 699 1030 703 1096 714 1146 716 1177 725 1203 732 1241 748 1282 757 1314 768 1340 769 1368 772 1398 770 1431 765 1435 758 1418 755 1410 747 1450 740 1484 736 1501 741 1512 744 1541 736 1526 722 1490 716 1485 712 1528 705 1552 702Z'
  ],
  rocks:[
   'M893 914 L913 899 925 893 931 888 955 886 974 872 984 862 1027 864 1050 881 1065 895 1078 908 1089 923 1073 933 1056 943 1046 951 1014 947 987 940 965 936 928 933Z',
   'M1085 924 L1102 911 1130 909 1154 916 1195 923 1183 933 1159 946 1122 948 1098 937Z',
   'M744 880 L755 870 778 861 807 864 825 872 838 887 821 899 799 906 763 896Z',
   'M816 865 L831 850 858 851 886 858 918 873 906 883 878 886 853 877Z'
  ],
  surf:['M681 738Q760 720 797 703','M754 856L856 872 941 907 1031 956 1189 936','M791 805L943 790 1005 799','M1365 772L1548 724','M1361 561L1452 559']
 },
 {
  width:898,height:1751,boxes:[[413,586,898,825],[689,825,898,980],[0,1040,898,1751]],
  water:[
   'M664 593 H926 V847 L865 802 842 791 804 785 786 780 766 769 743 759 705 748 707 724 699 710 671 702 630 708 580 720 549 730 523 739 506 746 496 745 476 731 445 715 420 708 430 699 485 697 513 691 566 688 582 684 515 669 505 665 555 668 608 674 653 680 711 679 685 672 651 663 632 650 615 648 589 649 574 644 613 643 673 641 726 638 749 640 778 635 748 627 726 626 711 619 683 610 646 606 701 606 749 608 787 606 764 601 729 600Z',
   'M760 889 L803 885 831 889 868 884 926 887 V977 L874 973 840 948 832 923 801 916 798 896 788 893 767 899Z',
   'M926 1050 V1784 H-34 V1392 L44 1389 78 1371 112 1364 111 1355 88 1346 64 1338 81 1330 124 1331 170 1323 189 1317 203 1307 247 1298 272 1296 245 1272 269 1270 289 1266 313 1259 332 1253 353 1249 373 1247 398 1245 403 1238 437 1233 431 1214 448 1215 478 1206 514 1197 540 1185 539 1178 524 1169 495 1162 525 1164 558 1160 574 1155 552 1143 515 1137 487 1121 457 1112 415 1115 405 1117 399 1101 427 1085 463 1075 478 1072 471 1060 483 1056 516 1052 553 1063 589 1070 638 1073 681 1082 731 1091 765 1101 806 1108 842 1110 869 1103 852 1092 848 1086 883 1087 890 1084Z'
  ],
  rocks:[
   'M395 1244 L417 1228 443 1223 466 1224 492 1241 504 1255 478 1263 450 1260 414 1256Z',
   'M467 1220 L477 1213 497 1210 534 1220 561 1237 537 1247 504 1243Z'
  ],
  surf:['M35 1331L192 1319 327 1275 258 1216 357 1195 514 1182','M387 1114L495 1056','M708 1091L896 1104','M826 891L894 885']
 }
];
// R is distance from shore and G selects exposed coves for wave wash.
// Construct once when the composition changes. No per-frame CPU rasterization.
function waterMask(shape,sky){
 const sheet=document.createElement('canvas');
 sheet.width=shape.width;sheet.height=shape.height;
 const c=sheet.getContext('2d',{alpha:false});
 c.lineJoin=c.lineCap='round';
 c.fillStyle='black';c.fillRect(0,0,sheet.width,sheet.height);
 const area=new Path2D();
 for(const s of shape.water)area.addPath(new Path2D(s));
 for(const s of shape.rocks)area.addPath(new Path2D(s));
 c.save();c.clip(area,'evenodd');
 c.fillStyle='red';c.fillRect(0,0,sheet.width,sheet.height);
 for(const radius of [24,20,16,13,10,8,6,4,3,2,1]){
   c.lineWidth=2*radius;
   c.strokeStyle='rgb('+Math.round((radius-1)*255/24)+',0,0)';
   c.stroke(area);
 }
 c.globalCompositeOperation='lighter';
 for(const s of shape.surf){
   const curve=new Path2D(s);
   c.strokeStyle='rgb(0,55,0)';
   for(const span of [102,79,63,45,28]){c.lineWidth=span;c.stroke(curve)}
 }
 c.restore();
 markHeadland(c,sky);
 return sheet;
}

// A deterministic tile of independent values. Linear filtering connects
// neighbouring samples and the shader combines different wind directions.
function windField(){
 const data=new Uint8Array(256*256*4);
 let n=42;
 for(let i=0;i<data.length;i++){
   n=(Math.imul(1664525,n)+1013904223)>>>0;data[i]=n>>>24;
 }
 return data;
}

// This pass shares the camera's existing context, attribute and coast
// texture. The sky, foliage and ocean use a single batch and clock.
function makeSea(gl,attribute,main,triangle,textures){
 const program=gl.createProgram();
 const mesh=gl.createBuffer();
 const shore=gl.createTexture(),wind=gl.createTexture();
 let profile=null,vertices=0;
 const birdPositions=new Float32Array(12),wingJoints=new Float32Array(12);
 const U={};
 function compile(type,source){
   const id=gl.createShader(type);
   gl.shaderSource(id,source);gl.compileShader(id);
   if(!gl.getShaderParameter(id,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(id));
   gl.attachShader(program,id);gl.deleteShader(id);
 }
 function texture(unit,id,wrap){
   gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,id);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wrap);
 }
 function restore(){
   gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,textures[1]);
   gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,textures[2]);
   gl.activeTexture(gl.TEXTURE0);
   gl.bindBuffer(gl.ARRAY_BUFFER,triangle);
   gl.vertexAttribPointer(attribute,2,gl.FLOAT,false,0,0);
   gl.useProgram(main);
 }
 try{
   compile(gl.VERTEX_SHADER,`
    attribute vec3 a;
    varying vec2 coord;
    varying float region;
    uniform vec4 axes, lens;
    uniform vec3 origin;
    void main(){
      coord=a.xy;region=a.z;
      vec3 d=vec3(a.xy*lens.xy,0.)-origin;
      d.xz=mat2(axes.x,axes.y,-axes.y,axes.x)*d.xz;
      d.yz=mat2(axes.z,axes.w,-axes.w,axes.z)*d.yz;
      gl_Position=vec4(d.xy*lens.zw,0.,d.z);
    }`);
   compile(gl.FRAGMENT_SHADER,`
    precision highp float;
    varying vec2 coord;
    varying float region;
    uniform sampler2D atlas, contour, field;
    uniform vec2 extent, phase;
    uniform float phone;
    float bell(float x){return 1./(1.+x*x);}
    vec4 wind(vec2 p){return texture2D(field,p*(1./256.))-.5;}
    float lightPath(vec2 p,vec2 source,float width,float fall){
      vec2 di=p-source;
      return bell(di.x/width)*bell(di.y/fall);
    }
    ${headlandGLSL}
    void main(){
      vec3 detail=texture2D(contour,coord).rgb;
      if(region>.5){
        if(detail.b<.002)discard;
        vec3 plate=texture2D(atlas,coord).rgb;
        vec2 pixel=coord*extent;
        vec3 lit;
        if(region<1.5)lit=evening(pixel,plate,detail.b);
        else lit=grove(pixel,plate,detail.b);
        gl_FragColor=vec4(lit,1.);
        return;
      }
      vec2 bank=detail.rg;
      if(bank.x<.001)discard;
      vec2 p=coord*extent;
      float t=phase.x;
      float horizon=mix(377.,592.,phone);
      float depth=max(0.,p.y-horizon);
      float bay=smoothstep(224.,303.,depth/(1.+.48*phone));
      float sun=mix(1499.,840.,phone);
      // Perspective projection. Small distant ripples grow into longer
      // individual crests in front of the camera.
      float zoom=1.+depth*.00375;
      vec2 q=vec2((p.x-sun)*.041/zoom,81.*log(zoom));
      vec4 gust=wind(q*.24+vec2(.154,-.158)*t);
      vec4 swell=wind(q*vec2(.88,.71)+gust.rg*.48+vec2(-.23,.49)*t);
      vec4 crossSea=wind(q*vec2(1.53,1.64)+swell.bg*.69+vec2(.53,-.74)*t);
      vec4 chop=wind(q*vec2(3.77,4.71)+swell.rg*.75+vec2(-.74,1.07)*t);
      vec4 fine=wind(q*vec2(7.3,9.66)+crossSea.rg*.79+vec2(.88,1.17)*t);
      vec4 spray=wind(q*vec2(10.7,14.3)+chop.rg*.82+vec2(-.91,1.35)*t);
      // Three directional wave trains. Phase speed varies with wavelength.
      float a=sin(dot(q,vec2(.98,1.28))+t*1.37+gust.g*4.1+swell.x*1.5);
      float b=sin(dot(q,vec2(-1.63,2.49))+t*1.96+swell.b*3.3+crossSea.x*1.3);
      float c=sin(dot(q,vec2(1.74,4.2))-t*2.44+swell.a*4.5+crossSea.y*1.2);
      float rise=.45*a+.25*b+.12*c+.64*swell.r+.35*crossSea.g;
      float slope=.19*b+.17*c+.53*crossSea.r+.9*chop.b+.36*swell.a+.8*fine.r+.55*spray.a;
      float exposure=phase.y*smoothstep(0.,.28,bank.x);
      float reach=smoothstep(0.,62.,depth);
      float motion=(.29+.52*reach+.59*bay)*exposure;
      vec2 offset=vec2((swell.y*2.4+crossSea.a+.65*a),(.94*rise+.79*slope))*motion;
      vec3 base=texture2D(atlas,coord).rgb;
      vec3 ripple=mix(base,texture2D(atlas,coord+offset/extent).rgb,.75);
      // Fracture only water-borne highlights. The shoreline, sun and
      // architecture remain fixed to the underlying illustration.
      float flare=lightPath(p,vec2(sun, horizon+48.),21.+depth*.058,114.);
      vec2 w=p-vec2((rise+swell.r)*9.,0.);
      if(phone>.5){
        flare+=lightPath(w,vec2(575.,1104.),14.,60.)+.85*lightPath(w,vec2(670.,1119.),14.,52.);
        flare+=.52*lightPath(w,vec2(286.,1307.),16.,64.)+.49*lightPath(w,vec2(399.,1250.),13.,41.);
      }else{
        flare+=lightPath(w,vec2(954.,726.),16.,46.)+lightPath(w,vec2(1111.,777.),16.,64.);
        flare+=.46*lightPath(w,vec2(1281.,782.),11.,39.);
      }
      float glints=smoothstep(.41,1.01,slope+.37*rise+chop.r*.6+fine.a*.51);
      float goldMask=smoothstep(-.04,.29,ripple.r-ripple.b);
      float roughness=clamp(.955+.107*rise+.19*slope+.146*chop.a+.16*fine.r,.53,1.42);
      vec3 reflected=ripple*roughness;
      reflected+=vec3(1.,.681,.34)*min(1.,flare*.72+goldMask*.41)*glints*.94*(1.-ripple.r*.37);
      reflected+=vec3(.156,.39,.52)*(.23+.57*bay)*(.044*rise+.173*glints+.032*b+.065*fine.b+.052*spray.r);
      // A staggered run-up on the exposed rocks, driven by distance
      // from the shoreline. The gold pools inside the cove stay calm.
      if(bank.g>.0&&bank.r<.996){
        float wave=.5+.5*sin(t*1.63+p.x*.023+p.y*.027+gust.a*2.7);
        float front=bank.r-.19-wave*.33-.24*crossSea.b;
        float white=bell(front*11.)*(.26+.74*wave);
        float lace=smoothstep(-.31,.55,chop.r+.63*crossSea.r+.42*chop.a+.72*fine.b+.44*spray.r);
        float foam=bank.g*(white*.5+.144*wave*(1.-smoothstep(.0,.74,bank.r)))*lace;
        reflected=mix(reflected,vec3(.688,.855,.914),foam);
      }
      gl_FragColor=vec4(mix(base,reflected,exposure),1.);
    }`);
   gl.bindAttribLocation(program,attribute,'a');
   gl.linkProgram(program);
   if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
   gl.useProgram(program);
   for(const key of ['axes','lens','origin','atlas','contour','field','extent','phase','phone','countBirds','footprint','travelFade','birds[0]','bends[0]'])U[key]=gl.getUniformLocation(program,key);
   gl.uniform1i(U.atlas,0);gl.uniform1i(U.contour,1);gl.uniform1i(U.field,2);
   texture(1,shore,gl.CLAMP_TO_EDGE);
   texture(2,wind,gl.REPEAT);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,windField());
 }finally{restore()}
 function render(layout,time,power,pose=null){
   const {w,h,phone,mapW,mapH}=layout;
   const shape=coastProfiles[+phone];
   const W=phone?828:1586,H=phone?1616:992,F=phone?1310:1290;
   const [x,y,z,cy,sy,cp,sp]=pose||[W*.5,H*.5,-F,1,0,1,0];
   try{
     gl.useProgram(program);
     gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,shore);
     gl.bindBuffer(gl.ARRAY_BUFFER,mesh);
     if(shape!==profile){
       const sky=headlands[+phone];
       const mask=waterMask(shape,sky);
       gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mask);
       const quad=[];
       function rectangle([l,t,r,b],kind){
         for(const [i,j] of [[l,t],[r,t],[l,b],[l,b],[r,t],[r,b]])quad.push(i/shape.width,j/shape.height,kind);
       }
       for(const bounds of shape.boxes)rectangle(bounds,0);
       rectangle(sky.band,1);
       for(const [cx,cy,rx,ry] of sky.shrubs)rectangle([cx-rx,cy-ry,cx+rx,cy+ry],2);
       vertices=quad.length/3;
       gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(quad),gl.STATIC_DRAW);
       if(gl.getError()!==gl.NO_ERROR)throw Error('Water mask unavailable');
       profile=shape;
     }
     gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,wind);
     gl.vertexAttribPointer(attribute,3,gl.FLOAT,false,0,0);
     gl.uniform4f(U.axes,cy,sy,cp,sp);
     gl.uniform3f(U.origin,x,y,z);
     gl.uniform4f(U.lens,W,H,2*F*mapW/(W*w),-2*F*mapH/(H*h));
     gl.uniform2f(U.phase,time,power);
     gl.uniform1f(U.phone,+phone);
     gl.uniform2f(U.extent,shape.width,shape.height);
     const n=gullFlight(time,phone,seaMode,birdPositions,wingJoints);
     gl.uniform1f(U.countBirds,n);
     gl.uniform1f(U.travelFade,Math.min(1,power/waterPower()));
     gl.uniform1f(U.footprint,shape.width*w/(mapW*gl.drawingBufferWidth));
     if(n){
       gl.uniform4fv(U['birds[0]'],birdPositions);
       gl.uniform4fv(U['bends[0]'],wingJoints);
     }
     gl.drawArrays(gl.TRIANGLES,0,vertices);
   }finally{restore()}
 }
 return render;
}
