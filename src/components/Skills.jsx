import { useCallback, useEffect, useRef, useState } from "react";
import {
  BrainCircuit, ChartNoAxesCombined, ChevronLeft, ChevronRight, Code2, Database, Globe,
  LayoutDashboard, Wrench,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

/* Icônes disponibles pour le champ "icon" de chaque groupe (voir content.js) */
const icons = {
  code: Code2,
  database: Database,
  dashboard: LayoutDashboard,
  chart: ChartNoAxesCombined,
  brain: BrainCircuit,
  web: Globe,
  tools: Wrench,
};

/* Une teinte par carte, dans l'ordre (les couleurs sont définies dans index.css : .acc-*) */
const accents = ["blue", "teal", "amber", "coral", "violet", "green", "rose"];

export default function Skills({ t }) {
  const trackRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [bar, setBar] = useState({ left: 0, width: 100 });

  /* Position de défilement : active/désactive les flèches et déplace la barre de progression */
  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const width = max <= 0 ? 100 : (el.clientWidth / el.scrollWidth) * 100;
    const left = max <= 0 ? 0 : (el.scrollLeft / max) * (100 - width);
    setEdge({ start: el.scrollLeft <= 4, end: max <= 0 || el.scrollLeft >= max - 4 });
    setBar({ left, width });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update, t.groups.length]);

  /* Défile d'une carte à la fois */
  const scrollByCard = (direction) => {
    const el = trackRef.current;
    const card = el?.querySelector(".skill-card");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 18;
    el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  };

  const onKey = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); scrollByCard(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); scrollByCard(-1); }
  };

  return (
    <section id="skills" className="section section-tinted">
      <div className="section-container">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <div className="sk-carousel">
          <div
            className="sk-track"
            ref={trackRef}
            role="region"
            aria-roledescription="carousel"
            aria-label={t.title}
            tabIndex={0}
            onKeyDown={onKey}
          >
            {t.groups.map((group, i) => {
              const Icon = icons[group.icon] || Database;
              return (
                <article className={`skill-card acc-${accents[i % accents.length]}`} key={group.title}>
                  <div className="skill-head">
                    <div className="skill-icon"><Icon size={22} strokeWidth={1.8} /></div>
                    <h3>{group.title}</h3>
                  </div>
                  <p>{group.description}</p>
                  <div className="skill-tags">
                    {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="sk-controls">
            <button className="sk-arrow" onClick={() => scrollByCard(-1)} disabled={edge.start} aria-label={t.prev}>
              <ChevronLeft size={22} />
            </button>
            <div className="sk-bar" aria-hidden="true">
              <span className="sk-bar-fill" style={{ left: `${bar.left}%`, width: `${bar.width}%` }} />
            </div>
            <button className="sk-arrow" onClick={() => scrollByCard(1)} disabled={edge.end} aria-label={t.next}>
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}