export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-faint">
      {children}
    </h2>
  );
}
