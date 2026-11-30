/**
- ╔══════════════════════════════════════════════════════════════╗
- ║  SAJJAD ALI - PROCUREMENT PORTFOLIO DATA                     ║
- ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'SAJJAD ALI',
  pageTitle: 'Sajjad Ali – Procurement Officer | Document Control',
  role: 'Procurement Officer | Document Control',
  email: 'sajjad.ali.procurement@gmail.com',
  phone: '966542475245',
  whatsappMessage: 'Hi Sajjad, I visited your portfolio and would like to connect regarding Procurement opportunities.',
  available: true,
  cvUrl: 'https://drive.google.com/file/d/1ZXikLjRpyNT0laoCoeaTP5tdAWByDx6v/view?usp=drivesdk',
  businessCardUrl: 'https://drive.google.com/file/d/18Q6slqPb29-Q0b8bLRIT4wRtdvz6kTUl/view?usp=drivesdk',
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'RIYADH, SAUDI ARABIA • PROCUREMENT OFFICER',
  headline: 'SAJJAD ALI',
  roles: ['PROCUREMENT OFFICER', 'DOCUMENT CONTROL'] as [string, string],
  tagline: 'Procurement Officer with hands-on experience in RFQs, PR & PO tracking, price comparison sheets, material reconciliation, and procurement documentation using Odoo ERP and Microsoft Excel.',
  primaryButton: 'EXPLORE PROJECTS',
  secondaryButton: 'Get In Touch',
  image: 'https://i.postimg.cc/j22FhPZp/new.png',
  imageAlt: 'Portrait of Sajjad Ali',
  imagePosition: '76% center',
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'STREAMLINING MEGA-PROJECT PROCUREMENT & DOCUMENT CONTROL',
  redWords: ['MEGA-PROJECT', 'PROCUREMENT'],
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'Procurement-minded · Systems-focused',
  portrait: 'https://i.postimg.cc/bY9WfY7Z/ide.png',
  portraitAlt: 'Sajjad Ali Full Portrait',
  portraitCaption: 'Procurement Officer | Document Control',
  paragraphs: [
    'Based in Riyadh, Saudi Arabia, I am a Procurement Officer working on the Banan City Mega Project (Residential & Infrastructure Development by TMG & NHC, supervised by ZFP, Project No: J23-05900) since Sep 19, 2026. Experienced in procurement operations, RFQ creation, PR & PO tracking, price comparison sheets, and material reconciliation using Odoo ERP and Microsoft Excel.',
    'My previous experience as a Document Controller at Administrative Business Pattern Co. (Sep 2024 – Jul 2026) strengthened my skills in office document management, revision control, record organization, and digital archiving supporting efficient operations.',
  ],
  technologies: [
    'Odoo ERP',
    'Microsoft Excel',
    'Microsoft Word',
    'PowerPoint',
    'MS Outlook',
    'PDF Editing & Merging',
    'Document Control',
    'PR & PO Tracking',
  ],
  focus: [
    'Price Comparison Sheets (CS)',
    'Material & Inventory Reconciliation',
    'P2P (Procure-to-Pay) Workflow',
    'Digital Archiving & ISO Registers',
  ],
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/sajjad-ali-880a03338' },
  { id: 'twitter', label: 'X (Twitter)', href: 'https://x.com/Sajjad_Procure' },
  { id: 'cv', label: 'Download CV (PDF)', href: 'https://drive.google.com/file/d/1ZXikLjRpyNT0laoCoeaTP5tdAWByDx6v/view?usp=drivesdk' },
  { id: 'card', label: 'Business Card', href: 'https://drive.google.com/file/d/18Q6slqPb29-Q0b8bLRIT4wRtdvz6kTUl/view?usp=drivesdk' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (with your exact Drive sample links) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string; driveUrl?: string }[] = [
  {
    name: 'Odoo ERP',
    category: 'RFQs, purchase orders, and procurement workflows.',
    level: 'Advanced',
    driveUrl: 'https://drive.google.com/file/d/1_TEdHoNPOUmozXh-m1vG2BMG0Z_oKekM/view?usp=sharing',
  },
  {
    name: 'Microsoft Excel',
    category: 'Advanced tracking sheets, pivot tables & PO dashboards.',
    level: 'Advanced',
    driveUrl: 'https://drive.google.com/file/d/1hgBAokxfa8GgLA8i_WqZSQhiwE79Cgi9/view?usp=sharing',
  },
  {
    name: 'Word, PowerPoint & PDF',
    category: 'Official letters, presentations, PDF merging & editing.',
    level: 'Advanced',
    driveUrl: 'https://drive.google.com/file/d/1-FWhJ0nsFUOjt8_IY6LYUxan7Xiqf1b6/view?usp=sharing',
  },
  {
    name: 'Document Control',
    category: 'File organization, ISO numbering, versioning & archives.',
    level: 'Advanced',
    driveUrl: 'https://drive.google.com/file/d/1cEVFnmQYM371oIYJmT27zLoi2fvEw2Rq/view?usp=sharing',
  },
  {
    name: 'PR & PO Tracking',
    category: 'Internal & quotation correspondence, RFQs & Price Comparison Sheets.',
    level: 'Proficient',
    driveUrl: 'https://drive.google.com/file/d/1cqBXlTmC2XIiamaA2zbGZG0R9081lnyJ/view?usp=sharing',
  },
  {
    name: 'Inventory & Materials',
    category: 'Stock-level monitoring and material balance verification.',
    level: 'Proficient',
    driveUrl: 'https://drive.google.com/file/d/1Oik3W1rHQy9lvfPP5Kc16Ief1XOlaPhQ/view?usp=sharing',
  },
];

/* ───────────── 6b. TECH STACK STRIP ───────────── */
export const TECH_STACK: string[] = [
  'Odoo ERP',
  'Microsoft Excel',
  'Microsoft Word',
  'PowerPoint',
  'MS Outlook',
  'PDF Editing',
  'Document Control',
  'Price Comparison CS',
  'Windows 11',
];

