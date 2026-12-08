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
  title: string | null; // specialist title exactly as on the SMC register, or null
  titleConfirmed: boolean; // false: the title is NOT shown on the website yet
  photo?: string; // file name inside this site's assets folder
  role?: string; // plain description of the role, only for people who are not doctors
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
    // Hospital emergency line shown on the Contact page (as on the current site).
    phone: '+65 6535 8833',
    phoneLink: 'tel:+6565358833',
    note: '24 hrs international service',
  },
  // Hours as published on the current Contact page.
  hours: [
    { days: 'Monday to Friday', opens: '09:00', closes: '17:30', label: '9:00am to 5:30pm', schemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
    { days: 'Saturday', opens: '09:00', closes: '12:30', label: '9:00am to 12:30pm', schemaDays: ['Saturday'] },
    { days: 'Sunday', opens: null, closes: null, label: 'Closed', schemaDays: [] },
  ],
  appointmentUrl: 'https://clinic.platomedical.com/book/ZHJzaGFua2Fy/9d7e83a91fdb4c74b30a37c8b427d161',
  analyticsId: 'G-LYXCDC2595',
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
      photo: 'dr-sriram-shankar.jpg',
    },
    {
      slug: 'dr-bhavani-sriram',
      name: 'Dr Bhavani Sriram',
      qualifications: 'MBBS, MRCP(UK), FAMS(Singapore)',
      // The current site says "Paediatric Practitioner". Not an SMC title. Waiting for the SMC register check.
      title: null,
      titleConfirmed: false,
      photo: 'dr-bhavani-sriram.jpg',
    },
    {
      slug: 'dr-darren-lee',
      name: 'Dr Darren Hai Liang Lee',
      qualifications: 'MB, BCh, BAO, BA (University of Dublin), MRCSEd and MRCS(Glasgow)',
      // The current site says "Adult Cardiothoracic Surgeon". Waiting for the SMC register check.
      title: null,
      titleConfirmed: false,
      photo: 'dr-darren-lee.jpg',
    },
  ] as Doctor[],
  team: [
    { name: 'Ms Manjit Kaur', role: 'Clinic Manager and Head Nurse', photo: 'ms-manjit-kaur.jpg' },
  ],
};

export type Clinic = typeof clinic;

/** The title to show for a doctor, or null while the title is unconfirmed. */
export function shownTitle(d: Doctor): string | null {
  return d.titleConfirmed ? d.title : null;
}
