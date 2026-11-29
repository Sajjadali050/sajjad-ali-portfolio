/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  SAJJAD ALI - PROCUREMENT PORTFOLIO DATA                     ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'SAJJAD ALI',
  pageTitle: 'Sajjad Ali – Procurement Officer',
  role: 'Procurement Officer',
  email: 'sajjad.ali.procurement@gmail.com',
  phone: '966542475245',
  whatsappMessage: 'Hi Sajjad, I visited your portfolio and would like to connect regarding Procurement opportunities.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'PROCUREMENT OFFICER • BANAN CITY MEGA PROJECT',
  headline: 'SAJJAD ALI',
  roles: ['PROCUREMENT OFFICER', 'ODOO ERP & EXCEL'] as [string, string],
  tagline: 'Managing RFQs, Purchase Orders, supplier coordination & material control for mega construction projects in Riyadh.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: 'https://i.postimg.cc/50BTdSh1/Hero-tab.png',
  imageAlt: 'Portrait of Sajjad Ali',
  imagePosition: '85% center',
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'STREAMLINING MEGA-PROJECT SUPPLY CHAINS & PROCUREMENT',
  redWords: ['MEGA-PROJECT', 'PROCUREMENT'],
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'Procurement Officer · Odoo ERP · Document Control',
  portrait: 'https://i.postimg.cc/5NNGTvpL/identy-card.png',
  portraitAlt: 'Sajjad Ali Full Portrait',
  portraitCaption: 'Procurement Officer',
  paragraphs: [
    "I'm a Procurement Officer based in Riyadh working on the Banan City Mega Project (TMG & NHC, supervised by ZFP, Project No: J23-05900).",
    'I turn complex site material requirements into smooth supply chains—handling RFQs, Purchase Orders, vendor comparative statements, inventory control, and document management using Odoo ERP and Advanced Excel.',
  ],
  technologies: ['Odoo ERP', 'Advanced Excel', 'Document Control', 'RFQ & PO', 'Vendor CS', 'P2P Flow'],
  focus: ['Mega-Project Procurement', 'Supplier Coordination', 'Inventory & Material Control'],
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/sajjad-ali-880a03338' },
  { id: 'twitter', label: 'X (Twitter)', href: 'https://x.com/Sajjad_Procure' },
  { id: 'cv', label: 'Download CV', href: 'https://drive.google.com/file/d/1e9Lp08tXyBt0VAPHP-sBGdXWsKdwn_lN/view?usp=sharing' },
  { id: 'card', label: 'Business Card', href: 'https://drive.google.com/file/d/1-DgiBlf9JHkGFjpOtMyysha99J2KfkSx/view?usp=sharing' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (6 cards look best) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'Odoo ERP', category: 'RFQs · Purchase Orders · Approvals', level: 'Advanced' },
  { name: 'Advanced Excel', category: 'PO Trackers · Cost Dashboards', level: 'Advanced' },
  { name: 'Document Control', category: 'ISO Numbering · Digital Archives', level: 'Advanced' },
  { name: 'Supplier Coordination', category: 'Vendor CS · Price Negotiation', level: 'Proficient' },
  { name: 'Inventory Management', category: 'Stock Balance · Reorder Levels', level: 'Proficient' },
  { name: 'Procure-to-Pay (P2P)', category: 'PR · RFQ · PO · Delivery & Payment', level: 'Proficient' },
];

/* ───────────── 6b. TECH STACK STRIP ───────────── */
export const TECH_STACK: string[] = ['Odoo ERP', 'Excel', 'Doc Control', 'Vendor CS', 'Inventory', 'P2P Flow'];

