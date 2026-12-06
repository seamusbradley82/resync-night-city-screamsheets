import { Link } from "@tanstack/react-router";
import { assetUrl, type Freelancer } from "@/lib/content";

export function Portrait({ f, className, eager }: { f: Freelancer; className?: string; eager?: boolean }) {
  const src = assetUrl(f.portrait);
  return (
    <div className={`photo border border-line ${className ?? ""}`}>
      {src ? (
        <img src={src} alt={`Portrait of ${f.handle}`} loading={eager ? "eager" : "lazy"} />
      ) : (
        <div className="flex h-full items-center justify-center font-crt text-[40px] text-amber">
          {f.handle.slice(0, 2).toUpperCase()}
        </div>
      )}
    </div>
  );
}

export function RepBar({ value }: { value: number }) {
  return (
    <div className="grid grid-cols-10 gap-1" role="img" aria-label={`Reputation ${value} of 10`}>
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className={`h-2.5 border ${i < value ? "border-phos bg-phos" : "border-line"}`} />
      ))}
    </div>
  );
}

export function FreelancerCard({ f }: { f: Freelancer }) {
  return (
    <Link
      to="/freelancers/$slug"
      params={{ slug: f.slug }}
      className="group grid grid-cols-[96px_minmax(0,1fr)] gap-5 border border-line bg-panel p-5 transition-colors hover:border-amber/60"
    >
      <Portrait f={f} className="h-[112px] w-[96px]" />
      <div className="min-w-0">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="truncate font-crt text-[28px] leading-none text-phos">{f.handle}</h2>
          <span className="shrink-0 text-[11px] text-amber">REP {f.reputation}/10</span>
        </div>
        <p className="mt-2 text-[11px] uppercase tracking-[0.15em] text-dim">
          {f.role} · {f.rate}
        </p>
        <p className="mt-3 text-[13px] leading-[1.45] text-phos">{f.hook}</p>
        <p className="mt-2 text-[12px] text-dim group-hover:text-amber">Open file &gt;</p>
      </div>
    </Link>
  );
}
