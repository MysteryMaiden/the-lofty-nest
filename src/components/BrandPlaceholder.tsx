// Tasteful branded placeholder: a soft sage/taupe gradient block with an optional
// label. Used everywhere a real photo will eventually go. NOT a stock image.

type Props = {
  variant?: string;
  label?: string;
  className?: string;
  rounded?: boolean;
};

const GRADIENTS: Record<string, string> = {
  hero: "from-sage-50 via-sage to-[#bcd6be]",
  band: "from-cream via-sage-50 to-sage",
  landscape: "from-[#dfeee0] via-sage to-[#a9c7ab]",
  furniture: "from-cream to-sage-50",
  lighting: "from-sage-50 to-cream",
  decor: "from-cream to-[#e3eee4]",
  seasonal: "from-sage-50 to-[#e6efe6]",
  portrait: "from-sage-50 to-taupe/20",
  default: "from-cream to-sage-50",
};

export default function BrandPlaceholder({
  variant = "default",
  label,
  className = "",
  rounded = true,
}: Props) {
  const gradient = GRADIENTS[variant] ?? GRADIENTS.default;
  return (
    <div
      role="img"
      aria-label={label ? `Placeholder: ${label}` : "Image placeholder"}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} ${
        rounded ? "rounded-2xl" : ""
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.6) 0, transparent 45%)",
        }}
      />
      {label ? (
        <span className="relative z-10 max-w-[80%] text-center font-heading text-sm text-taupe">
          {label}
        </span>
      ) : null}
    </div>
  );
}
