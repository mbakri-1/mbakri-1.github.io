(function(){'use strict';
if(new URLSearchParams(location.search).has('read')){for(const a of document.querySelectorAll('#reader a[href^="/"]'))a.search='?read';return;}
const mediaFiles={"Agent.webp":"/mindscape/assets/Agent.webp?v=4e41e0af8ec4","Bay.jpg":"/mindscape/assets/Bay.jpg?v=628d88290d9a","Bloom.webp":"/mindscape/assets/Bloom.webp?v=372a3dde34b7","BloomDusk.webp":"/mindscape/assets/BloomDusk.webp?v=e45e9b09515e","Desk.webp":"/mindscape/assets/Desk.webp?v=39378d9c5f57","DeskP.webp":"/mindscape/assets/DeskP.webp?v=dff4c31fc579","Fan.webp":"/mindscape/assets/Fan.webp?v=81a79940cb45","Hall.webp":"/mindscape/assets/Hall.webp?v=7e19f25ed7fe","Masar.webp":"/mindscape/assets/Masar.webp?v=34bff77a3980","Office.webp":"/mindscape/assets/Office.webp?v=26c374323e03","Pavilion.webp":"/mindscape/assets/Pavilion.webp?v=436ee5b87f72","Studio.webp":"/mindscape/assets/Studio.webp?v=b738d17a5691","World.webp":"/mindscape/assets/World.webp?v=4a3909f6b655","WorldP.webp":"/mindscape/assets/WorldP.webp?v=3beb34e2a924","arabic.woff":"/mindscape/assets/arabic.woff?v=5275c1926a99","body.woff":"/mindscape/assets/body.woff?v=a495abaf99df","glow.m4a":"/mindscape/assets/glow.m4a?v=d323c1a020e2","ink.m4a":"/mindscape/assets/ink.m4a?v=776c2877ccae","leaves.m4a":"/mindscape/assets/leaves.m4a?v=62eda433d50e","naskh.woff":"/mindscape/assets/naskh.woff?v=a3125984485d","portrait.webp":"/mindscape/assets/portrait.webp?v=ebd52388ee2c","shore.m4a":"/mindscape/assets/shore.m4a?v=08de99d25fb6","title.woff":"/mindscape/assets/title.woff?v=30b3bcb74d29","turn.m4a":"/mindscape/assets/turn.m4a?v=957030cc5b45"};
// All displayed copy stays independent of the projection and camera.
const contactMail='fouadalbakri5@gmail.com';
const social={LinkedIn:'https://www.linkedin.com/in/mohammed-albakri-958982296/', GitHub:'https://github.com/mbakri-1'};
const person=['Mohammed Fouad Albakri','محمد فؤاد البكري'];
const places=[
 {id:'about',bio:{
   place:['About me    /    Jeddah, Saudi Arabia','نبذة عني   /   جدة، السعودية'],
   more:['Beyond AI','خارج عالم التقنية'],back:['Back to bio','العودة للنبذة'],
   headline:['Computer science student · Open to AI internships','طالب علوم الحاسب · أبحث عن تدريب في الذكاء الاصطناعي'],
   compact:['CS student · Open to AI internships','طالب حاسب · أبحث عن تدريب في الذكاء الاصطناعي'],
   available:['Open to AI internships','أبحث عن فرصة تدريب في الذكاء الاصطناعي'],
   work:[
    ['I study computer science at Effat University, with a focus on artificial intelligence.','أدرس علوم الحاسب في جامعة عفت، وأتخصص في الذكاء الاصطناعي.'],
    ['I’m interested in how AI can help people make decisions. With BloomShield, my team explored when a desalination plant should act on an algal bloom warning.','يهمني كيف يساعد الذكاء الاصطناعي الناس على اتخاذ القرارات. في مشروع بلوم شيلد، بحثت مع فريقي متى ينبغي لمشغّلي محطات التحلية الاستجابة لتحذير من ازدهار الطحالب.']
   ],
   life:[
    ['I’ve worked in sales for my family’s clothing business and run a food and drink booth with a friend. One day, I’d like to build a business of my own.','عملت في مبيعات الملابس في مشروع عائلتي، وأدرت مع صديق لي كشكًا للمأكولات والمشروبات في إحدى الفعاليات. أطمح إلى تأسيس مشروعي الخاص يومًا ما.'],
    ['I’m also into photography, cars and fitness. When I travel, I like to spend time outdoors.','أحب التصوير والسيارات والرياضة، وأستمتع بالسفر وقضاء الوقت في الطبيعة.']
   ]},name:['About Me','نبذة عني'],short:['I’m a computer science student at Effat University in Jeddah, specializing in AI.','أدرس علوم الحاسب في جامعة عفت بجدة، وأتخصص في الذكاء الاصطناعي.'],
  intro:['I want to see where a model can make a practical difference. With BloomShield, that starts with a question about water. Can a desalination plant get an earlier warning of an algal bloom?','يهمني أن أرى كيف يمكن لنموذج أن يساعد في حل مشكلة واقعية. في مشروع بلوم شيلد بدأنا بسؤال عن المياه. هل يمكن أن تحصل محطات التحلية على إنذار مبكر بازدهار الطحالب؟'],
  end:['I speak Arabic and English and I’m looking for an AI internship. Outside university, I enjoy photography, fitness, cars and travel.','أتحدث العربية والإنجليزية بطلاقة، وأبحث عن فرصة تدريب في الذكاء الاصطناعي. وأهتم بالتصوير والرياضة والسيارات والسفر.'],
  wide:[526,345,446,269,496,311,125,150], narrow:[104,297,156,237,59,259,63,87],side:'left'},
 {id:'projects',name:['Projects','المشاريع'],short:['Explore my work, from algal bloom forecasting to a Hajj wristband design.','استكشف مشاريعي، من التنبؤ بازدهار الطحالب إلى تصميم سوار للحجاج.'],
  wide:[397,697,397,772,140,471,560,239],narrow:[109,473,104,534,10,385,205,95],side:'left',
  items:[
   {slug:'bloomshield',image:'Bloom',hero:'BloomDusk',accent:'#7beddc',paper:'#072629',
   alt:['Illustration of a coastal desalination plant with pipes reaching the sea at dusk.','رسم لمحطة تحلية ساحلية تمتد أنابيبها إلى البحر عند الغروب.'],
   name:['BloomShield','بلوم شيلد'],tag:['Water technology','تقنيات المياه'],
   caption:['Early warnings for algal blooms at desalination intakes','إنذار مبكر بازدهار الطحالب عند مآخذ التحلية'],
   status:['Senior project  /  MiyahThon finalist','مشروع تخرّج  /  نهائي مياهثون'],
   copy:['When an algal bloom approaches a desalination plant, operators have to decide whether to act or keep watch. Our team built the BloomShield prototype to help them make that call.','متى ينبغي لمشغّلي محطات التحلية التدخل عند اقتراب الطحالب من مآخذ المياه؟ طوّر فريقنا نموذجًا أوليًا يساعدهم على تحديد وقت التدخل أو مواصلة المراقبة.'],
   title:['BloomShield','بلوم شيلد'],desc:['An early warning concept for algal blooms near desalination intakes. Our team reached the MiyahThon final and continued the work as a senior project.','فكرة نظام إنذار مبكر لازدهار الطحالب قرب مآخذ محطات التحلية. وصل فريقنا إلى نهائي مياهثون، وواصلنا العمل كمشروع تخرج.'],link:'https://bloom-shield.com',cta:['Visit BloomShield','موقع بلوم شيلد']},
   {slug:'masar',image:'Masar',accent:'#f1c485',paper:'#27231c',
   alt:['Exploded concept view of the Masar wristband, showing the cover, circuit board and coin battery above the fabric strap.','تصوّر لأجزاء سوار مسار يوضّح الغطاء ولوحة الدوائر والبطارية الدائرية فوق الحزام القماشي.'],
   name:['Masar','مسار'],tag:['Wearable design','تصميم الأجهزة'],
   caption:['A wristband concept for reuniting Hajj groups','تصوّر لسوار يساعد الحجاج على العودة إلى مجموعاتهم'],
   status:['Wristband concept  /  JadaThon','تصوّر لسوار ذكي  /  جادة ثون'],
   copy:['A pilgrim separated from their group may have no phone to call for help. Our team designed a wristband concept and an app mockup to help Hajj guides find them.','قد ينفصل الحاج عن مجموعته وسط الزحام. صمّم فريقنا تصوّرًا لسوار وواجهة تطبيق يساعدان المرشد على العثور عليه حتى لو لم يكن معه هاتف.'],
   title:['Masar','مسار'],desc:['A JadaThon project to help Hajj groups locate separated pilgrims. We presented an interface prototype and a proposed Bluetooth wristband design.','مشروع في جادة ثون لمساعدة حملات الحج على إيجاد الحجاج المنفصلين عن مجموعاتهم. قدمنا نموذجًا للواجهة وتصميمًا مقترحًا لسوار يعمل بالبلوتوث.']},
   {slug:'machineear',image:'Fan',accent:'#80d3fc',paper:'#081b2c',
   alt:['A blue audio waveform crosses an industrial fan.','موجة صوتية زرقاء تمتد عبر مروحة صناعية.'],
   name:['MachineEar','ماشين إير'],tag:['Deep learning','التعلّم العميق'],
   caption:['Detecting fan faults through factory noise','رصد أعطال المراوح من صوتها وسط ضجيج المصانع'],
   status:['Course project  /  Audio analysis','مشروع جامعي  /  تحليل الصوت'],
   copy:['Can you hear a faulty fan over the noise of a factory? Our team compared recordings of healthy and faulty fans to find out when background noise masks the difference.','هل يمكن تمييز صوت مروحة معطّلة وسط ضجيج المصنع؟ قارن فريقنا تسجيلات لمراوح سليمة وأخرى معطّلة لنعرف متى يصعب اكتشاف الفرق.'],
   title:['MachineEar','ماشين إير'],desc:['A team project exploring how deep learning can distinguish normal machine sounds from unusual ones.','مشروع جماعي يستكشف كيف يميز التعلّم العميق بين أصوات الآلات الطبيعية وغير المعتادة.'],link:'https://github.com/AhmadBalu/machineear',cta:['View on GitHub','المشروع على غيت هب']},
   {slug:'agent-platform',image:'Agent',accent:'#d8b0fd',paper:'#23192c',
   alt:['Three separate workspaces, shown as glass cubes, connect to a shared server.','ثلاثة مكعبات زجاجية تمثّل مساحات عمل منفصلة متصلة بخادم مشترك.'],
   name:['Agent Platform','منصة الوكلاء'],tag:['Software engineering','هندسة البرمجيات'],
   caption:['Separate customer inboxes for each business','مساحة عمل منفصلة لكل منشأة لإدارة رسائل العملاء'],
   status:['Business software  /  Customer service','برمجيات الأعمال  /  خدمة العملاء'],
   copy:['I built a shared inbox that keeps each business’s customer conversations separate. Staff can assign messages to teammates and follow support requests through to resolution.','صمّمت منصة تتيح لكل منشأة إدارة رسائل عملائها في صندوق وارد خاص بها. يستطيع الفريق توزيع المحادثات ومتابعة طلبات الدعم حتى حلّها.'],
   title:['Agent Platform','منصة الوكلاء'],desc:['A shared platform that lets businesses manage customer questions, inboxes and routing rules in separate workspaces.','منصة تتيح للشركات إدارة استفسارات العملاء والرسائل وقواعد التوجيه في مساحات عمل منفصلة.']}
  ]},
 {id:'skills',name:['Skills','المهارات'],short:['See how I use Python, machine learning and data analysis across my projects.','تعرّف على استخدامي لبايثون وتعلّم الآلة وتحليل البيانات في مشاريعي.'],
  wide:[997,407,997,320,860,383,240,128],narrow:[288,335,296,275,230,321,109,61],side:'right',
  items:[
   {title:['Python & pandas','بايثون وPandas'],desc:['Preparing data, exploring patterns and comparing results in machine learning experiments.','تحضير البيانات واستكشاف الأنماط ومقارنة نتائج تجارب تعلّم الآلة.']},
   {title:['Machine learning','تعلّم الآلة'],desc:['Forecasting algal blooms with BloomShield and exploring deep learning for machine audio with MachineEar.','التنبؤ بازدهار الطحالب في بلوم شيلد ودراسة أصوات الآلات بالتعلّم العميق في MachineEar.']},
   {title:['SQL & HTML','SQL وHTML'],desc:['Organizing business data and building web interfaces for the agent platform.','تنظيم بيانات الشركات وبناء واجهات الويب لمنصة وكلاء الأعمال.']}
  ]},
 {id:'contact',name:['Contact','تواصل معي'],short:['I’m looking for an AI internship and open to project collaborations.','أبحث عن فرصة تدريب في الذكاء الاصطناعي وأرحب بالتعاون في المشاريع.'],
  wide:[1174,665,1174,752,1000,520,354,160],narrow:[330,472,317,534,263,410,133,71],side:'right'}
];

// The lightweight Quick View remains independent from the interactive pavilion.
const skillSet=[
 {key:'machineear',color:'#ffbe72',glow:'255,163,51',center:[1114,292,77],
  title:['Machine learning','تعلّم الآلة'],tools:['Python  /  Deep learning','بايثون  ·  التعلّم العميق'],
  description:['I trained early models to spot faulty fans by sound. Our team then tested how noise affected detection.','درّبت نماذج أولية لاكتشاف أعطال المراوح من صوتها، ثم درسنا كيف تؤثر الضوضاء في النتائج.']},
 {key:'bloomshield',color:'#83e4dd',glow:'70,233,238',center:[877,581,74],
  title:['Data analysis','تحليل البيانات'],tools:['Python  /  pandas','Python  /  pandas'],
  description:['Our team studied changes in water readings to help desalination operators decide when to act on a bloom warning.','في بلوم شيلد، درسنا كيف تساعد التغيّرات في قراءات المياه على تحديد وقت الاستجابة لخطر الطحالب.']},
 {key:'agent-platform',color:'#dfc6fd',glow:'187,136,255',center:[1344,623,74],
  title:['Web & databases','الويب وقواعد البيانات'],tools:['HTML  /  SQL','HTML  /  SQL'],
  description:['I built a shared inbox where staff can assign messages while keeping each business’s customer records separate.','طوّرت صندوق وارد مشتركًا يتيح لكل منشأة إدارة رسائل عملائها وتوزيعها على فريقها.']}
];

;
// GitHub Pages can serve each of these paths directly, without a rewrite rule.
// This module also runs inside the static page generator.
const routeKey=(path,hash='')=>{
 const pathKey=path.replace(/^\/(ar\/)?/,'').replace(/index\.html$/,'').replace(/\/$/,'');
 const key=hash.startsWith('#')?hash.slice(1):pathKey;
 return key||'home';
};
const pageURL=(key,arabic)=> (arabic?'/ar/':'/')+(key==='home'?'':key+'/');
const isArabicPath=path=>path==='/ar'||path.startsWith('/ar/');
const routeHere=()=>routeKey(location.pathname,location.hash);
const sectionKeys=()=>['home',...places.map(p=>p.id),...places.find(p=>p.id==='projects').items.map(p=>'projects/'+p.slug)];
function metadata(key,arabic){
 const locale=Number(arabic),item=places.find(p=>p.id===key);
 const project=places.find(p=>p.id==='projects').items.find(p=>'projects/'+p.slug===key);
 const subject=project||item;
 return {
   title:subject?subject.name[locale]+' · '+person[locale]:person[locale]+' · '+(arabic?'علوم الحاسب والذكاء الاصطناعي':'Computer Science & AI'),
   description:(project?.desc||item?.short||places.find(p=>p.id==='about').short)[locale],
   image:project?(project.hero||project.image)+'.webp':'World.webp'
 };
}

;
// Preserve an entry's origin and scroll state when only its URL changes.
function navigateTo(key, state, replace=false) {
 const path=pageURL(key,ar);
 try{
   if(replace)history.replaceState(state,'',path);
   else history.pushState(state,'',path);
 }catch{
   if(replace)location.replace(path);else location.assign(path);
   return false;
 }
 updateMetadata();
 return true;
}
function updateMetadata(){
 const key=routeHere(),meta=metadata(key,ar);
 const canonical=new URL(pageURL(key,ar),location.origin).href;
 document.title=meta.title;
 const set=(selector,name,value)=>document.querySelector(selector)?.setAttribute(name,value);
 set('meta[name="description"]','content',meta.description);
 set('meta[property="og:title"]','content',meta.title);
 set('meta[property="og:description"]','content',meta.description);
 set('meta[property="og:image"]','content',new URL(artPath(meta.image),location.origin).href);
 set('meta[property="og:url"]','content',canonical);
 set('link[rel="canonical"]','href',canonical);
 for(const code of ['en','ar','x-default']){
   set('link[hreflang="'+code+'"]','href',pageURL(key,code==='ar'));
 }
}
// Keep old bookmarks such as /#projects, /#skills and /#projects/masar.
// Unknown fragments should never become arbitrary navigation targets.
function normalizeRoute(){
 const key=sectionKeys().includes(routeHere())?routeHere():routeKey(location.pathname);
 const target=pageURL(key,ar);
 if(location.pathname!==target||location.hash){
   history.replaceState(history.state,'',target+location.search);
 }
 updateMetadata();
}

;
// Original pixel coordinates. Each projection has its own traced contour.
// The same SVG defines the hit target, the hover lighting and the facade trim.
const footprints={
 about:[
  'M551 255H559L561 333L615 337V342L606 344V361H613V366C572 377 571 391 579 451H538C549 393 548 378 508 366V361H513V343L505 341V337L549 333Z',
  'M188 546H196L197 617L249 621V627L243 629V645L248 646V651C205 665 205 675 216 737H173C185 675 183 662 143 652V646H148V629L141 626V622L185 618Z'],
 projects:[
  'M150 559C150 543 196 522 236 506C353 461 524 482 740 506Q742 509 737 513L671 565V612L248 684L225 696L189 689Z',
  'M24 917C20 891 72 854 152 843C226 831 331 839 476 858L476 862L423 903V955L100 1032L85 1044L54 1036Z'],
 skills:[
  'M877 432C876 421 978 394 1052 395Q1095 396 1082 410L1082 484C1050 498 910 494 879 484Z',
  'M504 750C506 731 608 697 681 707Q713 711 701 727V798C678 815 542 822 506 798Z'],
 contact:[
  'M1005 627L1010 586L1083 564L1238 523L1240 545L1273 534L1276 560L1324 541L1344 641L1279 653L1252 650L1243 659L1067 635L1043 640L1032 632Z',
  'M583 1002L586 966L644 951L793 897L798 935L832 921L842 1007L794 1027L776 1023L769 1036L631 1011L612 1015L604 1007Z']
};
function outline(el,p,phone){
 const art=el.querySelector('.target'),index=+phone;
 const [,,,,x,y,w,h]=phone?p.narrow:p.wide;
 const sx=phone?898/414:1,sy=phone?1751/808:1;
 art.setAttribute('viewBox',[x*sx,y*sy,w*sx,h*sy].join(' '));
 art.firstElementChild.setAttribute('d',footprints[p.id][index]);
}
// Detail stays in vector coordinates even when the browser magnifies the coast.
const elevation={
 about:[
   ['M506 338L554 334L614 338M513 343L606 343M511 365L611 365M550 334L555 258L560 334M540 450Q558 452 578 450',
   'M515 343V363M523 343V363M535 343V363M547 343V363M561 343V363M576 343V363M588 343V363M598 343V363M605 343V363M539 450C546 420 550 382 525 371M578 450C571 411 570 384 590 373'],
   ['M141 623L191 618L248 623M149 629H243M145 650H246M185 618L192 548L197 618M174 735Q193 737 216 735',
   'M150 629V649M160 629V649M170 629V649M184 629V649M198 629V649M212 629V649M225 629V649M235 629V649M242 629V649M174 735C180 693 191 670 161 657M215 735C208 690 203 665 230 657']
 ],
 skills:[
   ['M878 432C885 452 1080 421 1084 402M920 429C914 420 1046 387 1066 403C1078 414 941 439 920 429Z',
   'M879 439C936 453 1061 426 1081 411M881 483C921 493 1046 497 1080 484M890 441V485M899 442V487M911 443V488M922 443V489M934 442V489M947 441V490M959 440V490M973 439V490M986 437V491M998 435V490M1012 433V490M1025 431V490M1040 428V489M1052 424V488M1063 420V487M1072 416V485'],
   ['M505 750C515 773 691 741 702 720M546 749C536 734 657 693 685 716C692 730 559 761 546 749Z',
   'M507 756C541 770 678 747 701 728M507 797C545 818 680 815 700 798M516 759V801M525 760V803M536 761V806M547 762V807M558 762V808M570 761V810M581 760V810M594 759V811M606 756V811M620 754V811M632 752V810M644 750V810M658 745V809M671 742V807M682 737V805M692 733V801']
 ]
};
function drawTrim(p,phone){
 const box=document.getElementById('trim');
 if(!p||!elevation[p.id]){box.replaceChildren();return}
 const [bright,dark]=elevation[p.id][+phone];
 box.setAttribute('viewBox',phone?'0 0 898 1751':'0 0 1586 992');
 box.innerHTML='<path d="'+dark+'" stroke="#100f15" stroke-width="1.25" opacity=".69"/><path d="'+bright+'" stroke="#ffe6b0" stroke-width=".82" opacity=".95"/>';
}

;
// Each catalog record extends its Quick View entry. All slides use one template.
const exhibits=places.find(p=>p.id==='projects').items;
const studio=document.getElementById('studio'),story=document.getElementById('story'),screenUI=document.getElementById('monitor');
const indexOfSlide=n=>((n%exhibits.length)+exhibits.length)%exhibits.length;
const projectArt=p=>artPath(p+'.webp');
let slide=0,reading=false;
let primed=false;
function primeCatalog(){
 if(primed||current!=='home'||raf)return;
 primed=true;
 paintCatalog();
 for(const img of studio.querySelectorAll('img'))img.decode().catch(()=>{});
}
function setArt(node,name){
 if(node.dataset.art===name&&(!node.complete||node.naturalWidth))return;
 node.dataset.art=name;node.src=projectArt(name);
}
function projectHash(){
 const index=exhibits.findIndex(p=>routeHere()==='projects/'+p.slug);
 return index;
}
function measureStudio(){
 const {w,h}=layout;
 const compact=w<920||h<545||w/h<1.19;
 studio.classList.toggle('compact',compact);
 // Close monitor view from the workstation mockup. Align the live screen to the bezel.
 const wide=Math.max(w*1.245,Math.min(h*1.94,w*1.334));
 const tall=Math.min(Math.max(h*1.245,w*.57),h*1.49);
 layout.monitor={compact,wide,tall};
 studio.style.setProperty('--sw',wide+'px');
 studio.style.setProperty('--sh',tall+'px');
}
const strip=document.getElementById('shelf'),track=document.getElementById('track');
let face=document.getElementById('projectFace');
// Each project keeps its own image and text throughout the drag. Adjacent
// cards wrap only while completely outside the monitor.
const cards=exhibits.map((item,i)=>{
 const button=i?face.cloneNode(true):face;
 if(i){button.removeAttribute('id');track.append(button)}
 return button;
});
function fillFace(card,p){
 card.dataset.slug=p.slug;
 card.style.setProperty('--base',p.paper);card.style.setProperty('--a',p.accent);
 setArt(card.querySelector('.artwork'),p.image);
 setArt(card.querySelector('.edgeArt img'),p.image);
 card.setAttribute('aria-label',T('View project','عرض المشروع')+' · '+text(p.name));
 for(const [key,value] of [['kind',text(p.tag)],['projectTitle',text(p.name)],['claim',text(p.caption)],['projectCTA',T('View project','عرض المشروع')]]){
    card.querySelector('.'+key).textContent=value;
 }
}
function paintCatalog(){
 setArt($('#workroom'),'Studio');setArt($('#farwall'),'Hall');
 $('#projectsName').textContent=T('Projects','المشاريع');
 cards.forEach((card,i)=>fillFace(card,exhibits[i]));
 if(!$('#pips').children.length)$('#pips').innerHTML=exhibits.map((v,i)=>'<button data-to="'+i+'"></button>').join('');
 $$('#pips button').forEach((b,i)=>b.setAttribute('aria-label',text(exhibits[i].name)));
 studio.setAttribute('aria-label',T('Projects','المشاريع'));
 studio.setAttribute('aria-roledescription',T('carousel','معرض'));
 positionInDeck=slide;
 renderDeck(true);
 setActiveCard();
}
let drag=null,positionInDeck=0,displayed=-1,glide=0,goal=null;
let wheelFlow=null,wheelStop=0,suppressClick=false;
function spacing(){return layout.monitor.compact?1+.0275/.81:1+.015/.8}
function stride(){return track.getBoundingClientRect().width*spacing()}
function wrappedGap(value,total){return value-total*Math.floor(value/total+.5)}
const projectNumbers=['en','ar-SA-u-nu-arab'].map(lang=>new Intl.NumberFormat(lang,{useGrouping:false}));
function projectCount(index){
 const fmt=projectNumbers[+ar];
 return fmt.format(index+1)+T(' of ',' من ')+fmt.format(exhibits.length);
}
function renderDeck(force=false){
 const nearest=indexOfSlide(Math.round(positionInDeck));
 if(force||displayed!==nearest){
   displayed=nearest;
   studio.style.setProperty('--a',exhibits[nearest].accent);
   $('#count').textContent=projectCount(nearest);
   $$('#pips button').forEach((b,i)=>b.setAttribute('aria-current',String(nearest===i)));
   for(const [step,name] of [[-1,'prev'],[1,'next']]){
     const adjacent=exhibits[indexOfSlide(nearest+step)];
     $('#'+name).setAttribute('aria-label',(step>0?T('Next project','المشروع التالي'):T('Previous project','المشروع السابق'))+' · '+text(adjacent.name));
   }
 }
 const direction=ar?-1:1;
 cards.forEach((card,i)=>{
   const d=wrappedGap(i-positionInDeck,cards.length);
   // Card spacing comes from the same grid used to measure the gesture.
   card.style.transform='translate3d('+(d*direction*spacing()*100)+'%,0,0)';
   card.querySelector('.edgeArt').style.opacity=String(soft(.66,.97,Math.abs(d)));
   card.style.visibility=Math.abs(d)>1.24?'hidden':'';
 });
}
function setActiveCard(){
 const transfer=document.activeElement===face;
 face.removeAttribute('id');face=cards[slide];face.id='projectFace';
 cards.forEach(card=>{
   card.inert=card!==face;
   if(card===face)card.removeAttribute('aria-hidden');else card.setAttribute('aria-hidden','true');
 });
 if(transfer&&document.activeElement!==face&&!reading)face.focus({preventScroll:true});
}
function stopGlide(){
 cancelAnimationFrame(glide);glide=0;goal=null;
 clearTimeout(wheelStop);wheelFlow=null;
}
function resetStrip(){
 stopGlide();
 const prev=drag;drag=null;if(prev?.held)suppressClick=true;
 if(prev&&strip.hasPointerCapture(prev.id))strip.releasePointerCapture(prev.id);
 strip.classList.remove('moving','dragging');
 positionInDeck=slide;
 if(displayed>=0&&current==='projects')renderDeck();
}
function land(target){
 const previous=slide;
 stopGlide();
 slide=indexOfSlide(target);positionInDeck=slide;
 strip.classList.remove('moving','dragging');
 renderDeck();setActiveCard();
 if(previous!==slide)$('#announce').textContent=text(exhibits[slide].name)+' · '+$('#count').textContent;
}
// Interpolate from the last drawn position, with matching initial speed.
// Every input can take control again without reading a stale CSS transform.
function coastTo(target,velocity=0,manual=false){
 stopGlide();
 const start=positionInDeck,travel=target-start,amount=Math.abs(travel);
 if(!moving||amount<.001){land(target);return}
 goal=target;strip.classList.add('moving');
 const ms=manual?clamp(145+318*Math.sqrt(amount)-Math.abs(velocity)*16500,130,490):clamp(315+150*amount,325,620);
 const slope=manual?clamp(velocity*ms/travel,0,2.68):.34;
 const begin=performance.now();
 function tick(now){
   const t=clamp((now-begin)/ms,0,1);
   if(t>=1){land(target);return}
   const ease=t*t*(3-2*t)+slope*t*(1-t)*(1-t);
   positionInDeck=start+travel*ease;renderDeck();
   glide=requestAnimationFrame(tick);
 }
 glide=requestAnimationFrame(tick);
}
function changeSlide(step){
 if(drag||reading||raf||current!=='projects')return;
 // Count each command, but skip redundant full laps on key repeat.
 let target=(goal??Math.round(positionInDeck))+step;
 if(Math.abs(target-positionInDeck)>cards.length)target-=Math.sign(target-positionInDeck)*cards.length;
 coastTo(Math.round(target));
}
function jumpTo(index){
 if(drag||reading||raf||current!=='projects')return;
 const step=wrappedGap(index-positionInDeck,cards.length);
 coastTo(Math.round(positionInDeck+step));
}
function releaseTarget(start,pos,velocity,width){

 const displacement=pos-start;
 const forward=Math.sign(displacement);
 const pixels=Math.abs(displacement)*width;
 const flick=pixels>=14&&forward*velocity*width>.32;
 if(pixels<Math.min(65,width*.112)&&!flick)return Math.round(pos);
 const projected=pos+clamp(velocity*105,-.28,.28);
 // A real reversal cancels a flick even when the original pull was long.
 if(forward*velocity*width<-.23)return Math.round(projected);
 // When catching a card in motion, the first stop is the card ahead
 // of the grab point. Pulling it back must never skip past that card.
 const aligned=Math.abs(start-Math.round(start))<.04?Math.round(start):start;
 const first=(forward>0?Math.floor(aligned):Math.ceil(aligned))+forward;
 // Carry a sustained flick into a second card only after the hand has
 // already moved beyond the first stop. Keep short swipes predictable.
 return (pos-first)*forward>.22?Math.round(projected):first;
}
function finishGesture(g,cancelled,now){
 const velocity=g.speed*clamp(1-(now-g.time)/95,0,1);
 const target=cancelled?Math.round(positionInDeck):releaseTarget(g.start,positionInDeck,velocity,g.width);
 coastTo(target,cancelled?0:velocity,true);
}
function bindCatalog(){
 $('#prev').onclick=()=>changeSlide(-1);
 $('#next').onclick=()=>changeSlide(1);
 $('#pips').onclick=e=>{const b=e.target.closest('[data-to]');if(b)jumpTo(Number(b.dataset.to))};
 $('#storyPrev').onclick=()=>openProject(-1);
 $('#storyNext').onclick=()=>openProject(1);
 strip.addEventListener('dragstart',e=>e.preventDefault());
 strip.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||reading||raf||drag||current!=='projects')return;
   suppressClick=false;
   const arrow=!!e.target.closest('#prev,#next');
   const interrupted=!arrow&&(goal!=null||!!wheelFlow);
   if(interrupted)stopGlide();
   drag={x:e.clientX,y:e.clientY,id:e.pointerId,time:e.timeStamp,last:e.clientX,speed:0,
     start:positionInDeck,width:stride(),held:false,arrow,interrupted};
 });
 function move(e){
   const g=drag;
   if(!g||g.id!==e.pointerId)return;
   const dx=e.clientX-g.x,dy=e.clientY-g.y;
   if(!g.held){
     if(Math.abs(dx)<5||Math.abs(dy)>Math.abs(dx)*1.22){
       if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)*1.35){
         drag=null;suppressClick=true;
         if(g.interrupted)finishGesture(g,true,e.timeStamp);
       }
       return;
     }
     if(g.arrow){stopGlide();g.start=positionInDeck}
     g.held=true;
     strip.classList.add('moving','dragging');
     if(e.type==='pointermove')try{strip.setPointerCapture(e.pointerId)}catch{}
   }
   const sign=ar?1:-1;
   if(e.clientX!==g.last){
     const dt=Math.max(1,e.timeStamp-g.time);
     const speed=(e.clientX-g.last)*sign/dt;
     // Let go of old momentum as soon as the visitor pulls back.
     if(Math.abs(e.clientX-g.last)>=3&&g.speed*speed<0)g.speed=0;
     g.speed+=(clamp(speed,-3,3)/g.width-g.speed)*Math.min(1,dt/34);
     g.last=e.clientX;g.time=e.timeStamp;
   }
   positionInDeck=g.start+dx*sign/g.width;
   renderDeck();
 }
 function release(e){
   if(!drag||drag.id!==e.pointerId)return;
   if(e.type==='pointerup')move(e);
   const g=drag;drag=null;
   if(!g)return;
   strip.classList.remove('dragging');
   if(!g.held&&!g.interrupted)return;
   suppressClick=true;
   finishGesture(g,e.type!=='pointerup',e.timeStamp);
 }
 window.addEventListener('pointermove',move,{passive:true});
 window.addEventListener('pointerup',release);
 window.addEventListener('pointercancel',release);
 strip.addEventListener('lostpointercapture',e=>{if(e.target===strip)release(e)});
 window.addEventListener('blur',()=>{
   if(drag||wheelFlow){
     drag=null;suppressClick=true;strip.classList.remove('dragging');
     coastTo(Math.round(positionInDeck),0,true);
   }
 });
 strip.addEventListener('click',e=>{
   if(e.detail&&suppressClick){suppressClick=false;e.preventDefault();e.stopImmediatePropagation()}
 },true);
 track.onclick=e=>{if(!glide&&!drag&&!wheelFlow&&face.contains(e.target))openProject()};
 let lastWheel=-Infinity;
 studio.addEventListener('wheel',e=>{
   const x=e.deltaX||(e.shiftKey?e.deltaY:0);
   if(current!=='projects'||e.ctrlKey||!x||(!e.shiftKey&&Math.abs(x)<Math.abs(e.deltaY))||drag||reading||raf)return;
   if(e.cancelable)e.preventDefault();
   // Preserve trackpad direction and inertial tails. One burst has one release.
   const dt=e.timeStamp-lastWheel;lastWheel=e.timeStamp;
   if(!wheelFlow){
     if(dt<190&&Math.abs(x)<3)return;
     stopGlide();strip.classList.add('moving');
     wheelFlow={start:positionInDeck,width:stride(),time:e.timeStamp-16,speed:0};
   }
   const g=wheelFlow,dx=x*(ar?-1:1)*(e.deltaMode===1?18:e.deltaMode===2?g.width:1);
   const speed=dx/Math.max(5,e.timeStamp-g.time);
   g.speed=.58*g.speed+.42*clamp(speed,-2.5,2.5)/g.width;
   g.time=e.timeStamp;positionInDeck+=dx/g.width;
   renderDeck();clearTimeout(wheelStop);
   wheelStop=setTimeout(()=>{if(wheelFlow===g)finishGesture(g,false,g.time)},92);
 },{passive:false});
}
function paintStory(focus){
 $('#announce').textContent='';
 const p=exhibits[slide];
 story.style.setProperty('--a',p.accent);
 story.dataset.slug=p.slug;
 const hero=$('#storyImage');
 hero.alt=p.alt?text(p.alt):'';
 // Leave the card image visible until its full-size variant decodes.
 const name=p.hero||p.image;
 const candidate=cards[slide].querySelector('.artwork');
 if(p.hero&&hero.dataset.art!==name&&candidate.complete&&candidate.naturalWidth){
   setArt(hero,p.image);
   const full=new Image();
   setArt(full,name);
   full.decode().then(()=>{
     if(reading&&exhibits[slide]===p)setArt(hero,name);
   }).catch(()=>{}); // Keep the already decoded card if the large file fails.
 }else setArt(hero,name);
 $('#eyebrow').textContent=text(p.status);
 $('#storyTitle').textContent=text(p.name);
 $('#explain').textContent=text(p.copy);
 $('#website').replaceChildren();
 if(p.link)$('#website').innerHTML=external(text(p.cta),p.link);
 const nav=$('#storyNav');
 nav.hidden=exhibits.length<2;
 nav.setAttribute('aria-label',T('Browse projects','تصفّح المشاريع'));
 for(const step of [-1,1]){
   const prev=step<0;
   const neighbor=exhibits[indexOfSlide(slide+step)];
   const label=prev?T('Previous project','المشروع السابق'):T('Next project','المشروع التالي');
   const control=prev?$('#storyPrev'):$('#storyNext');
   control.innerHTML=ico('back')+'<span>'+label+'</span><b></b>';
   control.querySelector('b').textContent=text(neighbor.name);
   control.setAttribute('aria-label',label+' · '+text(neighbor.name));
 }
 document.title=text(p.name)+' · '+text(person);
 if(focus){story.scrollTop=0;$('#storyTitle').focus({preventScroll:true})}
}
function setBackLabel(){
 const b=$('#inside [data-go="home"] span');
 b.textContent=reading&&history.state?.fromQuick?T('Quick View','عرض سريع'):reading&&history.state?.fromSkill?T('Skills','المهارات'):reading?T('Catalog','المشاريع'):T('World','العالم');
}
// The catalog stays in place during the reveal. The selected photograph
// leaves the screen, occupies the hero, then dissolves into the full scene.
let reveal=[],ghost=null,visit=0;
function clearReveal(){
 visit++;
 for(const a of reveal){a.onfinish=null;a.cancel()}
 reveal=[];ghost?.remove();ghost=null;
 face.querySelector('.artwork').style.visibility='';
 story.style.pointerEvents='';
 story.hidden=!reading;story.inert=!reading;
}
function morph(opening){
 const ticket=visit;
 const cover=$('#storyImage'),tile=face.querySelector('.artwork');
 const a=tile.getBoundingClientRect(),b=cover.getBoundingClientRect();
 const h=scene.clientHeight;
 if(a.width<1||a.bottom<0||a.top>=h||b.bottom<60){
   const fade=story.animate([{opacity:0},{opacity:1}],{duration:350,direction:opening?'normal':'reverse',fill:'both'});
   reveal.push(fade);fade.onfinish=()=>{if(reveal.includes(fade))clearReveal()};
   return;
 }
 const ms=opening?685:535;
 const run=(n,k)=>{
   const anim=n.animate(k,{duration:ms,fill:'both',direction:opening?'normal':'reverse',easing:'cubic-bezier(.35,.04,.17,1)'});
   reveal.push(anim);return anim;
 };
 story.style.pointerEvents='none';
 // Dissolve the workstation around the moving photograph with no hard wipe.
 const main=run(story,[{backgroundColor:'rgba(7,18,31,0)'},{backgroundColor:'rgba(7,18,31,.92)',offset:.51},{backgroundColor:'#07121f'}]);
 run($('#shade'),[{opacity:0},{opacity:0,offset:.39},{opacity:1,offset:.91},{opacity:1}]);
 ghost=tile.cloneNode(false);ghost.className='journeyArt';
 $('#storyCover').append(ghost);
 tile.style.visibility='hidden';
 const origin=$('#storyCover').getBoundingClientRect();
 const box=r=>({top:(r.top-origin.top)+'px',left:(r.left-origin.left)+'px',width:r.width+'px',height:r.height+'px'});
 // Hold a single opaque image until it is aligned exactly with the hero.
 const full={...box(b),objectPosition:getComputedStyle(cover).objectPosition,borderRadius:'0px'};
 run(ghost,[{...box(a),objectPosition:'50% 50%',borderRadius:'14px',opacity:1},{...full,opacity:1,offset:.79},{...full,opacity:0}]);
 run(cover,[{opacity:0},{opacity:0,offset:.69},{opacity:1,offset:.81},{opacity:1}]);
 for(const x of [$('#headline'),$('#storyCopy')]){
   run(x,[{opacity:0,transform:'translateY(19px)'},{opacity:0,offset:x.id==='headline'?.70:.65},{opacity:1,transform:'none'}]);
 }
 main.onfinish=()=>{if(ticket===visit)clearReveal()};
}
function showProjects(focus=false){
 const idx=projectHash(),old=slide;
 // A duplicate history notification must never cancel an active reveal.
 if(focus&&reveal.length&&((reading&&idx===slide)||(!reading&&idx===-1)))return;
 const wasReading=reading&&!story.hidden;
 resetStrip();clearReveal();
 $('#announce').textContent='';
 reading=idx!==-1;
 if(reading)slide=idx;
 if(reading&&history.state?.fromSkill&&!skillReturn&&skillSet[history.state.selected]){
   skillReturn={selected:history.state.selected,top:0};
 }
 // A direct overview (including Quick View) needs no hidden workstation
 // download. The ordinary carousel stays mounted for the image morph.
 const direct=reading&&(history.state?.fromQuick||history.state?.fromSkill||studio.hidden);
 studio.hidden=!!direct;studio.inert=reading;studio.style.transform='';
 studio.setAttribute('aria-hidden',String(reading));
 setBackLabel();measureStudio();
 if(!direct)paintCatalog();
 const blend=focus&&moving&&!!story.animate;
 story.hidden=false;story.inert=!reading;
 if(reading){
   if(wasReading&&old!==idx&&blend&&$('#storyImage').naturalWidth){
     const prevImage=$('#storyImage'),css=getComputedStyle(prevImage);
     const priorGeometry={inset:'auto',top:'0',left:prevImage.offsetLeft+'px',width:prevImage.offsetWidth+'px',height:prevImage.offsetHeight+'px',maskImage:css.maskImage,objectPosition:css.objectPosition};
     ghost=prevImage.cloneNode(false);ghost.alt='';ghost.removeAttribute('id');ghost.className='journeyArt';
     ghost.style.zIndex='0';
     const cover=$('#storyCover');Object.assign(ghost.style,priorGeometry);cover.append(ghost);
     const a=ghost.animate([{opacity:1},{opacity:0}],{duration:460,fill:'both'});
     reveal.push(a);
     for(const n of [$('#headline'),$('#storyCopy')])reveal.push(n.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:405}));
     a.onfinish=()=>{if(reveal.includes(a))clearReveal()};
   }
   paintStory(focus);
   if(!wasReading&&blend&&!direct)morph(true);
   return;
 }
 document.title=T('Projects','المشاريع')+' · '+text(person);
 if(wasReading&&blend)morph(false);else story.hidden=true;
 if(focus){
  if(!wasReading)screenUI.scrollTop=0;
  $(wasReading?'#projectFace':'#projectsName').focus({preventScroll:true});
 }
}
function openProject(step=0){
 // Neighbors replace only the detail. A single Back still returns to
 // the originating catalog, skill or Quick View, even after a full lap.
 const key='projects/'+exhibits[indexOfSlide(slide+step)].slug;
 const state=reading?history.state:{...visitState(1),fromScreen:true};
 if(!navigateTo(key,state,reading))return;
 showProjects(true);
}
function returnCatalog(){
 if(history.state?.fromScreen||history.state?.fromSkill||history.state?.fromQuick){history.back();return}
 if(!navigateTo('projects',visitState(),true))return;
 showProjects(true);
}

