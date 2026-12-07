import { motion } from "framer-motion";
import { Building2, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";

/* Même structure que Experience.jsx : date à gauche, point sur la ligne, carte à droite.
   Le lieu est placé en bas de la carte, sur une ligne séparée. */
export default function Education({ t }) {
  return (
    <section id="education" className="section section-tinted">
      <div className="section-container">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <ol className="xp-timeline">
          {t.items.map((item, i) => {
            const featured = i === 0; // diplôme le plus récent mis en avant

            return (
              <motion.li
                className="xp-item"
                key={item.period + item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                {/* Colonne de gauche : période + type de diplôme (desktop) */}
                <div className="xp-date">
                  <span className="xp-date-period">{item.period}</span>
                  <span className="xp-date-sub">{item.type}</span>
                </div>

                <span
                  className={`xp-dot${featured ? " xp-dot-featured" : ""}`}
                  aria-hidden="true"
                />

                <article
                  className={`xp-card xp-card-edu${featured ? " xp-card-featured" : ""}`}
                >
                  {/* Dates (mobile) */}
                  <div className="xp-card-date">
                    <span>{item.period}</span>
                    <span>{item.type}</span>
                  </div>

                  <h3>{item.title}</h3>

                  <p className="xp-company">
                    <Building2 size={14} aria-hidden="true" />
                    <strong>{item.place}</strong>
                  </p>

                  {/* Bas de carte : lieu (et badge éventuel) */}
                  <div className="xp-bottom">
                    <span className="xp-edu-location">
                      <MapPin size={13} aria-hidden="true" />
                      {item.location}
                    </span>
                    {item.badge && <span className="edu-badge">{item.badge}</span>}
                  </div>
                </article>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}