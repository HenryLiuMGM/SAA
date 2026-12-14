/**
 * Placeholder copy for the design-direction mock. Real copy arrives later;
 * short UX labels (nav items, programme names, buttons) stay real so the
 * journey still reads. SEO metadata and JSON-LD keep using the real content.
 */

const WORDS =
  "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum curabitur pretium tincidunt lacus nulla gravida orci a odio nullam varius turpis et commodo pharetra est eros bibendum elit nec luctus magna felis sollicitudin mauris integer in mauris eu nibh euismod gravida".split(
    " ",
  );

function capitalise(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Deterministic run of `count` lorem words starting at `seed`. */
export function loremWords(count: number, seed = 0): string {
  const out: string[] = [];
  for (let i = 0; i < count; i += 1) {
    out.push(WORDS[(seed * 7 + i) % WORDS.length]);
  }
  return out.join(" ");
}

/** A sentence-case sentence ending in a full stop. */
export function loremSentence(count = 12, seed = 0): string {
  return `${capitalise(loremWords(count, seed))}.`;
}

/** A short paragraph built from a few sentences. */
export function loremParagraph(sentences = 3, seed = 0): string {
  return Array.from({ length: sentences }, (_, index) =>
    loremSentence(9 + ((seed + index) % 6), seed + index * 3),
  ).join(" ");
}

/** A short title-ish phrase, no full stop. */
export function loremTitle(count = 4, seed = 0): string {
  return capitalise(loremWords(count, seed));
}
