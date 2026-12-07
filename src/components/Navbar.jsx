import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";

/* ============================================================
   STYLE DE LA BARRE : change uniquement cette ligne pour tester
     "pill"    → B : barre flottante arrondie
     "classic" → C : ta version 1 (pleine largeur, bleu pâle)
     "white"   → D : pleine largeur blanche
   ============================================================ */
const NAV_STYLE = "pill";

export default function Navbar({ nav, lang, setLang }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // « Contact » est déjà couvert par le bouton « Me contacter » : on évite le doublon
  const items = nav.filter(([id]) => id !== "contact");

  // Barre de progression de lecture
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  // Lien actif : la section affichée au milieu de l'écran (Contact compris)
  useEffect(() => {
    const els = nav.map(([id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [nav]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header nav-style-${NAV_STYLE}`}>
      <motion.div className="scroll-progress" style={{ scaleX }} />

      <nav className="nav-shell">
        <a className="brand" href="#home" onClick={close}>
          Nada Cherni<span>.</span>
        </a>

        <div className={`nav-links ${open ? "nav-links-open" : ""}`}>
          {items.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "true" : undefined}
              onClick={close}
            >
              {label}
            </a>
          ))}
          <a
            className={`nav-contact ${active === "contact" ? "active" : ""}`}
            href="#contact"
            aria-current={active === "contact" ? "true" : undefined}
            onClick={close}
          >
            {lang === "fr" ? "Me contacter" : "Contact me"}
          </a>
        </div>

        <div className="nav-actions">
          <div className="lang-switch" role="group" aria-label="Langue / Language">
            <button className={lang === "fr" ? "active" : ""} aria-pressed={lang === "fr"} onClick={() => setLang("fr")}>
              FR
            </button>
            <button className={lang === "en" ? "active" : ""} aria-pressed={lang === "en"} onClick={() => setLang("en")}>
              EN
            </button>
          </div>

          <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
}