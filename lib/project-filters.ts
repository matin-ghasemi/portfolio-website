/** Offer topic filters whenever a tag can narrow the visible collection. */
type TaggedProject = { tags: readonly string[] };
const keyFor = (tag: string) => tag.trim().toLowerCase();

export function projectTagOptions(projects: readonly TaggedProject[]) {
  if (projects.length < 2) return [];
  const topics = new Map<string, { key: string; label: string; count: number }>();
  for (const project of projects) {
    const seen = new Set<string>();
    for (const tag of project.tags) {
      const key = keyFor(tag);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      const topic = topics.get(key) ?? { key, label: tag.trim(), count: 0 };
      topic.count++;
      topics.set(key, topic);
    }
  }
  // Omit tags shared by every project; selecting them would change nothing.
  return [...topics.values()].filter(topic => topic.count < projects.length)
    .sort((a, b) => a.label.localeCompare(b.label));
}

export function filterProjects<T extends TaggedProject>(projects: readonly T[], selected: string | null) {
  if (selected === null) return projects;
  return projects.filter(project => project.tags.some(tag => keyFor(tag) === selected));
}
