import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, X, Eye, Briefcase } from "lucide-react";

import SectionHeading from "./SectionHeading";

export default function Experience({ t }) {
  const [selected, setSelected] = useState(null);

  // Échap pour fermer + blocage du scroll de la page
  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [selected]);

  const viewLabel = t.detailsLabel || "Voir les détails";
  const projectLabel = t.projectLabel || "Projet réalisé";
  const missionsLabel = t.missionsLabel || "Missions et réalisations";
  const resultsLabel = t.resultsLabel || "Résultats";

  // Modale : « Février — Août 2026 · 6 mois »
  const modalDate = (item) => [item.period, item.duration].filter(Boolean).join(" · ");

  return (
    <section id="experience" className="section">
      <div className="section-container">
        <SectionHeading title={t.title} subtitle={t.subtitle} />

        <ol className="xp-timeline">
          {t.items.map((item, i) => (
            <motion.li
              className="xp-item"
              key={item.company + item.period}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              {/* Colonne de gauche : période, durée, type de stage (desktop) */}
              <div className="xp-date">
                <span className="xp-date-period">{item.period}</span>
                <span className="xp-date-sub">{item.duration}</span>
                <span className="xp-date-sub">{item.type}</span>
              </div>

              <span className="xp-dot" aria-hidden="true" />

              <article className="xp-card">
                {/* Dates (mobile) */}
                <div className="xp-card-date">
                  <span>{item.period}</span>
                  <span>{item.duration}</span>
                  <span>{item.type}</span>
                </div>

                {/* 1. Titre du poste */}
                <h3 className="xp-role">{item.role}</h3>

                {/* 2. Société et lieu */}
                <p className="xp-company xp-company-top">
                  <Briefcase size={14} aria-hidden="true" />
                  <strong>{item.company}</strong>
                  <em>
                    <MapPin size={12} aria-hidden="true" />
                    {item.location}
                  </em>
                </p>

                {/* 3. Projet réalisé : séparation + libellé + titre + bouton */}
                <div className="xp-project">
                  <span className="xp-project-label">{projectLabel}</span>
                  <div className="xp-row">
                    <p className="xp-summary">{item.cardSummary || item.summary}</p>

                    <button className="xp-button" onClick={() => setSelected(item)}>
                      {viewLabel}
                      <Eye size={14} />
                    </button>
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="xp-modal"
              role="dialog"
              aria-modal="true"
              aria-label={selected.role}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <header className="xp-modal-head">
                {/* Ligne du haut : type de stage, date + durée, bouton de fermeture */}
                <div className="xp-modal-top">
                  <span className="xp-modal-type">{selected.type}</span>
                  <div className="xp-modal-side">
                    <span className="xp-modal-date">{modalDate(selected)}</span>
                    <button
                      className="xp-modal-close"
                      onClick={() => setSelected(null)}
                      aria-label={t.closeLabel || "Fermer"}
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>

                {/* Titre sur toute la largeur, puis société et lieu */}
                <h3>{selected.role}</h3>
                <div className="xp-modal-meta">
                  <span className="xp-modal-company"><Briefcase size={14} /> {selected.company}</span>
                  <span><MapPin size={14} /> {selected.location}</span>
                </div>
              </header>

              <div className="xp-modal-body">
                <section className="xp-block xp-block-intro">
                  <p className="xp-modal-summary">{selected.summary}</p>
                </section>

                <section className="xp-block">
                  <h4>{missionsLabel}</h4>
                  <ul className="xp-list">
                    {selected.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </section>

                {selected.results?.length > 0 && (
                  <section className="xp-block">
                    <h4>{selected.resultsLabel || resultsLabel}</h4>
                    <ul className="xp-results">
                      {selected.results.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* Environnement technique : toutes les technologies à la suite */}
                <section className="xp-block">
                  <h4>{t.techLabel}</h4>
                  <div className="xp-tags xp-tags-modal">
                    {selected.technologies.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </section>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}