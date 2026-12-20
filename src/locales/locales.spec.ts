import { describe, expect, it } from 'vitest';
import en from './en.json';
import vi from './vi.json';

/** Collects every key path, using [] for array elements. */
function keyPaths(value: unknown, prefix = ''): Set<string> {
  const paths = new Set<string>([prefix]);
  if (Array.isArray(value)) {
    value.forEach((item) => keyPaths(item, `${prefix}[]`).forEach((p) => paths.add(p)));
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      keyPaths(child, `${prefix}.${key}`).forEach((p) => paths.add(p));
    }
  }
  return paths;
}

describe('locales', () => {
  it('en and vi expose the same keys', () => {
    expect([...keyPaths(vi)].sort()).toEqual([...keyPaths(en)].sort());
  });

  it('en and vi list the same number of experience items and stack groups', () => {
    expect(vi.experience.items).toHaveLength(en.experience.items.length);
    expect(vi.stack.groups).toHaveLength(en.stack.groups.length);
  });
});
