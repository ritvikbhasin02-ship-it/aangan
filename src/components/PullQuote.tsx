export function PullQuote({
  children,
  cite,
  dark = false,
  className = "",
}: {
  children: React.ReactNode;
  cite?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <figure className={`${dark ? "on-dark" : ""} ${className}`}>
      <span aria-hidden="true" className={`block h-[3px] w-14 rounded ${dark ? "bg-sage-light" : "bg-plum"}`} />
      <blockquote className="pullquote mt-6 text-3xl sm:text-4xl md:text-5xl">{children}</blockquote>
      {cite && (
        <figcaption className={`eyebrow mt-5 ${dark ? "text-sage-light" : "text-plum"}`}>{cite}</figcaption>
      )}
    </figure>
  );
}
