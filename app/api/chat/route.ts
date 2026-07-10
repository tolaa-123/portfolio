import { NextRequest, NextResponse } from 'next/server'

type Language = 'en' | 'am' | 'om'

export async function POST(request: NextRequest) {
  let userMessage = ''
  let language: Language = 'en'
  
  try {
    const body = await request.json()
    userMessage = body.message || ''
    language = body.language || 'en'

    if (!userMessage.trim()) {
      return NextResponse.json({
        message: getDefaultResponse(language)
      })
    }

    const response = getFallbackResponse(userMessage, language)
    
    return NextResponse.json({ 
      message: response 
    })

  } catch (error) {
    console.error('Chat API error:', error)
    
    return NextResponse.json({
      message: getDefaultResponse(language)
    })
  }
}

function getDefaultResponse(language: Language): string {
  const responses = {
    en: 'Hi! I\'m Dereje\'s AI assistant. I can help you learn about:\n\n📚 Education & Certifications\n💻 Technical Skills & Stack\n🚀 Projects & Portfolio\n💼 Work Experience\n📞 Contact Information\n🛠️ Services Offered\n\nWhat would you like to know?',
    am: 'ሰላም! እኔ የደረጀ AI ረዳት ነኝ። ስለሚከተሉት ነገሮች ልረዳዎ እችላለሁ:\n\n📚 ትምህርት እና የምስክር ወረቀቶች\n💻 ቴክኒካል ክህሎቶች\n🚀 ፕሮጀክቶች\n💼 የስራ ልምድ\n📞 የመገናኛ መረጃ\n🛠️ አገልግሎቶች\n\nምን ማወቅ ይፈልጋሉ?',
    om: 'Akkam! Ani gargaaraa AI Dereje ti. Waa\'ee:\n\n📚 Barnoota & Ragaalee\n💻 Dandeettii Tekinooloojii\n🚀 Pirojektoota\n💼 Muuxannoo Hojii\n📞 Odeeffannoo Quunnamtii\n🛠️ Tajaajiloota\n\nMaal beekuu barbaadda?'
  }
  return responses[language]
}

