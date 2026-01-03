import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown, Briefcase, GraduationCap, Rocket } from "lucide-react";
import { type TimelineItem } from "../content";
import { useContent } from "../context/ContentContext";

export function Timeline() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { content } = useContent();
  const timelineItems = content.timeline;

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id='timeline' className='py-24 relative overflow-hidden'>
      <div className='max-w-5xl mx-auto px-6'>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className='text-center mb-16'>
          <h2 className='text-4xl sm:text-5xl font-bold mb-4'>
            Mi <span className='text-gradient-primary'>Trayectoria</span>
          </h2>
          <p className='text-text-muted text-lg max-w-2xl mx-auto'>
            Un recorrido por los proyectos y experiencias que han definido mi
            carrera como desarrollador.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className='relative'>
          {/* Vertical Line */}
          <div className='absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-silver to-primary/30 md:-translate-x-1/2' />

          {/* Timeline Items */}
          <div className='space-y-12'>
            {timelineItems.map((item, index) => (
              <TimelineCard
                key={item.id}
                item={item}
                index={index}
                isExpanded={expandedId === item.id}
                onToggle={() => toggleExpand(item.id)}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface TimelineCardProps {
  item: TimelineItem;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  prefersReducedMotion: boolean | null;
}

function TimelineCard({
  item,
  index,
  isExpanded,
  onToggle,
  prefersReducedMotion,
}: TimelineCardProps) {
  const isEven = index % 2 === 0;

  const getIcon = () => {
    switch (item.type) {
      case "work":
        return Briefcase;
      case "education":
        return GraduationCap;
      case "project":
        return Rocket;
      default:
        return Briefcase;
    }
  };

  const Icon = getIcon();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: prefersReducedMotion ? 0 : index * 0.1,
      }}
      viewport={{ once: true, margin: "-50px" }}
      className={`relative flex items-start gap-6 md:gap-0 ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      }`}>
      {/* Point on the line */}
      <motion.div
        className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-4 border-bg z-10 md:-translate-x-1/2 ${
          isExpanded ? "bg-primary" : "bg-surface-2"
        } transition-colors`}
        animate={isExpanded ? { scale: [1, 1.3, 1] } : {}}
        transition={{ duration: 0.3 }}
      />

      {/* Glow when expanded */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          className='absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-primary/30 blur-md -translate-x-1/2 md:-translate-x-1/2 -translate-y-2'
        />
      )}

      {/* Date - Only visible on desktop */}
      <div
        className={`hidden md:flex w-1/2 ${
          isEven ? "justify-end pr-12" : "justify-start pl-12"
        }`}>
        <motion.div
          className='text-right'
          animate={isExpanded ? { x: isEven ? -10 : 10 } : { x: 0 }}>
          <span className='text-3xl font-bold text-gradient-silver'>
            {item.year}
          </span>
          <p className='text-text-muted text-sm'>{item.date}</p>
        </motion.div>
      </div>

      {/* Card */}
      <div
        className={`flex-1 md:w-1/2 pl-10 md:pl-0 ${
          isEven ? "md:pl-12" : "md:pr-12"
        }`}>
        <motion.div
          className={`glass p-6 cursor-pointer transition-all ${
            isExpanded
              ? "border-primary/40 shadow-glow-primary"
              : "hover:border-silver/30"
          }`}
          onClick={onToggle}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          layout>
          {/* Mobile date */}
          <div className='flex items-center gap-2 mb-3 md:hidden'>
            <span className='text-lg font-bold text-primary'>{item.year}</span>
            <span className='text-text-muted text-sm'>• {item.date}</span>
          </div>

          {/* Header */}
          <div className='flex items-start justify-between gap-4'>
            <div className='flex items-start gap-3'>
              <div
                className={`p-2 rounded-lg ${
                  item.type === "education"
                    ? "bg-silver/10 text-silver"
                    : "bg-primary/10 text-primary"
                }`}>
                <Icon size={20} />
              </div>
              <div>
                <h3 className='text-lg font-semibold text-text'>{item.role}</h3>
                <p className='text-text-muted text-sm'>{item.company}</p>
              </div>
            </div>

            <motion.button
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className='p-1 text-text-muted hover:text-text transition-colors'
              aria-label={isExpanded ? "Colapsar" : "Expandir"}>
              <ChevronDown size={20} />
            </motion.button>
          </div>

          {/* Description */}
          <p className='text-text-muted text-sm mt-3'>{item.description}</p>

          {/* Expanded Content */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className='overflow-hidden'>
                <div className='pt-4 mt-4 border-t border-border'>
                  {/* Achievements */}
                  <h4 className='text-sm font-semibold text-silver mb-2'>
                    Logros destacados
                  </h4>
                  <ul className='space-y-2'>
                    {item.achievements.map((achievement, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className='flex items-start gap-2 text-sm text-text-muted'>
                        <span className='text-primary mt-1'>•</span>
                        {achievement}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className='mt-4'>
                    <h4 className='text-sm font-semibold text-silver mb-2'>
                      Tecnologías
                    </h4>
                    <div className='flex flex-wrap gap-2'>
                      {item.technologies.map((tech, i) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.2 + i * 0.05 }}
                          className='px-3 py-1 text-xs font-medium bg-surface-2 text-text-muted rounded-full border border-border'>
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}
