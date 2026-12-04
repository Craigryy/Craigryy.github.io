// The tags a project can have. Change the labels here; the keys are what index.md (and the admin) store.
export const TAGS = {
  api: 'APIs',
  crypto: 'Crypto',
  investment: 'Investment',
  'online-banking': 'Online banking',
  'e-commerce': 'E-commerce',
  shipping: 'Shipping & logistics',
  marketplace: 'Marketplace',
  social: 'Social app',
  publishing: 'Publishing',
  'web-app': 'Web app',
  devops: 'DevOps & tools',
};

export const tagLabel = (key) => TAGS[key] || key;

// Text the search box looks through: title, tagline, tags and stack.
export const searchText = (project) => {
  const { title, tagline, stack = [], tags = [] } = project.data;
  return [title, tagline, ...tags.map(tagLabel), ...tags, ...stack].join(' ').toLowerCase();
};

// Projects that share a tag with this one, most shared tags first.
export const similarTo = (project, projects, limit = 3) => {
  const mine = new Set(project.data.tags || []);
  if (!mine.size) return [];
  return projects
    .filter((p) => p.id !== project.id)
    .map((p) => ({ p, shared: (p.data.tags || []).filter((t) => mine.has(t)).length }))
    .filter((x) => x.shared > 0)
    .sort((a, b) => b.shared - a.shared || a.p.data.order - b.p.data.order)
    .slice(0, limit)
    .map((x) => x.p);
};
