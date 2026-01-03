import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Timeline } from "./components/Timeline";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { WaveDivider } from "./components/WaveDivider";
import { ParticleBackground } from "./components/ParticleBackground";
import { LoginPage } from "./admin/LoginPage";
import { AdminPanel } from "./admin/AdminPanel";
import { getStoredAuth } from "./admin/auth";
import { ContentProvider } from "./context/ContentContext";

// Componente principal del portfolio público
function PortfolioPage() {
  return (
    <div className='relative min-h-screen bg-bg'>
      <ParticleBackground />
      <Navbar />

      <main>
        <Hero />

        <WaveDivider variant='primary' />

        <Timeline />

        <WaveDivider variant='silver' flip />

        <Projects />

        <WaveDivider variant='primary' />

        <Contact />
      </main>

      <Footer />
    </div>
  );
}

// Componente protegido del admin
function AdminRoute() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const auth = getStoredAuth();
    // Verificación estricta: debe ser exactamente true
    setIsAuthenticated(auth.isAuthenticated === true && !!auth.email);
  }, []);

  // Mientras se verifica la autenticación
  if (isAuthenticated === null) {
    return (
      <div className='min-h-screen bg-bg flex items-center justify-center'>
        <div className='animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full' />
      </div>
    );
  }

  // Si no está autenticado, mostrar login
  if (!isAuthenticated) {
    return <LoginPage onSuccess={() => setIsAuthenticated(true)} />;
  }

  // Si está autenticado, mostrar admin panel
  return <AdminPanel onLogout={() => setIsAuthenticated(false)} />;
}

function App() {
  return (
    <ContentProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<PortfolioPage />} />
          <Route path='/admin' element={<AdminRoute />} />
          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
      </BrowserRouter>
    </ContentProvider>
  );
}

export default App;