;
// The portrait is a separate, replaceable photo. Only the room mirrors in RTL.
const office=document.getElementById('office');
const bioPanel=document.getElementById('biography');
let personal=false;
function prepareOffice(){
 setArt($('#officeBack'),'Office');setArt($('#portrait'),'portrait');
 prepareBay();
}
function layoutOffice(){
 const {w,h}=layout,stacked=w<810||w/h<1.14;
 office.classList.toggle('stacked',stacked);
 // Keep the portrait at the exact aperture in the original 1585 x 992 plate.
 const roomW=stacked?Math.min(w*1.95,Math.max(514,h*1.05)):Math.max(w,h*1.365);
 const roomH=stacked?roomW*992/1585:Math.max(h,roomW*.49);
 const imageHeight=stacked?Math.min(roomH*.89,Math.max(h*.495,247)):h;
 const top=stacked?imageHeight*.516-roomH*.57:(h-roomH)/2;
 const left=stacked?w*.584-roomW*.724:(w-roomW)/2;
 layout.deskArt={left,top,width:roomW,height:roomH,bottom:(imageHeight-top)/roomH,mirror:ar&&!stacked};
 const art=$('#officeArt');
 art.style.width=roomW+'px';art.style.height=roomH+'px';
 art.style.top=top+'px';art.style.left=left+'px';
 office.style.setProperty('--sceneH',imageHeight+'px');
}
function paintBio(focus=false,swap=false){
 prepareOffice();layoutOffice();
 const copy=place('about').bio;
 $('#portrait').alt=text(person);$('#officeStill').setAttribute('aria-label',text(person));
 $('#bioLabel').textContent=text(personal?place('about').name:copy.place);
 $('#bioTitle').textContent=text(personal?copy.more:person);
 $('#bioBody').replaceChildren(...(personal?copy.life:copy.work).map(pair=>{
   const p=document.createElement('p');p.textContent=text(pair);return p
 }));
 $('#availability').hidden=personal;
 $('#availability').textContent=text(copy.available);
 $('#moreBio').textContent=text(personal?copy.back:copy.more);
 $('#moreBio').setAttribute('aria-pressed',String(personal));
 if(focus){office.scrollTop=0;$('#bioTitle').focus({preventScroll:true})}
 if(swap&&moving){
   for(const n of [$('#bioLabel'),$('#bioTitle'),$('#bioBody'),$('#availability')]){
     n.getAnimations().forEach(a=>a.cancel());
     n.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:385,easing:'cubic-bezier(.2,.72,.22,1)'});
   }
 }
}
function bioToggle(){
 personal=!personal;paintBio(false,true);
 if(office.scrollTop>0){
   const ceiling=$('#inside').getBoundingClientRect().bottom+16;
   const dy=$('#bioLabel').getBoundingClientRect().top-ceiling;
   if(dy<0)office.scrollBy({top:dy,behavior:moving?'smooth':'instant'});
 }
 $('#announce').textContent=$('#bioTitle').textContent;
}

