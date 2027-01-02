import growShieldImg from '../assets/images/divisions/grow-shield.jpg';
import growGrcImg from '../assets/images/divisions/grow-grc.jpg';
import growAssureImg from '../assets/images/divisions/grow-assure.jpg';
import growEngineImg from '../assets/images/divisions/grow-engine.jpg';
import growConsultingImg from '../assets/images/divisions/grow-consulting.jpg';
import growSystemsImg from '../assets/images/divisions/grow-systems.jpg';
import growTransformImg from '../assets/images/divisions/grow-transform.jpg';
import growMarketingImg from '../assets/images/divisions/grow-marketing.jpg';
import growScaleImg from '../assets/images/divisions/grow-scale.jpg';
import growLegalImg from '../assets/images/divisions/grow-legal.jpg';
import growEsgImg from '../assets/images/divisions/grow-esg.jpg';
import growPeopleImg from '../assets/images/divisions/grow-people.jpg';
import growIntelligenceImg from '../assets/images/divisions/grow-intelligence.jpg';
import growCapitalImg from '../assets/images/divisions/grow-capital.jpg';
import growFinanceImg from '../assets/images/divisions/grow-finance.jpg';
import growGlobalImg from '../assets/images/divisions/grow-global.jpg';
import growProjectsImg from '../assets/images/divisions/grow-projects.jpg';
import growMaImg from '../assets/images/divisions/grow-ma.jpg';

export const serviceClusters = [
  { id: 'all', label: 'All 18 Divisions' },
  { id: 'governance-risk', label: 'Governance & Risk' },
  { id: 'operations-tech', label: 'Operations, Systems & AI' },
  { id: 'growth-global', label: 'Growth, Marketing & Global' },
  { id: 'finance-people-ma', label: 'Finance, People & M&A' }
];

