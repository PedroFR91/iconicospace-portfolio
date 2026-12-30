import { useEffect } from "react";
import { Cv } from "./components/Cv";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Security } from "./components/Security";
import { Diary } from "./components/Diary";
import { Timeline } from "./components/Timeline";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { WaveDivider } from "./components/WaveDivider";
import { ParticleBackground } from "./components/ParticleBackground";

const isCv = window.location.pathname.replace(/\/$/, "") === "/cv";

export default function App() {
  // Al volver desde /cv a una sección (/#contact), React ya la ha pintado
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  if (isCv) {
    return (
      <div className='relative min-h-screen bg-bg'>
        <Navbar />
        <Cv />
        <Footer />
      </div>
    );
  }

  return (
    <div className='relative min-h-screen bg-bg'>
      <ParticleBackground />
      <Navbar />
      <main>
        <Hero />
        <WaveDivider variant='primary' />
        <Security />
        <WaveDivider variant='silver' flip />
        <Diary />
        <WaveDivider variant='primary' />
        <Projects />
        <WaveDivider variant='silver' flip />
        <Timeline />
        <WaveDivider variant='silver' flip />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
