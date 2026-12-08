# Shankar Surgery website: revamp plan

Date: 8 December 2026. Status: **decisions 1 to 9 answered by Akshar on 8 Dec 2026 (see section 3). Phase A started.**

From now on Webflow is no longer the source. The new site is built in this project only. The live site (Webflow, with today's wording fixes) stays as it is until the new site is ready, tested and approved.

Related documents: SEO-AUDIT.md (why each change matters), STATUS.md (history).

---

## 1. Goals and how we measure them

**Goal:** when someone in Singapore searches Google or asks an AI tool about Dr Sriram, aortic surgery, children's heart surgery or heart surgery in general, they find a clear, trustworthy, rule-compliant page from this clinic.

| Measure (Google Search Console) | Today | Target 6 months after launch |
|---|---|---|
| "dr sriram shankar", average position | 13.9 (page 2) | top 3 |
| "aorta surgeon singapore", average position | 60.4 | top 10 |
| "cardiothoracic surgeon singapore", average position | 58.3 | top 20 |
| Pages on the site that Google can rank | 6 | 20 or more |
| Home page speed on a phone (main image shown) | 7.8 s (live) | under 2 s |
| Mentioned in AI answers for aortic or children's heart surgery | no | yes (checked monthly) |

Rankings are not guaranteed; these are targets to steer by.

---

## 2. What stays the same

- The domain shankarsurgery.com and the addresses Google already knows (/, /services, /about, /contact, /patient-education, the blog post). Any address that changes gets a permanent redirect, so no ranking is lost.
- The logo and brand colours (navy, red and orange heart).
- Appointments through Plato Medical.
- Contact by call and email buttons only, no web form (decided 8 Dec 2026).
- No testimonials, no praise words, no WhatsApp (decided 8 Dec 2026).
- Google Analytics G-LYXCDC2595 (unless decision 6 changes it).

---

## 3. Decisions (answered by Akshar, 8 Dec 2026)

Answers are in the last column. Where Akshar's answer differs from the recommendation, it is marked **changed**.

| # | Decision | Options and what they mean | Recommendation | Akshar's answer |
|---|---|---|---|---|
| 1 | **Design** | A) Refresh: same logo and colours, new cleaner layout. B) Completely new look. | **A.** Patients and referring doctors already know the brand; a cleaner layout fixes the real problems. I will build 2 home page designs locally for you to pick from before building the rest. | **1A. Refresh.** Same logo and colours, cleaner layout. Two home page designs built first for him to pick from. |
| 2 | **Photos** | A) Professional photo session of the doctors and clinic (one-off cost, likely a few hundred dollars; not quoted). B) Use existing photos. | **A.** Real, unedited photos of the doctors are allowed and build trust; the current stock photos (for example "people discussing data charts") do not. Until then, existing photos. | **2A.** Existing photos for now; professional photo session later (cost only with his approval). |
| 3 | **Who edits content after launch** | A) Claude edits the text files on request (free). B) Add a simple editing screen (free tools exist, but more to set up and secure). | **A** for now. Revisit if the clinic wants to edit itself. | **3A.** Claude edits the text files on request. |
| 4 | **Launch timing** | A) Launch when the core pages plus aortic surgery and children's heart surgery are ready, then add one service page every 1 to 2 weeks. B) Wait until all service pages are written. | **A.** Gets the speed and structure gains live sooner; each new page is a small, separate release. | **4B, changed.** Launch only when all service pages are written. |
| 5 | **Sister company** | A) One shared codebase, two sites (shared design and code, separate text, logo, colours, domain). B) Copy the project later. | **A.** Building the first site this way costs little extra now and makes the second site much faster. Fixes then apply to both sites. | **5B, changed.** Copy the project later for the sister company and edit the copy. (The build still keeps clinic facts and text in their own folder, away from shared design and code, because that is cheap and makes the later copy easy.) |
| 6 | **Visitor statistics** | A) Keep Google Analytics. B) Switch to Cloudflare Web Analytics (free, no cookies, simpler). C) Both. | **C** for the first 3 months, then decide. Google Analytics keeps the history; Cloudflare's needs no cookie notice. | **6C.** Keep Google Analytics and add Cloudflare Web Analytics for the first 3 months, then decide. |
| 7 | **AI tools reading the site** | A) Allow all AI crawlers. B) Allow AI search (ChatGPT search, Perplexity), block AI training. | **A.** The goal is to be known by AI tools; the content is public information about the clinic. Can be changed in one line at any time. | **7A.** Allow all AI crawlers. |
| 8 | **Patient Education search box** | A) Remove it until there are 10 or more articles. B) Add a search later. | **A.** One article does not need search; the old box only works on Webflow. | **8B, changed.** Add a search later. His wording was "Add search"; read as: no search box on the first release, search is built later (to confirm, see note below). |
| 9 | **Translations (Chinese pages)** | A) Later phase, with a qualified Chinese-reading reviewer. B) Not at all. | **A**, after the English service pages are live. | **9A, widened.** Translations later, into **Chinese and Bahasa Melayu**, each checked by a qualified reader of that language. The build keeps the address structure ready for /zh and /ms. |

