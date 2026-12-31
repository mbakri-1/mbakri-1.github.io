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
