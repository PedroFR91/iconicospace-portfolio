import { motion } from "framer-motion";
import { Heart, Github, Linkedin, Mail } from "lucide-react";
import { footerContent, contactContent } from "../content";

export function Footer() {
  return (
    <footer className='py-12 border-t border-border'>
      <div className='max-w-7xl mx-auto px-6'>
        <div className='flex flex-col md:flex-row items-center justify-between gap-6'>
          {/* Logo & Copyright */}
          <div className='text-center md:text-left'>
            <motion.a
              href='#home'
              className='text-2xl font-bold inline-block mb-2'
              whileHover={{ scale: 1.05 }}>
              <span className='text-primary'>iconic</span>
              <span className='text-silver'>o</span>
              <span className='text-text'>space</span>
            </motion.a>
            <p className='text-text-muted text-sm'>{footerContent.copyright}</p>
          </div>

          {/* Tagline */}
          <div className='flex items-center gap-1 text-text-muted text-sm'>
            {footerContent.tagline}
            <Heart size={14} className='text-primary fill-primary' />
          </div>

          {/* Social Links */}
          <div className='flex items-center gap-4'>
            {contactContent.social.linkedin && (
            <motion.a
              href={contactContent.social.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              className='p-2 text-text-muted hover:text-primary transition-colors'
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label='LinkedIn'>
              <Linkedin size={20} />
            </motion.a>
            )}
            <motion.a
              href={contactContent.social.github}
              target='_blank'
              rel='noopener noreferrer'
              className='p-2 text-text-muted hover:text-primary transition-colors'
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label='GitHub'>
              <Github size={20} />
            </motion.a>
            <motion.a
              href={`mailto:${contactContent.social.email}`}
              className='p-2 text-text-muted hover:text-primary transition-colors'
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label='Email'>
              <Mail size={20} />
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
