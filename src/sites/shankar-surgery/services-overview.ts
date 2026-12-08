// The Services overview: one short line per condition. Each line links to its own page once that page is
// published (a page in content/services without `draft: true`). Until then the line shows without a link,
// so the overview never points at a page that does not exist.
export interface ServiceLine { title: string; text: string; slug: string }
export interface ServiceGroup { id: string; heading: string; lines: ServiceLine[] }

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'adults',
    heading: 'Adults',
    lines: [
      { title: 'Coronary heart disease', text: 'Bypass surgery on a beating heart, using arterial grafts.', slug: 'coronary-bypass' },
      { title: 'Heart valve disorders', text: 'Valve repair where possible, or replacement.', slug: 'heart-valve-surgery' },
      { title: 'Aortic aneurysm', text: 'Aneurysm of the chest or abdominal aorta, valve sparing root repair, redo surgery.', slug: 'aortic-surgery' },
      { title: 'Lung and chest', text: 'Lung disease and tumours, chest wall defects, ECMO for lung failure.', slug: 'thoracic-surgery' },
    ],
  },
  {
    id: 'children',
    heading: 'Children',
    lines: [
      { title: 'Heart defects from birth', text: 'Antenatal counselling, complex defects and long term follow-up.', slug: 'childrens-heart-surgery' },
      { title: 'Hole in the heart', text: 'ASD and VSD repair, including defects found later in childhood.', slug: 'hole-in-the-heart' },
    ],
  },
  {
    id: 'more',
    heading: 'More',
    lines: [
      { title: 'Less invasive surgery', text: 'Smaller, carefully planned incisions, in adults and children.', slug: 'minimally-invasive-heart-surgery' },
      { title: 'Second opinions', text: 'An independent review of your reports and scans, and medico-legal opinions.', slug: 'second-opinion' },
    ],
  },
];
