// Cloudflare Pages middleware: sends the old pages.dev address and www to fennecvision.dev.
// Preview deployments (<hash>.fennec-studio.pages.dev) are left alone.

const CANONICAL_HOST = "fennecvision.dev";
const REDIRECT_HOSTS = new Set(["fennec-studio.pages.dev", "www.fennecvision.dev"]);

interface MiddlewareContext {
  request: Request;
  next: () => Promise<Response>;
}

export const onRequest = async ({ request, next }: MiddlewareContext): Promise<Response> => {
  const url = new URL(request.url);
  if (REDIRECT_HOSTS.has(url.hostname)) {
    url.hostname = CANONICAL_HOST;
    url.protocol = "https:";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  }
  return next();
};