/* ───────────── 7. PROJECTS ───────────── */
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
    title: 'Fanar Bannan Project',
    subtitle: 'Banan City Mega Project (BV.1 & BV.2)',
    category: 'Mega Project',
    poster: '/assets/thumbnails/project-1-1.jpg',
    driveUrl: 'https://drive.google.com/file/d/1VEeKPhCBR_D1nQa_IkIGuLqgzhbtFuM0/view?usp=sharing',
    liveUrl: 'https://drive.google.com/file/d/1VEeKPhCBR_D1nQa_IkIGuLqgzhbtFuM0/view?usp=sharing',
    description: 'Material procurement, sewer & UPVC fittings tracking, and safety equipment stock control across Fanar zones.',
    tags: ['Odoo ERP', 'TMG & NHC', 'Stock Control'],
  },
  {
    id: 'homes-bannan',
    kind: 'software',
    title: 'Homes Bannan Project',
    subtitle: 'PR, PO & Supplier Payment Tracking',
    category: 'Mega Project',
    poster: '/assets/thumbnails/project-2-1.jpg',
    driveUrl: 'https://drive.google.com/file/d/1fYXKgpBExFu-o0Jn7nFdnM8Z-Ih1s4qx/view?usp=sharing',
    liveUrl: 'https://drive.google.com/file/d/1fYXKgpBExFu-o0Jn7nFdnM8Z-Ih1s4qx/view?usp=sharing',
    description: 'End-to-end Purchase Requisition (PR) logs, Odoo Purchase Order monitoring, and vendor delivery follow-up.',
    tags: ['Odoo ERP', 'Excel', 'Supplier CS'],
  },
  {
    id: 'project-bv4',
    kind: 'software',
    title: 'Project B.V.4 Material Control',
    subtitle: 'UPVC Pipes & Quantity Reconciliation',
    category: 'Mega Project',
    poster: '/assets/thumbnails/project-3-1.jpg',
    driveUrl: 'https://drive.google.com/file/d/1ocLaA1u7YhRVZrsg86EfTGUDP4K8QpHF/view?usp=sharing',
    liveUrl: 'https://drive.google.com/file/d/1ocLaA1u7YhRVZrsg86EfTGUDP4K8QpHF/view?usp=sharing',
    description: 'Required vs. ordered vs. site-received material reconciliation under ZFP supervision (Project J23-05900).',
    tags: ['Material Balance', 'ZFP Supervision', 'Riyadh'],
  },
  {
    id: 'po-tracker-dashboard',
    kind: 'software',
    title: 'PO Tracker Excel Dashboard',
    subtitle: '66 POs • $35,127 Financial Analytics',
    category: 'Dashboards',
    poster: '/assets/thumbnails/project-4-1.jpg',
    driveUrl: 'https://drive.google.com/file/d/17yTt58V-Lk_mScmBZYFCxJWJPaGlB_7d/view?usp=sharing',
    liveUrl: 'https://drive.google.com/file/d/17yTt58V-Lk_mScmBZYFCxJWJPaGlB_7d/view?usp=sharing',
    description: 'Automated Excel procurement dashboard tracking 66 Purchase Orders, payment completion (71.3%), and vendor spend.',
    tags: ['Advanced Excel', 'Analytics', 'P2P'],
  },
  {
    id: 'vendor-comparative-statement',
    kind: 'software',
    title: 'Vendor Comparative Statement',
    subtitle: '7.99% Cost Savings (1,640 SAR Saved)',
    category: 'Dashboards',
    poster: '/assets/thumbnails/project-5-1.jpg',
    driveUrl: 'https://drive.google.com/file/d/1cqBXlTmC2XIiamaA2zbGZG0R9081lnyJ/view?usp=sharing',
    liveUrl: 'https://drive.google.com/file/d/1cqBXlTmC2XIiamaA2zbGZG0R9081lnyJ/view?usp=sharing',
    description: 'Multi-supplier quotation evaluation matrix for UPVC pipes achieving 7.99% direct procurement cost reduction.',
    tags: ['Cost Savings', 'Vendor Evaluation', 'RFQ'],
  },
  {
    id: 'office-document-control',
    kind: 'software',
    title: 'Office Document Control System',
    subtitle: 'Administrative Business Pattern Co.',
    category: 'Operations',
    poster: '/assets/thumbnails/project-6-1.jpg',
    driveUrl: 'https://drive.google.com/file/d/1cEVFnmQYM371oIYJmT27zLoi2fvEw2Rq/view?usp=sharing',
    liveUrl: 'https://drive.google.com/file/d/1cEVFnmQYM371oIYJmT27zLoi2fvEw2Rq/view?usp=sharing',
    description: 'Standardized ISO document numbering registers, revision tracking, and fast-retrieval digital archiving.',
    tags: ['ISO Control', 'Digital Archive', 'Riyadh'],
  },
];

/* ───────────── 8. PROCUREMENT CAPABILITIES & SAMPLES ───────────── */
export const SERVICES_PRICING = [
  { id: 'service-1', title: 'Odoo ERP Purchase Order & RFQ Management', priceLabel: 'ERP SYSTEM', price: 'LIVE WORKFLOW', featured: true },
  { id: 'service-2', title: 'Excel PO Tracking & Financial Dashboards', priceLabel: 'PORTFOLIO', price: '66+ POs TRACKED', featured: false },
  { id: 'service-3', title: 'Supplier Comparative Statements (CS)', priceLabel: 'COST SAVING', price: '7.99% SAVED', featured: false },
  { id: 'service-4', title: 'End-to-End Procure-to-Pay (P2P) Cycle', priceLabel: '7 STAGES', price: 'PR → PO → PAY', featured: false },
  { id: 'service-5', title: 'ISO Document Control & Digital Archiving', priceLabel: 'EXPERIENCE', price: '2+ YEARS RIYADH', featured: false },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 66, suffix: '+', label: 'Purchase Orders Managed' },
  { id: 'stat-2', value: 3, suffix: '+', label: 'Banan City Mega Zones' },
  { id: 'stat-3', value: 2, suffix: '+', label: 'Years Experience in Riyadh' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
/* ───────────── 10. EDUCATION & CERTIFICATIONS ───────────── */
export const EDUCATION_ITEMS = [
  {
    id: 'edu-1',
    degree: 'Bachelor of Commerce (B.Com)',
    institution: 'Veer Bahadur Singh Purvanchal University',
    year: 'Graduated',
    details: 'Accounting, Business Economics, Financial Management & Commercial Operations.',
    driveUrl: 'https://drive.google.com/file/d/1e9Lp08tXyBt0VAPHP-sBGdXWsKdwn_lN/view?usp=sharing',
  },
] as const;

export const CERTIFICATION_ITEMS = [
  {
    id: 'cert-1',
    title: 'Odoo ERP Procurement & Inventory Operations',
    issuer: 'Enterprise ERP Workflow Certification',
    badge: 'ODOO ERP',
    driveUrl: 'https://drive.google.com/file/d/1e9Lp08tXyBt0VAPHP-sBGdXWsKdwn_lN/view?usp=sharing',
  },
  {
    id: 'cert-2',
    title: 'Advanced Excel & Procurement Analytics',
    issuer: 'Financial Dashboards, Pivot Tables & Cost Modeling',
    badge: 'EXCEL PRO',
    driveUrl: 'https://drive.google.com/file/d/17yTt58V-Lk_mScmBZYFCxJWJPaGlB_7d/view?usp=sharing',
  },
  {
    id: 'cert-3',
    title: 'ISO Document Control & Digital Archiving',
    issuer: 'Construction & Mega-Project Documentation Standards',
    badge: 'ISO CONTROL',
    driveUrl: 'https://drive.google.com/file/d/1cEVFnmQYM371oIYJmT27zLoi2fvEw2Rq/view?usp=sharing',
  },
] as const;
