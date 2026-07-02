import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lock,
  LogOut,
  Save,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  RefreshCw,
  Download,
  CheckCircle,
  FileText,
  Settings,
  HelpCircle,
  Activity,
  Image as ImageIcon,
  Shield,
  Sparkles,
  GraduationCap,
  BadgeCheck,
  Award,
  Trophy,
  BookOpen,
  Users,
  Linkedin,
  Instagram,
  Twitter,
  Facebook,
  Globe,
  Mail,
  Phone,
  ArrowLeft
} from 'lucide-react';
import {
  CmsConfig,
  getCmsConfig,
  saveCmsConfig,
  resetCmsConfig,
  QualificationItem,
  SkillCardItem,
  PublicationItem,
  AwardItem,
  SocialMediaItem,
  BookContributionItem,
  JournalReviewerItem,
  SocialMediaNetworkItem,
  renderIcon,
  compressImage
} from '../lib/cmsState';
import { isFirebaseConfigured } from '../lib/firebase';

interface AdminPanelProps {
  onBackToSite: () => void;
}

const POPULAR_ICONS = [
  'Shield', 'Sparkles', 'GraduationCap', 'FileText', 'BadgeCheck', 'Award',
  'BookOpen', 'Users', 'Linkedin', 'Instagram', 'Twitter', 'Facebook',
  'Activity', 'Stethoscope', 'Heart', 'HeartPulse', 'Check', 'Briefcase',
  'HelpCircle', 'Globe', 'Mail', 'Phone', 'MapPin', 'Clock'
];

const COLOR_CLASSES = [
  { name: 'Blue', bg: 'bg-blue-50 border-blue-100', text: 'text-blue-600', fill: '#1565C0' },
  { name: 'Indigo', bg: 'bg-indigo-50 border-indigo-100', text: 'text-indigo-600', fill: '#4f46e5' },
  { name: 'Purple', bg: 'bg-purple-50 border-purple-100', text: 'text-purple-600', fill: '#9333ea' },
  { name: 'Emerald', bg: 'bg-emerald-50 border-emerald-100', text: 'text-emerald-600', fill: '#059669' },
  { name: 'Rose', bg: 'bg-rose-50 border-rose-100', text: 'text-rose-600', fill: '#e11d48' },
  { name: 'Amber', bg: 'bg-amber-50 border-amber-100', text: 'text-amber-600', fill: '#d97706' },
  { name: 'Slate Gray', bg: 'bg-slate-50 border-slate-100', text: 'text-slate-600', fill: '#475569' }
];

function extractGoogleDriveId(url: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  
  // 1. https://lh3.googleusercontent.com/d/FILE_ID
  const regLh = /lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]{25,100})/;
  const matchLh = trimmed.match(regLh);
  if (matchLh && matchLh[1]) return matchLh[1];

  // 2. https://drive.google.com/file/d/FILE_ID/...
  const regD = /\/file\/d\/([a-zA-Z0-9_-]{25,100})/;
  const matchD = trimmed.match(regD);
  if (matchD && matchD[1]) return matchD[1];
  
  // 3. https://drive.google.com/open?id=FILE_ID or https://drive.google.com/uc?id=FILE_ID
  const regId = /[?&]id=([a-zA-Z0-9_-]{25,100})/;
  const matchId = trimmed.match(regId);
  if (matchId && matchId[1]) return matchId[1];
  
  // 4. Raw file id alone: 25 to 100 alphanumeric/hyphen/underscore characters
  if (/^[a-zA-Z0-9_-]{25,100}$/.test(trimmed)) {
    return trimmed;
  }
  
  return null;
}

