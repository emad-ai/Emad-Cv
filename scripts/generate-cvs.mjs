import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const CHROME = '/ms-playwright/chromium_headless_shell-1247/chrome-headless-shell-linux64/chrome-headless-shell';
const PORTRAIT_PATH = path.join(ROOT, 'public/assets/aistudio/________________700e4a9f.png');
const OUT_DIR = path.join(ROOT, 'public/cv');
const TMP_DIR = path.join(ROOT, '.tmp-cv');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

const portraitBase64 = fs.readFileSync(PORTRAIT_PATH).toString('base64');
const portraitSrc = `data:image/png;base64,${portraitBase64}`;

const sharedStyles = (isRtl) => `
  @page {
    size: A4;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    font-family: ${isRtl ? "'Noto Sans Arabic', 'Noto Kufi Arabic', sans-serif" : "'Noto Sans', 'Liberation Sans', sans-serif"};
    direction: ${isRtl ? 'rtl' : 'ltr'};
    color: #0B1628;
    background: #FFFFFF;
    font-size: 9.2pt;
    line-height: 1.5;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page {
    width: 210mm;
    min-height: 297mm;
    display: grid;
    grid-template-rows: auto 1fr auto;
    position: relative;
    overflow: hidden;
    page-break-after: always;
  }
  .page:last-child {
    page-break-after: auto;
  }
  .header {
    background: #0B1628;
    color: #FFFFFF;
    padding: 20px 30px 18px 30px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    border-bottom: 3px solid #D4AF37;
  }
  .header-info {
    flex: 1;
    min-width: 0;
  }
  .name {
    font-family: ${isRtl ? "'Noto Kufi Arabic', 'Noto Sans Arabic', sans-serif" : "'Noto Sans', sans-serif"};
    font-size: ${isRtl ? '18.5pt' : '20pt'};
    font-weight: 700;
    line-height: 1.25;
    color: #FFFFFF;
    margin-bottom: 4px;
  }
  .role {
    font-size: 10pt;
    font-weight: 600;
    color: #D4AF37;
    margin-bottom: 10px;
  }
  .contact-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 16px;
    font-size: 8.1pt;
    color: #E2E8F0;
  }
  .contact-row a {
    color: #E2E8F0;
    text-decoration: none;
  }
  .contact-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .contact-dot {
    color: #D4AF37;
    font-weight: 700;
  }
  .ltr {
    direction: ltr;
    unicode-bidi: isolate;
    display: inline-block;
  }
  .portrait-frame {
    width: 78px;
    height: 88px;
    border-radius: 6px;
    overflow: hidden;
    border: 2px solid #D4AF37;
    background: #FFFFFF;
    flex-shrink: 0;
  }
  .portrait-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    transform: scale(1.05);
  }
  .body-content {
    padding: 18px 30px 14px 30px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .two-col {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 20px;
    align-items: start;
  }
  .section {
    break-inside: avoid;
  }
  .section-title {
    font-family: ${isRtl ? "'Noto Kufi Arabic', 'Noto Sans Arabic', sans-serif" : "'Noto Sans', sans-serif"};
    font-size: 10.5pt;
    font-weight: 700;
    color: #0B1628;
    padding-bottom: 4px;
    margin-bottom: 8px;
    border-bottom: 1.5px solid #17365D;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .section-title::after {
    content: "";
    display: inline-block;
    width: 24px;
    height: 2px;
    background: #D4AF37;
  }
  .summary {
    font-size: 9pt;
    line-height: 1.62;
    color: #334155;
    text-align: ${isRtl ? 'right' : 'left'};
  }
  .edu-card {
    background: #F4F6F9;
    border: 1px solid #E2E8F0;
    border-radius: 6px;
    padding: 11px 14px;
  }
  .edu-degree {
    font-size: 9.8pt;
    font-weight: 700;
    color: #0B1628;
    margin-bottom: 2px;
  }
  .edu-meta {
    font-size: 8.6pt;
    color: #17365D;
    font-weight: 600;
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
    margin-top: 4px;
  }
  .edu-metric {
    font-family: 'JetBrains Mono', monospace;
    color: #9C7A14;
    font-weight: 700;
  }
  .skills-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 9px;
  }
  .skill-box {
    background: #F8FAFC;
    border: 1px solid #E2E8F0;
    border-radius: 5px;
    padding: 8px 11px;
    break-inside: avoid;
  }
  .skill-cat {
    font-size: 8.6pt;
    font-weight: 700;
    color: #17365D;
    margin-bottom: 3px;
  }
  .skill-list {
    font-size: 8.2pt;
    color: #334155;
    line-height: 1.5;
  }
  .project-item {
    border: 1px solid #E2E8F0;
    border-radius: 5px;
    padding: 9px 12px;
    margin-bottom: 8px;
    background: #FFFFFF;
    break-inside: avoid;
  }
  .project-item.featured {
    background: #F8FAFC;
    border-color: #CBD5E1;
  }
  .project-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 3px;
  }
  .project-title {
    font-size: 9.4pt;
    font-weight: 700;
    color: #0B1628;
  }
  .project-cat {
    font-size: 7.7pt;
    color: #17365D;
    font-weight: 600;
    white-space: nowrap;
  }
  .project-desc {
    font-size: 8.3pt;
    color: #334155;
    line-height: 1.52;
    margin-bottom: 4px;
  }
  .project-bullets {
    margin: 4px 0 4px 0;
    padding-${isRtl ? 'right' : 'left'}: 16px;
    font-size: 8pt;
    color: #334155;
    line-height: 1.48;
  }
  .project-bullets li {
    margin-bottom: 1.5px;
  }
  .project-tech {
    font-size: 7.8pt;
    color: #64748B;
    font-weight: 600;
  }
  .status-note {
    font-size: 7.7pt;
    color: #8A6D14;
    font-weight: 600;
    margin-top: 2px;
  }
  .list-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 5px 14px;
    font-size: 8.4pt;
    color: #334155;
    padding-${isRtl ? 'right' : 'left'}: 14px;
  }
  .list-simple {
    font-size: 8.4pt;
    color: #334155;
    line-height: 1.6;
    list-style: none;
  }
  .list-simple li {
    display: flex;
    justify-content: space-between;
    padding: 3px 0;
    border-bottom: 1px solid #F1F5F9;
  }
  .list-simple li:last-child {
    border-bottom: none;
  }
  .sub-header {
    background: #0B1628;
    color: #FFFFFF;
    padding: 11px 30px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 2px solid #D4AF37;
    font-size: 8.6pt;
  }
  .sub-header strong {
    font-family: ${isRtl ? "'Noto Kufi Arabic', 'Noto Sans Arabic', sans-serif" : "'Noto Sans', sans-serif"};
    font-size: 9.8pt;
  }
  .footer {
    padding: 9px 30px;
    border-top: 1px solid #E2E8F0;
    display: flex;
    justify-content: space-between;
    font-size: 7.6pt;
    color: #64748B;
    background: #F8FAFC;
  }
`;

