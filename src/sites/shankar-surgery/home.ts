// Text of the home page. Wording only; the layout is shared (src/pages/index.astro).
// Written from the current site's own words. No praise words (see scripts/banned-words.json).
export const home = {
  title: 'Heart, lung and blood vessel surgeon in Singapore',
  description:
    'Shankar Surgery: surgical care for adults and children with heart, lung and blood vessel conditions at Gleneagles Medical Centre, Singapore.',
  updated: '2026-12-08',
  eyebrow: 'Cardiothoracic and paediatric surgery, Singapore',
  heading: 'Heart, lung and blood vessel surgery for adults and children',
  lead:
    'Shankar Surgery provides surgical care for adults and children with heart, lung and blood vessel conditions, using both conventional and less invasive surgery. We are at Gleneagles Medical Centre, Singapore.',
  heroAlt: 'Adult and child hands holding a small red heart, with a stethoscope beside them',
  areasHeading: 'What we treat',
  areas: [
    { icon: 'heart', title: 'Heart disease', text: 'We manage patients with congenital heart disease and acquired valve and coronary disease.', href: '/services#adults' },
    { icon: 'vessel', title: 'Blood vessel disease', text: 'We manage major vascular disease, including aortic aneurysm in adults and Marfan’s and Loeys-Dietz syndrome in children.', href: '/services#adults' },
    { icon: 'lung', title: 'Lung conditions', text: 'We manage patients with lung disease, including tumours, and lung failure on ECMO, which supports breathing while the lung recovers.', href: '/services#adults' },
    { icon: 'child', title: 'Children’s heart surgery', text: 'We offer antenatal counselling, surgery for complex heart defects and long term follow-up care.', href: '/services#children' },
  ],
  approachHeading: 'Why Shankar Surgery',
  approachIntro: 'Our team of doctors helps you with your heart, lung and blood vessel problems.',
  approachImageAlt: 'A doctor pointing out parts of a heart model during a consultation',
  approach: [
    { lead: 'Unhurried consultations.', text: 'We take the time you need.' },
    { lead: 'A clear plan for each patient.', text: 'Observation, medical or surgical treatment, set out in an individual plan we call our Algorithm of Care.' },
    { lead: 'Less invasive surgery.', text: 'Every patient has individualised surgery, planned for the right access.' },
    { lead: 'Patient education.', text: 'We give guidance that helps you keep good health.' },
  ],
  doctorsHeading: 'Meet the doctors',
  visitHeading: 'We are here to help you',
  visitText: 'To ask a question or book an appointment, call the clinic during opening hours. After hours, email us.',
};
