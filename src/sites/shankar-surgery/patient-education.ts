// Patient education: how the articles are grouped on /patient-education, and which one is the "start here" article.
// Each article's file says which group it belongs to (topic: ...). A group with no published article is not shown.
export const topics = [
  { id: 'journey', heading: 'Your visit and your surgery', blurb: 'Getting ready, what happens at each step, and recovery.' },
  { id: 'approach', heading: 'How we operate', blurb: 'The ways we reach the heart, and how the choice is made.' },
  { id: 'conditions', heading: 'Conditions we treat', blurb: 'Plain explanations of heart, lung and blood vessel conditions.' },
  { id: 'clinic', heading: 'From the clinic', blurb: 'Notes from Dr Sriram.' },
] as const;
export type TopicId = (typeof topics)[number]['id'];

// The article shown in the "Start here" panel at the top, once it is published.
export const startHere = 'your-heart-surgery-journey';
