import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteShell } from "../components/site/SiteShell";

function NotFoundComponent() {
  return (
    <div className="max-w-xl">
      <p className="text-[12px] text-amber">ERR 404 // SIGNAL LOST</p>
      <h1 className="mt-4 font-crt text-[56px] leading-none text-phos">NOTHING ON THIS FREQUENCY</h1>
      <p className="mt-4 text-[14px] text-dim">
        Either the corps scrubbed it, or it never existed. Wouldn't be the first time.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block border border-phos px-4 py-2 text-[13px] uppercase tracking-widest text-phos hover:bg-phos hover:text-ink"
      >
        Back to the feed &gt;
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div>
      <div className="max-w-xl">
        <p className="text-[12px] text-amber">ERR // FEED JAMMED</p>
        <h1 className="mt-4 font-crt text-[48px] leading-none text-phos">This page didn't load</h1>
        <p className="mt-3 text-[14px] text-dim">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="bg-amber px-4 py-2 text-[12px] font-bold uppercase tracking-widest text-ink"
          >
            Try again
          </button>
          <Link
            to="/"
            className="border border-phos px-4 py-2 text-[12px] uppercase tracking-widest text-phos hover:bg-phos hover:text-ink"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "RESYNC [@_@]" },
      { name: "description", content: "Corp narrative: desynced. Truth: resynced. Screamsheets and freelancers from @_Sync." },
      { name: "author", content: "@_Sync" },
      { property: "og:title", content: "RESYNC [@_@]" },
      { property: "og:description", content: "Corp narrative: desynced. Truth: resynced." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.svg`, type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=VT323&family=IBM+Plex+Mono:wght@400;500;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
