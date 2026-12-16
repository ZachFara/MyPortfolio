import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import PostComments from '../../src/components/PostComments';

describe('PostComments', () => {
  it('loads giscus once for this repo and offers an email fallback', () => {
    const { container, getByRole } = render(<PostComments />);
    const scripts = container.querySelectorAll('script[src="https://giscus.app/client.js"]');
    expect(scripts).toHaveLength(1);
    expect(scripts[0]?.getAttribute('data-repo')).toBe('ZachFara/MyPortfolio');
    expect(getByRole('link', { name: /@gmail\.com/ })).toHaveAttribute(
      'href',
      'mailto:zfarahany193@gmail.com',
    );
  });
});
