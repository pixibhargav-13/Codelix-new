/* A post published since the last build must reach the page with its text,
   and nothing in it may break out of the script tag. */
import assert from "assert";
import { withRow } from "../api/post-page.js";

const SB = "https://x.supabase.co";
const shell = "<body><script>window.__INITIAL_DATA__ = {};</script>\n</body>";
const run = (html) => {
  const window = { __INITIAL_DATA__: { blogPosts: [{ slug: "old" }], caseStudies: [] } };
  new Function("window", html.match(/<script>(window\.__INITIAL_DATA__\.[\s\S]*?)<\/script>/)[1])(window);
  return window.__INITIAL_DATA__;
};

const content = "Costs $& and $1 </script><script>alert(1)</script> </body> \u2028";
const blog = withRow(shell, "blog", { slug: "new", content, cover_image_url: `${SB}/storage/v1/object/public/media/a.webp` }, SB);
assert.equal((blog.match(/<\/script>/g) || []).length, 2);
assert.equal(run(blog).blogPosts[0].content, content);
assert.equal(run(blog).blogPosts[0].cover_image_url, "/media/a.webp");
assert.equal(run(withRow(shell, "case", { slug: "cs", title: "T" }, SB)).caseStudies[0].cardTitle, "T");
console.log("post-page: ok");
