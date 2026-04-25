import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ExternalLink,
  Lightbulb,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Rocket,
  Target,
  TrendingUp,
  Users,
  X
} from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const summary = "Financial Analyst with experience in credit risk assessment, financial analysis, and reporting across banking and tax environments, supporting data-driven lending and compliance decisions. Evaluated 50+ lending cases per month using financial statements, cash flow analysis, and profitability metrics, strengthening risk assessment and decision consistency. Prepared and reviewed 100+ federal and state tax returns with 100% compliance while leveraging Advanced Excel and Power BI to improve reporting efficiency, including financial statement preparation and audit preparation.";

  const experience = [
    {
      company: "H&R Block",
      role: "Tax Professional",
      location: "Rochester, NY",
      dates: "Nov. 2025 - Present",
      highlights: [
        "Reviewed client financial information, income documents, and tax records to prepare 100+ accurate individual tax returns, including Sales & Use Tax and Hotel Occupancy Tax filings, in compliance with IRS and state guidelines.",
        "Analyzed W-2s, 1099s, prior returns, and supporting financial documentation to validate income, deductions, and reporting accuracy across client filings, ensuring adherence to accounting principles.",
        "Identified and resolved discrepancies across 50+ client financial records, strengthening documentation completeness and reducing filing inconsistencies through diligent financial error correction.",
        "Partnered with 75+ clients to gather, verify, and organize financial data, supporting reporting accuracy, documentation quality, compliance-driven financial analysis, and robust financial reporting."
      ]
    },
    {
      company: "ICICI Bank",
      role: "Credit Manager",
      location: "India",
      dates: "May 2022 - Oct. 2023",
      highlights: [
        "Drove credit evaluation across 800+ lending cases by applying strong financial analysis to borrower financial statements, cash flows, profitability metrics, and profiles to inform lending and risk decisions.",
        "Assessed credit risk and recommended loan eligibility, exposure limits, and approval actions in line with internal underwriting policies and portfolio risk standards, adhering to established accounting principles.",
        "Examined borrower financial health and repayment capacity to identify risk trends, evaluate credit exposure, and support timely loan assessment decisions, including thorough expenditure review.",
        "Partnered with cross-functional stakeholders to validate 500+ financial documents and support credit review, regulatory compliance, and documentation control processes, contributing to accurate financial reporting."
      ]
    },
    {
      company: "Zahid Imran & Co.",
      role: "Accounting & Tax Intern",
      location: "India",
      dates: "Jun. 2020 - Jan. 2021",
      highlights: [
        "Prepared 25+ financial statements, including Profit & Loss Statements and Income Journal Entries, along with journal entries and account reconciliations to support financial reporting accuracy, ledger integrity, and month-end accounting processes.",
        "Reviewed audit documentation and verified 50+ financial records to support compliance, reporting accuracy, and internal financial control processes, assisting with year-end audit preparation."
      ]
    }
  ];

  const projects = [
    {
      title: "Credit Risk Assessment Portfolio",
      subtitle: "Banking Lending Review",
      category: "Credit Risk",
      introduction: "Applied financial statement analysis, cash flow review, borrower profiling, and profitability metrics to support lending decisions across high-volume credit cases.",
      problem: "Lending decisions require consistent evaluation of repayment capacity, credit exposure, documentation quality, and borrower financial health.",
      objective: "Strengthen credit decision quality by applying structured financial analysis and underwriting standards across loan assessments.",
      methodology: [
        "Reviewed borrower financial statements, cash flow trends, repayment capacity, and profitability metrics.",
        "Evaluated loan eligibility, exposure limits, and approval recommendations against internal underwriting policies.",
        "Validated borrower documentation with cross-functional teams to support credit review and regulatory compliance."
      ],
      results: [
        "Supported evaluation across 800+ lending cases.",
        "Evaluated 50+ lending cases per month with consistent risk assessment practices.",
        "Validated 500+ financial documents for credit review and documentation control."
      ],
      conclusion: "Delivered credit risk analysis that helped inform data-driven lending decisions and maintain portfolio risk standards.",
      link: ""
    },
    {
      title: "Tax Filing & Compliance Reporting",
      subtitle: "Individual, Sales & Use Tax, and Hotel Occupancy Tax",
      category: "Tax Compliance",
      introduction: "Prepared and reviewed tax filings by analyzing client financial records, income documents, prior returns, and supporting documentation.",
      problem: "Accurate tax reporting depends on complete financial documentation, discrepancy resolution, and careful adherence to IRS and state guidelines.",
      objective: "Prepare accurate, compliant returns while improving documentation quality and reducing filing inconsistencies.",
      methodology: [
        "Analyzed W-2s, 1099s, prior returns, income records, and supporting financial documentation.",
        "Prepared individual federal and state tax returns, including Sales & Use Tax and Hotel Occupancy Tax filings.",
        "Resolved financial record discrepancies and organized client documentation for compliant reporting."
      ],
      results: [
        "Prepared and reviewed 100+ tax returns with 100% compliance.",
        "Resolved discrepancies across 50+ client financial records.",
        "Partnered with 75+ clients to gather, verify, and organize financial data."
      ],
      conclusion: "Improved reporting accuracy and documentation completeness across client tax filings.",
      link: ""
    },
    {
      title: "Financial Statement & Audit Preparation",
      subtitle: "Accounting, Reconciliation, and Year-End Support",
      category: "Accounting",
      introduction: "Prepared financial statements, journal entries, account reconciliations, and audit documentation to support month-end and year-end accounting workflows.",
      problem: "Reliable reporting requires accurate ledger records, complete reconciliations, and audit-ready documentation.",
      objective: "Support financial reporting accuracy, ledger integrity, and internal control processes.",
      methodology: [
        "Prepared Profit & Loss Statements, Income Journal Entries, journal entries, and account reconciliations.",
        "Reviewed audit documentation and verified financial records for reporting accuracy.",
        "Supported month-end accounting processes and year-end audit preparation."
      ],
      results: [
        "Prepared 25+ financial statements.",
        "Verified 50+ financial records for compliance and reporting accuracy.",
        "Supported internal financial control processes and audit readiness."
      ],
      conclusion: "Strengthened financial reporting discipline through accurate statements, reconciliations, and audit preparation support.",
      link: ""
    },
    {
      title: "Reporting Efficiency & Data Integration",
      subtitle: "Advanced Excel, Power BI, QuickBooks, Sage 300, and GoSystem Tax",
      category: "Reporting Tools",
      introduction: "Used accounting, tax, and reporting tools to organize financial data, support analysis, and improve reporting efficiency.",
      problem: "Financial teams need clean data flow, reliable reporting outputs, and practical tooling across tax, accounting, and hotel accounting environments.",
      objective: "Improve financial reporting efficiency through structured data imports, exports, integration, and analysis workflows.",
      methodology: [
        "Used Advanced Excel, pivot tables, VLOOKUP, and Power BI to support analysis and reporting.",
        "Worked with QuickBooks, GoSystem Tax, Sage 300, ACCPAC, and ProfitSword across accounting and tax workflows.",
        "Supported data import, data export, and data integration for financial reporting and documentation."
      ],
      results: [
        "Improved reporting efficiency across tax, credit, and accounting workflows.",
        "Supported financial statement preparation, audit preparation, and compliance-driven reporting.",
        "Organized financial data for cleaner analysis and documentation control."
      ],
      conclusion: "Combined finance domain knowledge with reporting tools to create cleaner, more reliable financial outputs.",
      link: ""
    }
  ];

  const skillCategories = [
    {
      icon: Target,
      title: 'Financial Analysis',
      skills: ['Financial Statement Analysis', 'Cash Flow Analysis', 'Credit Risk Assessment', 'Budgeting', 'Variance Analysis', 'Expenditure Review']
    },
    {
      icon: TrendingUp,
      title: 'Accounting & Reporting',
      skills: ['GAAP', 'Financial Reporting', 'Journal Entries', 'Account Reconciliation', 'General Ledger', 'Month-End Close', 'Accounting Principles', 'Financial Statement Preparation', 'Profit & Loss Statements', 'Income Journal Entries', 'Financial Error Correction', 'Inventory Management', 'Balance Sheet Reconciliation', 'Fixed Asset Management', 'Bank Reconciliation', 'Audit Preparation', 'Hotel Accounting']
    },
    {
      icon: Users,
      title: 'Tax & Compliance',
      skills: ['Federal Tax Preparation', 'State Tax Preparation', 'IRS Compliance', 'Tax Documentation Review', 'Individual Tax Filings', 'Sales & Use Tax', 'Hotel Occupancy Tax']
    },
    {
      icon: Lightbulb,
      title: 'Tools',
      skills: ['Advanced Excel', 'Pivot Tables', 'VLOOKUP', 'Power BI', 'QuickBooks', 'GoSystem Tax', 'Sage 300', 'ACCPAC', 'ProfitSword', 'Data Import', 'Data Export', 'Data Integration']
    }
  ];

  const education = [
    {
      school: "Rochester Institute of Technology",
      degree: "Master of Science, Accounting and Analytics",
      location: "Rochester, NY",
      dates: "May 2025",
      details: "Graduate study focused on accounting, analytics, financial reporting, and data-driven decision support."
    },
    {
      school: "Hemchand Yadav Vishwavidyalaya",
      degree: "Bachelor of Commerce, Accounting and Finance",
      location: "India",
      dates: "May 2020",
      details: "Undergraduate study in accounting, finance, taxation, and commerce fundamentals."
    }
  ];

  const papers = [
    // Add published papers below when available.
  ];

  const certifications = [
    {
      title: "Certified Public Accountant (CPA)",
      platform: "In Progress",
      description: "CPA credential in progress, focused on accounting, audit, tax, and financial reporting standards.",
      link: ""
    },
    {
      title: "Cost and Management Accountant (CMA)",
      platform: "Certification",
      description: "Certification covering cost accounting, management accounting, financial planning, and performance analysis.",
      link: ""
    },
    {
      title: "Post Graduate Certificate in International Accounting & Analytics",
      platform: "Certificate Program",
      description: "Post-graduate credential focused on international accounting practices and analytics-driven reporting.",
      link: ""
    },
    {
      title: "AICPA Tax Staff Essentials Program",
      platform: "AICPA",
      description: "Tax training program covering tax preparation fundamentals, compliance workflows, and documentation review.",
      link: ""
    }
  ];

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', 'projects', 'skills', 'education', ...(papers.length > 0 ? ['papers'] : []), 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-cream overflow-x-auto">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl md:text-2xl font-display text-black tracking-wide">
              EFFAT NAAZ
            </div>

            <div className="hidden md:flex space-x-8">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                { id: 'certifications', label: 'Certificate' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id
                    ? "text-black font-medium"
                    : "text-brown hover:text-black"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              className="md:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                { id: 'certifications', label: 'Certificate' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="mb-12">
              <img
                src="images/image.png"
                alt="Effat Naaz"
                className="w-36 h-36 rounded-full mx-auto mb-6 object-cover border-4 border-brown/30 shadow-lg"
              />
            </div>
            <h1 className="text-5xl md:text-6xl font-display text-black mb-6 tracking-wide">
              EFFAT NAAZ
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              Accountant | Credit Risk, Financial Analysis & Reporting
            </div>
            <div className="text-sm uppercase tracking-[0.3em] text-brown/80 mb-1">
              ROCHESTER, NY, USA
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                VIEW EXPERIENCE
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                CONTACT
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'TAX RETURNS PREPARED', value: '100+', detail: 'Federal & State Compliance' },
              { label: 'LENDING CASES REVIEWED', value: '800+', detail: 'Credit Risk Assessment' },
              { label: 'DOCUMENTS VALIDATED', value: '500+', detail: 'Credit & Reporting Control' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <ChevronDown
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Accountant and financial analyst specializing in credit risk, tax compliance, financial reporting, and audit preparation across banking and tax environments.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Target,
                title: 'Credit Risk',
                detail: 'Evaluated borrower financial statements, cash flows, repayment capacity, profitability metrics, and credit exposure to support data-driven lending decisions.'
              },
              {
                icon: Rocket,
                title: 'Tax Compliance',
                detail: 'Prepared and reviewed 100+ federal and state tax returns with 100% compliance, including Sales & Use Tax and Hotel Occupancy Tax filings.'
              },
              {
                icon: Lightbulb,
                title: 'Financial Reporting',
                detail: 'Prepared financial statements, journal entries, account reconciliations, and audit documentation while using Advanced Excel and Power BI to improve reporting efficiency.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Accounting, tax, credit risk, and financial reporting experience across banking, tax services, and public accounting environments.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location} | {role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">-</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Selected finance, tax, credit risk, and reporting work highlights.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">
                  {project.subtitle}
                </p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">
                  {project.introduction}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in detailed finance, tax, or reporting experience?
              <button
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out for additional details.
              </button>
            </p>
          </div>
        </div>
      </section>

      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">
                  {projects[selectedProject].subtitle}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">INTRODUCTION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].introduction}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">PROBLEM STATEMENT</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].problem}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">OBJECTIVE</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].objective}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">METHODOLOGY</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].methodology.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">-</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">RESULTS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].results.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">-</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">CONCLUSION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].conclusion}
                </p>
              </div>
              {projects[selectedProject].link && (
                <div>
                  <h3 className="text-lg font-display text-black mb-3 tracking-wide">LINK</h3>
                  <a
                    href={projects[selectedProject].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                  >
                    View Project
                    <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Financial analysis, accounting, tax compliance, reporting, and financial systems expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-black mb-6 tracking-wide">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{edu.school}</h3>
                    <p className="text-brown font-medium">{edu.degree}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {edu.location} | {edu.dates}
                  </div>
                </div>
                <p className="text-brown leading-relaxed font-light">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {papers.length > 0 && (
        <section id="papers" className="py-24 bg-cream">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-display text-black mb-6 tracking-wide">PAPERS PUBLISHED</h2>
              <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
              <p className="text-lg text-brown max-w-2xl mx-auto font-light">
                Research and publications in accounting, finance, tax, and analytics.
              </p>
            </div>
            <div className="space-y-8">
              {papers.map((paper, index) => (
                <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                  <h3 className="text-xl font-display text-black tracking-wide mb-2">{paper.title}</h3>
                  <p className="text-brown font-medium mb-2">{paper.publication} | {paper.year}</p>
                  <a
                    href={paper.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brown font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                  >
                    View Paper <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="certifications" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-black mb-6 tracking-wide">CERTIFICATIONS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-2xl font-display text-black tracking-wide">{cert.title}</h3>
                <p className="text-brown font-medium">{cert.platform}</p>
                <p className="text-brown leading-relaxed font-light">{cert.description}</p>
                {cert.link && (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline">
                    View Certificate <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display mb-8 tracking-wide">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let's discuss accounting, credit risk, financial analysis, reporting, or tax compliance opportunities.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a
                href="tel:+15853703786"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +1 (585) 370-3786
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://www.linkedin.com/in/effat-naaz-4a1879229/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a
                href="mailto:effatnaaz03@outlook.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                effatnaaz03@outlook.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            Copyright 2025 Effat Naaz | Accounting, Credit Risk & Financial Reporting.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
