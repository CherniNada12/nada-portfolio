import { useState, useEffect } from "react";
import { content } from "./data/content";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStrip from "./components/TechStrip";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Languages from "./components/Languages";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [lang, setLang] = useState("fr");
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <Navbar nav={t.nav} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t.hero} />
        <TechStrip t={t.tech} />
        <About t={t.about} location={t.contact.location} />
        <Education t={t.education} presentLabel={t.common.present} />
        <Experience t={t.experience} />
        <Skills t={t.skills} />
        <Projects t={t.projects} />
        <Languages t={t.languages} />
        <Contact t={t.contact} />
      </main>
      <Footer text={t.footer} backTop={t.common.backTop} location={t.contact.location} />
    </>
  );
}