;
// Orb artwork, pointer area, stem and label all refer to the same art coordinates.
const pavilion=document.getElementById('pavilion'),skillPanel=document.getElementById('skillPanel');
let choice=-1,hovered=-1,skillTimer,skillReturn=null;
function preparePavilion(){
 setArt($('#skillWall'),'Pavilion');
 prepareBay();
}
function prepareBay(){
 const bay=$('#vista');
 if(!bay.getAttribute('src'))bay.src=artPath('Bay.jpg');
}
function layoutPavilion(){
 const {w,h}=layout;
 const scale=Math.min(h/1008,w/783);
 const width=1586*scale,height=992*scale;
 const left=w*.5-1105*scale,top=h*.5-477*scale;
 const tall=w/h<1.208||w<685;
 pavilion.classList.toggle('tall',tall);
 const dusk=Math.max(0,Math.min(1.55,(h/scale-1008)/700));
 layout.galleryArt={width,height,left,top,mirror:false,scale,tall,dusk};
 const art=$('#brass');
 Object.assign(art.style,{width:width+'px',height:height+'px',left:left+'px',top:top+'px'});

 placeSkills();
}
function placeSkills(){
 if(pavilion.hidden||!layout.galleryArt)return;
 const {w,h}=layout,{top,left,scale:s,tall}=layout.galleryArt;
 const inset=Math.max(10,Math.min(30,w*.025));
 const navEdge=Math.max(68,$('#inside').getBoundingClientRect().bottom+9);
 const items=$$('.skill');
 // Read dimensions together. On arrival the actual label width can change
 // when the language, viewport or local font changes.
 const sizes=items.map(el=>{
   const [pin,preview,card]=['.pin','.preview','.useCase'].map(k=>el.querySelector(k));
   return [pin.offsetWidth,pin.offsetHeight,preview.offsetWidth,preview.offsetHeight,card.offsetWidth,card.offsetHeight];
 });
 const limit=(n,size,beg,end)=>clamp(n,beg+size/2,Math.max(beg+size/2,end-size/2));
 items.forEach((el,i)=>{
   const [pw,ph,bw,bh,cw,ch]=sizes[i];
   const [u,v,r]=skillSet[i].center;
   const x=left+s*u,y=top+s*v,side=i===1?-1:1;
   let lx,ly;
   if(tall){
     const gap=Math.min(h*.352,Math.max(s*382,h*.245));
     lx=i?w*.5+side*Math.max(w*.239,(sizes[1][0]+sizes[2][0])*.25+5):w*.5;
     ly=i?h*.5+gap:Math.max(w<=415?(h<=620?130:153):95,h*.5-gap);
   }else{
     lx=w*.5+side*(i===0?(.298*s*992+w*.065):(.443*s*992+w*.047));
     ly=i===0?.237*h:i===1?.679*h:.711*h;
   }
   lx=limit(lx,pw,inset,w-inset);ly=limit(ly,ph,navEdge,h-inset);
   const a=Math.atan2(ly-y,lx-x),radius=r*s+Math.max(3.5,r*s*.077);
   const ax=x+Math.cos(a)*radius-lx,ay=y+Math.sin(a)*radius-ly;
   const bx=limit(lx,bw,inset,w-inset),by=limit(ly,bh,navEdge,h-inset);
   const vals={lx,ly,sx:x-lx,sy:y-ly,size:Math.max(44,r*2.08*s),px:bx-lx-bw/2,py:by-ly-bh/2};
   for(const [k,n] of Object.entries(vals))el.style.setProperty('--'+k,n+'px');
   for(const line of el.querySelectorAll('line')){
     line.setAttribute('x2',ax);line.setAttribute('y2',ay);
   }
   // Terminate on a fine crescent just beyond the glass. Leave the full
   // visible sphere free, including the highlight when it lights up.
   const arc=el.querySelector('.rimLight'),gradient=el.querySelector('linearGradient');
   const angle=clamp(17/radius,.225,.46);
   const x1=x-lx+Math.cos(a-angle)*radius,y1=y-ly+Math.sin(a-angle)*radius;
   const x2=x-lx+Math.cos(a+angle)*radius,y2=y-ly+Math.sin(a+angle)*radius;
   arc.setAttribute('d','M'+x1+' '+y1+' A'+radius+' '+radius+' 0 0 1 '+x2+' '+y2);
   for(const [k,n] of Object.entries({x1,y1,x2,y2}))gradient.setAttribute(k,n);
   const detail=el.querySelector('.useCase');
   const edge=side<0?w*.5-361*s-cw*.5:w*.5+361*s+cw*.5;
   const cardX=limit(side<0?Math.min(edge,lx):Math.max(edge,lx),cw,inset,w-inset);
   const cardY=limit(ly,ch,navEdge,h-inset);
   detail.style.left=tall?'':cardX-cw/2+'px';
   detail.style.top=tall?'':cardY-ch/2+'px';
 });
}
function markSkill(){
 const hot=hovered<0?choice:hovered;
 pavilion.classList.toggle('showing',choice>=0);
 const spill=$('#pool');
 if(hot>=0){
   const item=skillSet[hot];
   spill.style.setProperty('--light',item.glow);
   spill.style.left=item.center[0]/15.86+'%';
   spill.style.top=(477+64*(5.56+3.65*layout.galleryArt.dusk))/9.92+'%';
 }
 spill.classList.toggle('lit',hot>=0);
 $$('.halo').forEach((n,i)=>n.classList.toggle('lit',hot===i));
 $$('.skill').forEach((n,i)=>{
   const open=i===choice;
   n.classList.toggle('lit',hovered===i);
   n.classList.toggle('chosen',open);
   const b=n.querySelector('.topic'),detail=n.querySelector('.useCase');
   b.setAttribute('aria-expanded',String(open));
   detail.inert=!open;detail.setAttribute('aria-hidden',String(!open));
 });
}
function playSkillCue(){
 if(sound&&moving)play('glow');
}
function hoverSkill(i){
 clearTimeout(skillTimer);
 if(hovered===i||current!=='skills'||raf)return;
 if(choice>=0&&i>=0&&(choice===i||layout.galleryArt.tall))return;
 hovered=i;markSkill();
 if(i>=0&&choice!==i)playSkillCue();
}
function closeSkill(refocus=false){
 const old=choice;clearTimeout(skillTimer);
 choice=hovered=-1;markSkill();
 if(refocus&&old>=0){
    $('#topic'+old).focus({preventScroll:true});
    hoverSkill(-1);
 }
}
function selectSkill(i){
 if(raf||current!=='skills')return;
 if(choice===i){closeSkill();return}
 if(hovered!==i)playSkillCue();
 clearTimeout(skillTimer);hovered=-1;choice=i;markSkill();
 const detail=$('#use'+i);detail.scrollTop=0;
 detail.focus({preventScroll:true});
}
function paintPavilion(focus=false){
 preparePavilion();
 hovered=-1;clearTimeout(skillTimer);
 document.title=text(place('skills').name)+' · '+text(person);
 $('#spheres').replaceChildren();$('#subjects').replaceChildren();
 skillSet.forEach((skill,i)=>{
   const [x,y,r]=skill.center;
   const label=text(skill.title),idx=exhibits.findIndex(p=>p.slug===skill.key),project=exhibits[idx];
   const halo=document.createElement('span');
   halo.className='halo';halo.style.setProperty('--light',skill.glow);
   Object.assign(halo.style,{left:x/15.86+'%',top:y/9.92+'%',width:4.66*r/15.86+'%',height:4.66*r/9.92+'%'});
   $('#spheres').append(halo);
   const block=document.createElement('div');
   block.className='skill';block.id='subject'+i;block.style.setProperty('--ray',skill.color);
   const projectName=text(project.name),tools='<bdi>'+text(skill.tools)+'</bdi>';
   block.innerHTML='<button class="topic" id="topic'+i+'" aria-controls="use'+i+'" aria-labelledby="pin'+i+'" aria-describedby="preview'+i+'">'+
     '<svg class="filament" aria-hidden="true"><defs><linearGradient id="glint'+i+'" gradientUnits="userSpaceOnUse">'+
     '<stop stop-color="'+skill.color+'" stop-opacity="0"/><stop offset=".5" stop-color="'+skill.color+'"/><stop offset="1" stop-color="'+skill.color+'" stop-opacity="0"/></linearGradient></defs>'+
     '<line class="wire"/><line class="light"/><path class="rimLight" stroke="url(#glint'+i+')"/></svg>'+
     '<span class="sphere" aria-hidden="true"></span>'+
     '<span class="pin" id="pin'+i+'">'+label+ico('diag','hot')+'</span>'+
     '<span class="preview glass"><b aria-hidden="true">'+label+ico('diag','hot')+'</b><span id="preview'+i+'"><small>'+tools+'</small><span class="projectRef"><img alt=""><bdi>'+projectName+'</bdi></span></span></span></button>'+
     '<section class="useCase glass" id="use'+i+'" tabindex="-1" aria-labelledby="useTitle'+i+'">'+
     '<h3 id="useTitle'+i+'">'+label+'</h3><button class="close" aria-label="'+T('Close','إغلاق')+'">'+ico('X')+'</button><b>'+tools+'</b><p>'+text(skill.description)+'</p>'+
     '<button class="skillLink"><img alt=""><span>'+T('View ','عرض ')+'<bdi>'+projectName+'</bdi></span>'+ico('back','onward')+'</button></section>';
   $('#subjects').append(block);
   for(const img of block.querySelectorAll('img'))setArt(img,project.image);
   const topic=block.querySelector('.topic');
   topic.onpointerenter=e=>{if(e.pointerType!=='touch')hoverSkill(i)};
   topic.onpointerleave=()=>{clearTimeout(skillTimer);skillTimer=setTimeout(()=>{if(hovered===i&&!topic.matches(':focus-visible'))hoverSkill(-1)},145)};
   topic.onfocus=()=>{
     if(topic.matches(':focus-visible')){
       if(choice!==i&&choice>=0)closeSkill();
       hoverSkill(i);
     }
   };
   topic.onblur=()=>{if(hovered===i)hoverSkill(-1)};
   topic.onclick=()=>selectSkill(i);
   block.querySelector('.close').onclick=e=>closeSkill(e.detail===0);
   block.querySelector('.skillLink').onclick=()=>openExample(i,idx);
 });
 layoutPavilion();markSkill();
 if(focus){pavilion.scrollTop=0;$('#skillTitle').focus({preventScroll:true})}
}
pavilion.addEventListener('click',e=>{if(choice!==-1&&!e.target.closest('.skill'))closeSkill()});
document.fonts.ready.then(placeSkills);
function openExample(i,index){
 skillReturn={selected:i,top:pavilion.scrollTop};
 if(!navigateTo('projects/'+exhibits[index].slug,{...visitState(1),fromSkill:true,selected:i}))return;
 go('projects',false);
}
function resetPavilion(){
 clearTimeout(skillTimer);hovered=-1;
 if(!skillReturn)choice=-1;
}