/* ───────────── 7. PROJECTS (6 Balanced Cards: 4 Site/Office Projects + 2 System Projects) ───────────── */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'fanar-bannan',
    kind: 'software',
    title: 'Fanar Bannan',
    subtitle: 'Material Procurement & Stock Monitoring (Fanar BV.1 & BV.2)',
    category: 'MEGA PROJECT',
    driveUrl: 'https://drive.google.com/file/d/1VEeKPhCBR_D1nQa_IkIGuLqgzhbtFuM0/view?usp=sharing',
    liveUrl: 'https://drive.google.com/file/d/1VEeKPhCBR_D1nQa_IkIGuLqgzhbtFuM0/view?usp=sharing',
    description: 'Sewer materials and rubber rings tracking, safety equipment inventory control in Fanar zones, and stock balance & reorder level monitoring.',
    tags: ['TMG & NHC', 'ZFP Consultant', 'Stock Control'],
  },
  {
    id: 'homes-bannan',
    kind: 'software',
    title: 'Homes Bannan',
    subtitle: 'PR, PO & Payment Management (Homes Banan Part 1 & 2)',
    category: 'MEGA PROJECT',
    driveUrl: 'https://drive.google.com/file/d/1fYXKgpBExFu-o0Jn7nFdnM8Z-Ih1s4qx/view?usp=sharing',
    liveUrl: 'https://drive.google.com/file/d/1fYXKgpBExFu-o0Jn7nFdnM8Z-Ih1s4qx/view?usp=sharing',
    description: 'Purchase Requisition (PR) tracking log for Homes Banan, Purchase Order (PO) monitoring system via Odoo, and payment request documentation & delivery tracking.',
    tags: ['Odoo ERP', 'TMG & NHC', 'PR & PO'],
  },
  {
    id: 'project-bv4',
    kind: 'software',
    title: 'Project B.V.4',
    subtitle: 'UPVC Pipes & Material Reconciliation (BV.4)',
    category: 'MEGA PROJECT',
    driveUrl: 'https://drive.google.com/file/d/1ocLaA1u7YhRVZrsg86EfTGUDP4K8QpHF/view?usp=sharing',
    liveUrl: 'https://drive.google.com/file/d/1ocLaA1u7YhRVZrsg86EfTGUDP4K8QpHF/view?usp=sharing',
    description: 'UPVC pipes and fittings quantity balance for BV.4, required vs. ordered vs. received quantity reconciliation, and site delivery monitoring & ZFP logs.',
    tags: ['Material Balance', 'ZFP Supervision', 'UPVC Pipes'],
  },
  {
    id: 'po-tracker-system',
    kind: 'software',
    title: 'PO Tracker System',
    subtitle: '66+ POs • $35,127 Financial & Delivery Dashboard',
    category: 'SYSTEM & ANALYTICS',
    driveUrl: 'https://drive.google.com/file/d/17yTt58V-Lk_mScmBZYFCxJWJPaGlB_7d/view?usp=sharing',
    liveUrl: 'https://drive.google.com/file/d/17yTt58V-Lk_mScmBZYFCxJWJPaGlB_7d/view?usp=sharing',
    description: 'Automated Excel procurement dashboard tracking 66 Purchase Orders, ordered vs. delivered volumes, and 71.3% payment completion metrics.',
    tags: ['Advanced Excel', 'KPI Dashboard', 'P2P'],
  },
  {
    id: 'vendor-comparative-cs',
    kind: 'software',
    title: 'Price Comparison CS',
    subtitle: 'Multi-Quotation Bid Evaluation • 7.99% Cost Savings',
    category: 'SYSTEM & ANALYTICS',
    driveUrl: 'https://drive.google.com/file/d/1cqBXlTmC2XIiamaA2zbGZG0R9081lnyJ/view?usp=sharing',
    liveUrl: 'https://drive.google.com/file/d/1cqBXlTmC2XIiamaA2zbGZG0R9081lnyJ/view?usp=sharing',
    description: 'Side-by-side quotation comparison sheet evaluating unit prices, 15% VAT totals, and delivery timelines — achieving 1,640 SAR (7.99%) savings.',
    tags: ['Price Comparison', 'Cost Saving', 'RFQ Matrix'],
  },
  {
    id: 'office-document-control',
    kind: 'software',
    title: 'Office Document Control',
    subtitle: 'ISO Numbering Registers & Digital Archiving',
    category: 'OPERATIONS',
    driveUrl: 'https://drive.google.com/file/d/1cEVFnmQYM371oIYJmT27zLoi2fvEw2Rq/view?usp=sharing',
    liveUrl: 'https://drive.google.com/file/d/1cEVFnmQYM371oIYJmT27zLoi2fvEw2Rq/view?usp=sharing',
    description: 'Managed office document operations, physical and electronic files, standardized document numbering register & revision control for fast retrieval.',
    tags: ['Office Work', 'Digital Archive', 'Revision Control'],
  },
];

