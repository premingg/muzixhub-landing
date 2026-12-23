export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span className={"inline-flex items-center gap-2 font-display font-bold text-foreground tracking-[-.065em] " + className}>
      <img src="/mark.svg" className="size-[1.3em]" alt="" />
      MuzixHub
    </span>
  );
}
