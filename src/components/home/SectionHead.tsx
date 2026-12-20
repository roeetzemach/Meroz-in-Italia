type Props = { num: string; eyebrow: string; title: string; id: string; intro?: string; align?: 'center' | 'start'; tone?: 'light' | 'dark' };

// Numbered eyebrow ("01 / ...") above a heavy headline, as in the approved mockup.
export default function SectionHead({ num, eyebrow, title, id, intro, align = 'center', tone = 'light' }: Props) {
  return (
    <div className={`section-head section-head-${align} section-head-${tone}`}>
      <p className="eyebrow"><bdi>{num}</bdi> / {eyebrow}</p>
      <h2 id={id} className="section-title">{title}</h2>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </div>
  );
}