/* ───────────── 8. PROCUREMENT SAMPLES & WORKFLOWS (6 Live Clickable Samples) ───────────── */
export const SERVICES_PRICING = [
  {
    id: 'service-1',
    title: 'Purchase Order Tracker Excel Dashboard (66 POs • $35,127.00)',
    priceLabel: '71.3% PAID',
    price: 'OPEN SAMPLE ↗',
    featured: true,
    driveUrl: 'https://drive.google.com/file/d/17yTt58V-Lk_mScmBZYFCxJWJPaGlB_7d/view?usp=sharing',
  },
  {
    id: 'service-2',
    title: 'Price Comparison Statement (CS) — UPVC Pipes & Fittings',
    priceLabel: '7.99% SAVED',
    price: 'OPEN SAMPLE ↗',
    featured: false,
    driveUrl: 'https://drive.google.com/file/d/1cqBXlTmC2XIiamaA2zbGZG0R9081lnyJ/view?usp=sharing',
  },
  {
    id: 'service-3',
    title: 'P2P (Procure to Pay) 7-Stage End-to-End Workflow Diagram',
    priceLabel: 'PR → PO → PAY',
    price: 'OPEN SAMPLE ↗',
    featured: false,
    driveUrl: 'https://drive.google.com/file/d/1GJEJvnw-YNP75Luv66afXLlhbISrtUWn/view?usp=sharing',
  },
  {
    id: 'service-4',
    title: 'Odoo ERP RFQ & Purchase Order Management Workflow',
    priceLabel: 'ODOO ERP',
    price: 'OPEN SAMPLE ↗',
    featured: false,
    driveUrl: 'https://drive.google.com/file/d/1_TEdHoNPOUmozXh-m1vG2BMG0Z_oKekM/view?usp=sharing',
  },
  {
    id: 'service-5',
    title: 'Inventory & Site Material Balance Reconciliation Log',
    priceLabel: 'STOCK CONTROL',
    price: 'OPEN SAMPLE ↗',
    featured: false,
    driveUrl: 'https://drive.google.com/file/d/1Oik3W1rHQy9lvfPP5Kc16Ief1XOlaPhQ/view?usp=sharing',
  },
  {
    id: 'service-6',
    title: 'PR & Payment Request Documentation Sample',
    priceLabel: 'MS OFFICE & PDF',
    price: 'OPEN SAMPLE ↗',
    featured: false,
    driveUrl: 'https://drive.google.com/file/d/1-FWhJ0nsFUOjt8_IY6LYUxan7Xiqf1b6/view?usp=sharing',
  },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 66, suffix: '+', label: 'Purchase Orders Managed' },
  { id: 'stat-2', value: 3, suffix: '+', label: 'Banan City Mega Zones' },
  { id: 'stat-3', value: 2, suffix: '+', label: 'Years Experience in Riyadh' },
] as const;

