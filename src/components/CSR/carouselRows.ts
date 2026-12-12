export function splitIntoCarouselRows<T>(items: T[]): { top: T[]; bottom: T[] } {
  const middle = Math.ceil(items.length / 2);
  return { top: items.slice(0, middle), bottom: items.slice(middle) };
}
