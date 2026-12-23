import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  ImagePlus,
  Lock,
  LogOut,
  Mail,
  Plus,
  Save,
  Shield,
  Sparkles,
  Trash2,
  User,
  Wrench,
} from 'lucide-react';
import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import profileCrimson from '../../assets/profile-crimson.jpg';
import {
  usePortfolio,
  type EducationEntry,
  type ExperienceEntry,
  type SkillRecord,
} from '../../context/PortfolioContext';
import { apiRequest, resolveImageUrl } from '../../lib/api';

type AdminTab = 'profile' | 'photo' | 'skills' | 'education' | 'experience' | 'messages';

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AdminProfileData {
  name: string;
  displayName: string;
  monogram: string;
  degree: string;
  graduationYear: string;
  college: string;
  tagline: string;
  locationLabel: string;
  phoneDisplay: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  profileImageUrl: string;
  personalStatement: string;
  careerObjective: string;
  targetAreas: string[];
  languages: string[];
  additionalSkills: { title: string; summary: string }[];
}

interface ContactMessageRecord {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

const TABS: { id: AdminTab; label: string; icon: typeof User }[] = [
  { id: 'profile', label: 'Profile & About', icon: User },
  { id: 'photo', label: 'Profile Photo', icon: ImagePlus },
  { id: 'skills', label: 'Skills & Knowledge', icon: Wrench },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'messages', label: 'Messages', icon: Mail },
];

