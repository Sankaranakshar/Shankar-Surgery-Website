// The Services overview: one short line per condition, in three groups. Each line links to its own page once
// that page is published (a page in content/services without `draft: true`). Until then the line shows without
// a link, so the overview never points at a page that does not exist.
// No dates ("since 1997") and no praise words here until Dr Sriram confirms them (see STATUS.md).
export type Audience = 'adults' | 'children' | 'all';
export interface ServiceLine { title: string; text: string; slug: string; article?: string; audience?: Audience } // audience: who the line is for; if left out it takes the group's // article: the patient education article its Know more button opens
export interface ServiceGroup { id: string; audience: Audience; kicker: string; heading: string; blurb: string; lines: ServiceLine[] }

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'adults',
    audience: 'adults',
    kicker: 'For adults',
    heading: 'Heart, blood vessels, lungs and chest',
    blurb: 'Conventional and less invasive surgery, planned around each patient.',
    lines: [
      { title: 'Coronary heart disease', text: 'In adults and children. Bypass surgery on a beating heart, using arterial grafts.', slug: 'coronary-bypass', audience: 'all', article: 'coronary-heart-disease-and-bypass-surgery' },
      { title: 'Heart valve disorders', text: 'Valve repair where possible, or replacement.', slug: 'heart-valve-surgery', audience: 'all', article: 'heart-valve-disease-repair-or-replacement' },
      { title: 'Aortic aneurysm', text: 'Aneurysm of the chest or abdominal aorta, valve sparing root repair, redo surgery.', slug: 'aortic-surgery', article: 'aortic-aneurysm-what-it-is-and-how-it-is-treated' },
      { title: 'Lung and chest', text: 'Lung disease and tumours, chest wall defects, ECMO for lung failure.', slug: 'thoracic-surgery', audience: 'all', article: 'lung-and-chest-conditions-in-adults-and-children' },
    ],
  },
  {
    id: 'children',
    audience: 'children',
    kicker: 'For children',
    heading: 'From before birth, through childhood',
    blurb: 'Care for the child and for the family, with long term follow-up.',
    lines: [
      { title: 'Heart defects from birth', text: 'Antenatal counselling, complex defects and long term follow-up.', slug: 'childrens-heart-surgery', article: 'heart-conditions-from-birth-including-holes-in-the-heart' },
      { title: 'Hole in the heart', text: 'ASD and VSD repair, including defects found later in childhood.', slug: 'hole-in-the-heart', article: 'hole-in-the-heart-asd-and-vsd' },
      { title: 'Lung and chest in children', text: 'Chest wall defects, windpipe problems and lung conditions present from birth.', slug: 'childrens-lung-and-chest', article: 'lung-and-chest-conditions-in-children' },
    ],
  },
  {
    id: 'more',
    audience: 'all',
    kicker: 'More',
    heading: 'How we operate, and second opinions',
    blurb: 'Whether you are choosing a surgeon or checking a plan you already have.',
    lines: [
      { title: 'Conventional surgery', text: 'Open heart surgery in the conventional way, including surgery on a beating heart.', slug: 'conventional-heart-surgery', article: 'conventional-heart-surgery' },
      { title: 'Less invasive surgery', text: 'Smaller, carefully planned incisions, in adults and children.', slug: 'minimally-invasive-heart-surgery', article: 'less-invasive-heart-surgery' },
      { title: 'Second opinions', text: 'An independent review of your reports and scans, and opinions for medico-legal cases.', slug: 'second-opinion', article: 'second-opinions-and-what-to-bring' },
    ],
  },
];
