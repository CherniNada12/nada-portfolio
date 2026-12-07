import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";

const PHOTO = "/images/nada2.png";

export default function About({ t, location }) {
  const [name, degree, ...paragraphs] = t.paragraphs;

  return (
    <section id="about" className="section section-about">
      <div className="section-container">
        <SectionHeading title={t.title} subtitle={t.lead} />

        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="about-photo">
            <div className="about-frame">
              <img src={PHOTO} alt={name} />
            </div>
            <span className="about-place">
              <MapPin size={15} />
              {location}
            </span>
          </div>

          <div className="about-copy">
            <h3 className="about-name">{name}</h3>
            <h4 className="about-degree">{degree}</h4>

            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}