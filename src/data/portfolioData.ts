export type Language = 'en' | 'ar';

export type ProjectFilter = 'all' | 'mobile_systems' | 'ai_robotics' | 'web';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface ProjectItem {
  id: string;
  filterGroup: Exclude<ProjectFilter, 'all'>;
  title: BilingualText;
  subtitle?: BilingualText;
  category: BilingualText;
  shortDescription: BilingualText;
  fullDescription: BilingualText;
  technologies: string[];
  highlights?: {
    en: string[];
    ar: string[];
  };
  statusLabel?: BilingualText;
  statusNote?: BilingualText;
  hasGithubProfileLink: boolean;
  featuredTier?: 'primary' | 'secondary';
  imageSrc?: string;
  imageAlt?: BilingualText;
  visualFallbackType:
    | 'moayed-almrisi'
    | 'ai-sdds'
    | 'underwater-rov'
    | 'kidstyle'
    | 'cityguide'
    | 'foodypal'
    | 'student-mgmt';
}

export interface SkillItem {
  name: BilingualText;
  detail?: BilingualText;
  iconKey:
    | 'terminal'
    | 'cpu'
    | 'code'
    | 'globe'
    | 'database'
    | 'layers'
    | 'network'
    | 'router'
    | 'server'
    | 'shield'
    | 'wrench'
    | 'brain'
    | 'sparkles'
    | 'box'
    | 'wind'
    | 'compass'
    | 'bot'
    | 'cog'
    | 'waves';
}

export interface SkillCategory {
  id: string;
  icon: 'code' | 'globe' | 'network' | 'brain' | 'box' | 'bot';
  title: BilingualText;
  description: BilingualText;
  items: SkillItem[];
}

export interface CertificateScan {
  key: 'en' | 'ar';
  label: BilingualText;
  src: string;
  alt: BilingualText;
}

export interface CertificateItem {
  id: string;
  title: BilingualText;
  credentialType?: BilingualText;
  issuer: BilingualText;
  dateLabel?: BilingualText;
  dateMetaTitle?: BilingualText;
  gradeOrDuration?: BilingualText;
  verificationCode?: string;
  topicsHeading?: BilingualText;
  topics?: {
    en: string[];
    ar: string[];
  };
  scans: CertificateScan[];
  note?: BilingualText;
}

export interface InterestItem {
  id: string;
  icon:
    | 'bot'
    | 'waves'
    | 'brain'
    | 'eye'
    | 'network'
    | 'shield'
    | 'cog'
    | 'wind';
  title: BilingualText;
  description: BilingualText;
}

const BASE_URL = import.meta.env.BASE_URL;

export function withBasePath(path: string): string {
  const cleanBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
}

export const PERSONAL_INFO = {
  brandName: {
    en: 'Emad Al-Adeep',
    ar: 'عماد الأديب',
  },
  fullName: {
    en: 'Emad Abdulhafeez Hassan Al-Adeep',
    ar: 'عماد عبدالحافظ حسن حسن الأديب',
  },
  heroName: {
    en: 'Emad Abdulhafeez Al-Adeep',
    ar: 'عماد عبدالحافظ الأديب',
  },
  title: {
    en: 'Computer & Control Engineer | Software Developer',
    ar: 'مهندس حاسوب وتحكم | مطور برمجيات',
  },
  location: {
    en: 'Ibb, Yemen',
    ar: 'إب، اليمن',
  },
  phone: '+967775914784',
  phoneDisplay: '+967 775 914 784',
  whatsappUrl: 'https://wa.me/967775914784',
  email: 'emadaladeep775@gmail.com',
  githubUrl: 'https://github.com/emad-ai',
  linkedinUrl: 'https://linkedin.com/in/aladecpemad',
  portraitPath: withBasePath('assets/aistudio/________________700e4a9f.png'),
  cvPaths: {
    en: withBasePath('cv/Emad_Al-Adeep_CV_EN.pdf'),
    ar: withBasePath('cv/Emad_Al-Adeep_CV_AR.pdf'),
  },
  cvFileNames: {
    en: 'Emad_Al-Adeep_CV_EN.pdf',
    ar: 'Emad_Al-Adeep_CV_AR.pdf',
  },
};

