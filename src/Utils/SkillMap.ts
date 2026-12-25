// Works out where each skill was used, from the tags of the jobs and projects.

export interface Place {
  id: string;
  name: string;
  note: string;
  /** Leave out when there is nothing public to open. */
  href?: string;
  tags: string[];
}

/** The skill a tag stands for: "Next.js 16" is Next.js, and other names come from the aliases. */
export const skillFor = (tag: string, aliases: Record<string, string>) => {
  const name = tag.replace(/ \d+$/, "");
  return aliases[name] ?? name;
};

/** Ids of the places that list the skill. */
export const placesFor = (skill: string, places: Place[], aliases: Record<string, string>) =>
  places
    .filter(({ tags }) => tags.some((tag) => skillFor(tag, aliases) === skill))
    .map(({ id }) => id);

/** The middle of every skill row, with a caption above each group, and the height of them all. */
export const rowMiddles = (groupSizes: number[], captionHeight: number, rowHeight: number) => {
  const middles: number[] = [];
  let height = 0;
  for (const size of groupSizes) {
    height += captionHeight;
    for (let i = 0; i < size; i += 1) {
      middles.push(height + rowHeight / 2);
      height += rowHeight;
    }
  }
  return { middles, height };
};
