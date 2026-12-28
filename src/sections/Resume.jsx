import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import CustomCursor from '../components/CustomCursor';
import html2pdf from 'html2pdf.js';

const LINKS = {
  email: 'kshitij.pandey.cg@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kshitij-pandey-b79617398/',
  github: 'https://github.com/Kshitij-Pandey2605',
  leetcode: 'https://leetcode.com/u/KshitijPandey2605/',
  x: 'https://x.com/KshitijPandey26',
};

const EDUCATION = [
  {
    school: 'Swaminarayan University',
    dates: '2025 \u2013 2029',
    degree: 'B.E. in Computer Engineering (Relevant: DSA, OOP, DBMS)',
    location: 'Gandhinagar, Gujarat',
  },
  {
    school: 'Govt. Model Sr. Sec. School',
    dates: '2023 \u2013 2025',
    degree: 'Class XII, Non-Medical (Physics, Chemistry, Math, CS)',
    location: 'Chandigarh, India',
  },
  {
    school: 'Global Wisdom Intl. School',
    dates: '2021 \u2013 2023',
    degree: 'Class X, Secondary Education',
    location: 'Mohali, India',
  },
];

const SKILLS = [
  {
    label: 'Languages',
    value: 'C, C++, Python, JavaScript (ES6+), TypeScript, SQL',
  },
  {
    label: 'Frontend & Mobile',
    value: 'React.js, Next.js, React Native, HTML5, CSS3, Tailwind CSS',
  },
  {
    label: 'Backend & Databases',
    value: 'Node.js, Express.js, REST APIs, PostgreSQL, Supabase, MongoDB, MySQL',
  },
  {
    label: 'Developer Tools & Cloud',
    value: 'Git, GitHub, Cypress, Postman, Figma, VS Code, Netlify, Vercel, Render',
  },
];

const OPEN_SOURCE = [
  {
    org: 'AsyncAPI (asyncapi/website)',
    status: 'Merged (Dec 2026)',
    role: 'Open-Source Contributor',
    prLabel: 'PR #6001',
    prUrl: 'https://github.com/asyncapi/website/pull/6001',
    bullets: [
      'Replaced hardcoded TSC board test fixtures with dynamic JSON config lookups in Cypress E2E tests.',
    ],
  },
  {
    org: 'FOSSASIA (fossasia/visdom-dev)',
    status: 'Approved, Open (Dec 2026)',
    role: 'Organization Member & Contributor',
    prLabel: 'PR #153',
    prUrl: 'https://github.com/fossasia/visdom-dev/pull/153',
    bullets: [
      'Added frontend unit tests for the legal page verifying rendered sections, query strings, and navigation state.',
    ],
  },
];

const PROJECTS = [
  {
    title: "CarbonSphere (HackOut'26, DA-IICT)",
    tech: 'React.js, Node.js, Express.js, PostgreSQL, Supabase',
    github: 'https://github.com/Kshitij-Pandey2605/HackOut_2k26',
    live: null,
    bullets: [
      'Architected a role-based CO2 utilization marketplace connecting suppliers, buyers, logistics partners, and admins using Supabase Auth and PostgreSQL Row Level Security (RLS).',
      'Implemented a weighted compatibility scoring engine combining purity (30%), quantity (25%), distance (20%), supplier trust score (15%), and historical success rate (10%).',
      'Built a fallback Carbon Opportunity Engine and route-cost logistics estimator to recommend alternative utilization pathways (greenhouses, algae, concrete, synthetic fuels) when no direct buyer matches.',
    ],
  },
  {
    title: "Premind AI (HackHertz'26, SSIT Gandhinagar)",
    tech: 'React, TypeScript, Tailwind CSS, Recharts',
    github: 'https://github.com/Kshitij-Pandey2605/HackHertz_2.0',
    live: null,
    bullets: [
      'Built a 16-screen document-to-study workspace supporting drag-and-drop uploads for PDF, PPT/PPTX, DOC/DOCX, and lecture notes.',
      'Implemented multi-level summaries (quick, detailed, exam-cram, chapter-wise), formula cards with variable breakdowns, searchable glossaries, flip flashcards, and difficulty-tiered quizzes with PDF/Markdown export.',
      'Decoupled UI components behind typed service interfaces and mock data layers so backend AI pipelines plug in without UI rewrites.',
    ],
  },
  {
    title: 'ContentCraft AI (CRAFTATHON 2025)',
    tech: 'React, Node.js, Express, MongoDB, OpenAI, JWT',
    github: 'https://github.com/Kshitij-Pandey2605/contentcraft-ai',
    live: 'https://contentcraft-ai-snowy.vercel.app/login',
    bullets: [
      'Engineered a full-stack AI content SaaS during a 36-hour hackathon integrating OpenAI GPT models for marketing copy, SEO blogs, tweets, and captions, cutting content creation time by 70%.',
      'Implemented JWT authentication with bcrypt password hashing, session persistence, and protected Express routes alongside modular tone/format/audience prompt controls.',
      'Built a user analytics dashboard tracking generation history, token usage, and archived projects per user in MongoDB collections with real-time Markdown preview and export.',
    ],
  },
  {
    title: 'FitLife AI',
    tech: 'React.js, Node.js, Express, MongoDB, Netlify, Render',
    github: 'https://github.com/Kshitij-Pandey2605/dietanalyzer-',
    live: 'https://dietanalyzer-fitlife.netlify.app',
    bullets: [
      'Built a full-stack health platform computing BMR/TDEE from biometric inputs to generate custom diet plans and workout routines.',
      'Designed validated Mongoose schemas and RESTful APIs in Node.js/Express with a responsive React macro-progress dashboard, deployed across Netlify and Render with strict CORS policies.',
    ],
  },
];

