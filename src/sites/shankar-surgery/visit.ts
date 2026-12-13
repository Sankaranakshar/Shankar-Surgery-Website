// Your visit: the wording, in one place. Layout is src/pages/your-visit.astro.
// Phone, email, address and hours are NOT here: they come from clinic.ts so they cannot disagree with the rest of the site.
// Page order: three steps (book, bring, consultation), then where and when, then costs, then emergencies.
export const visit = {
  steps: [
    {
      id: 'booking',
      n: 'Step 1',
      title: 'Booking',
      text: 'Book online, or call or email the clinic. You do not need a letter from another doctor. You can add remarks when you book online. This website has no form of its own, so no health details pass through it.',
    },
    {
      id: 'what-to-bring',
      n: 'Step 2',
      title: 'What to bring',
      // Two buttons side by side, so each says what it opens (two identical "Know more" buttons were confusing).
      more: [
        { slug: 'before-your-visit-using-ai-and-the-internet', label: 'Preparing for your visit' },
        { slug: 'second-opinions-and-what-to-bring', label: 'About second opinions' },
      ],
      text: 'Your reports, scans and treatment plan, if you have seen another doctor or want a second opinion.',
    },
    {
      id: 'at-the-consultation',
      n: 'Step 3',
      title: 'At the consultation',
      more: ['your-heart-surgery-journey'],
      text: 'The doctor reviews your tests and explains the condition and the choices, including whether surgery is needed. You and your family then decide on the way forward.',
      link: { label: 'Our approach to care', href: '/about#our-algorithm-of-care' },
    },
  ],
  // A short pointer only: the full animated Algorithm of Care is on the About page.
  care: {
    id: 'care-algorithm',
    title: 'Our Algorithm of Care',
    text: 'Every patient gets a clear plan: observation, medical treatment or surgery. It has seven steps in three phases.',
    link: { label: 'See all seven steps', href: '/about#our-algorithm-of-care' },
  },
  where: { id: 'where-and-when', title: 'Where and when' },
  fees: {
    id: 'fees-medisave-and-insurance',
    title: 'Fees, MediSave and insurance',
    text: 'Ms Manjit Kaur, our Clinic Manager and Head Nurse, offers counselling, where she walks you through all the costs of your surgery. Dr Sriram Shankar is on the panel of AIA, Prudential, AXA, Aviva, Alliance Medinet, Parkway Shenton and Singlife. Please check with your insurer. If you would like more information, call or email us.',
    more: 'paying-for-surgery-fees-medisave-and-insurance',
  },
  emergency: {
    id: 'in-an-emergency',
    title: 'In an emergency',
    // The number itself and its label come from clinic.emergency.
    text: 'Call 995 for an ambulance, or go to the nearest hospital emergency department. After hours, for Dr Shankar\u2019s assistance, call the number below.',
  },
  // Short labels for the jump pills under the intro (id, label).
  jump: [
    ['booking', 'Booking'],
    ['what-to-bring', 'What to bring'],
    ['at-the-consultation', 'Consultation'],
    ['care-algorithm', 'Care plan'],
    ['where-and-when', 'Find us'],
    ['fees-medisave-and-insurance', 'Fees'],
    ['in-an-emergency', 'Emergency'],
  ],
};
