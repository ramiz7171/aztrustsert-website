import Image from "next/image";

type LogoProps = {
  /** Tagline shown under the wordmark. */
  tagline?: string;
};

/** AZ TRUST SERT logo (public/image/logo.png). */
export function Logo({ tagline }: LogoProps) {
  return (
    <span className="flex flex-col">
      <Image
        src="/image/logo.png"
        alt="AZ TRUST SERT"
        width={854}
        height={172}
        priority
        className="h-8 w-auto"
      />
      {tagline && (
        <span className="mt-1.5 text-[9px] uppercase leading-none tracking-[0.18em] text-body">
          {tagline}
        </span>
      )}
    </span>
  );
}
