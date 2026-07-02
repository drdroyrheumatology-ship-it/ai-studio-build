import React from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import {
  Activity,
  Shield,
  Sparkles,
  GraduationCap,
  FileText,
  BadgeCheck,
  Camera,
  Tv,
  Scissors,
  Layers,
  FileSpreadsheet,
  Award,
  Trophy,
  Medal,
  BookOpen,
  Linkedin,
  Instagram,
  Twitter,
  Facebook,
  Globe,
  Mail,
  Phone,
  MapPin,
  Clock,
  Stethoscope,
  Heart,
  HeartPulse,
  Check,
  Briefcase,
  HelpCircle,
} from 'lucide-react';

const IconsMap: Record<string, React.ComponentType<any>> = {
  Activity,
  Shield,
  Sparkles,
  GraduationCap,
  FileText,
  BadgeCheck,
  Camera,
  Tv,
  Scissors,
  Layers,
  FileSpreadsheet,
  Award,
  Trophy,
  Medal,
  BookOpen,
  Linkedin,
  Instagram,
  Twitter,
  Facebook,
  Globe,
  Mail,
  Phone,
  MapPin,
  Clock,
  Stethoscope,
  Heart,
  HeartPulse,
  Check,
  Briefcase,
  HelpCircle,
};

export interface QualificationItem {
  id: string;
  text: string;
  highlight?: string;
  extra?: string;
  checkmarkColor: 'blue' | 'green' | 'red' | 'purple' | 'amber';
}

export interface SkillCardItem {
  id: string;
  icon: string; // Lucide icon name, e.g., "Shield"
  title: string;
  desc: string;
  iconColor: string; // hex color or tailwind class
  bgColor: string; // hex color or tailwind class
  titleColor: string; // hex color or tailwind class
}

export interface PublicationItem {
  id: string;
  category: string;
  title: string;
  desc: string;
  imageUrl: string; // URL or Base64 string
  iconName: string; // Lucide icon name, e.g., "Award"
  date: string;
  journal?: string;
  abstract: string;
  findings: string[];
  externalLink?: string;
  authors?: string;
}

export interface AwardItem {
  id: string;
  title: string;
  authority: string;
  year: string;
  iconName: string; // Lucide icon name, e.g., "Trophy", "Award", "Medal"
}

export interface BookContributionItem {
  id: string;
  chapterTitle: string;
  coAuthor: string;
  bookName: string;
}

export interface JournalReviewerItem {
  id: string;
  journalName: string;
}

export interface SocialMediaNetworkItem {
  id: string;
  role: string;
  details: string;
}

export interface ExpertiseItem {
  id: string;
  text: string;
}

export interface MembershipItem {
  id: string;
  text: string;
}

export interface SocialMediaItem {
  id: string;
  platform: string; // e.g. 'LinkedIn'
  url: string;
  iconName: string; // Lucide icon name
}

export interface CmsConfig {
  logoUrl?: string; // Optional site logo image (header)
  // Hero / About Content
  heroName: string;
  heroTitle: string;
  heroDescription: string;
  heroBadge: string;
  heroButtonBook: string;
  heroButtonLearn: string;
  heroPhoto: string; // URL or Base64
  
  aboutSubtitle: string;
  aboutTitle: string;
  aboutDescription: string;
  aboutPhoto: string; // URL or Base64
  
  // Quick Facts Bar
  factsPatientsTreated: string;
  factsAcademicExcellence: string;
  factsSpecializationDegree: string;
  factsFormerlyAssociatedWith: string;
  
  // Qualifications List
  qualifications: QualificationItem[];
  
  // Skills & Expertise
  skillsTitle: string;
  skillsList: SkillCardItem[];

  // Procedural Skills
  proceduralSkillsTitle: string;
  proceduralSkillsList: SkillCardItem[];

  // Areas of Expertise
  areasOfExpertiseTitle: string;
  areasOfExpertiseList: ExpertiseItem[];
  
  // Promo Card (Need an Expert Opinion?)
  promoCategory: string;
  promoTitle: string;
  promoDescription: string;
  promoButtonText: string;
  
  // Publications
  publicationsTitle: string;
  publicationsList: PublicationItem[];
  
  // Awards & Recognitions
  awardsTitle: string;
  awardsList: AwardItem[];

  // Memberships & Affiliations
  membershipsTitle: string;
  membershipsList: MembershipItem[];
  journalReviewerText: string;

  // WBMC Registration
  wbmcRegistration: string;
  
  // Contact Info
  contactEmail: string;
  contactPhone: string;
  
  // Footer & Disclaimer
  footerCopyright: string;
  footerDisclaimerTitle: string;
  footerDisclaimerText: string;
  
  // Social Media Links
  socialMediaList: SocialMediaItem[];

  // Academic & Editorial Contributions
  academicSectionTitle: string;
  bookContributions: BookContributionItem[];
  journalReviewerIntro: string;
  journalReviewers: JournalReviewerItem[];
  socialMediaNetworking: SocialMediaNetworkItem[];
}

