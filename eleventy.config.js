export default function (eleventyConfig) {
  // No EleventyHtmlBasePlugin: the |url filter already applies the path
  // prefix; the plugin would apply it a second time on output.

  // Self-hosted brand fonts (OFL): IBM Plex Sans 700 display/wordmark,
  // IBM Plex Mono 400 code/harness, Inter 400/600 body+tables.
  const fonts = {
    "node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2":
      "fonts/ibm-plex-sans-700.woff2",
    "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2":
      "fonts/ibm-plex-mono-400.woff2",
    "node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2":
      "fonts/inter-400.woff2",
    "node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2":
      "fonts/inter-600.woff2",
  };
  eleventyConfig.addPassthroughCopy(fonts);
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/js": "js" });
  eleventyConfig.addPassthroughCopy({ "src/css": "css" });

  eleventyConfig.addFilter("fmtMs", (v) =>
    v == null ? "—" : v >= 1000 ? (v / 1000).toFixed(2) + "s" : Math.round(v) + "ms"
  );
  eleventyConfig.addFilter("fmtPct", (v) =>
    v == null ? "—" : (v * 100).toFixed(2) + "%"
  );
  eleventyConfig.addFilter("short", (v, n) => String(v ?? "").slice(0, n));
  // Find the monetization program (if any) whose match regex fits a host label.
  eleventyConfig.addFilter("programFor", (host, programs) =>
    (programs || []).find((p) => new RegExp(p.match).test(host)) || null
  );

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