export function AdminDashboard({ onBackToPortfolio }: { onBackToPortfolio: () => void }) {
  const { refreshPortfolio } = usePortfolio();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('profile');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Toast feedback
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const notify = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  // Data state
  const [profileForm, setProfileForm] = useState<AdminProfileData | null>(null);
  const [skills, setSkills] = useState<SkillRecord[]>([]);
  const [educationList, setEducationList] = useState<EducationEntry[]>([]);
  const [experienceList, setExperienceList] = useState<ExperienceEntry[]>([]);
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);

  // New / Edit Skill form
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [skillForm, setSkillForm] = useState<SkillRecord>({
    index: '07',
    name: '',
    category: 'Sensors & Testing',
    kind: 'technical',
    description: '',
    order: 7,
  });

  // New / Edit Education form
  const [editingEduId, setEditingEduId] = useState<string | null>(null);
  const [eduForm, setEduForm] = useState({
    degree: '',
    institution: '',
    graduationYear: '',
    highlightsText: '',
    order: 1,
  });

  // New / Edit Experience form
  const [editingExpId, setEditingExpId] = useState<string | null>(null);
  const [expForm, setExpForm] = useState({
    company: '',
    role: '',
    year: '',
    highlightsText: '',
    processStagesJson: '[]',
    order: 1,
  });

  // Photo upload
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const loadAdminData = useCallback(async () => {
    const [pRes, sRes, edRes, exRes, mRes] = await Promise.all([
      apiRequest<{ profile: AdminProfileData }>('/api/admin/profile'),
      apiRequest<{ skills: SkillRecord[] }>('/api/admin/skills'),
      apiRequest<{ education: EducationEntry[] }>('/api/admin/education'),
      apiRequest<{ experiences: ExperienceEntry[] }>('/api/admin/experience'),
      apiRequest<{ messages: ContactMessageRecord[] }>('/api/admin/messages'),
    ]);
    setProfileForm(pRes.profile);
    setSkills(sRes.skills);
    setEducationList(edRes.education);
    setExperienceList(exRes.experiences);
    setMessages(mRes.messages);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await apiRequest<{ admin: AdminUser }>('/api/auth/me');
        if (!active) return;
        setAdmin(res.admin);
        await loadAdminData();
      } catch {
        if (active) setAdmin(null);
      } finally {
        if (active) setCheckingAuth(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [loadAdminData]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError('');
    try {
      const res = await apiRequest<{ admin: AdminUser }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      setAdmin(res.admin);
      setLoginPassword('');
      await loadAdminData();
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await apiRequest('/api/auth/logout', { method: 'POST' }).catch(() => {});
    setAdmin(null);
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!profileForm) return;
    try {
      const res = await apiRequest<{ profile: AdminProfileData; message: string }>(
        '/api/admin/profile',
        {
          method: 'PUT',
          body: JSON.stringify({
            name: profileForm.name,
            displayName: profileForm.displayName,
            monogram: profileForm.monogram,
            degree: profileForm.degree,
            graduationYear: profileForm.graduationYear,
            college: profileForm.college,
            tagline: profileForm.tagline,
            locationLabel: profileForm.locationLabel,
            phoneDisplay: profileForm.phoneDisplay,
            email: profileForm.email,
            linkedinUrl: profileForm.linkedinUrl,
            githubUrl: profileForm.githubUrl,
            personalStatement: profileForm.personalStatement,
            careerObjective: profileForm.careerObjective,
            targetAreas: profileForm.targetAreas,
            languages: profileForm.languages,
            additionalSkills: profileForm.additionalSkills,
          }),
        }
      );
      setProfileForm(res.profile);
      await refreshPortfolio();
      notify('success', res.message || 'Profile updated.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to update profile.');
    }
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setPhotoFile(file);
  };

  const handlePhotoUpload = async (e: FormEvent) => {
    e.preventDefault();
    if (!photoFile) {
      notify('error', 'Choose a JPG, PNG, or WebP file first.');
      return;
    }
    setUploadingPhoto(true);
    try {
      const formData = new FormData();
      formData.append('photo', photoFile);
      const res = await apiRequest<{ message: string; profile: AdminProfileData }>(
        '/api/admin/profile/photo',
        {
          method: 'POST',
          body: formData,
        }
      );
      setProfileForm(res.profile);
      setPhotoFile(null);
      await refreshPortfolio();
      notify('success', res.message);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Photo upload failed.');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSkillSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      if (editingSkillId) {
        await apiRequest(`/api/admin/skills/${editingSkillId}`, {
          method: 'PUT',
          body: JSON.stringify(skillForm),
        });
        notify('success', 'Skill updated.');
      } else {
        await apiRequest('/api/admin/skills', {
          method: 'POST',
          body: JSON.stringify(skillForm),
        });
        notify('success', 'Skill added.');
      }
      setEditingSkillId(null);
      setSkillForm({
        index: '07',
        name: '',
        category: 'Sensors & Testing',
        kind: 'technical',
        description: '',
        order: skills.length + 1,
      });
      await loadAdminData();
      await refreshPortfolio();
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Unable to save skill.');
    }
  };

  const handleDeleteSkill = async (id: string) => {
    try {
      await apiRequest(`/api/admin/skills/${id}`, { method: 'DELETE' });
      await loadAdminData();
      await refreshPortfolio();
      notify('success', 'Skill deleted.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to delete skill.');
    }
  };

  const handleEducationSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      degree: eduForm.degree,
      institution: eduForm.institution,
      graduationYear: eduForm.graduationYear,
      highlights: eduForm.highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      order: Number(eduForm.order) || 1,
    };
    try {
      if (editingEduId) {
        await apiRequest(`/api/admin/education/${editingEduId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        notify('success', 'Education updated.');
      } else {
        await apiRequest('/api/admin/education', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        notify('success', 'Education added.');
      }
      setEditingEduId(null);
      setEduForm({ degree: '', institution: '', graduationYear: '', highlightsText: '', order: 1 });
      await loadAdminData();
      await refreshPortfolio();
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Unable to save education.');
    }
  };

  const handleDeleteEducation = async (id: string) => {
    try {
      await apiRequest(`/api/admin/education/${id}`, { method: 'DELETE' });
      await loadAdminData();
      await refreshPortfolio();
      notify('success', 'Education deleted.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to delete education.');
    }
  };

  const handleExperienceSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const parsedStages = JSON.parse(expForm.processStagesJson || '[]');
      const payload = {
        company: expForm.company,
        role: expForm.role,
        year: expForm.year,
        highlights: expForm.highlightsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        processStages: parsedStages,
        order: Number(expForm.order) || 1,
      };
      if (editingExpId) {
        await apiRequest(`/api/admin/experience/${editingExpId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        notify('success', 'Experience updated.');
      } else {
        await apiRequest('/api/admin/experience', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        notify('success', 'Experience added.');
      }
      setEditingExpId(null);
      setExpForm({
        company: '',
        role: '',
        year: '',
        highlightsText: '',
        processStagesJson: '[]',
        order: 1,
      });
      await loadAdminData();
      await refreshPortfolio();
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Unable to save experience.');
    }
  };

  const handleDeleteExperience = async (id: string) => {
    try {
      await apiRequest(`/api/admin/experience/${id}`, { method: 'DELETE' });
      await loadAdminData();
      await refreshPortfolio();
      notify('success', 'Experience deleted.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to delete experience.');
    }
  };

  const handleMarkRead = async (id: string) => {
    try {
      await apiRequest(`/api/admin/messages/${id}/read`, { method: 'PATCH' });
      await loadAdminData();
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to mark message read.');
    }
  };

  const handleDeleteMessage = async (id: string) => {
    try {
      await apiRequest(`/api/admin/messages/${id}`, { method: 'DELETE' });
      await loadAdminData();
      notify('success', 'Message deleted.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to delete message.');
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#2B000D] text-[#FFF0F4] flex items-center justify-center">
        <p className="font-mono text-sm">Verifying session...</p>
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="min-h-screen bg-[#2B000D] text-[#FFF0F4] flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl bg-[#7C0A2A]/25 border border-[#7C0A2A] p-8 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#D9476D] text-[#2B000D] flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Portfolio Admin</h1>
                <p className="font-mono text-xs text-[#D9476D]">Protected Owner Access</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onBackToPortfolio}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFF0F4]/80 hover:text-[#D9476D] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Portfolio
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block font-mono text-[11px] uppercase tracking-wider text-[#FFF0F4]/80 mb-1.5"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9476D]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block font-mono text-[11px] uppercase tracking-wider text-[#FFF0F4]/80 mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9476D]"
              />
            </div>

            {loginError && (
              <div className="rounded-xl bg-[#2B000D] border border-[#D9476D] px-4 py-2.5 text-xs font-semibold text-[#FFF0F4]">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D9476D] text-[#2B000D] font-extrabold text-sm hover:bg-[#FFF0F4] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>{loggingIn ? 'Signing in...' : 'Sign In'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#2B000D] text-[#FFF0F4]">
      <header className="border-b border-[#7C0A2A] bg-[#21000A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-[#D9476D] text-[#2B000D] font-mono font-bold text-sm flex items-center justify-center">
              {profileForm?.monogram || 'SV'}
            </span>
            <div>
              <p className="text-sm font-bold text-white">Portfolio Admin Dashboard</p>
              <p className="font-mono text-[11px] text-[#D9476D]">{admin.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToPortfolio}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#7C0A2A] text-xs font-semibold hover:border-[#D9476D] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              View Portfolio
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#7C0A2A] text-xs font-bold text-white hover:bg-[#D9476D] hover:text-[#2B000D] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 space-y-6">
        {toast && (
          <div
            className={`rounded-xl px-4 py-3 text-sm font-semibold flex items-center gap-2 border ${
              toast.type === 'success'
                ? 'bg-[#7C0A2A] border-[#D9476D] text-white'
                : 'bg-[#21000A] border-[#D9476D] text-[#D9476D]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toast.text}</span>
          </div>
        )}

        {/* Tab Strip */}
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const unread =
              tab.id === 'messages' ? messages.filter((m) => !m.isRead).length : 0;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#D9476D] text-[#2B000D]'
                    : 'bg-[#7C0A2A]/30 border border-[#7C0A2A] text-[#FFF0F4] hover:border-[#D9476D]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {unread > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#2B000D] text-[#D9476D] font-mono text-[10px]">
                    {unread}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* PROFILE & ABOUT TAB */}
        {activeTab === 'profile' && profileForm && (
          <form
            onSubmit={handleSaveProfile}
            className="rounded-3xl bg-[#7C0A2A]/22 border border-[#7C0A2A] p-6 sm:p-8 space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block font-mono text-[11px] uppercase mb-1">Full Name</label>
                <input
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase mb-1">Display Name</label>
                <input
                  value={profileForm.displayName}
                  onChange={(e) => setProfileForm({ ...profileForm, displayName: e.target.value })}
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase mb-1">Monogram</label>
                <input
                  value={profileForm.monogram}
                  onChange={(e) => setProfileForm({ ...profileForm, monogram: e.target.value })}
                  maxLength={4}
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase mb-1">Degree</label>
                <input
                  value={profileForm.degree}
                  onChange={(e) => setProfileForm({ ...profileForm, degree: e.target.value })}
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase mb-1">Graduation Year</label>
                <input
                  value={profileForm.graduationYear}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, graduationYear: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase mb-1">College</label>
                <input
                  value={profileForm.college}
                  onChange={(e) => setProfileForm({ ...profileForm, college: e.target.value })}
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase mb-1">Hero Tagline</label>
              <input
                value={profileForm.tagline}
                onChange={(e) => setProfileForm({ ...profileForm, tagline: e.target.value })}
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[11px] uppercase mb-1">Phone</label>
                <input
                  value={profileForm.phoneDisplay}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, phoneDisplay: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase mb-1">Contact Email</label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase mb-1">LinkedIn URL</label>
                <input
                  type="url"
                  value={profileForm.linkedinUrl}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, linkedinUrl: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase mb-1">GitHub URL</label>
                <input
                  type="url"
                  value={profileForm.githubUrl}
                  onChange={(e) => setProfileForm({ ...profileForm, githubUrl: e.target.value })}
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[11px] uppercase mb-1">
                  Personal Statement (About Me)
                </label>
                <textarea
                  rows={4}
                  value={profileForm.personalStatement}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, personalStatement: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase mb-1">
                  Career Objective
                </label>
                <textarea
                  rows={4}
                  value={profileForm.careerObjective}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, careerObjective: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[11px] uppercase mb-1">
                  Target Roles (comma-separated)
                </label>
                <input
                  value={profileForm.targetAreas.join(', ')}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      targetAreas: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase mb-1">
                  Languages (comma-separated)
                </label>
                <input
                  value={profileForm.languages.join(', ')}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      languages: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#D9476D] text-[#2B000D] font-extrabold text-sm hover:bg-[#FFF0F4] cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Profile &amp; Contact
            </button>
          </form>
        )}

        {/* PROFILE PHOTO TAB */}
        {activeTab === 'photo' && profileForm && (
          <div className="rounded-3xl bg-[#7C0A2A]/22 border border-[#7C0A2A] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="max-w-[300px]">
              <p className="font-mono text-xs uppercase text-[#D9476D] mb-2">Current Portrait</p>
              <div className="overflow-hidden rounded-2xl border border-[#7C0A2A] bg-[#2B000D] aspect-[4/5]">
                <img
                  src={resolveImageUrl(profileForm.profileImageUrl, profileCrimson)}
                  alt="Current profile portrait"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <form onSubmit={handlePhotoUpload} className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#D9476D]" />
                  Upload New Profile Photo
                </h2>
                <p className="text-sm text-[#FFF0F4]/80">
                  Accepts JPG, PNG, or WebP up to 5MB. Files are magic-byte verified,
                  EXIF-stripped, and optimized to WebP automatically.
                </p>
              </div>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoChange}
                className="block w-full text-sm file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:bg-[#7C0A2A] file:text-white file:font-semibold hover:file:bg-[#D9476D] hover:file:text-[#2B000D]"
              />
              <button
                type="submit"
                disabled={uploadingPhoto}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#D9476D] text-[#2B000D] font-extrabold text-sm hover:bg-[#FFF0F4] disabled:opacity-60 cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" />
                <span>{uploadingPhoto ? 'Optimizing & Uploading...' : 'Upload & Optimize Photo'}</span>
              </button>
            </form>
          </div>
        )}

        {/* SKILLS & KNOWLEDGE TAB */}
        {activeTab === 'skills' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleSkillSubmit}
              className="lg:col-span-5 rounded-3xl bg-[#7C0A2A]/22 border border-[#7C0A2A] p-6 space-y-4 h-fit"
            >
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#D9476D]" />
                {editingSkillId ? 'Edit Skill / Knowledge' : 'Add Skill / Knowledge'}
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Index (e.g. 07)"
                  value={skillForm.index}
                  onChange={(e) => setSkillForm({ ...skillForm, index: e.target.value })}
                  className="rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3 py-2 text-sm"
                />
                <select
                  value={skillForm.kind}
                  onChange={(e) =>
                    setSkillForm({
                      ...skillForm,
                      kind: e.target.value as 'technical' | 'knowledge',
                      category:
                        e.target.value === 'knowledge'
                          ? 'Relevant Knowledge'
                          : 'Sensors & Testing',
                    })
                  }
                  className="rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3 py-2 text-sm"
                >
                  <option value="technical">Technical Skill</option>
                  <option value="knowledge">Relevant Knowledge</option>
                </select>
              </div>
              <input
                required
                placeholder="Skill Title"
                value={skillForm.name}
                onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3 py-2 text-sm"
              />
              <select
                value={skillForm.category}
                onChange={(e) =>
                  setSkillForm({
                    ...skillForm,
                    category: e.target.value as SkillRecord['category'],
                  })
                }
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3 py-2 text-sm"
              >
                <option value="Sensors & Testing">Sensors &amp; Testing</option>
                <option value="Assembly & Process">Assembly &amp; Process</option>
                <option value="Embedded & Electronics">Embedded &amp; Electronics</option>
                <option value="Relevant Knowledge">Relevant Knowledge</option>
              </select>
              <textarea
                required
                rows={3}
                placeholder="Description"
                value={skillForm.description}
                onChange={(e) => setSkillForm({ ...skillForm, description: e.target.value })}
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3 py-2 text-sm"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#D9476D] text-[#2B000D] font-bold text-xs cursor-pointer"
                >
                  {editingSkillId ? 'Update Skill' : 'Add Skill'}
                </button>
                {editingSkillId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingSkillId(null);
                      setSkillForm({
                        index: '07',
                        name: '',
                        category: 'Sensors & Testing',
                        kind: 'technical',
                        description: '',
                        order: skills.length + 1,
                      });
                    }}
                    className="px-4 py-2.5 rounded-xl border border-[#7C0A2A] text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {skills.map((skill) => (
                <div
                  key={skill._id}
                  className="rounded-2xl bg-[#7C0A2A]/20 border border-[#7C0A2A] p-4 flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#D9476D] text-[#2B000D] font-bold">
                        {skill.index}
                      </span>
                      <h3 className="font-bold text-white">{skill.name}</h3>
                      <span className="font-mono text-[11px] text-[#D9476D]">{skill.category}</span>
                    </div>
                    <p className="text-xs text-[#FFF0F4]/80 mt-1">{skill.description}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSkillId(skill._id || null);
                        setSkillForm(skill);
                      }}
                      className="px-3 py-1.5 rounded-lg border border-[#7C0A2A] text-xs hover:border-[#D9476D] cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => skill._id && handleDeleteSkill(skill._id)}
                      aria-label={`Delete ${skill.name}`}
                      className="p-1.5 rounded-lg bg-[#2B000D] border border-[#7C0A2A] text-[#D9476D] hover:bg-[#D9476D] hover:text-[#2B000D] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EDUCATION TAB */}
        {activeTab === 'education' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleEducationSubmit}
              className="lg:col-span-5 rounded-3xl bg-[#7C0A2A]/22 border border-[#7C0A2A] p-6 space-y-4 h-fit"
            >
              <h2 className="text-lg font-bold text-white">
                {editingEduId ? 'Edit Education' : 'Add Education'}
              </h2>
              <input
                required
                placeholder="Degree (e.g. B.E. Mechanical Engineering)"
                value={eduForm.degree}
                onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })}
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Institution"
                value={eduForm.institution}
                onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })}
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Graduation Year (e.g. 2026)"
                value={eduForm.graduationYear}
                onChange={(e) => setEduForm({ ...eduForm, graduationYear: e.target.value })}
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3 py-2 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Highlights (one per line)"
                value={eduForm.highlightsText}
                onChange={(e) => setEduForm({ ...eduForm, highlightsText: e.target.value })}
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#D9476D] text-[#2B000D] font-bold text-xs cursor-pointer"
              >
                {editingEduId ? 'Update Education' : 'Add Education'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {educationList.map((edu) => (
                <div
                  key={edu._id}
                  className="rounded-2xl bg-[#7C0A2A]/20 border border-[#7C0A2A] p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#D9476D] text-[#2B000D] font-bold">
                      {edu.graduationYear}
                    </span>
                    <h3 className="font-bold text-white mt-1">{edu.degree}</h3>
                    <p className="text-sm text-[#FFF0F4]/80">{edu.institution}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingEduId(edu._id || null);
                        setEduForm({
                          degree: edu.degree,
                          institution: edu.institution,
                          graduationYear: edu.graduationYear,
                          highlightsText: (edu.highlights || []).join('\n'),
                          order: edu.order || 1,
                        });
                      }}
                      className="px-3 py-1.5 rounded-lg border border-[#7C0A2A] text-xs cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => edu._id && handleDeleteEducation(edu._id)}
                      className="p-1.5 rounded-lg bg-[#2B000D] border border-[#7C0A2A] text-[#D9476D] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EXPERIENCE TAB */}
        {activeTab === 'experience' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleExperienceSubmit}
              className="lg:col-span-5 rounded-3xl bg-[#7C0A2A]/22 border border-[#7C0A2A] p-6 space-y-4 h-fit"
            >
              <h2 className="text-lg font-bold text-white">
                {editingExpId ? 'Edit Experience' : 'Add Experience'}
              </h2>
              <input
                required
                placeholder="Company"
                value={expForm.company}
                onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Role"
                value={expForm.role}
                onChange={(e) => setExpForm({ ...expForm, role: e.target.value })}
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Year (e.g. 2026)"
                value={expForm.year}
                onChange={(e) => setExpForm({ ...expForm, year: e.target.value })}
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3 py-2 text-sm"
              />
              <textarea
                rows={4}
                placeholder="Highlights (one bullet per line)"
                value={expForm.highlightsText}
                onChange={(e) => setExpForm({ ...expForm, highlightsText: e.target.value })}
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3 py-2 text-sm"
              />
              <textarea
                rows={4}
                placeholder="Process Stages JSON"
                value={expForm.processStagesJson}
                onChange={(e) => setExpForm({ ...expForm, processStagesJson: e.target.value })}
                className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-3 py-2 font-mono text-xs"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#D9476D] text-[#2B000D] font-bold text-xs cursor-pointer"
              >
                {editingExpId ? 'Update Experience' : 'Add Experience'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {experienceList.map((exp) => (
                <div
                  key={exp._id}
                  className="rounded-2xl bg-[#7C0A2A]/20 border border-[#7C0A2A] p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#D9476D] text-[#2B000D] font-bold">
                      {exp.year}
                    </span>
                    <h3 className="font-bold text-white mt-1">{exp.company}</h3>
                    <p className="text-sm text-[#D9476D]">{exp.role}</p>
                    <p className="text-xs text-[#FFF0F4]/75 mt-1">
                      {exp.highlights.length} highlights • {exp.processStages.length} process stages
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingExpId(exp._id || null);
                        setExpForm({
                          company: exp.company,
                          role: exp.role,
                          year: exp.year,
                          highlightsText: (exp.highlights || []).join('\n'),
                          processStagesJson: JSON.stringify(exp.processStages || [], null, 2),
                          order: exp.order || 1,
                        });
                      }}
                      className="px-3 py-1.5 rounded-lg border border-[#7C0A2A] text-xs cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => exp._id && handleDeleteExperience(exp._id)}
                      className="p-1.5 rounded-lg bg-[#2B000D] border border-[#7C0A2A] text-[#D9476D] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MESSAGES INBOX TAB */}
        {activeTab === 'messages' && (
          <div className="space-y-3">
            {messages.length === 0 ? (
              <div className="rounded-2xl bg-[#7C0A2A]/20 border border-[#7C0A2A] p-8 text-center text-sm text-[#FFF0F4]/75">
                No contact submissions yet.
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg._id}
                  className="rounded-2xl bg-[#7C0A2A]/20 border border-[#7C0A2A] p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-white">{msg.subject}</h3>
                      {!msg.isRead && (
                        <span className="px-2 py-0.5 rounded-full bg-[#D9476D] text-[#2B000D] font-mono text-[10px] font-bold">
                          NEW
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-xs text-[#D9476D]">
                      {msg.name} ({msg.email}) • {new Date(msg.createdAt).toLocaleString()}
                    </p>
                    <p className="text-sm text-[#FFF0F4]/90 pt-1">{msg.message}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {!msg.isRead && (
                      <button
                        type="button"
                        onClick={() => handleMarkRead(msg._id)}
                        className="px-3 py-1.5 rounded-lg border border-[#7C0A2A] text-xs hover:border-[#D9476D] cursor-pointer"
                      >
                        Mark Read
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDeleteMessage(msg._id)}
                      aria-label={`Delete message from ${msg.name}`}
                      className="p-2 rounded-lg bg-[#2B000D] border border-[#7C0A2A] text-[#D9476D] hover:bg-[#D9476D] hover:text-[#2B000D] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
