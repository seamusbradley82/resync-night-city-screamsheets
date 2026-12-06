import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getFreelancer } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { Verified } from "@/components/site/SiteShell";
import { Portrait, RepBar } from "@/components/site/Freelancer";

export const Route = createFileRoute("/freelancers/$slug")({
  loader: ({ params }) => {
    const f = getFreelancer(params.slug);
    if (!f) throw notFound();
    return f;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? pageMeta(`${loaderData.handle} – ${loaderData.role}`, loaderData.hook, "profile")
      : [...pageMeta("Freelancer", "Freelancer file."), { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: Missing,
  component: Profile,
});

function Missing() {
  return (
    <div>
      <p className="text-[12px] text-amber">FILE NOT FOUND</p>
      <h1 className="mt-4 font-crt text-[48px] leading-none text-phos">NO ONE BY THAT NAME</h1>
      <p className="mt-3 text-[14px] text-dim">They went dark, or they were never on the books.</p>
      <Link to="/freelancers" className="mt-6 inline-block text-[13px] text-amber hover:underline">
        &lt; back to freelancers
      </Link>
    </div>
  );
}

function Profile() {
  const f = Route.useLoaderData();
  const top = Math.max(...f.stats.map((s) => Number(s.value) || 0));
  const pad = (v: string) => (/^\d$/.test(v) ? `0${v}` : v);
  return (
    <div>
      <Link to="/freelancers" className="text-[13px] text-dim hover:text-amber">
        &lt; back to freelancers
      </Link>
      <div className="mt-6 grid gap-12 md:grid-cols-[400px_minmax(0,1fr)]">
        <div>
          <div className="relative">
            <Portrait f={f} className="aspect-[4/5]" eager />
            {(f.fileId || f.location) && (
              <span className="absolute bottom-0 left-0 z-10 bg-panel/90 px-2 py-1 text-[11px] text-dim">
                {f.fileId && `ID#${f.fileId}`}
                {f.fileId && f.location && " // "}
                {f.location.toUpperCase()}
              </span>
            )}
          </div>
          <div className="mt-7 flex items-baseline justify-between text-[11px]">
            <span className="uppercase tracking-widest text-dim">Reputation</span>
            <span className="font-bold text-phos">REP {f.reputation}/10</span>
          </div>
          <div className="mt-2"><RepBar value={f.reputation} /></div>
          {f.stats.length > 0 && (
            <div className="mt-6 border border-line bg-panel">
              <p className="border-b border-line px-3 py-2 text-[11px] text-dim">$ cat stats.dat</p>
              <dl className="grid grid-cols-2">
                {f.stats.map((s, i) => (
                  <div
                    key={s.key}
                    className={`flex justify-between border-line px-3 py-2 text-[12px] ${i % 2 === 0 ? "border-r" : ""} ${i >= 2 ? "border-t" : ""}`}
                  >
                    <dt className="text-dim">{s.key}</dt>
                    <dd className={Number(s.value) === top ? "font-bold text-amber" : "text-phos"}>{pad(s.value)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        <div className="min-w-0 max-w-[660px]">
          <p className="text-[11px] uppercase tracking-widest text-dim">{f.role}</p>
          <h1 className="mt-3 font-crt text-[96px] leading-[0.85] text-phos">{f.handle.toUpperCase()}</h1>
          <p className="mt-5 font-crt text-[32px] leading-none text-amber">{f.rate}</p>
          <p className="mt-6 text-[18px] text-phos">"{f.hook}"</p>
          {f.contact.length > 0 && (
            <dl className="mt-6 space-y-2 border-l-2 border-amber pl-5 text-[14px]">
              {f.contact.map((c) => (
                <div key={c.label} className="flex flex-wrap gap-2">
                  <dt className="text-dim">{c.label}:</dt>
                  <dd className={c.secret ? "text-amber" : "text-phos"}>{c.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <h2 className="mt-12 font-crt text-[26px] leading-none text-phos">
            <span className="text-phos">&gt;</span> FILE CONTENTS
          </h2>
          <div className="prose-terminal mt-5" dangerouslySetInnerHTML={{ __html: f.html }} />
          <div className="mt-10"><Verified /></div>
        </div>
      </div>
    </div>
  );
}