function getFallbackResponse(message: string, language: Language): string {
  const lowerMessage = message.toLowerCase()

  // Education queries
  if (lowerMessage.includes('education') || lowerMessage.includes('university') || 
      lowerMessage.includes('study') || lowerMessage.includes('learn') || 
      lowerMessage.includes('degree') || lowerMessage.includes('gpa') ||
      lowerMessage.includes('ትምህርት') || lowerMessage.includes('ዩኒቨርሲቲ') || 
      lowerMessage.includes('የት') || lowerMessage.includes('ተማረ') ||
      lowerMessage.includes('barnoota') || lowerMessage.includes('yunivarsiitii') ||
      lowerMessage.includes('eessa') || lowerMessage.includes('barate')) {
    
    const responses = {
      en: 'Dereje graduated from Jimma University (2022-2026) with a Bachelor of Science in Computer Science and an impressive GPA of 3.54/4.00. He also completed Coursera E-Learning courses and earned a Udacity Software Development Certificate in Full Stack Development.',
      am: 'ደረጀ ከጅማ ዩኒቨርሲቲ (2022-2026) በኮምፒውተር ሳይንስ የመጀመሪያ ዲግሪ ያገኘ ሲሆን 3.54/4.00 አስደናቂ GPA አለው። እንዲሁም የCousera ኢ-ለርኒንግ ኮርሶችን ጨርሷል እና በFull Stack Development የUdacity የሶፍትዌር ልማት ሰርተፊኬት አግኝቷል።',
      om: 'Dereje Yunivarsiitii Jimmaa (2022-2026) irraa Bachelor of Science Computer Science-tti qoratee GPA 3.54/4.00 argateera. Akkasumas koorsii E-Learning Coursera xumuree fi ragaa Udacity Software Development Full Stack Development-tti argateera.'
    }
    return responses[language]
  }

  // Skills queries
  if (lowerMessage.includes('skill') || lowerMessage.includes('technolog') || 
      lowerMessage.includes('stack') || lowerMessage.includes('framework') ||
      lowerMessage.includes('ክህሎት') || lowerMessage.includes('ቴክኖሎጂ') ||
      lowerMessage.includes('dandeettii') || lowerMessage.includes('teknooloojii')) {
    
    const responses = {
      en: 'Dereje has expertise in:\n\n🎨 Frontend: React.js (95%), Next.js (90%), Vue.js (85%), TypeScript (92%), HTML5 (98%), CSS3 (95%), Tailwind CSS (95%)\n\n⚙️ Backend: Node.js (88%), Laravel (85%), Express.js\n\n🗄️ Databases: MongoDB (88%), PostgreSQL (82%), MySQL (85%)\n\n💻 Languages: JavaScript, TypeScript, PHP, Python, Java, C++\n\nCheck out the Skills section for more!',
      am: 'ደረጀ በሚከተሉት ቴክኖሎጂዎች ውስጥ ልዩ ችሎታ አለው:\n\n🎨 Frontend: React.js (95%), Next.js (90%), Vue.js (85%), TypeScript (92%), HTML5 (98%), CSS3 (95%), Tailwind CSS (95%)\n\n⚙️ Backend: Node.js (88%), Laravel (85%), Express.js\n\n🗄️ Databases: MongoDB (88%), PostgreSQL (82%), MySQL (85%)\n\n💻 ቋንቋዎች: JavaScript, TypeScript, PHP, Python, Java, C++\n\nበክህሎት ክፍል ውስጥ ተጨማሪ ይመልከቱ!',
      om: 'Dereje teknooloojii armaan gadii keessatti ogummaa qaba:\n\n🎨 Frontend: React.js (95%), Next.js (90%), Vue.js (85%), TypeScript (92%), HTML5 (98%), CSS3 (95%), Tailwind CSS (95%)\n\n⚙️ Backend: Node.js (88%), Laravel (85%), Express.js\n\n🗄️ Kuusaa Deetaa: MongoDB (88%), PostgreSQL (82%), MySQL (85%)\n\n💻 Afaanota: JavaScript, TypeScript, PHP, Python, Java, C++\n\nKutaa Dandeettii keessatti dabalata ilaali!'
    }
    return responses[language]
  }

  // Projects queries
  if (lowerMessage.includes('project') || lowerMessage.includes('work') || 
      lowerMessage.includes('built') || lowerMessage.includes('portfolio') ||
      lowerMessage.includes('ፕሮጀክት') || lowerMessage.includes('ስራ') ||
      lowerMessage.includes('pirojektii') || lowerMessage.includes('hojii')) {
    
    const responses = {
      en: 'Dereje has built impressive projects:\n\n1️⃣ ATM Simulation App - Multi-language banking interface\n2️⃣ Med-Connect - Healthcare SaaS platform (Next.js, PostgreSQL)\n3️⃣ FurnitureERP - Enterprise system with 15K+ lines of code\n4️⃣ Telegram Download Bot - Python automation tool\n5️⃣ Portfolio Website - Built with Next.js 15 & TypeScript\n\nVisit the Projects section to explore each one with GitHub links!',
      am: 'ደረጀ አስደናቂ ፕሮጀክቶችን ገንብቷል:\n\n1️⃣ ATM ማስመሰያ መተግበሪያ - ባለብዙ ቋንቋ የባንክ በይነገጽ\n2️⃣ Med-Connect - የጤና አጠባበቅ SaaS መድረክ (Next.js, PostgreSQL)\n3️⃣ FurnitureERP - ከ15ሺ+ የኮድ መስመሮች ጋር ድርጅታዊ ስርዓት\n4️⃣ Telegram Download Bot - Python ራስ-ሰር መሳሪያ\n5️⃣ የፖርትፎሊዮ ድረ-ገጽ - በNext.js 15 እና TypeScript የተሰራ\n\nበፕሮጀክት ክፍል ውስጥ እያንዳንዳቸውን ከGitHub አገናኞች ጋር ይመልከቱ!',
      om: 'Dereje pirojektoota ajaa\'iba qabu ijaaree jira:\n\n1️⃣ ATM Simulation App - Interfeesii baankii afaan hedduu qabu\n2️⃣ Med-Connect - Waltajjii SaaS fayyaa (Next.js, PostgreSQL)\n3️⃣ FurnitureERP - Sirna dhaabbataa sarara koodii 15K+ qabu\n4️⃣ Telegram Download Bot - Meeshaa ofumaan Python\n5️⃣ Marsariitii Portfolio - Next.js 15 fi TypeScript waliin ijaarame\n\nKutaa Pirojektii keessatti tokkoo tokkoo isaanii hidhaa GitHub waliin ilaali!'
    }
    return responses[language]
  }

  // Experience queries
  if (lowerMessage.includes('experience') || lowerMessage.includes('internship') || 
      lowerMessage.includes('job') || lowerMessage.includes('ewunet') ||
      lowerMessage.includes('ልምድ') || lowerMessage.includes('ስራ') ||
      lowerMessage.includes('muuxannoo') || lowerMessage.includes('hojii')) {
    
    const responses = {
      en: 'Dereje completed a Software Development Internship at Ewunet Communication PLC (June-September 2025). He worked in a team of 5 developers, built applications using Vue.js and Laravel, designed MySQL databases, and developed a comprehensive Project Management System. Check the Experience section for full details!',
      am: 'ደረጀ በEwunet Communication PLC (ሰኔ-መስከረም 2025) የሶፍትዌር ልማት ልምምድ አጠናቋል። በ5 ደቨሎፐሮች ቡድን ውስጥ ሰርቷል፣ Vue.js እና Laravel በመጠቀም መተግበሪያዎችን ገንብቷል፣ MySQL ዳታቤዞችን ቀርጾአል፣ እና አጠቃላይ የፕሮጀክት አስተዳደር ስርዓት አዘጋጅቷል። ሙሉ ዝርዝሮችን በልምድ ክፍል ይመልከቱ!',
      om: 'Dereje Ewunet Communication PLC (Waxabajjii-Fulbaana 2025) keessatti Internship Software Development xumuree jira. Garee qopheessitoota 5 waliin hojjeteera, aplikeeshinoota Vue.js fi Laravel fayyadamuun ijaaree, kuusaa deetaa MySQL dizaayinii godheera, akkasumas Sirna Bulchiinsa Pirojektii bal\'aa qopheessuu badhaadhaa hojjeteera. Bal\'inaan Kutaa Muuxannoo keessatti ilaali!'
    }
    return responses[language]
  }

  // Contact queries
  if (lowerMessage.includes('contact') || lowerMessage.includes('email') || 
      lowerMessage.includes('reach') || lowerMessage.includes('hire') || 
      lowerMessage.includes('phone') ||
      lowerMessage.includes('ይገናኙ') || lowerMessage.includes('ኢሜይል') || 
      lowerMessage.includes('ስልክ') ||
      lowerMessage.includes('quunnamtii') || lowerMessage.includes('iimeelii') ||
      lowerMessage.includes('bilbila')) {
    
    const responses = {
      en: 'You can contact Dereje:\n\n📧 Email: derejeayele292@gmail.com\n📱 Phone: +251 943 778 192\n💼 LinkedIn: linkedin.com/in/derejeayele\n👨‍💻 GitHub: github.com/tolaa-123\n💬 Telegram: @der_292\n\nOr use the contact form on this website - he responds quickly!',
      am: 'ደረጀን ማግኘት ይችላሉ:\n\n📧 ኢሜይል: derejeayele292@gmail.com\n📱 ስልክ: +251 943 778 192\n💼 LinkedIn: linkedin.com/in/derejeayele\n👨‍💻 GitHub: github.com/tolaa-123\n💬 Telegram: @der_292\n\nወይም በዚህ ድረ-ገጽ ላይ ያለውን የመገናኛ ቅጽ ይጠቀሙ - በፍጥነት ምላሽ ይሰጣል!',
      om: 'Dereje quunnamuu dandeessa:\n\n📧 Iimeelii: derejeayele292@gmail.com\n📱 Bilbila: +251 943 778 192\n💼 LinkedIn: linkedin.com/in/derejeayele\n👨‍💻 GitHub: github.com/tolaa-123\n💬 Telegram: @der_292\n\nYookaan unka quunnamtii marsariitii kanaa fayyadami - saffisaan deebii kenna!'
    }
    return responses[language]
  }

  // Services queries
  if (lowerMessage.includes('service') || lowerMessage.includes('offer') || 
      lowerMessage.includes('do') || lowerMessage.includes('help') ||
      lowerMessage.includes('አገልግሎት') || lowerMessage.includes('ይሰጣል') ||
      lowerMessage.includes('tajaajila') || lowerMessage.includes('kenna')) {
    
    const responses = {
      en: 'Dereje offers professional services in:\n\n✅ Full Stack Web Development\n✅ Frontend Development (React, Next.js, Vue.js)\n✅ Backend Development (Node.js, Laravel)\n✅ Database Design & Optimization\n✅ REST API Development\n✅ Software Architecture & System Design\n✅ Mobile App Development\n✅ UI/UX Design\n✅ Technical Consulting\n\nReach out via the Contact section to discuss your project!',
      am: 'ደረጀ በሚከተሉት የባለሙያ አገልግሎቶች ይሰጣል:\n\n✅ Full Stack ድር ልማት\n✅ Frontend ልማት (React, Next.js, Vue.js)\n✅ Backend ልማት (Node.js, Laravel)\n✅ የዳታቤዝ ዲዛይን እና ማሻሻያ\n✅ REST API ልማት\n✅ የሶፍትዌር አርክቴክቸር እና ስርዓት ዲዛይን\n✅ የሞባይል መተግበሪያ ልማት\n✅ UI/UX ዲዛይን\n✅ ቴክኒካል አማካሪነት\n\nፕሮጀክትዎን ለመወያየት በመገናኛ ክፍል ያግኙት!',
      om: 'Dereje tajaajiloota ogeessummaa armaan gadii kenna:\n\n✅ Misooma Weebsaayitii Full Stack\n✅ Misooma Frontend (React, Next.js, Vue.js)\n✅ Misooma Backend (Node.js, Laravel)\n✅ Dizaayinii fi Fooyyeessuu Kuusaa Deetaa\n✅ Misooma REST API\n✅ Arkiteekcharii Sooftiweerii fi Dizaayinii Sirna\n✅ Misooma App Mobaayilaa\n✅ Dizaayinii UI/UX\n✅ Gorsaa Tekinikaa\n\nPirojektii kee mariyachuuf kutaa Quunnamtii keessatti argadhu!'
    }
    return responses[language]
  }

  // About queries
  if (lowerMessage.includes('about') || lowerMessage.includes('who') || 
      lowerMessage.includes('introduce') ||
      lowerMessage.includes('ስለ') || lowerMessage.includes('ማን') ||
      lowerMessage.includes('waa\'ee') || lowerMessage.includes('eenyu')) {
    
    const responses = {
      en: 'Dereje Ayele is a Full Stack Developer & Software Engineer from Ethiopia. He graduated from Jimma University with a 3.54/4.00 GPA in Computer Science. He specializes in building scalable web applications using React, Next.js, Vue.js, and Laravel. With 10+ completed projects, 20+ technologies mastered, and hands-on internship experience, he creates elegant solutions to complex problems. Explore his portfolio to see his work!',
      am: 'ደረጀ አየለ ከኢትዮጵያ የመጣ Full Stack ደቨሎፐር እና ሶፍትዌር ኢንጂነር ነው። ከጅማ ዩኒቨርሲቲ በኮምፒውተር ሳይንስ 3.54/4.00 GPA ተመርቋል። React፣ Next.js፣ Vue.js እና Laravel በመጠቀም የሚስፋፉ የድር መተግበሪያዎችን መገንባት ላይ ልዩ ችሎታ አለው። ከ10+ የተጠናቀቁ ፕሮጀክቶች፣ ከ20+ የተካኑ ቴክኖሎጂዎች፣ እና በእጅ የተገኘ የልምምድ ልምድ፣ ውስብስብ ችግሮችን ለመፍታት የተራቀቁ መፍትሄዎችን ይፈጥራል። ስራውን ለማየት ፖርትፎሊዮውን ይመልከቱ!',
      om: 'Dereje Ayele qopheessaa Full Stack fi Injinara Sooftiweerii Itoophiyaa irraa ta\'ee dha. Yunivarsiitii Jimmaa irraa Computer Science keessatti GPA 3.54/4.00 waliin qoratee baheera. React, Next.js, Vue.js fi Laravel fayyadamuun aplikeeshinoota weebii bal\'aan ijaaruu irratti ogummaa addaa qaba. Pirojektoota 10+ xumurame, teknooloojii 20+ caalmaa ta\'aniifi muuxannoo internship harkaan argame waliin, rakkoolee walxaxaa furmaata bareedaa uuma. Hojii isaa ilaaluuf portfolio isaa qoradhu!'
    }
    return responses[language]
  }

  // Achievement queries
  if (lowerMessage.includes('achievement') || lowerMessage.includes('stat') || 
      lowerMessage.includes('number') || lowerMessage.includes('accomplish') ||
      lowerMessage.includes('ስኬት') || lowerMessage.includes('ቁጥር') ||
      lowerMessage.includes('milkaa\'ina') || lowerMessage.includes('lakkoofsa')) {
    
    const responses = {
      en: 'Dereje\'s achievements:\n\n📁 10+ Projects Completed\n⚡ 20+ Technologies Mastered\n🎯 1 Programming Internship\n💻 15,000+ Lines of Code\n🔥 100+ Git Commits\n🎓 3.54/4.00 GPA\n\nThese stats reflect his dedication to continuous learning and building real-world solutions!',
      am: 'የደረጀ ስኬቶች:\n\n📁 ከ10+ የተጠናቀቁ ፕሮጀክቶች\n⚡ ከ20+ የተካኑ ቴክኖሎጂዎች\n🎯 1 የፕሮግራሚንግ ልምምድ\n💻 ከ15,000+ የኮድ መስመሮች\n🔥 ከ100+ Git Commits\n🎓 3.54/4.00 GPA\n\nእነዚህ አኃዞች ለቀጣይ ትምህርት እና ገሃዱን ዓለም መፍትሄዎችን ለመገንባት ያለውን ቁርጠኝነት ያሳያሉ!',
      om: 'Milkaa\'inoota Dereje:\n\n📁 Pirojektoota 10+ Xumurame\n⚡ Teknooloojii 20+ Caalmaa Ta\'e\n🎯 Internship Sagantaa 1\n💻 Sarara Koodii 15,000+\n🔥 Commits Git 100+\n🎓 GPA 3.54/4.00\n\nLakkoofsoonni kun kutannoo isaa barnoota itti fufiinsaa fi furmaata addunyaa dhugaa ijaaruu agarsiisu!'
    }
    return responses[language]
  }

  // Default response
  return getDefaultResponse(language)
}
