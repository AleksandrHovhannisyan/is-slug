import { describe, it } from 'node:test';
import { strictEqual } from 'node:assert/strict';
import isSlug from './index.ts';

describe('isSlug', () => {
  it('returns false for invalid input', () => {
    // @ts-expect-error intentional invalid input
    strictEqual(isSlug(null), false);
    // @ts-expect-error intentional invalid input
    strictEqual(isSlug(undefined), false);
    // @ts-expect-error intentional invalid input
    strictEqual(isSlug(123), false);
    strictEqual(isSlug(''), false);
  });
  it('returns true for valid slugs', () => {
    strictEqual(isSlug('a-slugged-string'), true);
    strictEqual(isSlug('another-slugged-string'), true);
  });
  it('returns true for a string with no separators', () => {
    strictEqual(isSlug('abc'), true);
  });
  it('returns false if the string contains whitespace', () => {
    strictEqual(isSlug('a-slugged -string'), false);
    strictEqual(isSlug('a-slugged- string'), false);
    strictEqual(isSlug(' a-slugged-string'), false);
    strictEqual(isSlug('a-slugged-string '), false);
  });
  it('returns false for string starting with a separator', () => {
    strictEqual(isSlug('-not-a-slugged-word'), false);
  });
  it('returns false for string ending with a separator', () => {
    strictEqual(isSlug('not-a-slugged-word-'), false);
  });
  it('returns false for string containing consecutive separators', () => {
    strictEqual(isSlug('not-a--slug'), false);
  });
  it('returns false for string containing punctuation', () => {
    strictEqual(isSlug(`this-isn't-a-slug`), false);
  });
  it('supports custom separators', () => {
    strictEqual(isSlug('a_slugged_string', { separator: '_' }), true);
    strictEqual(isSlug('a-slugged-string', { separator: '_' }), false);
  });
  it('supports custom character sets as regex', () => {
    strictEqual(isSlug('0-1-2', { charset: /[a-z]/ }), false);
    strictEqual(isSlug('A-B-C', { charset: /[a-z]/ }), false);
    strictEqual(isSlug('a-b-c', { charset: /[a-z]/ }), true);
    strictEqual(isSlug('e-ee-eee', { charset: /[e]/ }), true);
    strictEqual(isSlug('a-aa-eee', { charset: /[e]/ }), false);
    strictEqual(isSlug('asdasd-asd-asdasdasd', { charset: /asd/ }), true);
    strictEqual(isSlug('asd-as-asd', { charset: /asd/ }), false);
    strictEqual(isSlug('e-ee-eee', { charset: new RegExp('[e]') }), true);
  });
});
