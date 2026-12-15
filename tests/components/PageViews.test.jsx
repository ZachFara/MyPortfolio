import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, act } from '@testing-library/react';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import PageViews from '../../src/components/PageViews';

/** @type {(to: string) => void} */
let go = () => {};
function Nav() {
  go = useNavigate();
  return null;
}

/** @param {unknown} value */
const setGoatCounter = (value) => {
  /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (window)).goatcounter = value;
};

describe('PageViews', () => {
  afterEach(() => setGoatCounter(undefined));

  it('skips the first page load and counts each later route change', () => {
    const count = vi.fn();
    setGoatCounter({ count });
    render(
      <MemoryRouter initialEntries={['/']}>
        <Nav />
        <PageViews />
      </MemoryRouter>,
    );
    expect(count).not.toHaveBeenCalled();

    act(() => go('/cv'));
    act(() => go('/blog'));
    expect(count).toHaveBeenCalledTimes(2);
  });

  it('does nothing when count.js has not loaded', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Nav />
        <PageViews />
      </MemoryRouter>,
    );
    act(() => go('/cv')); // would throw if PageViews touched a missing goatcounter
  });
});