export const services = [
  {
    id: 'grow-shield',
    number: '01',
    code: 'GROW SHIELD',
    title: 'Legal, Compliance & Risk Protection',
    slug: 'grow-shield',
    icon: 'ShieldCheck',
    image: growShieldImg,
    cluster: 'governance-risk',
    clusterLabel: 'Governance & Risk',
    tagline: 'Legal, Compliance & Risk Protection Advisory',
    overview:
      'GROW SHIELD focuses on helping businesses identify, understand and address legal, regulatory, contractual, operational and business risks. It aims to strengthen organisational protection through risk awareness, compliance coordination, documentation and appropriate preventive controls.',
    capabilities: [
      'Business risk identification and preliminary assessment',
      'Regulatory and statutory compliance mapping',
      'Compliance calendar development and monitoring frameworks',
      'Contractual risk identification and documentation review coordination',
      'Business policy and procedure development',
      'Internal control recommendations',
      'Risk mitigation planning',
      'Vendor, customer and business relationship risk assessment',
      'Compliance documentation and record-management frameworks',
      'Coordination with qualified legal and compliance professionals'
    ],
    deliverables: [
      'Business Risk Assessment Report',
      'Compliance Gap Assessment',
      'Compliance Calendar',
      'Risk Register',
      'Risk Mitigation Framework',
      'Contractual Risk Observations',
      'Compliance Monitoring Framework'
    ],
    businessObjective:
      'Protect business interests, improve compliance awareness and reduce avoidable organisational risks.'
  },
  {
    id: 'grow-grc',
    number: '02',
    code: 'GROW GRC',
    title: 'Governance, Risk & Compliance',
    slug: 'grow-grc',
    icon: 'Shield',
    image: growGrcImg,
    cluster: 'governance-risk',
    clusterLabel: 'Governance & Risk',
    tagline: 'Structured Governance, ERM & Compliance Monitoring',
    overview:
      'GROW GRC focuses on establishing structured governance arrangements, risk-management frameworks and compliance-monitoring systems. It helps organisations improve accountability, decision-making, internal controls and management oversight.',
    capabilities: [
      'Corporate and organisational governance framework development',
      'Governance policy and procedure structuring',
      'Delegation of Authority (DoA) frameworks',
      'Roles and responsibility mapping',
      'Enterprise Risk Management (ERM) framework support',
      'Risk identification, assessment and monitoring',
      'Internal control framework development',
      'Compliance governance and reporting structures',
      'Management review and escalation mechanisms',
      'Governance documentation and process standardisation'
    ],
    deliverables: [
      'Governance Framework',
      'Delegation of Authority Matrix',
      'Enterprise Risk Register',
      'Risk-Control Matrix',
      'Governance Policies and Procedures',
      'Compliance Monitoring Framework',
      'Management Review Framework',
      'Governance Reporting Templates'
    ],
    businessObjective:
      'Establish stronger governance, improve organisational accountability and create structured risk and compliance management systems.'
  },
  {
    id: 'grow-assure',
    number: '03',
    code: 'GROW ASSURE',
    title: 'Audit Readiness, Controls & Business Assurance',
    slug: 'grow-assure',
    icon: 'ClipboardCheck',
    image: growAssureImg,
    cluster: 'governance-risk',
    clusterLabel: 'Governance & Risk',
    tagline: 'Audit Preparedness, Internal Controls & Evidence Systems',
    overview:
      'GROW ASSURE focuses on improving organisational preparedness for internal reviews, external audits, assessments and applicable certification processes. It helps businesses organise documentation, identify control gaps and improve readiness for scrutiny and assurance activities.',
    capabilities: [
      'Audit readiness assessment',
      'Preliminary documentation and record review',
      'Internal control gap identification',
      'Audit observation tracking and coordination',
      'Corrective and preventive action planning',
      'Process and documentation standardisation',
      'Management review preparation',
      'Audit evidence organisation',
      'Certification readiness coordination',
      'Coordination with independent auditors and qualified certification professionals where required'
    ],
    deliverables: [
      'Audit Readiness Assessment',
      'Audit Documentation Checklist',
      'Internal Control Gap Report',
      'Audit Observation Register',
      'Corrective and Preventive Action Tracker',
      'Evidence Management Framework',
      'Audit Preparation Roadmap'
    ],
    businessObjective:
      'Improve audit preparedness, strengthen documentation and support better internal control practices.'
  },
  {
    id: 'grow-engine',
    number: '04',
    code: 'GROW ENGINE',
    title: 'SOPs, Process Engineering & Operational Structuring',
    slug: 'grow-engine',
    icon: 'Cpu',
    image: growEngineImg,
    cluster: 'operations-tech',
    clusterLabel: 'Operations, Systems & AI',
    tagline: 'SOP Development, Process Mapping & Operational Structuring',
    overview:
      'GROW ENGINE focuses on developing structured, documented and efficient business processes. It helps organisations reduce operational confusion, improve consistency, define responsibilities and establish repeatable workflows.',
    capabilities: [
      'Business process assessment',
      'Process mapping and workflow documentation',
      'Standard Operating Procedure (SOP) development',
      'Work instructions and operational guidelines',
      'Roles and responsibility mapping',
      'Workflow optimisation',
      'Process standardisation',
      'Operational bottleneck identification',
      'Delegation and approval workflow structuring',
      'Process performance improvement recommendations'
    ],
    deliverables: [
      'SOP Manuals',
      'Business Process Maps',
      'Workflow Diagrams',
      'Roles and Responsibility Matrix',
      'Operational Guidelines',
      'Process Improvement Report',
      'Workflow Standardisation Framework'
    ],
    businessObjective:
      'Build efficient, documented and repeatable business operations that reduce dependency on informal working practices.'
  },
  {
    id: 'grow-consulting',
    number: '05',
    code: 'GROW CONSULTING',
    title: 'Business Strategy & Management Advisory',
    slug: 'grow-consulting',
    icon: 'Briefcase',
    image: growConsultingImg,
    cluster: 'operations-tech',
    clusterLabel: 'Operations, Systems & AI',
    tagline: 'Business Strategy, Planning & Management Advisory',
    overview:
      'GROW CONSULTING focuses on helping organisations understand their business position, evaluate opportunities, address management challenges and develop structured business strategies.',
    capabilities: [
      'Business health assessment',
      'Business model assessment',
      'Business planning and strategic planning',
      'Market and opportunity assessment',
      'Business feasibility assessment coordination',
      'Business restructuring advisory',
      'Management and operational advisory',
      'Business performance improvement planning',
      'Growth strategy development',
      'Business proposal and presentation development',
      'Organisational development recommendations',
      'Strategic partnership and collaboration planning'
    ],
    deliverables: [
      'Business Health Assessment Report',
      'Business Strategy Document',
      'Business Plan',
      'Market Opportunity Assessment',
      'Business Improvement Roadmap',
      'Strategic Growth Plan',
      'Management Advisory Report'
    ],
    businessObjective:
      'Help organisations make informed business decisions and develop practical strategies for improvement and growth.'
  },
  {
    id: 'grow-systems',
    number: '06',
    code: 'GROW SYSTEMS',
    title: 'KPI, MIS & Performance Management',
    slug: 'grow-systems',
    icon: 'Layers',
    image: growSystemsImg,
    cluster: 'operations-tech',
    clusterLabel: 'Operations, Systems & AI',
    tagline: 'KPI Frameworks, MIS, Dashboards & Performance Management',
    overview:
      'GROW SYSTEMS focuses on helping organisations establish structured management information systems, performance measurement frameworks and reporting mechanisms.',
    capabilities: [
      'Key Performance Indicator (KPI) framework development',
      'Management Information System (MIS) structuring',
      'Performance measurement frameworks',
      'Departmental and functional scorecards',
      'Management reporting templates',
      'Business dashboard planning',
      'Operational performance monitoring',
      'Target and achievement tracking',
      'Management review mechanisms',
      'Performance reporting standardisation'
    ],
    deliverables: [
      'KPI Framework',
      'MIS Framework',
      'Departmental Scorecards',
      'Management Reporting Templates',
      'Performance Dashboards',
      'Target Monitoring System',
      'Performance Review Framework'
    ],
    businessObjective:
      'Enable organisations to measure performance, monitor progress and improve management decisions through structured reporting.'
  },
  {
    id: 'grow-transform',
    number: '07',
    code: 'GROW TRANSFORM',
    title: 'Digital Transformation, ERP, CRM & Technology Enablement',
    slug: 'grow-transform',
    icon: 'Workflow',
    image: growTransformImg,
    cluster: 'operations-tech',
    clusterLabel: 'Operations, Systems & AI',
    tagline: 'Digital Transformation, ERP/CRM Advisory & Automation',
    overview:
      'GROW TRANSFORM focuses on helping organisations identify and adopt suitable digital technologies, automation opportunities and business management systems. It aims to bridge the gap between business requirements and technology solutions.',
    capabilities: [
      'Digital maturity and technology needs assessment',
      'Digital transformation roadmap development',
      'ERP and CRM requirement assessment',
      'Business software and platform evaluation',
      'Workflow automation advisory',
      'Technology implementation coordination',
      'System integration requirement planning',
      'Business process digitisation',
      'Customer and employee experience improvement through technology',
      'Technology partner identification and coordination',
      'Digital adoption and change-management support'
    ],
    deliverables: [
      'Digital Transformation Roadmap',
      'Business Technology Requirements Document',
      'ERP/CRM Requirement Specification',
      'Technology Evaluation Report',
      'Automation Opportunity Assessment',
      'Implementation Coordination Plan',
      'Digital Process Improvement Framework'
    ],
    businessObjective:
      'Improve business efficiency, enable digital adoption and support technology-led organisational transformation.'
  },
  {
    id: 'grow-marketing',
    number: '08',
    code: 'GROW MARKETING',
    title: 'Marketing Strategy, Branding & Business Promotion',
    slug: 'grow-marketing',
    icon: 'TrendingUp',
    image: growMarketingImg,
    cluster: 'growth-global',
    clusterLabel: 'Growth, Marketing & Global',
    tagline: 'Marketing Strategy, Brand Positioning & Lead Generation',
    overview:
      'GROW MARKETING focuses on helping businesses improve their market visibility, brand positioning, promotional strategy and customer engagement.',
    capabilities: [
      'Marketing strategy development',
      'Brand positioning and identity advisory',
      'Market research and competitor assessment',
      'Digital marketing planning',
      'Social media strategy and content planning',
      'Website and online presence advisory',
      'Lead-generation strategy',
      'Advertising campaign planning and coordination',
      'Marketing partner identification',
      'Customer engagement strategy',
      'Marketing performance monitoring',
      'Promotional and business communication development'
    ],
    deliverables: [
      'Marketing Strategy',
      'Brand Positioning Framework',
      'Digital Marketing Roadmap',
      'Content and Campaign Calendar',
      'Lead Generation Plan',
      'Marketing Performance Framework',
      'Promotional Communication Materials'
    ],
    businessObjective:
      'Improve business visibility, strengthen brand positioning and support customer acquisition through structured marketing initiatives.'
  },
  {
    id: 'grow-scale',
    number: '09',
    code: 'GROW SCALE',
    title: 'Business Development, Expansion & Growth Strategy',
    slug: 'grow-scale',
    icon: 'BarChart3',
    image: growScaleImg,
    cluster: 'growth-global',
    clusterLabel: 'Growth, Marketing & Global',
    tagline: 'Business Development, Market Expansion & Growth Initiatives',
    overview:
      'GROW SCALE focuses on helping organisations identify growth opportunities, develop business relationships and explore expansion possibilities.',
    capabilities: [
      'Business development strategy',
      'Market entry and expansion assessment',
      'Customer acquisition planning',
      'B2B business development',
      'Strategic partnership identification',
      'Channel and distribution partner exploration',
      'Business networking and collaboration opportunities',
      'Sales development strategy',
      'New business opportunity assessment',
      'Geographic and segment expansion planning',
      'Business proposal and pitch development',
      'Growth performance monitoring'
    ],
    deliverables: [
      'Business Development Roadmap',
      'Market Expansion Strategy',
      'Customer Acquisition Plan',
      'Partnership Development Framework',
      'Business Opportunity Assessment',
      'Sales Growth Strategy',
      'Market Entry Plan'
    ],
    businessObjective:
      'Help organisations explore new markets, establish business relationships and pursue structured growth opportunities.'
  },
  {
    id: 'grow-legal',
    number: '10',
    code: 'GROW LEGAL',
    title: 'Legal Documentation & Contractual Support',
    slug: 'grow-legal',
    icon: 'Scale',
    image: growLegalImg,
    cluster: 'governance-risk',
    clusterLabel: 'Governance & Risk',
    tagline: 'Legal & Contractual Coordination with Qualified Professionals',
    overview:
      'GROW LEGAL focuses on supporting businesses with legal documentation coordination, contractual structuring requirements and legal-process organisation.',
    capabilities: [
      'Business agreement and contract documentation coordination',
      'NDA and confidentiality agreement preparation coordination',
      'Vendor and customer agreement documentation support',
      'Partnership and collaboration agreement coordination',
      'Contract review coordination',
      'Legal notice and correspondence coordination',
      'Business policy documentation',
      'Contract lifecycle management framework',
      'Legal documentation organisation',
      'Coordination with qualified advocates and legal professionals'
    ],
    deliverables: [
      'Business Agreement Documentation',
      'NDA and Confidentiality Documentation',
      'Contract Management Framework',
      'Legal Documentation Checklist',
      'Contractual Risk Observations',
      'Agreement and Renewal Tracker',
      'Legal Process Documentation Framework'
    ],
    businessObjective:
      'Improve contractual clarity, legal documentation management and organisational legal preparedness.',
    legalDisclaimer:
      'Specialised legal, representation, taxation and regulated professional services are undertaken or delivered only through appropriately qualified and authorised legal professionals wherever required.'
  },
  {
    id: 'grow-esg',
    number: '11',
    code: 'GROW ESG',
    title: 'Environmental, Social & Governance Advisory',
    slug: 'grow-esg',
    icon: 'Leaf',
    image: growEsgImg,
    cluster: 'finance-people-ma',
    clusterLabel: 'Finance, People & M&A',
    tagline: 'Sustainability Frameworks, ESG Governance & Responsible Growth',
    overview:
      'GROW ESG focuses on helping organisations understand and integrate environmental responsibility, social considerations and governance practices into their business operations.',
    capabilities: [
      'Preliminary ESG maturity assessment',
      'Environmental and social risk identification',
      'ESG policy and framework development support',
      'Governance and ethical business practice recommendations',
      'Sustainability awareness and planning',
      'Resource efficiency improvement recommendations',
      'ESG documentation and reporting framework support',
      'Stakeholder responsibility mapping',
      'ESG performance indicator planning',
      'Coordination with specialist sustainability professionals'
    ],
    deliverables: [
      'ESG Gap Assessment',
      'ESG Policy Framework',
      'Sustainability Roadmap',
      'ESG Risk Register',
      'ESG KPI Framework',
      'Governance and Sustainability Reporting Templates',
      'ESG Improvement Plan'
    ],
    businessObjective:
      'Encourage responsible business practices, improve sustainability awareness and support long-term organisational resilience.'
  },
  {
    id: 'grow-people',
    number: '12',
    code: 'GROW PEOPLE',
    title: 'Human Resources, Organisation & People Development',
    slug: 'grow-people',
    icon: 'Users',
    image: growPeopleImg,
    cluster: 'finance-people-ma',
    clusterLabel: 'Finance, People & M&A',
    tagline: 'HR Systems, Training & Organisational Development',
    overview:
      'GROW PEOPLE focuses on organisational effectiveness, workforce planning, people-management systems and employee capability development.',
    capabilities: [
      'Organisation structure assessment',
      'Job description and role definition development',
      'Workforce planning support',
      'HR policy and process structuring',
      'Recruitment process framework development',
      'Employee onboarding and induction framework',
      'Training and development planning',
      'Competency framework development',
      'Performance management framework',
      'Employee engagement and retention strategy',
      'Organisational development and change-management support'
    ],
    deliverables: [
      'Organisation Structure Framework',
      'Job Description Library',
      'HR Policy Manual',
      'Workforce Planning Framework',
      'Training and Development Plan',
      'Competency Matrix',
      'Performance Management Framework',
      'Employee Onboarding Framework'
    ],
    businessObjective:
      'Improve organisational effectiveness, workforce capabilities, employee engagement and people-management systems.'
  },
  {
    id: 'grow-intelligence',
    number: '13',
    code: 'GROW INTELLIGENCE',
    title: 'Artificial Intelligence, Business Intelligence & Intelligent Automation',
    slug: 'grow-intelligence',
    icon: 'Brain',
    image: growIntelligenceImg,
    cluster: 'operations-tech',
    clusterLabel: 'Operations, Systems & AI',
    tagline: 'AI-Enabled Solutions, BI Analytics & Intelligent Automation',
    overview:
      'GROW INTELLIGENCE focuses on exploring and enabling practical applications of artificial intelligence, business intelligence, data analytics and intelligent automation for organisational improvement.',
    capabilities: [
      'AI opportunity and business-use-case assessment',
      'AI adoption and implementation roadmap coordination',
      'AI chatbot and virtual assistant solutions',
      'Intelligent workflow and business process automation',
      'Business intelligence and data analytics',
      'Data-driven decision-support frameworks',
      'AI-enabled customer engagement solutions',
      'Predictive and analytical solution coordination',
      'AI-powered reporting and knowledge-management solutions',
      'Technology partner identification and coordination',
      'Responsible AI adoption and governance awareness'
    ],
    deliverables: [
      'AI Readiness Assessment',
      'AI Opportunity Assessment',
      'AI Implementation Roadmap',
      'Business Intelligence Framework',
      'Automation Opportunity Report',
      'AI Chatbot Requirement Specification',
      'Data Analytics and Dashboard Framework',
      'AI Governance and Usage Guidelines'
    ],
    businessObjective:
      'Help organisations explore intelligent technologies, improve decision-making, automate suitable processes and enhance business productivity.'
  },
  {
    id: 'grow-capital',
    number: '14',
    code: 'GROW CAPITAL',
    title: 'Capital Advisory, Funding & Financial Ecosystem Partnerships',
    slug: 'grow-capital',
    icon: 'Landmark',
    image: growCapitalImg,
    cluster: 'finance-people-ma',
    clusterLabel: 'Finance, People & M&A',
    tagline: 'Funding Facilitation, Institutional & Investor Ecosystem Connections',
    overview:
      'GROW CAPITAL focuses on connecting eligible businesses, startups and growing organisations with suitable capital-raising opportunities, funding institutions, financial consultants, investors and funding ecosystem partners.',
    capabilities: [
      'Business funding requirement identification',
      'Preliminary funding requirement assessment',
      'Capital requirement documentation',
      'Business loan and institutional funding opportunity identification',
      'NBFC and banking finance partner connections',
      'Venture capital and private investment ecosystem introductions',
      'Investor and funding network introductions',
      'Working capital and business expansion funding opportunity identification',
      'Financial consultant and capital advisory partner coordination',
      'Funding proposal and business profile preparation coordination',
      'Capital partner and funding opportunity facilitation',
      'Funding application and transaction coordination',
      'Partnership development with financial institutions and funding intermediaries'
    ],
    deliverables: [
      'Preliminary Funding Requirement Assessment',
      'Capital Requirement Profile',
      'Funding Opportunity Mapping',
      'Funding Readiness Checklist',
      'Investor and Financial Partner Introduction',
      'Funding Proposal Coordination',
      'Capital Partner Network Database',
      'Funding Process Coordination Report'
    ],
    businessObjective:
      'Help businesses explore appropriate funding opportunities and establish connections with suitable capital providers and financial ecosystem partners.',
    legalDisclaimer:
      'Funding and investment opportunities are subject to applicable legal, regulatory, commercial and due-diligence requirements. GROW does not guarantee funding approval, investment or transaction closure.'
  },
  {
    id: 'grow-finance',
    number: '15',
    code: 'GROW FINANCE',
    title: 'Financial Management, Business Finance & Financial Systems',
    slug: 'grow-finance',
    icon: 'Wallet',
    image: growFinanceImg,
    cluster: 'finance-people-ma',
    clusterLabel: 'Finance, People & M&A',
    tagline: 'Financial Planning, Cash-Flow Controls & Financial MIS',
    overview:
      'GROW FINANCE focuses on helping businesses establish better financial management practices, improve financial visibility, strengthen financial planning and develop structured financial control systems.',
    capabilities: [
      'Business financial health assessment',
      'Financial planning and budgeting frameworks',
      'Cash-flow planning and monitoring',
      'Working capital management advisory',
      'Revenue, expense and profitability analysis',
      'Cost optimisation and cost-control frameworks',
      'Financial MIS and reporting structures',
      'Budget versus actual performance monitoring',
      'Financial process and internal control structuring',
      'Accounts and bookkeeping process improvement',
      'Financial documentation and reporting coordination',
      'CFO-support and financial management advisory coordination',
      'Coordination with qualified accountants, CAs and taxation professionals'
    ],
    deliverables: [
      'Financial Health Assessment',
      'Budgeting and Forecasting Framework',
      'Cash-Flow Monitoring Framework',
      'Working Capital Assessment',
      'Financial MIS Framework',
      'Cost and Profitability Analysis',
      'Financial Control Matrix',
      'Budget Variance Report',
      'Financial Improvement Roadmap'
    ],
    businessObjective:
      'Improve financial visibility, financial discipline, cost management and business decision-making.',
    legalDisclaimer:
      'Specialised audit, statutory accounting, taxation and regulated financial services are undertaken only through appropriately qualified and authorised professionals such as Chartered Accountants.'
  },
  {
    id: 'grow-global',
    number: '16',
    code: 'GROW GLOBAL',
    title: 'Procurement, Supply Chain, Logistics, International Trade & Business',
    slug: 'grow-global',
    icon: 'Globe',
    image: growGlobalImg,
    cluster: 'growth-global',
    clusterLabel: 'Growth, Marketing & Global',
    tagline: 'Procurement, Supply Chain, Logistics & Import-Export Expansion',
    overview:
      'GROW GLOBAL focuses on helping businesses strengthen procurement and supply-chain operations, improve sourcing and logistics, explore domestic and international trade opportunities and develop cross-border business relationships. It integrates procurement, supplier management, inventory, logistics, import-export facilitation and international business development under one service division.',
    capabilities: [
      'Procurement process assessment, policy & strategic sourcing advisory',
      'Vendor identification, onboarding & supplier performance management frameworks',
      'Inventory management, demand-supply planning & warehouse process improvement',
      'Logistics, distribution & supply-chain digitisation/risk assessment',
      'Export & import readiness assessment and international market research',
      'Foreign buyer, distributor & international supplier introductions',
      'Import-export process, compliance mapping & trade documentation coordination',
      'Cross-border business partnership, trade fair & global market entry strategy',
      'Coordination with customs brokers, freight forwarders and qualified trade professionals'
    ],
    serviceGroups: [
      {
        code: 'A',
        title: 'Procurement and Strategic Sourcing',
        items: [
          'Procurement process assessment',
          'Procurement policy and procedure development',
          'Vendor identification and supplier evaluation coordination',
          'Vendor onboarding and performance management frameworks',
          'Strategic sourcing advisory',
          'Purchase and procurement workflow structuring',
          'Procurement cost optimisation',
          'Supplier relationship management'
        ]
      },
      {
        code: 'B',
        title: 'Supply Chain and Logistics',
        items: [
          'Inventory management frameworks',
          'Demand and supply planning',
          'Warehouse and storage process improvement',
          'Logistics and distribution coordination',
          'Supply-chain risk assessment',
          'Supply-chain digitisation and automation advisory',
          'Supplier performance monitoring',
          'Procurement and logistics efficiency improvement'
        ]
      },
      {
        code: 'C',
        title: 'Import and Export',
        items: [
          'Export and import readiness assessment',
          'International market opportunity research',
          'Export market identification and prioritisation',
          'Foreign buyer and distributor identification',
          'Import sourcing opportunity identification',
          'International supplier and trading partner introductions',
          'Export business planning coordination',
          'Import-export process and compliance requirement mapping',
          'International pricing and market-entry planning',
          'Trade documentation coordination'
        ]
      },
      {
        code: 'D',
        title: 'International Business Development',
        items: [
          'International business development support',
          'Cross-border business partnership development',
          'Foreign distributor and channel partner identification',
          'International market entry strategy coordination',
          'Trade fair, exhibition and business delegation coordination',
          'Global supplier and buyer relationship development',
          'International commercial opportunity assessment',
          'Coordination with customs brokers, freight forwarders and qualified trade professionals'
        ]
      }
    ],
    deliverables: [
      'Procurement Policy and SOP Manual',
      'Vendor Evaluation Matrix',
      'Approved Supplier Framework',
      'Procurement Performance Dashboard',
      'Inventory Management Framework',
      'Supply-Chain Risk Register',
      'Logistics Improvement Roadmap',
      'Export Readiness Assessment',
      'Import-Export Opportunity Report',
      'International Market Research Report',
      'Foreign Buyer and Distributor Database',
      'International Market Entry Roadmap',
      'Trade Documentation Checklist',
      'Global Business Development Plan'
    ],
    businessObjective:
      'Improve procurement and supply-chain efficiency while helping businesses explore domestic and international trade, sourcing, distribution and expansion opportunities.',
    legalDisclaimer:
      'Customs clearance, freight forwarding, regulated international trade certifications and cross-border legal matters are coordinated with authorised trade professionals, customs brokers and legal advisors.'
  },
  {
    id: 'grow-projects',
    number: '17',
    code: 'GROW PROJECTS',
    title: 'Project Management, Implementation & Business Execution Support',
    slug: 'grow-projects',
    icon: 'FolderKanban',
    image: growProjectsImg,
    cluster: 'growth-global',
    clusterLabel: 'Growth, Marketing & Global',
    tagline: 'Project Planning, WBS, Implementation & Execution Discipline',
    overview:
      'GROW PROJECTS focuses on helping organisations plan, coordinate, monitor and execute business improvement, technology, operational and strategic projects. It aims to bridge the gap between business planning and implementation through structured project-management practices.',
    capabilities: [
      'Project feasibility and preliminary assessment coordination',
      'Project planning and scope definition',
      'Project charter and implementation roadmap development',
      'Work Breakdown Structure (WBS) development',
      'Project scheduling and milestone planning',
      'Resource and responsibility mapping',
      'Project budget and cost monitoring frameworks',
      'Project progress tracking',
      'Risk and issue management',
      'Stakeholder coordination',
      'Vendor and implementation partner coordination',
      'Project documentation and reporting',
      'Change management and implementation coordination',
      'Project closure and post-implementation review'
    ],
    deliverables: [
      'Project Charter',
      'Project Scope Document',
      'Project Implementation Roadmap',
      'Work Breakdown Structure',
      'Project Timeline and Milestone Tracker',
      'Responsibility Assignment Matrix',
      'Project Risk and Issue Register',
      'Project Status Reports',
      'Project Performance Dashboard',
      'Project Closure Report'
    ],
    businessObjective:
      'Improve project planning, implementation discipline, accountability, coordination and successful delivery of agreed project objectives.'
  },
  {
    id: 'grow-ma',
    number: '18',
    code: 'GROW M&A',
    title: 'Mergers, Acquisitions, Business Valuation & Corporate Restructuring',
    slug: 'grow-ma',
    icon: 'GitMerge',
    image: growMaImg,
    cluster: 'finance-people-ma',
    clusterLabel: 'Finance, People & M&A',
    tagline: 'M&A Readiness, Valuation Coordination & Strategic Transactions',
    overview:
      'GROW M&A focuses on supporting businesses, entrepreneurs, investors and organisations exploring mergers, acquisitions, business transfers, strategic investments, restructuring and corporate growth transactions. It aims to facilitate structured transaction opportunities through business assessments, preliminary transaction preparation, strategic introductions and coordination with qualified transaction professionals.',
    capabilities: [
      'Merger and acquisition opportunity identification',
      'Buy-side and sell-side transaction support coordination',
      'Business acquisition and target identification',
      'Strategic investor and buyer identification',
      'Business sale and divestment opportunity facilitation',
      'Preliminary business valuation coordination',
      'Financial and operational due diligence coordination',
      'Commercial and transaction risk assessment',
      'Corporate restructuring advisory coordination',
      'Joint venture and strategic investment opportunity identification',
      'Deal structuring and transaction planning coordination',
      'Information Memorandum and business profile preparation coordination',
      'Confidentiality agreement and transaction documentation coordination',
      'Negotiation and transaction-process coordination',
      'Post-merger integration planning support',
      'Coordination with investment bankers, chartered accountants, lawyers, valuation professionals and transaction advisors'
    ],
    deliverables: [
      'M&A Readiness Assessment',
      'Acquisition Target Profile',
      'Buyer and Investor Opportunity Database',
      'Business Sale Profile',
      'Preliminary Valuation Coordination Report',
      'Due Diligence Coordination Checklist',
      'Transaction Risk Assessment',
      'Information Memorandum Coordination',
      'Deal Pipeline and Transaction Tracker',
      'Post-Merger Integration Roadmap'
    ],
    businessObjective:
      'Help businesses explore strategic transactions, identify suitable acquisition and investment opportunities, facilitate professional connections and coordinate structured M&A processes.',
    legalDisclaimer:
      'Valuation, statutory audit, legal structuring, investment banking and regulated M&A transaction services are undertaken only through qualified and authorised professionals. GROW does not guarantee transaction closure or commercial outcomes.'
  }
];

