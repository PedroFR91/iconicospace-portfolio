import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Mail, AlertCircle, Eye, EyeOff } from "lucide-react";
import { validateCredentials, setStoredAuth } from "./auth";

interface LoginPageProps {
  onSuccess: () => void;
}

export function LoginPage({ onSuccess }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const isValid = await validateCredentials(email, password);

      if (isValid) {
        setStoredAuth({ isAuthenticated: true, email });
        onSuccess();
      } else {
        setError("Credenciales incorrectas");
      }
    } catch {
      setError("Error al validar credenciales");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-bg flex items-center justify-center p-4'>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className='w-full max-w-md'>
        {/* Logo */}
        <div className='text-center mb-8'>
          <h1 className='text-3xl font-bold mb-2'>
            <span className='text-primary'>iconic</span>
            <span className='text-silver'>o</span>
            <span className='text-text'>space</span>
          </h1>
          <p className='text-text-muted'>Panel de Administración</p>
        </div>

        {/* Login Form */}
        <div className='glass-strong rounded-2xl p-8'>
          <div className='flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-primary/20'>
            <Lock className='w-8 h-8 text-primary' />
          </div>

          <h2 className='text-xl font-bold text-center text-text mb-6'>
            Acceso Restringido
          </h2>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className='flex items-center gap-2 p-3 mb-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400'>
              <AlertCircle size={18} />
              <span className='text-sm'>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className='space-y-4'>
            <div>
              <label className='block text-sm font-medium text-text-muted mb-2'>
                Email
              </label>
              <div className='relative'>
                <Mail
                  size={18}
                  className='absolute left-3 top-1/2 -translate-y-1/2 text-text-muted'
                />
                <input
                  type='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className='w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-lg text-text placeholder-text-muted focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all'
                  placeholder='tu@email.com'
                  required
                />
              </div>
            </div>

            <div>
              <label className='block text-sm font-medium text-text-muted mb-2'>
                Contraseña
              </label>
              <div className='relative'>
                <Lock
                  size={18}
                  className='absolute left-3 top-1/2 -translate-y-1/2 text-text-muted'
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className='w-full pl-10 pr-12 py-3 bg-surface border border-border rounded-lg text-text placeholder-text-muted focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all'
                  placeholder='••••••••'
                  required
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text transition-colors'>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <motion.button
              type='submit'
              disabled={isLoading}
              className='w-full py-3 bg-primary text-bg font-semibold rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}>
              {isLoading ? (
                <span className='flex items-center justify-center gap-2'>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className='w-5 h-5 border-2 border-bg border-t-transparent rounded-full'
                  />
                  Verificando...
                </span>
              ) : (
                "Acceder"
              )}
            </motion.button>
          </form>

          <p className='text-center text-text-muted text-xs mt-6'>
            Este panel es de uso exclusivo del administrador.
          </p>
        </div>

        {/* Back to site link */}
        <div className='text-center mt-6'>
          <a
            href='/'
            className='text-text-muted hover:text-primary transition-colors text-sm'>
            ← Volver al sitio
          </a>
        </div>
      </motion.div>
    </div>
  );
}
