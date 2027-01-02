import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ShieldCheck,
  Shield,
  ClipboardCheck,
  Cpu,
  Briefcase,
  Layers,
  Workflow,
  TrendingUp,
  BarChart3,
  Scale,
  Leaf,
  Users,
  Brain,
  Landmark,
  Wallet,
  Globe,
  FolderKanban,
  GitMerge,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  PhoneCall,
  FileCheck,
  Target
} from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import Button from '../components/ui/Button';
import { services, legalLimitationNote } from '../data/services';
import { contactDetails } from '../data/contact';
import { brandIdentity } from '../data/brand';

const iconMap = {
  ShieldCheck,
  Shield,
  ClipboardCheck,
  Cpu,
  Briefcase,
  Layers,
  Workflow,
  TrendingUp,
  BarChart3,
  Scale,
  Leaf,
  Users,
  Brain,
  Landmark,
  Wallet,
  Globe,
  FolderKanban,
  GitMerge
};

const divisionDetailsExtra = {
  'grow-shield': {
    targetAudience: 'Boards of Directors, Promoters, CFOs & Audit Committees seeking statutory certainty and risk protection.',
    commonProblems: [
      'Person-dependent compliance tracking with high risk of penalty defaults.',
      'Unstructured contractual and vendor risk visibility across departments.',
      'Lack of documented preventive controls and policy frameworks.'
    ],
    executionPhases: [
      { name: '1. Risk & Compliance Mapping', desc: 'Preliminary assessment of regulatory obligations and contractual risks.' },
      { name: '2. Control & Calendar Design', desc: 'Building compliance calendars, risk registers and mitigation frameworks.' },
      { name: '3. Monitoring & Coordination', desc: 'Ongoing compliance tracking and coordination with qualified legal professionals.' }
    ]
  },
  'grow-grc': {
    targetAudience: 'Enterprises and growing institutions establishing formal Governance, Risk & Compliance structures.',
    commonProblems: [
      'Unclear authority limits causing operational delays or unapproved commitments.',
      'Absence of an Enterprise Risk Register and Risk-Control Matrix.',
      'Inconsistent management review and escalation mechanisms.'
    ],
    executionPhases: [
      { name: '1. Governance Review', desc: 'Assessing roles, decision structures and current control environment.' },
      { name: '2. DoA & ERM Structuring', desc: 'Designing Delegation of Authority matrices, ERM registers and policies.' },
      { name: '3. Oversight Cadence', desc: 'Instituting governance reporting templates and review protocols.' }
    ]
  },
  'grow-assure': {
    targetAudience: 'Organisations preparing for internal reviews, external statutory audits, or certification assessments.',
    commonProblems: [
      'Disorganised records and missing audit trails prior to statutory or ISO scrutiny.',
      'Recurring audit observations with no Corrective & Preventive Action (CAPA) tracking.',
      'Weak internal control evidence across operational units.'
    ],
    executionPhases: [
      { name: '1. Readiness Assessment', desc: 'Preliminary record review and internal control gap identification.' },
      { name: '2. Evidence Standardisation', desc: 'Organising documentation checklists, CAPA trackers and evidence frameworks.' },
      { name: '3. Certification Coordination', desc: 'Management review preparation and coordination with independent auditors.' }
    ]
  },
  'grow-engine': {
    targetAudience: 'Founders, MDs, COOs and Department Heads battling daily chaos and person-dependent operations.',
    commonProblems: [
      'Work stalls whenever key personnel are absent or exit the organisation.',
      'Inconsistent execution quality across departments, shifts, or branches.',
      'Lack of documented SOPs, process maps and approval workflows.'
    ],
    executionPhases: [
      { name: '1. Process Assessment', desc: 'As-Is process mapping and operational bottleneck identification.' },
      { name: '2. SOP & Workflow Design', desc: 'Drafting SOP manuals, work instructions and responsibility matrices.' },
      { name: '3. Rollout & Standardisation', desc: 'Team orientation and workflow standardisation across functions.' }
    ]
  },
  'grow-consulting': {
    targetAudience: 'Entrepreneurs, MSMEs and management teams navigating strategic growth, restructuring, or market shifts.',
    commonProblems: [
      'Plateaued business growth despite strong promoter effort.',
      'Lack of structured business plans, feasibility checks, or restructuring roadmaps.',
      'Dispersed management priorities without clear strategic alignment.'
    ],
    executionPhases: [
      { name: '1. Business Health Audit', desc: 'Evaluating business model, market position and organisational challenges.' },
      { name: '2. Strategic Planning', desc: 'Formulating business plans, opportunity assessments and growth strategies.' },
      { name: '3. Advisory Execution', desc: 'Management advisory reviews and strategic partnership planning.' }
    ]
  },
  'grow-systems': {
    targetAudience: 'Business Owners, CEOs and Functional Heads needing clear visibility through KPIs, KRAs and MIS.',
    commonProblems: [
      'Decisions driven by intuition rather than accurate performance metrics.',
      'Departments operating without measurable scorecards or target tracking.',
      'Delayed, inconsistent reporting that slows management reviews.'
    ],
    executionPhases: [
      { name: '1. KPI Architecture', desc: 'Defining departmental KPIs, KRAs and functional scorecards.' },
      { name: '2. MIS & Dashboard Design', desc: 'Structuring management reporting templates and target trackers.' },
      { name: '3. Review Cadence', desc: 'Standardising management review mechanisms and performance tracking.' }
    ]
  },
  'grow-transform': {
    targetAudience: 'Growing businesses adopting ERP, CRM, workflow automation and digitised operations.',
    commonProblems: [
      'Investing in software platforms without clear business requirements (BRD).',
      'Manual spreadsheet-heavy workflows causing duplication and errors.',
      'Low team adoption after new ERP/CRM or digital tool rollouts.'
    ],
    executionPhases: [
      { name: '1. Digital Maturity Audit', desc: 'Assessing technology gaps and preparing ERP/CRM requirement specs.' },
      { name: '2. Roadmap & Evaluation', desc: 'Evaluating platforms, automation opportunities and integration plans.' },
      { name: '3. Partner & Change Coordination', desc: 'Coordinating implementation partners and user change-management.' }
    ]
  },
  'grow-marketing': {
    targetAudience: 'Businesses aiming to strengthen brand visibility, lead generation and structured marketing ROI.',
    commonProblems: [
      'Ad-hoc marketing campaigns with inconsistent brand positioning.',
      'Disjointed lead generation and weak customer engagement funnels.',
      'Lack of clear marketing KPIs and campaign performance tracking.'
    ],
    executionPhases: [
      { name: '1. Research & Positioning', desc: 'Competitor assessment, brand positioning and audience definition.' },
      { name: '2. Funnel & Campaign Design', desc: 'Building digital marketing roadmaps, content calendars and lead plans.' },
      { name: '3. Performance Monitoring', desc: 'Tracking campaign ROI and coordinating specialised marketing partners.' }
    ]
  },
  'grow-scale': {
    targetAudience: 'Enterprises exploring new markets, B2B channels, partnerships and geographic expansion.',
    commonProblems: [
      'Difficulty expanding beyond existing geographies or core customer segments.',
      'Unstructured B2B sales development and partner acquisition workflows.',
      'Lack of formal market-entry plans and channel governance.'
    ],
    executionPhases: [
      { name: '1. Opportunity Assessment', desc: 'Evaluating new markets, segments and expansion feasibility.' },
      { name: '2. Expansion Strategy', desc: 'Designing B2B acquisition plans, channel models and pitch frameworks.' },
      { name: '3. Growth Monitoring', desc: 'Tracking pipeline expansion and strategic partnership execution.' }
    ]
  },
  'grow-legal': {
    targetAudience: 'Organisations organising commercial agreements, NDAs, vendor contracts and legal documentation.',
    commonProblems: [
      'Informal or outdated vendor, customer and partnership contract templates.',
      'Missed agreement renewals and scattered legal correspondence.',
      'Lack of structured coordination with qualified advocates for contract reviews.'
    ],
    executionPhases: [
      { name: '1. Documentation Audit', desc: 'Organising existing agreements, NDAs and contractual risk observations.' },
      { name: '2. Lifecycle Structuring', desc: 'Creating contract management frameworks and renewal trackers.' },
      { name: '3. Qualified Legal Coordination', desc: 'Coordinating review and drafting with authorised legal professionals.' }
    ]
  },
  'grow-esg': {
    targetAudience: 'Forward-looking enterprises embedding environmental, social and governance practices into operations.',
    commonProblems: [
      'Lack of visibility into environmental, social and resource-efficiency risks.',
      'Increasing buyer/stakeholder expectations for documented ESG policies.',
      'Absence of structured sustainability KPIs and reporting frameworks.'
    ],
    executionPhases: [
      { name: '1. ESG Maturity Review', desc: 'Preliminary assessment of environmental, social and governance gaps.' },
      { name: '2. Policy & KPI Design', desc: 'Drafting ESG policy frameworks, risk registers and KPI templates.' },
      { name: '3. Sustainability Roadmap', desc: 'Planning resource efficiency and coordinating specialist ESG advisors.' }
    ]
  },
  'grow-people': {
    targetAudience: 'Growing organisations building structured HR policies, role clarity, training and retention systems.',
    commonProblems: [
      'Overlapping responsibilities due to missing job descriptions and org charts.',
      'Informal hiring, onboarding and employee performance evaluations.',
      'High attrition and skill gaps without structured training plans.'
    ],
    executionPhases: [
      { name: '1. Structure & Role Mapping', desc: 'Org structure review, job description library and workforce planning.' },
      { name: '2. HR Policy & Onboarding', desc: 'Building HR policy manuals, recruitment and induction frameworks.' },
      { name: '3. Capability & Performance', desc: 'Deploying competency matrices, training plans and review systems.' }
    ]
  },
  'grow-intelligence': {
    targetAudience: 'Modern businesses leveraging AI chatbots, business intelligence dashboards and intelligent automation.',
    commonProblems: [
      'Rich operational data trapped in silos without actionable BI dashboards.',
      'Repetitive support and reporting tasks consuming valuable team hours.',
      'Uncertainty on how to adopt AI responsibly, securely and cost-effectively.'
    ],
    executionPhases: [
      { name: '1. AI & Data Readiness', desc: 'Identifying practical AI use cases, BI needs and governance baselines.' },
      { name: '2. Architecture & Spec Design', desc: 'Designing chatbot specs, analytics frameworks and automation reports.' },
      { name: '3. Intelligent Rollout', desc: 'Coordinating AI/BI implementation partners and responsible usage.' }
    ]
  },
  'grow-capital': {
    targetAudience: 'Startups, MSMEs and growth enterprises exploring debt, working capital, or investor funding pathways.',
    commonProblems: [
      'Incomplete capital profiles and weak readiness checklists delaying funding.',
      'Limited visibility into suitable banking, NBFC, or investor ecosystems.',
      'Unstructured funding proposals and application coordination.'
    ],
    executionPhases: [
      { name: '1. Funding Readiness', desc: 'Preliminary capital assessment and documentation readiness checklists.' },
      { name: '2. Opportunity Mapping', desc: 'Matching capital needs with banking, NBFC and investor ecosystems.' },
      { name: '3. Proposal Coordination', desc: 'Coordinating proposals, introductions and transaction documentation.' }
    ]
  },
  'grow-finance': {
    targetAudience: 'Businesses strengthening budgeting, cash-flow discipline, working capital and financial MIS.',
    commonProblems: [
      'Profitability leaks due to poor cost tracking and budget variance blindspots.',
      'Working capital stress and unmonitored cash-flow cycles.',
      'Weak financial internal controls and bookkeeping process gaps.'
    ],
    executionPhases: [
      { name: '1. Financial Health Review', desc: 'Cash-flow, working capital, cost and profitability diagnostics.' },
      { name: '2. Control & MIS Design', desc: 'Structuring budgets, financial MIS, variance reports and control matrices.' },
      { name: '3. CA & CFO Coordination', desc: 'Supporting improvement roadmaps alongside qualified CAs and tax pros.' }
    ]
  },
  'grow-global': {
    targetAudience: 'Manufacturers, traders and exporters optimising procurement, supply chain, logistics and global trade.',
    commonProblems: [
      'Fragmented supplier evaluation, inventory imbalances and logistics delays.',
      'Lack of export readiness, foreign buyer identification, or trade compliance maps.',
      'High procurement costs and supply-chain vulnerabilities.'
    ],
    executionPhases: [
      { name: '1. Supply Chain & Trade Audit', desc: 'Assessing procurement workflows, inventory and export/import readiness.' },
      { name: '2. Sourcing & Market Roadmap', desc: 'Designing supplier matrices, logistics plans and global entry strategies.' },
      { name: '3. Global Partner Facilitation', desc: 'Facilitating buyer/supplier connections and trade documentation coordination.' }
    ]
  },
  'grow-projects': {
    targetAudience: 'Organisations executing strategic transformations, technology rollouts, or multi-team initiatives.',
    commonProblems: [
      'Strategic plans failing during execution due to unclear milestones and WBS.',
      'Budget overruns, vendor misalignment and unmonitored project risks.',
      'No structured closure or post-implementation review.'
    ],
    executionPhases: [
      { name: '1. Charter & Scope Definition', desc: 'Defining project charters, WBS, schedules and responsibility matrices.' },
      { name: '2. Execution & Risk Control', desc: 'Tracking milestones, budgets, vendors and issue registers.' },
      { name: '3. Closure & Review', desc: 'Managing change adoption and post-implementation review reports.' }
    ]
  },
  'grow-ma': {
    targetAudience: 'Promoters, investors and corporates exploring acquisitions, divestments, JVs, or restructuring.',
    commonProblems: [
      'Lack of structured Information Memorandums and target/buyer readiness.',
      'Unorganised financial and operational due-diligence documentation.',
      'Disjointed coordination across valuers, CAs, lawyers and advisors.'
    ],
    executionPhases: [
      { name: '1. M&A Readiness & Targeting', desc: 'Readiness assessment, target/sale profiles and confidentiality frameworks.' },
      { name: '2. Diligence & Valuation Support', desc: 'Coordinating valuation inputs, diligence checklists and transaction advisors.' },
      { name: '3. Integration Planning', desc: 'Supporting deal tracking and post-merger integration roadmaps.' }
    ]
  }
};

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug || s.id === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const Icon = iconMap[service.icon] || ShieldCheck;
  const extra = divisionDetailsExtra[service.id] || divisionDetailsExtra['grow-shield'];
  const otherServices = services.filter((s) => s.id !== service.id);

  return (
    <PageLayout
      title={`${service.code} – ${service.title} | ${brandIdentity.shortName}`}
      description={`${service.title} by ${brandIdentity.officialName}: ${service.overview}`}
    >
      {/* Top Breadcrumb Header */}
      <section className="bg-slate-950 text-white border-b border-slate-800 py-12 lg:py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
            <Link to="/services" className="hover:text-amber-400 transition-colors flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All 18 Divisions</span>
            </Link>
            <span>/</span>
            <span className="text-amber-300 font-bold">{service.number}. {service.code}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {service.image && (
              <div className="order-first lg:order-last lg:col-span-4">
                <div className="rounded-3xl overflow-hidden border-2 border-amber-400/40 bg-[#050817] shadow-2xl">
                  <img
                    src={service.image}
                    alt={`${service.code} official emblem`}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            )}

            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  <Icon className="w-3.5 h-3.5" />
                  <span>Division {service.number} • {service.clusterLabel}</span>
                </div>
              </div>
              <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                {service.code}: <span className="text-amber-400">{service.title}</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
                {service.overview}
              </p>

              <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-2">
                <Button to="/contact" variant="gold" size="md" icon={ArrowRight} className="w-full sm:w-auto">
                  Request Diagnostic for {service.code}
                </Button>
                <Button to="/audit" variant="outline" size="md" className="border-slate-700 text-white hover:bg-slate-900 w-full sm:w-auto">
                  Run Systems Health Audit
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Content Area */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Business Objective Spotlight */}
              <div className="p-5 sm:p-6 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                <Target className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block mb-1">
                    Business Objective
                  </span>
                  <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                    {service.businessObjective}
                  </p>
                </div>
              </div>

              {/* 1. Key Services */}
              <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 block">
                      Scope of Engagement
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                      Key Services Delivered
                    </h2>
                  </div>
                </div>

                {service.serviceGroups ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.serviceGroups.map((group) => (
                      <div key={group.code} className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2.5">
                        <h3 className="font-display text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
                          <span className="text-amber-700 font-mono mr-1.5">{group.code}.</span>
                          {group.title}
                        </h3>
                        <div className="space-y-1.5">
                          {group.items.map((item, idx) => (
                            <div key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.capabilities.map((cap, idx) => (
                      <div key={idx} className="p-3 rounded-2xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 flex items-start gap-2.5 shadow-xs">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 2. Key Deliverables */}
              <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 block">
                      Tangible Outputs
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                      Key Deliverables
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {service.deliverables.map((deliv, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-md bg-slate-950 text-amber-400 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Common Organizational Challenges Addressed */}
              <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border border-slate-800">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block mb-2">
                  Target Friction Points
                </span>
                <h3 className="font-display text-xl font-bold text-white mb-6">
                  Key Organizational Challenges Addressed:
                </h3>

                <div className="space-y-3">
                  {extra.commonProblems.map((prob, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-slate-300">{prob}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Phased Implementation Roadmap */}
              <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-xl space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 block mb-0.5">
                      Execution Blueprint
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      3-Stage Implementation Approach
                    </h3>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
                    Phased Methodology
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 relative">
                  {extra.executionPhases.map((phase, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between relative hover:border-amber-400/50 transition-colors">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-xs font-bold text-amber-400">
                            PHASE 0{idx + 1}
                          </span>
                          {idx < 2 && (
                            <span className="text-slate-500 font-bold hidden md:inline text-xs">
                              →
                            </span>
                          )}
                        </div>
                        <h4 className="font-display text-sm font-bold text-white mb-2">
                          {phase.name}
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {phase.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Legal & Service Delivery Disclaimer */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed space-y-1.5">
                <strong className="block font-bold">Regulatory & Service Delivery Disclaimer:</strong>
                <p>{service.legalDisclaimer || legalLimitationNote.statement}</p>
              </div>

            </div>

            {/* Right Sticky Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Ideal Audience Card */}
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  Ideal For:
                </span>
                <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
                  {extra.targetAudience}
                </p>
              </div>

              {/* Direct Booking Box */}
              <div className="p-6 rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-xl space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400 block">
                  Confidential Consultation
                </span>
                <h3 className="font-display text-lg font-bold text-white">
                  Discuss {service.code} For Your Enterprise
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Book a direct advisory discussion with principal consultants to scope deliverables and timeline.
                </p>
                <Button to="/contact" variant="gold" size="sm" icon={ArrowRight} className="w-full">
                  Initiate Inquiry
                </Button>
                <div className="pt-3 border-t border-slate-800 text-center">
                  <a href={`tel:${contactDetails.phone}`} className="text-xs font-semibold text-slate-300 hover:text-amber-400 transition-colors flex items-center justify-center gap-2">
                    <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                    <span>Direct: {contactDetails.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Other 17 Divisions Links (2-col compact grid on mobile, scrollable list on desktop) */}
              <div className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-sm">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-3">
                  Explore Other Divisions ({otherServices.length}):
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5 lg:max-h-[420px] lg:overflow-y-auto lg:pr-1">
                  {otherServices.map((oth) => (
                    <Link
                      key={oth.id}
                      to={`/services/${oth.slug}`}
                      className="p-2 sm:p-2.5 rounded-xl text-[11px] sm:text-xs font-semibold text-slate-700 bg-slate-50 lg:bg-transparent hover:bg-slate-100 hover:text-slate-950 flex items-center justify-between gap-1 transition-colors border border-slate-200/70 lg:border-transparent hover:border-slate-200"
                    >
                      <span className="truncate">
                        <span className="font-mono text-[10px] text-amber-700 mr-1">{oth.number}</span>
                        {oth.code.replace('GROW ', '')}
                      </span>
                      <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400 shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </PageLayout>
  );
}
