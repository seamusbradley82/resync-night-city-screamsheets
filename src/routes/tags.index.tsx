import { createFileRoute, Link } from "@tanstack/react-router";
import { getTags } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { PageTitle } from "@/components/site/SiteShell";

export const Route = createFileRoute("/tags/")({
  head: () => ({ meta: pageMeta("Tags", "Browse screamsheets by tag: corps, districts, cover-ups.") }),
  component: Tags,
});

function Tags() {
  const tags = getTags();
  return (
    <div className="max-w-[900px]">
      <PageTitle title="TAGS" sub="follow the thread" line="Pick a thread. Pull it. Watch what unravels." />
      {tags.length === 0 ? (
        <p className="text-[13px] text-dim">No tags yet.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {tags.map(({ tag, count }) => (
            <li key={tag}>
              <Link
                to="/tags/$tag"
                params={{ tag }}
                className="flex items-baseline justify-between border border-line bg-panel px-4 py-3 text-[13px] text-amber transition-colors hover:border-amber/60"
              >
                <span>#{tag}</span>
                <span className="text-[11px] text-dim">{String(count).padStart(2, "0")}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
