// Runs only for the HTML page (see run_worker_first in wrangler.jsonc).
// Passes the visitor's country (from Cloudflare's IP geolocation) to the app
// as <html data-country="VN">. wedding.config.js decides which language that means.
export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    const country = request.cf?.country;
    if (!country || !(res.headers.get("content-type") || "").includes("text/html")) return res;

    return new HTMLRewriter()
      .on("html", { element: (el) => el.setAttribute("data-country", country) })
      .transform(res);
  },
};
