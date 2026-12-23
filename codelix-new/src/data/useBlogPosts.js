import { useEffect, useState, useContext } from "react";
import { selectRows } from "../lib/supabaseRest";
import { InitialDataContext } from "../lib/initialDataContext";
import { toISODate as isoDate } from "../lib/isoDate.js";
import { localMedia } from "../lib/media.js";

/* Every list of posts (blog page, related articles, sitemap page) shows the
   newest first. Database posts carry an ISO published_at, the built-in
   ones a "20 October 2024" string; both go through the same parser. Posts
   from the same day keep the later-written one first (higher id). */
const timeOf = (p) => { const iso = isoDate(p.publishedAt || p.date); return iso ? Date.parse(iso) : 0; };
const newestFirst = (list) =>
  [...list].sort((a, b) => timeOf(b) - timeOf(a) || (typeof a.id === "number" && typeof b.id === "number" ? b.id - a.id : 0));

/* a post saved in the admin panel without a cover still gets a picture */
const FALLBACK_COVER = "/og/blog.png";

/* Posts from scripts/publish-blog-post.mjs store the on-site banner
   (<name>.banner.webp) as cover_image_url, with the link-preview card next
   to it as <name>.share.webp. Covers uploaded in the admin panel are used
   for both. */
const shareImageFor = (url) => (url ? url.replace(/\.banner\.webp$/, ".share.webp") : undefined);

/* dates print in the site's own time zone, so the prerender (built in UTC)
   and every visitor's browser agree on the day; otherwise a post published
   at 10:00 IST showed one date in the HTML and another after hydration, and
   React threw #418 (text mismatch) for visitors west of UTC */
export const SITE_TZ = "Asia/Kolkata";

const LIST = "\u0000list";
const LIST_COLUMNS = "id,slug,title,excerpt,published_at,updated_at,read_time,cover_image_url,tags";

const postFromRow = (p) => ({
  id: `sb-${p.id}`,
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt || "",
  date: p.published_at
    ? new Date(p.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: SITE_TZ })
    : "",
  readTime: p.read_time || "",
  image: p.cover_image_url || FALLBACK_COVER,
  /* the fallback above is a generic picture, fine for a card in a list and
     wrong for a link preview */
  coverImage: shareImageFor(p.cover_image_url),
  /* the raw timestamp, kept alongside the display string:
     article:published_time has to be ISO 8601, and "1 January 2026" is not */
  publishedAt: p.published_at || undefined,
  /* last edited (Supabase keeps updated_at current) — dateModified */
  updatedAt: p.updated_at || undefined,
  tags: p.tags?.length ? p.tags : ["All Articles"],
  content: p.content,
});

/* contentFor: the slug of the post being read, whose text is needed */
export function useBlogPosts({ contentFor } = {}) {
  const initialContext = useContext(InitialDataContext);
  
  // Format the raw SSG data (if any) and merge with static blogs
  const [posts, setPosts] = useState(() => {
    let ssgPosts = [];
    if (initialContext?.blogPosts && initialContext.blogPosts.length > 0) {
      /* prerendered pages carry only their own post's body (ssg-build) */
      ssgPosts = initialContext.blogPosts.map((p) => ({ ...postFromRow(p), partial: p.partial || undefined }));
    }
    return newestFirst(ssgPosts);
  });

  /* Whether the Supabase read is still in flight. A post published from the
     admin panel exists only in Supabase, so until this settles a slug we
     can't find might still be on its way — which is the difference between
     "no such article" and "not loaded yet". */
  /* which request has settled: the open post's slug (or LIST for pages that
     need no text). Tracked per slug so that moving from one post to another
     reads as loading again until the new post's text is in. */
  const want = contentFor || LIST;
  const [settledFor, setSettledFor] = useState(null);
  const loading = settledFor !== want;

  useEffect(() => {
    let active = true;
    /* Every column except the article text. Lists, cards and related posts
       never show it, and fetching it for every post on every page was ~120KB
       on each blog post. The one post being read gets its text below. */
    selectRows("blog_posts", { select: LIST_COLUMNS, eq: { published: true }, order: { column: "published_at", ascending: false } })
      .then(async ({ data, error }) => {
        if (!active) return;
        if (error || !data || data.length === 0) { setSettledFor(want); return; }
        let fromSupabase = data.map((r) => postFromRow(localMedia(r)));
        /* the open post's text: already in hand when the page was prerendered
           for it, otherwise one small request for that column only */
        if (contentFor) {
          const open = fromSupabase.find((p) => p.slug === contentFor);
          const inHand = posts.find((p) => p.slug === contentFor && p.content != null);
          if (open && inHand) open.content = inHand.content;
          /* Googlebot answers this read from its cache, so the list can be
             older than the post. Dropping the post then showed NotFound, and
             its noindex kept five new posts out of Google (Dec 2026). */
          else if (inHand) fromSupabase.push(inHand);
          else if (open) {
            const { data: rows } = await selectRows("blog_posts", { select: "content", eq: { slug: contentFor, published: true } });
            if (!active) return;
            if (rows?.[0]?.content != null) open.content = localMedia(rows[0]).content;
          }
        }
        /* a post with no text loaded is a card, not a readable article */
        fromSupabase = fromSupabase.map((p) => (p.content == null ? { ...p, partial: true } : p));
        setPosts(newestFirst(fromSupabase));
        setSettledFor(want);
      })
      /* a rejected request must still end the loading state, or an unknown
         slug would spin forever instead of reporting itself as missing */
      .catch(() => { if (active) setSettledFor(want); });
    return () => { active = false; };
    /* runs once per post page; the prerendered posts are read from the first
       render's state on purpose */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentFor, want]);

  return { posts, loading };
}

// kept here so existing imports keep working; the parser lives in lib/isoDate.js
export { toISODate } from "../lib/isoDate.js";