export const UI_TEXT = {
  nav: {
    home: { en: 'Home', ar: 'الرئيسية' },
    about: { en: 'About', ar: 'نبذة' },
    skills: { en: 'Skills', ar: 'المهارات' },
    projects: { en: 'Projects', ar: 'المشاريع' },
    certificates: { en: 'Certificates', ar: 'الشهادات' },
    contact: { en: 'Contact', ar: 'التواصل' },
    switchLang: { en: 'العربية', ar: 'English' },
    switchLangAria: {
      en: 'Switch language to Arabic',
      ar: 'التبديل إلى اللغة الإنجليزية',
    },
    openMenu: { en: 'Open navigation menu', ar: 'فتح قائمة التنقل' },
    closeMenu: { en: 'Close navigation menu', ar: 'إغلاق قائمة التنقل' },
  },
  hero: {
    eyebrow: {
      en: 'Computer & Control Engineer · Software Developer',
      ar: 'مهندس حاسوب وتحكم · مطور برمجيات',
    },
    shortHeadline: {
      en: 'Building practical software, intelligent systems & reliable networks.',
      ar: 'تطوير البرمجيات العملية والأنظمة الذكية والشبكات الموثوقة.',
    },
    intro: {
      en: 'Passionate Computer and Control Engineer focused on building practical software, intelligent systems, reliable networks, and automation solutions that bridge engineering theory with real-world usability.',
      ar: 'مهندس حاسوب وتحكم شغوف ببناء البرمجيات العملية، والأنظمة الذكية، والشبكات الموثوقة، وحلول الأتمتة التي تجمع بين الهندسة والتطبيق العملي الفعّال.',
    },
    viewProjects: { en: 'Projects', ar: 'المشاريع' },
    downloadCv: { en: 'Download CV', ar: 'السيرة الذاتية' },
    contactMe: { en: 'Contact', ar: 'تواصل' },
    portraitAlt: {
      en: 'Portrait of Emad Abdulhafeez Hassan Al-Adeep',
      ar: 'صورة شخصية للمهندس عماد عبدالحافظ حسن حسن الأديب',
    },
    quickFacts: {
      degreeLabel: { en: 'Academic Degree', ar: 'المؤهل العلمي' },
      degreeValue: {
        en: 'B.Sc. Computer & Control Engineering',
        ar: 'بكالوريوس هندسة الحاسوب والتحكم',
      },
      universityLabel: { en: 'University', ar: 'الجامعة' },
      universityValue: { en: 'Ibb University, Yemen', ar: 'جامعة إب، اليمن' },
      graduationLabel: { en: 'Graduation Year', ar: 'سنة التخرج' },
      graduationValue: { en: '2024', ar: '2024' },
      gradeLabel: { en: 'Final Grade', ar: 'المعدل النهائي' },
      gradeValue: { en: '81.30%', ar: '81.30%' },
    },
  },
  about: {
    heading: { en: 'Profile & Education', ar: 'النبذة والتعليم' },
    aboutCardTitle: { en: 'About Me', ar: 'نبذة عني' },
    aboutCardHint: { en: 'Tap to read introduction', ar: 'اضغط لعرض النبذة' },
    educationCardTitle: { en: 'Education', ar: 'التعليم الأكاديمي' },
    educationShortMeta: { en: 'Ibb University – Yemen', ar: 'جامعة إب – اليمن' },
    languagesSoftTitle: { en: 'Languages & Soft Skills', ar: 'اللغات والمهارات الشخصية' },
    languagesSoftHint: { en: '2 languages · 7 soft skills', ar: 'لغتان · 7 مهارات شخصية' },
    interestsCardTitle: { en: 'Engineering Interests', ar: 'الاهتمامات الهندسية' },
    interestsCardHint: { en: '8 specialized domains', ar: '8 مجالات هندسية' },
    expandAll: { en: 'Expand all', ar: 'توسيع الكل' },
    collapseAll: { en: 'Collapse all', ar: 'طي الكل' },
    subheading: {
      en: 'Engineering discipline paired with modern software craftsmanship.',
      ar: 'خلفية هندسية متينة مقترنة بتطوير برمجيات عملية وحديثة.',
    },
    paragraph1: {
      en: 'I am a Computer and Control Engineer with a strong interest in web development, Android applications, network setup and administration, artificial intelligence, automation systems, and cybersecurity.',
      ar: 'أنا مهندس حاسوب وتحكم لدي اهتمام كبير بتطوير الويب، وتطبيقات أندرويد، وإعداد وإدارة الشبكات، والذكاء الاصطناعي، وأنظمة الأتمتة، والأمن السيبراني.',
    },
    paragraph2: {
      en: 'I have a technical background in programming, networking, engineering software, and computer systems. I am motivated to continuously improve my skills, gain practical experience, and contribute to innovative projects in a professional environment.',
      ar: 'أمتلك خلفية تقنية في البرمجة، والشبكات، والبرمجيات الهندسية، وأنظمة الحاسوب. أعمل بدافع مستمر لتطوير مهاراتي واكتساب خبرة عملية والمساهمة في مشاريع مبتكرة ضمن بيئة عمل احترافية.',
    },
    stats: [
      {
        value: '2024',
        label: { en: 'Graduation Year', ar: 'سنة التخرج' },
        sub: { en: 'Ibb University', ar: 'جامعة إب' },
        mono: true,
      },
      {
        value: '81.30%',
        label: { en: 'Final Grade', ar: 'المعدل النهائي' },
        sub: { en: 'B.Sc. Engineering', ar: 'بكالوريوس هندسة' },
        mono: true,
      },
      {
        value: '7',
        label: { en: 'Projects Built', ar: 'مشاريع منجزة وقيد التطوير' },
        sub: { en: 'AI, Android, Web & Robotics', ar: 'ذكاء اصطناعي، أندرويد، ويب، روبوتات' },
        mono: true,
      },
      {
        value: '7',
        label: { en: 'Certificates', ar: 'شهادات تدريبية' },
        sub: {
          en: 'Telecom, Networking, AI, Security & Web',
          ar: 'اتصالات، شبكات، ذكاء اصطناعي، أمن، ويب',
        },
        mono: true,
      },
    ],
    educationHeading: { en: 'Academic Qualification', ar: 'المؤهل الجامعي' },
    degreeTitle: {
      en: "Bachelor's Degree in Computer Engineering and Control",
      ar: 'بكالوريوس في هندسة الحاسوب والتحكم',
    },
    university: { en: 'Ibb University – Yemen', ar: 'جامعة إب – اليمن' },
    gradYearLabel: { en: 'Graduation Year', ar: 'سنة التخرج' },
    finalGradeLabel: { en: 'Final Grade', ar: 'المعدل النهائي' },
    languagesHeading: { en: 'Languages', ar: 'اللغات' },
    softSkillsHeading: { en: 'Soft Skills', ar: 'المهارات الشخصية' },
  },
  skills: {
    heading: { en: 'Technical Skills', ar: 'المهارات التقنية' },
    lead: {
      en: 'Organized capabilities spanning programming, web engineering, computer networking, applied AI, engineering simulation software, and robotics.',
      ar: 'مهارات مصنفة تغطي لغات البرمجة، وتطوير الويب، والشبكات، والذكاء الاصطناعي، والبرمجيات الهندسية، والروبوتات.',
    },
  },
  projects: {
    heading: { en: 'Projects Portfolio', ar: 'معرض المشاريع' },
    lead: {
      en: 'Featured offline Android accounting software, AI graduation work, robotics engineering concepts, and responsive web applications.',
      ar: 'أبرز المشاريع التي تشمل تطبيق المحاسبة غير المتصل لنظام أندرويد، ومشروع التخرج في الذكاء الاصطناعي، ومفهوم الروبوتات البحرية، وتطبيقات الويب.',
    },
    featuredTag: { en: 'Featured Highlight', ar: 'المشروع الأبرز' },
    filters: {
      all: { en: 'All Projects', ar: 'جميع المشاريع' },
      mobile_systems: { en: 'Android & Systems', ar: 'أندرويد والأنظمة' },
      ai_robotics: { en: 'AI & Robotics', ar: 'الذكاء الاصطناعي والروبوتات' },
      web: { en: 'Web Development', ar: 'تطوير الويب' },
    },
    viewDetails: { en: 'View Details', ar: 'عرض التفاصيل' },
    githubProfile: { en: 'GitHub Profile', ar: 'حساب GitHub' },
    visitGithubBannerTitle: {
      en: 'More Code & Technical Work on GitHub',
      ar: 'تصفّح المزيد من الأعمال على GitHub',
    },
    visitGithubBannerDesc: {
      en: 'Public repositories and software experiments are published directly on my GitHub profile. No fabricated individual repository URLs are listed.',
      ar: 'تُنشر المستودعات العامة والتجارب البرمجية مباشرة على حسابي في GitHub، ولا توجد روابط مستودعات وهمية.',
    },
    visitGithubBtn: {
      en: 'Visit github.com/emad-ai',
      ar: 'زيارة github.com/emad-ai',
    },
    modal: {
      overview: { en: 'Full Description', ar: 'الوصف الكامل' },
      keyFeatures: { en: 'Key Features & Scope', ar: 'أبرز الميزات والنطاق' },
      technologies: { en: 'Technologies Used', ar: 'التقنيات المستخدمة' },
      statusLabel: { en: 'Project Status', ar: 'حالة المشروع' },
      close: { en: 'Close', ar: 'إغلاق' },
      sourceNote: {
        en: 'Individual repository links are intentionally omitted. Visit my GitHub profile to browse published work.',
        ar: 'تم الامتناع عن إدراج روابط مستودعات منفردة غير موثقة. يمكنك زيارة حسابي على GitHub للاطلاع على المشاريع المتاحة.',
      },
      noRepoNote: {
        en: 'Personal project currently under active development. No public GitHub repository or Google Play link is available.',
        ar: 'مشروع شخصي قيد التطوير حالياً، ولا يوجد له مستودع عام على GitHub أو رابط على متجر Google Play.',
      },
    },
  },
  interests: {
    heading: { en: 'Engineering Interests', ar: 'الاهتمامات الهندسية' },
    lead: {
      en: 'Specialized fields guiding my ongoing learning, engineering design practice, and future project direction.',
      ar: 'المجالات الهندسية التي تشكّل بوصلة تعلمي المستمر ومشاريعي القادمة.',
    },
  },
  certificates: {
    heading: { en: 'Certificates', ar: 'معرض الشهادات' },
    lead: {
      en: 'Verified training certificates and completed courses across telecommunications, networking, AI, cybersecurity, computer literacy, and web development.',
      ar: 'الشهادات التدريبية والدورات المكتملة في الاتصالات والشبكات والذكاء الاصطناعي والأمن السيبراني وقيادة الحاسوب وتطوير الويب.',
    },
    imageUnavailableLabel: {
      en: 'Certificate image could not be loaded.',
      ar: 'تعذّر تحميل صورة الشهادة.',
    },
    issuerLabel: { en: 'Issuer', ar: 'الجهة المانحة' },
    dateLabel: { en: 'Issued On', ar: 'تاريخ الإصدار' },
    periodLabel: { en: 'Training Period', ar: 'فترة التدريب' },
    gradeLabel: { en: 'Grade & Duration', ar: 'التقدير والمدة' },
    verificationLabel: { en: 'Verification Code', ar: 'رمز التحقق' },
    viewFullSize: { en: 'View full size', ar: 'عرض بالحجم الكامل' },
    closeFullSize: { en: 'Close full view', ar: 'إغلاق العرض الكامل' },
    arabicScan: { en: 'Arabic Copy', ar: 'النسخة العربية' },
    englishScan: { en: 'English Copy', ar: 'النسخة الإنجليزية' },
  },
  cvSection: {
    heading: { en: 'Download Curriculum Vitae', ar: 'تحميل السيرة الذاتية' },
    lead: {
      en: 'Formatted, ready-to-share PDF resumes in both English and Arabic (RTL). Direct download — no sign-in required.',
      ar: 'نسختان احترافيتان جاهزتان للطباعة والتقديم الوظيفي بصيغة PDF باللغتين العربية والإنجليزية. تحميل مباشر دون تسجيل دخول.',
    },
    enCardTitle: { en: 'English CV', ar: 'السيرة الذاتية – الإنجليزية' },
    enCardDesc: {
      en: '2-page A4 PDF · LTR layout · Education, skills, projects & certificates',
      ar: 'ملف PDF من صفحتين A4 · تنسيق LTR · التعليم والمهارات والمشاريع والشهادات',
    },
    enDownloadBtn: {
      en: 'Download English CV PDF',
      ar: 'Download English CV PDF',
    },
    arCardTitle: { en: 'Arabic CV', ar: 'السيرة الذاتية – العربية' },
    arCardDesc: {
      en: '2-page A4 PDF · Proper RTL Arabic shaping · Complete profile',
      ar: 'ملف PDF من صفحتين A4 · تنسيق RTL عربي متقن · الملف المهني الكامل',
    },
    arDownloadBtn: {
      en: 'تحميل السيرة الذاتية العربية PDF',
      ar: 'تحميل السيرة الذاتية العربية PDF',
    },
  },
  contact: {
    heading: { en: 'Get in Touch', ar: 'تواصل معي' },
    lead: {
      en: 'Available for computer engineering, control systems, networking, and software development opportunities.',
      ar: 'متاح لفرص العمل والتعاون في هندسة الحاسوب والتحكم، والشبكات، وتطوير البرمجيات.',
    },
    phoneLabel: { en: 'Phone', ar: 'الهاتف' },
    emailLabel: { en: 'Email', ar: 'البريد الإلكتروني' },
    whatsappLabel: { en: 'WhatsApp', ar: 'واتساب' },
    githubLabel: { en: 'GitHub', ar: 'GitHub' },
    linkedinLabel: { en: 'LinkedIn', ar: 'LinkedIn' },
    locationLabel: { en: 'Location', ar: 'الموقع' },
    callAction: { en: 'Call now', ar: 'اتصال مباشر' },
    whatsappAction: { en: 'Start chat', ar: 'بدء محادثة' },
    emailAction: { en: 'Send email', ar: 'إرسال بريد' },
    visitAction: { en: 'Open profile', ar: 'فتح الحساب' },
    copyLabel: { en: 'Copy', ar: 'نسخ' },
    copiedLabel: { en: 'Copied', ar: 'تم النسخ' },
  },
  footer: {
    credit: {
      en: 'Designed & Developed by Emad Abdulhafeez Al-Adeep',
      ar: 'تصميم وتطوير: عماد عبدالحافظ الأديب',
    },
    role: {
      en: 'Computer & Control Engineer | Software Developer',
      ar: 'مهندس حاسوب وتحكم | مطور برمجيات',
    },
    copyright: {
      en: 'All rights reserved.',
      ar: 'جميع الحقوق محفوظة.',
    },
  },
};