export const integratedServicePhilosophy = {
  title: 'INTEGRATED GROW INDIA SERVICE PHILOSOPHY',
  subtitle:
    'The 18 divisions are designed to complement each other rather than operate as isolated service categories. Depending on client requirements, multiple divisions may work together within a coordinated engagement.',
  scenarios: [
    {
      scenario: 'A New Business Launch',
      divisions: ['GROW CONSULTING', 'GROW ENGINE', 'GROW LEGAL', 'GROW FINANCE', 'GROW MARKETING']
    },
    {
      scenario: 'An Established MSME Strengthening Controls',
      divisions: ['GROW GRC', 'GROW SHIELD', 'GROW ASSURE', 'GROW SYSTEMS', 'GROW PEOPLE']
    },
    {
      scenario: 'A Business Seeking Growth Funding',
      divisions: ['GROW FINANCE', 'GROW CAPITAL', 'GROW CONSULTING']
    },
    {
      scenario: 'An Organisation Exploring International Expansion',
      divisions: ['GROW GLOBAL', 'GROW SCALE', 'GROW MARKETING', 'GROW CAPITAL']
    },
    {
      scenario: 'A Business Pursuing an Acquisition',
      divisions: ['GROW M&A', 'GROW FINANCE', 'GROW LEGAL', 'GROW CONSULTING', 'GROW PROJECTS']
    },
    {
      scenario: 'An Organisation Seeking AI & Digital Adoption',
      divisions: ['GROW INTELLIGENCE', 'GROW TRANSFORM', 'GROW SYSTEMS']
    }
  ]
};

export const legalLimitationNote = {
  title: 'Professional and Service Delivery Disclaimer',
  statement:
    "GROW India's 18 divisions represent its service architecture and areas of advisory focus. They do not necessarily represent 18 separate internal departments or imply that every specialised service is currently delivered through an in-house team. Depending on the assignment, services may be provided through direct advisory, project-specific specialists, independent professional consultants and technology partners.",
  extendedStatement:
    'Specialised legal, taxation, audit, financial, investment, valuation, certification, customs and other regulated professional services will be undertaken or delivered only through appropriately qualified and authorised professionals wherever required. Funding, investment, M&A and international trade opportunities are subject to applicable legal, regulatory, commercial and due-diligence requirements. GROW does not guarantee funding approval, investment, transaction closure, commercial success or any other business outcome.'
};

export default services;
