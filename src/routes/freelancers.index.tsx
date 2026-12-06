import { createFileRoute } from "@tanstack/react-router";
import { getFreelancers } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { PageTitle } from "@/components/site/SiteShell";
import { FreelancerCard } from "@/components/site/Freelancer";

export const Route = createFileRoute("/freelancers/")({
  head: () => ({ meta: pageMeta("Freelancers", "@_Sync vouches for these. Mostly.") }),
  component: Freelancers,
});

function Freelancers() {
  const list = getFreelancers();
  return (
    <div>
      <PageTitle title="FREELANCERS" sub="on call" line="@_Sync vouches for these. Mostly." />
      {list.length === 0 ? (
        <p className="text-[13px] text-dim">Nobody's picking up. Add a file to content/freelancers.</p>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((f) => (
            <FreelancerCard key={f.slug} f={f} />
          ))}
        </div>
      )}
    </div>
  );
}
