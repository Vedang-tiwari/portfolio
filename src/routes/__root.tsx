import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";

import { reportError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { CursorRing } from "../components/CursorRing";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-md border border-[#3b3b3b] bg-[#171717] p-8 text-center shadow-[4px_4px_0_0_#7418e8]">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#b7ff5a]">
          STATUS // 404
        </p>
        <h1 className="mt-4 font-display text-4xl text-[#f4f4f0] sm:text-5xl">404</h1>
        <h2 className="mt-4 font-sans text-lg font-semibold text-[#f4f4f0]">Page not found</h2>
        <p className="mt-2 text-sm text-[#aaa99f]">
          The route you requested does not exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center border-2 border-[#b7ff5a] bg-[#b7ff5a] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#080808] shadow-[3px_3px_0_0_#000000] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            Return home ↗
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-md border border-[#ff5c65] bg-[#171717] p-8 text-center shadow-[4px_4px_0_0_#000000]">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff5c65]">
          RUNTIME // FAULT
        </p>
        <h1 className="mt-4 font-sans text-xl font-bold text-[#f4f4f0]">
          This page didn&apos;t load
        </h1>
        <p className="mt-2 text-sm text-[#aaa99f]">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center border-2 border-[#b7ff5a] bg-[#b7ff5a] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#080808]"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center border border-[#3b3b3b] bg-[#080808] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f4f0] hover:border-[#b7ff5a]"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:border-2 focus:border-[#080808] focus:bg-[#b7ff5a] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.12em] focus:text-[#080808]"
      >
        Skip to content
      </a>
      <div className="pixel-grid flex min-h-screen flex-col">
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      <CursorRing />
      <Analytics />
    </QueryClientProvider>
  );
}
