# Shankar Surgery website: search and AI-search audit

Date: 8 December 2026. Audited: the new local copy (Astro, identical to the Webflow preview), the Webflow preview, the live shankarsurgery.com, and how the clinic appears elsewhere on the web.

How the research was done, and its limits:
- Google blocked automated searches, so competitor rankings below are from **Bing (Singapore setting)**. Google's order will differ. Google Search Console numbers (from STATUS.md) are real Google data.
- AI answers were inferred from the sources AI tools draw on, not tested inside ChatGPT or Perplexity.
- Rules: read from the primary texts: the Healthcare Services (Advertisement) Regulations 2021, MOH's advertising FAQ (Oct 2023), and the SMC Ethical Code (2016 edition, plus the new edition that starts 1 January 2027, whose advertising section is unchanged).
- Anything not checked is marked "not verified".

---

## 1. Summary

1. **The website is not the problem people see first; other websites are.** For "dr sriram shankar", 4 of the top 6 results are hospital or directory profiles, mostly with no link to his site. Several are wrong: Thomson Medical and two directories call him a **cardiologist** (this matches the 332 Google searches for "dr shankar cardiologist"), one lists a New Zealand phone code, and Practo calls him a general surgeon.
2. **The site has almost no pages for Google to match specialist searches to.** There is one Services page with everything hidden in tabs. Competitors who rank have a separate page for each condition and operation (aortic aneurysm, hole in the heart, valve repair, and so on), each with 1,000 to 3,000 words.
3. **The aorta searches are winnable.** "Aorta surgeon singapore" is led by vascular surgeons' sites, including one thin site of about 600 words that ranks second. No cardiothoracic surgeon's site appears. Dr Sriram's real experience (aortic root repair, redo aortic surgery) is not on the site in a form Google or AI tools can use.
4. **AI tools do not mention him** for "aortic surgeon Singapore" or "paediatric heart surgeon Singapore", even though he helped set up children's heart surgery at KK Women's and Children's Hospital in 1997. When asked about him by name, they repeat an out-of-date "National Heart Centre" line from the Gleneagles profile.
5. **The new site is already a big technical step up.** On a simulated phone, the home page shows its main image in 2.9 seconds against 7.8 seconds on the live site (speed score 94 against 68). Going live on Cloudflare fixes most technical problems; the work left is content and the outside profiles.
6. **Two phrases on the site today breach MOH's banned-words list** and should change before go-live: "extensive experience" (Services) and "innovative centre" (About). See section 6.

---

## 2. Where the clinic stands today

| Search (Google, last 12 months) | Times shown | Average position |
|---|---|---|
| shankar surgery | not given | 1.9 |
| dr sriram shankar | 2,093 | 13.9 (page 2) |
| sriram shankar | 1,577 | 13.3 (page 2) |
| dr shankar cardiologist | 332 | not given |
| aorta surgeon singapore | 194 | 60.4 |
| heart surgeon singapore | 113 | 67.7 |
| cardiothoracic surgeon singapore | 53 | 58.3 |

- **Google Business Profile** ("Shankar Surgery @ Gleneagles Hospital"): category "Medical clinic" (competitors use "Cardiovascular and thoracic surgeon"), 2 reviews, and it says **"Floor 4, Gleneagles Hospital"**, which does not match #02-03 Gleneagles Medical Centre.
- **YouTube** (youtube.com/user/rudram121): 797 subscribers, 338 operating videos. Strong proof of hands-on experience, but aimed at surgeons, not patients, and not linked from the site's pages.
- **Publications:** PubMed lists papers that are probably his (aortic tears 2000, ECMO in children 2006 and 2010, Tetralogy of Fallot 2007, and others). Not individually confirmed.
- **Name ambiguity:** "Sriram Shankar" also returns an economist and others. Search engines need the words "cardiothoracic surgeon" and "Singapore" next to his name, consistently.

---

## 3. Problems found, most important first

