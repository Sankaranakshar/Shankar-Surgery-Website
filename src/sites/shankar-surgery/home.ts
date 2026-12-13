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
    'Dr Sriram Shankar is a cardiothoracic surgeon at Gleneagles Medical Centre, Singapore. Conventional and less invasive surgery, planned around each patient.',
  heroAlt: 'Dr Sriram Shankar seated at his desk in the clinic',
  heroCaption: 'Dr Sriram Shankar, Cardiothoracic Surgeon',
  areasHeading: 'What we treat',
  areas: [
    { go: 'See heart conditions', title: 'Heart disease', text: 'Surgery and care for conditions of the heart.', href: '/services#line-coronary-bypass' },
    { go: 'See blood vessel conditions', title: 'Blood vessel disease', text: 'Surgery and care for conditions of the blood vessels.', href: '/services#line-aortic-surgery' },
    { go: 'See lung conditions', title: 'Lung conditions', text: 'Surgery and care for conditions of the lungs and chest.', href: '/services#line-thoracic-surgery' },
    { go: 'See children’s conditions', title: 'Children’s heart surgery', text: 'Antenatal counselling, surgery for complex heart defects and long term follow-up.', href: '/services#children' },
  ],
  approachHeading: 'Why Shankar Surgery',
  approachIntro: 'What you can expect when you see us.',
  approach: [
    { lead: 'Unhurried consultations.', text: 'We take the time you need.' },
    { lead: 'A clear plan for each patient.', text: 'Observation, medicine or surgery, set out in your own plan.' },
    { lead: 'Less invasive surgery.', text: 'Used where it suits the patient.' },
    { lead: 'Patient education.', text: 'Guidance to help you keep good health.' },
  ],
  doctorsHeading: 'Our doctors and team',
  visitHeading: 'We are here to help you',
  visitText: 'Call during opening hours. In an emergency, call 995. After hours, for Dr Shankar\u2019s assistance, call +65 6535 8833.',
};
