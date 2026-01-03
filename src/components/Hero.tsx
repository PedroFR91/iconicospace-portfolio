import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { satellites, projects, type Satellite } from "../content";
import { useState, useRef, useCallback } from "react";
import { X, ExternalLink, Calendar, TrendingUp } from "lucide-react";
import { useContent } from "../context/ContentContext";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { content } = useContent();
  const heroContent = content.hero;

  return (
    <section
      id='home'
      className='relative min-h-screen flex items-center justify-center overflow-hidden pt-20'
      style={{ background: "var(--hero-grad)" }}>
      <div className='max-w-7xl mx-auto px-6 py-20 relative z-10'>
        <div className='grid lg:grid-cols-2 gap-12 lg:gap-20 items-center'>
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className='text-center lg:text-left order-2 lg:order-1'>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className='text-text-muted text-lg mb-2'>
              {heroContent.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className='text-5xl sm:text-6xl lg:text-7xl font-bold mb-4'>
              <span className='text-gradient-primary'>{heroContent.name}</span>
            </motion.h1>

            {/* Brand tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className='text-lg text-text-muted mb-4'>
              {heroContent.brandTagline}{" "}
              <span className='font-bold'>
                <span className='text-primary'>iconic</span>
                <span className='text-silver'>o</span>
                <span className='text-text'>space</span>
              </span>
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className='text-2xl sm:text-3xl lg:text-4xl font-medium text-silver mb-2'>
              {heroContent.title}
            </motion.h2>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className='text-xl sm:text-2xl text-text-muted mb-6'>
              {heroContent.subtitle}
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className='text-text-muted text-lg max-w-xl mx-auto lg:mx-0 mb-8'>
              {heroContent.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className='flex flex-col sm:flex-row gap-4 justify-center lg:justify-start'>
              <motion.a
                href={heroContent.cta.primary.href}
                className='px-8 py-4 bg-primary text-bg font-semibold rounded-full text-center hover:bg-primary-hover transition-all shadow-glow-primary'
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 50px rgba(247,173,0,0.35)",
                }}
                whileTap={{ scale: 0.95 }}>
                {heroContent.cta.primary.text}
              </motion.a>

              <motion.a
                href={heroContent.cta.secondary.href}
                className='px-8 py-4 border border-silver/30 text-silver font-semibold rounded-full text-center hover:border-silver hover:text-text transition-all'
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}>
                {heroContent.cta.secondary.text}
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Orbit System */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className='order-1 lg:order-2 flex items-center justify-center'>
            <OrbitSystem prefersReducedMotion={prefersReducedMotion} />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className='absolute bottom-8 left-1/2 -translate-x-1/2'>
        <motion.div
          animate={prefersReducedMotion ? {} : { y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className='w-6 h-10 border-2 border-text-muted/30 rounded-full flex justify-center pt-2'>
          <motion.div
            animate={
              prefersReducedMotion ? {} : { opacity: [1, 0], y: [0, 12] }
            }
            transition={{ duration: 2, repeat: Infinity }}
            className='w-1 h-2 bg-primary rounded-full'
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

interface OrbitSystemProps {
  prefersReducedMotion: boolean | null;
}

function OrbitSystem({ prefersReducedMotion }: OrbitSystemProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<Satellite | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<Satellite | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const ring1 = satellites.filter((s) => s.ring === 1);
  const ring2 = satellites.filter((s) => s.ring === 2);
  const ring3 = satellites.filter((s) => s.ring === 3);

  // Get connected skills for highlighting
  const connectedSkillIds = hoveredSkill?.connections || [];

  const handleSkillHover = useCallback(
    (skill: Satellite | null, event?: React.MouseEvent) => {
      setHoveredSkill(skill);
      if (skill && event && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setTooltipPosition({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        });
      }
      setIsPaused(!!skill);
    },
    []
  );

  return (
    <>
      <div
        ref={containerRef}
        className='relative w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px]'
        style={{ perspective: "1000px" }}>
        {/* Glow effects */}
        <div className='absolute inset-0 rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-3xl' />
        <div className='absolute inset-20 rounded-full bg-gradient-to-tl from-silver/10 to-transparent blur-2xl' />

        {/* Profile Image Center */}
        <motion.div
          className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden border-4 border-primary/30 shadow-glow-primary z-20'
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          whileHover={{ scale: 1.05, borderColor: "rgba(247,173,0,0.6)" }}>
          <div className='w-full h-full bg-gradient-to-br from-surface to-surface-2 flex items-center justify-center'>
            <span className='text-3xl lg:text-4xl font-bold'>
              <span className='text-primary'>P</span>
              <span className='text-silver'>M</span>
            </span>
          </div>
        </motion.div>

        {/* Orbit path indicators */}
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] lg:w-[260px] lg:h-[260px] rounded-full border border-border/20' />
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] lg:w-[370px] lg:h-[370px] rounded-full border border-border/15' />
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[400px] sm:h-[400px] lg:w-[480px] lg:h-[480px] rounded-full border border-border/10' />

        {/* Ring 1 - Inner - CSS Animation */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${
            isPaused || prefersReducedMotion ? "" : "animate-orbit-slow"
          }`}
          style={{ animationDirection: "normal" }}>
          {ring1.map((satellite, index) => {
            const angleStep = 360 / ring1.length;
            const angle = (angleStep * index * Math.PI) / 180;
            const radius = 90;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <SatelliteChip
                key={satellite.id}
                satellite={satellite}
                x={x}
                y={y}
                onHover={handleSkillHover}
                isHovered={hoveredSkill?.id === satellite.id}
                isConnected={connectedSkillIds.includes(satellite.id)}
                onSelect={setSelectedSkill}
                isPaused={isPaused}
                prefersReducedMotion={prefersReducedMotion}
              />
            );
          })}
        </div>

        {/* Ring 2 - Middle - CSS Animation */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${
            isPaused || prefersReducedMotion ? "" : "animate-orbit-medium"
          }`}
          style={{ animationDirection: "reverse" }}>
          {ring2.map((satellite, index) => {
            const angleStep = 360 / ring2.length;
            const angle = (angleStep * index * Math.PI) / 180;
            const radius = 135;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <SatelliteChip
                key={satellite.id}
                satellite={satellite}
                x={x}
                y={y}
                onHover={handleSkillHover}
                isHovered={hoveredSkill?.id === satellite.id}
                isConnected={connectedSkillIds.includes(satellite.id)}
                onSelect={setSelectedSkill}
                isPaused={isPaused}
                prefersReducedMotion={prefersReducedMotion}
                reverseRotation
              />
            );
          })}
        </div>

        {/* Ring 3 - Outer - CSS Animation */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${
            isPaused || prefersReducedMotion ? "" : "animate-orbit-fast"
          }`}
          style={{ animationDirection: "normal" }}>
          {ring3.map((satellite, index) => {
            const angleStep = 360 / ring3.length;
            const angle = (angleStep * index * Math.PI) / 180;
            const radius = 185;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <SatelliteChip
                key={satellite.id}
                satellite={satellite}
                x={x}
                y={y}
                onHover={handleSkillHover}
                isHovered={hoveredSkill?.id === satellite.id}
                isConnected={connectedSkillIds.includes(satellite.id)}
                onSelect={setSelectedSkill}
                isPaused={isPaused}
                prefersReducedMotion={prefersReducedMotion}
              />
            );
          })}
        </div>

        {/* Floating Tooltip - OUTSIDE rotation containers */}
        <AnimatePresence>
          {hoveredSkill && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className='absolute z-50 pointer-events-none'
              style={{
                left: tooltipPosition.x,
                top: tooltipPosition.y + 30,
                transform: "translateX(-50%)",
              }}>
              <div className='glass px-4 py-3 rounded-lg min-w-[200px] shadow-xl'>
                <p className='text-sm font-bold text-text mb-1'>
                  {hoveredSkill.name}
                </p>
                <p className='text-xs text-text-muted mb-2'>
                  {hoveredSkill.tooltip}
                </p>
                {/* Mini level bar */}
                <div className='flex items-center gap-2'>
                  <div className='flex-1 h-1.5 bg-surface-2 rounded-full overflow-hidden'>
                    <motion.div
                      className='h-full bg-gradient-to-r from-primary to-primary-hover rounded-full'
                      initial={{ width: 0 }}
                      animate={{ width: `${hoveredSkill.level}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <span className='text-xs font-semibold text-primary'>
                    {hoveredSkill.level}%
                  </span>
                </div>
                <p className='text-xs text-text-muted mt-2 text-center'>
                  Click para más detalles
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hint text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className='absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-text-muted whitespace-nowrap'>
          Hover en skills • Click para detalles
        </motion.p>
      </div>

      {/* Skill Detail Modal */}
      <AnimatePresence>
        {selectedSkill && (
          <SkillDetailModal
            skill={selectedSkill}
            onClose={() => setSelectedSkill(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

interface SatelliteChipProps {
  satellite: Satellite;
  x: number;
  y: number;
  onHover: (skill: Satellite | null, event?: React.MouseEvent) => void;
  isHovered: boolean;
  isConnected: boolean;
  onSelect: (skill: Satellite) => void;
  isPaused: boolean;
  prefersReducedMotion: boolean | null;
  reverseRotation?: boolean;
}

function SatelliteChip({
  satellite,
  x,
  y,
  onHover,
  isHovered,
  isConnected,
  onSelect,
  isPaused,
  prefersReducedMotion,
  reverseRotation = false,
}: SatelliteChipProps) {
  const Icon = satellite.icon;

  // Counter-rotation class to keep icons upright
  const counterRotationClass =
    isPaused || prefersReducedMotion
      ? ""
      : reverseRotation
      ? "animate-counter-orbit-medium"
      : "animate-counter-orbit-slow";

  return (
    <div
      className='absolute'
      style={{
        left: `${x}px`,
        top: `${y}px`,
      }}>
      <motion.div
        className={counterRotationClass}
        animate={{
          scale: isHovered ? 1.3 : isConnected ? 1.15 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        onMouseEnter={(e) => onHover(satellite, e)}
        onMouseLeave={() => onHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(satellite);
        }}>
        <div
          className={`relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl glass cursor-pointer transition-all duration-200 ${
            isHovered
              ? "border-2 border-primary shadow-glow-primary bg-surface"
              : isConnected
              ? "border border-silver/50 shadow-glow-silver"
              : satellite.color === "primary"
              ? "hover:border-primary/50 hover:shadow-glow-primary"
              : "hover:border-silver/50 hover:shadow-glow-silver"
          }`}>
          <Icon
            size={20}
            className={
              isHovered
                ? "text-primary"
                : isConnected
                ? "text-silver"
                : satellite.color === "primary"
                ? "text-primary"
                : "text-silver"
            }
          />

          {/* Pulse effect when connected */}
          {isConnected && !isHovered && (
            <motion.div
              className='absolute inset-0 rounded-xl border-2 border-silver/50'
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}

// Skill Detail Modal
interface SkillDetailModalProps {
  skill: Satellite;
  onClose: () => void;
}

function SkillDetailModal({ skill, onClose }: SkillDetailModalProps) {
  const Icon = skill.icon;
  const relatedProjects = projects.filter((p) =>
    skill.relatedProjects.includes(p.id)
  );
  const connectedSkills = satellites.filter((s) =>
    skill.connections.includes(s.id)
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg/80 backdrop-blur-md'
      onClick={onClose}>
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className='relative w-full max-w-lg glass-strong rounded-2xl overflow-hidden'
        onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className='relative p-6 pb-4 border-b border-border/30'>
          <div className='flex items-start gap-4'>
            <div
              className={`p-4 rounded-xl ${
                skill.color === "primary"
                  ? "bg-primary/20 text-primary"
                  : "bg-silver/20 text-silver"
              }`}>
              <Icon size={32} />
            </div>
            <div className='flex-1'>
              <h3 className='text-2xl font-bold text-text'>{skill.name}</h3>
              <p className='text-text-muted'>{skill.tooltip}</p>
            </div>
            <button
              onClick={onClose}
              className='p-2 text-text-muted hover:text-text transition-colors'>
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className='p-6 space-y-6 max-h-[60vh] overflow-y-auto'>
          {/* Stats */}
          <div className='grid grid-cols-2 gap-4'>
            <div className='glass p-4 rounded-xl'>
              <div className='flex items-center gap-2 text-text-muted mb-2'>
                <TrendingUp size={16} />
                <span className='text-sm'>Nivel de dominio</span>
              </div>
              <div className='flex items-center gap-3'>
                <div className='flex-1 h-3 bg-surface-2 rounded-full overflow-hidden'>
                  <motion.div
                    className='h-full bg-gradient-to-r from-primary to-primary-hover rounded-full'
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
                <span className='text-xl font-bold text-primary'>
                  {skill.level}%
                </span>
              </div>
            </div>
            <div className='glass p-4 rounded-xl'>
              <div className='flex items-center gap-2 text-text-muted mb-2'>
                <Calendar size={16} />
                <span className='text-sm'>Experiencia</span>
              </div>
              <p className='text-xl font-bold text-silver'>
                {skill.yearsExperience}{" "}
                <span className='text-sm font-normal text-text-muted'>
                  años
                </span>
              </p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className='text-sm font-semibold text-text-muted uppercase tracking-wider mb-2'>
              Descripción
            </h4>
            <p className='text-text leading-relaxed'>{skill.description}</p>
          </div>

          {/* Connected Skills */}
          {connectedSkills.length > 0 && (
            <div>
              <h4 className='text-sm font-semibold text-text-muted uppercase tracking-wider mb-3'>
                Tecnologías relacionadas
              </h4>
              <div className='flex flex-wrap gap-2'>
                {connectedSkills.map((s) => {
                  const ConnIcon = s.icon;
                  return (
                    <div
                      key={s.id}
                      className='flex items-center gap-2 px-3 py-2 glass rounded-lg'>
                      <ConnIcon
                        size={16}
                        className={
                          s.color === "primary" ? "text-primary" : "text-silver"
                        }
                      />
                      <span className='text-sm text-text'>{s.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <div>
              <h4 className='text-sm font-semibold text-text-muted uppercase tracking-wider mb-3'>
                Proyectos donde lo he usado
              </h4>
              <div className='space-y-2'>
                {relatedProjects.map((project) => (
                  <a
                    key={project.id}
                    href='#projects'
                    onClick={onClose}
                    className='flex items-center justify-between p-3 glass rounded-lg hover:bg-surface-2/50 transition-colors group'>
                    <div>
                      <p className='font-medium text-text group-hover:text-primary transition-colors'>
                        {project.title}
                      </p>
                      <p className='text-xs text-text-muted line-clamp-1'>
                        {project.description}
                      </p>
                    </div>
                    <ExternalLink
                      size={16}
                      className='text-text-muted group-hover:text-primary transition-colors'
                    />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