Note on decision 8: if Akshar meant a search box on the first release, say so and it will be added (a simple search of the site's own pages is free but is extra work and extra code to maintain).

---

## 4. New site map

Each page has one clear job and targets the searches real patients type.

| Address | Page | Main searches it serves | Phase |
|---|---|---|---|
| / | Home: who, what, where, in plain words | shankar surgery, heart surgeon Gleneagles | B |
| /dr-sriram-shankar | Doctor profile: training, SMC title, areas of practice, hospitals, KKH 1997, publications, languages, videos | dr sriram shankar | B |
| /about | The clinic: approach, "Our Algorithm of Care", team (Dr Bhavani Sriram, Dr Darren Lee, Ms Manjit Kaur) | shankar surgery about | B |
| /services | Overview linking to every service page | cardiothoracic surgery singapore | B |
| /services/aortic-surgery | Aortic aneurysm, aortic root (valve-sparing), redo aortic surgery | aorta surgeon singapore, aortic aneurysm surgery | B |
| /services/childrens-heart-surgery | Congenital heart defects, antenatal counselling, long-term follow-up | paediatric heart surgeon singapore | B |
| /services/heart-valve-surgery | Valve repair and replacement | heart valve repair singapore | D |
| /services/coronary-bypass | Bypass on a beating heart, arterial grafts | bypass surgery singapore | D |
| /services/minimally-invasive-heart-surgery | Less invasive approach, adults and children | minimally invasive heart surgery singapore | D |
| /services/thoracic-surgery | Lung, mediastinal tumours, chest wall, trachea, ECMO | thoracic surgeon singapore | D |
| /services/hole-in-the-heart | ASD and VSD repair | hole in the heart surgery singapore | D |
| /services/second-opinion | Second opinions and medico-legal reports | heart surgery second opinion | D |
| /your-visit | First consultation, referral, what to bring, costs, MediSave and insurance (factual only) | heart surgeon consultation fee singapore | B |
| /for-doctors | How to refer a patient | refer to cardiothoracic surgeon | D |
| /patient-education | Article list | | B |
| /patient-education/[article] | One article each, written or reviewed by Dr Sriram, dated | questions patients ask | D, ongoing |
| /contact | Address, map, hours, call and email buttons, emergency number | shankar surgery contact | B |
| /privacy | Privacy notice (PDPA; Singapore's personal data law) | | B |
| /terms | Website terms and medical disclaimer | | B |

Redirects (permanent): /blog to /patient-education (already in place); /posts/srirams-first-blog to /patient-education/srirams-first-blog.

---

## 5. What every medical page contains (page template)

1. A plain-language summary in the first two sentences.
2. Symptoms and when to see a surgeon.
3. Treatment options, open and less invasive, and when each is used.
4. What to expect before, during and after, and recovery time.
5. Risks, stated factually, with references to published sources.
6. Common questions, written as real questions.
7. "Written by Dr Sriram Shankar, Cardiothoracic Surgeon. Last reviewed: [date]", linked to his profile.
8. A suitable video from his YouTube channel where there is one (with a warning if it shows surgery).
9. Links to related pages and the appointment button.

Aim: 1,000 to 2,000 words per service page, written for patients and families, not for surgeons.

---

## 6. Design direction

- **Mobile first:** most patients will arrive on a phone. Every page designed for a phone, then widened.
- **Clear call to action on every page:** Book an appointment (Plato), Call, Email.
- **Readable:** body text at least 17 px, short paragraphs, real headings, good colour contrast (accessibility standard WCAG 2.2 AA, which also helps older patients).
- **Two fonts only** (for example Montserrat for headings and one plain font for body text), stored on our own site. Today's site loads 7 font families, which slows phones.
- **Real images:** doctor photos as real images with correct descriptions; simple diagrams for conditions (drawn or licensed, never copied).
- **Calm and factual tone**, matching the advertising rules.
- Process: I build 2 home page designs locally; you pick one (decision 1); then the rest of the pages follow the chosen design.

---

## 7. How it is built (technical, for the record)

- **Astro** (already in use): turns plain text files into a fast website. No Webflow code, no jQuery.
- **Content as text files:** every page and article is one Markdown file (a simple text format) with its title, description, author, reviewer and review date at the top. Easy to read in git history: every change is recorded.
- **One "clinic facts" file** holds the clinic name, address, phone, hours, doctors, SMC titles and qualifications. Every page, the footer and the hidden search data read from it, so the details can never disagree with each other (search engines and AI tools check this).
- **Search data built in** (structured data): clinic (MedicalClinic), each doctor (Physician), articles, breadcrumbs, and links tying the site to the Gleneagles, Google Business, YouTube and LinkedIn profiles.
- **Images** are converted to modern formats in several sizes automatically, so phones download small files.
- **Automatic sitemap** with last-changed dates; robots file allowing search and AI crawlers (decision 7); redirects file; a proper "Page Not Found" page.
- **Speed budget:** each page under 500 KB on first load, phone speed score 95 or more. Checked automatically before every release.
- **Hosting:** Cloudflare Pages, free plan. Every branch gets its own private preview address, which is our staging environment for testing before anything goes live.

---

## 8. Advertising rules built into the build

- **Automatic word check:** the build stops with an error if any page contains a word from MOH's banned list (best, leading, extensive experience, state-of-the-art, and the rest of Annex A). Nothing with a banned word can be published by accident.
- Specialist titles come only from the clinic facts file, entered exactly as on the SMC register.
- No reviews, star ratings or links to review pages anywhere on the site.
- Every medical page shows its author and review date; outcome numbers only with a published reference.
- Privacy notice and medical disclaimer pages.
- Before launch: the two titles still to check ("Paediatric Practitioner", "Adult Cardiothoracic Surgeon") must be confirmed on the SMC register.

---

## 9. Sister company (built in from the start, used later)

**Update 8 Dec 2026:** Akshar chose to copy the project later and edit the copy (decision 5B). The build already keeps each site's facts, text and photos in their own folder (`src/sites/shankar-surgery/`), so the copy only needs a new folder and one line changed in `src/site.ts`.

- One codebase with a shared design and shared code.
- Each site has its own folder: clinic facts, text, logo, colours, domain.
- Each site is published as its own Cloudflare Pages project on its own domain, with its own Google Business Profile.
- **The text must be different on each site.** Copying the same text onto two sites makes Google treat one as a duplicate and both can lose rankings.
- What we need later: the sister company's name, domain, partner doctor's details and SMC registration, address and phone.

---

## 10. Content: who does what

| Step | Who |
|---|---|
| Answer the questions in SEO-AUDIT.md section 7 (hospitals, titles, languages, publications, insurance panels, suitable videos) | Dr Sriram, through Akshar |
| Draft each page from his answers, the current site text, his publications and videos | Claude |
| Check every medical statement and sign off | Dr Sriram |
| Approve publishing | Akshar |

Order of writing: doctor profile, home, about and team, your visit, contact, aortic surgery, children's heart surgery, then the other service pages, then one article a month.

---

## 11. Testing and launch (follows the release rules)

1. Build on a new branch, `site-v2`. Nothing touches main or the live site.
2. Test locally on desktop and phone sizes: every page, every link, redirects, speed, accessibility, structured data, banned-word check.
3. Test on the Cloudflare staging address (hidden from Google), including a live browser test of every page. **Needs a Cloudflare account, which Akshar creates; Claude does not create accounts.**
4. Dr Sriram signs off the content; Akshar gives the explicit yes.
5. Go live: point the domain's DNS (the setting that says which server shows shankarsurgery.com) from Webflow to Cloudflare. Akshar does this or I guide it step by step.
6. Straight after: submit the sitemap to Google and Bing, check every old address redirects correctly, watch Search Console daily for the first week.

**Rollback:** keep Webflow paid for 2 to 4 weeks after launch. If anything goes wrong, point the DNS back to Webflow; the old site returns within minutes to hours (DNS changes take time to spread).

---

## 12. Phases

| Phase | What | Rough effort |
|---|---|---|
| A. Foundation (**built 8 Dec 2026, see STATUS.md**) | 2 home page designs; after your pick: clinic facts file, page templates, header and footer, structured data, banned-word check, speed checks | about 2 working sessions |
| B. Core pages | Home, doctor profile, about and team, services overview, your visit, contact, privacy, terms, aortic surgery, children's heart surgery | depends on Dr Sriram's answers and review time |
| C. Staging and launch | Cloudflare staging, full test, sign-off, DNS switch | about 1 working session plus your and Dr Sriram's checks |
| D. Growth | Remaining service pages one at a time, for-doctors page, monthly articles, Chinese pages | ongoing |
| E. Sister site | Second site from the same codebase | after launch |

Phase A can start now. Phase B content needs the answers from Dr Sriram, so sending him the questions now saves time.

---

## 13. Costs

- No new monthly cost: Cloudflare Pages, Google Search Console, Bing Webmaster Tools and Cloudflare Web Analytics are free.
- Saving: the Webflow plan can be cancelled 2 to 4 weeks after a successful launch.
- Possible one-off costs, only with your approval: professional photos (decision 2), licensed medical diagrams, Chinese review by a qualified person.

---

## 14. Risks and how we handle them

| Risk | Handling |
|---|---|
| Rankings dip briefly after the switch | Same domain, every old address redirected, sitemap submitted on day one, Search Console watched daily |
| A page breaks the advertising rules | Automatic banned-word check, Dr Sriram's sign-off, rules checklist in SEO-AUDIT.md section 6 |
| Content waits on Dr Sriram | Launch with core pages first (decision 4); questions sent early |
| Something fails after launch | DNS rollback to Webflow (kept for 2 to 4 weeks) |
| Mistakes in medical facts | Every medical page reviewed and dated by Dr Sriram |