const englishHtml = `<!doctype html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8" />
  <title>Emad Abdulhafeez Al-Adeep - CV</title>
  <style>${sharedStyles(false)}</style>
</head>
<body>
  <!-- PAGE 1 -->
  <div class="page">
    <header class="header">
      <div class="header-info">
        <h1 class="name">Emad Abdulhafeez Hassan Al-Adeep</h1>
        <div class="role">Computer &amp; Control Engineer | Software Developer</div>
        <div class="contact-row">
          <span class="contact-item"><span class="contact-dot">·</span> Ibb, Yemen</span>
          <span class="contact-item"><span class="contact-dot">·</span> <a href="tel:+967775914784" class="ltr">+967 775 914 784</a></span>
          <span class="contact-item"><span class="contact-dot">·</span> <a href="mailto:emadaladeep775@gmail.com">emadaladeep775@gmail.com</a></span>
          <span class="contact-item"><span class="contact-dot">·</span> <a href="https://github.com/emad-ai">github.com/emad-ai</a></span>
          <span class="contact-item"><span class="contact-dot">·</span> <a href="https://linkedin.com/in/aladecpemad">linkedin.com/in/aladecpemad</a></span>
        </div>
      </div>
      <div class="portrait-frame">
        <img src="${portraitSrc}" alt="Emad Abdulhafeez Hassan Al-Adeep" />
      </div>
    </header>

    <main class="body-content">
      <section class="section">
        <h2 class="section-title">Professional Summary</h2>
        <p class="summary">
          Computer and Control Engineer with a strong interest in web development, Android applications, network setup and administration, artificial intelligence, automation systems, and cybersecurity. Possessing a practical technical background in programming, networking, engineering software, and computer systems, motivated to continuously improve skills, gain hands-on experience, and contribute to innovative engineering and software projects.
        </p>
      </section>

      <section class="section">
        <h2 class="section-title">Education</h2>
        <div class="edu-card">
          <div class="edu-degree">Bachelor's Degree in Computer Engineering and Control</div>
          <div class="edu-meta">
            <span>Ibb University – Yemen</span>
            <span>·</span>
            <span>Graduation Year: <span class="edu-metric">2024</span></span>
            <span>·</span>
            <span>Final Grade: <span class="edu-metric">81.30%</span></span>
          </div>
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">Technical Skills</h2>
        <div class="skills-grid">
          <div class="skill-box">
            <div class="skill-cat">Programming Languages</div>
            <div class="skill-list">Python · MATLAB · C++ · C# · Java</div>
          </div>
          <div class="skill-box">
            <div class="skill-cat">Web Development</div>
            <div class="skill-list">HTML · CSS · JavaScript · PHP · MySQL · Laravel</div>
          </div>
          <div class="skill-box">
            <div class="skill-cat">Networking &amp; Systems</div>
            <div class="skill-list">TCP/IP · Routing &amp; Switching · OSPF · STP · VTP · Windows OS · Linux Basics · Network Troubleshooting · Network Administration</div>
          </div>
          <div class="skill-box">
            <div class="skill-cat">Artificial Intelligence</div>
            <div class="skill-list">Deep Learning Fundamentals · AI Integration · AI-Based Applications</div>
          </div>
          <div class="skill-box">
            <div class="skill-cat">Engineering Software</div>
            <div class="skill-list">SOLIDWORKS (3D Modeling &amp; Mechanical Design) · ANSYS (Engineering Simulation &amp; CFD Analysis) · Machine Planner (Engineering Design &amp; Planning)</div>
          </div>
          <div class="skill-box">
            <div class="skill-cat">Robotics &amp; Control</div>
            <div class="skill-list">ROS 2 (Robotics Development) · Automation Systems · Underwater Robotics Concepts</div>
          </div>
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">Key Projects</h2>

        <div class="project-item featured">
          <div class="project-head">
            <div class="project-title">Moayed Almrisi – Qat Auction Accounting System</div>
            <div class="project-cat">Android · Offline Accounting</div>
          </div>
          <p class="project-desc">
            A personal offline-first Android accounting application designed to manage a Qat auction brokerage business with automated financial workflows and local data persistence.
          </p>
          <ul class="project-bullets">
            <li>Daily auction transactions tracking individual sales, quantities, buyers (Al-Mujabireen), and suppliers (Al-Ra'iyah).</li>
            <li>Automatic financial calculations, buyer account ledgers, outstanding balances, and supplier payment tracking.</li>
            <li>Receipts, payment vouchers, expense management, daily/monthly reports, PDF export, and printable vouchers.</li>
            <li>Offline local database with built-in backup and restore functionality.</li>
          </ul>
          <div class="project-tech">Technologies: Kotlin · Android · Jetpack Compose · Room / SQLite</div>
          <div class="status-note">Status: Personal project under development (not publicly released).</div>
        </div>

        <div class="project-item featured">
          <div class="project-head">
            <div class="project-title">AI-SDDS – AI-Based Skin Disease Diagnosis System</div>
            <div class="project-cat">AI · Healthcare · Web &amp; Android</div>
          </div>
          <p class="project-desc">
            Graduation project utilizing artificial intelligence to support preliminary skin disease diagnosis across both a web application and an Android mobile application.
          </p>
          <div class="project-tech">Focus: Deep Learning Fundamentals · AI Integration · Web &amp; Android Development</div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <span>Emad Abdulhafeez Hassan Al-Adeep — Curriculum Vitae</span>
      <span>Page 1 of 2</span>
    </footer>
  </div>

  <!-- PAGE 2 -->
  <div class="page">
    <header class="sub-header">
      <strong>Emad Abdulhafeez Hassan Al-Adeep</strong>
      <span>Computer &amp; Control Engineer | Software Developer</span>
    </header>

    <main class="body-content">
      <section class="section">
        <h2 class="section-title">Additional Projects</h2>

        <div class="project-item">
          <div class="project-head">
            <div class="project-title">Underwater Search and Rescue Vehicle</div>
            <div class="project-cat">Robotics · AI · Engineering</div>
          </div>
          <p class="project-desc">
            An underwater robotic vehicle concept integrating cameras and artificial intelligence to assist underwater search and rescue operations.
          </p>
          <div class="project-tech">Focus: Robotics · Artificial Intelligence · Computer Vision · Engineering Design</div>
        </div>

        <div class="project-item">
          <div class="project-head">
            <div class="project-title">Student Management System</div>
            <div class="project-cat">Software · Database Systems</div>
          </div>
          <p class="project-desc">
            A structured software system designed to organize, store, and manage student information reliably using relational database operations.
          </p>
          <div class="project-tech">Technologies: Database Systems · MySQL · Software Engineering</div>
        </div>

        <div class="project-item">
          <div class="project-head">
            <div class="project-title">kidStyle</div>
            <div class="project-cat">Web Development · E-commerce</div>
          </div>
          <p class="project-desc">
            A modern e-commerce website for children's clothing designed with clear catalog browsing and responsive storefront layouts.
          </p>
          <div class="project-tech">Technologies: HTML · CSS · JavaScript · Responsive Web Design</div>
        </div>

        <div class="project-item">
          <div class="project-head">
            <div class="project-title">CityGuide</div>
            <div class="project-cat">Web Development · Tourism</div>
          </div>
          <p class="project-desc">
            An interactive city directory web application designed for travel discovery and organized local destination browsing.
          </p>
          <div class="project-tech">Technologies: HTML · CSS · JavaScript · Interactive UI</div>
        </div>

        <div class="project-item">
          <div class="project-head">
            <div class="project-title">FoodyPal</div>
            <div class="project-cat">Web Design · Frontend</div>
          </div>
          <p class="project-desc">
            A modern restaurant website template emphasizing clean menu presentation, visual hierarchy, and cross-device responsiveness.
          </p>
          <div class="project-tech">Technologies: HTML · CSS · JavaScript · Frontend Design</div>
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">Certificates</h2>
        <ul class="list-grid">
          <li>Networking Basics</li>
          <li>Introduction to Modern AI</li>
          <li>Introduction to Cybersecurity</li>
          <li>Sana'a University Computer Driving License</li>
          <li>Network Addressing and Basic Troubleshooting</li>
          <li>Laravel Framework for Beginners</li>
        </ul>
      </section>

      <section class="section">
        <h2 class="section-title">Engineering Interests</h2>
        <ul class="list-grid">
          <li>Robotics and Autonomous Systems</li>
          <li>Underwater Robotics</li>
          <li>Artificial Intelligence</li>
          <li>Computer Vision</li>
          <li>Network Engineering</li>
          <li>Cybersecurity</li>
          <li>Automation Systems</li>
          <li>Computational Fluid Dynamics (CFD)</li>
        </ul>
      </section>

      <div class="two-col">
        <section class="section">
          <h2 class="section-title">Languages</h2>
          <ul class="list-simple">
            <li><span><strong>Arabic</strong></span><span>Native</span></li>
            <li><span><strong>English</strong></span><span>Intermediate</span></li>
          </ul>
        </section>

        <section class="section">
          <h2 class="section-title">Soft Skills</h2>
          <ul class="list-grid" style="grid-template-columns: 1fr 1fr;">
            <li>Communication Skills</li>
            <li>Teamwork</li>
            <li>Creativity</li>
            <li>Problem-Solving</li>
            <li>Fast Learning</li>
            <li>Flexibility</li>
            <li style="grid-column: span 2;">Ability to Work Under Pressure</li>
          </ul>
        </section>
      </div>

      <section class="section">
        <div class="edu-card" style="background: #FFFFFF; border-color: #CBD5E1;">
          <div style="font-size: 8.6pt; color: #334155;">
            <strong style="color: #0B1628;">Online Profile &amp; Code:</strong>
            Public repositories and portfolio updates are available at
            <a href="https://github.com/emad-ai" style="color: #17365D; text-decoration: none; font-weight: 600;">github.com/emad-ai</a>
            and
            <a href="https://linkedin.com/in/aladecpemad" style="color: #17365D; text-decoration: none; font-weight: 600;">linkedin.com/in/aladecpemad</a>.
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <span>Emad Abdulhafeez Hassan Al-Adeep — Curriculum Vitae</span>
      <span>Page 2 of 2</span>
    </footer>
  </div>
</body>
</html>`;

