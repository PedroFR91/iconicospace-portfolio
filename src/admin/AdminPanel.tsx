import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Save,
  Download,
  Upload,
  LogOut,
  User,
  Briefcase,
  FolderOpen,
  Mail,
  ChevronRight,
  Plus,
  Trash2,
  Check,
  Eye,
} from "lucide-react";
import { clearAuth } from "./auth";
import { useContent } from "../context/ContentContext";

interface AdminPanelProps {
  onLogout: () => void;
}

const TABS = [
  { id: "hero", label: "Hero / Personal", icon: User },
  { id: "experience", label: "Experiencia", icon: Briefcase },
  { id: "projects", label: "Proyectos", icon: FolderOpen },
  { id: "contact", label: "Contacto", icon: Mail },
];

export function AdminPanel({ onLogout }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState("hero");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const {
    content,
    updateHero,
    updateTimeline,
    updateProjects,
    updateContact,
    saveToStorage,
  } = useContent();

  const handleSave = () => {
    setIsSaving(true);
    saveToStorage();
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    }, 500);
  };

  const handleExport = () => {
    const exportData = {
      hero: content.hero,
      timeline: content.timeline,
      projects: content.projects,
      contact: content.contact,
    };
    const dataStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio_content.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (imported.hero) updateHero(imported.hero);
        if (imported.timeline) updateTimeline(imported.timeline);
        if (imported.projects) updateProjects(imported.projects);
        if (imported.contact) updateContact(imported.contact);
        saveToStorage();
      } catch {
        alert("Error al importar. Asegúrate de que es un JSON válido.");
      }
    };
    reader.readAsText(file);
  };

  const handleLogout = () => {
    clearAuth();
    onLogout();
  };

  return (
    <div className='min-h-screen bg-bg'>
      {/* Header */}
      <header className='sticky top-0 z-40 glass-strong border-b border-border'>
        <div className='max-w-7xl mx-auto px-4 py-4 flex items-center justify-between'>
          <div className='flex items-center gap-4'>
            <h1 className='text-xl font-bold'>
              <span className='text-primary'>iconic</span>
              <span className='text-silver'>o</span>
              <span className='text-text'>space</span>
              <span className='text-text-muted ml-2 font-normal'>/ Admin</span>
            </h1>
          </div>

          <div className='flex items-center gap-3'>
            <label className='flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-2 text-text-muted hover:text-text rounded-lg cursor-pointer transition-colors'>
              <Upload size={18} />
              <span className='hidden sm:inline'>Importar</span>
              <input
                type='file'
                accept='.json'
                onChange={handleImport}
                className='hidden'
              />
            </label>

            <button
              onClick={handleExport}
              className='flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-2 text-text-muted hover:text-text rounded-lg transition-colors'>
              <Download size={18} />
              <span className='hidden sm:inline'>Exportar</span>
            </button>

            <motion.button
              onClick={handleSave}
              disabled={isSaving}
              className='flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-bg font-medium rounded-lg transition-colors disabled:opacity-50'
              whileTap={{ scale: 0.95 }}>
              {isSaving ? (
                <span className='w-4 h-4 border-2 border-bg border-t-transparent rounded-full animate-spin' />
              ) : saveSuccess ? (
                <Check size={18} />
              ) : (
                <Save size={18} />
              )}
              <span className='hidden sm:inline'>
                {saveSuccess ? "Guardado" : "Guardar"}
              </span>
            </motion.button>

            <button
              onClick={handleLogout}
              className='p-2 text-text-muted hover:text-red-400 transition-colors'
              title='Cerrar sesión'>
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      <div className='max-w-7xl mx-auto px-4 py-6'>
        <div className='flex flex-col lg:flex-row gap-6'>
          {/* Sidebar */}
          <aside className='lg:w-64 flex-shrink-0'>
            <nav className='glass rounded-xl p-2 lg:sticky lg:top-24'>
              {TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                      activeTab === tab.id
                        ? "bg-primary/20 text-primary"
                        : "text-text-muted hover:bg-surface-2 hover:text-text"
                    }`}>
                    <Icon size={20} />
                    <span className='flex-1'>{tab.label}</span>
                    {activeTab === tab.id && (
                      <ChevronRight size={16} className='text-primary' />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className='mt-4 glass rounded-xl p-4'>
              <p className='text-xs text-text-muted uppercase tracking-wider mb-3'>
                Enlaces
              </p>
              <a
                href='/'
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center gap-2 text-sm text-text hover:text-primary transition-colors mb-2'>
                <Eye size={14} /> Ver sitio en vivo
              </a>
            </div>
          </aside>

          {/* Main Content */}
          <main className='flex-1 min-w-0'>
            <AnimatePresence mode='wait'>
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}>
                {activeTab === "hero" && <HeroEditor />}
                {activeTab === "experience" && <ExperienceEditor />}
                {activeTab === "projects" && <ProjectsEditor />}
                {activeTab === "contact" && <ContactEditor />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}

// ==================== HERO EDITOR ====================
function HeroEditor() {
  const { content, updateHero } = useContent();
  const hero = content.hero;

  const handleChange = (field: string, value: string) => {
    updateHero({ [field]: value });
  };

  return (
    <div className='space-y-6'>
      <div className='glass rounded-xl p-6'>
        <h2 className='text-xl font-bold text-text mb-6'>
          Información Personal
        </h2>

        <div className='grid gap-6'>
          <div className='grid md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-text-muted mb-2'>
                Saludo
              </label>
              <input
                type='text'
                value={hero.greeting}
                onChange={(e) => handleChange("greeting", e.target.value)}
                className='w-full px-4 py-3 bg-surface border border-border rounded-lg text-text focus:border-primary outline-none'
                placeholder='Hola, soy'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-text-muted mb-2'>
                Nombre
              </label>
              <input
                type='text'
                value={hero.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className='w-full px-4 py-3 bg-surface border border-border rounded-lg text-text focus:border-primary outline-none'
                placeholder='Tu nombre'
              />
            </div>
          </div>

          <div className='grid md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-text-muted mb-2'>
                Título
              </label>
              <input
                type='text'
                value={hero.title}
                onChange={(e) => handleChange("title", e.target.value)}
                className='w-full px-4 py-3 bg-surface border border-border rounded-lg text-text focus:border-primary outline-none'
                placeholder='Full-Stack Developer'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-text-muted mb-2'>
                Subtítulo
              </label>
              <input
                type='text'
                value={hero.subtitle}
                onChange={(e) => handleChange("subtitle", e.target.value)}
                className='w-full px-4 py-3 bg-surface border border-border rounded-lg text-text focus:border-primary outline-none'
                placeholder='& Tech Architect'
              />
            </div>
          </div>

          <div>
            <label className='block text-sm font-medium text-text-muted mb-2'>
              Descripción
            </label>
            <textarea
              value={hero.description}
              onChange={(e) => handleChange("description", e.target.value)}
              rows={4}
              className='w-full px-4 py-3 bg-surface border border-border rounded-lg text-text focus:border-primary outline-none resize-none'
              placeholder='Una breve descripción sobre ti...'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-text-muted mb-2'>
              Brand tagline
            </label>
            <input
              type='text'
              value={hero.brandTagline}
              onChange={(e) => handleChange("brandTagline", e.target.value)}
              className='w-full px-4 py-3 bg-surface border border-border rounded-lg text-text focus:border-primary outline-none'
              placeholder='La mente creativa detrás de'
            />
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className='glass rounded-xl p-6'>
        <h3 className='text-sm font-medium text-text-muted uppercase tracking-wider mb-4'>
          Vista previa
        </h3>
        <div className='p-6 bg-surface rounded-lg'>
          <p className='text-text-muted mb-1'>{hero.greeting}</p>
          <h1 className='text-3xl font-bold text-primary mb-2'>{hero.name}</h1>
          <p className='text-text-muted mb-3'>
            {hero.brandTagline}{" "}
            <span className='font-bold'>
              <span className='text-primary'>iconic</span>
              <span className='text-silver'>o</span>
              <span className='text-text'>space</span>
            </span>
          </p>
          <h2 className='text-xl text-silver mb-1'>{hero.title}</h2>
          <h3 className='text-lg text-text-muted mb-4'>{hero.subtitle}</h3>
          <p className='text-text-muted'>{hero.description}</p>
        </div>
      </div>
    </div>
  );
}

// ==================== EXPERIENCE EDITOR ====================
function ExperienceEditor() {
  const { content, updateTimeline } = useContent();
  const timeline = content.timeline;

  const updateItem = (index: number, field: string, value: unknown) => {
    const newTimeline = [...timeline];
    newTimeline[index] = { ...newTimeline[index], [field]: value };
    updateTimeline(newTimeline);
  };

  const addItem = () => {
    const newItem = {
      id: `exp-${Date.now()}`,
      date: "",
      year: new Date().getFullYear().toString(),
      role: "Nuevo cargo",
      company: "",
      type: "work" as const,
      description: "",
      achievements: [],
      technologies: [],
    };
    updateTimeline([newItem, ...timeline]);
  };

  const removeItem = (index: number) => {
    updateTimeline(timeline.filter((_, i) => i !== index));
  };

  return (
    <div>
      <div className='flex items-center justify-between mb-6'>
        <h2 className='text-xl font-bold text-text'>Experiencia</h2>
        <button
          onClick={addItem}
          className='flex items-center gap-2 px-4 py-2 bg-primary text-bg font-medium rounded-lg hover:bg-primary-hover transition-colors'>
          <Plus size={18} />
          Añadir
        </button>
      </div>

      <div className='space-y-4'>
        {timeline.map((item, index) => (
          <div key={item.id} className='glass rounded-xl p-6'>
            <div className='flex items-start justify-between mb-4'>
              <select
                value={item.type}
                onChange={(e) => updateItem(index, "type", e.target.value)}
                className='px-3 py-1 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none'>
                <option value='work'>Trabajo</option>
                <option value='project'>Proyecto</option>
                <option value='education'>Educación</option>
              </select>
              <button
                onClick={() => removeItem(index)}
                className='p-2 text-text-muted hover:text-red-400 transition-colors'>
                <Trash2 size={18} />
              </button>
            </div>

            <div className='grid md:grid-cols-2 gap-4 mb-4'>
              <div>
                <label className='block text-xs text-text-muted mb-1'>
                  Cargo
                </label>
                <input
                  type='text'
                  value={item.role}
                  onChange={(e) => updateItem(index, "role", e.target.value)}
                  className='w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none'
                />
              </div>
              <div>
                <label className='block text-xs text-text-muted mb-1'>
                  Empresa
                </label>
                <input
                  type='text'
                  value={item.company}
                  onChange={(e) => updateItem(index, "company", e.target.value)}
                  className='w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none'
                />
              </div>
            </div>

            <div className='grid md:grid-cols-2 gap-4 mb-4'>
              <div>
                <label className='block text-xs text-text-muted mb-1'>
                  Fecha
                </label>
                <input
                  type='text'
                  value={item.date}
                  onChange={(e) => updateItem(index, "date", e.target.value)}
                  className='w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none'
                  placeholder='Ene 2024 - Actualidad'
                />
              </div>
              <div>
                <label className='block text-xs text-text-muted mb-1'>
                  Año
                </label>
                <input
                  type='text'
                  value={item.year}
                  onChange={(e) => updateItem(index, "year", e.target.value)}
                  className='w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none'
                />
              </div>
            </div>

            <div className='mb-4'>
              <label className='block text-xs text-text-muted mb-1'>
                Descripción
              </label>
              <textarea
                value={item.description}
                onChange={(e) =>
                  updateItem(index, "description", e.target.value)
                }
                rows={2}
                className='w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none resize-none'
              />
            </div>

            <div className='mb-4'>
              <label className='block text-xs text-text-muted mb-1'>
                Logros (uno por línea)
              </label>
              <textarea
                value={item.achievements.join("\n")}
                onChange={(e) =>
                  updateItem(
                    index,
                    "achievements",
                    e.target.value.split("\n").filter((a) => a.trim())
                  )
                }
                rows={3}
                className='w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none resize-none'
              />
            </div>

            <div>
              <label className='block text-xs text-text-muted mb-1'>
                Tecnologías (separadas por coma)
              </label>
              <input
                type='text'
                value={item.technologies.join(", ")}
                onChange={(e) =>
                  updateItem(
                    index,
                    "technologies",
                    e.target.value
                      .split(",")
                      .map((t) => t.trim())
                      .filter(Boolean)
                  )
                }
                className='w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none'
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==================== PROJECTS EDITOR ====================
function ProjectsEditor() {
  const { content, updateProjects } = useContent();
  const projects = content.projects;

  const updateProject = (index: number, field: string, value: unknown) => {
    const newProjects = [...projects];
    // Manejar campos anidados en links
    if (field === "links.demo" || field === "links.repo") {
      const linkField = field.split(".")[1] as "demo" | "repo";
      newProjects[index] = {
        ...newProjects[index],
        links: { ...newProjects[index].links, [linkField]: value },
      };
    } else {
      newProjects[index] = { ...newProjects[index], [field]: value };
    }
    updateProjects(newProjects);
  };

  const addProject = () => {
    const newProject = {
      id: `proj-${Date.now()}`,
      title: "Nuevo proyecto",
      description: "",
      longDescription: "",
      image: "/project-placeholder.jpg",
      images: ["/project-placeholder.jpg"],
      technologies: [],
      categories: [],
      size: "medium" as const,
      links: {},
    };
    updateProjects([...projects, newProject]);
  };

  const removeProject = (index: number) => {
    updateProjects(projects.filter((_, i) => i !== index));
  };

  const CATEGORIES = ["Frontend", "Backend", "AWS", "IA", "Automatización"];

  return (
    <div>
      <div className='flex items-center justify-between mb-6'>
        <h2 className='text-xl font-bold text-text'>Proyectos</h2>
        <button
          onClick={addProject}
          className='flex items-center gap-2 px-4 py-2 bg-primary text-bg font-medium rounded-lg hover:bg-primary-hover transition-colors'>
          <Plus size={18} />
          Añadir
        </button>
      </div>

      <div className='space-y-4'>
        {projects.map((project, index) => (
          <div key={project.id} className='glass rounded-xl p-6'>
            <div className='flex items-start justify-between mb-4'>
              <h3 className='font-bold text-text'>
                {project.title || "Sin título"}
              </h3>
              <button
                onClick={() => removeProject(index)}
                className='p-2 text-text-muted hover:text-red-400 transition-colors'>
                <Trash2 size={18} />
              </button>
            </div>

            <div className='grid md:grid-cols-2 gap-4 mb-4'>
              <div>
                <label className='block text-xs text-text-muted mb-1'>
                  Título
                </label>
                <input
                  type='text'
                  value={project.title}
                  onChange={(e) =>
                    updateProject(index, "title", e.target.value)
                  }
                  className='w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none'
                />
              </div>
              <div>
                <label className='block text-xs text-text-muted mb-1'>
                  Tamaño
                </label>
                <select
                  value={project.size}
                  onChange={(e) => updateProject(index, "size", e.target.value)}
                  className='w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none'>
                  <option value='large'>Grande</option>
                  <option value='medium'>Mediano</option>
                  <option value='small'>Pequeño</option>
                </select>
              </div>
            </div>

            <div className='mb-4'>
              <label className='block text-xs text-text-muted mb-1'>
                Descripción corta
              </label>
              <input
                type='text'
                value={project.description}
                onChange={(e) =>
                  updateProject(index, "description", e.target.value)
                }
                className='w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none'
              />
            </div>

            <div className='mb-4'>
              <label className='block text-xs text-text-muted mb-1'>
                Descripción larga
              </label>
              <textarea
                value={project.longDescription}
                onChange={(e) =>
                  updateProject(index, "longDescription", e.target.value)
                }
                rows={3}
                className='w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none resize-none'
              />
            </div>

            <div className='grid md:grid-cols-2 gap-4 mb-4'>
              <div>
                <label className='block text-xs text-text-muted mb-1'>
                  URL Demo
                </label>
                <input
                  type='url'
                  value={project.links?.demo || ""}
                  onChange={(e) =>
                    updateProject(index, "links.demo", e.target.value)
                  }
                  className='w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none'
                />
              </div>
              <div>
                <label className='block text-xs text-text-muted mb-1'>
                  URL Repo
                </label>
                <input
                  type='url'
                  value={project.links?.repo || ""}
                  onChange={(e) =>
                    updateProject(index, "links.repo", e.target.value)
                  }
                  className='w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none'
                />
              </div>
            </div>

            <div className='mb-4'>
              <label className='block text-xs text-text-muted mb-1'>
                Tecnologías (separadas por coma)
              </label>
              <input
                type='text'
                value={project.technologies.join(", ")}
                onChange={(e) =>
                  updateProject(
                    index,
                    "technologies",
                    e.target.value
                      .split(",")
                      .map((t) => t.trim())
                      .filter(Boolean)
                  )
                }
                className='w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm focus:border-primary outline-none'
              />
            </div>

            <div>
              <label className='block text-xs text-text-muted mb-2'>
                Categorías
              </label>
              <div className='flex flex-wrap gap-2'>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      const newCats = project.categories.includes(cat)
                        ? project.categories.filter((c) => c !== cat)
                        : [...project.categories, cat];
                      updateProject(index, "categories", newCats);
                    }}
                    className={`px-3 py-1 rounded-full text-sm transition-all ${
                      project.categories.includes(cat)
                        ? "bg-primary text-bg"
                        : "bg-surface text-text-muted hover:bg-surface-2"
                    }`}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==================== CONTACT EDITOR ====================
function ContactEditor() {
  const { content, updateContact } = useContent();
  const contact = content.contact;

  const handleChange = (field: string, value: string) => {
    updateContact({ [field]: value });
  };

  const handleSocialChange = (field: string, value: string) => {
    updateContact({
      social: { ...contact.social, [field]: value },
    });
  };

  return (
    <div className='space-y-6'>
      <div className='glass rounded-xl p-6'>
        <h2 className='text-xl font-bold text-text mb-6'>
          Sección de Contacto
        </h2>

        <div className='grid gap-6'>
          <div>
            <label className='block text-sm font-medium text-text-muted mb-2'>
              Título
            </label>
            <input
              type='text'
              value={contact.title}
              onChange={(e) => handleChange("title", e.target.value)}
              className='w-full px-4 py-3 bg-surface border border-border rounded-lg text-text focus:border-primary outline-none'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-text-muted mb-2'>
              Subtítulo
            </label>
            <input
              type='text'
              value={contact.subtitle}
              onChange={(e) => handleChange("subtitle", e.target.value)}
              className='w-full px-4 py-3 bg-surface border border-border rounded-lg text-text focus:border-primary outline-none'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-text-muted mb-2'>
              Descripción
            </label>
            <textarea
              value={contact.description}
              onChange={(e) => handleChange("description", e.target.value)}
              rows={3}
              className='w-full px-4 py-3 bg-surface border border-border rounded-lg text-text focus:border-primary outline-none resize-none'
            />
          </div>
        </div>
      </div>

      <div className='glass rounded-xl p-6'>
        <h3 className='text-lg font-bold text-text mb-4'>Redes Sociales</h3>

        <div className='grid gap-4'>
          <div>
            <label className='block text-sm font-medium text-text-muted mb-2'>
              Email
            </label>
            <input
              type='email'
              value={contact.social.email}
              onChange={(e) => handleSocialChange("email", e.target.value)}
              className='w-full px-4 py-3 bg-surface border border-border rounded-lg text-text focus:border-primary outline-none'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-text-muted mb-2'>
              LinkedIn
            </label>
            <input
              type='url'
              value={contact.social.linkedin}
              onChange={(e) => handleSocialChange("linkedin", e.target.value)}
              className='w-full px-4 py-3 bg-surface border border-border rounded-lg text-text focus:border-primary outline-none'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-text-muted mb-2'>
              GitHub
            </label>
            <input
              type='url'
              value={contact.social.github}
              onChange={(e) => handleSocialChange("github", e.target.value)}
              className='w-full px-4 py-3 bg-surface border border-border rounded-lg text-text focus:border-primary outline-none'
            />
          </div>
        </div>
      </div>
    </div>
  );
}
