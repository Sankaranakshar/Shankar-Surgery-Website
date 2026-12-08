// Text of the home page. Wording only; the layout is shared (src/pages/index.astro).
// Written from the current site's own words. No praise words (see scripts/banned-words.json).
export const home = {
  title: 'Heart, lung and blood vessel surgeon in Singapore',
  description:
    'Shankar Surgery: surgical care for adults and children with heart, lung and blood vessel conditions at Gleneagles Medical Centre, Singapore.',
  updated: '2026-12-08',
  eyebrow: 'Cardiothoracic and paediatric surgery, Singapore',
  headingMain: 'Heart, lung and blood vessel surgery for',
  headingAccent: 'adults and children.',
  lead:
    'Conventional and less invasive surgery for heart, lung and blood vessel conditions, at Gleneagles Medical Centre, Singapore.',
  heroAlt: 'Dr Sriram Shankar seated at his desk in the clinic',
  heroCaption: 'Dr Sriram Shankar, Cardiothoracic Surgeon',
  areasHeading: 'What we treat',
  areas: [
    { go: 'Adult services', title: 'Heart disease', text: 'Valve and coronary disease, and heart defects present from birth.', href: '/services#adults' },
    { go: 'Adult services', title: 'Blood vessel disease', text: 'Aortic aneurysm in adults, and Marfan’s and Loeys-Dietz syndrome in children.', href: '/services#adults' },
    { go: 'Adult services', title: 'Lung conditions', text: 'Lung disease, including tumours, and lung failure needing ECMO (breathing support).', href: '/services#adults' },
    { go: 'Children’s services', title: 'Children’s heart surgery', text: 'Antenatal counselling, surgery for complex heart defects and long term follow-up.', href: '/services#children' },
  ],
  approachHeading: 'Why Shankar Surgery',
  approachIntro: 'Our doctors help you with heart, lung and blood vessel problems.',
  approach: [
    { lead: 'Unhurried consultations.', text: 'We take the time you need.' },
    { lead: 'A clear plan for each patient.', text: 'Observation, medicine or surgery, set out in your own plan.' },
    { lead: 'Less invasive surgery.', text: 'Surgery planned for each patient.' },
    { lead: 'Patient education.', text: 'Guidance to help you keep good health.' },
  ],
  doctorsHeading: 'Our doctors and team',
  visitHeading: 'We are here to help you',
  visitText: 'Call during opening hours. After hours, email us.',
};
