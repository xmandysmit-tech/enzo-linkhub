import { legal } from "@/lib/config";

export function LegalFooter() {
  return (
    <footer className="px-6 pb-10 pt-4 text-center">
      <p className="mx-auto max-w-sm text-[10px] leading-relaxed text-ink-faint">
        {legal.oversight}
        <br />
        Accountnaam: {legal.accountName}
        <br />
        Contact:{" "}
        <a href={`mailto:${legal.contactLine}`} className="underline decoration-line-strong underline-offset-2 hover:text-ink-soft">
          {legal.contactLine}
        </a>
      </p>
    </footer>
  );
}