/* ───────────── 10. WORK EXPERIENCE, 5 CERTIFICATIONS & 2 EDUCATION ───────────── */
export const EXPERIENCE_ITEMS = [
  {
    id: 'exp-1',
    period: 'September 19, 2026 – Present',
    role: 'Procurement Officer',
    company: 'Scientific Systems Construction Company (SSCC) – Riyadh, Saudi Arabia',
    description:
      'Project: Banan City Mega Project (TMG & NHC) | ZFP Project No: J23-05900. Managing RFQs, purchase orders, and procurement workflows via Odoo ERP; preparing Excel price comparison sheets; tracking received vs. pending materials across Homes Banan, Fanar & BV.4 zones; and preparing payment request documentation.',
    featured: true,
    driveUrl: '',
    linkLabel: '',
  },
  {
    id: 'exp-2',
    period: 'September 2024 – July 2026',
    role: 'Document Controller',
    company: 'Administrative Business Pattern Co. – Riyadh, Saudi Arabia',
    description:
      'Managed office document operations, physical and electronic filing systems efficiently; handled document numbering, revision control, document registers, technical & administrative record organization, distribution, and archiving.',
    featured: false,
    driveUrl: 'https://drive.google.com/file/d/1_9JsMfHwicUWWI51nR274xEhJ47ILINt/view?usp=sharing',
    linkLabel: 'View Experience Letter ↗',
  },
] as const;

export const CERTIFICATION_ITEMS = [
  {
    id: 'cert-1',
    title: 'Odoo Purchase eLearning',
    issuer: 'Odoo eLearning Proof',
    badge: 'ODOO ERP',
    buttonText: 'View eLearning Proof ↗',
    driveUrl: 'https://drive.google.com/file/d/1RNmouiSc8x9jfsoC0C3O03oGspnD9UXG/view?usp=sharing',
  },
  {
    id: 'cert-2',
    title: 'Procurement Learner Verification',
    issuer: 'Alison Learner Verification',
    badge: 'ALISON',
    buttonText: 'View Learner Verification ↗',
    driveUrl: 'https://drive.google.com/file/d/1FlLTFgKeP5UT9lgDhszskRJSS8lAIwYs/view?usp=sharing',
  },
  {
    id: 'cert-3',
    title: 'Electronic Document Management',
    issuer: 'Alison Learner Verification',
    badge: 'ALISON',
    buttonText: 'View Learner Verification ↗',
    driveUrl: 'https://drive.google.com/file/d/12_BDAQxV2XUwRcBKcZteNpSpF4jWzUcX/view?usp=sharing',
  },
  {
    id: 'cert-4',
    title: 'Microsoft Excel, Word & PowerPoint',
    issuer: 'Udemy Verified Certification',
    badge: 'UDEMY',
    buttonText: 'View Certificate ↗',
    driveUrl: 'https://drive.google.com/file/d/1l0XKPGNxr2jLh95vhPPDibKlnRuWaoC9/view?usp=sharing',
  },
  {
    id: 'cert-5',
    title: 'Professional Diploma in Administration Management',
    issuer: 'Udemy Verified Certification',
    badge: 'UDEMY DIPLOMA',
    buttonText: 'View Certificate ↗',
    driveUrl: 'https://drive.google.com/file/d/1X24QJp9AE3IrQfgYHbql4B4aZKi1uptL/view?usp=sharing',
  },
] as const;

export const EDUCATION_ITEMS = [
  {
    id: 'edu-1',
    degree: 'Diploma in Computer Application (DCA)',
    institution: 'Ruma Technical Degree College',
    year: 'Diploma Certificate',
    details: 'Computer Applications, Office Automation, Data Management & Digital Documentation.',
    buttonText: 'View Diploma Certificate ↗',
    driveUrl: 'https://drive.google.com/file/d/1pkIBjxwRBQWQD4PA3GI99KIQndSXdLr9/view?usp=sharing',
  },
  {
    id: 'edu-2',
    degree: 'Senior Secondary Certificate',
    institution: 'Allahabad Board, Uttar Pradesh, India',
    year: 'High School Certificate',
    details: 'Higher Secondary Academic Qualification.',
    buttonText: 'View High School Certificate ↗',
    driveUrl: 'https://drive.google.com/file/d/1h07TBOATE0AMpMOyVzDf72khpn9I1Xwz/view?usp=sharing',
  },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