export const DEFAULT_CMS_CONFIG: CmsConfig = {
  logoUrl: '',
  heroName: 'Dr. Debaditya Roy',
  heroTitle: 'Consultant Rheumatologist',
  heroDescription: 'Dedicated to excellence in Clinical Immunology and Rheumatology, providing patient-centric care through advanced medical diagnostics and expert consultation.',
  heroBadge: 'Renowned Consultant',
  heroButtonBook: 'Book Appointment',
  heroButtonLearn: 'Learn More',
  heroPhoto: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop',
  
  aboutSubtitle: 'About Dr. Roy',
  aboutTitle: 'A Gold Medalist Rheumatologist with Global Training',
  aboutDescription: 'Dr. Debaditya Roy is an esteemed Consultant Rheumatologist specializing in the diagnosis and management of complex autoimmune conditions and musculoskeletal disorders. With extensive clinical experience across premier healthcare institutions, he brings a rigorous, evidence-based approach to patient care.',
  aboutPhoto: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop',
  
  factsPatientsTreated: '5000+',
  factsAcademicExcellence: 'Gold Medalist',
  factsSpecializationDegree: 'DM Rheumatology',
  factsFormerlyAssociatedWith: 'AIIMS, New Delhi',
  
  qualifications: [
    { id: '1', text: 'MBBS, Calcutta University', checkmarkColor: 'blue' },
    { id: '2', text: 'MD General Medicine — Medical College, Kolkata', checkmarkColor: 'blue' },
    { id: '3', text: 'DM Clinical Immunology & Rheumatology — ', highlight: 'GOLD MEDALIST', extra: ' (IPGMER/SSKM)', checkmarkColor: 'blue' },
    { id: '4', text: 'SCE Rheumatology, RCP UK, London', checkmarkColor: 'blue' },
    { id: '5', text: 'EULAR European Certificate in Rheumatology', checkmarkColor: 'blue' },
    { id: '6', text: 'Ex-Senior Resident Rheumatology, AIIMS New Delhi', checkmarkColor: 'blue' },
    { id: '7', text: 'FACR (USA) — International Fellow, American College of Rheumatology', checkmarkColor: 'blue' },
    { id: '8', text: 'MRCP (UK) — Membership of Royal College of Physicians', checkmarkColor: 'blue' },
  ],
  
  skillsTitle: 'Skills & Expertise',
  skillsList: [
    {
      id: 's1',
      icon: 'Shield',
      title: 'Clinical Immunology',
      desc: 'Comprehensive diagnosis and management of immune system dysfunctions and allergic reactions.',
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      titleColor: 'text-[#1565C0]',
    },
    {
      id: 's2',
      icon: 'Sparkles',
      title: 'Rheumatology',
      desc: 'Expert care for rheumatoid arthritis, lupus, and chronic musculoskeletal conditions.',
      iconColor: 'text-[#1565C0]',
      bgColor: 'bg-indigo-50',
      titleColor: 'text-[#1565C0]',
    },
    {
      id: 's3',
      icon: 'GraduationCap',
      title: 'DM Degree',
      desc: 'Doctorate in Medicine, demonstrating the highest level of specialized clinical training.',
      iconColor: 'text-[#1565C0]',
      bgColor: 'bg-white border border-gray-100',
      titleColor: 'text-[#1565C0]',
    },
    {
      id: 's4',
      icon: 'FileText',
      title: 'SCE Rheumatology',
      desc: 'Specialty Certificate Examination from Royal College of Physicians, UK.',
      iconColor: 'text-[#1565C0]',
      bgColor: 'bg-white border border-gray-100',
      titleColor: 'text-[#1565C0]',
    },
    {
      id: 's5',
      icon: 'BadgeCheck',
      title: 'EULAR Certificate',
      desc: 'Certified by European Alliance of Associations for Rheumatology.',
      iconColor: 'text-[#1565C0]',
      bgColor: 'bg-white border border-gray-100',
      titleColor: 'text-[#1565C0]',
    }
  ],

  // Procedural Skills Default values
  proceduralSkillsTitle: 'Procedural Skills & Clinical Capabilities',
  proceduralSkillsList: [
    {
      id: 'ps1',
      icon: 'Activity',
      title: 'Intra-articular & Soft Tissue Injections',
      desc: 'Highly precise joint and soft tissue aspirations and corticosteroid or biologic therapy deliveries under sterile guidance.',
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      titleColor: 'text-[#1565C0]',
    },
    {
      id: 'ps2',
      icon: 'Camera',
      title: 'Musculoskeletal Ultrasound',
      desc: 'Real-time imaging diagnostics for structural joint pathologies, inflammatory synovitis assessment, and needle routing.',
      iconColor: 'text-[#1565C0]',
      bgColor: 'bg-indigo-50',
      titleColor: 'text-[#1565C0]',
    },
    {
      id: 'ps3',
      icon: 'Tv',
      title: 'Nailfold Video Capillaroscopy',
      desc: 'Non-invasive assessment of microvascular morphology for early diagnosis of systemic sclerosis and connective tissue diseases.',
      iconColor: 'text-[#1565C0]',
      bgColor: 'bg-white border border-gray-100',
      titleColor: 'text-[#1565C0]',
    },
    {
      id: 'ps4',
      icon: 'Scissors',
      title: 'Minor Salivary Gland/Lip Biopsy',
      desc: "Outpatient clinical biopsy procedure for histological confirmation of suspected Sjogren's syndrome.",
      iconColor: 'text-[#1565C0]',
      bgColor: 'bg-white border border-gray-100',
      titleColor: 'text-[#1565C0]',
    },
    {
      id: 'ps5',
      icon: 'Layers',
      title: 'Skin Biopsy',
      desc: 'Specialized punch biopsies to aid in confirming cutaneous lupus, vasculitis, or autoinflammatory skin lesions.',
      iconColor: 'text-[#1565C0]',
      bgColor: 'bg-white border border-gray-100',
      titleColor: 'text-[#1565C0]',
    },
    {
      id: 'ps6',
      icon: 'FileSpreadsheet',
      title: 'ANA/ANCA Interpretation',
      desc: 'Expert analytical reading and diagnostic correlation of autoimmune panel assays, patterns, and antibody profiles.',
      iconColor: 'text-[#1565C0]',
      bgColor: 'bg-white border border-gray-100',
      titleColor: 'text-[#1565C0]',
    }
  ],

  // Areas of Expertise Default values
  areasOfExpertiseTitle: 'Areas of Expertise & Conditions Treated',
  areasOfExpertiseList: [
    { id: 'aoe1', text: 'Rheumatoid Arthritis' },
    { id: 'aoe2', text: 'Spondyloarthritis' },
    { id: 'aoe3', text: 'Osteoarthritis & Osteoporosis' },
    { id: 'aoe4', text: 'Lupus (SLE)' },
    { id: 'aoe5', text: 'Antiphospholipid Syndrome' },
    { id: 'aoe6', text: 'Vasculitis' },
    { id: 'aoe7', text: 'Myositis' },
    { id: 'aoe8', text: "Sjogren's Syndrome" },
    { id: 'aoe9', text: 'Mixed Connective Tissue Disease' },
    { id: 'aoe10', text: 'Interstitial Lung Disease' },
    { id: 'aoe11', text: 'Gout' },
    { id: 'aoe12', text: 'Sarcoidosis' },
    { id: 'aoe13', text: "Behcet's Syndrome" },
    { id: 'aoe14', text: 'Fibromyalgia & Chronic Pain' },
    { id: 'aoe15', text: 'Autoimmune Uveitis' },
    { id: 'aoe16', text: 'Autoinflammatory Diseases' }
  ],
  
  promoCategory: 'Specialist Care',
  promoTitle: 'Need an Expert Opinion?',
  promoDescription: 'Consult for comprehensive autoimmune and joint disorder diagnosis.',
  promoButtonText: 'Contact Now',
  
  publicationsTitle: 'Publications',
  publicationsList: [
    {
      id: 'pub-gender-inequity-2026',
      category: 'RESEARCH',
      title: 'Key factors contributing to gender inequity in global rheumatology awards: a global survey analysis',
      desc: 'A pivotal global survey investigating gender balance and barriers in prestige rheumatology recognitions.',
      imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=600',
      iconName: 'Award',
      date: '2026',
      journal: 'Rheumatology',
      abstract: 'This global survey analysis is the first comprehensive study mapping key drivers of gender disparity in prestigious awards within the rheumatology specialty. By collecting responses from clinicians worldwide, we identify systemic bias, nomination barriers, and lack of mentorship as central pillars of gender inequity, proposing structural policy reforms for international societies.',
      findings: [
        'Analyzed global survey data representing dozens of countries.',
        'Identified systemic nominations gaps and lack of active advocacy for female rheumatologists.',
        'Proposed objective criteria and transparent selection panels to mitigate gender inequity.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-erasmus-2025',
      category: 'CASE REPORT',
      title: 'Erasmus Syndrome — A Rare Cause of Diffuse Cutaneous Systemic Sclerosis due to Silica Exposure: A Case Report',
      desc: 'An in-depth review of systemic sclerosis triggered by silica dust exposure (Erasmus syndrome).',
      imageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2025',
      journal: 'Bengal Physician Journal',
      abstract: 'Erasmus syndrome refers to the development of systemic sclerosis (scleroderma) following silica dust exposure. This case report discusses a young male occupational sandblaster presenting with progressive skin tightening, Raynaud phenomenon, and severe interstitial lung disease. We highlight the pathophysiology, diagnostic challenges, and critical need for occupational health safety.',
      findings: [
        'Documented classic occupational exposure pathways for silica-induced scleroderma.',
        'Evaluated high-resolution chest tomography showing advanced pulmonary fibrosis.',
        'Emphasized early systemic immunosuppressive management to stabilize lung function.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-osteoporosis-2025',
      category: 'REVIEW',
      title: 'Newer Therapies for Osteoporosis: A Systematic Review',
      desc: 'A detailed evaluation of emerging anabolic and antiresorptive pharmacological treatments.',
      imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600',
      iconName: 'BookOpen',
      date: '2025',
      journal: 'Journal of The Association of Physicians of India',
      abstract: 'This systematic review provides a rigorous comparative synthesis of newer therapeutic agents for osteoporosis, including novel bone-forming agents (anabolics) and advanced antiresorptive options. The review analyzes trial efficacy, fracture risk reduction, safety profiles, and guidelines for long-term sequential therapy.',
      findings: [
        'Synthesized comparative data for dual-action bone builders.',
        'Reviewed clinical guidelines for transitioning from anabolics to antiresorptive therapy.',
        'Evaluated real-world adherence and safety markers across large patient cohorts.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-vexas-2024',
      category: 'CASE REPORT',
      title: 'Elderly Onset Spondyloarthropathy and VEXAS Syndrome: A Case Report',
      desc: 'Clinical report detailing the unique association between late-onset spondyloarthropathy and VEXAS syndrome.',
      imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2024',
      journal: 'MJR',
      abstract: 'VEXAS (vacuoles, E1 enzyme, X-linked, autoinflammatory, somatic) syndrome is a newly recognized clonal autoinflammatory disease caused by somatic mutations in UBA1. This case describes an elderly male presenting with refractory spondyloarthropathy, macrocytic anemia, neutrophilic dermatosis, and bone marrow vacuoles, illustrating the diagnostic intersection of rheumatology and hematology.',
      findings: [
        'Highlighted UBA1 gene mutation screening in elderly patients with atypical inflammatory conditions.',
        'Discussed glucocorticoid responsiveness and role of targeted JAK inhibitors.',
        'Detailed characteristic vacuolation within myeloid and erythroid precursor cells.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-gender-equity-2024',
      category: 'COMMENTARY',
      title: 'Gender equity in global rheumatology awards',
      desc: 'High-impact analysis of historical award distributions across major international bodies.',
      imageUrl: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=600',
      iconName: 'Users',
      date: '2024',
      journal: 'Annals of the Rheumatic Diseases',
      abstract: 'An in-depth look at historical data from prestigious rheumatology organizations. This commentary explores gender distribution patterns in honorary awards over the past three decades, advocating for proactive policies to recognize women scientists and educators who shape the future of rheumatology.',
      findings: [
        'Quantified historical gender gaps in leadership and award distributions.',
        'Established international recommendations for diverse nominating boards.',
        'Engaged global medical organizations to commit to annual equity auditing.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-jia-2024',
      category: 'RESEARCH',
      title: 'Efficacy and safety of an early response-based tapering regimen of tocilizumab in children with systemic JIA',
      desc: 'A clinical study of targeted tocilizumab tapering based on clinical response in juvenile idiopathic arthritis.',
      imageUrl: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600',
      iconName: 'Activity',
      date: '2024',
      journal: 'Int J of Rheumatic Diseases',
      abstract: 'Systemic Juvenile Idiopathic Arthritis (sJIA) is a severe childhood disease. This clinical study evaluates whether children achieving rapid remission on tocilizumab can safely undergo an early response-based tapering protocol. We monitored flare-up rates, safety markers, and corticosteroid withdrawal success.',
      findings: [
        'Confirmed high clinical remission rates with response-guided biologics dose reductions.',
        'Reported minimal rebound flares when strict response criteria are met before tapering.',
        'Demonstrated a significant reduction in overall healthcare costs and systemic biologic exposure.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-covad-2024',
      category: 'RESEARCH',
      title: 'Characteristics of emerging new autoimmune diseases after COVID-19 vaccination: COVAD sub-study',
      desc: 'Sub-analysis of the global COVAD registry examining new-onset autoimmune signs post-vaccination.',
      imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=600',
      iconName: 'Globe',
      date: '2024',
      journal: 'Int J of Rheumatic Diseases',
      abstract: 'Using data from the international COVID-19 Vaccination in Autoimmune Diseases (COVAD) patient-reported e-survey database, this sub-study evaluates the prevalence, phenotypic presentation, and risk factors of new-onset autoimmune rheumatic diseases following COVID-19 immunization.',
      findings: [
        'Analyzed global patient cohorts to find extremely low overall incidence of post-vaccination autoimmunity.',
        'Identified rheumatoid arthritis and inflammatory myopathies as most common atypical new-onset diseases.',
        'Confirmed that vaccine benefits vastly outweigh transient or rare autoinflammatory responses.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-prostate-2024',
      category: 'CASE REPORT',
      title: 'Uncommon presentation of granulomatosis with polyangiitis: Prostate involvement',
      desc: 'A rare case highlighting localized urogenital manifestations of GPA.',
      imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2024',
      journal: 'Int J of Rheumatic Diseases',
      abstract: 'Granulomatosis with Polyangiitis (GPA) is a systemic necrotizing vasculitis that typically targets the respiratory tract and kidneys. Prostatic involvement is extremely rare, frequently misdiagnosed as malignancy or benign prostatic hyperplasia. We report a classic case of necrotizing vasculitis confirmed via prostatic tissue biopsy.',
      findings: [
        'Identified urogenital tract symptoms as potential initial markers of localized systemic vasculitis.',
        'Established tissue biopsy criteria showing classic necrotizing granulomatous inflammation.',
        'Demonstrated excellent clinical response to combined corticosteroid and cyclophosphamide therapy.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-tofacitinib-pyoderma-2024',
      category: 'RESEARCH',
      title: 'Tofacitinib in pyoderma gangrenosum – A case series',
      desc: 'Clinical evaluation of oral JAK inhibitor tofacitinib in refractory cases of pyoderma gangrenosum.',
      imageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&q=80&w=600',
      iconName: 'Activity',
      date: '2024',
      journal: 'Int J of Rheumatic Diseases',
      abstract: 'Pyoderma gangrenosum is an ulcerative neutrophilic dermatosis that represents a major therapeutic challenge. This case series describes patients with severe, treatment-refractory lesions who achieved complete or near-complete healing after initiating the oral JAK-1/3 inhibitor tofacitinib.',
      findings: [
        'Showed rapid pain relief and cessation of ulcer border advancement within weeks.',
        'Documented successful complete epithelialization of extensive refractory wounds.',
        'Offered a highly viable oral alternative to traditional systemic corticosteroids and anti-TNF biologics.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-pain-myopathies-2023',
      category: 'EDITORIAL',
      title: 'Editorial: Pain in individuals with idiopathic inflammatory myopathies',
      desc: 'A high-level discussion on the recognition, mechanisms, and management of chronic pain in myositis patients.',
      imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2023',
      journal: 'Int J of Rheumatic Diseases',
      abstract: 'Pain has traditionally been considered a secondary or minor symptom in idiopathic inflammatory myopathies (IIM), which are primary muscle weakness syndromes. This editorial challenges this paradigm, analyzing patient-reported data to highlight the significant burden of myofascial, neuropathic, and central pain in chronic myositis.',
      findings: [
        'Highlighted that over 50% of IIM patients report persistent pain impacting quality of life.',
        'Reviewed the complex neuro-inflammatory mechanisms driving pain in inflamed muscle tissue.',
        'Advocated for multimodal pain control including physical rehabilitation and neuromodulators.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-osteonecrosis-2023',
      category: 'RESEARCH',
      title: 'Multifocal osteonecrosis in systemic lupus erythematosus',
      desc: 'An investigation into prevalence and clinical predictors of multifocal avascular bone necrosis in SLE.',
      imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=600',
      iconName: 'Activity',
      date: '2023',
      journal: 'Int J of Rheumatic Diseases',
      abstract: 'Avascular necrosis (AVN) is a well-known complication of systemic lupus erythematosus (SLE), but multifocal involvement (three or more anatomically distinct sites) is uncommon. This study examines clinical characteristics, corticosteroid cumulative dosing, and disease activity parameters associated with multifocal AVN.',
      findings: [
        'Identified high cumulative corticosteroid dose and vasculitis as primary independent risk factors.',
        'Evaluated magnetic resonance imaging (MRI) utility in diagnosing subclinical joint lesions.',
        'Discussed core decompression and conservative joint-preservation strategies.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-tofacitinib-pan-2023',
      category: 'RESEARCH',
      title: 'Tofacitinib as monotherapy in cutaneous polyarteritis nodosa: a case series',
      desc: 'Evaluation of JAK inhibitor monotherapy for localized cutaneous polyarteritis nodosa.',
      imageUrl: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=600',
      iconName: 'Activity',
      date: '2023',
      journal: 'Rheumatology Advances in Practice',
      abstract: 'Cutaneous Polyarteritis Nodosa (cPAN) is a medium-vessel vasculitis limited to the skin. Treatment with high-dose corticosteroids is effective but carries high morbidity. We describe a case series where patients with active, painful subcutaneous nodules and livedo reticularis were successfully treated with oral tofacitinib monotherapy.',
      findings: [
        'Observed complete resolution of cutaneous nodules without the need for steroid co-therapy.',
        'Reported excellent long-term safety profile with no thromboembolic or serious infectious events.',
        'Suggested JAK-STAT signaling inhibition as a target mechanism for localized necrotizing vasculitis.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-reactive-arthritis-bcg-2022',
      category: 'CASE REPORT',
      title: 'Reactive arthritis following intravesical BCG for papillary carcinoma of bladder',
      desc: 'A case reporting the classic immunological reaction of reactive arthritis triggered by intravesical immunotherapy.',
      imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2022',
      journal: 'BMJ Case Reports',
      abstract: 'Intravesical Bacillus Calmette-Guérin (BCG) is a standard adjuvant therapy for superficial bladder carcinoma. Reactive arthritis represents a rare, immune-mediated systemic complication. We report a classic presentation of polyarthritis and conjunctivitis following BCG therapy, resolving with non-steroidal anti-inflammatory drugs and sulfasalazine.',
      findings: [
        'Recognized molecular mimicry between mycobacterial antigens and HLA-B27 alleles.',
        'Emphasized distinguishing sterile reactive arthritis from active mycobacterial joint infections.',
        'Proposed safe restart strategies for cancer therapy following rheumatologic stabilization.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-uveitis-covid-2021',
      category: 'CASE REPORT',
      title: 'Recurrent bilateral idiopathic anterior uveitis with vitritis post COVID-19 infection',
      desc: 'A clinical observation of delayed post-viral hyperinflammatory ocular responses.',
      imageUrl: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2021',
      journal: 'Indian Journal of Rheumatology',
      abstract: 'Severe acute respiratory syndrome coronavirus 2 (SARS-CoV-2) is known to trigger multiple autoimmune and inflammatory syndromes. We describe a patient who developed recurrent, bilateral anterior uveitis complicated by severe vitritis several weeks after recovering from acute COVID-19, highlighting delayed immunological sequelae.',
      findings: [
        'Described typical presentations of late-onset post-COVID ocular inflammatory events.',
        'Demonstrated excellent clinical response to intensive topical and regional corticosteroid injections.',
        'Advised active screening for underlying systemic rheumatological conditions in post-viral uveitis.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-turner-ring-2021',
      category: 'CASE REPORT',
      title: 'Decoding enigma: Turner syndrome with ring chromosome',
      desc: 'Detailed genetic and phenotypic characterization of Turner syndrome involving a mosaic ring chromosome.',
      imageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2021',
      journal: 'Oxford Medical Case Reports',
      abstract: 'Turner syndrome (TS) typically results from complete or partial monosomy of the X chromosome. TS with a mosaic ring chromosome presents a highly heterogeneous clinical phenotype, often including intellectual disability depending on the size of the ring and gene deletion. We describe a young female presenting with classic somatic features.',
      findings: [
        'Conducted cytogenetic karyotyping and chromosomal microarray analysis of the ring structures.',
        'Discussed clinical implications of active X-inactive specific transcript (XIST) locus deletion.',
        'Recommended multidisciplinary growth hormone and endocrinology management in adolescent cases.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-covid-survey-2020',
      category: 'RESEARCH',
      title: 'COVID-19 in rheumatic diseases: A random cross-sectional telephonic survey',
      desc: 'Early pandemic cross-sectional study evaluating COVID-19 incidence and outcomes in patients with established rheumatic diseases.',
      imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600',
      iconName: 'Globe',
      date: '2020',
      journal: 'medRxiv (Pre-Print)',
      abstract: 'Conducted during the peak of the initial COVID-19 wave, this random telephonic survey evaluated infection rates, hospitalization, and treatment compliance among patients with diverse rheumatologic conditions on immunosuppressive therapies.',
      findings: [
        'Established that patients continuing baseline immunosuppression did not have disproportionate severe infection rates.',
        'Identified major pandemic-related medication access barriers and self-discontinuation risks.',
        'Offered reassuring early evidence supporting the maintenance of chronic disease modifier drugs.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-pulmonary-htn-2019',
      category: 'RESEARCH',
      title: 'Pulmonary Hypertension in Connective Tissue Disorders: A Trans-thoracic Echocardiographic Study',
      desc: 'Evaluation of screening methods for pulmonary arterial hypertension in connective tissue diseases.',
      imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=600',
      iconName: 'Activity',
      date: '2019',
      journal: 'JIACM',
      abstract: 'Pulmonary Arterial Hypertension (PAH) is a progressive, life-threatening manifestation of Connective Tissue Diseases (CTDs) such as scleroderma and lupus. This study evaluates the diagnostic utility, sensitivity, and clinical correlation of non-invasive trans-thoracic echocardiography (TTE) in screening CTD cohorts.',
      findings: [
        'Correlated elevated tricuspid regurgitant jet velocities with early symptomatic PAH.',
        'Identified mixed connective tissue disease and scleroderma as highest risk profiles.',
        'Advocated for routine, annual echocardiographic screening in asymptomatic CTD patients.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-ra-myositis-2019',
      category: 'CASE REPORT',
      title: 'Rheumatoid Arthritis Complicated by Myositis and Vasculitic Neuropathy: A Rare Association',
      desc: 'An unusual case highlighting overlap autoimmune presentations involving multiple target organs.',
      imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2019',
      journal: 'J Assoc Physicians India',
      abstract: 'Rheumatoid arthritis (RA) primarily targets the synovial joints, but extra-articular features can involve any organ system. The simultaneous occurrence of severe inflammatory myositis and peripheral vasculitic neuropathy in a patient with seropositive RA represents an extremely rare overlap syndrome with critical diagnostic demands.',
      findings: [
        'Detailed muscle and nerve biopsies proving necrotizing vasculitis and perivascular skeletal muscle inflammation.',
        'Demonstrated successful disease stabilization using combined high-dose steroids and rituximab infusions.',
        'Stressed early recognition of sensory-motor deficits as signs of systemic rheumatoid vasculitis.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-sinus-thrombosis-2018',
      category: 'CASE REPORT',
      title: 'Multiple Cerebral Venous Sinus Thrombosis as First Manifestation of Primary Antiphospholipid Syndrome',
      desc: 'Neurological manifestation of antiphospholipid syndrome presenting with extensive cerebral venous sinus thromboses.',
      imageUrl: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2018',
      journal: 'J Assoc Physicians India',
      abstract: 'Antiphospholipid Syndrome (APS) is a systemic autoimmune disorder characterized by recurrent arterial or venous thrombosis. Cerebral Venous Sinus Thrombosis (CVST) is a rare, high-morbidity manifestation of primary APS. We present a young adult presenting with persistent headaches and papilledema, who tested strongly positive for triple-antiphospholipid antibodies.',
      findings: [
        'Recognized CVST as a critical first presentation of prothrombotic autoimmune states in young patients.',
        'Managed acute phase successfully with intravenous heparin, transitioning to long-term warfarin therapy.',
        'Highlighted the clinical significance of repeating antibody assays at 12 weeks to confirm primary APS diagnosis.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-hypereosinophilia-2018',
      category: 'CASE REPORT',
      title: 'Hypereosinophilia with Eosinophilic Colitis as First Manifestation of Peripheral T Cell Lymphoma',
      desc: 'A rare diagnostic intersection showing how persistent hypereosinophilia and gastrointestinal lesions can herald underlying lymphoma.',
      imageUrl: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2018',
      journal: 'Asian J Pharm Health Sciences',
      abstract: 'Hypereosinophilic syndromes present with tissue-damaging eosinophil infiltration. We report a rare case of an adult presenting with chronic diarrhea, weight loss, severe blood hypereosinophilia, and histologically confirmed eosinophilic colitis. Bone marrow and lymph node biopsies eventually revealed a peripheral T-cell lymphoma.',
      findings: [
        'Demonstrated the importance of evaluating non-clonal hypereosinophilia for underlying paraneoplastic or clonal origins.',
        'Detailed histopathology of colon biopsies showing eosinophilic mucosal degranulation.',
        'Analyzed cytokine-mediated (IL-5) eosinophilic proliferation driven by neoplastic T-lymphocytes.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-hepc-thalassemia-2018',
      category: 'CASE REPORT',
      title: 'Chronic Hepatitis C Complicated by Thalassemia Major and Chronic Osteomyelitis',
      desc: 'Managing complex medical comorbidities in a patient with iron-overload states and chronic bone infections.',
      imageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2018',
      journal: 'J Assoc Physicians India',
      abstract: 'Beta-thalassemia major patients on recurrent transfusions are at high risk for transfusion-acquired Hepatitis C virus (HCV) and iron-overload osteopathy. We discuss the intricate therapeutic balancing required to treat active Hepatitis C and chronic Pseudomonas osteomyelitis of the femur in a patient with severe secondary hemochromatosis.',
      findings: [
        'Managed chronic HCV safely using direct-acting antiviral (DAA) regimens in a transfusion-dependent patient.',
        'Evaluated bone biopsies indicating chronic bacterial osteomyelitis complicating iron-overload bone disease.',
        'Stressed iron chelation therapies to prevent progressive organ dysfunction and osteopenia.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-rs3pe-gastric-2018',
      category: 'CASE REPORT',
      title: 'Remitting Seronegative Symmetrical Synovitis with Pitting Edema Associated with Gastric Carcinoma',
      desc: 'A classical paraneoplastic presentation of RS3PE syndrome heralding gastric malignancy.',
      imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2018',
      journal: 'J Assoc Physicians India',
      abstract: 'Remitting Seronegative Symmetrical Synovitis with Pitting Edema (RS3PE) is a clinical syndrome characterized by sudden-onset symmetrical polysynovitis and prominent pitting edema on the dorsum of hands and feet. This case report discusses an elderly male presenting with classic RS3PE who was subsequently diagnosed with underlying gastric adenocarcinoma.',
      findings: [
        'Highlighted RS3PE as a well-established paraneoplastic phenomenon in elderly populations.',
        'Observed complete resolution of synovitis and pitting edema following successful surgical oncological resection.',
        'Advised thorough malignancy screening in late-onset atypical inflammatory arthritis.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-desmoid-fibromatosis-2017',
      category: 'CASE REPORT',
      title: 'Desmoid Fibromatosis of Lung: A Rare Thoracic Neoplasm',
      desc: 'Clinical, radiological, and pathological features of a highly unusual primary intrathoracic desmoid tumor.',
      imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2017',
      journal: 'Asian J Pharm Health Sciences',
      abstract: 'Desmoid fibromatosis represents a benign but locally aggressive fibroblastic neoplasm. Primary pulmonary or intrathoracic occurrence is exceedingly rare and frequently mimics a malignant lung tumor on CT scans. This case details the successful surgical resection and histopathological confirmation of a chest-wall originating desmoid tumor.',
      findings: [
        'Presented radiographic imaging showing a well-defined, non-metastasizing pulmonary mass.',
        'Confirmed diagnostic cell lineage via immunohistochemical staining for beta-catenin and vimentin.',
        'Discussed long-term surveillance protocols to detect local recurrence.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-graves-thrombocytopenia-2017',
      category: 'CASE REPORT',
      title: "Thrombocytopenia as Harbinger of Graves' Disease: A Rare Presentation",
      desc: 'Autoimmune hematological signs preceding the clinical onset of hyperthyroidism.',
      imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2017',
      journal: 'J Assoc Physicians India',
      abstract: "Autoimmune thrombocytopenia and Graves' hyperthyroidism occasionally coexist due to shared immunogenetic pathways. This case reports a female patient presenting with severe isolated thrombocytopenia and petechiae, initially treated as ITP, who subsequently developed clinical and biochemical signs of thyrotoxicosis.",
      findings: [
        'Identified shared autoimmune thyroid-stimulating hormone and platelet-associated antibodies.',
        'Demonstrated rapid normalization of platelet counts upon achieving euthyroid state with antithyroid medications.',
        'Suggested routine thyroid screening in patients with refractory thrombocytopenia.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-sjogrens-ataxia-2017',
      category: 'CASE REPORT',
      title: "Sensory Ataxia as First Manifestation of Sjogren's Syndrome",
      desc: 'Neurological complications of primary Sjogren\'s syndrome presenting with severe ganglioneuronitis.',
      imageUrl: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2017',
      journal: 'J Assoc Physicians India',
      abstract: "Primary Sjogren's Syndrome (pSS) is an autoimmune disease primarily targeting exocrine glands, but neurological manifestations occur in up to 20% of cases. Sensory ataxic neuropathy due to dorsal root ganglionitis represents a rare, disabling manifestation. We describe a patient presenting with deep sensory loss and ataxia prior to the onset of dry eyes or mouth.",
      findings: [
        'Evaluated electromyography and nerve conduction studies showing selective sensory fiber damage.',
        'Confirmed salivary gland biopsy showing classic focal lymphocytic sialadenitis.',
        'Demonstrated clinical stabilization and improvement following intravenous immunoglobulin (IVIG) therapy.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-cryptococcosis-hiv-2017',
      category: 'CASE REPORT',
      title: 'Extensive Pulmonary Cryptococcosis in an HIV Infected Person: A Case Report',
      desc: 'A clinical presentation of extensive opportunistic fungal infection in advanced immunosuppression.',
      imageUrl: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2017',
      journal: 'Asian J Pharm Health Sciences',
      abstract: 'Pulmonary cryptococcosis is a high-mortality opportunistic infection caused by Cryptococcus neoformans, typically affecting patients with low CD4 counts in advanced HIV. We report a patient with extensive bilateral pulmonary infiltrates and pleural effusion, confirmed via sputum culture and positive cryptococcal antigen tests.',
      findings: [
        'Documented diagnostic CSF and sputum profiles identifying classic encapsulated yeast forms with India ink.',
        'Managed acute pulmonary infection with induction-phase amphotericin B followed by maintenance fluconazole.',
        'Emphasized the timing of Antiretroviral Therapy (ART) initiation to avoid immune reconstitution inflammatory syndrome.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-neuro-sjogren-2017',
      category: 'REVIEW',
      title: "Neuro-Sjogren's: Two Sides of the Same Coin",
      desc: 'A comprehensive review comparing central and peripheral nervous system involvements in primary Sjogren\'s syndrome.',
      imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600',
      iconName: 'BookOpen',
      date: '2017',
      journal: 'Bengal Physicians Journal',
      abstract: "This review synthesizes clinical, diagnostic, and therapeutic knowledge regarding central nervous system (CNS) and peripheral nervous system (PNS) manifestations of primary Sjogren's Syndrome. It explores pathways from myelitis and optic neuritis to sensory-motor neuropathies and autonomic dysfunction.",
      findings: [
        'Classified PNS involvements as sensory ganglioneuronitis, axonal polyneuropathies, and small-fiber neuropathies.',
        'Discussed CNS lesions mimicking multiple sclerosis on brain MRI.',
        'Summarized immunomodulatory protocols for neuro-Sjogren\'s including corticosteroids, cyclophosphamide, and rituximab.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-cardiomyopathy-portal-2017',
      category: 'RESEARCH',
      title: 'Dilated Cardiomyopathy and Portal Hypertension: Which Beta-Blocker to Use?',
      desc: 'Pharmacological discussion on beta-blocker selection in co-existing dilated cardiomyopathy and portal hypertension.',
      imageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&q=80&w=600',
      iconName: 'Activity',
      date: '2017',
      journal: 'J Assoc Physicians India',
      abstract: 'Co-existing dilated cardiomyopathy and cirrhosis with portal hypertension presents a therapeutic dilemma. Non-selective beta-blockers are standard for portal pressure reduction, while specific cardioselective or vasodilating beta-blockers are vital for heart failure. This paper analyzes hemodynamic profiles to guide drug selection.',
      findings: [
        'Evaluated carvedilol as a balanced agent providing dual cardiac and portal pressure management benefits.',
        'Highlighted risks of severe bradycardia and systemic hypotension in concurrent advanced failure states.',
        'Proposed a patient-tailored titrating algorithm based on renal perfusion and hepatic functional reserve.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-antibiotic-resistance-2017',
      category: 'REVIEW',
      title: 'Rising Levels of Antibiotic Resistance in Bacteria: A Cause for Concern',
      desc: 'An analytical review of microbiological resistance mechanisms, global epidemiological patterns, and antibiotic stewardship.',
      imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=600',
      iconName: 'BookOpen',
      date: '2017',
      journal: 'J Assoc Physicians India',
      abstract: 'Antibiotic resistance is one of the biggest threats to global health, food security, and clinical medicine. This review outlines emerging mechanisms of bacterial resistance, highlighting its impact on treating infections in vulnerable immunocompromised cohorts.',
      findings: [
        'Identified over-prescription and agricultural misuse of antibiotics as main drivers of mutational resistance.',
        'Emphasized strict hospital infection control protocols and robust antibiotic stewardship policies.',
        'Discussed novel combination adjuvants and non-pharmacological alternatives such as phage therapy.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-racing-car-sign-2017',
      category: 'CASE REPORT',
      title: "The Racing Car Sign and Devil's Horn Appearance: Corpus Callosum Agenesis",
      desc: 'Classic neuroradiological signs of congenital brain malformations on neuroimaging.',
      imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2017',
      journal: 'Asian J Pharm Health Sciences',
      abstract: 'Agenesis of the Corpus Callosum (ACC) is a common brain malformation. MRI displays distinct diagnostic signs. On axial views, widely spaced, parallel lateral ventricles resemble a racing car (Racing Car Sign), while coronal views show upward protrusion of the third ventricle resembling devil\'s horns.',
      findings: [
        'Presented clear high-definition cranial MRI scans documenting ventriculomegaly and colpocephaly.',
        'Correlated developmental progress and neurological outcomes in patients with isolated ACC.',
        'Discussed prenatal sonographic indicators and counseling strategies for expectant parents.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-drug-lupus-myocarditis-2017',
      category: 'CASE REPORT',
      title: 'Drug-induced Lupus Presenting with Myocarditis',
      desc: 'A severe and life-threatening presentation of drug-induced systemic lupus erythematosus.',
      imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2017',
      journal: 'J Assoc Physicians India',
      abstract: 'Drug-Induced Lupus Erythematosus (DILE) is an autoimmune syndrome caused by continuous exposure to specific medications. Myocarditis is an extremely rare and severe cardiovascular complication. We describe a classic presentation triggered by chronic drug therapy, confirmed via clinical and antibody profiling.',
      findings: [
        'Identified anti-histone antibodies as highly sensitive markers for drug-induced lupus syndromes.',
        'Demonstrated complete cardiac recovery upon immediate discontinuation of the offending drug and short-term corticosteroid use.',
        'Differentiated clinical features of drug-induced lupus from primary idiopathic systemic lupus erythematosus.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-amylase-diabetic-2017',
      category: 'RESEARCH',
      title: 'Serum Amylase and Lipase Levels in Diabetic Ketoacidosis: A Common Misdirection',
      desc: 'Analytical study examining non-pancreatic elevations of pancreatic enzymes during diabetic ketoacidosis.',
      imageUrl: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600',
      iconName: 'Activity',
      date: '2017',
      journal: 'J Assoc Physicians India',
      abstract: 'Diabetic Ketoacidosis (DKA) patients frequently present with abdominal pain and elevated serum amylase and lipase, prompting a false diagnosis of acute pancreatitis. This prospective study measures enzyme elevations in DKA patients without radiographic evidence of pancreatitis to avoid unnecessary interventions.',
      findings: [
        'Documented significant benign elevations of serum pancreatic enzymes in up to 30% of acute DKA cases.',
        'Confirmed that amylase/lipase levels did not correlate with actual pancreatic inflammation on abdominal CT scans.',
        'Recommended abdominal ultrasound or CT to confirm pancreatitis in DKA before modifying clinical management.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-ankle-tb-2017',
      category: 'CASE REPORT',
      title: 'Isolated Tuberculosis of Ankle Joint: A Rare Report',
      desc: 'A case detailing atypical monoarticular presentations of skeletal tuberculosis mimicking inflammatory arthritis.',
      imageUrl: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2017',
      journal: 'Asian J Pharm Health Sciences',
      abstract: 'Musculoskeletal tuberculosis accounts for only 1-3% of all tuberculosis cases, and isolated ankle joint involvement is exceptionally rare. Delayed diagnosis leads to permanent joint destruction. We report a patient with chronic ankle pain and swelling, diagnosed via synovial fluid PCR and histopathological biopsy.',
      findings: [
        'Highlighted synovial biopsy showing epithelioid cell granulomas and acid-fast bacilli.',
        'Achieved full clinical recovery and joint restoration with standard 9-month anti-tubercular therapy.',
        'Stressed maintaining clinical suspicion for tuberculosis in chronic monoarthritis in endemic regions.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-hexadactyly-2016',
      category: 'CASE REPORT',
      title: 'Post-axial Hexadactyly with a Different Skeletal Anatomy in Each of the Four Limbs',
      desc: 'An extremely rare congenital musculoskeletal variation with unique skeletal anatomical differences.',
      imageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2016',
      journal: 'Asian J Pharm Health Sciences',
      abstract: 'Post-axial hexadactyly refers to the presence of an extra digit on the ulnar or fibular side of the limbs. The occurrence of distinct, non-identical skeletal anatomies in each of the four limbs of a single individual is exceptionally rare. We describe the complete radiographic and clinical profiling.',
      findings: [
        'Presented comparative radiographic hand and foot films documenting distinct bony articulations in each limb.',
        'Evaluated genetic pedigree and somatic markers showing no associated syndromic manifestations.',
        'Discussed surgical reconstruction indications for functional and aesthetic optimization.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    },
    {
      id: 'pub-ascites-endometrial-2016',
      category: 'CASE REPORT',
      title: 'Ascites as Initial Presentation of Endometrial Carcinoma: A Case Report',
      desc: 'An uncommon presentation of endometrial cancer mimicking ovarian malignancy or liver cirrhosis.',
      imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600',
      iconName: 'FileText',
      date: '2016',
      journal: 'Asian J Pharm Health Sciences',
      abstract: 'Endometrial carcinoma classically presents with abnormal postmenopausal uterine bleeding. Massive ascites as the primary or presenting manifestation is rare and frequently directs suspicion toward ovarian cancer or hepatic cirrhosis. We describe an elderly patient who underwent thorough cytological and histological workup confirming endometrial origin.',
      findings: [
        'Detailed diagnostic cytology of ascitic fluid showing metastatic adenocarcinoma cells of endometrial origin.',
        'Emphasized endometrial biopsy and pelvic MRI as crucial staging steps in unexplained female ascites.',
        'Discussed standard surgical cytoreduction and chemotherapy protocols.'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    }
  ],
  
  awardsTitle: 'Awards & Recognitions',
  awardsList: [
    {
      id: 'award-1',
      title: 'University Topper and Gold Medalist – DM Clinical Immunology and Rheumatology',
      authority: 'West Bengal University of Health Sciences (WBUHS)',
      year: '',
      iconName: 'Medal',
    },
    {
      id: 'award-2',
      title: 'Dr. Amiya Kumar Kundu Memorial Gold Medal',
      authority: 'West Bengal branch of Indian Rheumatology Association',
      year: '2024',
      iconName: 'Award',
    },
    {
      id: 'award-3',
      title: 'Dr. J.C Patel & Dr. B.C Mehta Best Paper/s Award (Second Position)',
      authority: 'APICON, Bengaluru',
      year: '2017',
      iconName: 'Trophy',
    },
    {
      id: 'award-4',
      title: 'Prof. Sital Ghosh Memorial Award (Second Position)',
      authority: 'Medical College, Kolkata',
      year: '2019',
      iconName: 'Trophy',
    }
  ],

  // Memberships & Affiliations Default values
  membershipsTitle: 'Memberships & Professional Affiliations',
  membershipsList: [
    { id: 'm1', text: 'Life Member, Indian Rheumatology Association (IRA)' },
    { id: 'm2', text: 'Member, APLAR Young Rheumatologist (AYR)' },
    { id: 'm3', text: 'International Fellow, American College of Rheumatology (FACR)' },
    { id: 'm4', text: 'Social Media Team Member — Journal of Rheumatology & Indian Journal of Rheumatology' }
  ],
  journalReviewerText: 'Peer reviewer for 50+ articles in journals including Oxford Rheumatology, Clinical Rheumatology, International Journal of Rheumatic Diseases, and Indian Journal of Rheumatology.',

  // WBMC Registration default
  wbmcRegistration: 'WBMC Reg. No. 72514',
  
  contactEmail: 'debadityaroy89@gmail.com',
  contactPhone: '+91 9354465808',
  
  footerCopyright: '© 2026 Dr. Debaditya Roy. All rights reserved.',
  footerDisclaimerTitle: 'Medical Disclaimer:',
  footerDisclaimerText: 'All information published on this website is for general reference and patient educational purposes only. It does not constitute formal medical diagnosis, treatment recommendations, or the establishment of a doctor-patient relationship. Please consult Dr. Debaditya Roy or a licensed medical practitioner directly for personalized clinical evaluations and rheumatology prescriptions.',
  
  socialMediaList: [
    { id: 'soc1', platform: 'LinkedIn', url: 'https://linkedin.com', iconName: 'Linkedin' },
    { id: 'soc2', platform: 'Instagram', url: 'https://instagram.com', iconName: 'Instagram' },
    { id: 'soc3', platform: 'Twitter', url: 'https://twitter.com', iconName: 'Twitter' },
  ],

  // Academic & Editorial Contributions Default values
  academicSectionTitle: 'Academic & Editorial Contributions',
  bookContributions: [
    {
      id: 'bc-1',
      chapterTitle: 'Chapter on Granulomatous Myositis',
      coAuthor: 'Dr. BG Dharmanand',
      bookName: 'ICP Monograph: Inflammatory Myopathy'
    },
    {
      id: 'bc-2',
      chapterTitle: 'Chapter on Treatment Principles and Guidelines',
      coAuthor: 'Dr. Benzeeta Pinto',
      bookName: 'Rheumatology Clinics'
    },
    {
      id: 'bc-3',
      chapterTitle: 'Chapter on Immune Mediated Necrotizing Myopathy',
      coAuthor: 'Dr. Rudra Prosad Goswami',
      bookName: 'ICP Monograph: Inflammatory Myopathy'
    },
    {
      id: 'bc-4',
      chapterTitle: 'Chapter on Use of Biologics in Connective Tissue Disorders',
      coAuthor: 'Dr. Atanu Pal',
      bookName: 'Biologics, Biosimilars and Targeted Immunotherapies in Dermatology'
    }
  ],
  journalReviewerIntro: 'Reviewed over 50 articles in prestigious international and national journals, including:',
  journalReviewers: [
    { id: 'jr-1', journalName: 'Oxford Rheumatology' },
    { id: 'jr-2', journalName: 'Clinical Rheumatology' },
    { id: 'jr-3', journalName: 'International Journal of Rheumatic Diseases' },
    { id: 'jr-4', journalName: 'Indian Journal of Rheumatology' },
    { id: 'jr-5', journalName: 'Springer Nature' }
  ],
  socialMediaNetworking: [
    {
      id: 'smn-1',
      role: 'Global Social Media Ambassador',
      details: 'Australian Annual Conference in Rheumatology (2022) & American College of Rheumatology (ACR) Convergence (2022, 2023, 2024, 2025)'
    },
    {
      id: 'smn-2',
      role: 'Official Member, Social Media Team',
      details: 'Journal of Rheumatology & Indian Journal of Rheumatology'
    }
  ]
};

const STORAGE_KEY = 'dr_roy_cms_config';

export function getCmsConfig(): CmsConfig {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Ensure any newly added fields have defaults
      const merged = { ...DEFAULT_CMS_CONFIG, ...parsed };
      
      // Auto-migrate old default 3-item list to the real 36-item list
      if (
        Array.isArray(merged.publicationsList) &&
        (merged.publicationsList.length <= 3 ||
          merged.publicationsList.some((p: any) => p.id === 'pub1' || p.id === 'pub2' || p.id === 'pub3'))
      ) {
        merged.publicationsList = DEFAULT_CMS_CONFIG.publicationsList;
      }

      // Guarantee defaults for every publication item
      if (Array.isArray(merged.publicationsList)) {
        merged.publicationsList = merged.publicationsList.map((p: any) => ({
          ...p,
          externalLink: p.externalLink || '',
          authors: p.authors || 'Roy D et al.'
        }));
      }

      // Filter out any placeholders
      if (Array.isArray(merged.qualifications)) {
        merged.qualifications = merged.qualifications.filter((q: any) => 
          q.text && !q.text.includes('fafafafagfaggagga') && q.text.trim() !== ''
        );
      }
      if (Array.isArray(merged.skillsList)) {
        merged.skillsList = merged.skillsList.filter((s: any) => 
          s.title && !s.title.includes('aafaaf') && (!s.desc || !s.desc.includes('fafa'))
        );
      }
      return merged;
    }
  } catch (e) {
    console.error('Error parsing CMS config:', e);
  }
  return DEFAULT_CMS_CONFIG;
}

export async function fetchCmsConfigFromFirestore(): Promise<CmsConfig | null> {
  if (!isFirebaseConfigured) return null;
  try {
    const docRef = doc(db, 'cms_configs', 'main');
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const data = docSnap.data() as CmsConfig;
      const merged = { ...DEFAULT_CMS_CONFIG, ...data };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      window.dispatchEvent(new Event('cms_config_changed'));
      return merged;
    } else {
      const current = getCmsConfig();
      await setDoc(docRef, current);
    }
  } catch (error) {
    console.error('Error fetching CMS config from Firestore:', error);
  }
  return null;
}

export async function saveCmsConfigToFirestore(config: CmsConfig): Promise<void> {
  if (!isFirebaseConfigured) return;
  try {
    const docRef = doc(db, 'cms_configs', 'main');
    await setDoc(docRef, config);
    console.log('CMS config successfully saved to Firestore!');
  } catch (error) {
    console.error('Error saving CMS config to Firestore:', error);
  }
}

export function saveCmsConfig(config: CmsConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch (e) {
    console.error('Failed to save CMS config to localStorage due to quota limits:', e);
  }
  
  // Async background save to Firestore
  saveCmsConfigToFirestore(config);
  
  // Dispatch a custom event to notify components that the state has changed
  window.dispatchEvent(new Event('cms_config_changed'));
}

export function resetCmsConfig(): CmsConfig {
  saveCmsConfig(DEFAULT_CMS_CONFIG);
  return DEFAULT_CMS_CONFIG;
}

// Helper to dynamically render a Lucide icon by its name
export function renderIcon(iconName: string, className?: string): React.ReactElement | null {
  const IconComponent = IconsMap[iconName] || IconsMap.Activity || Activity;
  return React.createElement(IconComponent, { className });
}

// Reorder helper
export function reorderItems<T>(list: T[], startIndex: number, endIndex: number): T[] {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
}

// Image compression utility to avoid local storage quota limits
export function compressImage(
  fileOrBase64: File | string,
  maxWidth: number,
  maxHeight: number,
  quality: number,
  callback: (compressedBase64: string) => void
): void {
  const img = new Image();
  img.onload = () => {
    let width = img.width;
    let height = img.height;

    if (width > height) {
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
    } else {
      if (height > maxHeight) {
        width = Math.round((width * maxHeight) / height);
        height = maxHeight;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(img, 0, 0, width, height);
      const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
      callback(compressedDataUrl);
    } else {
      callback(typeof fileOrBase64 === 'string' ? fileOrBase64 : '');
    }
  };

  img.onerror = () => {
    callback(typeof fileOrBase64 === 'string' ? fileOrBase64 : '');
  };

  if (typeof fileOrBase64 === 'string') {
    img.src = fileOrBase64;
  } else {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        img.src = e.target.result as string;
      }
    };
    reader.readAsDataURL(fileOrBase64);
  }
}
