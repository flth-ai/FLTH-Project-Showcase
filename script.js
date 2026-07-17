/* ============================================================
   FLTH deck — interactions & animations
   ============================================================ */

/* ---------- translations dictionary (AR default content already in HTML) ---------- */
const FLTH_I18N = {
  "meta.title": { ar:"FLTH — From Learning To Hiring", en:"FLTH — From Learning To Hiring" },
  "ui.scrollHint": { ar:"اسحب للأسفل", en:"Scroll down" },
  "ui.zoomHint": { ar:"اضغط للتكبير", en:"Click to enlarge" },

  "cover.eyebrow": { ar:"مشروع تخرج · 2026 – 2027", en:"Graduation Project · 2026 – 2027" },
  "cover.tagline": { ar:'From <em>Learning</em> To <em>Hiring</em>', en:'From <em>Learning</em> To <em>Hiring</em>' },
  "cover.desc": { ar:"منصّة توظيف مبنيّة على الذكاء الاصطناعي، بتحوّل رحلة التوظيف من مجرد سيرة ذاتية إلى مهارة مُثبَتة.", en:"An AI-powered career development platform that turns the hiring journey from a written résumé into a verified skill." },
  "cover.metaFacultyLabel": { ar:"الكلية", en:"Faculty" },
  "cover.metaFacultyVal": { ar:"كلية الحاسبات والمعلومات — جامعة النهضة", en:"Faculty of Computers and Information — Nahda University" },
  "cover.metaDeptLabel": { ar:"القسم", en:"Department" },
  "cover.metaDeptVal": { ar:"علوم الحاسب", en:"Computer Science" },
  "cover.metaVerLabel": { ar:"النسخة", en:"Version" },

  "intro.tag": { ar:"01 · المقدمة", en:"01 · Introduction" },
  "intro.h2": { ar:'إيه هي <span class="grad">FLTH؟</span>', en:'What is <span class="grad">FLTH?</span>' },
  "intro.lead": { ar:'FLTH مش مجرد موقع وظائف تاني. هي منصّة بترافق الطالب من لحظة ما يكتشف نقاط ضعفه، لحد ما يوصل لوظيفة، مرورًا بالتعلّم والتطبيق العملي والتقييم الفني الموثّق. بنحوّل التوظيف من "اقرا السيرة الذاتية" إلى "شوف المهارة الحقيقية".',
    en:'FLTH is not just another job board. It guides the student from the moment they discover a skill gap all the way to a job offer — through learning, practical projects, and verified technical assessment. We turn hiring from "read the résumé" into "see the real skill".' },
  "intro.visionTitle": { ar:"الرؤية", en:"Vision" },
  "intro.visionText": { ar:"نكون المنصّة الرائدة اللي بتربط التعليم والمهارة العملية والتوظيف في منظومة ذكية واحدة.", en:"To become the leading AI-powered platform that connects education, practical skills, and hiring in one intelligent ecosystem." },
  "intro.missionTitle": { ar:"الرسالة", en:"Mission" },
  "intro.missionText": { ar:"تمكين الطلاب بمسارات تعلّم مخصّصة وتقييمات موثوقة، وتمكين الشركات من التوظيف بناءً على المهارة الحقيقية.", en:"To empower students with personalized learning paths and verified assessments, and enable companies to hire based on real, demonstrated skills." },
  "intro.studentTitle": { ar:"مشاكل الطالب", en:"Problems for Students" },
  "intro.s1": { ar:"مش عارف الشركات محتاجة إيه بالظبط", en:"Don't know exactly which skills companies require" },
  "intro.s2": { ar:"بيقدّم لمئات الوظائف بمعدل قبول ضعيف", en:"Apply to hundreds of jobs with very low acceptance rates" },
  "intro.s3": { ar:"سيرته الذاتية بترفض قبل ما يثبت قدرته", en:"CVs are rejected before demonstrating real ability" },
  "intro.s4": { ar:"محتاج خبرة عملية بيصعب يوصلها", en:"Struggle to gain practical, hands-on experience" },
  "intro.companyTitle": { ar:"مشاكل الشركة", en:"Problems for Companies" },
  "intro.c1": { ar:"آلاف السير الذاتية على كل وظيفة", en:"Thousands of CVs received per position" },
  "intro.c2": { ar:"فرز المتقدّمين بياخد وقت كبير", en:"Manual screening consumes significant time" },
  "intro.c3": { ar:"سيرة ذاتية قوية مش دايمًا بتعكس مهارة حقيقية", en:"A strong-looking CV doesn't always reflect real skill" },
  "intro.c4": { ar:"المقابلات الفنية بتستهلك موارد كتير", en:"Technical interviews consume considerable resources" },

  "problem.tag": { ar:"02 · المشكلة", en:"02 · The Problem" },
  "problem.h2": { ar:'عملية التوظيف <span class="grad">مكسورة</span>', en:'The hiring process is <span class="grad">broken</span>' },
  "problem.f1": { ar:"طالب", en:"Student" },
  "problem.f2": { ar:"إنشاء CV", en:"Create CV" },
  "problem.f3": { ar:"تقديم لـ 100 وظيفة", en:"Apply to 100 jobs" },
  "problem.f4": { ar:"مراجعة الـ HR", en:"HR reviews CV" },
  "problem.f5": { ar:"رفض", en:"Rejected" },
  "problem.x1": { ar:"✕ لا يوجد إثبات مهارة حقيقي", en:"✕ No proof of actual skill" },
  "problem.x2": { ar:"✕ لا يوجد مسار تعلّم مخصّص", en:"✕ No personalized learning path" },
  "problem.x3": { ar:"✕ الـ HR بيضيّع ساعات في مراجعة السير", en:"✕ HR spends hours reviewing CVs" },
  "problem.x4": { ar:"✕ الطالب مش عارف الناقص عنده إيه", en:"✕ Students don't know what they're missing" },
  "problem.x5": { ar:"✕ الشركات بتكتشف المستوى في المقابلة بس", en:"✕ Companies discover skill level only at interview" },
  "problem.storyLabel": { ar:"مثال واقعي", en:"Real World Example" },
  "problem.storyText": { ar:'أحمد اتخرج، اتعلّم ASP.NET وSQL، وقدّم لـ 150 وظيفة. اتُرفض في أغلبها — مش لأنه ضعيف، لكن لأن سيرته الذاتية ما قدرتش تثبت قدرته الحقيقية، ومحدش دّاله على الناقص عنده. أحمد محصلش فرصة يثبت اللي هو فاهمه فعلًا.',
    en:'Ahmed graduates, learns ASP.NET and SQL, and applies to 150 jobs. Most reject him — not because he\'s weak, but because his CV never demonstrated his real ability, and no one pointed out what he was missing. Ahmed never got the chance to prove what he can actually do.' },
  "problem.core": { ar:'المشكلة الجوهرية: قرارات التوظيف بتُبنى على <strong>سيرة ذاتية</strong> مش على <strong>مهارة موثّقة</strong>.', en:'The core problem: hiring decisions are based on a <strong>résumé</strong>, not on <strong>verified skill</strong>.' },

  "solution.tag": { ar:"03 · الحل", en:"03 · The Solution" },
  "solution.h2": { ar:'بدل ما نسأل "إيه المكتوب في الـ CV؟"<br><span class="grad">FLTH بتسأل "إنت قادر تعمل إيه؟"</span>',
    en:'Instead of asking "What\'s written on your CV?"<br><span class="grad">FLTH asks "What can you actually do?"</span>' },
  "solution.caption": { ar:"التعلّم يقود لتحليل ذكاء اصطناعي، يقود لاكتشاف الفجوة، يقود لخارطة طريق، يقود لمشاريع وتقييم فني موثّق، يقود لبورتفوليو، وأخيرًا للتوظيف.",
    en:"Learning leads to AI analysis, which leads to gap detection, a roadmap, practice projects, verified technical assessment, a portfolio — and finally, hiring." },

  "users.tag": { ar:"04 · المستخدمون", en:"04 · Target Users" },
  "users.h2": { ar:'مين هيستخدم <span class="grad">FLTH؟</span>', en:'Who uses <span class="grad">FLTH?</span>' },
  "users.t1": { ar:"طلاب وخريجون", en:"Students & Graduates" },
  "users.d1": { ar:"يرفعوا الـ CV، يكتشفوا مهاراتهم الناقصة، يتعلّموا بخارطة طريق مخصّصة، يعدّوا تقييمات فنية، ويبنوا بورتفوليو حقيقي.",
    en:"Upload a CV, discover missing skills, follow a personalized roadmap, complete technical assessments, and build a real portfolio." },
  "users.g1": { ar:"الهدف: يبقى جاهز للسوق", en:"Goal: become job-ready" },
  "users.t2": { ar:"شركات", en:"Companies" },
  "users.d2": { ar:"تنشر وظائف، تبني تقييمات فنية مخصّصة، تراجع درجات موثّقة، تقارن المتقدّمين، وتجدول المقابلات.",
    en:"Post jobs, build custom technical assessments, review verified scores, compare candidates, and schedule interviews." },
  "users.g2": { ar:"الهدف: توظيف أسرع وأدق", en:"Goal: hire faster and more accurately" },
  "users.t3": { ar:"جامعات", en:"Universities" },
  "users.d3": { ar:"تتابع تطوّر الطلاب الفني، تقيس جاهزيتهم لسوق العمل، وتحسّن ربط المنهج باحتياجات السوق.",
    en:"Track students' technical progress, measure their job-readiness, and improve curriculum alignment with market needs." },
  "users.g3": { ar:"الهدف: رفع نسبة توظيف الخريجين", en:"Goal: improve graduate employability" },

  "diff.tag": { ar:"05 · التميّز", en:"05 · Differentiation" },
  "diff.h2": { ar:'ليه <span class="grad">FLTH</span> مختلفة؟', en:'Why is <span class="grad">FLTH</span> different?' },
  "diff.hPlatform": { ar:"المنصّة", en:"Platform" },
  "diff.hLearning": { ar:"تعلّم", en:"Learning" },
  "diff.hAI": { ar:"تحليل AI", en:"AI Analysis" },
  "diff.hProjects": { ar:"مشاريع", en:"Projects" },
  "diff.hExam": { ar:"امتحان فني", en:"Tech Exam" },
  "diff.hHiring": { ar:"توظيف", en:"Hiring" },
  "diff.partial": { ar:"جزئي", en:"Limited" },
  "diff.codeOnly": { ar:"كود فقط", en:"Coding only" },
  "diff.u1": { ar:"منصّة واحدة", en:"One platform" },
  "diff.u2": { ar:"مدرّب ذكاء اصطناعي", en:"AI career coach" },
  "diff.u3": { ar:"مهارات موثّقة", en:"Verified skills" },
  "diff.u4": { ar:"خارطة طريق مسار مهني", en:"Career roadmaps" },
  "diff.u5": { ar:"مشاريع عملية", en:"Practical projects" },
  "diff.u6": { ar:"توظيف قائم على المهارة", en:"Skill-based hiring" },

  "feat.tag": { ar:"06 · المزايا الأساسية", en:"06 · Core Features" },
  "feat.h2": { ar:'مزايا <span class="grad">النظام</span>', en:'Platform <span class="grad">features</span>' },
  "feat.tabStudent": { ar:"للطالب", en:"For Students" },
  "feat.tabCompany": { ar:"للشركة", en:"For Companies" },
  "feat.tabAdmin": { ar:"للأدمن", en:"For Admin" },
  "feat.st1": { ar:"محلّل CV بالذكاء الاصطناعي", en:"AI CV Analyzer" },
  "feat.st2": { ar:"اكتشاف فجوة المهارات", en:"Skill Gap Detection" },
  "feat.st3": { ar:"خارطة تعلّم مخصّصة", en:"Personalized Learning Roadmap" },
  "feat.st4": { ar:"مصادر تعلّم موصى بها", en:"Recommended Learning Resources" },
  "feat.st5": { ar:"امتحانات فنية وتحديات برمجية", en:"Technical Exams & Coding Challenges" },
  "feat.st6": { ar:"بناء بورتفوليو", en:"Portfolio Builder" },
  "feat.st7": { ar:"التقديم للوظائف", en:"Job Applications" },
  "feat.st8": { ar:"مدرّب مسار مهني بالذكاء الاصطناعي", en:"AI Career Coach" },
  "feat.co1": { ar:"لوحة تحكم الشركة", en:"Company Dashboard" },
  "feat.co2": { ar:"إدارة الوظائف", en:"Job Management" },
  "feat.co3": { ar:"باني الامتحانات الفنية", en:"Technical Exam Builder" },
  "feat.co4": { ar:"ترتيب المتقدّمين", en:"Candidate Ranking" },
  "feat.co5": { ar:"تحليلات المتقدّمين", en:"Applicant Analytics" },
  "feat.co6": { ar:"إدارة المقابلات", en:"Interview Management" },
  "feat.ad1": { ar:"إدارة المستخدمين", en:"User Management" },
  "feat.ad2": { ar:"توثيق الشركات", en:"Company Verification" },
  "feat.ad3": { ar:"تقارير النظام", en:"System Reports" },
  "feat.ad4": { ar:"إدارة التصنيفات", en:"Category Management" },
  "feat.ad5": { ar:"مراقبة الذكاء الاصطناعي", en:"AI Monitoring" },
  "feat.ad6": { ar:"تحليلات المنصّة", en:"Platform Analytics" },

  "ai.tag": { ar:"07 · الذكاء الاصطناعي", en:"07 · Artificial Intelligence" },
  "ai.h2": { ar:'محرك <span class="grad">الذكاء الاصطناعي</span>', en:'The <span class="grad">AI engine</span>' },
  "ai.lead": { ar:"الذكاء الاصطناعي هنا مش شات بوت — هو مستشار مهني، ومحلّل مهارات، ومحرّك توصيات.",
    en:"AI here isn't a chatbot — it's a career advisor, a skill analyzer, and a recommendation engine." },
  "ai.t1": { ar:"تحليل الـ CV", en:"CV Analysis" },
  "ai.d1": { ar:"استخراج المهارات، التقنيات، الخبرات، والشهادات.", en:"Extracts skills, technologies, experience, and certificates." },
  "ai.t2": { ar:"تحليل فجوة المهارات", en:"Skill Gap Analysis" },
  "ai.d2": { ar:"مقارنة مهارات الطالب بمتطلبات الوظيفة وحساب نسبة توافق.", en:"Compares student skills against job requirements and computes a match score." },
  "ai.t3": { ar:"خارطة طريق تعلّم", en:"Learning Roadmap" },
  "ai.d3": { ar:'خطة أسبوعية مفصّلة بدل "اتعلّم Backend" بس.', en:'A detailed week-by-week plan instead of just "learn Backend".' },
  "ai.t4": { ar:"توصية بمصادر", en:"Resource Recommendation" },
  "ai.d4": { ar:"فيديوهات، توثيق رسمي، ومقالات حسب مستوى الطالب.", en:"Videos, official docs, and articles matched to the student's level." },
  "ai.t5": { ar:"مطابقة الوظائف", en:"Job Matching" },
  "ai.d5": { ar:"مقارنة مهارات الطالب بمتطلبات الشركة وإرجاع نسبة تطابق.", en:"Compares student skills to company requirements and returns a match %." },
  "ai.t6": { ar:"محاكي مقابلات (مستقبلًا)", en:"Interview Simulator (Future)" },
  "ai.d6": { ar:"محاكاة أسئلة فنية حقيقية للتدريب على المقابلات.", en:"Simulates real technical interview questions for practice." },
  "ai.matchLabel": { ar:"نسبة التطابق", en:"Job Match Score" },

  "assess.tag": { ar:"08 · التقييم الفني", en:"08 · Technical Assessment" },
  "assess.h2": { ar:'نظام <span class="grad">التقييم الفني</span>', en:'The <span class="grad">technical assessment</span> system' },
  "assess.a1": { ar:"الشركة تنشئ وظيفة ومهارات مطلوبة", en:"Company creates a job and required skills" },
  "assess.a2": { ar:"الطالب يدخل الامتحان الفني", en:"Student opens the technical exam" },
  "assess.a3": { ar:"يكتب الحل داخل محرّر أكواد حقيقي", en:"Writes the solution in a real code editor" },
  "assess.a4": { ar:"النظام يشغّل الكود في Sandbox آمنة", en:"System runs the code inside a secure sandbox" },
  "assess.a5": { ar:"حساب الدرجة والإرسال للشركة مباشرة", en:"Score is calculated and sent to the company instantly" },
  "assess.badgeEyebrow": { ar:"الفكرة المميّزة", en:"The Signature Idea" },
  "assess.badgeText": { ar:'بدل ما الطالب يكتب "Docker ⭐⭐⭐⭐⭐" في الـ CV، المنصّة نفسها تمنحه شارة بعد ما ينجح فعليًا في الخارطة والامتحان والمشروع العملي.',
    en:'Instead of a student writing "Docker ⭐⭐⭐⭐⭐" on their CV, the platform itself awards a badge once they actually pass the roadmap, the exam, and the practical project.' },
  "assess.formulaLabel": { ar:"معادلة تقييم المرشّح", en:"Candidate Evaluation Formula" },
  "assess.formulaNote": { ar:"النسب قابلة للتعديل من الشركة — القرار النهائي دايمًا بيد صاحب العمل.", en:"Weights are configurable by the company — the final hiring decision always belongs to the employer." },

  "arch.tag": { ar:"09 · البنية التقنية", en:"09 · System Architecture" },
  "arch.h2": { ar:'البنية <span class="grad">التقنية</span>', en:'System <span class="grad">architecture</span>' },
  "arch.authLayer": { ar:"Authentication", en:"Authentication" },
  "arch.logicLayer": { ar:"Business Logic", en:"Business Logic" },
  "arch.aiLayer": { ar:"AI Services", en:"AI Services" },
  "arch.storageLayer": { ar:"File Storage", en:"File Storage" },
  "arch.notifLayer": { ar:"Notifications", en:"Notifications" },
  "arch.analyticsLayer": { ar:"Analytics Engine", en:"Analytics Engine" },
  "arch.feTitle": { ar:"Frontend", en:"Frontend" },
  "arch.beTitle": { ar:"Backend", en:"Backend" },
  "arch.dbTitle": { ar:"Database", en:"Database" },
  "arch.aiTitle": { ar:"AI", en:"AI" },
  "arch.aiVal": { ar:"OpenAI API · Azure AI (مستقبلًا)", en:"OpenAI API · Azure AI (future)" },
  "arch.toolsTitle": { ar:"الأدوات", en:"Tools" },

  "sec.tag": { ar:"10 · الأمان", en:"10 · Security" },
  "sec.h2": { ar:'استراتيجية <span class="grad">الأمان</span>', en:'The <span class="grad">security strategy</span>' },
  "sec.s1t": { ar:"جمع المعلومات", en:"Information Gathering" },
  "sec.s1d": { ar:"اكتشاف الـ APIs وتحليل نقاط الهجوم", en:"Discover APIs and map the attack surface" },
  "sec.s2t": { ar:"تقييم الثغرات", en:"Vulnerability Assessment" },
  "sec.s3t": { ar:"الاستغلال", en:"Exploitation" },
  "sec.s3d": { ar:"اختبار الثغرات في بيئة معزولة", en:"Testing vulnerabilities in a controlled environment" },
  "sec.s4t": { ar:"التقرير", en:"Reporting" },
  "sec.s4d": { ar:"تقرير اختراق احترافي بالمخاطر والحلول", en:"A professional pentest report with risks and fixes" },
  "sec.s5t": { ar:"التحقق من الإصلاح", en:"Fix Verification" },
  "sec.s5d": { ar:"إعادة الاختبار وإغلاق الثغرة", en:"Retesting and closing the vulnerability" },

  "gal1.tag": { ar:"11 · واجهات المستخدم", en:"11 · User Interfaces" },
  "gal1.h2": { ar:'شاشات <span class="grad">UI / UX</span>', en:'<span class="grad">UI / UX</span> screens' },
  "gal2.tag": { ar:"12 · التصميم التقني", en:"12 · Technical Design" },
  "gal3.tag": { ar:"15 · نظرة شاملة", en:"15 · Overview" },
  "gal3.h2": { ar:'كل المشروع في <span class="grad">صفحة واحدة</span>', en:'The whole project on <span class="grad">one page</span>' },

  "team.tag": { ar:"13 · الفريق", en:"13 · The Team" },
  "team.h2": { ar:'مسؤوليات <span class="grad">الفريق</span>', en:'Team <span class="grad">responsibilities</span>' },
  "team.d1": { ar:"Authentication · REST APIs · تصميم قاعدة البيانات · تكامل الذكاء الاصطناعي · إدارة الوظائف والتقييمات",
    en:"Authentication · REST APIs · database design · AI integration · job & assessment management" },
  "team.d2": { ar:"واجهات الطالب والشركة والأدمن · واجهة الامتحان · تصميم متجاوب · تكامل مع الـ API",
    en:"Student, company & admin dashboards · exam interface · responsive design · API integration" },
  "team.d3": { ar:"تحليلات فجوة المهارات · إحصائيات التوظيف · تقارير الشركات ولوحات الـ KPI",
    en:"Skill gap analytics · hiring statistics · company reports and KPI dashboards" },
  "team.d4": { ar:"اختبار اختراق الويب والـ API · SQLi · XSS · CSRF · IDOR · تقارير أمنية احترافية",
    en:"Web & API penetration testing · SQLi · XSS · CSRF · IDOR · professional security reports" },

  "road.tag": { ar:"14 · التطوير المستقبلي", en:"14 · Future Development" },
  "road.h2": { ar:'خارطة <span class="grad">النمو</span>', en:'The growth <span class="grad">roadmap</span>' },
  "road.v2": { ar:"تطبيق موبايل · إشعارات فورية · محاكي مقابلات AI · جدولة مقابلات", en:"Mobile app · push notifications · AI interview simulator · interview scheduling" },
  "road.v3": { ar:"تكامل GitHub · استيراد LinkedIn · ساحة كود تفاعلية · مراجعة كود بالذكاء الاصطناعي", en:"GitHub integration · LinkedIn import · coding playground · AI code review" },
  "road.v4": { ar:"وحدة فريلانسينج · سوق تدريب · بوابة جامعات · برنامج مينتورشيب", en:"Freelancing module · internship marketplace · university portal · mentorship program" },
  "road.r1t": { ar:"الشركات", en:"Companies" },
  "road.r1d": { ar:"وظائف مميّزة · تقارير AI متقدّمة · باقات توظيف", en:"Premium job posts · advanced AI reports · recruitment packages" },
  "road.r2t": { ar:"الجامعات", en:"Universities" },
  "road.r2d": { ar:"لوحة تحليلات الطلاب · تقارير جاهزية الخريجين", en:"Student analytics dashboard · graduate readiness reports" },
  "road.r3t": { ar:"الطلاب", en:"Students" },
  "road.r3d": { ar:"تقارير مسار مهني متقدّمة · تدريب مقابلات AI", en:"Advanced career reports · AI interview practice" },

  "end.kicker": { ar:"أكثر من مجرد موقع وظائف", en:"More than just a job portal" },
  "end.line": { ar:'بدل ما نسأل "إيه المكتوب في الـ CV؟" — FLTH بتسأل "إنت قادر تبني وتحل إيه؟"',
    en:'Instead of asking "What\'s written on your CV?" — FLTH asks "What can you actually build and solve?"' },
  "end.thanks": { ar:"Thank You", en:"Thank You" },
  "end.questions": { ar:"أسئلة؟", en:"Questions?" },

  "ui.dotNavAria": { ar:"التنقل بين الشرائح", en:"Navigate between slides" },
  "ui.scrollHintAria": { ar:"التالي", en:"Next" },
  "ui.lightboxCloseAria": { ar:"إغلاق", en:"Close" },
  "ui.langToggleAria": { ar:"التبديل إلى الإنجليزية", en:"Switch to Arabic" },
  "ui.themeToggleAria": { ar:"تبديل الوضع الليلي/النهاري", en:"Toggle light/dark mode" },
  "gal1.imgAlt": { ar:"شاشات UI/UX الخاصة بمنصّة FLTH", en:"FLTH platform UI/UX screens" },
  "gal2.imgAlt": { ar:"مخططات النظام: قاعدة البيانات، البنية، حالات الاستخدام", en:"System diagrams: database, architecture, use cases" },
  "gal3.imgAlt": { ar:"نظرة شاملة على مشروع FLTH", en:"Complete overview of the FLTH project" }
};

