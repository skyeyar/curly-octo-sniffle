import { describe, it, expect } from 'vitest';
import { medalFor } from './medals';

describe('medalFor', () => {
  it('gives gold for 90 points or more', () => {
    expect(medalFor(95)).toBe('gold');
  });
  it('gives silver for 70 to 89 points', () => {
    expect(medalFor(75)).toBe('silver');
  });
  it('gives bronze for 50 to 69 points', () => {
    expect(medalFor(50)).toBe('bronze');
  });
  it('gives no medal under 50 points', () => {
    expect(medalFor(10)).toBe('none');
  });
});
