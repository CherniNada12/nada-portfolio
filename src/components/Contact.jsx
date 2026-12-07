import { useState } from "react";
import { Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";

const EMAIL = "nadacherni12345@gmail.com";
const PHONE_DISPLAY = "+216 92 055 163";
const PHONE_LINK = "tel:+21692055163";

export default function Contact({ t }) {
  const [copied, setCopied] = useState(null);
  const [form, setForm] = useState({ name: "", subject: "", message: "" });

  /* Copie une coordonnée dans le presse-papiers et affiche « Copié » pendant 2 secondes */
  const copy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 2000);
    } catch {
      /* presse-papiers indisponible : on ne fait rien */
    }
  };

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  /* Ouvre l'application e-mail avec le message déjà rédigé */
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = form.subject.trim() || t.defaultSubject;
    const message = form.message.trim();
    const body = form.name.trim() ? `${message}\n\n${form.name.trim()}` : message;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const CopyButton = ({ id, value }) => (
    <button
      type="button"
      className={`ct-copy${copied === id ? " done" : ""}`}
      onClick={() => copy(id, value)}
      aria-label={`${t.copy} : ${value}`}
    >
      {copied === id ? <Check size={14} /> : <Copy size={14} />}
      <span aria-live="polite">{copied === id ? t.copied : t.copy}</span>
    </button>
  );

  return (
    <section id="contact" className="section section-contact">
      <div className="section-container">
        <div className="ct-card">
          {/* Colonne de gauche : accueil + coordonnées */}
          <div className="ct-info">
            <span className="ct-badge">
              <span className="hero-badge-dot" />
              {t.badge}
            </span>
            <h2>{t.title}</h2>
            <p>{t.subtitle}</p>

            <div className="ct-list">
              <div className="ct-item">
                <a className="ct-item-main" href={`mailto:${EMAIL}`}>
                  <span className="ct-item-icon"><Mail size={20} /></span>
                  <span className="ct-item-text"><small>{t.emailLabel}</small><strong>{EMAIL}</strong></span>
                </a>
                <CopyButton id="email" value={EMAIL} />
              </div>

              <div className="ct-item">
                <a className="ct-item-main" href={PHONE_LINK}>
                  <span className="ct-item-icon"><Phone size={20} /></span>
                  <span className="ct-item-text"><small>{t.phone}</small><strong>{PHONE_DISPLAY}</strong></span>
                </a>
                <CopyButton id="phone" value={PHONE_DISPLAY} />
              </div>

              <div className="ct-item">
                <div className="ct-item-main">
                  <span className="ct-item-icon"><MapPin size={20} /></span>
                  <span className="ct-item-text"><small>{t.locationLabel}</small><strong>{t.location}</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne de droite : formulaire */}
          <div className="ct-form-wrap">
            <h3>{t.formTitle}</h3>
            <form className="ct-form" onSubmit={onSubmit}>
              <div className="ct-row">
                <div className="ct-field">
                  <label htmlFor="ct-name">{t.nameLabel}</label>
                  <input
                    id="ct-name" name="name" type="text" autoComplete="name"
                    placeholder={t.namePlaceholder} value={form.name} onChange={onChange}
                  />
                </div>
                <div className="ct-field">
                  <label htmlFor="ct-subject">{t.subjectLabel}</label>
                  <input
                    id="ct-subject" name="subject" type="text"
                    placeholder={t.subjectPlaceholder} value={form.subject} onChange={onChange}
                  />
                </div>
              </div>

              <div className="ct-field">
                <label htmlFor="ct-message">{t.messageLabel}</label>
                <textarea
                  id="ct-message" name="message" required
                  placeholder={t.messagePlaceholder} value={form.message} onChange={onChange}
                />
              </div>

              <div className="ct-actions">
                <button type="submit" className="button button-primary">
                  {t.send}
                  <Send size={17} />
                </button>
                <p className="ct-note">{t.formNote}</p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}