const arabicHtml = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>عماد عبدالحافظ حسن حسن الأديب - السيرة الذاتية</title>
  <style>${sharedStyles(true)}</style>
</head>
<body>
  <!-- PAGE 1 -->
  <div class="page">
    <header class="header">
      <div class="header-info">
        <h1 class="name">عماد عبدالحافظ حسن حسن الأديب</h1>
        <div class="role">مهندس حاسوب وتحكم | مطور برمجيات</div>
        <div class="contact-row">
          <span class="contact-item"><span class="contact-dot">·</span> إب، اليمن</span>
          <span class="contact-item"><span class="contact-dot">·</span> <a href="tel:+967775914784" class="ltr">+967 775 914 784</a></span>
          <span class="contact-item"><span class="contact-dot">·</span> <a href="mailto:emadaladeep775@gmail.com" class="ltr">emadaladeep775@gmail.com</a></span>
          <span class="contact-item"><span class="contact-dot">·</span> <a href="https://github.com/emad-ai" class="ltr">github.com/emad-ai</a></span>
          <span class="contact-item"><span class="contact-dot">·</span> <a href="https://linkedin.com/in/aladecpemad" class="ltr">linkedin.com/in/aladecpemad</a></span>
        </div>
      </div>
      <div class="portrait-frame">
        <img src="${portraitSrc}" alt="عماد عبدالحافظ حسن حسن الأديب" />
      </div>
    </header>

    <main class="body-content">
      <section class="section">
        <h2 class="section-title">النبذة المهنية</h2>
        <p class="summary">
          مهندس حاسوب وتحكم شغوف بتطوير الويب، وتطبيقات أندرويد، وإعداد وإدارة الشبكات، والذكاء الاصطناعي، وأنظمة الأتمتة، والأمن السيبراني. أمتلك خلفية تقنية عملية في البرمجة، والشبكات، والبرمجيات الهندسية، وأنظمة الحاسوب، وأسعى باستمرار إلى تطوير مهاراتي واكتساب خبرة عملية والمساهمة في مشاريع تقنية وهندسية مبتكرة ضمن بيئة عمل احترافية.
        </p>
      </section>

      <section class="section">
        <h2 class="section-title">التعليم الأكاديمي</h2>
        <div class="edu-card">
          <div class="edu-degree">بكالوريوس في هندسة الحاسوب والتحكم</div>
          <div class="edu-meta">
            <span>جامعة إب – اليمن</span>
            <span>·</span>
            <span>سنة التخرج: <span class="edu-metric ltr">2024</span></span>
            <span>·</span>
            <span>المعدل النهائي: <span class="edu-metric ltr">81.30%</span></span>
          </div>
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">المهارات التقنية</h2>
        <div class="skills-grid">
          <div class="skill-box">
            <div class="skill-cat">البرمجة</div>
            <div class="skill-list"><span class="ltr">Python · MATLAB · C++ · C# · Java</span></div>
          </div>
          <div class="skill-box">
            <div class="skill-cat">تطوير الويب</div>
            <div class="skill-list"><span class="ltr">HTML · CSS · JavaScript · PHP · MySQL · Laravel</span></div>
          </div>
          <div class="skill-box">
            <div class="skill-cat">الشبكات والأنظمة</div>
            <div class="skill-list">TCP/IP · التوجيه والتبديل · OSPF · STP · VTP · أنظمة تشغيل Windows · أساسيات Linux · استكشاف أخطاء الشبكات · إدارة الشبكات</div>
          </div>
          <div class="skill-box">
            <div class="skill-cat">الذكاء الاصطناعي</div>
            <div class="skill-list">أساسيات التعلم العميق · دمج تقنيات الذكاء الاصطناعي · بناء التطبيقات المعتمدة على الذكاء الاصطناعي</div>
          </div>
          <div class="skill-box">
            <div class="skill-cat">البرمجيات الهندسية</div>
            <div class="skill-list">SOLIDWORKS (النمذجة ثلاثية الأبعاد والتصميم الميكانيكي) · ANSYS (المحاكاة الهندسية وتحليل CFD) · Machine Planner (التصميم والتخطيط الهندسي)</div>
          </div>
          <div class="skill-box">
            <div class="skill-cat">الروبوتات والتحكم</div>
            <div class="skill-list">ROS 2 (تطوير أنظمة الروبوتات) · أنظمة الأتمتة والتحكم · مفاهيم الروبوتات تحت الماء</div>
          </div>
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">المشاريع الرئيسية</h2>

        <div class="project-item featured">
          <div class="project-head">
            <div class="project-title">الحراج المحاسبي – مؤيد المريسي</div>
            <div class="project-cat">أندرويد · محاسبة دون إنترنت</div>
          </div>
          <p class="project-desc">
            تطبيق محاسبي شخصي لنظام أندرويد يعمل دون اتصال بالإنترنت، مصمم لإدارة أعمال وساطة ومزادات الحراج مع حسابات تلقائية وتخزين محلي آمن للبيانات.
          </p>
          <ul class="project-bullets">
            <li>إدارة عمليات الحراج اليومية والمبيعات الفردية والكميات والمشترين (المجابرين) والموردين (الرعية).</li>
            <li>حسابات مالية تلقائية وكشوف حساب للمشترين والأرصدة المتبقية ومتابعة دفعات الموردين.</li>
            <li>سندات القبض والصرف وإدارة المصروفات وتقارير يومية وشهرية مع تصدير PDF وسندات قابلة للطباعة.</li>
            <li>قاعدة بيانات محلية دون إنترنت مع إمكانية النسخ الاحتياطي والاستعادة.</li>
          </ul>
          <div class="project-tech">التقنيات: <span class="ltr">Kotlin · Android · Jetpack Compose · Room / SQLite</span></div>
          <div class="status-note">الحالة: مشروع شخصي قيد التطوير (غير منشور للعامة).</div>
        </div>

        <div class="project-item featured">
          <div class="project-head">
            <div class="project-title">AI-SDDS – نظام تشخيص الأمراض الجلدية بالذكاء الاصطناعي</div>
            <div class="project-cat">ذكاء اصطناعي · ويب وأندرويد</div>
          </div>
          <p class="project-desc">
            مشروع تخرج يستخدم الذكاء الاصطناعي للمساعدة في التشخيص الأولي للأمراض الجلدية من خلال تطبيق ويب وتطبيق أندرويد.
          </p>
          <div class="project-tech">المجال: أساسيات التعلم العميق · دمج الذكاء الاصطناعي · تطوير الويب وأندرويد</div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <span>عماد عبدالحافظ حسن حسن الأديب — السيرة الذاتية</span>
      <span>صفحة 1 من 2</span>
    </footer>
  </div>

  <!-- PAGE 2 -->
  <div class="page">
    <header class="sub-header">
      <strong>عماد عبدالحافظ حسن حسن الأديب</strong>
      <span>مهندس حاسوب وتحكم | مطور برمجيات</span>
    </header>

    <main class="body-content">
      <section class="section">
        <h2 class="section-title">مشاريع إضافية</h2>

        <div class="project-item">
          <div class="project-head">
            <div class="project-title">مركبة البحث والإنقاذ تحت الماء</div>
            <div class="project-cat">روبوتات · ذكاء اصطناعي · هندسة</div>
          </div>
          <p class="project-desc">
            مفهوم مركبة روبوتية تحت الماء تجمع بين الكاميرات والذكاء الاصطناعي لدعم مهام البحث والإنقاذ تحت الماء.
          </p>
          <div class="project-tech">المجال: الروبوتات · الذكاء الاصطناعي · الرؤية الحاسوبية · التصميم الهندسي</div>
        </div>

        <div class="project-item">
          <div class="project-head">
            <div class="project-title">نظام إدارة الطلاب</div>
            <div class="project-cat">تطوير برمجيات · قواعد بيانات</div>
          </div>
          <p class="project-desc">
            نظام برمجي مصمم لتنظيم وحفظ وإدارة معلومات الطلاب بكفاءة باستخدام عمليات قواعد البيانات العلائقية.
          </p>
          <div class="project-tech">التقنيات: أنظمة قواعد البيانات · <span class="ltr">MySQL</span> · هندسة البرمجيات</div>
        </div>

        <div class="project-item">
          <div class="project-head">
            <div class="project-title">kidStyle</div>
            <div class="project-cat">تطوير الويب · تجارة إلكترونية</div>
          </div>
          <p class="project-desc">
            موقع تجارة إلكترونية حديث لملابس الأطفال يتميز بتنظيم واضح للمنتجات وتجربة تصفح متجاوبة.
          </p>
          <div class="project-tech">التقنيات: <span class="ltr">HTML · CSS · JavaScript</span> · تصميم متجاوب</div>
        </div>

        <div class="project-item">
          <div class="project-head">
            <div class="project-title">CityGuide</div>
            <div class="project-cat">تطوير الويب · سياحة</div>
          </div>
          <p class="project-desc">
            دليل مدينة تفاعلي مخصص للسفر واستكشاف الوجهات وتنظيم المعلومات السياحية والمحلية.
          </p>
          <div class="project-tech">التقنيات: <span class="ltr">HTML · CSS · JavaScript</span> · واجهة تفاعلية</div>
        </div>

        <div class="project-item">
          <div class="project-head">
            <div class="project-title">FoodyPal</div>
            <div class="project-cat">تصميم الويب · واجهات أمامية</div>
          </div>
          <p class="project-desc">
            قالب موقع مطعم احترافي يركز على جمالية العرض ووضوح تنسيق قوائم الطعام والاستجابة لمختلف الشاشات.
          </p>
          <div class="project-tech">التقنيات: <span class="ltr">HTML · CSS · JavaScript</span> · تطوير الواجهات الأمامية</div>
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">الشهادات</h2>
        <ul class="list-grid">
          <li>أساسيات الشبكات (Networking Basics)</li>
          <li>مقدمة في الذكاء الاصطناعي الحديث</li>
          <li>مقدمة في الأمن السيبراني</li>
          <li>رخصة قيادة الحاسوب – جامعة صنعاء</li>
          <li>عنونة الشبكات واستكشاف الأخطاء الأساسية</li>
          <li>إطار العمل Laravel للمبتدئين</li>
        </ul>
      </section>

      <section class="section">
        <h2 class="section-title">الاهتمامات الهندسية</h2>
        <ul class="list-grid">
          <li>الروبوتات والأنظمة الذاتية</li>
          <li>الروبوتات تحت الماء</li>
          <li>الذكاء الاصطناعي</li>
          <li>الرؤية الحاسوبية</li>
          <li>هندسة الشبكات</li>
          <li>الأمن السيبراني</li>
          <li>أنظمة الأتمتة والتحكم</li>
          <li>ديناميكا الموائع الحسابية (CFD)</li>
        </ul>
      </section>

      <div class="two-col">
        <section class="section">
          <h2 class="section-title">اللغات</h2>
          <ul class="list-simple">
            <li><span><strong>العربية</strong></span><span>اللغة الأم</span></li>
            <li><span><strong>الإنجليزية</strong></span><span>متوسط</span></li>
          </ul>
        </section>

        <section class="section">
          <h2 class="section-title">المهارات الشخصية</h2>
          <ul class="list-grid" style="grid-template-columns: 1fr 1fr;">
            <li>مهارات التواصل</li>
            <li>العمل الجماعي</li>
            <li>الإبداع والابتكار</li>
            <li>حل المشكلات</li>
            <li>سرعة التعلم</li>
            <li>المرونة والتكيّف</li>
            <li style="grid-column: span 2;">القدرة على العمل تحت الضغط</li>
          </ul>
        </section>
      </div>

      <section class="section">
        <div class="edu-card" style="background: #FFFFFF; border-color: #CBD5E1;">
          <div style="font-size: 8.6pt; color: #334155;">
            <strong style="color: #0B1628;">الحسابات المهنية:</strong>
            المستودعات البرمجية العامة متاحة عبر
            <a href="https://github.com/emad-ai" class="ltr" style="color: #17365D; text-decoration: none; font-weight: 600;">github.com/emad-ai</a>
            وصفحة LinkedIn عبر
            <a href="https://linkedin.com/in/aladecpemad" class="ltr" style="color: #17365D; text-decoration: none; font-weight: 600;">linkedin.com/in/aladecpemad</a>.
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <span>عماد عبدالحافظ حسن حسن الأديب — السيرة الذاتية</span>
      <span>صفحة 2 من 2</span>
    </footer>
  </div>
