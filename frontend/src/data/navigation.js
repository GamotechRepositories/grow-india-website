export const mainNavLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    description: 'Complete Portfolio of 18 GROW Practice Divisions',
    children: [
      {
        code: 'GROW SHIELD',
        label: 'GROW Shield',
        subtitle: 'Legal, Compliance & Risk Protection',
        href: '/services/grow-shield',
        icon: 'ShieldCheck'
      },
      {
        code: 'GROW GRC',
        label: 'GROW GRC',
        subtitle: 'Governance, Risk & Compliance',
        href: '/services/grow-grc',
        icon: 'Shield'
      },
      {
        code: 'GROW ASSURE',
        label: 'GROW Assure',
        subtitle: 'Audit Readiness & Controls',
        href: '/services/grow-assure',
        icon: 'ClipboardCheck'
      },
      {
        code: 'GROW ENGINE',
        label: 'GROW Engine',
        subtitle: 'SOPs & Process Engineering',
        href: '/services/grow-engine',
        icon: 'Cpu'
      },
      {
        code: 'GROW CONSULTING',
        label: 'GROW Consulting',
        subtitle: 'Business Strategy & Advisory',
        href: '/services/grow-consulting',
        icon: 'Briefcase'
      },
      {
        code: 'GROW SYSTEMS',
        label: 'GROW Systems',
        subtitle: 'KPI, MIS & Performance',
        href: '/services/grow-systems',
        icon: 'Layers'
      },
      {
        code: 'GROW TRANSFORM',
        label: 'GROW Transform',
        subtitle: 'Digital Transformation & ERP/CRM',
        href: '/services/grow-transform',
        icon: 'Workflow'
      },
      {
        code: 'GROW MARKETING',
        label: 'GROW Marketing',
        subtitle: 'Branding & Business Promotion',
        href: '/services/grow-marketing',
        icon: 'TrendingUp'
      },
      {
        code: 'GROW SCALE',
        label: 'GROW Scale',
        subtitle: 'Expansion & Growth Strategy',
        href: '/services/grow-scale',
        icon: 'BarChart3'
      },
      {
        code: 'GROW LEGAL',
        label: 'GROW Legal',
        subtitle: 'Legal Docs & Contracts',
        href: '/services/grow-legal',
        icon: 'Scale'
      },
      {
        code: 'GROW ESG',
        label: 'GROW ESG',
        subtitle: 'Environmental, Social & Governance',
        href: '/services/grow-esg',
        icon: 'Leaf'
      },
      {
        code: 'GROW PEOPLE',
        label: 'GROW People',
        subtitle: 'HR & People Development',
        href: '/services/grow-people',
        icon: 'Users'
      },
      {
        code: 'GROW INTELLIGENCE',
        label: 'GROW Intelligence',
        subtitle: 'AI, BI & Intelligent Automation',
        href: '/services/grow-intelligence',
        icon: 'Brain'
      },
      {
        code: 'GROW CAPITAL',
        label: 'GROW Capital',
        subtitle: 'Capital Advisory & Funding',
        href: '/services/grow-capital',
        icon: 'Landmark'
      },
      {
        code: 'GROW FINANCE',
        label: 'GROW Finance',
        subtitle: 'Financial Management & MIS',
        href: '/services/grow-finance',
        icon: 'Wallet'
      },
      {
        code: 'GROW GLOBAL',
        label: 'GROW Global',
        subtitle: 'Supply Chain & International Trade',
        href: '/services/grow-global',
        icon: 'Globe'
      },
      {
        code: 'GROW PROJECTS',
        label: 'GROW Projects',
        subtitle: 'Project Management & Execution',
        href: '/services/grow-projects',
        icon: 'FolderKanban'
      },
      {
        code: 'GROW M&A',
        label: 'GROW M&A',
        subtitle: 'Mergers, Valuation & Restructuring',
        href: '/services/grow-ma',
        icon: 'GitMerge'
      }
    ]
  },
  {
    label: 'Practices',
    href: '/corporate-consulting',
    description: 'Corporate & Public Sector Consulting',
    children: [
      {
        label: 'Corporate Consulting',
        subtitle: 'Promoter-led, MSMEs & Growth Enterprises',
        href: '/corporate-consulting',
        icon: 'Building2'
      },
      {
        label: 'Government Consulting',
        subtitle: 'Administrative Modernization & Public Sector',
        href: '/government-consulting',
        icon: 'Landmark'
      },
      {
        label: 'Industry Practices',
        subtitle: '8 Sector Frameworks Across India',
        href: '/industries',
        icon: 'Factory'
      },
      {
        label: 'Clients & Partners',
        subtitle: 'Corporate Spectrum & Tech Ecosystem',
        href: '/clients-and-partners',
        icon: 'Handshake'
      }
    ]
  },
  {
    label: 'Approach & Audit',
    href: '/methodology',
    description: 'Frameworks, Audits & Partnerships',
    children: [
      {
        label: 'GROW Methodology',
        subtitle: '5-Principle Approach, 6-Stage & 9-Phase GRC',
        href: '/methodology',
        icon: 'Workflow'
      },
      {
        label: 'Systems & Compliance Audit',
        subtitle: 'Comprehensive 360° Diagnostic Health Check',
        href: '/audit',
        icon: 'ShieldCheck'
      },
      {
        label: 'Video Insights & Reels',
        subtitle: '20+ Strategic Video Ads & Educational Shorts',
        href: '/reels',
        icon: 'Film'
      },
      {
        label: 'Executive Training',
        subtitle: 'Institutional Capacity Building & Workshops',
        href: '/training',
        icon: 'GraduationCap'
      },
      {
        label: 'Strategic Partners',
        subtitle: 'Gamotech Solutions & Digital Buddies',
        href: '/partners',
        icon: 'Handshake'
      },
      {
        label: 'Resources & QR Portal',
        subtitle: 'Free Corporate Health Check-Up Questionnaire',
        href: '/questionnaire',
        icon: 'QrCode'
      }
    ]
  },
  { label: 'Reels', href: '/reels' },
  { label: 'Contact', href: '/contact' }
];

