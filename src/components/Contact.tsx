import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Linkedin,
  Github,
  Mail,
  CheckCircle,
  AlertCircle,
  LucideIcon,
} from "lucide-react";
import { useContent } from "../context/ContentContext";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const { content } = useContent();
  const contactContent = content.contact;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(
          data as unknown as Record<string, string>
        ).toString(),
      });

      if (response.ok) {
        setFormStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setFormStatus("idle"), 5000);
      } else {
        setFormStatus("error");
        setTimeout(() => setFormStatus("idle"), 5000);
      }
    } catch {
      setFormStatus("error");
      setTimeout(() => setFormStatus("idle"), 5000);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id='contact' className='py-24 relative'>
      <div className='max-w-5xl mx-auto px-6'>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className='text-center mb-16'>
          <h2 className='text-4xl sm:text-5xl font-bold mb-4'>
            {contactContent.title}
          </h2>
          <p className='text-3xl sm:text-4xl font-bold text-gradient-primary mb-4'>
            {contactContent.subtitle}
          </p>
          <p className='text-text-muted text-lg max-w-2xl mx-auto'>
            {contactContent.description}
          </p>
        </motion.div>

        <div className='grid lg:grid-cols-2 gap-12 items-start'>
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}>
            <form
              name='contact'
              method='POST'
              data-netlify='true'
              data-netlify-honeypot='bot-field'
              onSubmit={handleSubmit}
              className='glass p-8 rounded-2xl space-y-6'>
              {/* Netlify form hidden inputs */}
              <input type='hidden' name='form-name' value='contact' />
              <div hidden>
                <label>
                  Don't fill this out: <input name='bot-field' />
                </label>
              </div>

              {/* Name */}
              <div>
                <label
                  htmlFor='name'
                  className='block text-sm font-medium text-text mb-2'>
                  Nombre
                </label>
                <input
                  type='text'
                  id='name'
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder={contactContent.form.namePlaceholder}
                  className='w-full px-4 py-3 bg-surface-2 border border-border rounded-xl text-text placeholder-text-muted/50 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all'
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor='email'
                  className='block text-sm font-medium text-text mb-2'>
                  Email
                </label>
                <input
                  type='email'
                  id='email'
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder={contactContent.form.emailPlaceholder}
                  className='w-full px-4 py-3 bg-surface-2 border border-border rounded-xl text-text placeholder-text-muted/50 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all'
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor='message'
                  className='block text-sm font-medium text-text mb-2'>
                  Mensaje
                </label>
                <textarea
                  id='message'
                  name='message'
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder={contactContent.form.messagePlaceholder}
                  className='w-full px-4 py-3 bg-surface-2 border border-border rounded-xl text-text placeholder-text-muted/50 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none'
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type='submit'
                disabled={formStatus === "submitting"}
                className='w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-bg font-semibold rounded-xl hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}>
                {formStatus === "submitting" ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className='w-5 h-5 border-2 border-bg border-t-transparent rounded-full'
                    />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    {contactContent.form.submitText}
                  </>
                )}
              </motion.button>

              {/* Status Messages */}
              {formStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className='flex items-center gap-2 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400'>
                  <CheckCircle size={20} />
                  {contactContent.form.successMessage}
                </motion.div>
              )}

              {formStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className='flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400'>
                  <AlertCircle size={20} />
                  {contactContent.form.errorMessage}
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className='space-y-8'>
            {/* Social Links */}
            <div>
              <h3 className='text-xl font-semibold text-text mb-6'>
                Conecta conmigo
              </h3>
              <div className='space-y-4'>
                <SocialLink
                  href={contactContent.social.linkedin}
                  icon={Linkedin}
                  label='LinkedIn'
                  description='Conectemos profesionalmente'
                />
                <SocialLink
                  href={contactContent.social.github}
                  icon={Github}
                  label='GitHub'
                  description='Revisa mi código'
                />
                <SocialLink
                  href={`mailto:${contactContent.social.email}`}
                  icon={Mail}
                  label='Email'
                  description={contactContent.social.email}
                />
              </div>
            </div>

            {/* Direct Email CTA */}
            <div className='glass p-6 rounded-2xl'>
              <p className='text-text-muted mb-3'>{contactContent.cta}</p>
              <a
                href={`mailto:${contactContent.social.email}`}
                className='text-lg font-semibold text-gradient-primary hover:underline'>
                {contactContent.social.email}
              </a>
            </div>

            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
              className='inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full'>
              <span className='relative flex h-3 w-3'>
                <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75'></span>
                <span className='relative inline-flex rounded-full h-3 w-3 bg-green-500'></span>
              </span>
              <span className='text-sm font-medium text-green-400'>
                Disponible para proyectos
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface SocialLinkProps {
  href: string;
  icon: LucideIcon;
  label: string;
  description: string;
}

function SocialLink({ href, icon: Icon, label, description }: SocialLinkProps) {
  return (
    <motion.a
      href={href}
      target='_blank'
      rel='noopener noreferrer'
      className='flex items-center gap-4 p-4 glass rounded-xl hover:border-primary/30 transition-all group'
      whileHover={{ x: 5 }}>
      <div className='p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-bg transition-colors'>
        <Icon size={24} />
      </div>
      <div>
        <h4 className='font-semibold text-text group-hover:text-primary transition-colors'>
          {label}
        </h4>
        <p className='text-sm text-text-muted'>{description}</p>
      </div>
    </motion.a>
  );
}
