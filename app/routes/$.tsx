import type { LoaderFunctionArgs } from "@remix-run/node";

// Catch-all route for unmatched paths (like Chrome DevTools requests)
export const loader = ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);

  // Return 404 for .well-known and other unmatched paths
  if (url.pathname.startsWith("/.well-known")) {
    return new Response(null, { status: 404 });
  }

  return new Response(null, { status: 404 });
};
