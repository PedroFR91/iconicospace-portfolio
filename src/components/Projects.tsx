import { useState, useRef, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ExternalLink,
  Github,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { projectCategories, type Project } from "../content";
import { useContent } from "../context/ContentContext";

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { content } = useContent();
  const projects = content.projects;

  const filteredProjects = useMemo(
    () =>
      activeFilter === "Todos"
        ? projects
        : projects.filter((p) => p.categories.includes(activeFilter)),
    [activeFilter, projects]
  );

  return (
    <section id='projects' className='py-24 relative'>
      <div className='max-w-7xl mx-auto px-6'>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className='text-center mb-12'>
          <h2 className='text-4xl sm:text-5xl font-bold mb-4'>
            <span className='text-gradient-primary'>Proyectos</span> Destacados
          </h2>
          <p className='text-text-muted text-lg max-w-2xl mx-auto'>
            Una selección de los proyectos más relevantes en los que he
            trabajado.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className='flex flex-wrap justify-center gap-3 mb-12'>
          {projectCategories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === category
                  ? "bg-primary text-bg"
                  : "bg-surface-2 text-text-muted hover:text-text hover:bg-surface"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}>
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => setSelectedProject(project)}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='text-center py-16'>
            <p className='text-text-muted text-lg'>
              No hay proyectos en esta categoría.
            </p>
          </motion.div>
        )}
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
  index: number;
  onClick: () => void;
  prefersReducedMotion: boolean | null;
}

function ProjectCard({
  project,
  index,
  onClick,
  prefersReducedMotion,
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // All cards have the same height for consistent grid
  const cardHeight = "h-80";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{
        duration: 0.4,
        delay: prefersReducedMotion ? 0 : index * 0.1,
      }}
      className={`${cardHeight} group relative overflow-hidden rounded-xl cursor-pointer bg-surface`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={
        prefersReducedMotion ? {} : { scale: 1.02, rotateY: 2, rotateX: -2 }
      }
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}>
      {/* Background */}
      <div className='absolute inset-0 bg-gradient-to-br from-surface to-surface-2'>
        {/* Placeholder for project image */}
        <div className='absolute inset-0 bg-gradient-to-br from-primary/5 to-silver/5' />

        {/* Grid pattern overlay */}
        <div
          className='absolute inset-0 opacity-10'
          style={{
            backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px),
                              linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Content */}
      <div className='absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-bg via-bg/80 to-transparent'>
        {/* Tags */}
        <div className='flex flex-wrap gap-2 mb-3'>
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className='px-2 py-1 text-xs font-medium bg-surface-2/80 text-text-muted rounded backdrop-blur-sm'>
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className='px-2 py-1 text-xs font-medium bg-primary/20 text-primary rounded'>
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Title & Description */}
        <h3 className='text-xl font-bold text-text mb-2 group-hover:text-primary transition-colors'>
          {project.title}
        </h3>
        <p className='text-text-muted text-sm line-clamp-2'>
          {project.description}
        </p>

        {/* Hover Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className='absolute inset-0 bg-bg/90 backdrop-blur-sm flex items-center justify-center gap-4'>
          <span className='px-6 py-3 bg-primary text-bg font-semibold rounded-full'>
            Ver detalles
          </span>
        </motion.div>

        {/* Glow effect on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className='absolute inset-0 pointer-events-none'
          style={{
            boxShadow: "inset 0 0 60px rgba(247, 173, 0, 0.1)",
          }}
        />
      </div>

      {/* Corner accent */}
      <div className='absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary/20 to-transparent' />
    </motion.article>
  );
}

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + project.images.length) % project.images.length
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg/80 backdrop-blur-md'
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}>
      <motion.div
        ref={modalRef}
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className='glass-strong w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl'>
        {/* Close button */}
        <button
          onClick={onClose}
          className='absolute top-4 right-4 z-10 p-2 rounded-full bg-surface hover:bg-surface-2 text-text-muted hover:text-text transition-colors'
          aria-label='Cerrar'>
          <X size={24} />
        </button>

        {/* Image Carousel */}
        <div className='relative h-64 md:h-80 bg-surface overflow-hidden rounded-t-2xl'>
          {/* Placeholder gradient */}
          <div className='absolute inset-0 bg-gradient-to-br from-primary/10 via-surface to-silver/10' />

          {project.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className='absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-bg/50 backdrop-blur-sm hover:bg-bg/70 text-text transition-colors'
                aria-label='Imagen anterior'>
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextImage}
                className='absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-bg/50 backdrop-blur-sm hover:bg-bg/70 text-text transition-colors'
                aria-label='Siguiente imagen'>
                <ChevronRight size={24} />
              </button>

              {/* Image indicators */}
              <div className='absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2'>
                {project.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImageIndex(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === currentImageIndex ? "bg-primary" : "bg-text/30"
                    }`}
                    aria-label={`Ir a imagen ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Content */}
        <div className='p-6 md:p-8'>
          {/* Header */}
          <div className='flex flex-wrap items-start justify-between gap-4 mb-6'>
            <div>
              <h3 className='text-2xl md:text-3xl font-bold text-text mb-2'>
                {project.title}
              </h3>
              <div className='flex flex-wrap gap-2'>
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className='px-3 py-1 text-sm font-medium bg-surface-2 text-text-muted rounded-full'>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className='flex gap-3'>
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center gap-2 px-4 py-2 bg-primary text-bg font-medium rounded-full hover:bg-primary-hover transition-colors'>
                  <ExternalLink size={16} />
                  Demo
                </a>
              )}
              {project.links.repo && (
                <a
                  href={project.links.repo}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center gap-2 px-4 py-2 border border-border text-text-muted font-medium rounded-full hover:border-silver hover:text-text transition-colors'>
                  <Github size={16} />
                  Código
                </a>
              )}
            </div>
          </div>

          {/* Description */}
          <p className='text-text-muted mb-8'>{project.longDescription}</p>

          {/* Case Study */}
          {project.caseStudy && (
            <div className='space-y-6'>
              <h4 className='text-xl font-semibold text-gradient-silver'>
                Caso de Estudio
              </h4>

              {/* Challenge */}
              <div className='glass p-5 rounded-xl'>
                <h5 className='text-sm font-semibold text-primary mb-2 uppercase tracking-wider'>
                  El Reto
                </h5>
                <p className='text-text-muted'>{project.caseStudy.challenge}</p>
              </div>

              {/* Solution */}
              <div className='glass p-5 rounded-xl'>
                <h5 className='text-sm font-semibold text-silver mb-2 uppercase tracking-wider'>
                  La Solución
                </h5>
                <p className='text-text-muted'>{project.caseStudy.solution}</p>
              </div>

              {/* Results */}
              <div className='glass p-5 rounded-xl'>
                <h5 className='text-sm font-semibold text-primary mb-3 uppercase tracking-wider'>
                  Resultados
                </h5>
                <ul className='space-y-2'>
                  {project.caseStudy.results.map((result, i) => (
                    <li
                      key={i}
                      className='flex items-start gap-2 text-text-muted'>
                      <span className='text-primary mt-1'>✓</span>
                      {result}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