export const LANGUAGES_LIST = [
  {
    name: { en: 'Arabic', ar: 'العربية' },
    level: { en: 'Native', ar: 'اللغة الأم' },
  },
  {
    name: { en: 'English', ar: 'الإنجليزية' },
    level: { en: 'Intermediate', ar: 'متوسط' },
  },
];

export const SOFT_SKILLS = [
  { en: 'Communication Skills', ar: 'مهارات التواصل' },
  { en: 'Teamwork', ar: 'العمل الجماعي' },
  { en: 'Creativity', ar: 'الإبداع والابتكار' },
  { en: 'Problem-Solving', ar: 'حل المشكلات' },
  { en: 'Fast Learning', ar: 'سرعة التعلم' },
  { en: 'Flexibility', ar: 'المرونة والتكيّف' },
  { en: 'Ability to Work Under Pressure', ar: 'القدرة على العمل تحت الضغط' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    icon: 'code',
    title: { en: 'Programming', ar: 'البرمجة' },
    description: {
      en: 'Core languages for algorithms, engineering computation, and application logic.',
      ar: 'اللغات الأساسية للخوارزميات والحسابات الهندسية ومنطق التطبيقات.',
    },
    items: [
      { name: { en: 'Python', ar: 'Python' }, iconKey: 'terminal' },
      { name: { en: 'MATLAB', ar: 'MATLAB' }, iconKey: 'cpu' },
      { name: { en: 'C++', ar: 'C++' }, iconKey: 'code' },
      { name: { en: 'C#', ar: 'C#' }, iconKey: 'layers' },
      { name: { en: 'Java', ar: 'Java' }, iconKey: 'code' },
    ],
  },
  {
    id: 'web-development',
    icon: 'globe',
    title: { en: 'Web Development', ar: 'تطوير الويب' },
    description: {
      en: 'Frontend markup, scripting, backend PHP/Laravel foundations, and SQL databases.',
      ar: 'تصميم الواجهات الأمامية والبرمجة التفاعلية وأساسيات Laravel وقواعد بيانات MySQL.',
    },
    items: [
      { name: { en: 'HTML & CSS', ar: 'HTML & CSS' }, iconKey: 'globe' },
      { name: { en: 'JavaScript', ar: 'JavaScript' }, iconKey: 'code' },
      { name: { en: 'PHP', ar: 'PHP' }, iconKey: 'server' },
      { name: { en: 'Laravel', ar: 'Laravel' }, iconKey: 'layers' },
      { name: { en: 'MySQL', ar: 'MySQL' }, iconKey: 'database' },
    ],
  },
  {
    id: 'networking',
    icon: 'network',
    title: { en: 'Networking', ar: 'الشبكات والأنظمة' },
    description: {
      en: 'Structured networking protocols, operating systems, administration, and troubleshooting.',
      ar: 'بروتوكولات الشبكات، وإدارة أنظمة التشغيل، واستكشاف الأعطال وإصلاحها.',
    },
    items: [
      { name: { en: 'TCP/IP', ar: 'TCP/IP' }, iconKey: 'network' },
      { name: { en: 'Routing & Switching', ar: 'التوجيه والتبديل' }, iconKey: 'router' },
      { name: { en: 'OSPF · STP · VTP', ar: 'OSPF · STP · VTP' }, iconKey: 'network' },
      { name: { en: 'Windows OS & Linux Basics', ar: 'Windows وأساسيات Linux' }, iconKey: 'server' },
      { name: { en: 'Troubleshooting & Admin', ar: 'استكشاف الأخطاء وإدارة الشبكات' }, iconKey: 'wrench' },
    ],
  },
  {
    id: 'ai',
    icon: 'brain',
    title: { en: 'AI', ar: 'الذكاء الاصطناعي' },
    description: {
      en: 'Deep learning fundamentals and integrating AI models into practical software.',
      ar: 'أساسيات التعلم العميق ودمج نماذج الذكاء الاصطناعي ضمن التطبيقات العملية.',
    },
    items: [
      { name: { en: 'Deep Learning Fundamentals', ar: 'أساسيات التعلم العميق' }, iconKey: 'brain' },
      { name: { en: 'AI Integration', ar: 'دمج تقنيات الذكاء الاصطناعي' }, iconKey: 'sparkles' },
      { name: { en: 'AI-Based Applications', ar: 'التطبيقات المعتمدة على AI' }, iconKey: 'cpu' },
    ],
  },
  {
    id: 'engineering-software',
    icon: 'box',
    title: { en: 'Engineering Software', ar: 'البرمجيات الهندسية' },
    description: {
      en: 'Mechanical CAD modeling, simulation workflows, and engineering design planning.',
      ar: 'النمذجة ثلاثية الأبعاد، والمحاكاة الهندسية، والتصميم والتخطيط الميكانيكي.',
    },
    items: [
      {
        name: { en: 'SOLIDWORKS', ar: 'SOLIDWORKS' },
        detail: { en: '3D Modeling & Mechanical Design', ar: 'النمذجة ثلاثية الأبعاد والتصميم الميكانيكي' },
        iconKey: 'box',
      },
      {
        name: { en: 'ANSYS', ar: 'ANSYS' },
        detail: { en: 'Engineering Simulation & CFD Analysis', ar: 'المحاكاة الهندسية وتحليل CFD' },
        iconKey: 'wind',
      },
      {
        name: { en: 'Machine Planner', ar: 'Machine Planner' },
        detail: { en: 'Engineering Design & Planning', ar: 'التصميم والتخطيط الهندسي' },
        iconKey: 'compass',
      },
    ],
  },
  {
    id: 'robotics',
    icon: 'bot',
    title: { en: 'Robotics', ar: 'الروبوتات والتحكم' },
    description: {
      en: 'Robotics middleware, automation foundations, and underwater vehicle concepts.',
      ar: 'أطر تطوير الروبوتات، وأساسيات الأتمتة، ومفاهيم المركبات الروبوتية تحت الماء.',
    },
    items: [
      {
        name: { en: 'ROS 2', ar: 'ROS 2' },
        detail: { en: 'Robotics Development', ar: 'تطوير أنظمة الروبوتات' },
        iconKey: 'bot',
      },
      {
        name: { en: 'Automation Systems', ar: 'أنظمة الأتمتة والتحكم' },
        detail: { en: 'Sensors, control & software integration', ar: 'ربط الحساسات والتحكم بالبرمجيات' },
        iconKey: 'cog',
      },
      {
        name: { en: 'Underwater Robotics', ar: 'الروبوتات تحت الماء' },
        detail: { en: 'Search & rescue vehicle concepts', ar: 'مفاهيم مركبات البحث والإنقاذ' },
        iconKey: 'waves',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'moayed-almrisi',
    filterGroup: 'mobile_systems',
    featuredTier: 'primary',
    imageSrc: withBasePath('src/assets/images/project_moayed_almrisi_1798032444408.jpg'),
    imageAlt: {
      en: 'Moayed Almrisi Android accounting ledger smartphone and printed financial receipt vouchers',
      ar: 'تطبيق الحراج المحاسبي مؤيد المريسي على هاتف أندرويد مع سندات مالية مطبوعة',
    },
    visualFallbackType: 'moayed-almrisi',
    title: {
      en: 'Moayed Almrisi – Qat Auction Accounting System',
      ar: 'الحراج المحاسبي – مؤيد المريسي',
    },
    subtitle: {
      en: 'Offline-First Android Brokerage & Ledger Application',
      ar: 'تطبيق أندرويد محاسبي متكامل لإدارة الحراج والمبيعات دون إنترنت',
    },
    category: {
      en: 'Android Development · Business Accounting · Offline SQLite',
      ar: 'تطوير أندرويد · المحاسبة وإدارة الأعمال · قاعدة بيانات محلية',
    },
    shortDescription: {
      en: 'A dedicated Android accounting application designed to manage daily auction transactions, sales, buyer debts, supplier accounts, payment vouchers, expenses, and printable financial reports completely offline.',
      ar: 'تطبيق Android محاسبي احترافي مصمم لإدارة المزادات والمبيعات والديون وحسابات الموردين والدفعات والسندات والمصروفات والتقارير المالية اليومية والشهرية دون الحاجة للاتصال بالإنترنت.',
    },
    fullDescription: {
      en: 'Moayed Almrisi – Qat Auction Accounting System is a personal Android accounting application built to digitize and organize a Qat auction brokerage business offline. Engineered with Kotlin, Jetpack Compose, and Room/SQLite, it handles daily auction sales, buyer and supplier ledgers, automated balance calculations, receipts and payment vouchers, expense tracking, printable PDF reports, and local backup/restore.',
      ar: 'تطبيق الحراج المحاسبي – مؤيد المريسي هو تطبيق أندرويد شخصي مصمم لتنظيم وأتمتة إدارة أعمال الحراج والوساطة التجارية بالكامل دون إنترنت. جرى تطويره باستخدام Kotlin و Jetpack Compose و Room/SQLite ليشمل تسجيل عمليات البيع اليومية، وحسابات المشترين والموردين، والحسابات التلقائية للأرصدة والديون، وإصدار السندات، وتتبع المصروفات، وتقارير PDF القابلة للطباعة، والنسخ الاحتياطي والاستعادة محلياً.',
    },
    highlights: {
      en: [
        'Daily auction transactions managing individual sales and quantities.',
        'Dedicated ledgers for buyers (Al-Mujabireen) and suppliers (Al-Ra’iyah).',
        'Automatic financial calculations for outstanding balances and supplier payments.',
        'Receipts, payment vouchers, and daily expense management.',
        'Daily and monthly financial reports with PDF export and printable vouchers.',
        'Offline local Room/SQLite database with built-in backup and restore functionality.',
      ],
      ar: [
        'إدارة عمليات الحراج اليومية وتسجيل عمليات البيع الفردية والكميات.',
        'سجلات وكشوف حساب مخصصة للمشترين (المجابرين) والموردين (الرعية).',
        'حسابات مالية تلقائية للأرصدة المتبقية والديون ومدفوعات الموردين.',
        'إصدار سندات القبض والصرف وإدارة المصروفات اليومية.',
        'تقارير مالية يومية وشهرية مع تصدير PDF وسندات قابلة للطباعة.',
        'قاعدة بيانات Room/SQLite محلية تعمل دون إنترنت مع النسخ الاحتياطي والاستعادة.',
      ],
    },
    statusLabel: {
      en: 'Personal Project · Under Development',
      ar: 'مشروع شخصي · قيد التطوير',
    },
    statusNote: {
      en: 'Personal project currently under development — not publicly released or listed on Google Play.',
      ar: 'مشروع شخصي قيد التطوير حالياً — غير منشور للعامة ولا يوجد له رابط على Google Play.',
    },
    technologies: ['Kotlin', 'Android', 'Jetpack Compose', 'Room / SQLite'],
    hasGithubProfileLink: false,
  },
  {
    id: 'ai-sdds',
    filterGroup: 'ai_robotics',
    featuredTier: 'secondary',
    imageSrc: withBasePath('src/assets/images/project_ai_sdds_1798032445204.jpg'),
    imageAlt: {
      en: 'AI-SDDS laptop and mobile showcase displaying diagnostic AI interface',
      ar: 'عرض نظام AI-SDDS لتشخيص الأمراض الجلدية بالذكاء الاصطناعي على الحاسوب والجوال',
    },
    visualFallbackType: 'ai-sdds',
    title: {
      en: 'AI-SDDS',
      ar: 'AI-SDDS',
    },
    subtitle: {
      en: 'AI-Based Skin Disease Diagnosis System',
      ar: 'نظام تشخيص الأمراض الجلدية بالذكاء الاصطناعي',
    },
    category: {
      en: 'Artificial Intelligence · Healthcare · Web & Android',
      ar: 'الذكاء الاصطناعي · الرعاية الصحية · الويب وأندرويد',
    },
    shortDescription: {
      en: 'A graduation project combining artificial intelligence with web and Android applications to assist preliminary skin disease diagnosis.',
      ar: 'مشروع تخرج يجمع بين الذكاء الاصطناعي وتطبيقات الويب وأندرويد للمساعدة في التشخيص الأولي للأمراض الجلدية.',
    },
    fullDescription: {
      en: 'AI-SDDS (AI-Based Skin Disease Diagnosis System) is my Computer Engineering and Control graduation project at Ibb University. It bridges deep learning fundamentals with accessible web and Android interfaces to support skin condition screening workflows.',
      ar: 'نظام AI-SDDS لتشخيص الأمراض الجلدية بالذكاء الاصطناعي هو مشروع تخرجي في هندسة الحاسوب والتحكم بجامعة إب. يجمع المشروع بين أساسيات التعلم العميق وواجهات استخدام سهلة عبر الويب وأندرويد لدعم الفحص الأولي والتعرّف على الأمراض الجلدية.',
    },
    highlights: {
      en: [
        'Graduation project integrating AI model inference inside practical software.',
        'Dual-platform delivery across both a web application and an Android app.',
        'Focused on assisting preliminary skin condition identification.',
      ],
      ar: [
        'مشروع تخرج يدمج نماذج الذكاء الاصطناعي داخل تطبيقات عملية.',
        'يعمل عبر منصتين: تطبيق ويب وتطبيق أندرويد.',
        'يركّز على دعم الفحص والتشخيص الأولي للأمراض الجلدية.',
      ],
    },
    statusLabel: {
      en: 'Graduation Project · 2024',
      ar: 'مشروع التخرج · 2024',
    },
    technologies: ['Artificial Intelligence', 'Deep Learning', 'Web App', 'Android'],
    hasGithubProfileLink: true,
  },
  {
    id: 'underwater-search-rescue-vehicle',
    filterGroup: 'ai_robotics',
    imageSrc: withBasePath('src/assets/images/project_underwater_rov_1798032444729.jpg'),
    imageAlt: {
      en: 'Isometric engineering render of underwater search and rescue robotic vehicle ROV',
      ar: 'تصور هندسي لمركبة روبوتية للبحث والإنقاذ تحت الماء',
    },
    visualFallbackType: 'underwater-rov',
    title: {
      en: 'Underwater Search and Rescue Vehicle',
      ar: 'مركبة البحث والإنقاذ تحت الماء',
    },
    category: {
      en: 'Robotics · Artificial Intelligence · Engineering',
      ar: 'الروبوتات · الذكاء الاصطناعي · الهندسة',
    },
    shortDescription: {
      en: 'An underwater robotic vehicle concept integrating cameras and artificial intelligence for search and rescue operations.',
      ar: 'مفهوم مركبة روبوتية تحت الماء تجمع بين الكاميرات والذكاء الاصطناعي لدعم مهام البحث والإنقاذ.',
    },
    fullDescription: {
      en: 'An engineering concept combining underwater robotics, optical camera sensing, and artificial intelligence to support underwater search and rescue scenarios. Reflects ongoing interests in autonomous systems, computer vision, mechanical design, and fluid dynamics.',
      ar: 'تصور هندسي يجمع بين روبوتات الأعماق وأنظمة الكاميرات والذكاء الاصطناعي لدعم عمليات البحث والإنقاذ تحت الماء، مستنداً إلى الاهتمام بالأنظمة الذاتية والرؤية الحاسوبية والنمذجة الميكانيكية وتحليل الموائع.',
    },
    statusLabel: {
      en: 'Engineering Concept',
      ar: 'مفهوم هندسي',
    },
    technologies: ['Robotics', 'Artificial Intelligence', 'Computer Vision', 'Engineering Design'],
    hasGithubProfileLink: true,
  },
  {
    id: 'kidstyle',
    filterGroup: 'web',
    imageSrc: withBasePath('src/assets/images/project_kidstyle_1798032446604.jpg'),
    imageAlt: {
      en: 'kidStyle minimalist e-commerce tablet showcase with neatly folded children clothing fabrics',
      ar: 'عرض مشروع kidStyle للتجارة الإلكترونية وملابس الأطفال',
    },
    visualFallbackType: 'kidstyle',
    title: { en: 'kidStyle', ar: 'kidStyle' },
    category: {
      en: 'Web Development · E-commerce',
      ar: 'تطوير الويب · التجارة الإلكترونية',
    },
    shortDescription: {
      en: "A modern e-commerce website for children's clothing featuring clean catalog organization and responsive browsing.",
      ar: 'موقع تجارة إلكترونية حديث لملابس الأطفال بتنظيم واضح للمنتجات وتجربة تصفح متجاوبة.',
    },
    fullDescription: {
      en: "kidStyle is a modern e-commerce web project designed for showcasing and browsing children's clothing. The layout prioritizes clean categorization, readable visual hierarchy, and comfortable shopping across mobile and desktop screens.",
      ar: 'kidStyle هو مشروع موقع تجارة إلكترونية عصري لعرض وتصفح ملابس الأطفال، يركز على وضوح تصنيف المنتجات والتسلسل البصري النظيف وتجربة استخدام متجاوبة عبر الجوال وسطح المكتب.',
    },
    technologies: ['HTML', 'CSS', 'JavaScript', 'Web Design'],
    hasGithubProfileLink: true,
  },
  {
    id: 'cityguide',
    filterGroup: 'web',
    imageSrc: withBasePath('src/assets/images/project_cityguide_1798032446753.jpg'),
    imageAlt: {
      en: 'CityGuide laptop showing navy and gold topographic city map with compass',
      ar: 'عرض مشروع CityGuide لدليل المدينة السياحي التفاعلي',
    },
    visualFallbackType: 'cityguide',
    title: { en: 'CityGuide', ar: 'CityGuide' },
    category: {
      en: 'Web Development · Tourism',
      ar: 'تطوير الويب · السياحة والأدلة',
    },
    shortDescription: {
      en: 'An interactive city directory designed for travel discovery, destination browsing, and organized local highlights.',
      ar: 'دليل مدينة تفاعلي مخصص للسفر واستكشاف الوجهات وتنظيم المعلومات السياحية والمحلية.',
    },
    fullDescription: {
      en: 'CityGuide is an interactive web-based directory built to help travelers and visitors explore places of interest. It organizes city highlights into structured sections with intuitive navigation and responsive cards.',
      ar: 'CityGuide هو دليل ويب تفاعلي مصمم لمساعدة الزوار والمسافرين على استكشاف المعالم والوجهات، مع تنظيم واضح للمحتوى وتنقل سهل وتصميم متجاوب.',
    },
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    hasGithubProfileLink: true,
  },
  {
    id: 'foodypal',
    filterGroup: 'web',
    imageSrc: withBasePath('src/assets/images/project_foodypal_1798032445610.jpg'),
    imageAlt: {
      en: 'FoodyPal restaurant website template displayed on a modern minimalist monitor',
      ar: 'عرض قالب موقع المطاعم FoodyPal على شاشة حديثة',
    },
    visualFallbackType: 'foodypal',
    title: { en: 'FoodyPal', ar: 'FoodyPal' },
    category: {
      en: 'Web Design · Frontend Development',
      ar: 'تصميم الويب · تطوير الواجهات الأمامية',
    },
    shortDescription: {
      en: 'A professional restaurant website template with a refined modern interface, clean menu hierarchy, and mobile responsiveness.',
      ar: 'قالب موقع مطعم احترافي بواجهة حديثة وتنظيم أنيق لقائمة الطعام وتصميم متجاوب مع جميع الشاشات.',
    },
    fullDescription: {
      en: 'FoodyPal is a frontend restaurant website template focused on clean presentation, appetizing typography hierarchy, structured menu display, and fast responsive rendering across devices.',
      ar: 'FoodyPal هو قالب واجهة أمامية لموقع مطعم يركز على جمالية العرض ووضوح تنسيق قوائم الطعام واستجابة التصميم عبر مختلف الأجهزة.',
    },
    technologies: ['HTML', 'CSS', 'JavaScript', 'Frontend Design'],
    hasGithubProfileLink: true,
  },
  {
    id: 'student-management-system',
    filterGroup: 'mobile_systems',
    visualFallbackType: 'student-mgmt',
    title: {
      en: 'Student Management System',
      ar: 'نظام إدارة الطلاب',
    },
    category: {
      en: 'Software Development · Database Systems',
      ar: 'تطوير البرمجيات · أنظمة قواعد البيانات',
    },
    shortDescription: {
      en: 'A software system designed to organize, store, and manage student records cleanly using structured database operations.',
      ar: 'نظام برمجي مصمم لتنظيم وحفظ وإدارة بيانات وسجلات الطلاب بكفاءة عبر قاعدة بيانات منظمة.',
    },
    fullDescription: {
      en: 'The Student Management System streamlines administrative record handling by centralizing student information inside a structured relational database. It supports clear data organization, reliable updates, and straightforward retrieval workflows.',
      ar: 'يعمل نظام إدارة الطلاب على تبسيط تنظيم السجلات الأكاديمية والإدارية عبر تخزين بيانات الطلاب في قاعدة بيانات علائقية منظمة، بما يسهّل التحديث والاسترجاع والبحث.',
    },
    technologies: ['Database Systems', 'MySQL', 'Software Engineering'],
    hasGithubProfileLink: true,
  },
];

export const ENGINEERING_INTERESTS: InterestItem[] = [
  {
    id: 'robotics',
    icon: 'bot',
    title: { en: 'Robotics and Autonomous Systems', ar: 'الروبوتات والأنظمة الذاتية' },
    description: {
      en: 'Control loops, actuation, and intelligent navigation architectures.',
      ar: 'أنظمة التحكم والحركة والهندسة المعمارية للملاحة الذاتية.',
    },
  },
  {
    id: 'underwater',
    icon: 'waves',
    title: { en: 'Underwater Robotics', ar: 'الروبوتات تحت الماء' },
    description: {
      en: 'Marine vehicle concepts for inspection, exploration, and rescue.',
      ar: 'مفاهيم المركبات البحرية الموجهة والذاتية للفحص والإنقاذ.',
    },
  },
  {
    id: 'ai',
    icon: 'brain',
    title: { en: 'Artificial Intelligence', ar: 'الذكاء الاصطناعي' },
    description: {
      en: 'Applying deep learning models to practical engineering problems.',
      ar: 'تطبيق نماذج التعلم العميق في حلول هندسية وطبية عملية.',
    },
  },
  {
    id: 'cv',
    icon: 'eye',
    title: { en: 'Computer Vision', ar: 'الرؤية الحاسوبية' },
    description: {
      en: 'Image classification and camera-guided detection systems.',
      ar: 'تصنيف الصور وأنظمة الكشف والتعرّف المعتمدة على الكاميرات.',
    },
  },
  {
    id: 'networking',
    icon: 'network',
    title: { en: 'Network Engineering', ar: 'هندسة الشبكات' },
    description: {
      en: 'Routing protocols, switching topologies, and resilient operations.',
      ar: 'بروتوكولات التوجيه والتبديل وتصميم الشبكات المستقرة.',
    },
  },
  {
    id: 'cybersecurity',
    icon: 'shield',
    title: { en: 'Cybersecurity', ar: 'الأمن السيبراني' },
    description: {
      en: 'Defensive fundamentals protecting networks and software systems.',
      ar: 'أساسيات الحماية وتأمين الشبكات والأجهزة والتطبيقات.',
    },
  },
  {
    id: 'automation',
    icon: 'cog',
    title: { en: 'Automation Systems', ar: 'أنظمة الأتمتة والتحكم' },
    description: {
      en: 'Connecting sensors, controllers, and structured software workflows.',
      ar: 'الربط بين الحساسات والمتحكمات وسير العمل البرمجي.',
    },
  },
  {
    id: 'cfd',
    icon: 'wind',
    title: { en: 'Computational Fluid Dynamics (CFD)', ar: 'ديناميكا الموائع الحسابية (CFD)' },
    description: {
      en: 'Fluid flow simulation and hydrodynamic evaluation workflows.',
      ar: 'تحليل تدفق الموائع وتقييم المقاومة عبر المحاكاة الهندسية.',
    },
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'yemen-telecom-training',
    title: {
      en: 'Training Certificate – Telecommunications & Information Technology',
      ar: 'شهادة تدريب – الاتصالات وتقنية المعلومات',
    },
    credentialType: {
      en: 'Field Training Certificate',
      ar: 'شهادة تدريب عملي',
    },
    issuer: {
      en: 'Yemeni Public Telecommunications Corporation (Yemen Telecom) – Ibb Branch',
      ar: 'المؤسسة العامة للاتصالات السلكية واللاسلكية (الاتصالات اليمنية) – فرع إب',
    },
    dateMetaTitle: { en: 'Training Period', ar: 'فترة التدريب' },
    dateLabel: {
      en: 'Aug 1, 2025 – Sep 30, 2025 (Stamped: 12 Oct 2025)',
      ar: '2025/8/1م إلى 2025/9/30م (تاريخ الختم: 12.10.2025)',
    },
    topicsHeading: {
      en: 'Topics Covered',
      ar: 'المواضيع التي تضمنها التدريب',
    },
    topics: {
      en: [
        'Fundamentals of Transmission and Routing in TCP/IP',
        'Fundamentals of Packet & Circuit Switching',
        'MPLS Protocol',
        '4G Mobile Communications Technology (LTE)',
        'Transmission Systems: SDH, DWDM, and OTN',
        'Fundamentals of the Signaling System (SS7/SIGTRAN)',
        'Microwave Communication Systems',
        'Optical Fiber Technology',
      ],
      ar: [
        'أساسيات التحويل والتوجيه ببروتوكول TCP/IP',
        'أساسيات Packet & Circuit Switching',
        'بروتوكول MPLS',
        'تقنية 4G للاتصالات المتنقلة (LTE)',
        'أنظمة التراسل: SDH, DWDM, OTN',
        'أساسيات أنظمة الإشارة (Signaling System – SS7/SIGTRAN)',
        'أنظمة الميكروويف (Microwave)',
        'تقنية الألياف الضوئية (Optical Fiber)',
      ],
    },
    scans: [
      {
        key: 'ar',
        label: { en: 'Arabic Copy', ar: 'النسخة العربية' },
        src: withBasePath('assets/aistudio/9UVfB7Bg8ar2eUeaE5gXF550_74fa08b0.jpg'),
        alt: {
          en: 'Yemen Telecom Training Certificate (Arabic copy) for Emad Abdulhafeez Al-Adeep',
          ar: 'شهادة تدريب المؤسسة العامة للاتصالات اليمنية (النسخة العربية) – عماد عبدالحافظ حسن الأديب',
        },
      },
      {
        key: 'en',
        label: { en: 'English Copy', ar: 'النسخة الإنجليزية' },
        src: withBasePath('assets/aistudio/tKFYaTCyRJY8yRD9FV97ErHT_89bf1ec8.jpg'),
        alt: {
          en: 'Yemen Telecom Training Certificate (English copy) – Telecommunications & Information Technology',
          ar: 'شهادة تدريب الاتصالات اليمنية (النسخة الإنجليزية) – الاتصالات وتقنية المعلومات',
        },
      },
    ],
  },
  {
    id: 'networking-basics',
    title: { en: 'Networking Basics', ar: 'أساسيات الشبكات' },
    credentialType: {
      en: 'Certificate of Course Completion',
      ar: 'شهادة إتمام دورة',
    },
    issuer: {
      en: 'Cisco Networking Academy',
      ar: 'أكاديمية سيسكو للشبكات (Cisco Networking Academy)',
    },
    dateLabel: { en: 'Jan 19, 2025', ar: '19 يناير 2025' },
    scans: [
      {
        key: 'en',
        label: { en: 'Certificate Scan', ar: 'صورة الشهادة' },
        src: withBasePath('assets/aistudio/________________db1b40f8.jpg'),
        alt: {
          en: 'Cisco Networking Academy certificate for Networking Basics',
          ar: 'شهادة أساسيات الشبكات من أكاديمية سيسكو للشبكات',
        },
      },
    ],
  },
  {
    id: 'intro-modern-ai',
    title: {
      en: 'Introduction to Modern AI',
      ar: 'مقدمة في الذكاء الاصطناعي الحديث',
    },
    credentialType: {
      en: 'Certificate of Course Completion',
      ar: 'شهادة إتمام دورة',
    },
    issuer: {
      en: 'Cisco Networking Academy',
      ar: 'أكاديمية سيسكو للشبكات (Cisco Networking Academy)',
    },
    dateLabel: { en: 'Jan 26, 2025', ar: '26 يناير 2025' },
    scans: [
      {
        key: 'en',
        label: { en: 'Certificate Scan', ar: 'صورة الشهادة' },
        src: withBasePath('assets/aistudio/________________e691b8d7.jpg'),
        alt: {
          en: 'Cisco Networking Academy certificate for Introduction to Modern AI',
          ar: 'شهادة مقدمة في الذكاء الاصطناعي الحديث من أكاديمية سيسكو للشبكات',
        },
      },
    ],
  },
  {
    id: 'intro-cybersecurity',
    title: {
      en: 'Introduction to Cybersecurity',
      ar: 'مقدمة في الأمن السيبراني',
    },
    credentialType: {
      en: 'Certificate of Course Completion',
      ar: 'شهادة إتمام دورة',
    },
    issuer: {
      en: 'Cisco Networking Academy',
      ar: 'أكاديمية سيسكو للشبكات (Cisco Networking Academy)',
    },
    dateLabel: { en: 'Jan 26, 2025', ar: '26 يناير 2025' },
    scans: [
      {
        key: 'en',
        label: { en: 'Certificate Scan', ar: 'صورة الشهادة' },
        src: withBasePath('assets/aistudio/________________785dead4.jpg'),
        alt: {
          en: 'Cisco Networking Academy certificate for Introduction to Cybersecurity',
          ar: 'شهادة مقدمة في الأمن السيبراني من أكاديمية سيسكو للشبكات',
        },
      },
    ],
  },
  {
    id: 'network-addressing',
    title: {
      en: 'Network Addressing and Basic Troubleshooting',
      ar: 'عنونة الشبكات واستكشاف الأخطاء الأساسية',
    },
    credentialType: {
      en: 'Course Completion Certificate',
      ar: 'شهادة إتمام دورة',
    },
    issuer: {
      en: 'Cisco Networking Academy',
      ar: 'أكاديمية سيسكو للشبكات (Cisco Networking Academy)',
    },
    dateLabel: { en: '21 Apr 2025', ar: '21 أبريل 2025' },
    scans: [
      {
        key: 'en',
        label: { en: 'Certificate Scan', ar: 'صورة الشهادة' },
        src: withBasePath('assets/aistudio/________________09260b80.jpg'),
        alt: {
          en: 'Cisco Networking Academy certificate for Network Addressing and Basic Troubleshooting',
          ar: 'شهادة عنونة الشبكات واستكشاف الأخطاء الأساسية من أكاديمية سيسكو للشبكات',
        },
      },
    ],
  },
  {
    id: 'sanaa-icdl',
    title: {
      en: "Sana’a University Computer Driving License",
      ar: 'رخصة جامعة صنعاء لقيادة الحاسوب',
    },
    credentialType: {
      en: 'Diploma · Pass Certificate',
      ar: 'دبلوم · شهادة اجتياز',
    },
    issuer: {
      en: "Sana'a University – Rehabilitation and Training Center, University Student Forum",
      ar: 'جامعة صنعاء – مركز التدريب والتأهيل بملتقى الطالب الجامعي',
    },
    dateMetaTitle: { en: 'Training Period & Issue Date', ar: 'فترة التدريب وتاريخ الإصدار' },
    dateLabel: {
      en: '20 Nov 2024 – 12 Dec 2024 (Issued: 12/12/2024)',
      ar: '2024-11-20 إلى 2024-12-12 (الإصدار: 12/12/2024)',
    },
    gradeOrDuration: {
      en: 'Excellent · 60 Hours',
      ar: 'ممتاز · 60 ساعة تدريبية',
    },
    topicsHeading: {
      en: 'Included Training Modules (Page 2)',
      ar: 'البرامج التدريبية المتضمنة (الصفحة 2)',
    },
    topics: {
      en: [
        'Microsoft IT (4h)',
        'Microsoft Windows 10 (10h)',
        'Microsoft Word (12h)',
        'Microsoft Excel (12h)',
        'Microsoft Access (12h)',
        'Microsoft Power Point (6h)',
        'Microsoft Internet (4h)',
      ],
      ar: [
        'مفاهيم تكنولوجيا المعلومات والاتصالات – Microsoft IT (4 ساعات)',
        'نظام التشغيل ويندوز 10 – Microsoft Windows 10 (10 ساعات)',
        'معالج النصوص وورد – Microsoft Word (12 ساعة)',
        'الجداول الالكترونية – Microsoft Excel (12 ساعة)',
        'قواعد البيانات – Microsoft Access (12 ساعة)',
        'العروض التقديمية – Microsoft Power Point (6 ساعات)',
        'الانترنت – Microsoft Internet (4 ساعات)',
      ],
    },
    scans: [
      {
        key: 'ar',
        label: { en: 'Certificate Scan', ar: 'صورة الشهادة' },
        src: withBasePath('assets/aistudio/________________ac041c62.jpg'),
        alt: {
          en: "Sana'a University Computer Driving License Diploma certificate and module list",
          ar: 'شهادة دبلوم رخصة جامعة صنعاء لقيادة الحاسوب وكشف الدورات التدريبية',
        },
      },
    ],
  },
  {
    id: 'laravel-beginners',
    title: {
      en: 'Laravel Framework for Beginners',
      ar: 'إطار العمل Laravel للمبتدئين',
    },
    credentialType: {
      en: 'CPD Certified Course Certificate',
      ar: 'شهادة دورة معتمدة (CPD Certified)',
    },
    issuer: {
      en: 'Alison',
      ar: 'منصة Alison',
    },
    verificationCode: '4620-34322974',
    note: {
      en: 'The uploaded image carries a SAMPLE preview watermark and has no award date printed on it.',
      ar: 'تظهر على هذه النسخة المرفقة علامة المعاينة (SAMPLE) دون تاريخ إصدار مطبوع.',
    },
    scans: [
      {
        key: 'en',
        label: { en: 'Certificate Scan', ar: 'صورة الشهادة' },
        src: withBasePath('assets/aistudio/________________99700fd7.jpg'),
        alt: {
          en: 'Alison certificate preview for Laravel Framework for Beginners',
          ar: 'نسخة معاينة شهادة إطار العمل Laravel للمبتدئين من منصة Alison',
        },
      },
    ],
  },
];