;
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

;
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

;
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

;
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

;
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

;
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

;
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const scene=$('#scene'), canvas=$('#passage'), coast=$('#coast'), desk=$('#desk'), card=$('#detail'), dialog=$('#panel'), home=$('#landing'), paper=$('#stationery'), peek=$('#mobilePeek'), letter=$('#letter');
// Text and paths stay usable if a picture fails. Avoid a broken-image icon.
scene.addEventListener('error',event=>{
 const img=event.target;
 if(img instanceof HTMLImageElement)img.dataset.failed='';
},true);
scene.addEventListener('load',event=>{
 const img=event.target;
 if(img instanceof HTMLImageElement)delete img.dataset.failed;
 if(img===desk&&desk.naturalWidth)paper.classList.remove('unbacked');
},true);
const artPath=n=>mediaFiles[n];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), soft=(a,b,p)=>{const t=clamp((p-a)/(b-a),0,1);return t*t*t*(10+t*(-15+t*6))};
const ico=(id,cls='')=>'<svg aria-hidden="true" class="'+cls+'"><use href="#'+id+'"/></svg>';
const place=id=>places.find(i=>i.id===id);
const activeHash=()=>projectHash()>=0?'projects':place(routeHere())?.id||'home';
const read=k=>{try{return localStorage.getItem('apex-5c-'+k)}catch{return null}};
const write=(k,v)=>{try{localStorage.setItem('apex-5c-'+k,v)}catch{}};
if('scrollRestoration' in history)history.scrollRestoration='manual';
const media=matchMedia('(prefers-reduced-motion: reduce)');
let ar=isArabicPath(location.pathname),moving=!media.matches&&read('motion')!=='off',sound=false, current='home',target='home',route=null,t=0;
// Remember the selected balance only. A fresh page always starts silent.
const savedCoast=read('coastLevel');
if(savedCoast!==null&&/^([0-9]{1,2}|100)$/.test(savedCoast))coastalAudio.setAmount(+savedCoast);
let layout, images, camera, dead=false, timer=0, newPage=0, notice=0, activeSound,raf=0, last=0, start=0, samples=[],scale=1, turning=false, serial=0;
const T=(en,arabic)=>ar?arabic:en, text=a=>a[+ar], direction=()=>ar?'rtl':'ltr';
function speak(v){$('#feedback').textContent=v;clearTimeout(notice);notice=setTimeout(()=>$('#feedback').textContent='',2000)}
function external(label,url){return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' '+ico('diag','hot')+'</a>'}
function mail(){return '<a class="primary" href="mailto:'+contactMail+'">'+ico('mail')+T('Email me','راسلني')+'</a>'}
const socialLinks=()=>'<div class="links">'+Object.entries(social).map(([k,v])=>external(k,v)).join('')+'</div>';
function entryBtn(id,label){return '<button class="primary" data-go="'+id+'">'+(label||text(place(id).name))+'</button>'}
function soundStop(){if(activeSound){activeSound.pause();activeSound=null}}
function play(name){
 soundStop();if(!sound||!moving||document.hidden)return;
 activeSound=new Audio(artPath(name+'.m4a'));activeSound.volume=name==='glow'?.21:.48;activeSound.play().catch(()=>{});
}
// Map animation is independent of room timings. Hold the clock while the
// world is out of sight, and never run two animation loops during travel.
let seaMode=read('ocean')==='A'?'A':'B';
let tideFrame=0,waterReady=null,seaUnavailable=false,waterTime=0,tickAt=0,nextWater=0;

