import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { SyncMasthead } from "./SyncMasthead";

const NAV = [
  { to: "/", label: "Feed", exact: true },
  { to: "/archive", label: "Archive", exact: false },
  { to: "/tags", label: "Tags", exact: false },
  { to: "/freelancers", label: "Freelancers", exact: false },
  { to: "/about", label: "About", exact: false },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col px-5 md:px-12">
      <header className="flex flex-col gap-6 border-b border-line pt-9 pb-5 md:flex-row md:items-end md:justify-between">
        <SyncMasthead />
        <nav aria-label="Main" className="flex flex-wrap gap-x-7 gap-y-2 text-[13px] uppercase tracking-[0.15em]">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.exact }}
              className="group border-b border-transparent pb-1 text-dim transition-colors hover:text-amber data-[status=active]:border-amber data-[status=active]:text-amber"
            >
              <span className="hidden group-data-[status=active]:inline">&gt;</span>
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="flex-1 py-10">{children}</main>
      <footer className="flex items-center justify-between border-t border-line py-8">
        <p className="font-crt text-[24px] text-phos">They lie. We leak.</p>
        <span className="font-crt text-[24px] text-dim" aria-hidden>
          [@_~]
        </span>
      </footer>
    </div>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden whitespace-nowrap text-[12px] text-dim">
      --[ {children} ]{"-".repeat(200)}
    </div>
  );
}

export function PageTitle({ title, sub, line }: { title: string; sub?: string; line?: ReactNode }) {
  return (
    <div className="mb-9">
      <h1 className="font-crt text-[40px] leading-none text-phos">
        &gt; {title}
        {sub && <span className="text-dim"> // {sub}</span>}
        <span className="cur text-dim">_</span>
      </h1>
      {line && <p className="mt-3 text-[13px] text-dim">{line}</p>}
    </div>
  );
}

export function Chip({ tag }: { tag: string }) {
  return (
    <Link to="/tags/$tag" params={{ tag }} className="text-[12px] text-amber hover:underline">
      #{tag}
    </Link>
  );
}

export function Verified() {
  return (
    <p className="text-[14px] text-dim">
      -- verified by <span className="text-amber">[@_@]</span>
      <span className="cur text-amber">_</span>
    </p>
  );
}
