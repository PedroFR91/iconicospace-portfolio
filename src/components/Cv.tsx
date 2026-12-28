import { useEffect } from "react";
import { Download } from "lucide-react";
import { cv } from "../cv";
import "./Cv.css";

export function Cv() {
  useEffect(() => {
    document.title = "CV · Pedro Fernández | iconicospace";
  }, []);

  return (
    <main className='cv-page'>
      <div className='cv-bar'>
        <p className='text-2xl font-bold text-text'>Currículum</p>
        <a
          href={cv.pdf}
          download
          className='flex items-center gap-2 px-5 py-3 bg-primary text-bg font-medium rounded-full text-sm hover:bg-primary-hover transition-colors'>
          <Download size={16} /> Descargar PDF
        </a>
      </div>

      <article className='cv'>
        <header>
          <h1>{cv.name}</h1>
          <p className='cv-title'>{cv.title}</p>
          <p className='cv-contact'>
            {cv.location} · <span data-cv='contacto'>{cv.email}</span>
          </p>
        </header>

        <div className='cv-body'>
          <p>{cv.profile}</p>
          <ul className='cv-high'>
            {cv.highlights.map((h) => (
              <li key={h.value}><strong>{h.value}</strong> {h.label}</li>
            ))}
          </ul>

          <h2>Experiencia</h2>
          {cv.jobs.map((job) => (
            <div key={job.company} className='cv-job'>
              <h3>{job.role}</h3>
              <span className='cv-meta'>{job.company} · {job.dates}</span>
              <ul>
                {job.points.map(([label, text]) => (
                  <li key={text}>{label && <b>{label}: </b>}{text}</li>
                ))}
              </ul>
            </div>
          ))}

          <h2>Competencias</h2>
          <ul className='cv-list'>
            {cv.skills.map(([k, v]) => <li key={k}><b>{k}: </b>{v}</li>)}
          </ul>

          <h2>Formación</h2>
          <ul className='cv-list'>
            {cv.education.map(([k, v]) => <li key={k}><b>{k}</b> · {v}</li>)}
          </ul>

          <h2>Idiomas</h2>
          <p>{cv.languages}</p>
        </div>
      </article>
    </main>
  );
}
