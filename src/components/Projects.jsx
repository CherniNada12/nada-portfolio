import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity, BrainCircuit, ChartNoAxesCombined, ChevronLeft, ChevronRight, Database, ExternalLink, Eye,
  FileSearch, GraduationCap, HeartPulse, Layers, LayoutDashboard, MessageCircle, Network,
  Route, ScanSearch, Tag, X,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

/* Icônes disponibles pour le champ "icon" de chaque projet (voir data/projects.js) */
const icons = {
  chart: ChartNoAxesCombined,
  message: MessageCircle,
  scan: ScanSearch,
  dashboard: LayoutDashboard,
  brain: BrainCircuit,
  database: Database,
  network: Network,
  filesearch: FileSearch,
  route: Route,
  heart: HeartPulse,
};

/* Projets par page : 3 sur ordinateur, 2 sur tablette, 1 sur mobile */
function usePerPage() {
  const get = () => (window.innerWidth <= 760 ? 1 : window.innerWidth <= 1100 ? 2 : 3);
  const [perPage, setPerPage] = useState(get);
  useEffect(() => {
    const onResize = () => setPerPage(get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return perPage;
}

const slide = {
  enter: (dir) => ({ opacity: 0, x: dir * 48 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir * -48 }),
};

export default function Projects({ t }) {
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const [openIndex, setOpenIndex] = useState(null); // index dans la liste filtrée
  const bodyRef = useRef(null);
  const perPage = usePerPage();

  /* Liste filtrée + compteurs par domaine */
  const list = useMemo(
    () => (filter === "all" ? t.items : t.items.filter((p) => p.domain === filter)),
    [t.items, filter]
  );
  const counts = useMemo(() => {
    const c = { all: t.items.length };
    t.items.forEach((p) => { c[p.domain] = (c[p.domain] || 0) + 1; });
    return c;
  }, [t.items]);
  const domainLabel = (key) => t.filters.find((f) => f.key === key)?.label || "";

  /* Pagination */
  const total = list.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const current = Math.min(page, pages - 1);
  const start = current * perPage;
  const visible = list.slice(start, start + perPage);

  const go = (p) => {
    const next = Math.min(Math.max(p, 0), pages - 1);
    if (next === current) return;
    setDir(next > current ? 1 : -1);
    setPage(next);
  };

  const changeFilter = (key) => {
    if (key === filter) return;
    setFilter(key);
    setPage(0);
    setDir(1);
  };

  /* Navigation au clavier sur le carrousel */
  const onCarouselKey = (e) => {
    if (e.key === "ArrowRight") go(current + 1);
    if (e.key === "ArrowLeft") go(current - 1);
  };

  /* Fenêtre de détails */
  const selected = openIndex !== null ? list[openIndex] : null;
  const closeModal = () => {
    if (openIndex !== null) {
      setDir(1);
      setPage(Math.floor(openIndex / perPage)); // le carrousel suit le dernier projet consulté
    }
    setOpenIndex(null);
  };
  const step = (d) => setOpenIndex((i) => (i === null ? i : Math.min(Math.max(i + d, 0), list.length - 1)));

  /* Échap pour fermer, flèches pour changer de projet, blocage du scroll de la page */
  const isOpen = openIndex !== null;
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, openIndex, perPage, list.length]);

  /* Retour en haut du contenu quand on change de projet dans la fenêtre */
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [openIndex]);

  const modalDate = (p) => p.period || "";

  return (
    <section id="projects" className="section section-projects">
      <div className="section-container">
        <SectionHeading title={t.title} subtitle={t.subtitle} />

        {/* Filtres par domaine */}
        <div className="pj-filters" role="tablist" aria-label={t.filtersLabel}>
          {t.filters.map((f) => (
            <button
              key={f.key}
              role="tab"
              aria-selected={filter === f.key}
              className={`pj-filter${filter === f.key ? " active" : ""}`}
              onClick={() => changeFilter(f.key)}
            >
              {f.label}
              <span className="pj-filter-count">{counts[f.key] || 0}</span>
            </button>
          ))}
        </div>

        {/* Carrousel */}
        <div
          className="pj-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label={t.title}
          tabIndex={0}
          onKeyDown={onCarouselKey}
        >
          <div className="pj-viewport">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.div
                key={`${filter}-${current}-${perPage}`}
                className="pj-grid"
                style={{ gridTemplateColumns: `repeat(${perPage}, minmax(0, 1fr))`, touchAction: "pan-y" }}
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25, ease: "easeOut" }}
                drag={pages > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(current + 1);
                  else if (info.offset.x > 70) go(current - 1);
                }}
              >
                {visible.map((project, i) => {
                  const Icon = icons[project.icon] || Activity;
                  const extra = project.technologies.length - 3;
                  return (
                    <article className="pj-card" key={project.id}>
                      <div className="pj-top">
                        <span className="pj-icon"><Icon size={22} strokeWidth={1.7} /></span>
                        <span className="pj-domain">{domainLabel(project.domain)}</span>
                      </div>

                      <span className="pj-category">{project.category}</span>
                      <h3>{project.title}</h3>
                      <p className="pj-desc">{project.short}</p>

                      <div className="pj-tags">
                        {project.technologies.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
                        {extra > 0 && <span className="pj-tag-more">+{extra}</span>}
                      </div>

                      <div className="pj-footer">
                        <span className="pj-period">{[project.school, project.period].filter(Boolean).join(" · ")}</span>
                        <button className="xp-button" onClick={() => setOpenIndex(start + i)}>
                          {t.viewDetails}
                          <Eye size={14} />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {pages > 1 && (
            <div className="pj-controls">
              <button className="pj-arrow" onClick={() => go(current - 1)} disabled={current === 0} aria-label={t.prev}>
                <ChevronLeft size={22} />
              </button>

              <div className="pj-center">
                <div className="pj-dots">
                  {Array.from({ length: pages }).map((_, i) => (
                    <button
                      key={i}
                      className={`pj-dot${i === current ? " active" : ""}`}
                      onClick={() => go(i)}
                      aria-label={`Page ${i + 1}`}
                      aria-current={i === current}
                    />
                  ))}
                </div>
                <span className="pj-count">
                  {start + 1}–{Math.min(start + perPage, total)} {t.of} {total}
                </span>
              </div>

              <button className="pj-arrow" onClick={() => go(current + 1)} disabled={current === pages - 1} aria-label={t.next}>
                <ChevronRight size={22} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Fenêtre de détails : même design que les expériences */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="xp-modal"
              role="dialog"
              aria-modal="true"
              aria-label={selected.heading || selected.title}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <header className="xp-modal-head">
                <div className="xp-modal-top">
                  <span className="xp-modal-type">{selected.category}</span>
                  <div className="xp-modal-side">
                    {modalDate(selected) && <span className="xp-modal-date">{modalDate(selected)}</span>}
                    <button className="xp-modal-close" onClick={closeModal} aria-label={t.close}>
                      <X size={18} />
                    </button>
                  </div>
                </div>

                <h3>{selected.heading || selected.title}</h3>
                <div className="xp-modal-meta">
                  <span className="xp-modal-company"><GraduationCap size={14} /> {selected.school}</span>
                  <span><Layers size={14} /> {selected.field}</span>
                  {selected.kind && <span><Tag size={14} /> {selected.kind}</span>}
                </div>
              </header>

              <div className="xp-modal-body" ref={bodyRef}>
                <section className="xp-block xp-block-intro">
                  <p className="xp-modal-summary">{selected.description}</p>
                </section>

                <section className="xp-block">
                  <h4>{t.objectives}</h4>
                  <ul className="xp-list">
                    {selected.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </section>

                {selected.flow?.length > 0 && (
                  <section className="xp-block">
                    <h4>{t.architecture}</h4>
                    <ol className="pj-flow">
                      {selected.flow.map((s, i) => <li key={i}>{s}</li>)}
                    </ol>
                  </section>
                )}

                <section className="xp-block">
                  <h4>{t.technologies}</h4>
                  <div className="xp-tags xp-tags-modal">
                    {selected.technologies.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </section>

                {selected.github && (
                  <section className="xp-block">
                    <a
                      className="xp-button pj-github"
                      href={selected.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.github}
                      <ExternalLink size={14} />
                    </a>
                  </section>
                )}
              </div>

              {/* Navigation entre les projets */}
              <footer className="xp-modal-foot">
                <button className="xp-button" onClick={() => step(-1)} disabled={openIndex === 0} aria-label={t.prevProject}>
                  <ChevronLeft size={16} />
                  <span className="pj-nav-label">{t.prevProject}</span>
                </button>
                <span className="xp-modal-count">{openIndex + 1} / {list.length}</span>
                <button className="xp-button" onClick={() => step(1)} disabled={openIndex === list.length - 1} aria-label={t.nextProject}>
                  <span className="pj-nav-label">{t.nextProject}</span>
                  <ChevronRight size={16} />
                </button>
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}