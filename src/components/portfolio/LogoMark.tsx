/** Três placas empilhadas: a mesma ideia da vista explodida, em miniatura. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path
        d="M16 15.5 29.5 22 16 28.5 2.5 22Z"
        className="fill-[var(--mark-low)] transition-transform duration-200 ease-out group-hover/logo:translate-y-[1.5px]"
      />
      <path d="M16 9.5 29.5 16 16 22.5 2.5 16Z" fill="var(--mark-mid)" />
      <path
        d="M16 3.5 29.5 10 16 16.5 2.5 10Z"
        className="fill-foreground transition-transform duration-200 ease-out group-hover/logo:-translate-y-[1.5px]"
      />
    </svg>
  );
}
