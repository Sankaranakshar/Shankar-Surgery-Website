// Our Algorithm of Care: the seven steps, grouped in three phases. Wording only; the layout is src/components/CareSteps.astro.
// Shown on the About page. No praise words (see scripts/banned-words.json).
export const algorithm = {
  heading: 'Our Algorithm of Care',
  intro: 'Every patient gets a clear plan: observation, medical treatment or surgery. We call this our Algorithm of Care. It has seven steps in three phases.',
  // Know more buttons per phase: shown only once the article is published.
  phases: [
    {
      no: '01',
      title: 'Assessment & Plan',
      more: [{ slug: 'your-heart-surgery-journey', anchor: 'your-first-consultation' }],
      range: 'Steps 01 to 03',
      steps: [
        {
          n: '01',
          title: 'Thorough Consultation',
          text: 'On consulting us, we will conduct a thorough assessment and look at all relevant investigations.',
          link: { label: 'See how to book', href: '/your-visit#booking' },
        },
        {
          n: '02',
          title: 'Clinical Diagnosis',
          text: 'With the findings from the assessments and investigations done, we will arrive at a clinical diagnosis.',
        },
        {
          n: '03',
          title: 'Care & Surgical Options',
          text: 'We will offer you options in care and explain the risks and benefits of the surgical procedure.',
        },
      ],
    },
    {
      no: '02',
      title: 'Preparing for Surgery',
      more: [{ slug: 'your-heart-surgery-journey', anchor: 'getting-ready-for-surgery' }, { slug: 'paying-for-surgery-fees-medisave-and-insurance', label: 'Know more: costs' }],
      range: 'Steps 04 to 05',
      steps: [
        {
          n: '04',
          title: 'Pre-Surgery Arrangements',
          text: 'We will assist you in making all the required arrangements for the surgery, including financial counselling.',
        },
        {
          n: '05',
          title: 'Meet Your Care Team',
          text: 'Afterwards, we will bring you to meet the team who will look after you during and after your surgery.',
        },
      ],
    },
    {
      no: '03',
      title: 'Recovery & Aftercare',
      more: [{ slug: 'recovery-after-heart-surgery' }],
      range: 'Steps 06 to 07',
      steps: [
        {
          n: '06',
          title: 'Post-Surgery Updates',
          text: 'After surgery, we will provide regular updates on your surgery, health and recovery.',
        },
        {
          n: '07',
          title: 'Discharge & Rehabilitation',
          text: 'When it is time to be discharged, we will give you advice before you leave, a detailed discharge summary, and options for your rehabilitation after the operation.',
        },
      ],
    },
  ],
};
