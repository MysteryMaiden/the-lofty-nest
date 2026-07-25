import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  tone?: "white" | "cream" | "sage";
  id?: string;
  ariaLabel?: string;
};

const TONES = {
  white: "bg-white",
  cream: "bg-cream",
  sage: "bg-sage-50",
} as const;

export default function Section({
  children,
  className = "",
  tone = "white",
  id,
  ariaLabel,
}: Props) {
  return (
    <section id={id} aria-label={ariaLabel} className={`${TONES[tone]} ${className}`}>
      <div className="container-page py-16 sm:py-20">{children}</div>
    </section>
  );
}