const waterPower=()=>seaMode==='A'?.46:1;
function waterTick(now){
 if(tickAt)waterTime+=clamp(now-tickAt,0,85)/1000;
 tickAt=now;
 return waterTime;
}
function seaAllowed(){
 return moving&&!dead&&!document.hidden&&!seaUnavailable&&waterReady===images&&camera;
}
function waitSea(){
 cancelAnimationFrame(tideFrame);
 tideFrame=0;nextWater=0;tickAt=0;
}
function showSea(){
 if(raf||route||current!=='home')return;
 waitSea();
 if(!seaAllowed()){canvas.hidden=true;return}
 const onWater=now=>{
   tideFrame=0;
   if(raf||route||current!=='home')return;
   if(!seaAllowed()){canvas.hidden=true;return}
   // The ambient pass is capped at 30 fps. Keep the room renderer free to
   // run at the full display rate as soon as a building is selected.
   const interval=1000/30;
   if(now>=nextWater-1){
     if(!camera.drawSea(layout,waterTick(now),waterPower())){
       canvas.hidden=true;seaUnavailable=true;return;
     }
     canvas.hidden=false;
     nextWater=!nextWater||now-nextWater>interval?now+interval:nextWater+interval;
   }
   tideFrame=requestAnimationFrame(onWater);
 };
 onWater(performance.now());
}
function seaControls(){
 return '<div class="seaChoice" role="group" aria-label="'+T('World motion','حركة العالم')+'"><span>'+T('World motion','حركة العالم')+'</span><div>'+
   ['A','B'].map((choice,i)=>'<button data-sea="'+choice+'">'+(i?T('Lively','حيوية'):T('Subtle','هادئة'))+'</button>').join('')+'</div></div>';
}
function volumeRow(){
 return '<label id="coastLevel"'+(sound?'':' hidden')+'><span>'+T('Coastal volume','مستوى صوت الساحل')+'</span>'+
   '<input type="range" min="0" max="100" value="'+coastalAudio.amount+'" dir="ltr">'+
   '<output dir="ltr">'+coastalAudio.amount+'%</output></label>';
}
function preferences(){
 const volume=$('#coastLevel');
 if(volume)volume.hidden=!sound;
 $$('[data-sea]').forEach(b=>{
   b.setAttribute('aria-pressed',String(b.dataset.sea===seaMode));
   b.disabled=!moving||dead||seaUnavailable;
 });
 document.documentElement.toggleAttribute('data-still',!moving);
 $$('[data-pref]').forEach(b=>{
   const audio=b.dataset.pref==='sound';
   b.setAttribute('aria-pressed',String(audio?sound:moving));
   if(audio)b.querySelector('span').textContent=sound?T('Sound on','الصوت مفعّل'):T('Sound off','الصوت مغلق');
 });
}
function stamp(){
 return '<span aria-hidden="true" class="stamp"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47"/><circle cx="50" cy="50" r="43" stroke-dasharray="2 2"/><text x="50" y="27" text-anchor="middle" direction="ltr">JEDDAH</text><path stroke-width="1.75" stroke-linejoin="round" d="M21 45 77 36 48 67 44 53Z M44 53 77 36 M44 53l-6 11 8-3"/><text x="50" y="82" text-anchor="middle" direction="ltr">جدة</text></svg></span>';
}
function address(ink){
 letter.className='';
 letter.innerHTML=stamp()+'<div class="sign"><b class="sig" dir="ltr">MA<em>.</em></b>'+text(person)+'</div>'+
   '<h2 tabindex="-1">'+T('Get in touch','تواصل معي')+'<span class="dot">.</span></h2><p>'+T('I’m open to AI internships and project collaborations.','أرحّب بفرص التدريب في الذكاء الاصطناعي والتعاون في المشاريع.')+'</p>'+
   '<div class="mailrow"><a lang="en" dir="ltr" href="mailto:'+contactMail+'">'+contactMail+'</a><button aria-label="'+T('Copy email','نسخ البريد الإلكتروني')+'" data-copy>'+ico('copy')+'</button></div><div class="actions">'+mail()+'</div>'+socialLinks();
 if(ink&&moving){void letter.offsetWidth;letter.className='ink'}
}
function itemList(p){
 return p.items.map((i,k)=>{
   const view=i.slug?'<button data-project="'+i.slug+'" aria-label="'+T('View project','عرض المشروع')+' · '+text(i.name)+'">'+T('View project','عرض المشروع')+'</button>':'';
   const links=view+(i.link?external(text(i.cta),i.link):'');
   return '<details '+(k===0?'open':'')+'><summary>'+text(i.title)+'</summary><p>'+text(i.desc)+'</p>'+(links?'<div class="quickLinks">'+links+'</div>':'')+'</details>';
 }).join('');
}
function detailsFor(p){
 card.dataset.side=p.side;
 card.innerHTML='<h2 tabindex="-1">'+text(p.name)+'</h2><p>'+text(p.short)+'</p>'+
  (p.items?itemList(p):'<p>'+text(p.intro)+'</p><p>'+text(p.end)+'</p>')+'<div class="actions">'+entryBtn('contact',T('Get in touch','تواصل معي'))+'</div>';
 card.scrollTop=0;
}
// Touch and pen navigation are independent of the map artwork's aspect ratio.
const touchFirst=matchMedia('(hover: none), (pointer: coarse)');
function previewInput(e,pointer){
 const kind=e.pointerType||pointer;
 return e.detail!==0&&(layout.phone||kind==='touch'||kind==='pen'||(!kind&&touchFirst.matches));
}
function popup(p,explicit=layout.phone){
 if(p.id==='projects'&&moving&&!navigator.connection?.saveData)primeCatalog();
 if(p.id==='contact'&&!navigator.connection?.saveData)prepareContact();
 if(p.id==='about')prepareOffice();
 if(p.id==='skills')preparePavilion();
 if(p.id==='about'||p.id==='skills')setArt($('#farwall'),'Hall');
 if(moving&&!dead&&!navigator.connection?.saveData){
   for(const im of roomImages(p.id))if(im)stageArt(im).promise.catch(()=>{});
 }
 clearPeek();
 const b=$('#place-'+p.id);
 b.classList.add('active');
 if(explicit){
   peek.dataset.selected=p.id;
   scene.classList.add('previewing');
   peek.hidden=false;
   peek.setAttribute('aria-label',text(p.name));
   peek.innerHTML='<b>'+text(p.name)+'</b><button class="close" data-dismiss aria-label="'+T('Close','إغلاق')+'">'+ico('X')+'</button><p>'+text(p.short)+'</p>'+entryBtn(p.id,T('Enter','دخول'));
   peek.querySelector('[data-go]').setAttribute('aria-describedby','info-'+p.id);
   b.setAttribute('aria-expanded','true');
   b.setAttribute('aria-controls','mobilePeek');
   home.querySelector('footer').style.visibility='hidden';
   position();
 }
}
function clearPeek(restore=false){
 clearTimeout(timer);
 const origin=$('.where.active');
 if(restore&&origin&&peek.contains(document.activeElement))origin.focus({preventScroll:true});
 $$('.where.active').forEach(b=>{
   b.classList.remove('active');
   b.removeAttribute('aria-expanded');b.removeAttribute('aria-controls');
 });
 const docked=!peek.hidden&&!layout.phone;
 delete peek.dataset.selected;scene.classList.remove('previewing');
 peek.hidden=true;peek.replaceChildren();home.querySelector('footer').style.visibility='';
 if(docked)position();
}
function labels(){
 $('#places').innerHTML=places.map(p=>'<button id="place-'+p.id+'" class="where" data-place="'+p.id+'" aria-label="'+text(p.name)+'" aria-describedby="info-'+p.id+'"><svg aria-hidden="true" class="target" preserveAspectRatio="none"><path/></svg><svg class="leader" aria-hidden="true"><line/></svg><span class="anchor"></span><span class="pin" dir="'+direction()+'">'+text(p.name)+'</span><span class="bubble glass" dir="'+direction()+'"><small id="info-'+p.id+'">'+text(p.short)+'</small></span></button>').join('');
 $$('.where').forEach(b=>{
   const p=place(b.dataset.place);
   b.onpointerenter=e=>{if(!layout.phone&&e.pointerType==='mouse'&&!raf&&current==='home')popup(p)};
   b.onpointerleave=()=>{
     if(layout.phone||!peek.hidden||!b.classList.contains('active'))return;
     clearTimeout(timer);
     timer=setTimeout(()=>{if(!b.matches(':focus-visible,:hover'))b.classList.remove('active')},165);
   };
   b.onfocus=()=>{if(!layout.phone&&b.matches(':focus-visible')&&!raf)popup(p)};
   b.onblur=()=>{if(!layout.phone&&peek.hidden)b.classList.remove('active')};
   let pointer='';
   b.onpointerdown=e=>{pointer=e.pointerType};
   b.onclick=e=>{
     const preview=previewInput(e,pointer);pointer='';
     if(preview){popup(p,true);return}
     go(p.id);
   };
 });
}
function translate(){
 document.documentElement.lang=T('en','ar');document.documentElement.dir=direction();
 $$('[data-t]').forEach(b=>b.textContent=text(b.dataset.t.split('|')));
 $$('[data-lang]').forEach(b=>{b.textContent=T('العربية','English');b.lang=T('ar','en')});
 $$('[data-open]').forEach(b=>b.setAttribute('aria-label',b.dataset.open==='quick'?T('Quick View','عرض سريع'):T('Menu','القائمة')));
 $('[data-close]').setAttribute('aria-label',T('Close','إغلاق'));
 labels();title();preferences();position();
 updateMetadata();
 $('#announce').textContent='';
 if(current==='projects')showProjects();else if(current==='contact')address(turning);else if(current==='about'){paintBio();settleRoom('about')}else if(current==='skills')paintPavilion();
}
function title(){
 const narrow=layout.phone;
 $('#name').innerHTML=narrow&&!ar?'Mohammed<br>Fouad Albakri':text(person);
 const bio=place('about').bio;
 $('#tag').textContent=text(narrow?(layout.w<365?bio.available:bio.compact):bio.headline);
 $('#tip').textContent=narrow||touchFirst.matches?T('Tap a building to preview','اضغط على مبنى للمعاينة'):T('Hover to preview, click to enter','مرّر المؤشر للمعاينة، وانقر للدخول');
}
function language(){
 if(turning||raf)return;
 const selected=peek.dataset.selected;
 clearPeek();
 function apply(){
   ar=!ar;normalizeRoute();translate();
   if(selected&&current==='home')popup(place(selected),true);
 }
 if(current!=='contact'||!moving){apply();return}
 turning=true;play('turn');paper.classList.add('turn');
 newPage=setTimeout(()=>{apply();turning=false;newPage=setTimeout(()=>paper.classList.remove('turn'),310)},290);
}
// The pins stay fixed on the map. Fit a description beside its pin without
// covering another label or anchor, preferring clear sky or water.
function previewPosition(item,rows,w,head,bottom){
 const {tx,ty,pw,ph,bw,bh,above}=item;
 const gap=13,hw=bw/2,hh=bh/2,away=tx<w/2?-1:1;
 const prefer=above?away:-away;
 const horizontal=sign=>{
    const clearance=Math.max(pw/2+gap,(item.x-tx)*sign+19);
    return [sign<0?'left':'right',tx+sign*(clearance+hw),clamp(ty,head+hh+8,bottom-hh-8)];
 };
 const vertical=(sign,offset=0)=>[sign<0?'top':'bottom',clamp(tx+offset,hw+10,w-hw-10),ty+sign*(ph/2+hh+gap)];
 const space=above?-1:1;
 let best=null,score=Infinity;
 // On a tablet the tower can be too close to the left edge for a
 // centered preview. Keep one end beside the pin and use the free side.
 const offset=away*(hw-20);
 const candidates=[horizontal(prefer),horizontal(-prefer)];
 for(const sign of [space,-space]){
   candidates.push(vertical(sign),vertical(sign,offset),vertical(sign,-offset));
 }
 for(const [edge,x,y] of candidates){
   if(x-hw<9||x+hw>w-9||y-hh<head+7||y+hh>bottom-7)continue;
   const hits=(cx,cy,rx,ry)=>Math.abs(cx-x)<rx+hw&&Math.abs(cy-y)<ry+hh;
   if(rows.some(r=>hits(r.tx,r.ty,r.pw/2+8,r.ph/2+8)))continue;
   if(rows.some(r=>hits(r.x,r.y,16,16)))continue;
   const cost=rows.filter(r=>hits(r.X+r.width/2,r.Y+r.height/2,r.width/2,r.height/2)).length;
   if(cost<score){best={edge,x,y};score=cost}
   if(!cost)break;
 }
 return best;
}
function position(){
 let {w,h,phone,mapW,mapH,tableW,tableH}=layout;
 [coast,desk,paper].forEach((n,i)=>{
   n.style.width=(i===0?mapW:i===1?tableW:Math.min(w*.87,tableW*(phone?.78:.485)))+'px';
   n.style.height=(i===0?mapH:i===1?tableH:tableH*(phone?.483:.534))+'px';
 });
 const group=$('#places');
 group.removeAttribute('data-fitted');
 // Hidden rooms have no rendered header/footer bounds. Defer measuring
 // until the landing layer participates in layout, even on a history return.
 if(home.hidden||!home.clientWidth||!home.clientHeight)return;
 const sx=mapW/(phone?414:1586),sy=mapH/(phone?808:992);
 const cx=(w-mapW)*.5,cy=(h-mapH)*.5;
 const bottom=(!phone&&!peek.hidden?peek:$('footer')).getBoundingClientRect().top;
 const head=$('.identity').getBoundingClientRect().bottom;
 const rows=[];
 // Read the label sizes together before writing the geometry.
 for(const p of places){
   const el=$('#place-'+p.id);if(!el)return;
   const [px,py,lx,ly,bx,by,bw,bh]=phone?p.narrow:p.wide;
   const x=cx+px*sx,y=cy+py*sy,X=cx+bx*sx,Y=cy+by*sy;
   const label=el.querySelector('.pin'),bubble=el.querySelector('.bubble');
   const pw=label.offsetWidth,ph=label.offsetHeight,above=ly<py;
   const tx=clamp(cx+lx*sx,pw/2+9,w-pw/2-9);
   let ty=clamp(cy+ly*sy,head+ph/2+7,bottom-ph/2-5);
   if(above&&ty>y-18)ty=y-21;
   if(!phone&&w<850&&above&&p.id==='about')ty=Math.max(head+27,ty);
   rows.push({p,el,x,y,X,Y,tx,ty,above,pw,ph,width:bw*sx,height:bh*sy,bw:bubble.offsetWidth,bh:bubble.offsetHeight});
 }
 if(phone){
   const occupied=Math.max(...rows.map(r=>r.ty+r.ph/2))+11;
   peek.style.setProperty('--peek-space',Math.floor(h-occupied)+'px');
 }
 for(const row of rows){
   const {p,el,x,y,X,Y,tx,ty,width,height}=row;
   const box=!phone&&row.bw?previewPosition(row,rows,w,head,bottom):null;
   outline(el,p,phone);
   el.style.left=X+'px';el.style.top=Y+'px';el.style.width=width+'px';el.style.height=height+'px';
   el.dataset.edge=box?.edge||'none';
   // Extend the active hit area only across the space between the pin and
   // the preview. A displaced preview should never blanket the tower.
   const bridge=box?Math.abs(box.x-tx)-(row.pw+row.bw)/2:0;
   el.style.setProperty('--bridge',Math.max(16,bridge+3)+'px');
   const vals={x:x-X,y:y-Y,lx:tx-X,ly:ty-Y,bx:(box?.x??tx)-X,by:(box?.y??ty)-Y};
   for(const [k,v] of Object.entries(vals))el.style.setProperty('--'+k,v+'px');
   const line=el.querySelector('.leader line');
   for(const [key,value] of Object.entries({x1:x-X,y1:y-Y,x2:tx-X,y2:ty-Y}))line.setAttribute(key,value);
 }
 group.setAttribute('data-fitted','');
}
// Sample the idle browser once, without drawing anything. A stable 30 Hz
// browser clock is not a reason to soften the art on an otherwise idle GPU.
// Stop immediately if a flight starts. No idle animation loop remains.
let warmup,baseline=1000/60,probe=0;
function measurePacing(){
 cancelAnimationFrame(probe);
 if(document.hidden||!moving||raf)return;
 let prior=0;
 const gaps=[];
 function sample(now){
   if(document.hidden||!moving||raf)return;
   if(prior&&now>prior)gaps.push(now-prior);
   prior=now;
   if(gaps.length<10){probe=requestAnimationFrame(sample);return}
   gaps.sort((x,y)=>x-y);
   baseline=clamp(gaps[2],1000/60,1000/30);
 }
 probe=requestAnimationFrame(sample);
}
function shouldDownscale(windowMs,period){
 const late=Math.max(23,1.36*period);
 return windowMs.filter(x=>x>late).length>=5;
}
// Display the coast as soon as its textures are ready. Bring in one
// background at a time, without drawing a hidden full-size tour.
let warming=0;
function waitForCamera(){
 const deadline=performance.now()+1800;
 // One short-lived poll per pending request, cancelled by the caller's
 // generation check. No blocking compile-status queries while loading.
 return new Promise((resolve,reject)=>{
   const check=()=>{
     if(!pendingCamera||!moving||dead||pendingCamera.ready())resolve();
     else if(performance.now()>deadline)reject(new Error('Graphics warm-up timed out'));
     else requestAnimationFrame(check);
   };
   check();
 });
}
function scheduleCamera(){
 clearTimeout(warmup);
 const pair=images,generation=++warming;
 const available=()=>generation===warming&&pair===images&&current==='home'&&
   moving&&!dead&&!document.hidden&&!raf&&!route;

 warmup=setTimeout(async()=>{
   if(!available())return;
   try{
     await Promise.all([...pair.map(i=>stageArt(i).promise),waitForCamera()]);
     // Give the map and controls their first visible paint before texture
     // upload. A visitor who clicks immediately takes priority.
     if(!available())return;
     if(!camera)await new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)));
     if(!available()||!setupGL())return;
     camera.draw(0,layout,.12);camera.flush();
     waterReady=pair;showSea();
   }catch{return}
 },camera?160:0);
}
const trim=$('#trim');
function prepareMap(){
 const url=artPath(layout.phone?'WorldP.webp':'World.webp');
 if(coast.getAttribute('src')!==url)coast.src=url;
}
function fit(){
 let w=scene.clientWidth,h=scene.clientHeight;
 const oldWidth=layout?.w,wasCompact=layout?.monitor?.compact;
 // A photograph morph uses screen-space rectangles. Stop it on rotation.
 if(oldWidth!==w&&reveal.length)clearReveal();
 const phone=w/h<.91,change=layout?.phone!==phone;
 const mapW=phone?w:Math.max(w,1.31*h),mapH=phone?Math.max(h,w*1.31):Math.max(h,w/2.05);
 const tableW=phone?w:Math.max(w,Math.min(1.85*w,1.26*h)),tableH=phone?Math.max(h,Math.min(w*1.66,h*1.5)):Math.max(h,w/2.25);
 layout={w,h,phone,mapW,mapH,tableW,tableH};
 scene.classList.toggle('portrait',phone);scene.classList.toggle('wide',!phone);
 if(change){
   waitSea();waterReady=null;
   if(!raf)canvas.hidden=true;
   if(activeHash()==='home'||raf)prepareMap();
   if(current==='contact'||route==='contact')prepareContact();
   if(activeHash()==='home'&&!camera&&moving&&!dead&&!document.hidden&&!pendingCamera){
     try{queueCamera(canvas)}catch{pendingCamera=null}
   }
   images=[coast];
 }
 title();measureStudio();layoutOffice();layoutPavilion();
 if(current==="projects"&&!reading&&!raf){
   // A mobile address bar can change the height during a gesture.
   if(w!==oldWidth||wasCompact!==layout.monitor.compact)resetStrip();
   renderDeck();
 }
 trim.style.width=mapW+'px';trim.style.height=mapH+'px';

 position();
 if(current==='home'&&route===null)coast.style.transform='';

 if(change&&raf)finish(target);
 if(!raf&&(current==='skills'||current==='about')){settleRoom(current);return}
 if(!change&&waterReady===images&&camera){showSea()}else scheduleCamera();
}
// Only the Contact room needs the desk. Keep the letter readable on its
// own paper until that orientation's texture has actually decoded.
function prepareContact(){
 const name=layout.phone?'DeskP':'Desk';
 if(desk.dataset.art===name&&(!desk.complete||desk.naturalWidth))return;
 paper.classList.add('unbacked');
 setArt(desk,name);
 const source=desk.src;
 const reveal=()=>{if(desk.src===source&&desk.naturalWidth)paper.classList.remove('unbacked')};
 desk.decode().then(reveal).catch(()=>{if(desk.src===source)reveal()});
}
function roomImages(id){
 if(id==='contact'){prepareContact();return [coast,desk]}
 if(id==='projects')return [coast,null,$('#farwall'),$('#workroom')];
 if(id==='about')return [coast,null,$('#farwall'),null,$('#officeBack'),$('#portrait'),null,$('#vista')];
 if(id==='skills')return [coast,null,$('#farwall'),null,null,null,$('#skillWall'),$('#vista')];
 return images;
}
function prepare(){
 if(dead||!moving||pendingCamera&&!pendingCamera.ready())return false;
 if(!camera)camera=makeCamera(canvas);
 if(!camera)throw Error('WebGL unavailable');
 const ready=roomImages(route);
 if(!ready.every(i=>!i||stagedArt.get(i)?.bitmap||(i.complete&&i.naturalWidth)))return false;
 camera.prepare(ready);return true;
}
function setupGL(){
 try{return prepare()}catch(e){dead=true;console.warn(e.message);return false}
}
function exterior(p,x){
 const {w,h,mapW,mapH,phone}=layout;
 const [, , , ,bx,by,bw,bh]=phone?p.narrow:p.wide;
 const ax=((bx+bw*.5)/(phone?414:1586)-.5)*mapW,ay=((by+bh*.5)/(phone?808:992)-.5)*mapH;
 const z=phone?1.78:2.12;
 const compact=phone||w<=760;const tx=compact?0:(p.side==='left'?-.195:.195)*w,ty=compact?-.255*h:0;
 const dx=clamp(tx-ax*z,(w-mapW*z)*.5,(mapW*z-w)*.5),dy=clamp(ty-ay*z,(h-mapH*z)*.5,(mapH*z-h)*.5);
 const eased=soft(0,1,x);
 trim.style.opacity=String(soft(.14,.96,x));
 trim.style.transform=coast.style.transform='translate3d('+dx*eased+'px,'+dy*eased+'px,0) scale('+(1+(z-1)*eased)+')';
}
// Hold the office and pavilion still when at rest. Copy the final
// draw in the same frame before WebGL releases the back buffer.
let stillTicket=0;
function settleRoom(id,reuse=false){
 const gallery=id==='skills',el=gallery?pavilion:office;
 if(el.hidden||current!==id||raf)return;
 const stamp=++stillTicket;
 if(gallery)preparePavilion();else prepareOffice();
 setArt($('#farwall'),'Hall');
 const pane=$(gallery?'#still':'#officeStill');
 // A stationary room needs neither map variant nor the contact desk.
 // This lets orientation changes redraw immediately while the map decodes.
 const frames=roomImages(id);frames[0]=frames[1]=null;
 const required=frames.filter(Boolean);
 const valid=()=>stamp===stillTicket&&current===id&&!raf&&!el.hidden;
 function fallback(){
   if(valid())el.classList.remove('rendered');
 }
 function capture(useFrame){
   if(!valid())return;
   if(dead)return fallback();
   try{
     if(!useFrame){
       if(!camera)camera=makeCamera(canvas);
       if(!camera)return fallback();
       camera.prepare(frames);camera.draw(1,layout,1,el);
     }
     if(pane.width!==canvas.width||pane.height!==canvas.height){
       pane.width=canvas.width;pane.height=canvas.height;
     }
     pane.getContext('2d',{alpha:false}).drawImage(canvas,0,0);
     el.classList.add('rendered');
     if(gallery)$('#subjects').style.transform='';
   }catch(error){fallback();console.warn(error.message)}
 }
 if(required.every(im=>im.complete&&im.naturalWidth))capture(reuse);
 else Promise.all(required.map(i=>i.decode())).then(()=>capture(false)).catch(fallback);
}
function releaseStill(el,pane){
 if(!el.classList.contains('rendered'))return;
 el.classList.remove('rendered');
 pane.width=pane.height=1;
}
function finish(id,focus=true,fullFrame=false){
 cancelAnimationFrame(raf);raf=0;serial++;waitSea();
 const back=route;
 pavilion.hidden=pavilion.inert=id!=='skills';skillPanel.style.opacity='';
 if(id==='home'){skillReturn=null;choice=-1}
 if(id!=='skills')resetPavilion();
 resetStrip();clearReveal();
 office.hidden=office.inert=id!=='about';office.style.transform='';bioPanel.style.opacity='';
 if(id!=='about')personal=false;
 canvas.style.opacity='';
 for(const n of [$('#sculpture'),$('#officeScene'),$('#subjects')])n.style.transform=n.style.transformOrigin='';
 if(id!=='projects'){$('#announce').textContent='';studio.hidden=story.hidden=true;studio.style.transform='';reading=false;setBackLabel()}
 drawTrim(null,layout.phone);
 current=target=id;route=id==='home'?null:id;t=route?1:0;
 coastalAudio.follow(id,t);
 scene.classList.remove('travel');
 canvas.hidden=true;home.hidden=id!=='home';home.style.opacity='';home.inert=false;coast.style.willChange='';
 $('#inside').hidden=id==='home';card.hidden=true;paper.hidden=desk.hidden=id!=='contact';coast.hidden=id!=='home';
 if(id!=='about'&&!(back==='about'&&id==='projects'))releaseStill(office,$('#officeStill'));
 if(id!=='skills')releaseStill(pavilion,$('#still'));
 if(id==='home'){
   prepareMap();coast.style.transform='';position();
   if(moving&&!dead&&waterReady!==images)scheduleCamera();
   showSea();
   if(back&&focus){const old=$('#place-'+back);old?.focus({preventScroll:true});clearPeek()}
 }else{
   if(id==='projects'){showProjects(focus);return}
   if(id==='skills'){
      const prior=skillReturn;skillReturn=null;
      if(prior)choice=prior.selected;
      if(fullFrame&&!prior){
        // The labels are already laid out and bound for this arrival.
        if(focus)$('#skillTitle').focus({preventScroll:true});
      }else paintPavilion(focus&&!prior);
      settleRoom('skills',fullFrame);
      if(prior){
        const link=$('#subject'+choice+' .skillLink');
        pavilion.scrollTop=prior.top;
        link?.focus({preventScroll:true});
      }
      return;
   }
   if(id==='about'){paintBio(focus);settleRoom('about',fullFrame);document.title=text(place(id).name)+' · '+text(person);return}
   if(id==='contact'){prepareContact();address(focus&&moving);if(focus)play('ink')}
   else {exterior(place(id),1);detailsFor(place(id))}
   if(focus)(id==='contact'?letter:card).querySelector('h2').focus({preventScroll:true});
 }
 updateMetadata();
}
let roomChange;
function journey(id){
 if(roomChange){roomChange.finish();roomChange=null}
 if(id===target&&!raf&&current===id){if(id==='projects')showProjects(true);return}
 if(!moving){finish(id);return}
 const dest=id!=='home';
 if(!dest)prepareMap();
 if(route&&dest&&route!==id){
   const fromOffice=current==='about'&&id==='projects'&&studio.animate;
   const fromSkills=current==='skills'&&id==='projects';
   const toSkills=current==='projects'&&id==='skills'&&skillReturn;
   finish(id);
   if((fromSkills||toSkills)&&studio.animate){
     const layer=fromSkills?(reading?story:studio):pavilion;
     const fade=layer.animate([{opacity:.06},{opacity:1}],{duration:395,easing:'ease-in-out'});
     roomChange=fade;fade.onfinish=()=>{if(roomChange===fade)roomChange=null};
   }
   if(fromOffice){
     office.hidden=false;office.inert=true;
     const fade=studio.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-in-out'});
     roomChange=fade;
     fade.onfinish=()=>{if(current!=='about'&&route!=='about'){office.hidden=true;releaseStill(office,$('#officeStill'))}if(fade===roomChange)roomChange=null};
   }
   return;
 }
 const via=dest?id:route;
 if(!via){finish('home');return}
 const seq=++serial;
 target=id;route=via;waitSea();
 const project=route==='projects';
 const about=route==='about';
 const skills=route==='skills';
 const throughGlass=route==='contact'||project||about||skills;
 if(skills||about)setArt($('#farwall'),'Hall');
 if(skills){
   choice=-1;
   paintPavilion();pavilion.inert=true;pavilion.hidden=dest&&t===0;pavilion.scrollTop=0;
 }
 drawTrim(throughGlass?null:place(route),layout.phone);
 if(about){
   paintBio();office.inert=true;office.hidden=dest&&t===0;office.scrollTop=0;
 }
 if(project){
   resetStrip();clearReveal();reading=false;story.hidden=true;studio.hidden=dest&&t===0;studio.inert=true;studio.setAttribute('aria-hidden','true');setBackLabel();paintCatalog();
   measureStudio();screenUI.scrollTop=0;
 }
 cancelAnimationFrame(raf);raf=0;
 if(throughGlass&&!dead){
   const pending=roomImages(route).filter(Boolean).map(stageArt).filter(x=>!x.ready);
   if(pending.length||pendingCamera&&!pendingCamera.ready()){
     const pin=dest&&current==='home'?$('#place-'+id):null;
     pin?.classList.add('arriving');
     const giveUp=setTimeout(()=>{
       pin?.classList.remove('arriving');
       if(seq===serial)finish(id);
     },1100);
     Promise.all([waitForCamera(),...pending.map(x=>x.promise)]).finally(()=>clearTimeout(giveUp)).then(()=>{
       pin?.classList.remove('arriving');
       if(seq===serial)journey(id);
     }).catch(()=>{
       pin?.classList.remove('arriving');
       if(seq===serial)finish(id);
     });
     return;
   }
 }
 if(throughGlass&&!setupGL()){finish(id);return}
 let from=t;
 const duration=(project?2650:about?2700:skills?2550:2100)*Math.abs(+dest-from);
 if(duration<25){finish(id);return}
 scene.classList.add('travel');home.inert=true;home.hidden=false;position();home.style.opacity=String(1-soft(0,.095,t));$('#inside').hidden=false;
 paper.hidden=card.hidden=true;
 if(!throughGlass){coast.hidden=false;coast.style.willChange='transform'}
 start=last=0;samples=[];scale=1;
 function frame(now){
   if(serial!==seq)return;
   // A queued frame can carry a timestamp from before GPU setup. Start
   // movement at the first actual draw, keeping raw frame intervals for QA.
   if(!start)start=Math.max(now,performance.now());
   if(last){
     samples.push(now-last);
     // A single delayed callback should never soften an entire flight.
     // Reduce fill only if several successive frames are late.
     if(throughGlass&&samples.length%16===0&&scale>.77&&now-start<duration*.76){
       const recent=samples.slice(-16);
       // If a power-saving cap lifts, respond at the faster cadence.
       if(recent.filter(x=>x<21).length>=6)baseline=1000/60;
       if(shouldDownscale(recent,baseline))scale*=.87;
     }
   }
   last=now;
   const q=clamp((now-start)/duration,0,1);
   t=from+(+dest-from)*q;
   coastalAudio.follow(via,t);
   if(throughGlass){
     if(project&&studio.hidden)studio.hidden=false;
     if(about&&office.hidden)office.hidden=false;
     if(skills&&pavilion.hidden){pavilion.hidden=false;placeSkills()}
     const water=t<.175&&seaAllowed()?{time:waterTick(now),energy:waterPower()}:null;
     camera.draw(t,layout,scale,project?studio:about?office:skills?pavilion:null,water);
     if(about)canvas.style.opacity='1';
     if(skills){canvas.style.opacity='1';scene.style.setProperty('--skills-shade',soft(.715,.979,t))}
     if(project)canvas.style.opacity=String(1-soft(.895,.998,t));
     canvas.hidden=false;desk.hidden=coast.hidden=true;
   }
   else exterior(place(via),t);
   home.style.opacity=String(1-soft(0,.095,t));
   if(q<1)raf=requestAnimationFrame(frame);
   else finish(id,true,(skills||about)&&dest&&scale===1);
 }
 raf=requestAnimationFrame(frame);
}
// Keep the number of entries to the map when a menu shortcut replaces an overview.
// Browser Back still returns one step, while World always exits the whole visit.
function visitState(extra=0){
 const prev=history.state;
 return prev?.viaMap?{viaMap:true,depth:(prev.depth||1)+extra}:{viaMap:false};
}
function go(id,push=true){
 if(dialog.open)dialog.close();clearPeek();soundStop();
 if(turning){clearTimeout(newPage);turning=false}
 paper.classList.remove('turn');
 if(!place(id))id='home';
 if(push&&reading&&id!=='projects'){
   if(history.state?.fromSkill&&id==='skills'){history.back();return}
   if(history.state?.fromSkill)skillReturn=null;
 }
 if(push&&activeHash()!==id){
   if(history.state?.quickReturn){
     const {quickReturn,...rest}=history.state;history.replaceState(rest,'');
   }
   const visit=visitState();
   if(id==='home'&&visit.viaMap&&history.length>visit.depth){history.go(-visit.depth);return}
   const pushRoom=id!=='home'&&activeHash()==='home';
   const next=id==='home'?null:pushRoom?{viaMap:true,depth:1}:visit;
   if(!navigateTo(id,next,!pushRoom))return;
 }
 journey(id);
}
function openPanel(which){
 const menu=which==='menu';
 $('#panelTitle').textContent=menu?T('Menu','القائمة'):T('Quick View','عرض سريع');
 let html;
 if(menu){
   html='<div class="choices">'+(target!=='home'?'<button data-go="home">'+T('World','العالم')+'</button>':'')+places.map(p=>'<button data-go="'+p.id+'">'+text(p.name)+'</button>').join('')+
   '<button data-open="quick">'+T('Quick View','عرض سريع')+ico('grid')+'</button></div>'+$('footer .prefs').outerHTML+volumeRow()+seaControls();
 }else {
   html='<div class="bio"><img alt="'+text(person)+'" src="'+artPath('portrait.webp')+'"><div><h3>'+text(person)+'</h3><p>'+text(places[0].short)+'</p></div></div><p>'+text(places[0].end)+'</p><div class="actions">'+mail()+external('GitHub',social.GitHub)+external('LinkedIn',social.LinkedIn)+'</div>'+
    [places[1],places[2]].map(p=>'<h3>'+text(p.name)+'</h3>'+itemList(p)).join('')+'<h3>'+text(places[3].name)+'</h3><a dir="ltr" href="mailto:'+contactMail+'">'+contactMail+'</a>';
 }
 $('#panelBody').innerHTML=html;preferences();
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;$('[data-close]').focus({preventScroll:true});
}
dialog.addEventListener('input',e=>{
 if(e.target.matches('#coastLevel input')){
    coastalAudio.setAmount(+e.target.value);
    write('coastLevel',String(coastalAudio.amount));
    $('#coastLevel output').textContent=coastalAudio.amount+'%';
 }
});
scene.addEventListener('click',async e=>{
 const b=e.target.closest('button');
 if(!b){if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}else if(!e.target.closest('#mobilePeek'))clearPeek();return}
 const d=b.dataset;
 if(d.go==='home'&&reading&&b.closest('#inside'))returnCatalog();
 else if(d.go==='projects'&&reading){
   if(dialog.open)dialog.close();
   if(history.state?.fromSkill||history.state?.fromQuick){skillReturn=null;if(navigateTo('projects',visitState(),true))showProjects(true)}
   else returnCatalog();
 }
 else if(d.go)go(d.go);
 if(d.project)quickProject(d.project);
 if('lang' in d)language();
 if(d.open){if(raf||target!==current)finish(target,false);openPanel(d.open)}
 if('close' in d)dialog.close();
 if('dismiss' in d)clearPeek(true);
 if('copy' in d){
   try{await navigator.clipboard.writeText(contactMail);speak(T('Email copied','نُسخ البريد الإلكتروني'))}
   catch{const range=document.createRange();range.selectNodeContents($('.mailrow a'));getSelection().removeAllRanges();getSelection().addRange(range);speak(T('Email selected. Use Copy.','تم تحديد البريد. اختر نسخ.'))}
 }
 if(d.sea==='A'||d.sea==='B'){
    seaMode=d.sea;write('ocean',seaMode);preferences();
    showSea();
 }
 if(d.pref==='motion'){
   moving=!moving;write('motion',moving?'on':'off');preferences();
   if(!moving){soundStop();resetStrip();clearReveal();if(raf)finish(target,false);showSea()}else {measurePacing();scheduleCamera()}
 }
 if(d.pref==='sound'){sound=!sound;soundStop();preferences();coastalAudio.listen()}
});
dialog.addEventListener('toggle',()=>{
 if(dialog.open)clearPeek();
 else if(history.state?.quickReturn){
   const {quickReturn,...state}=history.state;
   history.replaceState(state,'');
 }
});
addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(!raf&&current==='skills'&&e.key==='Escape'&&(choice>=0||hovered>=0)){
   e.preventDefault();closeSkill(!!e.target.closest('.useCase'));return;
 }
 if(!raf&&current==='projects'){
   if(reading&&e.key==='Escape'){e.preventDefault();returnCatalog();return}
   if(reading&&!e.shiftKey&&!e.repeat&&['ArrowLeft','ArrowRight'].includes(e.key)){
     e.preventDefault();openProject(e.key===T('ArrowRight','ArrowLeft')?1:-1);return;
   }
   if(!reading&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
     e.preventDefault();
     if(e.key==='Home'||e.key==='End')jumpTo(e.key==='Home'?0:exhibits.length-1);
     else changeSlide(e.key===T('ArrowRight','ArrowLeft')?1:-1);
     return;
   }
 }
 if(e.key==='Escape'){
   if(!peek.hidden){clearPeek(true);return}
   if(target!=='home'||raf){if(target==='home')finish('home');else go('home')}
   else clearPeek();
 }else if(e.key.startsWith('Arrow')&&current==='home'&&!raf){
   const index=places.findIndex(p=>p.id===document.activeElement?.dataset?.place);
   if(index<0&&document.activeElement!==document.body)return;
   e.preventDefault();
   const prev=e.key==='ArrowUp'||e.key===T('ArrowLeft','ArrowRight');
   const next=index<0?0:(index+places.length+(prev?-1:1))%places.length;
   if(!peek.hidden)clearPeek();
   $('#place-'+places[next].id).focus({preventScroll:true});
 }
});
// Persist an expanded Quick View only on its source entry. Neighbors
// share one history entry and never force a trip through the map.
function quickProject(slug){
 if(!dialog.open||!exhibits.some(p=>p.slug===slug))return;
 const quick={slug,top:dialog.scrollTop,open:$$('#panelBody details').map(d=>d.open),choice,personal};
 const state=activeHash()==='home'?{viaMap:true,depth:1}:visitState(1);
 history.replaceState({...history.state,quickReturn:quick},'');
 if(!navigateTo('projects/'+slug,{...state,fromQuick:true}))return;
 dialog.close();clearPeek();soundStop();
 finish('projects',true);
}
function restoreRoute(){
 normalizeRoute();
 const id=activeHash(),idx=projectHash(),saved=history.state?.quickReturn;
 if(saved){
   if(dialog.open&&dialog.querySelector('[data-project]'))return;
   if(id==='skills')choice=saved.choice;
   if(id==='about')personal=saved.personal;
   finish(id,false);
   const trigger=id==='home'?$('.quick'):$('#inside [data-open=menu]');
   trigger?.focus({preventScroll:true});
   openPanel('quick');
   $$('#panelBody details').forEach((d,i)=>d.open=!!saved.open[i]);
   const origin=$$('#panelBody [data-project]').find(b=>b.dataset.project===saved.slug);
   origin?.focus({preventScroll:true});dialog.scrollTop=saved.top;
   return;
 }
 if(history.state?.fromQuick&&id==='projects'){
   if(dialog.open)dialog.close();
   if(!reading||idx!==slide)finish(id,true);
   return;
 }
 if(id===target&&id===current){
   if(id!=='projects'||(idx===-1&&!reading)||(reading&&idx===slide))return;
 }
 if(raf&&id===target)return;
 go(id,false);
}
addEventListener('popstate',restoreRoute);
addEventListener('hashchange',restoreRoute);
addEventListener('resize',fit);
touchFirst.addEventListener?.('change',title);
document.addEventListener('visibilitychange',()=>{coastalAudio.listen();if(document.hidden){soundStop();waitSea();if(raf)finish(target,false)}else {
  measurePacing();
  if(!route&&moving){if(waterReady===images)showSea();else scheduleCamera()}
 }});
media.addEventListener('change',e=>{if(e.matches){moving=false;preferences();soundStop();resetStrip();clearReveal();if(raf)finish(target,false);showSea()}});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();dead=true;pendingCamera=null;waitSea();waterReady=null;if(raf)finish(target,false);canvas.hidden=true});
canvas.addEventListener('webglcontextrestored',()=>{camera=null;dead=false;seaUnavailable=false;if(current==='skills'||current==='about')settleRoom(current);else scheduleCamera()});
$('#moreBio').onclick=bioToggle;
normalizeRoute();
scene.hidden=false;
bindCatalog();fit();translate();finish(activeHash(),false);measurePacing();
document.getElementById('reader').hidden=true;
scene.inert=false;
document.documentElement.classList.add('interactive');
document.fonts.ready.then(position);
document.fonts.addEventListener?.('loadingdone',position);

})();
