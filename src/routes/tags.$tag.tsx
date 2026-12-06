import { createFileRoute, Link } from "@tanstack/react-router";
import { getPostsByTag, getTags, tagSlug } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { PageTitle } from "@/components/site/SiteShell";
import { PostRow } from "@/components/site/PostRow";

export const Route = createFileRoute("/tags/$tag")({
  loader: ({ params }) => {
    const tag = tagSlug(params.tag);
    return { tag, posts: getPostsByTag(tag) };
  },
  head: ({ loaderData }) => ({
    meta: pageMeta(
      loaderData ? `#${loaderData.tag}` : "Tag",
      loaderData ? `Screamsheets tagged #${loaderData.tag}.` : "Screamsheets by tag.",
    ),
  }),
  component: TagPage,
});

function TagPage() {
  const { tag, posts } = Route.useLoaderData();
  const others = getTags().slice(0, 8);
  return (
    <div className="max-w-[900px]">
      <Link to="/tags" className="text-[13px] text-dim hover:text-amber">
        &lt; all tags
      </Link>
      <div className="mt-6">
        <PageTitle
          title={`#${tag.toUpperCase()}`}
          sub="filtered feed"
          line={posts.length ? `${posts.length} intercept${posts.length === 1 ? "" : "s"} on this thread.` : undefined}
        />
      </div>
      {posts.length > 0 ? (
        <ul>
          {posts.map((p) => (
            <PostRow key={p.slug} post={p} />
          ))}
        </ul>
      ) : (
        <div className="border border-line bg-panel p-8">
          <p className="font-crt text-[32px] leading-none text-phos">NOTHING ON THIS THREAD</p>
          <p className="mt-3 text-[13px] text-dim">
            No screamsheets tagged #{tag}. Either the corps scrubbed it, or nobody's leaked it yet.
          </p>
          {others.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3 text-[12px]">
              <span className="text-dim">Try:</span>
              {others.map((t) => (
                <Link key={t.tag} to="/tags/$tag" params={{ tag: t.tag }} className="text-amber hover:underline">
                  #{t.tag}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
