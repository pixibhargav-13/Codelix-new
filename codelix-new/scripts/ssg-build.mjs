import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { createClient } from "@supabase/supabase-js";
import jsesc from "jsesc";
import Beasties from "beasties";
import { getGeneratedRoutes } from "../src/lib/route-config.js";
import { seoData } from "../src/lib/seoData.js";
import { INTRO_MEDIA, INTRO_SEEN_KEY } from "../src/lib/introGate.js";
import { createRouteCss } from "./route-css.mjs";
import { createPageDates } from "./page-dates.mjs";
import { caseStudyFromRow } from "../src/lib/caseStudyRow.js";
import { LOCAL_CASE_STUDIES } from "../src/data/localCaseStudies.js";
import { localMedia } from "../src/lib/media.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

import dotenv from "dotenv";
if (fs.existsSync(path.resolve(__dirname, "../.env.local"))) {
  dotenv.config({ path: path.resolve(__dirname, "../.env.local") });
} else {
  dotenv.config();
}

/* No fallbacks. These used to default to a different project's URL and a
   placeholder key, so a missing variable did not fail the build — it built
   against the wrong database, fetched nothing, and prerendered a site with
   no Supabase content at all. Failing loudly here is the point: the whole
   blog and case-study prerender depends on this connection. */
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    "\n❌ VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY must be set.\n" +
    "   Locally they come from .env.local; on Vercel from the project's\n" +
    "   environment variables. Without them nothing from Supabase — blog\n" +
    "   posts, case studies — reaches the prerendered HTML.\n"
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function build() {
  console.log("🚀 Starting SSG build process...");

  // 1. Fetch dynamic data from Supabase
  console.log("Fetching case studies from Supabase...");
  const { data: caseStudiesRows, error: caseStudiesError } = await supabase
    .from("case_studies")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false });

  /* storage images served from our own domain through /media (see src/lib/media.js) */
  /* the code-defined studies first, as useCaseStudies lists them */
  const caseStudiesRaw = caseStudiesRows && [
    ...LOCAL_CASE_STUDIES,
    ...caseStudiesRows.filter((r) => !LOCAL_CASE_STUDIES.some((l) => l.slug === r.slug)).map((r) => localMedia(r, supabaseUrl)),
  ];
  if (caseStudiesError) {
    console.error("❌ Error fetching case studies:", caseStudiesError.message);
  } else {
    console.log(`✅ Fetched ${caseStudiesRaw?.length || 0} case studies`);
  }

  console.log("Fetching blog posts from Supabase...");
  const { data: blogPostsRows, error: blogPostsError } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false });

  const blogPostsRaw = blogPostsRows?.map((r) => localMedia(r, supabaseUrl));
  if (blogPostsError) {
    console.error("❌ Error fetching blog posts:", blogPostsError.message);
  } else {
    console.log(`✅ Fetched ${blogPostsRaw?.length || 0} blog posts`);
  }

  /* Every blog post and case study lives only in Supabase now. A failed or
     empty read would publish a site with no blog and no case studies, so
     fail the build instead: Vercel then keeps the last good deploy live. */
  if (caseStudiesError || blogPostsError || !caseStudiesRaw?.length || !blogPostsRaw?.length) {
    throw new Error(
      `Supabase returned ${caseStudiesError ? "an error" : `${caseStudiesRaw?.length || 0} case studies`} and ${blogPostsError ? "an error" : `${blogPostsRaw?.length || 0} blog posts`}; refusing to build a site without them`
    );
  }

  /* the same mapping useCaseStudies applies in the browser, so the
     prerendered page and the one React hydrates are built from one object */
  const caseStudies = (caseStudiesRaw || []).map(caseStudyFromRow);

  const blogPosts = (blogPostsRaw || []).map((p) => ({
    id: `sb-${p.id}`,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt || "",
    date: p.published_at ? new Date(p.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "",
    readTime: p.read_time || "",
    image: p.cover_image_url || "",
    tags: p.tags?.length ? p.tags : ["All Articles"],
    content: p.content,
  }));

  /* useBlogPosts maps raw blog_posts rows itself (published_at,
     cover_image_url, read_time, updated_at…), so it is handed the rows as
     Supabase returns them. Passing the pre-mapped objects above left every
     Supabase post prerendered without its date, read time or cover. */
  const initialData = { caseStudies, blogPosts: blogPostsRaw || [] };

  // 2. Get all static routes
  const staticRoutes = getGeneratedRoutes();
  
  // 3. Append dynamic routes
  const dynamicRoutes = [
    ...caseStudies.map((cs) => `/case-study/${cs.slug}`),
    ...blogPosts.map((bp) => `/blog/${bp.slug}`),
  ];

  const allRoutes = [...new Set([...staticRoutes, ...dynamicRoutes])]; // Unique routes

  /* No route matches this path, so it renders NotFound (noindex) and is
     written to dist/404.html. Vercel serves that file with a real 404 status
     for any URL that isn't a prerendered page — previously vercel.json sent
     every unknown URL to the homepage with a 200, which Google reports as a
     soft 404 and which handed junk URLs an indexable copy of the homepage. */
  const NOT_FOUND_ROUTE = "/404";
  
  // 4. Load the generated HTML template and SSR render function
  const templatePath = path.resolve(__dirname, "../dist/index.html");
  const template = fs.readFileSync(templatePath, "utf-8");

  /* Per-route stylesheets (cssCodeSplit). The template already links the
     entry's CSS; each page adds the CSS of its own route chunk. The manifest
     is removed from dist afterwards — it is a build artefact, not something
     to publish. */
  const manifestDir = path.resolve(__dirname, "../dist/.vite");
  const manifest = JSON.parse(fs.readFileSync(path.join(manifestDir, "manifest.json"), "utf-8"));
  const routeCss = createRouteCss({
    appFile: path.resolve(__dirname, "../src/App.jsx"),
    srcDir: path.resolve(__dirname, "../src"),
    manifest,
  });
  const pageDates = createPageDates(path.resolve(__dirname, ".."));
  /* after the LAST entry stylesheet: a page's own CSS overrides the shared
     base, so it has to come after it — the same order Vite gives it when
     the route chunk loads on client-side navigation */
  const entryCssLinks = [...template.matchAll(/<link rel="stylesheet"[^>]*href="\/assets\/[^"]+\.css"[^>]*>/g)];
  if (!entryCssLinks.length) throw new Error("No entry stylesheet link in dist/index.html");
  const entryCssLink = entryCssLinks[entryCssLinks.length - 1];
  
  // The server entry file generated by Vite
  const serverEntryPath = path.resolve(__dirname, "../dist-server/entry-server.js");
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  console.log(`Pre-rendering ${allRoutes.length} pages...`);

  /* window.__INITIAL_DATA__ used to carry every post and case study in full
     on every page — 240 KB, half to three quarters of each page's HTML. Only
     the post or case study a page is about needs its body; every other page
     shows them as cards and lists. So each route gets the full text of its
     own post or study only, and a page that reads neither list during the
     render gets neither. The same slimmed object is handed to render() as
     to the browser, so the prerendered markup and the page React hydrates
     are built from identical data. A slimmed record says so (partial: true):
     a reader who clicks through to it client-side lands on a detail page
     that must wait for the full copy from Supabase instead of rendering a
     body that isn't there. */
  const STUDY_DETAIL_FIELDS = ["overview", "outcomes", "challenges", "solutions", "snapshot", "challengeImages", "process", "resultsNote", "services", "features", "whyStack", "scalability", "quote"];
  const slimStudy = (cs) => ({ ...Object.fromEntries(Object.entries(cs).filter(([k]) => !STUDY_DETAIL_FIELDS.includes(k))), partial: true });
  const dataFor = (url) => {
    const blogSlug = (url.match(/^\/blog\/([^/]+)$/) || [])[1];
    const studySlug = (url.match(/^\/case-study\/([^/]+)$/) || [])[1];
    return {
      caseStudies: initialData.caseStudies.map((cs) => (cs.slug === studySlug ? cs : slimStudy(cs))),
      blogPosts: initialData.blogPosts.map((p) => (p.slug === blogSlug ? p : { ...p, content: undefined, partial: true })),
    };
  };
  /* records which lists the render actually reads */
  const recording = (data) => {
    const used = new Set();
    const view = {};
    for (const key of Object.keys(data)) {
      Object.defineProperty(view, key, { enumerable: true, get: () => (used.add(key), data[key]) });
    }
    return { view, used };
  };
  const serialize = (data) => jsesc(data, { isScriptContext: true, json: true, wrap: true });

  /* A post or case study published after the last deploy has no file of its
     own yet, so vercel.json rewrites its URL to a fallback page. That used to
     be index.html, i.e. the HOMEPAGE's prerendered HTML: the post then
     carried the homepage's canonical, description and og:image in <head>
     ahead of its own (React adds its tags but never removes static ones), so
     Google saw two canonicals, the first pointing at "/". This shell is the
     bare template instead: only site-wide tags, an empty #root (main.jsx
     mounts fresh rather than hydrating) and the page then adds its own SEO
     tags as the only ones. It stops mattering for a post at the next deploy,
     which prerenders it. */
  const preconnectLink = `<link rel="preconnect" href="${new URL(supabaseUrl).origin}" crossorigin>`;
  fs.writeFileSync(
    path.resolve(__dirname, "../dist/post-shell.html"),
    template
      .replace("</head>", `${preconnectLink}\n</head>`)
      .replace("</body>", `<script>window.__INITIAL_DATA__ = ${serialize(dataFor("/post-shell"))};</script>\n</body>`)
  );
  console.log("✅ Wrote post-shell.html (fallback for posts published after this build)");

  for (const url of [...allRoutes, NOT_FOUND_ROUTE]) {
    try {
      const routeData = dataFor(url);
      const { view, used } = recording(routeData);
      const { appHtml, helmet } = render(url, view);

      let html = template;

      const pageCss = routeCss(url)
        .filter((href) => !template.includes(`href="${href}"`))
        .map((href) => `<link rel="stylesheet" crossorigin href="${href}">`)
        .join("\n");
      if (pageCss) html = html.replace(entryCssLink[0], `${entryCssLink[0]}\n${pageCss}`);

      /* the page's own chunk: preloaded from the head, and awaited by main.jsx
         before it hydrates, so the route hydrates in one pass. Otherwise the
         lazy route was still loading when Lenis set its context on mount,
         and React discarded the prerendered page for a client render —
         repainting the hero seconds after it was first shown. */
      /* not on the 404: it is also served for unknown /blog/ and /case-study/
         URLs, which route to other components */
      const routeChunk = url === NOT_FOUND_ROUTE ? null : routeCss.chunkFor(url);
      if (routeChunk) html = html.replace("</head>", `<link rel="modulepreload" crossorigin href="${routeChunk}" data-route-chunk>\n</head>`);

      /* react-helmet-async's context extraction returns nothing under React 19 -
         helmet comes back undefined and the SEO tags render inline into the app
         markup instead, which leaves them inside <div id="root">. A browser hoists
         them into <head> at hydration, so Google (which runs JS) has been fine;
         anything reading the HTML without executing it is not. That includes
         Lighthouse, which reports no meta description, and every social scraper -
         Facebook, LinkedIn, WhatsApp, Twitter - which sees no OG tags and renders
         a shared link with no title, description or preview image.

         So lift them into the head here. Copied rather than moved: renderToString
         emitted them as ordinary children, so React expects them at those
         positions when it hydrates and removing them would mismatch every page. */
      const hoistable = [
        ...(appHtml.match(/<title>[\s\S]*?<\/title>/g) || []),
        ...(appHtml.match(/<meta\b[^>]*?>/g) || []),
        ...(appHtml.match(/<link\b[^>]*?rel="(?:canonical|preload)"[^>]*?>/g) || []),
      ];
      const helmetTags = helmet
        ? `
        ${helmet.title?.toString() || ''}
        ${helmet.meta?.toString() || ''}
        ${helmet.link?.toString() || ''}
      `
        /* data-ssr marks these copies so main.jsx can remove them just before
           hydrating: React adds its own title/meta/link to <head> and does not
           adopt ones already there, so without this every tag was in the
           head twice once the page had loaded */
        : hoistable.map((tag) => tag.replace(/^<(title|meta|link)\b/, '<$1 data-ssr=""')).join(String.fromCharCode(10));

      /* Nineteen page components read from Supabase the moment they mount, and
         the first of those requests pays for a DNS lookup and a TLS handshake
         to an origin the browser has never seen. Nothing in the markup hints at
         that origin, so the connection cannot start until the bundle has parsed
         and a component has asked for data — measured at about half a second
         into the load. A preconnect moves the handshake into that window
         instead of after it. crossorigin because these are CORS fetches; the
         hint has to match the request or the browser opens a second
         connection. Injected from the env var rather than hardcoded, so it
         stays correct if the project URL changes. */
      const preconnect = `<link rel="preconnect" href="${new URL(supabaseUrl).origin}" crossorigin>`;
      html = html.replace('</head>', `${preconnect}\n</head>`);

      // Inject helmet tags before </head>
      if (helmetTags) {
        html = html.replace('</head>', `${helmetTags}\n</head>`);
      }

      /* Moved, not copied. The note above used to say these had to stay in the
         body or hydration would mismatch every page; that turns out not to be
         how React 19 behaves. It hoists title/meta/link into <head> itself on
         the client, takes ownership of the copies there, and leaves whatever
         was rendered inline in the body untouched — a client-side navigation
         updates <head> correctly while the body copy keeps the previous
         page's title forever. So they are not hydration anchors, they are
         orphans: invalid inside <body>, never read, never updated. */
      const bodyHtml = hoistable.reduce((acc, tag) => acc.replace(tag, ''), appHtml);

      // Inject the rendered app HTML
      html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);

      /* The homepage intro mounts from a React effect, which only runs after
         hydration — so the prerendered page painted first and the plate
         dropped over it a moment later, producing a visible flash of the
         homepage. This paints the plate in the markup itself, before any JS
         runs, and PageLoader removes it once its own plate is on screen.
         Homepage only: every other route must never be covered. The inline
         timeout is a safety net so a JS failure can't leave the site hidden.

         The plate only shows where the intro will actually play — desktop
         (INTRO_MEDIA), first visit this session. Anywhere else it used to
         cover the prerendered page until the JS had loaded and hydrated,
         holding back the first paint for nothing. */
      /* Mobile intro: the desktop intro's look (glow, logo, "We live in IT",
         caption row, hairline, circle reveal) as pure CSS in the homepage
         HTML, for phones and touch devices, where the React intro never
         plays (see INTRO_MEDIA). It starts with the first paint instead of
         waiting for the JS, runs about 2.2s, never holds the hero (the page
         renders underneath at full opacity), plays once per session (its
         own key, so it can't touch the desktop gate), and is skipped under
         prefers-reduced-motion. An inline script removes it when done. The
         reveal radius starts below zero: at 0% the mask's 6% soft edge left a
         see-through hole behind the logo before the reveal began. */
      const MOBILE_INTRO_KEY = "codelix_intro_seen_m";
      const logoFile = fs.readdirSync(path.resolve(__dirname, "../dist/assets")).find((f) => /^codelix-logo-.*\.webp$/.test(f));
      const mobileIntro = !logoFile ? "" : `
  <style>
  @property --plm-r{syntax:"<length-percentage>";inherits:false;initial-value:-8%}
  #pl-m{display:none}
  @media not all and ${INTRO_MEDIA}{@media (prefers-reduced-motion:no-preference){
  #pl-m{display:flex;position:fixed;inset:0;z-index:9998;align-items:center;justify-content:center;flex-direction:column;gap:22px;background:radial-gradient(circle at 50% 46%,rgba(62,125,252,.2),rgba(62,125,252,.05) 34%,transparent 62%),#050507;-webkit-mask-image:radial-gradient(circle at 50% 46%,transparent var(--plm-r),#000 calc(var(--plm-r) + 6%));mask-image:radial-gradient(circle at 50% 46%,transparent var(--plm-r),#000 calc(var(--plm-r) + 6%));animation:plm-iris .9s cubic-bezier(.87,0,.13,1) 1.35s forwards}
  #pl-m img{display:block;width:clamp(150px,46vw,210px);height:auto;opacity:0;transform:translateY(40%);filter:blur(8px);animation:plm-rise .75s cubic-bezier(.16,1,.3,1) .05s forwards}
  #pl-m b{font:500 clamp(18px,6.4vw,26px)/1.1 "NoiGroteskFix","NoiGroteskFallback",system-ui,sans-serif;letter-spacing:-.02em;color:#f2f0ec;opacity:0;transform:translateY(60%);animation:plm-rise .6s cubic-bezier(.16,1,.3,1) .35s forwards}
  #pl-m b i{font-style:normal;color:#6f9dff}
  #pl-m s{position:absolute;left:5vw;right:5vw;bottom:52px;display:flex;justify-content:space-between;font:10px/1 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;color:rgba(242,240,236,.45);opacity:0;animation:plm-fade .4s ease .2s forwards}
  #pl-m u{position:absolute;left:5vw;right:5vw;bottom:38px;height:1px;background:rgba(242,240,236,.12);overflow:hidden}
  #pl-m u:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#3e7dfc,#8cb6ff);transform:scaleX(0);transform-origin:left;animation:plm-bar 1.05s ease-in-out .2s forwards}
  #pl-m.out img,#pl-m.out b,#pl-m.out s,#pl-m.out u{transition:opacity .3s ease}
  @keyframes plm-rise{to{opacity:1;transform:none;filter:none}}
  @keyframes plm-fade{to{opacity:1}}
  @keyframes plm-bar{to{transform:scaleX(1)}}
  @keyframes plm-iris{0%{--plm-r:-8%}100%{--plm-r:160%}}
  }}
  </style>
  <div id="pl-m" aria-hidden="true"><img src="/assets/${logoFile}" alt="" width="544" height="188"><b>We live in <i>IT</i></b><s><span>Codelix IT Solutions</span><span>Ahmedabad, India</span></s><u></u></div>
  <script>(function(){var e=document.getElementById('pl-m');if(!e)return;function rm(){if(e&&e.parentNode)e.parentNode.removeChild(e);}if(getComputedStyle(e).display==='none'){rm();return;}try{if(sessionStorage.getItem(${JSON.stringify(MOBILE_INTRO_KEY)})==='1'){rm();return;}sessionStorage.setItem(${JSON.stringify(MOBILE_INTRO_KEY)},'1');}catch(x){}if(!(window.CSS&&CSS.registerProperty)){setTimeout(function(){e.style.transition='opacity .5s';e.style.opacity='0';},1400);}setTimeout(rm,2400);})()</script>`;
      if (url === "/") {
        html = html.replace(
          "<body>",
          `<body>
  <style>#pl-preboot{display:none}@media ${INTRO_MEDIA}{#pl-preboot{display:block;position:fixed;inset:0;z-index:9998;background:radial-gradient(circle at 50% 46%,rgba(62,125,252,.12),rgba(62,125,252,.03) 30%,transparent 55%),#050507}#pl-preboot i{position:absolute;left:5vw;right:5vw;bottom:40px;height:1px;background:rgba(242,240,236,.12);overflow:hidden}#pl-preboot i:after{content:"";position:absolute;top:0;bottom:0;width:30%;background:linear-gradient(90deg,transparent,#6f9dff,transparent);animation:pl-pre 1.4s ease-in-out infinite}@keyframes pl-pre{from{transform:translateX(-100%)}to{transform:translateX(340%)}}}@media ${INTRO_MEDIA} and (prefers-reduced-motion:reduce){#pl-preboot i:after{animation:none}}</style>
  <div id="pl-preboot"><i></i></div>${mobileIntro}
  <script>(function(){var e=document.getElementById('pl-preboot');function rm(){if(e&&e.parentNode)e.parentNode.removeChild(e);}try{if(sessionStorage.getItem(${JSON.stringify(INTRO_SEEN_KEY)})==="1")rm();}catch(x){}setTimeout(rm,4000);})()</script>`
        );
      }

      // Inject the initial data before closing body: only the lists read
      const pageData = Object.fromEntries([...used].map((key) => [key, routeData[key]]));
      html = html.replace(
        '</body>',
        `<script>window.__INITIAL_DATA__ = ${serialize(pageData)};</script>\n</body>`
      );

      /* the more specific schema.org page types; everything else is a WebPage */
      const PAGE_TYPES = {
        "/about": "AboutPage",
        "/team": "AboutPage",
        "/contact": "ContactPage",
        "/blog": "CollectionPage",
        "/case-study": "CollectionPage",
        "/work": "CollectionPage",
      };
      /* WebPage markup with the page's dates, for every page that is not a
         post (posts carry their own Article/BlogPosting dates from
         Supabase) and not the 404 */
      /* a post rendered from the built-in fallback data (no Supabase row)
         has no dates of its own — it gets the WebPage dates instead */
      const isDatedPost = /^\/(blog|case-study)\/[^/]+$/.test(url) && html.includes('"datePublished"');
      if (!isDatedPost && url !== NOT_FOUND_ROUTE) {
        const dates = pageDates(routeCss.sourceFor(url));
        const title = (html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/) || [])[1];
        const pageUrl = `https://www.codelixitsolutions.com${url === "/" ? "/" : url}`;
        const webPage = {
          "@context": "https://schema.org",
          "@type": PAGE_TYPES[url] || "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: title ? title.replace(/&amp;/g, "&").replace(/&#x27;/g, "'") : undefined,
          inLanguage: "en",
          isPartOf: { "@id": "https://www.codelixitsolutions.com/#website" },
          about: { "@id": "https://www.codelixitsolutions.com/#organization" },
          publisher: { "@id": "https://www.codelixitsolutions.com/#organization" },
          datePublished: dates?.published,
          dateModified: dates?.modified,
          /* /team is about the founders, defined (with these @ids) in the
             organisation node in index.html */
          mainEntity: url === "/team"
            ? [{ "@id": "https://www.codelixitsolutions.com/team#manas-vadodaria" }, { "@id": "https://www.codelixitsolutions.com/team#kushal-mungalpara" }]
            /* service, industry and product pages: the page is about its Service node */
            : html.includes(`"${pageUrl}#service"`) || html.includes(`"${pageUrl}#software"`)
              ? { "@id": `${pageUrl}${html.includes(`"${pageUrl}#service"`) ? "#service" : "#software"}` }
              : undefined,
        };
        html = html.replace(
          "</head>",
          `<script type="application/ld+json">${JSON.stringify(webPage).replace(/</g, "\\u003c")}</script>\n</head>`
        );
      }

      if (url === NOT_FOUND_ROUTE) {
        fs.writeFileSync(path.resolve(__dirname, "../dist/404.html"), html);
        console.log(`✅ Prerendered 404.html`);
        continue;
      }

      // Save to physical file
      const isRoot = url === "/";
      const destDir = isRoot
        ? path.resolve(__dirname, "../dist")
        : path.resolve(__dirname, `../dist${url}`);
      
      if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
      }

      const destFile = path.resolve(destDir, "index.html");
      fs.writeFileSync(destFile, html);
      console.log(`✅ Prerendered ${url}`);

    } catch (error) {
      console.error(`❌ Error prerendering ${url}:`, error);
    }
  }

  // 5. Generate Sitemap
  console.log("Generating sitemap.xml...");
  /* lastmod tells Google which pages are worth revisiting — but only while
     it is true. Stamping every URL with the build date made all 111 pages
     claim to change on every deploy, and Google stops trusting a sitemap's
     lastmod once it sees that. Posts use their Supabase updated_at, other
     pages the last commit to their source (the same date as their WebPage
     dateModified); a page with neither gets no lastmod rather than a fake
     one. */
  const postDates = new Map(
    [...(caseStudiesRaw || []).map((r) => [`/case-study/${r.slug}`, r]), ...(blogPostsRaw || []).map((r) => [`/blog/${r.slug}`, r])]
      .map(([url, r]) => [url, r.updated_at || r.published_at])
  );
  const lastmodFor = (url) => {
    let date = postDates.get(url);
    if (!date) {
      try {
        date = pageDates(routeCss.sourceFor(url))?.modified;
      } catch {
        date = undefined;
      }
    }
    const d = date ? new Date(date) : null;
    return d && !isNaN(d) ? d.toISOString().slice(0, 10) : null;
  };
  /* a page carrying noindex has no business in the sitemap - the file would
     be asking Google to index exactly what the tag tells it not to */
  const sitemapRoutes = allRoutes.filter(
    (url) => !(seoData[url] && seoData[url].robots && seoData[url].robots.includes("noindex"))
  );
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapRoutes
  .map((url) => {
    const lastmod = lastmodFor(url);
    /* no changefreq/priority: Google ignores both. Posts stay listed here
       even though sitemap-posts.xml also lists them: the rebuild workflow
       (.github/workflows/rebuild-new-posts.yml) finds unbuilt posts by
       comparing the two files. */
    return `  <url>\n    <loc>https://www.codelixitsolutions.com${url}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ""}  </url>`;
  })
  .join('\n')}
