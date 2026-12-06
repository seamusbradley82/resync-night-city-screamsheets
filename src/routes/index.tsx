import { createFileRoute, Link } from "@tanstack/react-router";
import { assetUrl, getFeaturedFreelancer, getPosts } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { Chip, SectionTitle } from "@/components/site/SiteShell";
import { PostRow } from "@/components/site/PostRow";
import { Portrait } from "@/components/site/Freelancer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta("Feed", "Corp narrative: desynced. Truth: resynced. The latest screamsheets from @_Sync."),
  }),
  component: Index,
});

function Index() {
  const posts = getPosts();
  const [latest, ...rest] = posts;
  const more = rest.slice(0, 5);
  const featured = getFeaturedFreelancer();

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="min-w-0">
        {!latest ? (
          <div className="border border-line bg-panel p-8">
            <p className="font-crt text-[32px] text-phos">NO SIGNAL YET</p>
            <p className="mt-2 text-[13px] text-dim">
              No screamsheets in the feed. Drop a Markdown file into content/screamsheets to break the silence.
            </p>
          </div>
        ) : (
          <article className={`grid gap-8 ${latest.image ? "md:grid-cols-[minmax(0,1fr)_368px]" : ""}`}>
            <div className="min-w-0">
              <div className="flex flex-wrap gap-4 text-[12px]">
                <span className="text-amber">{latest.date}</span>
                {latest.tags.map((t) => (
                  <Chip key={t} tag={t} />
                ))}
                <span className="text-dim">[LATEST]</span>
              </div>
              <h1
                className="glitch-text mt-6 font-crt text-[64px] leading-[0.92] text-phos"
                data-t={latest.title}
              >
                <Link to="/screamsheets/$slug" params={{ slug: latest.slug }}>
                  {latest.title}
                </Link>
              </h1>
              <p className="mt-6 text-[14px] leading-6 text-phos/80">{latest.dek}</p>
              <Link
                to="/screamsheets/$slug"
                params={{ slug: latest.slug }}
                className="mt-6 inline-block border border-phos px-4 py-2 text-[13px] uppercase tracking-widest text-phos hover:bg-phos hover:text-ink"
              >
                Read transmission &gt;
              </Link>
            </div>
            {latest.image && (
              <figure className="photo relative h-[446px] border border-line">
                <img src={assetUrl(latest.image)} alt={latest.imageCaption ?? latest.title} fetchPriority="high" />
                {latest.imageCaption && (
                  <figcaption className="absolute bottom-0 left-0 z-10 bg-ink/80 px-3 py-1 text-[11px] text-amber">
                    {latest.imageCaption}
                  </figcaption>
                )}
              </figure>
            )}
          </article>
        )}

        {more.length > 0 && (
          <section className="mt-10">
            <SectionTitle>MORE INTERCEPTS</SectionTitle>
            <ul className="mt-3">
              {more.map((p) => (
                <PostRow key={p.slug} post={p} />
              ))}
            </ul>
            {posts.length > 6 && (
              <Link to="/archive" className="mt-5 inline-block text-[12px] uppercase tracking-widest text-amber hover:underline">
                Full archive &gt;
              </Link>
            )}
          </section>
        )}
      </div>

      {featured && (
        <aside className="h-fit border border-amber/60 bg-panel p-4">
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber">&gt; Featured freelancer</p>
          <Portrait f={featured} className="mt-4 aspect-square" />
          <h2 className="mt-5 font-crt text-[40px] leading-none text-amber">{featured.handle.toUpperCase()}</h2>
          <dl className="mt-3 space-y-1 text-[13px]">
            <div className="flex gap-2">
              <dt className="text-dim">ROLE....</dt>
              <dd className="text-phos">{featured.role}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-dim">RATE....</dt>
              <dd className="text-phos">{featured.rate}</dd>
            </div>
          </dl>
          <Link
            to="/freelancers/$slug"
            params={{ slug: featured.slug }}
            className="mt-5 block bg-amber py-2 text-center text-[12px] font-bold uppercase tracking-widest text-ink"
          >
            Open dossier &gt;
          </Link>
        </aside>
      )}
    </div>
  );
}
