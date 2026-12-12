import { describe, expect, it } from 'vitest';
import { splitIntoCarouselRows } from './carouselRows';

describe('splitIntoCarouselRows', () => {
  it('starts the top row at the beginning of the list and the bottom row from the middle', () => {
    const { top, bottom } = splitIntoCarouselRows(['A', 'B', 'C', 'D', 'E', 'F']);

    expect(top).toEqual(['A', 'B', 'C']);
    expect(bottom).toEqual(['D', 'E', 'F']);
  });

  it('gives the extra logo to the top row when the count is odd, without repeating any logo', () => {
    const { top, bottom } = splitIntoCarouselRows(['A', 'B', 'C', 'D', 'E']);

    expect(top).toEqual(['A', 'B', 'C']);
    expect(bottom).toEqual(['D', 'E']);
  });
});
