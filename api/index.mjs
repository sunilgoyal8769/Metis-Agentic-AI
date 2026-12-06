import apiApp from "./_server.mjs";

/**
 * Vercel Serverless Function entry point for all `/api/(.*)` requests.
 *
 * Maps incoming requests rewritten by `vercel.json` (`/api/(.*)` ->
 * `/api/index?__metis_path=$1`) back to their exact `/api/<subpath>` URL
 * and dispatches them through the Express application assembled from the
 * `server/` routers (`server/vercelApp.ts`, `server/accountRouter.ts`,
 * `server/documentRouter.ts`, `server/musicRouter.ts`, `server/resumeRouter.ts`).
 */
export default function handler(req, res) {
  try {
    const parsed = new URL(req.url || "/", "http://localhost");
    const rewrittenPath = parsed.searchParams.get("__metis_path");

    if (rewrittenPath !== null) {
      parsed.searchParams.delete("__metis_path");
      const cleanPath = rewrittenPath.replace(/^\/+/, "");
      const qs = parsed.searchParams.toString();
      req.url = cleanPath
        ? `/api/${cleanPath}${qs ? `?${qs}` : ""}`
        : `/api${qs ? `?${qs}` : ""}`;
    } else if (
      parsed.pathname === "/api/index" ||
      parsed.pathname === "/api/index.mjs" ||
      parsed.pathname === "/api/index.js"
    ) {
      const origHeader =
        req.headers["x-vercel-original-path"] ||
        req.headers["x-invoke-path"] ||
        req.headers["x-matched-path"] ||
        "";
      const headerStr = Array.isArray(origHeader) ? origHeader[0] : origHeader;
      const qs = parsed.searchParams.toString();

      if (
        headerStr &&
        headerStr !== "/api/index" &&
        headerStr !== "/api/index.mjs" &&
        headerStr !== "/api/index.js" &&
        headerStr.startsWith("/api/")
      ) {
        req.url = `${headerStr}${qs ? `?${qs}` : ""}`;
      } else {
        req.url = `/api${qs ? `?${qs}` : ""}`;
      }
    }
  } catch {
    // Fall back to existing req.url if URL parsing fails
  }

  return apiApp(req, res);
}
