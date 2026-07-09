import { Reveal } from "@/components/motion/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Visual theme of the surrounding section. */
  dark?: boolean;
  align?: "left" | "center";
  /** Render the title as h1 (one per page) instead of h2. */
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = "left",
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <Reveal className={align === "center" ? "text-center" : ""}>
      <p className={`eyebrow ${dark ? "text-teal" : "text-primary"}`}>{eyebrow}</p>
      <Tag
        className={`mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </Tag>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
            dark ? "text-body-dark" : "text-body"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