function GoogleDriveInput({
  value,
  onChange,
  label = "Google Drive Image Link",
  placeholder = "Pasted Google Drive share link (e.g., https://drive.google.com/file/d/...)"
}: {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  placeholder?: string;
}) {
  const [inputValue, setInputValue] = useState(value);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loadSuccess, setLoadSuccess] = useState(false);

  useEffect(() => {
    setInputValue(value);
    if (!value) {
      setLoadError(null);
      setLoadSuccess(false);
    }
  }, [value]);

  const handlePasteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    setLoadError(null);
    setLoadSuccess(false);

    if (!val.trim()) {
      onChange('');
      return;
    }

    const fileId = extractGoogleDriveId(val);
    if (fileId) {
      const directUrl = `https://lh3.googleusercontent.com/d/${fileId}`;
      onChange(directUrl);
    } else {
      if (val.includes('drive.google.com') || val.includes('docs.google.com') || val.includes('googleusercontent.com')) {
        setLoadError("Could not extract a valid File ID from this Google Drive link. Please check the URL.");
      } else {
        setLoadError("Please paste a valid Google Drive sharing link (e.g., containing /file/d/FILE_ID/view).");
      }
    }
  };

  const isImageUrl = value && (value.startsWith('http://') || value.startsWith('https://') || value.startsWith('data:image/'));

  return (
    <div className="space-y-1.5 font-sans mt-2">
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          className="block w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-sans focus:ring-1 focus:ring-blue-500 focus:outline-none"
          placeholder={placeholder}
          value={inputValue}
          onChange={handlePasteChange}
        />
      </div>

      {isImageUrl && (
        <div className="flex items-start gap-3 mt-2 p-2 bg-slate-50 border border-slate-100 rounded-lg">
          <div className="relative w-12 h-12 bg-white rounded border overflow-hidden flex-shrink-0 flex items-center justify-center">
            {!loadError ? (
              <img
                src={value}
                alt="Preview"
                className="max-w-full max-h-full object-cover"
                referrerPolicy="no-referrer"
                onLoad={() => {
                  setLoadSuccess(true);
                  setLoadError(null);
                }}
                onError={() => {
                  setLoadSuccess(false);
                  setLoadError("Image failed to load — please check that the file sharing is set to 'Anyone with the link' in Google Drive, then try again.");
                }}
              />
            ) : (
              <div className="text-slate-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0 text-[11px]">
            {loadSuccess && (
              <p className="text-emerald-600 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                Successfully loaded from Google Drive!
              </p>
            )}
            {loadError && (
              <p className="text-red-500 font-medium leading-normal">
                {loadError}
              </p>
            )}
            {!loadSuccess && !loadError && (
              <p className="text-slate-400">Verifying image link...</p>
            )}
            <p className="text-slate-400 truncate mt-0.5" title={value}>{value}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminPanel({ onBackToSite }: AdminPanelProps) {
  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // CMS State
  const [config, setConfig] = useState<CmsConfig>(DEFAULT_CMS_CONFIG_PLACEHOLDER());
  const [activeTab, setActiveTab] = useState<'hero' | 'qualifications' | 'skills' | 'proceduralSkills' | 'areasOfExpertise' | 'memberships' | 'publications' | 'academic' | 'awards' | 'contact' | 'social' | 'footer'>('hero');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  // Load CMS configuration on mount
  useEffect(() => {
    setConfig(getCmsConfig());
    
    // Auto-login session in development or local preview for convenience
    const sessionToken = localStorage.getItem('dr_roy_admin_session');
    if (sessionToken === 'authenticated') {
      setIsLoggedIn(true);
    }
  }, []);

  function DEFAULT_CMS_CONFIG_PLACEHOLDER(): CmsConfig {
    return getCmsConfig();
  }

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple, direct credentials as requested
    if (email.trim() === 'admin@drroy.com' && password === 'admin123') {
      setIsLoggedIn(true);
      setLoginError('');
      localStorage.setItem('dr_roy_admin_session', 'authenticated');
    } else {
      setLoginError('Invalid email or password. Please use admin@drroy.com & admin123');
    }
  };

  // Handle Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('dr_roy_admin_session');
  };

  // Save changes to dynamic store
  const handleSave = () => {
    setSaveStatus('saving');
    try {
      saveCmsConfig(config);
      setTimeout(() => {
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus('idle'), 3000);
      }, 800);
    } catch (e) {
      console.error(e);
      setSaveStatus('error');
    }
  };

  // Reset to original defaults
  const handleResetToDefaults = () => {
    if (window.confirm('Are you absolutely sure you want to restore the entire website to its original factory defaults? This will overwrite your current changes.')) {
      const resetData = resetCmsConfig();
      setConfig(resetData);
      alert('Website restored successfully!');
    }
  };

  // Export JSON Config
  const handleExportConfig = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(config, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `dr_roy_website_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import JSON Config
  const handleImportConfig = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (parsed && typeof parsed === 'object') {
            setConfig({ ...config, ...parsed });
            saveCmsConfig({ ...config, ...parsed });
            alert('Website configuration imported successfully and updated live!');
          } else {
            alert('Invalid backup file structure.');
          }
        } catch (err) {
          alert('Failed to parse JSON backup file.');
        }
      };
    }
  };

  // Image Upload handler (Base64)
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, fieldName: 'heroPhoto' | 'aboutPhoto' | 'logoUrl' | string) => {
    const file = e.target.files?.[0];
    if (file) {
      const maxWidth = fieldName === 'logoUrl' ? 160 : 800;
      const maxHeight = fieldName === 'logoUrl' ? 160 : 800;
      const quality = 0.8;
      compressImage(file, maxWidth, maxHeight, quality, (compressedBase64) => {
        if (fieldName === 'heroPhoto' || fieldName === 'aboutPhoto' || fieldName === 'logoUrl') {
          setConfig(prev => ({ ...prev, [fieldName]: compressedBase64 }));
        } else if (fieldName.startsWith('pub-')) {
          const pubId = fieldName.substring(4);
          setConfig(prev => ({
            ...prev,
            publicationsList: prev.publicationsList.map(p => p.id === pubId ? { ...p, imageUrl: compressedBase64 } : p)
          }));
        }
      });
    }
  };

  // Field edit updates
  const updateField = (key: keyof CmsConfig, val: any) => {
    setConfig(prev => ({ ...prev, [key]: val }));
  };

  // Qualifications Add/Edit/Delete/Reorder
  const addQualification = () => {
    const newItem: QualificationItem = {
      id: Date.now().toString(),
      text: 'New Qualification / Certification Detail',
      checkmarkColor: 'blue'
    };
    setConfig(prev => ({
      ...prev,
      qualifications: [...prev.qualifications, newItem]
    }));
  };

  const editQualification = (id: string, text: string, highlight?: string, extra?: string) => {
    setConfig(prev => ({
      ...prev,
      qualifications: prev.qualifications.map(q => q.id === id ? { ...q, text, highlight, extra } : q)
    }));
  };

  const editQualificationColor = (id: string, color: 'blue' | 'green' | 'red' | 'purple' | 'amber') => {
    setConfig(prev => ({
      ...prev,
      qualifications: prev.qualifications.map(q => q.id === id ? { ...q, checkmarkColor: color } : q)
    }));
  };

  const deleteQualification = (id: string) => {
    setConfig(prev => ({
      ...prev,
      qualifications: prev.qualifications.filter(q => q.id !== id)
    }));
  };

  const moveQualification = (index: number, direction: 'up' | 'down') => {
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= config.qualifications.length) return;
    const list = [...config.qualifications];
    const temp = list[index];
    list[index] = list[nextIndex];
    list[nextIndex] = temp;
    setConfig(prev => ({ ...prev, qualifications: list }));
  };

  // Skills Helpers
  const addSkill = () => {
    const newItem: SkillCardItem = {
      id: Date.now().toString(),
      icon: 'Shield',
      title: 'Specialized Expertise Area',
      desc: 'Describe Dr. Roy\'s capability, diagnostic procedure, or treatment focus for this category.',
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      titleColor: 'text-[#1565C0]'
    };
    setConfig(prev => ({
      ...prev,
      skillsList: [...prev.skillsList, newItem]
    }));
  };

  const editSkill = (id: string, updated: Partial<SkillCardItem>) => {
    setConfig(prev => ({
      ...prev,
      skillsList: prev.skillsList.map(s => s.id === id ? { ...s, ...updated } : s)
    }));
  };

  const deleteSkill = (id: string) => {
    setConfig(prev => ({
      ...prev,
      skillsList: prev.skillsList.filter(s => s.id !== id)
    }));
  };

  const moveSkill = (index: number, direction: 'up' | 'down') => {
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= config.skillsList.length) return;
    const list = [...config.skillsList];
    const temp = list[index];
    list[index] = list[nextIndex];
    list[nextIndex] = temp;
    setConfig(prev => ({ ...prev, skillsList: list }));
  };

  // Procedural Skills Helpers
  const addProceduralSkill = () => {
    const newItem: SkillCardItem = {
      id: 'ps-' + Date.now().toString(),
      icon: 'Activity',
      title: 'New Procedural Skill',
      desc: 'Describe this clinical procedure or diagnostic standard.',
      iconColor: 'text-[#1565C0]',
      bgColor: 'bg-white border border-gray-100',
      titleColor: 'text-[#1565C0]'
    };
    setConfig(prev => ({
      ...prev,
      proceduralSkillsList: [...(prev.proceduralSkillsList || []), newItem]
    }));
  };

  const editProceduralSkill = (id: string, updated: Partial<SkillCardItem>) => {
    setConfig(prev => ({
      ...prev,
      proceduralSkillsList: (prev.proceduralSkillsList || []).map(s => s.id === id ? { ...s, ...updated } : s)
    }));
  };

  const deleteProceduralSkill = (id: string) => {
    setConfig(prev => ({
      ...prev,
      proceduralSkillsList: (prev.proceduralSkillsList || []).filter(s => s.id !== id)
    }));
  };

  const moveProceduralSkill = (index: number, direction: 'up' | 'down') => {
    const list = [...(config.proceduralSkillsList || [])];
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= list.length) return;
    const temp = list[index];
    list[index] = list[nextIndex];
    list[nextIndex] = temp;
    setConfig(prev => ({ ...prev, proceduralSkillsList: list }));
  };

  // Areas of Expertise Helpers
  const addExpertise = () => {
    const newItem = {
      id: 'aoe-' + Date.now().toString(),
      text: 'New Treated Condition'
    };
    setConfig(prev => ({
      ...prev,
      areasOfExpertiseList: [...(prev.areasOfExpertiseList || []), newItem]
    }));
  };

  const editExpertise = (id: string, text: string) => {
    setConfig(prev => ({
      ...prev,
      areasOfExpertiseList: (prev.areasOfExpertiseList || []).map(item => item.id === id ? { ...item, text } : item)
    }));
  };

  const deleteExpertise = (id: string) => {
    setConfig(prev => ({
      ...prev,
      areasOfExpertiseList: (prev.areasOfExpertiseList || []).filter(item => item.id !== id)
    }));
  };

  const moveExpertise = (index: number, direction: 'up' | 'down') => {
    const list = [...(config.areasOfExpertiseList || [])];
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= list.length) return;
    const temp = list[index];
    list[index] = list[nextIndex];
    list[nextIndex] = temp;
    setConfig(prev => ({ ...prev, areasOfExpertiseList: list }));
  };

  // Memberships Helpers
  const addMembership = () => {
    const newItem = {
      id: 'mem-' + Date.now().toString(),
      text: 'New Professional Affiliation or Membership'
    };
    setConfig(prev => ({
      ...prev,
      membershipsList: [...(prev.membershipsList || []), newItem]
    }));
  };

  const editMembership = (id: string, text: string) => {
    setConfig(prev => ({
      ...prev,
      membershipsList: (prev.membershipsList || []).map(item => item.id === id ? { ...item, text } : item)
    }));
  };

  const deleteMembership = (id: string) => {
    setConfig(prev => ({
      ...prev,
      membershipsList: (prev.membershipsList || []).filter(item => item.id !== id)
    }));
  };

  const moveMembership = (index: number, direction: 'up' | 'down') => {
    const list = [...(config.membershipsList || [])];
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= list.length) return;
    const temp = list[index];
    list[index] = list[nextIndex];
    list[nextIndex] = temp;
    setConfig(prev => ({ ...prev, membershipsList: list }));
  };

  // Book Contributions Helpers
  const addBookContribution = () => {
    const newItem: BookContributionItem = {
      id: 'bc-' + Date.now().toString(),
      chapterTitle: 'New Book Chapter Title',
      coAuthor: 'Dr. Co-Author Name',
      bookName: 'Name of the Book'
    };
    setConfig(prev => ({
      ...prev,
      bookContributions: [...(prev.bookContributions || []), newItem]
    }));
  };

  const editBookContribution = (id: string, updated: Partial<BookContributionItem>) => {
    setConfig(prev => ({
      ...prev,
      bookContributions: (prev.bookContributions || []).map(item => item.id === id ? { ...item, ...updated } : item)
    }));
  };

  const deleteBookContribution = (id: string) => {
    setConfig(prev => ({
      ...prev,
      bookContributions: (prev.bookContributions || []).filter(item => item.id !== id)
    }));
  };

  const moveBookContribution = (index: number, direction: 'up' | 'down') => {
    const list = [...(config.bookContributions || [])];
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= list.length) return;
    const temp = list[index];
    list[index] = list[nextIndex];
    list[nextIndex] = temp;
    setConfig(prev => ({ ...prev, bookContributions: list }));
  };

  // Journal Reviewer Helpers
  const addJournalReviewer = () => {
    const newItem: JournalReviewerItem = {
      id: 'jr-' + Date.now().toString(),
      journalName: 'New Journal Name'
    };
    setConfig(prev => ({
      ...prev,
      journalReviewers: [...(prev.journalReviewers || []), newItem]
    }));
  };

  const editJournalReviewer = (id: string, updated: Partial<JournalReviewerItem>) => {
    setConfig(prev => ({
      ...prev,
      journalReviewers: (prev.journalReviewers || []).map(item => item.id === id ? { ...item, ...updated } : item)
    }));
  };

  const deleteJournalReviewer = (id: string) => {
    setConfig(prev => ({
      ...prev,
      journalReviewers: (prev.journalReviewers || []).filter(item => item.id !== id)
    }));
  };

  const moveJournalReviewer = (index: number, direction: 'up' | 'down') => {
    const list = [...(config.journalReviewers || [])];
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= list.length) return;
    const temp = list[index];
    list[index] = list[nextIndex];
    list[nextIndex] = temp;
    setConfig(prev => ({ ...prev, journalReviewers: list }));
  };

  // Social Media Networking Helpers
  const addSocialMediaNetwork = () => {
    const newItem: SocialMediaNetworkItem = {
      id: 'smn-' + Date.now().toString(),
      role: 'New Role Title',
      details: 'Role/Conference/Organization Details'
    };
    setConfig(prev => ({
      ...prev,
      socialMediaNetworking: [...(prev.socialMediaNetworking || []), newItem]
    }));
  };

  const editSocialMediaNetwork = (id: string, updated: Partial<SocialMediaNetworkItem>) => {
    setConfig(prev => ({
      ...prev,
      socialMediaNetworking: (prev.socialMediaNetworking || []).map(item => item.id === id ? { ...item, ...updated } : item)
    }));
  };

  const deleteSocialMediaNetwork = (id: string) => {
    setConfig(prev => ({
      ...prev,
      socialMediaNetworking: (prev.socialMediaNetworking || []).filter(item => item.id !== id)
    }));
  };

  const moveSocialMediaNetwork = (index: number, direction: 'up' | 'down') => {
    const list = [...(config.socialMediaNetworking || [])];
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= list.length) return;
    const temp = list[index];
    list[index] = list[nextIndex];
    list[nextIndex] = temp;
    setConfig(prev => ({ ...prev, socialMediaNetworking: list }));
  };

  // Publications Helpers
  const addPublication = () => {
    const newItem: PublicationItem = {
      id: 'pub-' + Date.now().toString(),
      category: 'RESEARCH',
      title: 'New Scientific Publication',
      desc: 'Summary description of the rheumatology study or medical paper.',
      imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600',
      iconName: 'BookOpen',
      date: 'June 2026',
      journal: 'International Journal of Rheumatology Studies',
      abstract: 'Enter the full paper or article abstract details. This abstract will load inside the modal when visitors click Read Publication Abstract.',
      findings: [
        'Key study clinical outcome or finding #1',
        'Key study clinical outcome or finding #2'
      ],
      externalLink: '',
      authors: 'Roy D et al.'
    };
    setConfig(prev => ({
      ...prev,
      publicationsList: [...prev.publicationsList, newItem]
    }));
  };

  const editPublication = (id: string, updated: Partial<PublicationItem>) => {
    setConfig(prev => ({
      ...prev,
      publicationsList: prev.publicationsList.map(p => p.id === id ? { ...p, ...updated } : p)
    }));
  };

  const deletePublication = (id: string) => {
    setConfig(prev => ({
      ...prev,
      publicationsList: prev.publicationsList.filter(p => p.id !== id)
    }));
  };

  const movePublication = (index: number, direction: 'up' | 'down') => {
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= config.publicationsList.length) return;
    const list = [...config.publicationsList];
    const temp = list[index];
    list[index] = list[nextIndex];
    list[nextIndex] = temp;
    setConfig(prev => ({ ...prev, publicationsList: list }));
  };

  // Awards & Recognitions Helpers
  const addAward = () => {
    const newItem: AwardItem = {
      id: 'award-' + Date.now().toString(),
      title: 'New Award or Recognition',
      authority: 'Awarding Institution / Organization',
      year: '2026',
      iconName: 'Trophy',
    };
    setConfig(prev => ({
      ...prev,
      awardsList: [...(prev.awardsList || []), newItem]
    }));
  };

  const editAward = (id: string, updated: Partial<AwardItem>) => {
    setConfig(prev => ({
      ...prev,
      awardsList: (prev.awardsList || []).map(a => a.id === id ? { ...a, ...updated } : a)
    }));
  };

  const deleteAward = (id: string) => {
    setConfig(prev => ({
      ...prev,
      awardsList: (prev.awardsList || []).filter(a => a.id !== id)
    }));
  };

  const moveAward = (index: number, direction: 'up' | 'down') => {
    const awardsList = config.awardsList || [];
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= awardsList.length) return;
    const list = [...awardsList];
    const temp = list[index];
    list[index] = list[nextIndex];
    list[nextIndex] = temp;
    setConfig(prev => ({ ...prev, awardsList: list }));
  };

  // Social Links Helpers
  const addSocial = () => {
    const newItem: SocialMediaItem = {
      id: Date.now().toString(),
      platform: 'Facebook',
      url: 'https://facebook.com',
      iconName: 'Facebook'
    };
    setConfig(prev => ({
      ...prev,
      socialMediaList: [...prev.socialMediaList, newItem]
    }));
  };

  const editSocial = (id: string, updated: Partial<SocialMediaItem>) => {
    setConfig(prev => ({
      ...prev,
      socialMediaList: prev.socialMediaList.map(s => s.id === id ? { ...s, ...updated } : s)
    }));
  };

  const deleteSocial = (id: string) => {
    setConfig(prev => ({
      ...prev,
      socialMediaList: prev.socialMediaList.filter(s => s.id !== id)
    }));
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
        <div className="absolute top-4 left-4">
          <button
            onClick={onBackToSite}
            className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 hover:text-[#1565C0] font-sans font-semibold text-sm rounded-lg border border-gray-200 shadow-sm transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Public Website
          </button>
        </div>

        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-[#1565C0] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Lock className="w-8 h-8 stroke-[2]" />
            </div>
          </div>
          <h2 className="mt-6 text-center text-3xl font-display font-extrabold text-slate-900 tracking-tight">
            Admin Panel Login
          </h2>
          <p className="mt-2 text-center text-sm text-slate-500 max-w">
            Dr. Debaditya Roy Clinic CMS Portal
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow-xl rounded-2xl border border-slate-100 sm:px-10">
            <form className="space-y-6" onSubmit={handleLogin}>
              {loginError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600 font-medium">
                  {loginError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@drroy.com"
                  className="mt-1 block w-full px-4 py-3 border border-slate-200 rounded-xl font-sans text-sm shadow-sm focus:outline-none focus:border-[#1565C0] focus:ring-1 focus:ring-[#1565C0]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1 block w-full px-4 py-3 border border-slate-200 rounded-xl font-sans text-sm shadow-sm focus:outline-none focus:border-[#1565C0] focus:ring-1 focus:ring-[#1565C0]"
                />
              </div>

              <div className="bg-amber-50/70 border border-amber-200/50 p-3.5 rounded-xl text-xs text-amber-800 leading-relaxed space-y-1">
                <span className="font-bold block uppercase tracking-wider text-[10px]">Developer Sandbox Mode:</span>
                <p>Use the following demo credentials to authenticate:</p>
                <p className="font-mono mt-1 font-bold">Email: admin@drroy.com</p>
                <p className="font-mono font-bold">Password: admin123</p>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-[#1565C0] hover:bg-[#0a4891] text-white font-sans font-bold text-sm tracking-wide shadow-md transition-all duration-200 transform hover:-translate-y-0.5"
                >
                  Sign In
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Bar Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1565C0] rounded-xl flex items-center justify-center text-white shadow-md">
              <Settings className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display font-extrabold text-base sm:text-lg text-slate-900 leading-none">
                  Dr. Roy Clinic CMS
                </h1>
                {isFirebaseConfigured ? (
                  <span className="inline-flex items-center gap-1 text-[9px] bg-green-50 text-green-700 border border-green-200 px-1.5 py-0.5 rounded-full font-semibold">
                    <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
                    Firebase
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[9px] bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.5 rounded-full font-semibold">
                    Local Only
                  </span>
                )}
              </div>
              <p className="text-[10px] text-slate-500 font-sans tracking-wide uppercase font-semibold mt-0.5">
                Admin Panel Dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onBackToSite}
              className="px-3 sm:px-4.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-sans font-semibold text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">View Public Website</span>
            </button>

            <button
              onClick={handleSave}
              className={`px-3.5 sm:px-5 py-2 rounded-lg text-white font-sans font-bold text-xs sm:text-sm shadow-md flex items-center gap-1.5 transition-all duration-200 ${
                saveStatus === 'saving'
                  ? 'bg-amber-500'
                  : saveStatus === 'saved'
                  ? 'bg-green-600'
                  : 'bg-[#1565C0] hover:bg-[#0d47a1]'
              }`}
              disabled={saveStatus === 'saving'}
            >
              {saveStatus === 'saving' ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : saveStatus === 'saved' ? (
                <>
                  <CheckCircle className="w-4 h-4 animate-bounce" />
                  <span>Changes Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </>
              )}
            </button>

            <button
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-slate-50 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-2 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col md:flex-row gap-6">
        {/* Left Sidebar Tab Selector */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-3.5 space-y-1.5 sticky top-24">
            <p className="px-3 py-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Sections Editor
            </p>

            <button
              onClick={() => setActiveTab('hero')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans font-bold text-sm tracking-tight text-left transition-all ${
                activeTab === 'hero'
                  ? 'bg-[#1565C0]/10 text-[#1565C0]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ImageIcon className="w-4 h-4 flex-shrink-0" />
              <span>Hero & About</span>
            </button>

            <button
              onClick={() => setActiveTab('qualifications')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans font-bold text-sm tracking-tight text-left transition-all ${
                activeTab === 'qualifications'
                  ? 'bg-[#1565C0]/10 text-[#1565C0]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <GraduationCap className="w-4 h-4 flex-shrink-0" />
              <span>Qualifications</span>
            </button>

            <button
              onClick={() => setActiveTab('skills')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans font-bold text-sm tracking-tight text-left transition-all ${
                activeTab === 'skills'
                  ? 'bg-[#1565C0]/10 text-[#1565C0]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Shield className="w-4 h-4 flex-shrink-0" />
              <span>Skills & Expertise</span>
            </button>

            <button
              onClick={() => setActiveTab('proceduralSkills')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans font-bold text-sm tracking-tight text-left transition-all ${
                activeTab === 'proceduralSkills'
                  ? 'bg-[#1565C0]/10 text-[#1565C0]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Activity className="w-4 h-4 flex-shrink-0" />
              <span>Procedural Skills</span>
            </button>

            <button
              onClick={() => setActiveTab('areasOfExpertise')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans font-bold text-sm tracking-tight text-left transition-all ${
                activeTab === 'areasOfExpertise'
                  ? 'bg-[#1565C0]/10 text-[#1565C0]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <BadgeCheck className="w-4 h-4 flex-shrink-0" />
              <span>Areas of Expertise</span>
            </button>

            <button
              onClick={() => setActiveTab('memberships')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans font-bold text-sm tracking-tight text-left transition-all ${
                activeTab === 'memberships'
                  ? 'bg-[#1565C0]/10 text-[#1565C0]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Users className="w-4 h-4 flex-shrink-0" />
              <span>Memberships & Trust</span>
            </button>

            <button
              onClick={() => setActiveTab('publications')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans font-bold text-sm tracking-tight text-left transition-all ${
                activeTab === 'publications'
                  ? 'bg-[#1565C0]/10 text-[#1565C0]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Award className="w-4 h-4 flex-shrink-0" />
              <span>Publications</span>
            </button>

            <button
              onClick={() => setActiveTab('academic')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans font-bold text-sm tracking-tight text-left transition-all ${
                activeTab === 'academic'
                  ? 'bg-[#1565C0]/10 text-[#1565C0]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="w-4 h-4 flex-shrink-0" />
              <span>Academic Contributions</span>
            </button>

            <button
              onClick={() => setActiveTab('awards')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans font-bold text-sm tracking-tight text-left transition-all ${
                activeTab === 'awards'
                  ? 'bg-[#1565C0]/10 text-[#1565C0]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Trophy className="w-4 h-4 flex-shrink-0" />
              <span>Awards & Honors</span>
            </button>

            <button
              onClick={() => setActiveTab('contact')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans font-bold text-sm tracking-tight text-left transition-all ${
                activeTab === 'contact'
                  ? 'bg-[#1565C0]/10 text-[#1565C0]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Mail className="w-4 h-4 flex-shrink-0" />
              <span>Contact Info</span>
            </button>

            <button
              onClick={() => setActiveTab('social')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans font-bold text-sm tracking-tight text-left transition-all ${
                activeTab === 'social'
                  ? 'bg-[#1565C0]/10 text-[#1565C0]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Linkedin className="w-4 h-4 flex-shrink-0" />
              <span>Social Links</span>
            </button>

            <button
              onClick={() => setActiveTab('footer')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans font-bold text-sm tracking-tight text-left transition-all ${
                activeTab === 'footer'
                  ? 'bg-[#1565C0]/10 text-[#1565C0]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <FileText className="w-4 h-4 flex-shrink-0" />
              <span>Footer & Disclaimer</span>
            </button>

            <div className="pt-4 border-t border-slate-100 mt-4 space-y-2">
              <p className="px-3 py-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                System Utilities
              </p>

              <button
                onClick={handleExportConfig}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 text-xs text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-lg text-left font-semibold font-sans transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Site JSON</span>
              </button>

              <label className="w-full flex items-center gap-2.5 px-3 py-1.5 text-xs text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-lg text-left font-semibold font-sans transition-all cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Import Site JSON</span>
                <input
                  type="file"
                  accept=".json"
                  className="hidden"
                  onChange={handleImportConfig}
                />
              </label>

              <button
                onClick={handleResetToDefaults}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 rounded-lg text-left font-semibold font-sans transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5 text-red-500" />
                <span>Reset Site Defaults</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Content Panel Tab View */}
        <main className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-8">
          <AnimatePresence mode="wait">
            
            {/* HERO & ABOUT */}
            {activeTab === 'hero' && (
              <motion.div
                key="hero"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xl font-display font-extrabold text-slate-900">Hero & About Section</h3>
                  <p className="text-sm text-slate-500 mt-1">Configure Dr. Roy's primary title, introductory taglines, badges, buttons, and photos.</p>
                </div>

                <hr className="border-slate-100" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Dr. Roy's Full Name</label>
                    <input
                      type="text"
                      className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                      value={config.heroName}
                      onChange={(e) => updateField('heroName', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Doctor Specialist Title</label>
                    <input
                      type="text"
                      className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                      value={config.heroTitle}
                      onChange={(e) => updateField('heroTitle', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Top Landing Badge (Pill)</label>
                    <input
                      type="text"
                      className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                      value={config.heroBadge}
                      onChange={(e) => updateField('heroBadge', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">About Section Subtitle</label>
                    <input
                      type="text"
                      className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                      value={config.aboutSubtitle}
                      onChange={(e) => updateField('aboutSubtitle', e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Hero Short Introduction</label>
                  <textarea
                    rows={3}
                    className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                    value={config.heroDescription}
                    onChange={(e) => updateField('heroDescription', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">About Section Title / Heading</label>
                  <input
                    type="text"
                    className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                    value={config.aboutTitle}
                    onChange={(e) => updateField('aboutTitle', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">About Section Main Bio Text</label>
                  <textarea
                    rows={4}
                    className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                    value={config.aboutDescription}
                    onChange={(e) => updateField('aboutDescription', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Hero CTA Book Button Label</label>
                    <input
                      type="text"
                      className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                      value={config.heroButtonBook}
                      onChange={(e) => updateField('heroButtonBook', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Hero CTA Learn More Button Label</label>
                    <input
                      type="text"
                      className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                      value={config.heroButtonLearn}
                      onChange={(e) => updateField('heroButtonLearn', e.target.value)}
                    />
                  </div>
                </div>

                {/* Photo Upload Managers */}
                <div className="space-y-6 pt-2">
                  {/* Site Logo (Header) */}
                  <div className="space-y-2 border border-slate-100 p-4 rounded-xl bg-slate-50/50">
                    <span className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Site Logo (Header)</span>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                      <div className="w-16 h-16 bg-white rounded-xl border p-1.5 shadow-sm overflow-hidden flex-shrink-0 flex items-center justify-center">
                        {config.logoUrl ? (
                          <img src={config.logoUrl} alt="Logo" className="max-w-full max-h-full object-contain" />
                        ) : (
                          <div className="text-slate-300 text-[10px] font-bold text-center">Default SVG</div>
                        )}
                      </div>
                      <div className="flex-1 space-y-1 w-full">
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 hover:border-[#1565C0] text-slate-700 hover:text-[#1565C0] rounded-lg text-xs font-bold font-sans shadow-sm transition-colors cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload Logo Image</span>
                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'logoUrl')} />
                          </label>
                          {config.logoUrl && (
                            <button
                              type="button"
                              onClick={() => updateField('logoUrl', '')}
                              className="px-3 py-1.5 border border-red-200 text-red-600 hover:bg-red-50 rounded-lg text-xs font-bold"
                            >
                              Reset to Default SVG
                            </button>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-400">Replaces the top-left header logo. Transparent PNG or horizontal layout recommended.</p>
                        
                        <GoogleDriveInput
                          value={config.logoUrl || ''}
                          onChange={(url) => updateField('logoUrl', url)}
                          label="Google Drive Logo Link"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Landing Hero Photo */}
                    <div className="space-y-2 border border-slate-100 p-4 rounded-xl bg-slate-50/50 flex flex-col justify-between">
                      <div>
                        <span className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Landing Hero Photo</span>
                        <div className="flex items-center gap-4 mt-2">
                          <div className="w-16 h-20 bg-slate-100 rounded-lg border overflow-hidden flex-shrink-0 flex items-center justify-center text-slate-300 text-[10px]">
                            {config.heroPhoto ? (
                              <img src={config.heroPhoto} alt="Hero avatar" className="w-full h-full object-cover object-top" />
                            ) : (
                              <span>No Photo</span>
                            )}
                          </div>
                          <div className="flex-1 space-y-1">
                            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 hover:border-[#1565C0] text-slate-700 hover:text-[#1565C0] rounded-lg text-xs font-bold font-sans shadow-sm transition-colors cursor-pointer">
                              <Upload className="w-3.5 h-3.5" />
                              <span>Replace Image</span>
                              <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'heroPhoto')} />
                            </label>
                            <p className="text-[10px] text-slate-400">Recommended 3:4 portrait photo aspect ratio</p>
                          </div>
                        </div>
                      </div>
                      <GoogleDriveInput
                        value={config.heroPhoto || ''}
                        onChange={(url) => updateField('heroPhoto', url)}
                        label="Google Drive Image Link"
                      />
                    </div>

                    {/* About Section Card Photo */}
                    <div className="space-y-2 border border-slate-100 p-4 rounded-xl bg-slate-50/50 flex flex-col justify-between">
                      <div>
                        <span className="block text-xs font-bold text-slate-600 uppercase tracking-wider">About Section Card Photo</span>
                        <div className="flex items-center gap-4 mt-2">
                          <div className="w-16 h-20 bg-slate-100 rounded-lg border overflow-hidden flex-shrink-0 flex items-center justify-center text-slate-300 text-[10px]">
                            {config.aboutPhoto ? (
                              <img src={config.aboutPhoto} alt="About card avatar" className="w-full h-full object-cover object-top" />
                            ) : (
                              <span>No Photo</span>
                            )}
                          </div>
                          <div className="flex-1 space-y-1">
                            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 hover:border-[#1565C0] text-slate-700 hover:text-[#1565C0] rounded-lg text-xs font-bold font-sans shadow-sm transition-colors cursor-pointer">
                              <Upload className="w-3.5 h-3.5" />
                              <span>Replace Image</span>
                              <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'aboutPhoto')} />
                            </label>
                            <p className="text-[10px] text-slate-400">Will reflect in the premium profile badge card</p>
                          </div>
                        </div>
                      </div>
                      <GoogleDriveInput
                        value={config.aboutPhoto || ''}
                        onChange={(url) => updateField('aboutPhoto', url)}
                        label="Google Drive Image Link"
                      />
                    </div>
                  </div>
                </div>

                {/* Quick Facts Bar */}
                <div className="pt-4 border-t border-slate-100 space-y-4">
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Quick Facts Horizontal Bar Metrics</h4>
                    <p className="text-xs text-slate-400">Edit the horizontal numbers or text blocks directly.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase">Patients Treated</label>
                      <input
                        type="text"
                        className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-sans font-bold"
                        value={config.factsPatientsTreated}
                        onChange={(e) => updateField('factsPatientsTreated', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase">Academic Excellence</label>
                      <input
                        type="text"
                        className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-sans font-bold"
                        value={config.factsAcademicExcellence}
                        onChange={(e) => updateField('factsAcademicExcellence', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase">Specialization Degree</label>
                      <input
                        type="text"
                        className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-sans font-bold"
                        value={config.factsSpecializationDegree}
                        onChange={(e) => updateField('factsSpecializationDegree', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase">Formerly Associated With</label>
                      <input
                        type="text"
                        className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-sans font-bold"
                        value={config.factsFormerlyAssociatedWith}
                        onChange={(e) => updateField('factsFormerlyAssociatedWith', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* QUALIFICATIONS */}
            {activeTab === 'qualifications' && (
              <motion.div
                key="qualifications"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-display font-extrabold text-slate-900">Academic Qualifications List</h3>
                    <p className="text-sm text-slate-500 mt-1">Manage the bulleted lists shown on Dr. Roy's About profile, supporting custom highlight tags and checkmark styling.</p>
                  </div>
                  <button
                    onClick={addQualification}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Qualification</span>
                  </button>
                </div>

                <hr className="border-slate-100" />

                <div className="space-y-4">
                  {config.qualifications.map((qual, index) => (
                    <div
                      key={qual.id}
                      className="p-4 border border-slate-100 rounded-2xl bg-slate-50/50 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
                    >
                      <div className="flex-1 space-y-3 w-full">
                        <div className="flex flex-wrap gap-2 items-center">
                          <span className="px-2.5 py-0.5 bg-blue-100 text-[#1565C0] font-mono text-[9px] font-bold rounded-full">
                            Bullet #{index + 1}
                          </span>

                          {/* Checkmark Color Picker */}
                          <div className="flex items-center gap-1 ml-2">
                            <span className="text-[10px] text-slate-400 font-semibold uppercase mr-1">Checkmark Color:</span>
                            {(['blue', 'green', 'red', 'purple', 'amber'] as const).map(color => (
                              <button
                                key={color}
                                type="button"
                                onClick={() => editQualificationColor(qual.id, color)}
                                className={`w-3.5 h-3.5 rounded-full border transition-all ${
                                  color === 'blue' ? 'bg-blue-500' :
                                  color === 'green' ? 'bg-green-500' :
                                  color === 'red' ? 'bg-red-500' :
                                  color === 'purple' ? 'bg-purple-500' : 'bg-amber-500'
                                } ${qual.checkmarkColor === color ? 'ring-2 ring-slate-400 border-white scale-110' : 'opacity-60 hover:opacity-100'}`}
                                title={color}
                              />
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                          <div className="lg:col-span-2">
                            <label className="block text-[9px] font-bold text-slate-400 uppercase">Description text</label>
                            <input
                              type="text"
                              value={qual.text}
                              onChange={(e) => editQualification(qual.id, e.target.value, qual.highlight, qual.extra)}
                              className="mt-0.5 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-[#1565C0] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 uppercase">Golden Highlight Tag (Optional)</label>
                            <input
                              type="text"
                              value={qual.highlight || ''}
                              placeholder="e.g. GOLD MEDALIST"
                              onChange={(e) => editQualification(qual.id, qual.text, e.target.value, qual.extra)}
                              className="mt-0.5 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-[#1565C0] focus:outline-none font-bold"
                            />
                          </div>
                          <div className="lg:col-span-3">
                            <label className="block text-[9px] font-bold text-slate-400 uppercase">Sufix/Extra details text (Optional)</label>
                            <input
                              type="text"
                              value={qual.extra || ''}
                              placeholder="e.g.  (IPGMER/SSKM)"
                              onChange={(e) => editQualification(qual.id, qual.text, qual.highlight, e.target.value)}
                              className="mt-0.5 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-[#1565C0] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Controls for item */}
                      <div className="flex sm:flex-col gap-1 w-full sm:w-auto justify-end border-t sm:border-t-0 pt-2 sm:pt-0">
                        <div className="flex gap-1">
                          <button
                            onClick={() => moveQualification(index, 'up')}
                            disabled={index === 0}
                            className="p-1.5 text-slate-400 hover:text-[#1565C0] hover:bg-slate-100 disabled:opacity-30 rounded-lg transition-all"
                            title="Move Up"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => moveQualification(index, 'down')}
                            disabled={index === config.qualifications.length - 1}
                            className="p-1.5 text-slate-400 hover:text-[#1565C0] hover:bg-slate-100 disabled:opacity-30 rounded-lg transition-all"
                            title="Move Down"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteQualification(qual.id)}
                            className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all ml-auto sm:ml-0"
                            title="Delete Item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {config.qualifications.length === 0 && (
                    <div className="p-8 text-center border-2 border-dashed border-slate-100 rounded-2xl text-slate-400">
                      No qualifications listed. Click "Add Qualification" above to list medical degrees or residency experiences.
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* SKILLS & EXPERTISE */}
            {activeTab === 'skills' && (
              <motion.div
                key="skills"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-display font-extrabold text-slate-900">Skills & Expertise Section</h3>
                    <p className="text-sm text-slate-500 mt-1">Manage skill cards (title, description, dynamic vector icons, and customized branding classes).</p>
                  </div>
                  <button
                    onClick={addSkill}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Skill Card</span>
                  </button>
                </div>

                <hr className="border-slate-100" />

                {/* Heading Editor */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Skills Section Title</label>
                  <input
                    type="text"
                    value={config.skillsTitle}
                    onChange={(e) => updateField('skillsTitle', e.target.value)}
                    className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                  />
                </div>

                <div className="space-y-5 pt-2">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Skill Cards Registry</span>
                  {config.skillsList.map((skill, index) => (
                    <div
                      key={skill.id}
                      className="p-5 border border-slate-100 rounded-2xl bg-slate-50/30 flex flex-col lg:flex-row gap-5 items-start justify-between"
                    >
                      <div className="flex-1 space-y-4 w-full">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 bg-blue-100 text-[#1565C0] font-mono text-[9px] font-bold rounded-full">
                            Skill Card #{index + 1}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase">Skill Title</label>
                            <input
                              type="text"
                              value={skill.title}
                              onChange={(e) => editSkill(skill.id, { title: e.target.value })}
                              className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-[#1565C0] focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase">Icon / Custom Image</label>
                            <div className="flex gap-2 mt-1">
                              <select
                                value={POPULAR_ICONS.includes(skill.icon) ? skill.icon : 'Custom'}
                                onChange={(e) => {
                                  if (e.target.value !== 'Custom') {
                                    editSkill(skill.id, { icon: e.target.value });
                                  }
                                }}
                                className="block flex-1 px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-[#1565C0] focus:outline-none bg-white font-sans"
                              >
                                {POPULAR_ICONS.map(ic => <option key={ic} value={ic}>{ic}</option>)}
                                <option value="Custom">-- Custom Lucide or URL --</option>
                              </select>
                              
                              <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-white border border-slate-200 hover:border-[#1565C0] text-slate-700 hover:text-[#1565C0] rounded-lg text-xs font-bold font-sans cursor-pointer transition-all shadow-sm">
                                <Upload className="w-3.5 h-3.5" />
                                <span>Upload</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      compressImage(file, 120, 120, 0.75, (compressed) => {
                                        editSkill(skill.id, { icon: compressed });
                                      });
                                    }
                                  }}
                                />
                              </label>
                            </div>

                            <input
                              type="text"
                              placeholder="Enter manual Lucide icon string or custom image URL"
                              value={skill.icon}
                              onChange={(e) => editSkill(skill.id, { icon: e.target.value })}
                              className="mt-1.5 block w-full px-3 py-1.5 border border-slate-200 rounded-lg text-[10px] focus:ring-1 focus:ring-[#1565C0] focus:outline-none font-mono"
                            />

                            <GoogleDriveInput
                              value={skill.icon && (skill.icon.startsWith('http') || skill.icon.startsWith('data:')) ? skill.icon : ''}
                              onChange={(url) => editSkill(skill.id, { icon: url || 'Shield' })}
                              label="Google Drive Icon Link"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase">Description Text</label>
                          <textarea
                            rows={2}
                            value={skill.desc}
                            onChange={(e) => editSkill(skill.id, { desc: e.target.value })}
                            className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-[#1565C0] focus:outline-none font-sans"
                          />
                        </div>

                        {/* Card Styling customization */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 border-t border-dashed border-slate-100">
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 uppercase">Icon Color Class</label>
                            <input
                              type="text"
                              value={skill.iconColor}
                              onChange={(e) => editSkill(skill.id, { iconColor: e.target.value })}
                              className="mt-0.5 block w-full px-2 py-1.5 border border-slate-200 rounded-md text-[10px] focus:ring-1 focus:ring-[#1565C0] focus:outline-none font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 uppercase">Icon Bg Class</label>
                            <input
                              type="text"
                              value={skill.bgColor}
                              onChange={(e) => editSkill(skill.id, { bgColor: e.target.value })}
                              className="mt-0.5 block w-full px-2 py-1.5 border border-slate-200 rounded-md text-[10px] focus:ring-1 focus:ring-[#1565C0] focus:outline-none font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 uppercase">Title Color Class</label>
                            <input
                              type="text"
                              value={skill.titleColor}
                              onChange={(e) => editSkill(skill.id, { titleColor: e.target.value })}
                              className="mt-0.5 block w-full px-2 py-1.5 border border-slate-200 rounded-md text-[10px] focus:ring-1 focus:ring-[#1565C0] focus:outline-none font-mono"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Controls */}
                      <div className="flex lg:flex-col gap-1 w-full lg:w-auto justify-end border-t lg:border-t-0 pt-3 lg:pt-0">
                        <div className="flex gap-1">
                          <button
                            onClick={() => moveSkill(index, 'up')}
                            disabled={index === 0}
                            className="p-1.5 text-slate-400 hover:text-[#1565C0] hover:bg-slate-100 disabled:opacity-30 rounded-lg transition-all"
                            title="Move Up"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => moveSkill(index, 'down')}
                            disabled={index === config.skillsList.length - 1}
                            className="p-1.5 text-slate-400 hover:text-[#1565C0] hover:bg-slate-100 disabled:opacity-30 rounded-lg transition-all"
                            title="Move Down"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteSkill(skill.id)}
                            className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all ml-auto lg:ml-0"
                            title="Delete Item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {config.skillsList.length === 0 && (
                    <div className="p-8 text-center border-2 border-dashed border-slate-100 rounded-2xl text-slate-400">
                      No skill cards loaded.
                    </div>
                  )}
                </div>

                {/* Promo Card Customization */}
                <div className="pt-6 border-t border-slate-100 space-y-4 bg-slate-50/50 p-6 rounded-2xl">
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Purple/Pink Consultation Call-Out Box</h4>
                    <p className="text-xs text-slate-400 mt-1">Edit the details shown inside the floating gradient panel at the bottom of the skills grid.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase">Pill / Category Tag</label>
                      <input
                        type="text"
                        className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                        value={config.promoCategory}
                        onChange={(e) => updateField('promoCategory', e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase">Button / Action Text</label>
                      <input
                        type="text"
                        className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                        value={config.promoButtonText}
                        onChange={(e) => updateField('promoButtonText', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase">Main Promo Card Heading</label>
                    <input
                      type="text"
                      className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-bold"
                      value={config.promoTitle}
                      onChange={(e) => updateField('promoTitle', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase">Supporting Promo Description</label>
                    <textarea
                      rows={2}
                      className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-sans"
                      value={config.promoDescription}
                      onChange={(e) => updateField('promoDescription', e.target.value)}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* PROCEDURAL SKILLS */}
            {activeTab === 'proceduralSkills' && (
              <motion.div
                key="proceduralSkills"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-display font-extrabold text-slate-900">Procedural Skills Section</h3>
                    <p className="text-sm text-slate-500 mt-1">Manage doctor's specific clinical procedures and capabilities (such as ultrasound, capillaroscopy, biopsies, and injections).</p>
                  </div>
                  <button
                    onClick={addProceduralSkill}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Procedural Skill</span>
                  </button>
                </div>

                <hr className="border-slate-100" />

                {/* Heading Editor */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Procedural Skills Section Title</label>
                  <input
                    type="text"
                    value={config.proceduralSkillsTitle || ''}
                    onChange={(e) => updateField('proceduralSkillsTitle', e.target.value)}
                    className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                    placeholder="Procedural Skills & Clinical Capabilities"
                  />
                </div>

                <div className="space-y-5 pt-2">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Procedural Skills Registry</span>
                  {(config.proceduralSkillsList || []).map((skill, index) => (
                    <div
                      key={skill.id}
                      className="p-5 border border-slate-100 rounded-2xl bg-slate-50/30 flex flex-col lg:flex-row gap-5 items-start justify-between"
                    >
                      <div className="flex-1 space-y-4 w-full">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 bg-blue-100 text-[#1565C0] font-mono text-[9px] font-bold rounded-full">
                            Procedural Skill #{index + 1}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase">Skill Title</label>
                            <input
                              type="text"
                              value={skill.title}
                              onChange={(e) => editProceduralSkill(skill.id, { title: e.target.value })}
                              className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-[#1565C0] focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase">Icon / Custom Image</label>
                            <div className="flex gap-2 mt-1">
                              <select
                                value={POPULAR_ICONS.includes(skill.icon) ? skill.icon : 'Custom'}
                                onChange={(e) => {
                                  if (e.target.value !== 'Custom') {
                                    editProceduralSkill(skill.id, { icon: e.target.value });
                                  }
                                }}
                                className="block flex-1 px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-[#1565C0] focus:outline-none bg-white font-sans"
                              >
                                {POPULAR_ICONS.map(ic => <option key={ic} value={ic}>{ic}</option>)}
                                <option value="Custom">-- Custom Lucide or URL --</option>
                              </select>
                              
                              <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-white border border-slate-200 hover:border-[#1565C0] text-slate-700 hover:text-[#1565C0] rounded-lg text-xs font-bold font-sans cursor-pointer transition-all shadow-sm">
                                <Upload className="w-3.5 h-3.5" />
                                <span>Upload</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      compressImage(file, 120, 120, 0.75, (compressed) => {
                                        editProceduralSkill(skill.id, { icon: compressed });
                                      });
                                    }
                                  }}
                                />
                              </label>
                            </div>
                            
                            {!POPULAR_ICONS.includes(skill.icon) && (
                              <input
                                type="text"
                                placeholder="Paste Lucide Icon Name or Image URL"
                                value={skill.icon}
                                onChange={(e) => editProceduralSkill(skill.id, { icon: e.target.value })}
                                className="mt-2 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-mono"
                              />
                            )}

                            <GoogleDriveInput
                              value={skill.icon && (skill.icon.startsWith('http') || skill.icon.startsWith('data:')) ? skill.icon : ''}
                              onChange={(url) => editProceduralSkill(skill.id, { icon: url || 'Shield' })}
                              label="Google Drive Icon Link"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase">Description / Scope of Service</label>
                          <textarea
                            rows={3}
                            value={skill.desc}
                            onChange={(e) => editProceduralSkill(skill.id, { desc: e.target.value })}
                            className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-sans focus:ring-1 focus:ring-[#1565C0] focus:outline-none"
                            placeholder="Detail the technical complexity, guidance (e.g. sterile or ultrasound-guided), clinical context, or specific application of this procedure."
                          />
                        </div>
                      </div>

                      {/* Right Control Actions */}
                      <div className="flex lg:flex-col gap-2 w-full lg:w-auto border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100 flex-wrap justify-end">
                        <button
                          onClick={() => moveProceduralSkill(index, 'up')}
                          disabled={index === 0}
                          className="p-2 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded-lg disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                          title="Move Up"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => moveProceduralSkill(index, 'down')}
                          disabled={index === (config.proceduralSkillsList || []).length - 1}
                          className="p-2 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded-lg disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                          title="Move Down"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteProceduralSkill(skill.id)}
                          className="p-2 border border-red-200 hover:bg-red-50 text-red-600 rounded-lg cursor-pointer"
                          title="Delete Card"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {(config.proceduralSkillsList || []).length === 0 && (
                    <div className="p-8 text-center border-2 border-dashed border-slate-100 rounded-2xl text-slate-400">
                      No procedural skills listed. Click "Add Procedural Skill" above to build this list.
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* AREAS OF EXPERTISE */}
            {activeTab === 'areasOfExpertise' && (
              <motion.div
                key="areasOfExpertise"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-display font-extrabold text-slate-900">Areas of Expertise</h3>
                    <p className="text-sm text-slate-500 mt-1">Manage the specific rheumatology and immunology conditions Dr. Roy treats (rendered as elegant checkmark pills).</p>
                  </div>
                  <button
                    onClick={addExpertise}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Treated Condition</span>
                  </button>
                </div>

                <hr className="border-slate-100" />

                {/* Section Title */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Expertise Section Title</label>
                  <input
                    type="text"
                    value={config.areasOfExpertiseTitle || ''}
                    onChange={(e) => updateField('areasOfExpertiseTitle', e.target.value)}
                    className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                    placeholder="Areas of Expertise & Conditions Treated"
                  />
                </div>

                {/* Conditions Grid List */}
                <div className="space-y-3 pt-2">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Treated Conditions Registry</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(config.areasOfExpertiseList || []).map((item, index) => (
                      <div
                        key={item.id}
                        className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex items-center gap-3 justify-between"
                      >
                        <div className="flex items-center gap-2 flex-1">
                          <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center font-mono text-[9px] font-bold">
                            {index + 1}
                          </span>
                          <input
                            type="text"
                            value={item.text}
                            onChange={(e) => editExpertise(item.id, e.target.value)}
                            className="flex-1 bg-transparent border-none py-1 px-2 font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:outline-none rounded"
                          />
                        </div>
                        <div className="flex gap-1.5 flex-shrink-0">
                          <button
                            onClick={() => moveExpertise(index, 'up')}
                            disabled={index === 0}
                            className="p-1.5 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => moveExpertise(index, 'down')}
                            disabled={index === (config.areasOfExpertiseList || []).length - 1}
                            className="p-1.5 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteExpertise(item.id)}
                            className="p-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {(config.areasOfExpertiseList || []).length === 0 && (
                    <div className="p-8 text-center border-2 border-dashed border-slate-100 rounded-2xl text-slate-400">
                      No treated conditions listed. Click "Add Treated Condition" above to build this tag grid.
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* MEMBERSHIPS, BADGES, & TRUST */}
            {activeTab === 'memberships' && (
              <motion.div
                key="memberships"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-display font-extrabold text-slate-900">Memberships, Trust, & Accreditations</h3>
                    <p className="text-sm text-slate-500 mt-1">Manage Dr. Roy's official professional memberships, journal reviewer credentials, and medical council registration trust numbers.</p>
                  </div>
                  <button
                    onClick={addMembership}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Membership</span>
                  </button>
                </div>

                <hr className="border-slate-100" />

                {/* Section Title */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Memberships Section Title</label>
                  <input
                    type="text"
                    value={config.membershipsTitle || ''}
                    onChange={(e) => updateField('membershipsTitle', e.target.value)}
                    className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                    placeholder="Memberships & Professional Affiliations"
                  />
                </div>

                {/* WBMC Registration badge */}
                <div className="p-5 border border-emerald-100 rounded-2xl bg-emerald-50/20 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1b4332] uppercase tracking-wider">WBMC Registration Number (Trust Badge)</label>
                    <input
                      type="text"
                      value={config.wbmcRegistration || ''}
                      onChange={(e) => updateField('wbmcRegistration', e.target.value)}
                      className="mt-1.5 block w-full px-3 py-2 bg-white border border-emerald-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                      placeholder="WBMC Reg. No. 72514"
                    />
                  </div>
                  <div className="flex items-center text-xs text-emerald-700 leading-relaxed font-sans pt-4 md:pt-0 pl-1">
                    * Displays as an official, high-trust verification badge next to memberships, reassuring patient safety and state medical board compliance.
                  </div>
                </div>

                {/* Journal Reviewer Credential */}
                <div className="p-5 border border-blue-100 rounded-2xl bg-blue-50/20 space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Journal Reviewer Highlights / Credentials</label>
                  <textarea
                    rows={2}
                    value={config.journalReviewerText || ''}
                    onChange={(e) => updateField('journalReviewerText', e.target.value)}
                    className="block w-full px-3.5 py-2.5 bg-white border border-blue-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    placeholder="Peer reviewer for 50+ articles in journals including Oxford Rheumatology, Clinical Rheumatology, etc."
                  />
                </div>

                {/* Memberships list */}
                <div className="space-y-3 pt-2">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Memberships registry</span>
                  <div className="space-y-3">
                    {(config.membershipsList || []).map((mem, index) => (
                      <div
                        key={mem.id}
                        className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex items-center gap-3 justify-between"
                      >
                        <div className="flex items-center gap-2 flex-1">
                          <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center font-mono text-[9px] font-bold">
                            {index + 1}
                          </span>
                          <input
                            type="text"
                            value={mem.text}
                            onChange={(e) => editMembership(mem.id, e.target.value)}
                            className="flex-1 bg-transparent border-none py-1 px-2 font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:outline-none rounded"
                          />
                        </div>
                        <div className="flex gap-1.5 flex-shrink-0">
                          <button
                            onClick={() => moveMembership(index, 'up')}
                            disabled={index === 0}
                            className="p-1.5 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => moveMembership(index, 'down')}
                            disabled={index === (config.membershipsList || []).length - 1}
                            className="p-1.5 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteMembership(mem.id)}
                            className="p-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {(config.membershipsList || []).length === 0 && (
                    <div className="p-8 text-center border-2 border-dashed border-slate-100 rounded-2xl text-slate-400">
                      No memberships listed. Click "Add Membership" above to build this list.
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* PUBLICATIONS */}
            {activeTab === 'publications' && (
              <motion.div
                key="publications"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-display font-extrabold text-slate-900">Publications & Research Ward</h3>
                    <p className="text-sm text-slate-500 mt-1">Configure research articles, clinical trials, or hospital leadership listings. Click cards on the live site to open beautiful overlays containing the findings and abstracts.</p>
                  </div>
                  <button
                    onClick={addPublication}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Publication</span>
                  </button>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Publications Section Header</label>
                  <input
                    type="text"
                    value={config.publicationsTitle}
                    onChange={(e) => updateField('publicationsTitle', e.target.value)}
                    className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                  />
                </div>

                <div className="space-y-6 pt-2">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Publications List</span>
                  {config.publicationsList.map((pub, index) => (
                    <div
                      key={pub.id}
                      className="p-5 border border-slate-200 rounded-2xl bg-slate-50/20 flex flex-col gap-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                        <span className="px-2.5 py-0.5 bg-blue-100 text-[#1565C0] font-mono text-[9px] font-bold rounded-full w-max">
                          Publication #{index + 1}
                        </span>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => movePublication(index, 'up')}
                            disabled={index === 0}
                            className="p-1 text-slate-400 hover:text-[#1565C0] hover:bg-slate-100 disabled:opacity-30 rounded-lg"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => movePublication(index, 'down')}
                            disabled={index === config.publicationsList.length - 1}
                            className="p-1 text-slate-400 hover:text-[#1565C0] hover:bg-slate-100 disabled:opacity-30 rounded-lg"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deletePublication(pub.id)}
                            className="p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg ml-2"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="md:col-span-2 space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase">Title</label>
                              <input
                                type="text"
                                value={pub.title}
                                onChange={(e) => editPublication(pub.id, { title: e.target.value })}
                                className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase">Category tag</label>
                              <input
                                type="text"
                                value={pub.category}
                                onChange={(e) => editPublication(pub.id, { category: e.target.value.toUpperCase() })}
                                className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-mono font-bold"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase">Journal / Publisher</label>
                              <input
                                type="text"
                                value={pub.journal || ''}
                                onChange={(e) => editPublication(pub.id, { journal: e.target.value })}
                                className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase">Release Date</label>
                              <input
                                type="text"
                                value={pub.date}
                                onChange={(e) => editPublication(pub.id, { date: e.target.value })}
                                className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-bold"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase">Authors</label>
                              <input
                                type="text"
                                value={pub.authors || ''}
                                onChange={(e) => editPublication(pub.id, { authors: e.target.value })}
                                placeholder="e.g. Roy D et al."
                                className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase">External Link (DOI/URL)</label>
                              <input
                                type="text"
                                value={pub.externalLink || ''}
                                onChange={(e) => editPublication(pub.id, { externalLink: e.target.value })}
                                placeholder="e.g. https://doi.org/..."
                                className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-mono"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Image Upload for Publication Card */}
                        <div className="border border-slate-100 p-4 rounded-xl bg-slate-50/50 flex flex-col justify-between">
                          <div>
                            <span className="block text-[10px] font-bold text-slate-400 uppercase">Card Display Image</span>
                            <div className="relative aspect-video rounded-lg overflow-hidden border bg-slate-200 mt-1 mb-2 flex items-center justify-center text-slate-400 text-[10px]">
                              {pub.imageUrl ? (
                                <img src={pub.imageUrl} alt="Pub card preview" className="w-full h-full object-cover" />
                              ) : (
                                <span>No Image</span>
                              )}
                            </div>
                            <label className="w-full inline-flex items-center justify-center gap-1 px-3 py-1.5 bg-white border border-slate-200 hover:border-[#1565C0] text-slate-700 hover:text-[#1565C0] rounded-lg text-[10px] font-bold font-sans cursor-pointer transition-all shadow-sm">
                              <Upload className="w-3.5 h-3.5" />
                              <span>Upload Image</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => handleImageUpload(e, `pub-${pub.id}`)}
                              />
                            </label>
                          </div>
                          <GoogleDriveInput
                            value={pub.imageUrl || ''}
                            onChange={(url) => editPublication(pub.id, { imageUrl: url })}
                            label="Google Drive Image Link"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase">Short description (Shown on main page)</label>
                          <textarea
                            rows={2}
                            value={pub.desc}
                            onChange={(e) => editPublication(pub.id, { desc: e.target.value })}
                            className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-sans"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase">Floating corner badge Icon</label>
                          <select
                            value={pub.iconName}
                            onChange={(e) => editPublication(pub.id, { iconName: e.target.value })}
                            className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white font-sans"
                          >
                            {['Award', 'BookOpen', 'Users', 'FileText', 'Activity', 'Shield', 'GraduationCap'].map(ic => (
                              <option key={ic} value={ic}>{ic}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase">Full clinical abstract (Loads in read overlay)</label>
                        <textarea
                          rows={4}
                          value={pub.abstract}
                          onChange={(e) => editPublication(pub.id, { abstract: e.target.value })}
                          className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-sans leading-relaxed"
                        />
                      </div>

                      {/* Key Findings List Editor */}
                      <div className="space-y-2 border border-slate-100 p-4 rounded-xl bg-slate-50/30">
                        <span className="block text-[10px] font-bold text-slate-400 uppercase">Key Findings Bullet Points (Maximum 3)</span>
                        <div className="space-y-2">
                          {pub.findings.map((f, fi) => (
                            <div key={fi} className="flex gap-2 items-center">
                              <span className="text-xs font-mono text-slate-400 font-bold">#{fi + 1}:</span>
                              <input
                                type="text"
                                value={f}
                                onChange={(e) => {
                                  const newList = [...pub.findings];
                                  newList[fi] = e.target.value;
                                  editPublication(pub.id, { findings: newList });
                                }}
                                className="block-1 px-3 py-1.5 border border-slate-200 rounded-lg text-xs flex-1 focus:outline-none focus:border-[#1565C0]"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}

                  {config.publicationsList.length === 0 && (
                    <div className="p-8 text-center border-2 border-dashed border-slate-100 rounded-2xl text-slate-400">
                      No publication records loaded.
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* ACADEMIC & EDITORIAL CONTRIBUTIONS */}
            {activeTab === 'academic' && (
              <motion.div
                key="academic"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-display font-extrabold text-slate-900">Academic & Editorial Contributions</h3>
                    <p className="text-sm text-slate-500 mt-1">Configure textbook/book contributions and journal reviewer records shown on the site.</p>
                  </div>
                </div>

                <hr className="border-slate-100" />

                {/* Section Title */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Academic Section Title</label>
                  <input
                    type="text"
                    value={config.academicSectionTitle || ''}
                    onChange={(e) => updateField('academicSectionTitle', e.target.value)}
                    className="block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                    placeholder="Academic & Editorial Contributions"
                  />
                </div>

                {/* Book Chapters Section */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100/80 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-base font-bold text-slate-800">Book Contributions</h4>
                      <p className="text-xs text-slate-400">Chapters written or co-authored in medical textbooks and monograph books.</p>
                    </div>
                    <button
                      onClick={addBookContribution}
                      className="px-3.5 py-2 bg-[#1565C0] hover:bg-[#0d47a1] text-white font-sans font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Book Chapter</span>
                    </button>
                  </div>

                  <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                    {(config.bookContributions || []).map((book, index) => (
                      <div key={book.id} className="bg-white p-4 rounded-xl border border-slate-150 shadow-sm flex flex-col md:flex-row gap-4 items-start md:items-center">
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Chapter Title</label>
                            <input
                              type="text"
                              value={book.chapterTitle}
                              onChange={(e) => editBookContribution(book.id, { chapterTitle: e.target.value })}
                              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-[#1565C0]"
                              placeholder="Chapter on Granulomatous Myositis"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Co-Author Name(s)</label>
                            <input
                              type="text"
                              value={book.coAuthor}
                              onChange={(e) => editBookContribution(book.id, { coAuthor: e.target.value })}
                              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-[#1565C0]"
                              placeholder="Dr. BG Dharmanand"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Book Name</label>
                            <input
                              type="text"
                              value={book.bookName}
                              onChange={(e) => editBookContribution(book.id, { bookName: e.target.value })}
                              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-[#1565C0]"
                              placeholder="ICP Monograph: Inflammatory Myopathy"
                            />
                          </div>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center gap-1.5 self-end md:self-center">
                          <button
                            onClick={() => moveBookContribution(index, 'up')}
                            disabled={index === 0}
                            className="p-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded text-slate-600 disabled:cursor-not-allowed cursor-pointer"
                            title="Move Up"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => moveBookContribution(index, 'down')}
                            disabled={index === (config.bookContributions || []).length - 1}
                            className="p-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded text-slate-600 disabled:cursor-not-allowed cursor-pointer"
                            title="Move Down"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteBookContribution(book.id)}
                            className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded cursor-pointer"
                            title="Delete Item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}

                    {(config.bookContributions || []).length === 0 && (
                      <div className="p-8 text-center bg-white border-2 border-dashed border-slate-100 rounded-xl text-slate-400 text-xs">
                        No book chapters registered. Click "Add Book Chapter" to begin.
                      </div>
                    )}
                  </div>
                </div>

                {/* Journal Reviewer Section */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100/80 space-y-4">
                  <div>
                    <h4 className="text-base font-bold text-slate-800">Journal Reviewer Records</h4>
                    <p className="text-xs text-slate-400">Configure peer-review credentials and the list of national/international journals.</p>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Reviewer Intro Text</label>
                    <textarea
                      value={config.journalReviewerIntro || ''}
                      onChange={(e) => updateField('journalReviewerIntro', e.target.value)}
                      rows={2}
                      className="block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                      placeholder="Reviewed over 50 articles in prestigious international and national journals, including:"
                    />
                  </div>

                  <div className="border-t border-slate-200 pt-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Journal Names List</span>
                      <button
                        onClick={addJournalReviewer}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-xs rounded-lg shadow-sm flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add Journal</span>
                      </button>
                    </div>

                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                      {(config.journalReviewers || []).map((jr, index) => (
                        <div key={jr.id} className="bg-white p-3 rounded-xl border border-slate-150 shadow-sm flex gap-3 items-center">
                          <input
                            type="text"
                            value={jr.journalName}
                            onChange={(e) => editJournalReviewer(jr.id, { journalName: e.target.value })}
                            className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-[#1565C0]"
                            placeholder="Oxford Rheumatology"
                          />

                          {/* Controls */}
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => moveJournalReviewer(index, 'up')}
                              disabled={index === 0}
                              className="p-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded text-slate-600 disabled:cursor-not-allowed cursor-pointer"
                              title="Move Up"
                            >
                              <ArrowUp className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => moveJournalReviewer(index, 'down')}
                              disabled={index === (config.journalReviewers || []).length - 1}
                              className="p-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded text-slate-600 disabled:cursor-not-allowed cursor-pointer"
                              title="Move Down"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => deleteJournalReviewer(jr.id)}
                              className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded cursor-pointer"
                              title="Delete Journal"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}

                      {(config.journalReviewers || []).length === 0 && (
                        <div className="p-8 text-center bg-white border-2 border-dashed border-slate-100 rounded-xl text-slate-400 text-xs">
                          No journals added to the reviewer list. Click "Add Journal" to begin.
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Social Media Networking Section */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100/80 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-base font-bold text-slate-800">Social Media Networking</h4>
                      <p className="text-xs text-slate-400">Manage social media ambassador roles and team memberships displayed on the site.</p>
                    </div>
                    <button
                      onClick={addSocialMediaNetwork}
                      className="px-3.5 py-2 bg-[#1565C0] hover:bg-[#0d47a1] text-white font-sans font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Social Media Role</span>
                    </button>
                  </div>

                  <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                    {(config.socialMediaNetworking || []).map((item, index) => (
                      <div key={item.id} className="bg-white p-4 rounded-xl border border-slate-150 shadow-sm flex flex-col md:flex-row gap-4 items-start md:items-center">
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
                          <div className="space-y-1 col-span-1">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Role Title</label>
                            <input
                              type="text"
                              value={item.role}
                              onChange={(e) => editSocialMediaNetwork(item.id, { role: e.target.value })}
                              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-[#1565C0]"
                              placeholder="Global Social Media Ambassador"
                            />
                          </div>
                          <div className="space-y-1 col-span-1">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Conference / Organization / Details</label>
                            <input
                              type="text"
                              value={item.details}
                              onChange={(e) => editSocialMediaNetwork(item.id, { details: e.target.value })}
                              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-[#1565C0]"
                              placeholder="Australian Annual Conference in Rheumatology (2022)"
                            />
                          </div>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center gap-1.5 self-end md:self-center">
                          <button
                            onClick={() => moveSocialMediaNetwork(index, 'up')}
                            disabled={index === 0}
                            className="p-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded text-slate-600 disabled:cursor-not-allowed cursor-pointer"
                            title="Move Up"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => moveSocialMediaNetwork(index, 'down')}
                            disabled={index === (config.socialMediaNetworking || []).length - 1}
                            className="p-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded text-slate-600 disabled:cursor-not-allowed cursor-pointer"
                            title="Move Down"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteSocialMediaNetwork(item.id)}
                            className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded cursor-pointer"
                            title="Delete Item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}

                    {(config.socialMediaNetworking || []).length === 0 && (
                      <div className="p-8 text-center bg-white border-2 border-dashed border-slate-100 rounded-xl text-slate-400 text-xs">
                        No roles registered. Click "Add Social Media Role" to begin.
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* AWARDS & RECOGNITIONS */}
            {activeTab === 'awards' && (
              <motion.div
                key="awards"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-display font-extrabold text-slate-900">Awards & Recognitions Ward</h3>
                    <p className="text-sm text-slate-500 mt-1">Configure clinical achievements, gold medals, paper presentation awards, or honorable titles. Items are displayed beautifully in a slider carousel.</p>
                  </div>
                  <button
                    onClick={addAward}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Award</span>
                  </button>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Awards Section Header</label>
                  <input
                    type="text"
                    value={config.awardsTitle || ''}
                    onChange={(e) => updateField('awardsTitle', e.target.value)}
                    className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                  />
                </div>

                <div className="space-y-6 pt-2">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Awards List</span>
                  {(config.awardsList || []).map((award, index) => (
                    <div
                      key={award.id}
                      className="p-5 border border-slate-200 rounded-2xl bg-slate-50/20 flex flex-col gap-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                        <span className="px-2.5 py-0.5 bg-amber-100 text-amber-700 font-mono text-[9px] font-bold rounded-full w-max">
                          Award #{index + 1}
                        </span>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => moveAward(index, 'up')}
                            disabled={index === 0}
                            className="p-1 text-slate-400 hover:text-[#1565C0] hover:bg-slate-100 disabled:opacity-30 rounded-lg"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => moveAward(index, 'down')}
                            disabled={index === (config.awardsList || []).length - 1}
                            className="p-1 text-slate-400 hover:text-[#1565C0] hover:bg-slate-100 disabled:opacity-30 rounded-lg"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteAward(award.id)}
                            className="p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg ml-2"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase">Award Title</label>
                          <input
                            type="text"
                            value={award.title}
                            onChange={(e) => editAward(award.id, { title: e.target.value })}
                            className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase">Awarding Authority</label>
                          <input
                            type="text"
                            value={award.authority}
                            onChange={(e) => editAward(award.id, { authority: e.target.value })}
                            className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase">Year (optional)</label>
                          <input
                            type="text"
                            value={award.year}
                            onChange={(e) => editAward(award.id, { year: e.target.value })}
                            className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-mono"
                            placeholder="e.g. 2024, or leave empty"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase">Card Display Icon</label>
                          <select
                            value={award.iconName}
                            onChange={(e) => editAward(award.id, { iconName: e.target.value })}
                            className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white font-sans"
                          >
                            {['Trophy', 'Medal', 'Award', 'Star', 'BadgeCheck', 'CheckCircle', 'FileText', 'Activity'].map(ic => (
                              <option key={ic} value={ic}>{ic}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  ))}

                  {(config.awardsList || []).length === 0 && (
                    <div className="p-8 text-center border-2 border-dashed border-slate-100 rounded-2xl text-slate-400">
                      No awards loaded. Click "Add Award" above to create one.
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* CONTACT INFO */}
            {activeTab === 'contact' && (
              <motion.div
                key="contact"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xl font-display font-extrabold text-slate-900">Contact Details</h3>
                  <p className="text-sm text-slate-500 mt-1">Update email addresses or phone lines. This updates both text labels and automatic telephone/mailto redirection protocols instantly.</p>
                </div>

                <hr className="border-slate-100" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="p-5 border border-slate-100 rounded-2xl bg-blue-50/10 space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 text-[#1565C0] rounded-lg flex items-center justify-center">
                        <Mail className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-bold text-slate-800">Email Contact Details</span>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Primary email Address</label>
                      <input
                        type="email"
                        value={config.contactEmail}
                        onChange={(e) => updateField('contactEmail', e.target.value)}
                        className="mt-1 block w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-[#1565C0] focus:outline-none font-bold"
                      />
                    </div>
                    <p className="text-[10px] text-slate-400">Auto-injects in "mailto:" protocols in the contact box and header.</p>
                  </div>

                  <div className="p-5 border border-slate-100 rounded-2xl bg-blue-50/10 space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 text-[#1565C0] rounded-lg flex items-center justify-center">
                        <Phone className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-bold text-slate-800">Telephone Contact Details</span>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Primary Mobile Number</label>
                      <input
                        type="text"
                        value={config.contactPhone}
                        onChange={(e) => updateField('contactPhone', e.target.value)}
                        className="mt-1 block w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-[#1565C0] focus:outline-none font-bold"
                      />
                    </div>
                    <p className="text-[10px] text-slate-400">Auto-injects in "tel:" call tags for dynamic click-to-dial compatibility.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SOCIAL MEDIA */}
            {activeTab === 'social' && (
              <motion.div
                key="social"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-display font-extrabold text-slate-900">Social Media Connections</h3>
                    <p className="text-sm text-slate-500 mt-1">Configure and add custom social links shown in the website footer. Any added platform or URL changes will be parsed live.</p>
                  </div>
                  <button
                    onClick={addSocial}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Social Channel</span>
                  </button>
                </div>

                <hr className="border-slate-100" />

                <div className="space-y-4">
                  {config.socialMediaList.map((soc, index) => (
                    <div
                      key={soc.id}
                      className="p-4 border border-slate-100 rounded-2xl bg-slate-50/50 flex flex-col sm:flex-row gap-4 items-center justify-between"
                    >
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase">Platform Name</label>
                          <input
                            type="text"
                            value={soc.platform}
                            onChange={(e) => editSocial(soc.id, { platform: e.target.value })}
                            className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-[#1565C0] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase">Channel / Profile URL</label>
                          <input
                            type="url"
                            value={soc.url}
                            onChange={(e) => editSocial(soc.id, { url: e.target.value })}
                            className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-[#1565C0] focus:outline-none font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase">Lucide Icon name</label>
                          <select
                            value={soc.iconName}
                            onChange={(e) => editSocial(soc.id, { iconName: e.target.value })}
                            className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-[#1565C0] focus:outline-none bg-white font-sans"
                          >
                            {['Linkedin', 'Instagram', 'Twitter', 'Facebook', 'Globe', 'Mail', 'Users', 'BookOpen', 'Activity'].map(ic => (
                              <option key={ic} value={ic}>{ic}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <button
                        onClick={() => deleteSocial(soc.id)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        title="Remove Social"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  {config.socialMediaList.length === 0 && (
                    <div className="p-8 text-center border-2 border-dashed border-slate-100 rounded-2xl text-slate-400">
                      No social links added. Click "Add Social Channel" to display LinkedIn or profile tabs in the footer.
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* FOOTER & DISCLAIMER */}
            {activeTab === 'footer' && (
              <motion.div
                key="footer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xl font-display font-extrabold text-slate-900">Footer Text & Medical Disclaimer</h3>
                  <p className="text-sm text-slate-500 mt-1">Edit standard legal disclaimers, medical guidelines warnings, and custom copyright footers.</p>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Copyright Footnote Text</label>
                  <input
                    type="text"
                    value={config.footerCopyright}
                    onChange={(e) => updateField('footerCopyright', e.target.value)}
                    className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Medical Disclaimer Label</label>
                  <input
                    type="text"
                    value={config.footerDisclaimerTitle}
                    onChange={(e) => updateField('footerDisclaimerTitle', e.target.value)}
                    className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Full Disclaimer Clause Text</label>
                  <textarea
                    rows={6}
                    value={config.footerDisclaimerText}
                    onChange={(e) => updateField('footerDisclaimerText', e.target.value)}
                    className="mt-1.5 block w-full px-4 py-2.5 border border-slate-200 rounded-lg font-sans text-sm focus:ring-1 focus:ring-[#1565C0] focus:border-[#1565C0] focus:outline-none leading-relaxed"
                  />
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