</urlset>`;

  fs.writeFileSync(path.resolve(__dirname, "../dist/sitemap.xml"), sitemapXml);
  console.log("✅ Sitemap generated");

  writeLlmsFull(sitemapRoutes);
  writeLlmsIndex(sitemapRoutes);

  fs.rmSync(manifestDir, { recursive: true, force: true });

  await inlineCriticalCss(path.resolve(__dirname, "../dist"));

  console.log("🎉 SSG Build Complete!");
}

/* llms-full.txt: the text of every page in the sitemap, as plain Markdown,
   for AI assistants that read it (llms.txt is the short index). Built from
   the prerendered HTML, so it says exactly what the pages say. The city
   landing pages are left out, as they are from llms.txt. */
function writeLlmsFull(routes) {
  const dist = path.resolve(__dirname, "../dist");
  const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
  const text = (h) => decode(h
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>|<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<h([1-3])[^>]*>/gi, (m, l) => `\n\n${"#".repeat(Number(l) + 2)} `)
    .replace(/<\/h[1-3]>/gi, "\n")
    .replace(/<(p|li|tr|div|section|article)\b[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " "))
    .split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n");
  const parts = ["# Codelix IT Solutions: full site text", "", "Every page of https://www.codelixitsolutions.com in plain text. The short index is /llms.txt.", ""];
  const pages = [];
  for (const url of routes.filter((u) => !u.startsWith("/best-"))) {
    const file = path.join(dist, url === "/" ? "index.html" : `${url.slice(1)}/index.html`);
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, "utf8");
    const title = decode((html.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1] || url);
    const main = (html.match(/<main[\s\S]*<\/main>/i) || [""])[0];
    if (main) pages.push({ url, title, lines: text(main).split("\n") });
  }
  /* short lines repeated on 20+ pages are site chrome ("Book a consultation →",
     section labels), and bare step numbers say nothing on their own: about a
     fifth of the file, enough that AI fetchers cut it off before the content */
  const seen = new Map();
  for (const p of pages) for (const l of new Set(p.lines)) seen.set(l, (seen.get(l) || 0) + 1);
  const chrome = (l) => /^\d{1,2}$/.test(l) || (l.length < 90 && (seen.get(l) || 0) >= 20);
  for (const p of pages)
    parts.push(`## ${p.title}`, `URL: https://www.codelixitsolutions.com${p.url}`, "", p.lines.filter((l) => !chrome(l)).join("\n"), "", "---", "");
  fs.writeFileSync(path.join(dist, "llms-full.txt"), parts.join("\n"));
  console.log(`✅ llms-full.txt: ${pages.length} pages`);
}