(function(){
  "use strict";

  const deck = document.getElementById('deck');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotNav = document.getElementById('dotNav');
  const progressFill = document.getElementById('progressFill');
  const curSlideEl = document.getElementById('curSlide');
  const totSlideEl = document.getElementById('totSlide');
  const scrollHint = document.getElementById('scrollHint');

  totSlideEl.textContent = String(slides.length).padStart(2,'0');

  /* ---------- build dot nav ---------- */
  slides.forEach((sl, i) => {
    const b = document.createElement('button');
    b.dataset.label = sl.dataset.title || ('Slide ' + (i+1));
    b.addEventListener('click', () => sl.scrollIntoView({behavior:'smooth'}));
    dotNav.appendChild(b);
  });
  const dots = Array.from(dotNav.children);

  /* ============================================================
     LANGUAGE (AR/EN) + THEME (dark/light) SWITCHING
     ============================================================ */
  const htmlRoot = document.documentElement;
  const langToggleBtn = document.getElementById('langToggle');
  const langToggleLabel = document.getElementById('langToggleLabel');
  const themeToggleBtn = document.getElementById('themeToggle');

  function applyLanguage(lang){
    htmlRoot.lang = lang;
    htmlRoot.dir = lang === 'ar' ? 'rtl' : 'ltr';

    const titleEntry = FLTH_I18N['meta.title'];
    if(titleEntry) document.title = titleEntry[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const entry = FLTH_I18N[el.dataset.i18n];
      if(entry) el.innerHTML = entry[lang];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const entry = FLTH_I18N[el.dataset.i18nAlt];
      if(entry) el.setAttribute('alt', entry[lang]);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const entry = FLTH_I18N[el.dataset.i18nAria];
      if(entry) el.setAttribute('aria-label', entry[lang]);
    });

    /* refresh dot-nav tooltip labels */
    slides.forEach((sl, i) => {
      const label = lang === 'ar' ? sl.dataset.title : (sl.dataset.titleEn || sl.dataset.title);
      if(dots[i] && label) dots[i].dataset.label = label;
    });

    if(langToggleLabel) langToggleLabel.textContent = lang === 'ar' ? 'EN' : 'AR';

    try{ localStorage.setItem('flth_lang', lang); }catch(e){}
  }

  function applyTheme(theme){
    htmlRoot.setAttribute('data-theme', theme);
    try{ localStorage.setItem('flth_theme', theme); }catch(e){}
  }

  let currentLang = 'ar';
  let currentTheme = 'dark';
  try{
    currentLang = localStorage.getItem('flth_lang') || 'ar';
    currentTheme = localStorage.getItem('flth_theme') || 'dark';
  }catch(e){}

  applyLanguage(currentLang);
  applyTheme(currentTheme);

  if(langToggleBtn){
    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'ar' ? 'en' : 'ar';
      applyLanguage(currentLang);
    });
  }
  if(themeToggleBtn){
    themeToggleBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(currentTheme);
    });
  }

  /* ---------- svg gradient defs (shared) ---------- */
  const svgDefs = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svgDefs.style.position='absolute'; svgDefs.style.width='0'; svgDefs.style.height='0';
  svgDefs.innerHTML = `
    <defs>
      <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#19D8BC"/>
        <stop offset="100%" stop-color="#3E7BFA"/>
      </linearGradient>
      <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#19D8BC"/>
        <stop offset="100%" stop-color="#3E7BFA"/>
      </linearGradient>
    </defs>`;
  document.body.appendChild(svgDefs);

  /* ---------- pipeline nodes along the path ---------- */
  const pipelineLabels = [
    "Learn", "AI Analysis", "Skill Gap", "Roadmap", "Projects", "Assessment", "Hired"
  ];
  const pipelinePath = document.getElementById('pipelinePath');
  const pipelineNodesWrap = document.getElementById('pipelineNodes');
  if(pipelinePath && pipelineNodesWrap){
    const len = pipelinePath.getTotalLength();
    pipelineLabels.forEach((label, i) => {
      const t = i / (pipelineLabels.length - 1);
      const pt = pipelinePath.getPointAtLength(t * len);
      const node = document.createElement('div');
      node.className = 'pipe-node';
      node.style.position = 'absolute';
      node.style.left = (pt.x / 1200 * 100) + '%';
      node.style.top = (pt.y / 190 * 100) + '%';
      node.style.transform = 'translate(-50%,-50%)';
      node.style.transitionDelay = (0.3 + i * 0.12) + 's';
      node.innerHTML = `<span class="pipe-dot"></span><span class="pipe-label">${label}</span>`;
      pipelineNodesWrap.appendChild(node);
    });
  }

  /* ---------- reveal + active slide tracking ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in');
      }
    });
  }, { threshold: 0.2 });
  revealEls.forEach(el => io.observe(el));

  const slideIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const idx = slides.indexOf(entry.target);
      if(entry.isIntersecting && entry.intersectionRatio > 0.5){
        slides.forEach(s => s.classList.remove('active'));
        entry.target.classList.add('active');
        dots.forEach(d => d.classList.remove('active'));
        if(dots[idx]) dots[idx].classList.add('active');
        curSlideEl.textContent = String(idx+1).padStart(2,'0');
        progressFill.style.width = (((idx+1)/slides.length) * 100) + '%';

        // trigger pipeline node stagger
        if(entry.target.id === 's4'){
          setTimeout(() => {
            document.querySelectorAll('.pipe-node').forEach(n => n.classList.add('show'));
          }, 300);
        }
      }
    });
  }, { threshold: [0.5] });
  slides.forEach(s => slideIO.observe(s));

  /* first slide active by default */
  slides[0].classList.add('active');
  dots[0].classList.add('active');

  /* ---------- scroll hint hide ---------- */
  deck.addEventListener('scroll', () => {
    scrollHint.classList.toggle('hidden', deck.scrollTop > 40);
  }, { passive:true });

  /* ---------- keyboard navigation ---------- */
  document.addEventListener('keydown', (e) => {
    const activeIdx = slides.findIndex(s => s.classList.contains('active'));
    if(e.key === 'ArrowDown' || e.key === 'PageDown'){
      e.preventDefault();
      const next = slides[Math.min(activeIdx+1, slides.length-1)];
      next.scrollIntoView({behavior:'smooth'});
    } else if(e.key === 'ArrowUp' || e.key === 'PageUp'){
      e.preventDefault();
      const prev = slides[Math.max(activeIdx-1, 0)];
      prev.scrollIntoView({behavior:'smooth'});
    }
  });

  /* ---------- feature tabs ---------- */
  const ftButtons = document.querySelectorAll('.ft-btn');
  ftButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      ftButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.ft-panel').forEach(p => p.classList.remove('active'));
      document.getElementById(btn.dataset.target).classList.add('active');
    });
  });

  /* ---------- lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  document.querySelectorAll('.gallery-frame').forEach(frame => {
    frame.addEventListener('click', () => {
      lightboxImg.src = frame.dataset.full;
      lightbox.classList.add('open');
    });
  });
  function closeLightbox(){ lightbox.classList.remove('open'); }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeLightbox(); });

  /* ============================================================
     Animated background — soft drifting gradient particles
     ============================================================ */
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  const COLORS = ['rgba(25,216,188,', 'rgba(62,123,250,'];

  function resize(){
    W = canvas.width = window.innerWidth * devicePixelRatio;
    H = canvas.height = window.innerHeight * devicePixelRatio;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
  }
  function initParticles(){
    const count = Math.min(46, Math.floor((window.innerWidth * window.innerHeight) / 34000));
    particles = Array.from({length: count}, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: (Math.random() * 1.6 + 0.6) * devicePixelRatio,
      vx: (Math.random() - 0.5) * 0.15 * devicePixelRatio,
      vy: (Math.random() - 0.5) * 0.15 * devicePixelRatio,
      c: COLORS[Math.floor(Math.random()*COLORS.length)],
      a: Math.random() * 0.35 + 0.15
    }));
  }
  function tick(){
    ctx.clearRect(0,0,W,H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if(p.x < 0) p.x = W; if(p.x > W) p.x = 0;
      if(p.y < 0) p.y = H; if(p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = p.c + p.a + ')';
      ctx.fill();
    });
    // faint connective lines
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const a = particles[i], b = particles[j];
        const dx = a.x-b.x, dy = a.y-b.y;
        const dist = Math.sqrt(dx*dx+dy*dy);
        const maxDist = 130 * devicePixelRatio;
        if(dist < maxDist){
          ctx.beginPath();
          ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
          ctx.strokeStyle = `rgba(120,160,210,${0.06 * (1-dist/maxDist)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(tick);
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  resize(); initParticles();
  window.addEventListener('resize', () => { resize(); initParticles(); });
  if(!reduceMotion){ requestAnimationFrame(tick); }
  else { tick(); } // draw once, no animation loop needed beyond first frame practically

})();