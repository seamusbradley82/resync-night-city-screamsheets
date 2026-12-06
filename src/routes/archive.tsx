import { createFileRoute } from "@tanstack/react-router";
import { getPosts } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { PageTitle, SectionTitle } from "@/components/site/SiteShell";
import { PostRow } from "@/components/site/PostRow";

export const Route = createFileRoute("/archive")({
  head: () => ({ meta: pageMeta("Archive", "Every screamsheet @_Sync has leaked, newest first.") }),
  component: Archive,
});

function Archive() {
  const posts = getPosts();
  const years = [...new Set(posts.map((p) => p.date.slice(0, 4) || "????"))];
  return (
    <div className="max-w-[900px]">
      <PageTitle title="ARCHIVE" sub="every intercept" line={`${posts.length} screamsheets on file. None of them retracted.`} />
      {posts.length === 0 && <p className="text-[13px] text-dim">The archive is empty. For now.</p>}
      {years.map((y) => (
        <section key={y} className="mb-10">
          <SectionTitle>{y}</SectionTitle>
          <ul className="mt-3">
            {posts
              .filter((p) => (p.date.slice(0, 4) || "????") === y)
              .map((p) => (
                <PostRow key={p.slug} post={p} />
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