### A. Outside the website (fix first: no code, mostly free, fast effect)
1. **Gleneagles profile** (gleneagles.com.sg/patient-services/specialists/profile/sriram-shankar): outranks his own site for his name, has **no link** to shankarsurgery.com, and says he is "also a Senior Consultant at National Heart Centre" and practises at "Gleneagles and Mount Elizabeth". Likely out of date (not verified).
2. **Wrong third-party profiles:**
   - Thomson Medical: listed under "Cardiology".
   - sgih.com.sg: page title says cardiologist.
   - healthfinder.sg: phone "+64797718" and FRCS listed as "Gen Surg".
   - Practo: "general surgeon", no clinic.
   - Mount Alvernia: lists a different clinic ("Heart & Lung Centre @ Alvernia", #02-83, 8943 0368).
3. **Google Business Profile:** wrong floor, generic category, website link uses www (it redirects correctly, but the plain address is better).

### B. Website structure
4. **One Services page holds every condition**, mostly inside tabs. Google reads tab text but each page can only rank well for a few closely related searches. Competitors have 7 to 60 separate pages.
5. **No doctor profile page.** Dr Sriram's background is a paragraph on the About page. There is nothing an AI tool can quote as "Dr Sriram Shankar is a cardiothoracic surgeon at Gleneagles Medical Centre who...".
6. **Home page has 213 words** and its main heading ("Surgical care for children and grown-ups") does not contain "heart", "surgeon" or "Singapore".
7. **Headings:** every service name (Coronary heart disease, Heart Valve Disorders, and so on) is plain text, not a heading. Search engines use headings to understand what a page covers.
8. **Patient Education:** one post from 2021 with no description.

### C. Technical (most are fixed by the new site; a few remain)
9. **Live site today:** title "Shankar Surgery" only, no description, no structured data, slow (7.8 s main image on a phone). All fixed in the new site.
10. **Titles and descriptions too long:** titles are 65 to 75 characters and descriptions 168 to 191. Google cuts at roughly 60 and 155, so the ends are lost.
11. **Structured data** (hidden labels that tell search engines what the page is about): the new site has basic clinic data, but no doctor (Physician) entry, no opening hours, no map position, and no links tying the clinic to its Gleneagles, YouTube, LinkedIn and Google profiles. These links are how Google and AI tools learn that all of these profiles are the same person.
12. **Doctor photos are background pictures** added through the design, not real images. Google Images cannot index them and they have no description.
13. **Image descriptions are wrong in places:** the "Less / Minimally invasive Surgery" icon is described as "a thermometer"; the "We are here to help you" photo as "people discussing data charts".
14. **Fonts:** the site loads 7 font families in many weights. This slows the first view on phones. Two families would do.
15. **The blog post has no description**, and the Patient Education search box will break on the new site (needs a decision, see STATUS.md).
16. **AI crawlers (programs that read websites for AI tools):** the site currently allows them. **Cloudflare may block AI crawlers by default on new sites** (not verified for this account). When the site moves, check that ChatGPT's (OAI-SearchBot), Perplexity's (PerplexityBot) and Bing's crawlers are allowed. Blocking OAI-SearchBot removes the site from ChatGPT search answers.

### D. Writing quality
17. Typing errors still on the preview: "Trachomalacia" (tracheomalacia), "Always seek the guidance of a your healthcare provider". Medical content with errors scores lower on trust.
18. Two Services cards ("Advice in medical legal cases" and "2nd opinion") repeat the same text.

---

## 4. Recommended website structure

Each page below targets the searches real patients type. Page names are suggestions; Dr Sriram decides the content.

```
/                                   Home: who, what, where, in plain words (aim for 400 to 600 words)
/dr-sriram-shankar                  Doctor profile (NEW): training, SMC title, areas of practice,
                                    hospitals, publications, KKH 1997, languages, YouTube
/our-team                           Dr Bhavani Sriram, Dr Darren Lee, Ms Manjit Kaur (or keep on /about)
/about                              Clinic approach (current About text, cleaned up)
/services                           Overview page linking to every page below
  /services/aortic-surgery          Aortic aneurysm, aortic root (valve-sparing), redo aortic surgery   [1st]
  /services/childrens-heart-surgery Congenital heart defects, antenatal counselling, follow-up          [2nd]
  /services/heart-valve-surgery     Valve repair and replacement (mitral, aortic, tricuspid)            [3rd]
  /services/coronary-bypass         Bypass on a beating heart (off-pump), arterial grafts               [4th]
  /services/minimally-invasive-heart-surgery  Keyhole approach for adults and children               [5th]
  /services/thoracic-surgery        Lung, mediastinal tumours, chest wall, trachea, ECMO                [6th]
  /services/hole-in-the-heart       ASD and VSD repair (high search volume in Singapore)
  /services/second-opinion          Second opinions and medico-legal reports
/your-visit                         First consultation, referral letter, what to bring, costs,
                                    MediSave and insurance (factual only, see section 6)
/for-doctors                        How to refer a patient (doctors are a major referral source)
/patient-education                  Articles, each written or reviewed by Dr Sriram, with a date
/contact                            Unchanged
/zh/...                             Chinese pages, later (see section 5, phase 4)
```

**Template for every service page** (what Google's health guidance and AI tools look for):
1. Plain-language summary in the first two sentences: what the condition is and who treats it here.
2. Symptoms and when to see a surgeon.
3. Treatment options: open and less invasive, when each is used.
4. What to expect: before, during, after, recovery time.
5. Risks, stated factually, with references to published sources.
6. Common questions, written as real questions ("Is aortic aneurysm surgery covered by MediSave?").
7. "Written by Dr Sriram Shankar, Cardiothoracic Surgeon. Last reviewed: [date]." with a link to his profile.
8. A suitable video from his YouTube channel, with a warning if it shows surgery.
9. Links to related pages and the appointment button.

---

## 5. Plan, in order

**Phase 1: outside profiles (this month; no code, no cost). Akshar or the clinic does these, as they need the clinic's own logins or a request to a hospital.**
- Google Business Profile: correct the address to #02-03 Gleneagles Medical Centre, change the main category to "Cardiovascular and thoracic surgeon", set the website to https://shankarsurgery.com, add opening hours and real photos. Keep the name as the real clinic name, with no added keywords.
- Ask Gleneagles to link the profile to shankarsurgery.com and correct the National Heart Centre and hospital lines.
- Ask Thomson, healthfinder.sg, Practo and sgih.com.sg to correct the specialty (cardiothoracic surgeon, not cardiologist or general surgeon) and the phone number. Confirm with Dr Sriram whether the Mount Alvernia and Thomson clinics are current.
- Set up Bing Webmaster Tools (free) next to Google Search Console; it has a report on citations in Copilot answers.

**Phase 2: go-live technical fixes (with the move to Cloudflare; Claude can do all of these)**
- Fix the compliance wording (section 6) and the typing errors.
- Shorter titles and descriptions; a description for the blog post.
- Doctor and clinic structured data, with links to the Gleneagles, Google Business, YouTube and LinkedIn profiles.
- Real doctor photos with correct descriptions; correct the wrong image descriptions.
- Service names as proper headings; cut the fonts down.
- Confirm Cloudflare lets search and AI crawlers in; send the sitemap to Google and Bing; turn on IndexNow (instant update notices to Bing).

**Phase 3: new pages (the planned 6 service pages, plus the doctor profile)**
- Start with the doctor profile and aortic surgery, then children's heart surgery, as already planned. Claude drafts; Dr Sriram checks every medical statement.
- Then "Your visit" (costs and insurance), "Hole in the heart", "Second opinion", "For doctors".

**Phase 4: ongoing**
- One patient-education article a month, answering a question patients actually ask (for example "Cardiothoracic surgeon or cardiologist: who do I see?").
- Chinese pages for the main services, written or reviewed by a qualified Chinese-reading clinician, never machine-translated only. Chinese searches are currently won by clinics that have Chinese pages.
- A patient-friendly YouTube playlist (explainers, not operating footage), linked from the service pages.

**What to expect:** changes outside the site (Phase 1) can show within weeks. New pages usually take 3 to 6 months to settle in Google. Name searches should reach the top 3 first; specialist searches take longer.

**Cost:** nothing in this plan needs a paid service. Cloudflare Pages, Google Business Profile, Search Console and Bing Webmaster Tools are free.

---

## 6. Singapore advertising rules: what the site must follow

These apply to the website, the Google Business Profile, social media and anything SEO promotes. Breaches can be criminal offences (fines up to S$20,000 under the 2021 Regulations).

**Change before go-live (on the current preview):**

| Page | Current wording | Problem | Suggested direction |
|---|---|---|---|
| Services | "We have extensive experience in surgery for patients with complex heart defects" | "Extensive experience" is on MOH's banned list | State a checkable fact instead, for example the year he began this work (Dr Sriram to confirm the year) |
| Services | "We have wide experience in managing patients with Lung failure on ECMO" | Same type of phrase | "We manage patients with lung failure on ECMO..." |
| About | "We are an innovative centre" | Praise word | Remove, or describe the approach factually |
| Services, About | "Our experienced specialists", "experienced team" | "Highly / fully experienced" are banned; plain "experienced" is a grey area | Safer to state years or training instead |
| Home, About | "one stop Surgical care for all Cardiovascular and Thoracic disorders" | Promotional, and "all" is a claim to check | "We treat heart, lung and blood vessel conditions in adults and children" |

**Titles to check with the SMC register (not verified):**
- Dr Bhavani Sriram is shown as "Paediatric Practitioner". That is not an SMC title; if she is a registered specialist the title is "Paediatrician", otherwise describe her role without a specialist title.
- Dr Darren Lee is shown as "Adult Cardiothoracic Surgeon". "Adult" is not part of the approved title, and his listed qualifications (MRCS) are not specialist accreditation. Confirm he is on the specialist register before calling him a Cardiothoracic Surgeon (Medical Registration Act s64 and s65).

**Do:** factual, checkable statements; SMC-registered qualifications; specialist title exactly as SMC lists it ("Cardiothoracic Surgeon"); "Areas of practice: ..." below the title; dates and years of training; health education articles; outcome numbers only if published in peer-reviewed journals, with the reference; exact prices only, with no "from".

**Don't:** "best", "leading", "renowned", "pioneer", "first", "state-of-the-art", "highly experienced", comparisons with other doctors, testimonials or patient stories, before-and-after photos, discounts or "free" offers, fear or urgency.

**Reviews:** do not ask or encourage patients to post Google reviews (SMC Ethical Code G2). Do not copy, embed or link to reviews or star ratings on the website. Reviews that patients post on their own are allowed to exist. When replying to a review, reveal nothing about the patient. (Note: several competitors break these rules, including Google-review testimonials and "best heart surgeon" quotes. That is their risk, not a model to copy.)

**What does not help any more:** FAQ "rich results" in Google stopped in May 2026, so FAQ structured data brings no special display. Questions and answers on the page are still useful to readers and AI tools. The "llms.txt" file is a proposal that Google does not use; optional.

---

## 7. Questions for Dr Sriram (needed before writing new pages)

1. Which hospitals does he operate at today (Gleneagles, Mount Elizabeth, Mount Alvernia, Thomson)? Are the Mount Alvernia "Heart & Lung Centre" and Thomson listings current?
2. Is the "Senior Consultant at National Heart Centre" line still true? (If not, Gleneagles should remove it.)
3. Dr Bhavani's and Dr Darren's exact SMC registration (specialist or not, and title).
4. Languages spoken by the doctors and Ms Manjit Kaur.
5. Publications he wants listed (we found likely PubMed papers; he confirms which are his).
6. Factual numbers he can document (years in practice, year he started each technique). Avoid operation counts unless published.
7. MediSave and insurance: which panels and Integrated Shield plans the clinic works with.
8. Which YouTube videos are suitable for patients.
9. Who should be named as author and reviewer on articles.

---

## 8. Sister company (later)

The new site is built so it can be copied: the design, pages and checks are separate from the text. A second clinic site needs:
- its own domain, its own Google Business Profile and its own text. **Copying the same wording to two sites makes Google treat one as a duplicate**, and both can lose rankings;
- its own doctor profiles and structured data;
- links between the two sites only where they are genuinely useful (for example "our partner clinic").

We can plan it once the first site is live.

---

## Not verified
Google's own positions for specialist searches; Dr Sriram's current hospital roles; the SMC register entries for all three doctors; which PubMed papers are his; whether Cloudflare blocks AI crawlers by default on this account; MOH wording rules for MediSave and insurance statements.