/* llms.txt: the hand-written index in public/llms.txt, plus every guide, case
   study and service it doesn't already link, from each page's own title and
   description. New posts then appear after the next build instead of waiting
   for someone to edit the file. City pages stay out. */
function writeLlmsIndex(routes) {
  const dist = path.resolve(__dirname, "../dist");
  const file = path.join(dist, "llms.txt");
  if (!fs.existsSync(file)) return;
  const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  const SITE = "https://www.codelixitsolutions.com";
  const base = fs.readFileSync(file, "utf8").replace(/\s+$/, "");
  const out = [base, "", "## Complete index", "", "Every guide, case study and service page not listed above."];
  let added = 0;
  for (const [heading, prefix] of [["Guides", "/blog/"], ["Case studies", "/case-study/"], ["Services", "/services/"]]) {
    const rows = [];
    for (const url of routes.filter((u) => u.startsWith(prefix) && u.length > prefix.length)) {
      const page = path.join(dist, `${url.slice(1)}/index.html`);
      if (base.includes(`${SITE}${url})`) || !fs.existsSync(page)) continue;
      const html = fs.readFileSync(page, "utf8");
      const title = decode((html.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1] || url).replace(/\s*\|\s*Codelix( IT Solutions)?$/, "");
      const desc = decode((html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i) || [])[1] || "");
      rows.push(`- [${title}](${SITE}${url})${desc ? `: ${desc}` : ""}`);
    }
    if (rows.length) { out.push("", `### ${heading}`, "", ...rows); added += rows.length; }
  }
  fs.writeFileSync(file, out.join("\n") + "\n");
  console.log(`✅ llms.txt: ${added} pages added to the hand-written index`);
}

