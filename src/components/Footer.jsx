import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { SiGithub, SiGmail } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";

const EMAIL = "nadacherni12345@gmail.com";
const GITHUB = "https://github.com/CherniNada12";

export default function Footer({ text, backTop }) {
  const [showTop, setShowTop] = useState(false);
  const [linkedin, setLinkedin] = useState("");
  const en = backTop === "Back to top";

  // Reprend l'adresse LinkedIn déjà utilisée sur l'accueil
  useEffect(() => {
    const link = document.querySelector(".social-btn.linkedin");
    if (link) setLinkedin(link.href);
  }, []);

  // Le bouton apparaît à partir de la section « À propos »
  useEffect(() => {
    const onScroll = () => {
      const about = document.getElementById("about");
      if (about) setShowTop(about.getBoundingClientRect().top < window.innerHeight / 2);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["about", en ? "About" : "À propos"],
    ["experience", en ? "Experience" : "Expériences"],
    ["projects", en ? "Projects" : "Projets"],
    ["contact", "Contact"],
  ];

  return (
    <>
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-id">
            <a className="footer-brand" href="#home">Nada Cherni<span>.</span></a>
            <p>{en ? "Data and AI Engineer" : "Ingénieure Data et IA"}</p>
          </div>

          <nav className="footer-links" aria-label={en ? "Footer" : "Pied de page"}>
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </nav>

          <div className="footer-socials">
            {linkedin && (
              <a className="linkedin" href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedinIn size={18} />
              </a>
            )}
            <a className="github" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub">
              <SiGithub size={19} />
            </a>
            <a className="gmail" href={`mailto:${EMAIL}`} aria-label="Gmail">
              <SiGmail size={18} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} · {text}
        </div>
      </footer>

      <a className={`to-top${showTop ? " show" : ""}`} href="#home" aria-label={backTop}>
        <span className="to-top-label">{backTop}</span>
        <span className="to-top-icon"><ArrowUp size={17} /></span>
      </a>
    </>
  );
}