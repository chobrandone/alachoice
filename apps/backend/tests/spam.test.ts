import { describe, it, expect } from 'vitest';
import { looksLikeSpam } from '../src/services/submission.service.js';

describe('looksLikeSpam content heuristic', () => {
  it('passes genuine business inquiries', () => {
    expect(looksLikeSpam('Hello, we would like to discuss an event in Douala.')).toBe(false);
    expect(looksLikeSpam('Please see our company at https://acme.com — can you help?')).toBe(false);
    expect(looksLikeSpam('Our site is www.acme.com and brochure at acme.com/pdf')).toBe(false);
    expect(looksLikeSpam(undefined)).toBe(false);
    expect(looksLikeSpam('')).toBe(false);
  });

  it('flags link-flooded spam', () => {
    const spam =
      'Buy now http://a.ru http://b.cn http://c.xyz http://d.top http://e.shop http://f.online';
    expect(looksLikeSpam(spam)).toBe(true);
  });

  it('flags BBCode link markup', () => {
    expect(looksLikeSpam('Great post! [url=http://spam.ru]cheap meds[/url]')).toBe(true);
    expect(looksLikeSpam('[link=http://x.cn]x[/link]')).toBe(true);
  });
});