/* The global stylesheet (~120KB: index.css plus the homepage, services and
   service-detail styles every route shares) was render-blocking on every
   page, and on a phone it downloaded alongside the JS — first paint waited
   ~2s for it. Beasties inlines the rules each prerendered page actually uses
   into its <head> and loads the full stylesheets without blocking
   (media="print", switched to "all" on load), so a page paints as soon as
   its HTML arrives. The full files still load and stay cached, so states JS
   adds later (menus, reveals, modals) are styled as before. */
async function inlineCriticalCss(distDir) {
  const beasties = new Beasties({
    path: distDir,
    publicPath: "/",
    preload: "media",
    pruneSource: false,
    /* fonts are applied through CSS variables, which Beasties can't trace,
       so it never inlines their @font-face; index.html declares the brand
       font itself instead — and reduceInlineStyles must stay off, or
       Beasties strips that declaration as "unused" too */
    inlineFonts: false,
    reduceInlineStyles: false,
    /* the desktop intro loader (PageLoader, .pl-*) is mounted by JS, so it is
       not in the prerendered markup Beasties matches against; if the JS ran
       before the full stylesheet arrived it showed unstyled and pushed the
       hero down */
    allowRules: [/\.pl-/],
    preloadFonts: false,
    mergeStylesheets: true,
    compress: true,
    logLevel: "warn",
  });
  const pages = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) { if (entry.name !== "assets") walk(full); }
      else if (entry.name.endsWith(".html")) pages.push(full);
    }
  };
  walk(distDir);
  for (const file of pages) {
    fs.writeFileSync(file, await beasties.process(fs.readFileSync(file, "utf8")));
  }
  console.log(`✅ Inlined critical CSS into ${pages.length} pages`);
}

build().catch((err) => {
  console.error("SSG Build Failed:", err);
  process.exit(1);
});
