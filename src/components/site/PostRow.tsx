import { Link } from "@tanstack/react-router";
import type { Screamsheet } from "@/lib/content";
import { Chip } from "./SiteShell";

export function PostRow({ post }: { post: Screamsheet }) {
  return (
    <li className="grid grid-cols-1 gap-x-4 gap-y-1 border-b border-line py-4 transition-colors hover:bg-panel md:grid-cols-[100px_minmax(0,1fr)_auto]">
      <span className="pt-1 text-[12px] text-amber">{post.date}</span>
      <div className="min-w-0">
        <h3 className="font-crt text-[26px] leading-none text-phos">
          <Link to="/screamsheets/$slug" params={{ slug: post.slug }} className="hover:text-amber">
            {post.title}
          </Link>
        </h3>
        {post.dek && <p className="mt-2 text-[13px] text-dim">{post.dek}</p>}
      </div>
      <div className="flex gap-2 pt-1 md:justify-end">
        {post.tags.map((t) => (
          <Chip key={t} tag={t} />
        ))}
      </div>
    </li>
  );
}