</body>
</html>`;

const enHtmlPath = path.join(TMP_DIR, 'cv_en.html');
const arHtmlPath = path.join(TMP_DIR, 'cv_ar.html');
const enPdfPath = path.join(OUT_DIR, 'Emad_Al-Adeep_CV_EN.pdf');
const arPdfPath = path.join(OUT_DIR, 'Emad_Al-Adeep_CV_AR.pdf');

fs.writeFileSync(enHtmlPath, englishHtml, 'utf8');
fs.writeFileSync(arHtmlPath, arabicHtml, 'utf8');

function renderPdf(htmlPath, outPath) {
  execFileSync(
    CHROME,
    [
      '--headless',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--no-pdf-header-footer',
      `--print-to-pdf=${outPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: 'pipe' }
  );
}

renderPdf(enHtmlPath, enPdfPath);
renderPdf(arHtmlPath, arPdfPath);

// Also capture PNG preview shots of page 1 for visual verification
execFileSync(
  CHROME,
  [
    '--headless',
    '--no-sandbox',
    '--disable-gpu',
    '--window-size=900,1273',
    `--screenshot=${path.join(TMP_DIR, 'preview_en.png')}`,
    `file://${enHtmlPath}`,
  ],
  { stdio: 'pipe' }
);
execFileSync(
  CHROME,
  [
    '--headless',
    '--no-sandbox',
    '--disable-gpu',
    '--window-size=900,1273',
    `--screenshot=${path.join(TMP_DIR, 'preview_ar.png')}`,
    `file://${arHtmlPath}`,
  ],
  { stdio: 'pipe' }
);

for (const p of [enPdfPath, arPdfPath]) {
  const buf = fs.readFileSync(p);
  const magic = buf.subarray(0, 5).toString('ascii');
  console.log(`${path.basename(p)}: ${buf.length} bytes, header=${magic}`);
}
