import { CalendarDays, Info } from "lucide-react";
import { diaryContent } from "../content";

export function Diary() {
  const { title, intro, entries } = diaryContent;
  return (
    <section id='diary' className='py-24 relative'>
      <div className='max-w-4xl mx-auto px-6'>
        <div className='text-center mb-14'>
          <h2 className='text-4xl sm:text-5xl font-bold mb-4 text-gradient-primary'>{title}</h2>
          <p className='text-text-muted text-lg max-w-2xl mx-auto'>{intro}</p>
        </div>

        <ol className='space-y-6'>
          {entries.map((entry) => (
            <li key={entry.id}>
              <article className='glass p-6 sm:p-8 rounded-2xl'>
                <div className='flex items-center gap-2 text-sm text-text-muted mb-3'>
                  <CalendarDays size={16} className='text-primary shrink-0' aria-hidden='true' />
                  <time>{entry.date}</time>
                </div>

                <h3 className='text-xl sm:text-2xl font-bold text-text mb-3'>{entry.title}</h3>

                <ul className='flex flex-wrap gap-2 mb-5'>
                  {entry.tools.map((tool) => (
                    <li
                      key={tool}
                      className='text-xs font-semibold text-primary border border-primary/30 rounded-full px-3 py-1'
                    >
                      {tool}
                    </li>
                  ))}
                </ul>

                <div className='space-y-3 text-text-muted'>
                  {entry.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                {entry.note && (
                  <p className='flex gap-2 text-sm text-text-muted mt-5 pt-4 border-t border-white/10'>
                    <Info size={16} className='text-primary shrink-0 mt-0.5' aria-hidden='true' />
                    <span>{entry.note}</span>
                  </p>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