export const footerLinks = {
  company: [
    { label: 'Institutional Profile', href: '/about' },
    { label: 'Free Health Check-Up (Questionnaire)', href: '/questionnaire' },
    { label: 'Vision, Mission & 10 Core Values', href: '/about' },
    { label: 'Strategic Video Reels', href: '/reels' },
    { label: '10 Ethics & Conduct Principles', href: '/about' },
    { label: 'CSR & Social Commitment', href: '/about' },
    { label: 'Clients & Strategic Partners', href: '/clients-and-partners' },
    { label: 'Contact & Advisory', href: '/contact' }
  ],
  services: [
    { label: 'All 18 GROW Divisions', href: '/services' },
    { label: 'GROW Shield & GROW GRC', href: '/services/grow-shield' },
    { label: 'GROW Assure & GROW Legal', href: '/services/grow-assure' },
    { label: 'GROW Engine & GROW Systems', href: '/services/grow-engine' },
    { label: 'GROW Consulting & GROW Scale', href: '/services/grow-consulting' },
    { label: 'GROW Transform & GROW Intelligence', href: '/services/grow-transform' },
    { label: 'GROW Finance, Capital & M&A', href: '/services/grow-capital' },
    { label: 'GROW Global, Projects, ESG & People', href: '/services/grow-global' }
  ],
  practiceAreas: [
    { label: 'Corporate & MSME Practice', href: '/corporate-consulting' },
    { label: 'Government & Public Sector', href: '/government-consulting' },
    { label: 'Industry Sectors & Frameworks', href: '/industries' },
    { label: 'Video Knowledge Hub', href: '/reels' },
    { label: 'Consulting Methodology', href: '/methodology' },
    { label: '360° Systems Diagnostic Audit', href: '/audit' },
    { label: 'Executive Training Programs', href: '/training' }
  ]
};

export default { mainNavLinks, footerLinks };
