import { useEffect, useState, useContext, useMemo } from "react";
import { selectRows } from "../../lib/supabaseRest";
import { InitialDataContext } from "../../lib/initialDataContext";
import { caseStudyFromRow, caseStudyCard } from "../../lib/caseStudyRow";
import { localMedia } from "../../lib/media.js";
import { LOCAL_CASE_STUDIES } from "../../data/localCaseStudies.js";


/* the code-defined studies (src/data/localCaseStudies.js) come first, then
   every published Supabase study that isn't one of them */
const LOCAL = LOCAL_CASE_STUDIES.map(caseStudyFromRow);
const LOCAL_SLUGS = new Set(LOCAL.map((cs) => cs.slug));
const withLocal = (rows) => [...LOCAL, ...rows.filter((cs) => !LOCAL_SLUGS.has(cs.slug))];

export function useCaseStudies() {
  const initialContext = useContext(InitialDataContext);
  /* every study is in Supabase (edited in the admin panel), newest first */
  const [studies, setStudies] = useState(() => withLocal(initialContext?.caseStudies || []));

  /* in flight until the Supabase read settles — a study published from the
     admin panel exists only there, so an unknown slug may still be arriving */
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    selectRows("case_studies", { eq: { published: true }, order: { column: "published_at", ascending: false } })
      .then(({ data, error }) => {
        /* An unmounted component is not a failure — it just means the
           reader navigated away before the request came back, which happens
           on every route change now that navigation is client-side. Only a
           real Supabase error is worth reporting. */
        if (!active) return;
        setLoading(false);
        if (error) {
          console.error("Supabase case_studies fetch error:", error);
          return;
        }
        const rows = (data || []).map((r) => caseStudyFromRow(localMedia(r)));
        /* the study the page came with stays even if the list lacks it:
           Googlebot can answer this read from an older cache (useBlogPosts) */
        const inHand = (initialContext?.caseStudies || []).filter((cs) => !cs.partial && !rows.some((r) => r.slug === cs.slug));
        setStudies(withLocal([...inHand, ...rows]));
      })
      .catch(() => { if (active) setLoading(false); });
    return () => { active = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { studies, loading };
}

/* every study as a grid card, in the same order */
export function useProjects() {
  const { studies } = useCaseStudies();
  return useMemo(() => studies.map(caseStudyCard), [studies]);
}

/* the service pages' "related work": the studies in one category, or a
   hand-picked list of slugs in that order */
export function useRelatedWork({ category, slugs }) {
  const projects = useProjects();
  const key = slugs ? slugs.join(",") : category;
  return useMemo(() => {
    const list = slugs
      ? slugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean)
      : projects.filter((p) => p.category === category);
    return list.map((p) => ({ tag: p.category, title: p.title, thumb: p.image, link: `/case-study${p.href}` }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects, key]);
}
