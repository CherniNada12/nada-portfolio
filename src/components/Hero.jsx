
import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import TypedRole from "./TypedRole";

const LINKEDIN_URL = "https://www.linkedin.com/in/cherni-nada-281820213/";
const GITHUB_URL = "https://github.com/CherniNada12";

export default function Hero({ t }) {
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {t.badge && (
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              {t.badge}
            </div>
          )}

          <h1 className="hero-title">
            <span>{t.greeting}</span>{" "}
            <em>{t.name}</em>
          </h1>

          <h2 className="hero-role">
            <TypedRole roles={t.roles} />
          </h2>

          <p className="hero-description">
            {t.description}
          </p>

          <div className="hero-socials">
            <a
              className="social-btn linkedin"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={20} />
            </a>

            <a
              className="social-btn github"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={22} />
            </a>
          </div>

          {/* Action principale : téléchargement du CV */}
          <div className="hero-buttons">
            <a
              href="/CV-Nada-Cherni.pdf"
              className="button button-primary"
              download="CV-Nada-Cherni.pdf"
            >
              <Download size={17} />
              {t.ctaCv}
            </a>

            <a
              href="#projects"
              className="button button-secondary"
            >
              {t.ctaProjects}
              <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          <div className="portrait-stage">
            <img
              src="/images/nada2.png"
              alt="Nada Cherni - Ingénieure Data et Business Intelligence"
              className="portrait-image"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
