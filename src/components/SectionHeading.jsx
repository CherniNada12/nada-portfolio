export default function SectionHeading({
  title,
  subtitle,
  centered = true,
}) {
  return (
    <div className={`section-heading ${centered ? "text-center" : "text-left"}`}>
      {/* Titre principal de la section */}
      <h2>{title}</h2>

      {/* Sous-titre facultatif */}
      {subtitle && <p>{subtitle}</p>}

      {/* Ligne décorative sous le titre */}
      <span className={`heading-line ${centered ? "mx-auto" : ""}`} />
    </div>
  );
}