import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/** @typedef {{ goatcounter?: { count?: (vars: { path: string }) => void } }} GoatCounterWindow */

/**
 * Counts client-side route changes in GoatCounter. count.js (index.html) counts the first page
 * load itself, so the first render is skipped here to avoid counting it twice.
 */
export default function PageViews() {
  const { pathname } = useLocation();
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    const gc = /** @type {GoatCounterWindow} */ (/** @type {unknown} */ (window)).goatcounter;
    gc?.count?.({ path: window.location.pathname });
  }, [pathname]);

  return null;
}
