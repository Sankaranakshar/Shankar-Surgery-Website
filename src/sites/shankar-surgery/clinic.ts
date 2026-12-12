// CLINIC FACTS: the single place where the clinic's details are written down.
// Every page, the header, the footer and the hidden search data (structured data) read from here,
// so the details can never disagree with each other.
// Rules (WEBSITE-PLAN.md section 8):
//  - A doctor's specialist title is entered exactly as on the SMC register, and only once confirmed
//    (titleConfirmed: true). Until then no title is shown on the website.
//  - No reviews, ratings or testimonials anywhere.

export interface Doctor {
  slug: string;
  name: string; // as shown, with honorific
  qualifications: string;
  shortQualifications?: string; // for small cards where the full list is too long
  title: string | null; // specialist title exactly as on the SMC register, or null
  titleConfirmed: boolean; // false: the title is NOT shown on the website yet
  photo?: string; // file name inside this site's assets folder
  focus?: string; // where the face is in the photo, for cropping (CSS object-position), for example '70% 40%'
  languages?: string[]; // languages spoken with patients; given to search engines in the hidden data
  sameAs?: string[]; // the doctor's own public profiles
  searchOnlySameAs?: string[]; // more public profiles, given to search engines in the hidden data only, NEVER shown to visitors
  bio: string[]; // short biography, one string per paragraph (becomes a Markdown profile page in Phase B)
}

export const clinic = {
  // The key used to pick this site's folder. A second site would have its own folder and its own file like this one.
  siteId: 'shankar-surgery',
  name: 'Shankar Surgery',
  url: 'https://shankarsurgery.com',
  language: 'en-SG',
  description:
    'Shankar Surgery provides surgical care for adults and children with heart, lung and blood vessel conditions, at Gleneagles Medical Centre, Singapore.',

  address: {
    unit: '#02-03',
    building: 'Gleneagles Medical Centre',
    street: '6 Napier Road',
    city: 'Singapore',
    postalCode: '258499',
    country: 'SG',
  },
  phone: '+65 6479 7718',
  phoneLink: 'tel:+6564797718',
  email: 'healthyheart@shankarsurgery.com',
  emergency: {
    // After-hours number for Dr Shankar's assistance, shown on the Contact and Your visit pages (as on the current site). In an emergency the pages say to call 995 first.
    phone: '+65 6535 8833',
    phoneLink: 'tel:+6565358833',
    note: 'After hours, for Dr Shankar\u2019s assistance. 24 hrs international service.',
  },
  // Hours as published on the current Contact page.
  hours: [
    { days: 'Monday to Friday', opens: '09:00', closes: '17:30', label: '9:00am to 5:30pm', schemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
    { days: 'Saturday', opens: '09:00', closes: '12:30', label: '9:00am to 12:30pm', schemaDays: ['Saturday'] },
    { days: 'Sunday', opens: null, closes: null, label: 'Closed', schemaDays: [] },
  ],
  appointmentUrl: 'https://clinic.platomedical.com/book/ZHJzaGFua2Fy/9d7e83a91fdb4c74b30a37c8b427d161',
  analyticsId: 'G-LYXCDC2595',
  // Cloudflare Web Analytics (decision 6C). Paste the site token here once Akshar creates it in his Cloudflare account.
  cloudflareAnalyticsToken: null as string | null,
  // Profiles that belong to the clinic or Dr Sriram. Used for the structured data "sameAs" links.
  sameAs: [
    'https://www.gleneagles.com.sg/patient-services/specialists/profile/sriram-shankar',
    'https://www.youtube.com/user/rudram121',
    'https://sg.linkedin.com/in/drsriramshankar',
    // Google Business Profile: add its public address here once Akshar supplies it (not verified yet).
  ] as string[],
  logo: 'logo-heart.png',

  doctors: [
    {
      slug: 'dr-sriram-shankar',
      name: 'Dr Sriram Shankar',
      qualifications: 'MBBS, FRCS(Eng), FAMS(Singapore)',
      title: 'Cardiothoracic Surgeon',
      titleConfirmed: true,
      languages: ['English', 'Tamil', 'Hindi'],
      photo: 'dr-sriram-shankar.jpg',
      focus: '72% 38%',
      bio: [
        'Dr Sriram trained in adult cardiothoracic surgery and in heart surgery for children. In 1997 he helped establish heart surgery for children at KK Women\u2019s and Children\u2019s Hospital.',
      ],
      sameAs: [
        'https://www.gleneagles.com.sg/patient-services/specialists/profile/sriram-shankar',
        'https://www.youtube.com/user/rudram121',
        'https://sg.linkedin.com/in/drsriramshankar',
      ],
      // Hidden data only (Akshar, 10 Dec 2026: not to be shown to visitors). Opened and shown to mention him: AIA, Mount Alvernia, Thomson Medical. Raffles could not be opened by me (bot check), so it is from Akshar's list only.
      searchOnlySameAs: [
        'https://healthcare.aia.com.sg/aiaplus/specialist-detail/M05282E',
        'https://mtalvernia.sg/doctors/dr-sriram-shankar/',
        'https://www.thomsonmedical.com/find-an-expert/dr-sriram-shankar',
        'https://www.raffleshealthinsurance.com/raffles-shield-specialists/dr-sriram-shankar/',
      ],
    },
    {
      slug: 'dr-bhavani-sriram',
      name: 'Dr Bhavani Sriram',
      qualifications: 'MBBS, MRCP(UK), FAMS(Singapore)',
      // The current site says "Paediatric Practitioner". Not an SMC title. Waiting for the SMC register check.
      title: null,
      titleConfirmed: false,
      photo: 'dr-bhavani-sriram.jpg',
      focus: '28% 40%',
      bio: [
        'Dr Bhavani trained in paediatrics and neonatology. She established a clinic for people with Down\u2019s syndrome at KK Women\u2019s and Children\u2019s Hospital.',
      ],
    },
    {
      slug: 'dr-darren-lee',
      name: 'Dr Darren Hai Liang Lee',
      shortQualifications: 'MRCSEd and MRCS(Glasgow)',
      qualifications: 'MB, BCh, BAO, BA (University of Dublin), MRCSEd and MRCS(Glasgow)',
      // The current site says "Adult Cardiothoracic Surgeon". Waiting for the SMC register check.
      title: null,
      titleConfirmed: false,
      photo: 'dr-darren-lee.jpg',
      focus: '35% 50%',
      bio: [
        'Dr Lee was Clinical Lead Surgeon and Programme Director for the Endoscopic Harvest of Long Saphenous Vein (EVH) programme, as part of the departmental approach to minimally invasive cardiac surgery. He also expanded the programme to include endoscopic harvest of radial artery and of sural nerve, and established the expanded programme as a clinical service, with ongoing surveillance, training and standards.',
      ],
    },
  ] as Doctor[],
  team: [
    {
      name: 'Ms Manjit Kaur',
      role: 'Clinic Manager and Head Nurse',
      photo: 'ms-manjit-kaur.jpg',
      focus: '75% 55%',
      bio: [
        'Ms Kaur graduated in nursing in Singapore and has cared for patients with cardiovascular diseases for over 28 years, including children with heart disease. She offers nursing counselling and counselling on the costs of surgery, speaks English, Malay, Hindi, Punjabi and Bahasa, and supports patients both in and out of hospital.',
      ],
    },
  ],
};

export type Clinic = typeof clinic;

/** The title to show for a doctor, or null while the title is unconfirmed. */
export function shownTitle(d: Doctor): string | null {
  return d.titleConfirmed ? d.title : null;
}
