import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems } from "../content";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(
    window.location.pathname.startsWith("/cv") ? "cv" : "home"
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = navItems.map((item) => item.id);
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith("/")) {
      window.location.assign(href);
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.assign(`/${href}`);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "glass-strong py-3" : "py-5"
        }`}>
        <div className='max-w-7xl mx-auto px-6 flex items-center justify-between'>
          {/* Logo */}
          <motion.a
            href='#home'
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className='text-xl font-bold'
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}>
            <span className='text-primary'>iconic</span>
            <span className='text-silver'>o</span>
            <span className='text-text'>space</span>
          </motion.a>

          {/* Desktop Navigation */}
          <ul className='hidden md:flex items-center gap-8'>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`relative py-2 text-sm font-medium transition-colors hover:text-primary ${
                    activeSection === item.id
                      ? "text-primary"
                      : "text-text-muted"
                  }`}>
                  {item.label}
                  {activeSection === item.id && (
                    <motion.span
                      layoutId='activeNav'
                      className='absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full'
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <motion.a
            href='#contact'
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className='hidden md:block px-5 py-2 bg-primary text-bg font-medium rounded-full text-sm hover:bg-primary-hover transition-colors'
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}>
            Hablemos
          </motion.a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className='md:hidden p-2 text-text-muted hover:text-text transition-colors'
            aria-label='Toggle menu'>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className='fixed inset-x-0 top-16 z-40 md:hidden glass-strong mx-4 rounded-xl overflow-hidden'>
            <ul className='py-4'>
              {navItems.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`block px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-2 ${
                      activeSection === item.id
                        ? "text-primary"
                        : "text-text-muted"
                    }`}>
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navItems.length * 0.1 }}
                className='px-4 pt-2'>
                <a
                  href='#contact'
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("#contact");
                  }}
                  className='block w-full px-5 py-3 bg-primary text-bg font-medium rounded-full text-sm text-center hover:bg-primary-hover transition-colors'>
                  Hablemos
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
