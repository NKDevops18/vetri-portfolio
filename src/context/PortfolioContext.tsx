import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import profileCrimson from '../assets/profile-crimson.jpg';
import {
  ADDITIONAL_SKILLS,
  INTERNSHIP,
  PROCESS_STAGES,
  PROFILE,
  RELEVANT_KNOWLEDGE,
  TECHNICAL_SKILLS,
  type KnowledgeItem,
  type ProcessStage,
  type TechnicalSkill,
} from '../data/portfolioData';
import { apiRequest, resolveImageUrl } from '../lib/api';

export interface ProfileState {
  name: string;
  displayName: string;
  monogram: string;
  degree: string;
  graduationYear: string;
  college: string;
  tagline: string;
  locationLabel: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  linkedinUrl: string;
  linkedinHandle: string;
  githubUrl: string;
  githubHandle: string;
  profileImage: string;
  personalStatement: string;
  careerObjective: string;
  targetAreas: string[];
  languages: string[];
}

export interface EducationEntry {
  _id?: string;
  degree: string;
  institution: string;
  graduationYear: string;
  highlights: string[];
  order?: number;
}

export interface ExperienceEntry {
  _id?: string;
  company: string;
  role: string;
  year: string;
  highlights: string[];
  processStages: ProcessStage[];
  order?: number;
}

export interface SkillRecord {
  _id?: string;
  slug?: string;
  index: string;
  name: string;
  category:
    | 'Sensors & Testing'
    | 'Assembly & Process'
    | 'Embedded & Electronics'
    | 'Relevant Knowledge';
  kind: 'technical' | 'knowledge';
  description: string;
  order?: number;
}

export interface AdditionalSkillItem {
  title: string;
  summary: string;
}

interface PortfolioContextValue {
  profile: ProfileState;
  technicalSkills: (TechnicalSkill & { _id?: string })[];
  relevantKnowledge: (KnowledgeItem & { _id?: string })[];
  education: EducationEntry[];
  experiences: ExperienceEntry[];
  additionalSkills: AdditionalSkillItem[];
  refreshPortfolio: () => Promise<void>;
}

interface ApiPortfolioResponse {
  profile?: Partial<ProfileState> & { profileImageUrl?: string };
  technicalSkills?: SkillRecord[];
  relevantKnowledge?: SkillRecord[];
  education?: EducationEntry[];
  experiences?: ExperienceEntry[];
}

const DEFAULT_STATE: Omit<PortfolioContextValue, 'refreshPortfolio'> = {
  profile: {
    ...PROFILE,
    tagline: 'Temperature Sensor Production • Functional Testing • Quality Inspection',
    profileImage: profileCrimson,
  },
  technicalSkills: TECHNICAL_SKILLS,
  relevantKnowledge: RELEVANT_KNOWLEDGE,
  education: [
    {
      degree: PROFILE.degree,
      institution: PROFILE.college,
      graduationYear: PROFILE.graduationYear,
      highlights: [],
    },
  ],
  experiences: [
    {
      company: INTERNSHIP.company,
      role: INTERNSHIP.role,
      year: INTERNSHIP.year,
      highlights: INTERNSHIP.highlights,
      processStages: PROCESS_STAGES,
    },
  ],
  additionalSkills: ADDITIONAL_SKILLS,
};

const PortfolioContext = createContext<PortfolioContextValue>({
  ...DEFAULT_STATE,
  refreshPortfolio: async () => {},
});

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(DEFAULT_STATE);

  const refreshPortfolio = useCallback(async () => {
    try {
      const data = await apiRequest<ApiPortfolioResponse>('/api/portfolio');
      setState((prev) => {
        const apiProfile = data.profile;
        const nextProfile: ProfileState = apiProfile
          ? {
              ...prev.profile,
              ...apiProfile,
              profileImage: resolveImageUrl(apiProfile.profileImageUrl, profileCrimson),
            }
          : prev.profile;

        const nextTechnicalSkills =
          data.technicalSkills && data.technicalSkills.length > 0
            ? data.technicalSkills.map((s) => ({
                _id: s._id,
                id: s.slug || s._id || s.name,
                index: s.index,
                name: s.name,
                category:
                  s.category === 'Relevant Knowledge'
                    ? 'Sensors & Testing'
                    : s.category,
                description: s.description,
              }))
            : prev.technicalSkills;

        const nextKnowledge =
          data.relevantKnowledge && data.relevantKnowledge.length > 0
            ? data.relevantKnowledge.map((k) => ({
                _id: k._id,
                index: k.index,
                title: k.name,
                detail: k.description,
              }))
            : prev.relevantKnowledge;

        const nextAdditional =
          (apiProfile as { additionalSkills?: AdditionalSkillItem[] } | undefined)
            ?.additionalSkills &&
          (apiProfile as { additionalSkills?: AdditionalSkillItem[] }).additionalSkills!
            .length > 0
            ? (apiProfile as { additionalSkills: AdditionalSkillItem[] }).additionalSkills
            : prev.additionalSkills;

        return {
          profile: nextProfile,
          technicalSkills: nextTechnicalSkills,
          relevantKnowledge: nextKnowledge,
          education:
            data.education && data.education.length > 0 ? data.education : prev.education,
          experiences:
            data.experiences && data.experiences.length > 0
              ? data.experiences
              : prev.experiences,
          additionalSkills: nextAdditional,
        };
      });
    } catch {
      // Preserve clean fallback defaults if backend is temporarily unreachable
    }
  }, []);

  useEffect(() => {
    void refreshPortfolio();
  }, [refreshPortfolio]);

  return (
    <PortfolioContext.Provider value={{ ...state, refreshPortfolio }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  return useContext(PortfolioContext);
}
