import { getTranslations } from 'next-intl/server';
import SectionHead from './SectionHead';

export default async function HowItWorks() {
  const t = await getTranslations('home.how');
  const steps = t.raw('steps') as { title: string; text: string }[];
  return (
    <section id="how" className="band band-cream" aria-labelledby="how-title">
      <div className="container stack">
        <SectionHead num="03" eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} id="how-title" />
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="card step">
              <span className="step-num" aria-hidden="true">{i + 1}</span>
              <div>
                <h3 className="step-title">{s.title}</h3>
                <p className="card-text">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