const ACHIEVEMENTS = [
  'Solved 200+ Data Structures & Algorithms problems on LeetCode (KshitijPandey2605) across arrays, trees, graphs, two-pointers, and dynamic programming; maintain 38+ public GitHub repositories.',
  "Competed in HackOut'26 (DA-IICT), HackHertz'26 (SSIT Gandhinagar), CRAFTATHON 2025 (36-hour hackathon), and Codefest Nationwide Hackathon (NIT Durgapur).",
  'Certifications: Software Dev Job Simulation (Forage \u2013 DATACOM), Introduction to JavaScript (SoloLearn), Introduction to C (SoloLearn), Intro to Generative AI Studio (Simplilearn).',
];

function SectionHeading({ title }) {
  return (
    <>
      <h2 className="resume-section-title">{title}</h2>
      <div className="resume-section-rule" />
    </>
  );
}

export default function ResumePage() {
  const navigate = useNavigate();

  const handleDownloadPDF = () => {
    const el = document.getElementById('resume-sheet');
    if (!el) return;

    const sheetRect = el.getBoundingClientRect();
    const scaleToInches = 8.5 / sheetRect.width;
    const linkAnnotations = Array.from(el.querySelectorAll('a[href]')).map((anchor) => {
      const rect = anchor.getBoundingClientRect();
      return {
        url: anchor.href,
        x: (rect.left - sheetRect.left) * scaleToInches,
        y: (rect.top - sheetRect.top) * scaleToInches,
        w: rect.width * scaleToInches,
        h: rect.height * scaleToInches,
      };
    });

    const opt = {
      margin: 0,
      filename: 'Kshitij_Pandey_Resume.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      pagebreak: { mode: ['avoid-all'] },
      html2canvas: {
        scale: 2,
        useCORS: true,
        scrollY: 0,
        onclone: (clonedDoc) => {
          const clonedSheet = clonedDoc.getElementById('resume-sheet');
          if (clonedSheet) {
            clonedSheet.style.boxShadow = 'none';
          }
          // html2canvas mis-measures vertical baseline for font-variant: small-caps;
          // switch to uppercase in the cloned DOM so the divider sits cleanly below text.
          clonedDoc.querySelectorAll('.resume-section-title').forEach((node) => {
            node.style.fontVariant = 'normal';
            node.style.textTransform = 'uppercase';
            node.style.fontSize = '9.2pt';
            node.style.lineHeight = '1.22';
          });
        },
      },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
    };

    html2pdf()
      .set(opt)
      .from(el)
      .toPdf()
      .get('pdf')
      .then((pdf) => {
        // Prevent a stray 2nd page caused by subpixel rounding in html2canvas
        while (pdf.internal.getNumberOfPages() > 1) {
          pdf.deletePage(pdf.internal.getNumberOfPages());
        }
        // Overlay real clickable PDF link annotations on page 1
        pdf.setPage(1);
        linkAnnotations.forEach(({ url, x, y, w, h }) => {
          if (url && w > 0 && h > 0 && y + h <= 11) {
            pdf.link(x, y, w, h, { url });
          }
        });
        pdf.save('Kshitij_Pandey_Resume.pdf');
      })
      .catch((err) => {
        console.error('PDF error:', err);
      });
  };

  return (
    <>
      <CustomCursor />

      <style>{`
        @import url('https://cdn.jsdelivr.net/gh/dreampulse/computer-modern-web-font@master/fonts.css');

        .resume-page-wrap {
          background: #111318;
          min-height: 100vh;
          padding: 24px 16px 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 10;
        }
        .resume-toolbar {
          width: 100%;
          max-width: 8.5in;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
          padding: 8px 14px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.09);
          box-sizing: border-box;
          font-family: system-ui, -apple-system, sans-serif;
        }
        .resume-sheet {
          width: 8.5in;
          min-height: auto;
          padding: 0.26in 0.42in;
          background: #ffffff;
          color: #111111;
          font-family: 'Computer Modern Serif', 'Latin Modern Roman', Georgia, serif;
          font-size: 9pt;
          line-height: 1.2;
          box-sizing: border-box;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);
          -webkit-font-smoothing: antialiased;
        }
        .resume-sheet a,
        .resume-sheet a:visited,
        .resume-sheet a:hover {
          color: #111111;
          text-decoration: underline;
          text-underline-offset: 2px;
        }
        .resume-header {
          text-align: center;
          margin-bottom: 4px;
        }
        .resume-name {
          font-size: 20pt;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          margin: 0 0 1px 0;
          line-height: 1.1;
          color: #111111;
        }
        .resume-contact {
          font-size: 8.7pt;
          line-height: 1.2;
          margin: 0;
          color: #111111;
        }
        .resume-section-title {
          display: block;
          font-size: 9.8pt;
          font-variant: small-caps;
          font-weight: 400;
          letter-spacing: 0.04em;
          line-height: 1.25;
          margin: 5.5px 0 0;
          padding: 0 0 4px 0;
          color: #111111;
        }
        .resume-section-rule {
          display: block;
          width: 100%;
          height: 0.75px;
          background-color: #111111;
          margin: 2px 0 3px;
        }
        .resume-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 12px;
        }
        .resume-sub-entry {
          margin-bottom: 3px;
        }
        .resume-sub-entry:last-child {
          margin-bottom: 0;
        }
        .resume-sub-entry .resume-row:first-child {
          margin-bottom: 1.5px;
        }
        .resume-sub-org {
          font-weight: 700;
        }
        .resume-sub-right {
          white-space: nowrap;
        }
        .resume-sub-role {
          font-style: italic;
        }
        .resume-sub-loc {
          font-style: italic;
          white-space: nowrap;
        }
        .resume-skills-list {
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .resume-skills-list li {
          margin-bottom: 1px;
        }
        .resume-skills-list li:last-child {
          margin-bottom: 0;
        }
        .resume-proj-entry {
          margin-bottom: 3px;
        }
        .resume-proj-entry:last-child {
          margin-bottom: 0;
        }
        .resume-proj-left {
          white-space: nowrap;
        }
        .resume-proj-links {
          white-space: nowrap;
        }
        .resume-summary-text {
          margin: 1px 0 0;
          max-width: 100%;
          font-size: 9.1pt;
          line-height: 1.23;
        }
        .resume-bullets {
          margin: 1.5px 0 0 14px;
          padding: 0;
          list-style-type: disc;
          list-style-position: outside;
          font-size: 8.85pt;
        }
        .resume-bullets li {
          display: list-item;
          line-height: 1.19;
          margin-bottom: 1px;
        }
        .resume-bullets li:last-child {
          margin-bottom: 0;
        }
        @media (max-width: 860px) {
          .resume-sheet {
            width: 100%;
            min-height: auto;
            padding: 18px;
          }
          .resume-proj-left {
            white-space: normal;
          }
        }
        @media print {
          @page {
            size: letter;
            margin: 0;
          }
          body {
            margin: 0;
            background: #ffffff;
          }
          .no-print {
            display: none !important;
          }
          .resume-page-wrap {
            padding: 0 !important;
            background: #ffffff !important;
            min-height: auto !important;
          }
          .resume-sheet {
            width: 8.5in !important;
            min-height: auto !important;
            padding: 0.26in 0.42in !important;
            box-shadow: none !important;
            background: #ffffff !important;
            margin: 0 !important;
          }
        }
      `}</style>

      {/* Resume Viewer */}
      <div id="resume-print-wrap" className="resume-page-wrap">
        {/* Action Bar (hidden on print) */}
        <div className="no-print resume-toolbar">
          <button
            onClick={() => navigate(-1)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              padding: '6px 14px',
              borderRadius: 8,
              background: 'transparent',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              color: '#d1d5db',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={13} /> Back
          </button>

          <span style={{ fontSize: 12, color: '#9ca3af', fontWeight: 500 }}>
            Kshitij Pandey — Resume
          </span>

          <div style={{ display: 'flex', gap: 9 }}>
            <button
              onClick={() => window.print()}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                padding: '6px 14px',
                borderRadius: 8,
                background: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#e5e7eb',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              <Printer size={13} /> Print
            </button>
            <button
              onClick={handleDownloadPDF}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                padding: '6px 14px',
                borderRadius: 8,
                background: '#1f2937',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              <Download size={13} /> Download PDF
            </button>
          </div>
        </div>

        <main id="resume-sheet" className="resume-sheet">
          {/* Header */}
          <header className="resume-header">
            <h1 className="resume-name">KSHITIJ PANDEY</h1>
            <p className="resume-contact">
              <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
              {' | '}
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              {' | '}
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              {' | '}
              <a href={LINKS.leetcode} target="_blank" rel="noopener noreferrer">
                LeetCode
              </a>
              {' | '}
              <a href={LINKS.x} target="_blank" rel="noopener noreferrer">
                X
              </a>
            </p>
          </header>

          {/* Summary */}
          <section>
            <SectionHeading title="Summary" />
            <p className="resume-summary-text">
              Computer Engineering undergraduate building end-to-end web and mobile products, from
              hackathon prototypes to production deployments. Contributes automated test coverage to
              AsyncAPI and FOSSASIA repositories alongside consistent problem-solving practice,
              seeking a software engineering internship.
            </p>
          </section>

          {/* Education */}
          <section>
            <SectionHeading title="Education" />
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="resume-sub-entry">
                <div className="resume-row">
                  <span className="resume-sub-org">{edu.school}</span>
                  <span className="resume-sub-right">{edu.dates}</span>
                </div>
                <div className="resume-row">
                  <span className="resume-sub-role">{edu.degree}</span>
                  <span className="resume-sub-loc">{edu.location}</span>
                </div>
              </div>
            ))}
          </section>

          {/* Technical Skills */}
          <section>
            <SectionHeading title="Technical Skills" />
            <ul className="resume-skills-list">
              {SKILLS.map((skill, idx) => (
                <li key={idx}>
                  <strong>{skill.label}:</strong> {skill.value}
                </li>
              ))}
            </ul>
          </section>

          {/* Open-Source Contributions */}
          <section>
            <SectionHeading title="Open-Source Contributions" />
            {OPEN_SOURCE.map((item, idx) => (
              <div key={idx} className="resume-sub-entry">
                <div className="resume-row">
                  <span className="resume-sub-org">{item.org}</span>
                  <span className="resume-sub-right">{item.status}</span>
                </div>
                <div className="resume-row">
                  <span className="resume-sub-role">{item.role}</span>
                  <span className="resume-sub-loc">
                    <a href={item.prUrl} target="_blank" rel="noopener noreferrer">
                      {item.prLabel}
                    </a>
                  </span>
                </div>
                <ul className="resume-bullets">
                  {item.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Projects */}
          <section>
            <SectionHeading title="Projects" />
            {PROJECTS.map((proj, idx) => (
              <div key={idx} className="resume-proj-entry">
                <div className="resume-row">
                  <span className="resume-proj-left">
                    <strong>{proj.title}</strong>
                    {' | '}
                    <em>{proj.tech}</em>
                  </span>
                  <span className="resume-proj-links">
                    {proj.github && (
                      <a href={proj.github} target="_blank" rel="noopener noreferrer">
                        GitHub
                      </a>
                    )}
                    {proj.github && proj.live && ' | '}
                    {proj.live && (
                      <a href={proj.live} target="_blank" rel="noopener noreferrer">
                        Live Demo
                      </a>
                    )}
                  </span>
                </div>
                <ul className="resume-bullets">
                  {proj.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Achievements & Certifications */}
          <section>
            <SectionHeading title="Achievements & Certifications" />
            <ul className="resume-bullets">
              {ACHIEVEMENTS.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </>
  );
}
