import { createFileRoute } from "@tanstack/react-router";
import { getPage } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { PageTitle, Verified } from "@/components/site/SiteShell";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: pageMeta("About", "Who is @_Sync, and why is he in your feed?") }),
  component: About,
});

function About() {
  const page = getPage("about");
  return (
    <div className="grid gap-12 md:grid-cols-[300px_minmax(0,1fr)]">
      <aside className="h-fit border border-line bg-panel p-6">
        <div className="scan flex aspect-square items-center justify-center border border-line bg-ink font-crt text-[72px] text-amber">
          [@_@]
        </div>
        <dl className="mt-5 space-y-1 text-[13px]">
          <div className="flex gap-2"><dt className="text-dim">HANDLE..</dt><dd className="text-phos">@_Sync</dd></div>
          <div className="flex gap-2"><dt className="text-dim">STATUS..</dt><dd className="text-phos">Broadcasting</dd></div>
          <div className="flex gap-2"><dt className="text-dim">SIGNAL..</dt><dd className="text-amber">Hijacked</dd></div>
        </dl>
      </aside>
      <div className="max-w-[640px]">
        <PageTitle title={page?.title || "ABOUT"} line={page?.dek} />
        {page && <div className="prose-terminal" dangerouslySetInnerHTML={{ __html: page.html }} />}
        <div className="mt-10"><Verified /></div>
      </div>
    </div>
  );
}
