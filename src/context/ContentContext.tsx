import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import {
  heroContent as defaultHero,
  satellites as defaultSatellites,
  timelineItems as defaultTimeline,
  projects as defaultProjects,
  contactContent as defaultContact,
  type Satellite,
  type TimelineItem,
  type Project,
} from "../content";

// Types - Usamos los tipos de content.ts directamente
export type { Satellite, TimelineItem, Project };

// Types para Hero y Contact que se definen aquí
export interface HeroContent {
  greeting: string;
  name: string;
  brandName: string;
  brandTagline: string;
  title: string;
  subtitle: string;
  description: string;
  cta: {
    primary: { text: string; href: string };
    secondary: { text: string; href: string };
  };
  image: string;
}

export interface ContactContent {
  title: string;
  subtitle: string;
  description: string;
  form: {
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    submitText: string;
    successMessage: string;
    errorMessage: string;
  };
  social: {
    linkedin: string;
    github: string;
    email: string;
  };
  cta: string;
}

export interface ContentState {
  hero: HeroContent;
  satellites: Satellite[];
  timeline: TimelineItem[];
  projects: Project[];
  contact: ContactContent;
}

interface ContentContextType {
  content: ContentState;
  updateContent: (newContent: Partial<ContentState>) => void;
  updateHero: (hero: Partial<HeroContent>) => void;
  updateTimeline: (timeline: TimelineItem[]) => void;
  updateProjects: (projects: Project[]) => void;
  updateContact: (contact: Partial<ContactContent>) => void;
  saveToStorage: () => void;
  loadFromStorage: () => void;
  resetToDefaults: () => void;
}

const STORAGE_KEY = "portfolio_content";

// Default content from content.ts
const getDefaultContent = (): ContentState => ({
  hero: defaultHero,
  satellites: defaultSatellites,
  timeline: defaultTimeline,
  projects: defaultProjects,
  contact: defaultContact,
});

const ContentContext = createContext<ContentContextType | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ContentState>(getDefaultContent);

  // Load from localStorage on mount
  useEffect(() => {
    loadFromStorage();
  }, []);

  const loadFromStorage = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Merge with defaults to ensure all fields exist
        setContent((prev) => ({
          ...prev,
          hero: { ...prev.hero, ...parsed.hero },
          timeline: parsed.timeline || prev.timeline,
          projects: parsed.projects || prev.projects,
          contact: { ...prev.contact, ...parsed.contact },
          // Keep satellites from defaults (they have icons which can't be serialized)
          satellites: prev.satellites,
        }));
      }
    } catch (e) {
      console.error("Error loading content from storage:", e);
    }
  };

  const saveToStorage = () => {
    try {
      // Don't save satellites (they have non-serializable icon components)
      const toSave = {
        hero: content.hero,
        timeline: content.timeline,
        projects: content.projects,
        contact: content.contact,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (e) {
      console.error("Error saving content to storage:", e);
    }
  };

  const updateContent = (newContent: Partial<ContentState>) => {
    setContent((prev) => ({ ...prev, ...newContent }));
  };

  const updateHero = (hero: Partial<HeroContent>) => {
    setContent((prev) => ({
      ...prev,
      hero: { ...prev.hero, ...hero },
    }));
  };

  const updateTimeline = (timeline: TimelineItem[]) => {
    setContent((prev) => ({ ...prev, timeline }));
  };

  const updateProjects = (projects: Project[]) => {
    setContent((prev) => ({ ...prev, projects }));
  };

  const updateContact = (contact: Partial<ContactContent>) => {
    setContent((prev) => ({
      ...prev,
      contact: { ...prev.contact, ...contact },
    }));
  };

  const resetToDefaults = () => {
    setContent(getDefaultContent());
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <ContentContext.Provider
      value={{
        content,
        updateContent,
        updateHero,
        updateTimeline,
        updateProjects,
        updateContact,
        saveToStorage,
        loadFromStorage,
        resetToDefaults,
      }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContent must be used within ContentProvider");
  }
  return context;
}
