import { Search, FlaskConical, Wrench, MessageSquare, ShieldCheck } from "lucide-react";
import { securityContent } from "../content";

const icons = [Search, FlaskConical, Wrench, MessageSquare];

export function Security() {
  const { title, intro, method, controls, cases } = securityContent;
  return (
    <section id='security' className='py-24 relative'>
      <div className='max-w-6xl mx-auto px-6'>
        <div className='text-center mb-14'>
          <h2 className='text-4xl sm:text-5xl font-bold mb-4 text-gradient-primary'>{title}</h2>
          <p className='text-text-muted text-lg max-w-2xl mx-auto'>{intro}</p>
        </div>

        <ol className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14'>
          {method.map((step, i) => {
            const Icon = icons[i];
            return (
              <li key={step.title} className='glass p-6 rounded-xl'>
                <Icon size={24} className='text-primary mb-4' aria-hidden='true' />
                <h3 className='font-bold text-text mb-2'>{step.title}</h3>
                <p className='text-sm text-text-muted'>{step.text}</p>
              </li>
            );
          })}
        </ol>

        {cases.length > 0 && (
          <div className='grid md:grid-cols-2 gap-6 mb-14'>
            {cases.map((c) => (
              <article key={c.title} className='glass p-6 rounded-xl'>
                <h3 className='text-xl font-bold text-text mb-2'>{c.title}</h3>
                <p className='text-text-muted mb-4'>{c.summary}</p>
                <a href={c.href} target='_blank' rel='noopener noreferrer' className='text-primary font-semibold hover:underline'>
                  {c.linkText}
                </a>
              </article>
            ))}
          </div>
        )}

        <div className='glass p-8 rounded-2xl'>
          <h3 className='text-2xl font-bold text-text mb-2'>{controls.title}</h3>
          <p className='text-sm text-text-muted mb-6'>{controls.note}</p>
          <ul className='grid md:grid-cols-2 gap-4'>
            {controls.items.map((item) => (
              <li key={item} className='flex gap-3 text-text'>
                <ShieldCheck size={20} className='text-primary shrink-0 mt-0.5' aria-hidden='true' />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
