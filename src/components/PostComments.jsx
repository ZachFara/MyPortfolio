import { useEffect, useRef } from 'react';

// giscus stores each post's comments in a GitHub Discussion on this repo (see ADR 0007).
const GISCUS = {
  'data-repo': 'ZachFara/MyPortfolio',
  'data-repo-id': 'R_kgDOMe4ruQ',
  'data-category': 'Announcements',
  'data-category-id': 'DIC_kwDOMe4ruc4DNkwb',
  'data-mapping': 'pathname',
  'data-strict': '1',
  'data-reactions-enabled': '1',
  'data-emit-metadata': '0',
  'data-input-position': 'top',
  'data-theme': 'transparent_dark',
  'data-lang': 'en',
  'data-loading': 'lazy',
};

/** Comments and reactions at the end of a blog post, plus a plain email fallback. */
export default function PostComments() {
  const slot = useRef(/** @type {HTMLDivElement | null} */ (null));

  useEffect(() => {
    const el = slot.current;
    if (!el || el.hasChildNodes()) {
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    for (const [k, v] of Object.entries(GISCUS)) {
      script.setAttribute(k, v);
    }
    el.appendChild(script);
  }, []);

  return (
    <section className="post-comments" aria-labelledby="post-comments-title">
      <p className="eyebrow" id="post-comments-title">
        <span className="tick">◇</span> Comments
      </p>
      <p className="post-comments__note">
        Leave a reaction or comment below with your GitHub account, or email me at{' '}
        <a href="mailto:zfarahany193@gmail.com">zfarahany193@gmail.com</a>.
      </p>
      <div ref={slot} className="post-comments__thread" />
    </section>
  );
}
