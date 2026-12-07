import { Languages as LanguagesIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function Languages({ t }) {
  return (
    <section className="section section-languages">
      <div className="section-container">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <div className="language-list">
          {t.items.map(([name, level], i) => <div className="language-card" key={name}>
            <div className="language-icon"><LanguagesIcon size={19} /></div>
            <div><strong>{name}</strong><span>{level}</span></div>
            <span className="language-index">0{i + 1}</span>
          </div>)}
        </div>
      </div>
    </section>
  );
}
