import Reveal from "./Reveal";

// Consistent eyebrow + title + subtitle block for section headers.
// `tone` switches between dark-on-light (default) and light-on-dark.
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  className = "",
}) {
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  const titleColor = tone === "dark" ? "text-white" : "text-ink";
  const subColor = tone === "dark" ? "text-white/70" : "text-ink/65";

  return (
    <Reveal className={`flex max-w-3xl flex-col gap-4 ${alignment} ${className}`}>
      {eyebrow && (
        <span className="eyebrow">
          <span className="h-px w-8 bg-fry" />
          {eyebrow}
        </span>
      )}
      <h2 className={`heading-lg ${titleColor}`}>{title}</h2>
      {subtitle && (
        <p className={`max-w-2xl text-base leading-relaxed md:text-lg ${subColor}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
