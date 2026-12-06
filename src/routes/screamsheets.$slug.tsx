import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { assetUrl, getPost, getPosts } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { Chip, SectionTitle, Verified } from "@/components/site/SiteShell";

export const Route = createFileRoute("/screamsheets/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    const all = getPosts();
    const i = all.findIndex((p) => p.slug === post.slug);
    const newer = all[i - 1];
    const older = all[i + 1];
    return {
      post,
      newer: newer ? { slug: newer.slug, title: newer.title } : null,
      older: older ? { slug: older.slug, title: older.title } : null,
    };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? pageMeta(loaderData.post.title, loaderData.post.dek, "article")
      : [...pageMeta("Screamsheet", "A screamsheet from @_Sync."), { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: Missing,
  component: Post,
});

function Missing() {
  return (
    <div>
      <p className="text-[12px] text-amber">TRANSMISSION LOST</p>
      <h1 className="mt-4 font-crt text-[48px] leading-none text-phos">THIS STORY WAS SCRUBBED</h1>
      <p className="mt-3 text-[14px] text-dim">Or it never aired. Check the archive.</p>
      <Link to="/archive" className="mt-6 inline-block text-[13px] text-amber hover:underline">
        &lt; back to the archive
      </Link>
    </div>
  );
}

function Post() {
  const { post, newer, older } = Route.useLoaderData();
  return (
    <article className="mx-auto max-w-[760px]">
      <Link to="/" className="text-[13px] text-dim hover:text-amber">
        &lt; back to the feed
      </Link>
      <div className="mt-8 flex flex-wrap gap-4 text-[12px]">
        <span className="text-amber">{post.date}</span>
        {post.tags.map((t) => (
          <Chip key={t} tag={t} />
        ))}
      </div>
      <h1 className="glitch-text mt-5 font-crt text-[64px] leading-[0.92] text-phos" data-t={post.title}>
        {post.title}
      </h1>
      {post.dek && <p className="mt-6 text-[16px] leading-7 text-phos/80">{post.dek}</p>}
      {post.image && (
        <figure className="photo relative mt-8 aspect-[16/10] border border-line">
          <img src={assetUrl(post.image)} alt={post.imageCaption ?? post.title} />
          {post.imageCaption && (
            <figcaption className="absolute bottom-0 left-0 z-10 bg-ink/80 px-3 py-1 text-[11px] text-amber">
              {post.imageCaption}
            </figcaption>
          )}
        </figure>
      )}
      <div className="mt-8">
        <SectionTitle>TRANSMISSION</SectionTitle>
      </div>
      <div className="prose-terminal mt-6" dangerouslySetInnerHTML={{ __html: post.html }} />
      <div className="mt-10"><Verified /></div>
      {(newer || older) && (
        <nav className="mt-12 grid gap-4 border-t border-line pt-6 sm:grid-cols-2" aria-label="More screamsheets">
          {older ? (
            <Link to="/screamsheets/$slug" params={{ slug: older.slug }} className="group">
              <span className="text-[11px] uppercase tracking-widest text-dim">&lt; older</span>
              <span className="mt-1 block font-crt text-[22px] leading-none text-phos group-hover:text-amber">{older.title}</span>
            </Link>
          ) : <span />}
          {newer && (
            <Link to="/screamsheets/$slug" params={{ slug: newer.slug }} className="group sm:text-right">
              <span className="text-[11px] uppercase tracking-widest text-dim">newer &gt;</span>
              <span className="mt-1 block font-crt text-[22px] leading-none text-phos group-hover:text-amber">{newer.title}</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
