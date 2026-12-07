import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Database } from "lucide-react";
import {
  SiPython, SiPandas, SiScikitlearn, SiTensorflow, SiOpencv,
  SiMysql, SiPostgresql, SiFlask, SiFastapi, SiLaravel, SiJavascript,
  SiGit, SiGithub, SiDocker,
} from "react-icons/si";
import { DiMsqlServer, DiVisualstudio } from "react-icons/di";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";

/* Pictogramme Power BI aux couleurs de la marque */
function PowerBiIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="12" width="5" height="9" rx="1.5" fill="#E8A700" />
      <rect x="9.5" y="7" width="5" height="14" rx="1.5" fill="#F2C811" />
      <rect x="16" y="2" width="5" height="19" rx="1.5" fill="#F2C811" />
    </svg>
  );
}

/* Ordre : Data & BI, puis IA, puis développement et outils */
const techs = [
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "SQL", icon: Database, color: "#1D4ED8" },
  { name: "Power BI", icon: PowerBiIcon },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Pandas", icon: SiPandas, color: "#150458" },
  { name: "Excel", icon: PiMicrosoftExcelLogoFill, color: "#217346" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "SQL Server", icon: DiMsqlServer, color: "#CC2927" },
  { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
  { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
  { name: "OpenCV", icon: SiOpencv, color: "#5C3EE8" },
  { name: "FastAPI", icon: SiFastapi, color: "#009688" },
  { name: "Flask", icon: SiFlask, color: "#000000" },
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
  { name: "JavaScript", icon: SiJavascript, color: "#D4B106" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#181717" },
  { name: "Visual Studio", icon: DiVisualstudio, color: "#5C2D91" },
];

const SPEED = 40; // pixels par seconde

export default function TechStrip({ t }) {
  const viewport = useRef(null);
  const paused = useRef(false);
  const manualUntil = useRef(0);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf;
    let last = performance.now();
    let pos = el.scrollLeft;

    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      const half = el.scrollWidth / 2;

      if (now < manualUntil.current) {
        pos = el.scrollLeft;
      } else {
        if (Math.abs(el.scrollLeft - pos) > 3) pos = el.scrollLeft;
        if (!paused.current) pos += SPEED * dt;
        if (pos >= half) pos -= half;
        if (pos < 0) pos += half;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const go = (dir) => {
    const el = viewport.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    const step = Math.min(360, el.clientWidth * 0.8);
    if (dir < 0 && el.scrollLeft < step + 10) el.scrollLeft += half;
    manualUntil.current = performance.now() + 800;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const pause = () => { paused.current = true; };
  const resume = () => { paused.current = false; };

  return (
    <section className="tech-strip" aria-label={t.label}>
      <div className="tech-shell">
        <button className="tech-arrow" onClick={() => go(-1)} aria-label={t.prev}>
          <ChevronLeft size={20} />
        </button>

        <div
          className="tech-viewport"
          ref={viewport}
          tabIndex={0}
          onMouseEnter={pause}
          onMouseLeave={resume}
          onFocus={pause}
          onBlur={resume}
          onTouchStart={pause}
          onTouchEnd={() => setTimeout(resume, 2000)}
        >
          <ul className="tech-track">
            {[...techs, ...techs].map((tech, i) => {
              const Icon = tech.icon;
              return (
                <li className="tech-item" key={`${tech.name}-${i}`} aria-hidden={i >= techs.length}>
                  <Icon size={28} color={tech.color} />
                  <span>{tech.name}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <button className="tech-arrow" onClick={() => go(1)} aria-label={t.next}>
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}