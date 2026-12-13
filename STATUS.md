# Shankar Surgery website: status

## 12 December 2026: Dr Sriram's CVs read, questions list updated, longer profile drafted (branch claude/doctor-page-from-cvs, not pushed)

### Why
The clinic sent a zip of Dr Sriram's CVs (six files). Akshar asked what they answer, then said: update the questions list and the doctor page draft, use the SMC number, include Cambodia and Vietnam, skip the awards, check his papers on PubMed, do not push yet. Pull request 10 was already merged before this work; the new branch starts from main.

### What was in the zip
Two CVs (December 2018 and July 2024, identical text), a 2026 biography with a list of about 60 procedures, a postings table, a work history with committees, and an undated draft letter to the Malaysian Medical Council (nothing taken from it). The files are not in the project and nothing from them was committed except the facts used. His date of birth, marital status, school record and the personal details in the files were not used.

### What changed
- **Questions list** (QUESTIONS-FOR-DR-SRIRAM.md): Part 1 rewritten from the CVs. Questions went from 63 to 71 (CV update), then 70 (shortened, 12 December), then to **25** (12 December, Akshar: "questions too obvious, the CV facts should answer most"). The list now opens with an "Already answered from your CVs" section (title and SMC number, qualifications, Gleneagles 2003 and full time 2009, Singapore General Hospital 1995 to 2009, KKH 1997 to 2009, NUH 2009 to 2018, teaching, Cambodia and Vietnam, the 12 PubMed papers, plus what the CVs settle on the aortic, children's, valve and chest pages) and a list of what is left out on purpose. Only questions the CVs cannot answer remain: 12 about his practice (the FAMS and MBBS year, found after the SMC register detail page was read, then three unproven dates, hospitals today, whether the National Heart Centre post is current, languages, videos, antenatal counselling, the valve heart rhythm problem, lung cancer operations, second opinion process, rehabilitation, missing symptoms and risks), 7 about Dr Bhavani, Dr Darren Lee and Ms Manjit Kaur, and 6 fees and booking questions for Ms Manjit. Five are starred. The line-by-line page checks (conventional surgery wording, recovery text and so on) are replaced by one request to read each draft on the test site. The SMC title checks for Dr Bhavani and Dr Darren Lee moved to Akshar's own list (Part 4). The 12 papers are now "planned to show, tell us to remove"; the 8 not on PubMed are left out. Decisions taken by us, not asked: the Gleneagles and Singapore General Hospital years (the files agree on the years, differ on months), the National Heart Centre not shown, "over 1000 off-pump" left out (no source), the "over the last 10 years" claim to be removed from the existing pages (not yet done, see below), the 60-item procedure list not published, no awards.
- **New hidden draft page** src/sites/shankar-surgery/content/pages/dr-sriram-shankar-full-profile.md (draft: true, so it is not in the real build or sitemap): SMC number M05282E, qualifications with years (MBBS 1981, FRCS 1987, FAMS 1995), training, posts at Singapore General Hospital, KKH and NUH, teaching and committees, Cambodia and Vietnam (no name for the surgeon trained in Cambodia), and 12 PubMed-verified papers with links. A note at the top lists what was left out and why.
- The page now gives years only for Gleneagles (consultant since 2003, full time since 2009) and Singapore General Hospital (1995 to 2009), because the files agree on the years and differ on months.
- Deliberately left out of the page: the National Heart Centre (the files disagree); Mount Elizabeth and the National Heart Centre as current posts (2026 biography only; the 2024 CV lists him there only as a visiting consultant until 2009); the 1997, 2015 and "over 1000" claims; the procedure list; praise wording ("excellent results", "vast experience", "expert") which the advertising rules do not allow.
- Not changed: Dr Sriram's existing profile page (dr-sriram-shankar.md) and clinic.ts. They would be edited only after he answers.

### Academy of Medicine FAMS directory (Akshar's screenshot and my own search, 12 December)
- Dr Bhavani **is** listed: "Sriram Bhavani", College of Paediatrics and Child Health, Chapter of Neonatologists, registered specialty Paediatric Medicine, Neonatology, practice address Shankar Surgery, Gleneagles Medical Centre. So her FAMS(Singapore) is confirmed by a public source. Her SMC specialist title is still unchecked. Note this is the Academy's specialty, not the SMC register's.
- Dr Sriram is **not** listed. Akshar says he is FAMS registered; his CV says FAMS 1995. I searched the directory by name: "Shankar" returned 3 records (Asokkumar Ravishankar, Diddapur Ravishankar Krishnamurthy, Shankar E Uma), none him, and "Sriram" returned only Dr Bhavani. An address search failed with a server error, so it was not completed. The directory has 3,847 records and may not include every fellow. Not verified either way. His FAMS stays on the existing pages (Akshar, 12 December) until he confirms; it is not on the hidden draft. Question 1 now also asks for the certificate or the name the Academy has him under.
- Dr Bhavani's draft note (dr-bhavani-sriram.md) now says her FAMS is confirmed.

### Akshar's answers to the questions (12 December)
- Hospitals: Gleneagles only on the first version; others later if needed. National Heart Centre: not current (not shown). Languages: Dr Sriram English, Tamil, Hindi (added to the hidden profile draft); Ms Kaur English, Malay, Hindi, Punjabi, Bahasa (not yet on any page; "Malay" and "Bahasa" may be the same language, to check before use). Videos: none for now. Fees: no fee details online. Dr Bhavani: show Gleneagles only, and that she is available on Saturdays (a "See Dr Bhavani" section was added to her hidden draft; the clinic's published Saturday hours are 9:00am to 12:30pm, but the page says only "Saturdays").
- The list for Dr Sriram is now 18 questions (4 starred), down from 25. The 5 fee and booking questions are for Ms Manjit Kaur; Akshar said he can answer them himself.

### Akshar's answers on costs, insurers and certificates (12 December)
- Costs: Ms Manjit Kaur walks patients through all the costs of surgery. Akshar's name for it: "counselling". Hospital and billing details, and the steps before surgery, are explained in counselling and are NOT published. No written estimate is promised. Insurer list (AIA, Prudential, AXA, Aviva, Alliance Medinet, Parkway Shenton, Singlife): stays, confirmed by Akshar, not checked with each insurer; "iXchange" and who keeps the list up to date are still open. Referral letter: not needed (first visit or second opinion). Dr Sriram's FAMS and MBBS certificates: Akshar can obtain them from the clinic.
- Wording changed from "financial counselling" to "counselling" in: the costs article and the journey article (both drafts); and three places already on the site, which Akshar's naming applies to: visit.ts (Your visit, costs), algorithm.ts (About, Our Algorithm of Care) and clinic.ts (Ms Kaur's bio). The costs article gained a short "Counselling on costs" section and lost the reader question "Can I have a written estimate of the cost?".
- Dr Sriram's list is now **12 questions**, none starred (nothing blocks the first pages: a missing answer means that item is left out). The fees section is gone; FAMS moved to Akshar's own list.
- Not changed: Ms Kaur's languages (English, Malay, Hindi, Punjabi, Bahasa) are not on any page yet; her bio still says "speaks several languages".
- Tested: normal build 12 pages, 0 errors, 0 warnings; drafts build 37 pages, 0 errors, 29 warnings (same as before). Not looked at in the browser.

### Questions list tidied (12 December)
- Removed the empty "Ms Manjit Kaur" heading left after her languages question was answered, and added her languages (English, Malay, Hindi, Punjabi, Bahasa) to the "Already answered" section. Still 12 questions. Not on any page yet.

### Your visit: fees paragraph reworded (Akshar, 12 December)
- The Fees, MediSave and insurance paragraph on Your visit (visit.ts) no longer opens with "Please call or email us before your visit". It now opens with Ms Manjit Kaur's counselling and ends "If you would like more information, call or email us." Tested: build 12 pages 0 errors 0 warnings; local browser shows the new text, no sideways scroll. Pushed to pull request 11.

### Website updated with the day's information (12 December, Akshar: "update all content")
Changed on the website:
- Dr Sriram's profile page: added his SMC number and the 1998 specialist register entry, fuller posts (KKH Head 1998 to 2009, NUH 2009 to 2018), his languages, and a link to the longer career page. "Over the last 10 years" removed (no CV gives a year).
- Longer career page (training, posts, teaching, Cambodia and Vietnam, 12 PubMed-checked papers) is now live, no longer a hidden draft. It is NOT yet reviewed by Dr Sriram. FAMS was added to its qualifications list so it matches his other pages (it was left out of the draft because the SMC register does not list it).
- Home page: "cardiac surgeon" now "cardiothoracic surgeon", as on the register.
- About page and the less invasive article: "Over the last 10 years" removed.
- Ms Kaur's bio: languages now English, Malay, Hindi, Punjabi and Bahasa. Dr Sriram's languages also go into the hidden search data.
- Your visit (Booking step) and the second opinion article: no letter from another doctor is needed.
- Costs wording: "If you would like more information, call or email us" replaces "Please call or email us before your visit" in the costs and journey articles.
- Services: the live Services page is only the overview list and nothing from the day's information touches it. One hidden draft changed: the second opinion service page now says no letter from your doctor is needed.
Not changed: FAMS on the existing pages (waits for Dr Sriram's certificate); Dr Bhavani and Dr Darren Lee titles; "1997" and "2015" claims in the service drafts.
Tested: normal build 13 pages, 0 errors, 2 warnings (both flag the word "specialist" for review; it comes from the SMC register wording); drafts build 37 pages, 0 errors; local browser checked all changed pages, no sideways scroll.

### Procedures list from the 2026 biography (12 December, Akshar: "about 60 procedures listed")
- The list (64 lines in "Dr Sriram Shankar 2026.docx") had been left out on purpose earlier and noted in the questions list, but was not put to Dr Sriram. Akshar flagged it. Now: repeats merged into 50 lines, grouped by condition.
- Added to the HIDDEN drafts only: children's page (new section with 29 operations), valve page (4 more valve operations), aortic page (aortic dissection and Marfan syndrome). The hole in the heart page already covers ASD and VSD. Each draft has a note that the names are unconfirmed.
- Held back from every page: 3 catheter procedures (patent foramen ovale occlusion, ductus coil embolization, balloon septostomy: usually a cardiologist's work) and 8 unclear items (septal myectomy, cardiomyopathy repairs, Eisenmenger, electrophysiological defects, pulmonary and systemic hypertension treatment, Kawasaki disease treatment). The file also says he is current at National Heart Centre and Mount Elizabeth, which Akshar says is not so, so the list is not fully reliable.
- Questions list: new question 8 (tick-list "Your operations", at the end of the file). Questions are now **13** (Part 2 renumbered 9 to 13).
- Nothing changed on the live Services page. Tested: normal build 13 pages 0 errors 2 warnings (unchanged); drafts build 37 pages 0 errors 29 warnings (unchanged); local browser shows the new sections on the three drafts, no sideways scroll.

### Services page is now a public lookup (12 December, Akshar: "dont keep it hidden")
- Akshar's purpose for the page: patients look up the procedure they may be having and understand the problem and what is done. So the page is rebuilt for that: a "Find your condition or operation" search box (works as you type; hidden when JavaScript is off, then everything stays visible), then each condition with its operations as small open-and-close entries. Each entry says "What it is" and "What is done" in plain words.
- 53 entries live on the Services page itself: adults (bypass, 8 valve operations, 5 aorta, 4 lung and chest), children (29 heart-defect operations, 4 lung and chest) and hole in the heart (ASD, VSD). Held back still: the 3 catheter procedures and the 8 unclear items (see the entry above).
- The page is built from `services-entries.ts` (the entries) and `services-overview.ts` (the groups). The explanations are Claude's plain-language writing from general medical knowledge. They are NOT reviewed by Dr Sriram. The detail pages under Services stay hidden drafts: they carry a "reviewed by" line that we cannot honestly fill in yet, so the lookup lives on the overview page, which has no such line. The Know more buttons still lead to the patient education articles once those are published.
- Before the real site goes live, Dr Sriram must read the 53 entries. Question 8 already asks him to confirm the operations.
- Tested: normal build 13 pages 0 errors 2 warnings (same two as before); drafts build 0 errors. Local browser on desktop and phone width: search finds "valve", "hole in the heart", "aneurysm", "blue baby", "fontan", "tetralogy"; nothing found shows a message with the phone number; no sideways scroll.

### Know more on every lookup item, disclaimer, and the article plan (12 December)
- Each of the 53 items on the Services page now has a Know more button wired to a fixed article address (`slug` in `services-entries.ts`). The button appears only when that article is published, so nothing shows yet and nothing is a dead link. Checked with a temporary test article (deleted afterwards): the button showed, linked correctly and looked right on a phone-width screen.
- New disclaimer (`src/components/Disclaimer.astro`), one wording, shown on the Services page under the search box, on the Patient education page, and at the end of every medical page (it replaced the shorter notice). Akshar's wording used, except "unique" became "different" because "unique" is on the banned praise-word list (the build caught it).
- Article plan written: `ARTICLE-PLAN.md` (outline, rules, sources, pilot of 3, batches, 53 article addresses, option to merge to 45). No article has been written. Waiting for Akshar's yes on the pilot and on 53 or 45.
- Tested: normal build 13 pages 0 errors 2 warnings (same two as before); drafts build 0 errors; local browser on the Services page.

### Pilot of 3 in-depth articles written (12 December, Akshar: "Yes, pilot of 3")
- Hidden drafts, not published: `mitral-valve-repair-or-replacement`, `tetralogy-of-fallot-repair`, `acute-type-1-aortic-dissection` (about 1,300 to 1,400 words each, fixed outline from ARTICLE-PLAN.md, disclaimer on each). Their Know more buttons appear in the local preview and on the private test site only; on the real site they stay hidden until Dr Sriram reviews and Akshar publishes.
- Fact-check: a separate reader compared every statement with public pages (NHS, British Heart Foundation, MedlinePlus, CHOP, Seattle Children's, ACC summary of the 2022 aortic guideline). Pages that could not be opened (NHS aortic dissection and tetralogy, Great Ormond Street, Mayo, AHA, the 2020 and 2021 valve guidelines) mean some points rest on general medical knowledge; those are listed in each draft's note. Corrections applied: repair-or-replace nuance, tissue and mechanical valve blood thinners, warfarin and pregnancy, dental antibiotics, a plain "risk of death" in all three risks sections, development follow-up and knees-to-chest in the Fallot article, antibiotics to avoid and more risk factors in the dissection article.
- Build errors found and fixed along the way: descriptions over 155 characters, a takeaway over 200, the banned words "best" and "greatest", and "specialist" in review.
- Tested: normal build 13 pages 0 errors; drafts build 0 errors; local browser shows the three pages and the Know more buttons.
- Next: Akshar and Dr Sriram read the pilot, then the rest in batches (see ARTICLE-PLAN.md). Dr Sriram must review before anything is published.

### Cleanup after pull request 14 (13 December, branch claude/cleanup)

Akshar asked for the cleanup items first.

- **Removed `hands-heart.png`** (932 KB). No page used it, but the site copied it into every build. The built site's assets folder dropped from about 1.9 MB to 1.0 MB (the file is still in git history if ever wanted).
- **`srirams-first-blog.md`** now says `topic: clinic` outright. It already landed in "From the clinic" because that is the default, so nothing changes on the page (checked: the group and the article still show on the normal build).
- **STATUS.md headings** that said "not pushed" or "not yet committed" now say merged.
- **Left alone on purpose:** `DRAFT-NOTES.md` stays in the content folder (the site does not build it, and STATUS.md and the questions list point to it by that path). `dr-darren-lee.jpg` source stays at 2.79 MB (the site serves 18 and 34 KB copies; shrinking the original only saves repository size and means re-saving the doctor's photo).
- **Tested:** both builds, 0 errors (89 and 13 pages).
- **Roll back:** revert the commit.

### Suggestions dropdown in the Patient education and Services find boxes (13 December, branch claude/search-suggestions, merged in pull request 14)

Akshar asked that typing in the find box shows a dropdown of suggested pages and that pressing Enter shows the full list.

- **How it works.** Typing opens a dropdown of up to 6 suggestions (title and a short line), best title matches first. Choosing one opens that page. Enter, or the "Show all results for ..." row at the bottom, filters the full list on the page and shows "Showing N of M articles for ..." (Services: "N matches for ...") with a "Clear search" button. Typing alone no longer reshuffles the list. Everyone / Adults / Children still apply to the suggestions and the results. With nothing matching, the dropdown says so and offers Call and Email; pressing Enter then shows the contact box on the page. Escape or clicking elsewhere closes it.
- **Shared code.** `src/components/FindSuggest.astro` (one script used by both pages); styles at the end of `global.css`. Services suggestions list both the service lines and the operations inside them; an item with no published page filters the list to that item instead of opening a page.
- **Accessibility.** Built as a standard combobox (arrow keys, Enter, Escape, announced list, highlighted option has the orange focus ring). Not tested with a real screen reader.
- **Tested** in the browser on the drafts version (68 articles, 52 service items): typing, arrow keys, Enter on a highlighted suggestion (opened the article), Enter with nothing highlighted, Escape, no match, Clear search, the Adults and Children filters refreshing the suggestions, desktop and phone width (no sideways scrolling, rows 44px or taller, the "Show all" row stays pinned at the bottom of the list while it scrolls). Both builds 0 errors; speed check 99 to 100 on the pages.
- **Note.** On the real build only 1 article is published, so suggestions will be sparse there until the drafts are published.
- **Roll back:** revert the commit.

### Contact message when a search finds nothing (13 December, branch claude/search-contact-message, merged in pull request 14)

Akshar asked that anyone who searches for something the website does not have is told to contact us. Done in all three places:

- **Search page.** When the search finds nothing, a box appears under the search field: "Cannot find what you are looking for? Contact us and we will guide you." with a Call button, an Email us link and "In an emergency, call 995." The box stays hidden when there are results or the box is empty. The line above it now reads "We could not find [word] on this website. You can also try a simpler word."
- **Services and Patient education find boxes (updated after Akshar's screenshots).** They now show the same contact box as Search (white card inside the grey heading: bold question, "Contact us and we will guide you", Call button, Email us, emergency line) instead of a plain text line. One shared piece, `src/components/ContactHelp.astro`, is used in all three places so they cannot drift apart.
- **Tested** in the browser on the built site: nonsense word shows the message and links, "valve" and "aorta" (Search) and "valve" (Services) hide it, clearing the box hides it. Both builds 0 errors. On the real build only 1 Patient education article is published (the rest are hidden drafts), so the Patient education test there shows the message for most words, as expected.
- **Not tested:** phone width for the Search box, a screen reader.
- **Roll back:** revert the commit.

### Old Webflow addresses compared with the new site (13 December, read only)

Akshar asked for a comparison before going live. Sources: the old site's public sitemap and links, a list of its pages and blog items read from Webflow (read only, nothing changed there), and live tests of each address on the private test site.

- **Live on the old site (7 addresses):** `/`, `/about`, `/contact`, `/patient-education`, `/services`, `/search`, `/posts/srirams-first-blog`. Also `/blog` (already a redirect to `/patient-education`) and `/404`.
- **Result: nothing is missing.** All of these answer on the new test site. `/posts/srirams-first-blog` and `/blog` redirect (301) to `/patient-education/srirams-first-blog` and `/patient-education`. `/404` answers. Extra forms such as `/about/` and `/about.html` redirect to `/about`.
- **Webflow had 21 blog posts but only 1 was ever published** (Sriram's first blog). The other 20 are drafts, never public, so Google cannot know them and no redirects are needed. A draft `/book` page also exists on Webflow and was never published.
- **Other domains to remember at go-live (not in this repo).** The old site answers on 4 domains: `shankarsurgery.com`, `www.shankarsurgery.com`, `drshankarsurgery.com` and `www.drshankarsurgery.com`. The three other than the main one currently redirect (301) to `https://shankarsurgery.com`, keeping the same path. When the domains move to Cloudflare, those same redirects must be set up, or the extra domains will stop leading anywhere. This is a Cloudflare setting that Akshar controls.
- **Wording difference to decide (not changed).** The old page titles carry "Singapore" and the specialty, for example "Our Care Philosophy & Surgical Approach | Shankar Surgery Singapore". The new About, Contact and Patient education titles are shorter ("About us | Shankar Surgery"). Google may keep ranking either, but keeping "Singapore" in the titles is the safer choice for a local clinic.
- **Titles updated (Akshar's yes).** The page titles now carry "Singapore": About "About us, heart and lung surgery, Singapore", Contact "Contact and opening hours, Singapore", Patient education "Patient education, heart and lung, Singapore" (each followed by "| Shankar Surgery", 54 to 61 characters). Home and Services already had it or a clear topic. Both builds 0 errors. Roll back: revert the commit.
- **Not checked.** What Google has actually indexed (needs Search Console, Akshar's account), and links from other websites to old addresses.

### UI polish after the review (13 December, branch claude/ui-polish, merged in pull request 14)

Akshar approved the plan to fix every finding from the review. Each fix is its own commit, so one can be undone without the others.

- **Tap targets (done).** Footer links, breadcrumbs, next-step links, doctor profile links and the small "Know more" buttons now reach 44px on phones. Checked with the scripted audit on the home page, About, Services, Your visit, Patient education, Contact, an article and a doctor page at 375px: no small standalone targets left. At exactly 768px with a mouse the old sizes remain on purpose (the new sizes apply on phones and on touch screens); not tested on a real tablet.
- **"On this page" buttons (done).** On phones, pages with 6 or more section buttons show one "On this page" button that opens the list and closes after a choice. Desktop and tablet are unchanged. Without JavaScript the full list shows.
- **Home page on phones (done).** The address, hours and contact strip under the hero is hidden below 768px (the "We are here to help you" band, the bottom bar and the footer still show them). A "Swipe sideways to meet everyone" line sits above the doctor cards. Labels that were 12 to 12.8px are now 14px.
- **About (done).** About now shows the same animated Algorithm of Care as Your visit. The `#our-algorithm-of-care` link anchor still works. `CareSteps.astro` is no longer used and was left in place.
- **Your visit care plan shortened (done, Akshar's request).** Because About now has the full animation, Your visit shows a short note (heading, one sentence, "See all seven steps" link to About) instead of repeating it. The "Care plan" jump button still works. Jump buttons on this page used to land under the fixed header; fixed with extra top room. The wording is in `visit.ts`. `CareFlow.astro` is now used only on About.
- **Patient education on phones (done).** Groups with more than 8 articles show 6 and a "Show all" button. Searching or filtering shows every match. The page is about 15 percent shorter on a phone (17,000px down to 14,600px), less than hoped, because only 3 of 10 groups are long enough to fold.
- **"What we treat" icons (skipped).** A sample set of navy line icons was built and shown; Akshar chose to skip it and the sample was discarded. The cards stay as plain text until the illustrator work.
- **Speed check (fixed, and an earlier result corrected).** The zero scores on `/dr-sriram-shankar-full-profile` were not a page fault. `npm run speed` used a fixed port, and two old preview servers were still running on it (one from an old work folder), so it was measuring an OLD copy of the site that did not have that page. Earlier speed numbers in this project may therefore have described an old build. The check now serves the built folder itself on a free port and prints Lighthouse's own error when it cannot measure a page. Result on the current build: every page 98 to 100 (home 98, 320 KB, 2.3s), Search SEO 69 as intended, first loads all under 500 KB. Two old preview servers are still running; not stopped because I did not start them (they are harmless).
- **Tested.** Normal build 13 pages and drafts build 89 pages, both 0 errors. Phone (375px), desktop (1280px) and tablet (768px) looks and scripted checks for no sideways scrolling.
- **Not tested.** Real phones and tablets, screen readers, the colour contrast figures (Lighthouse's accessibility score is 100 on every page, which includes a contrast check), the "reduce motion" setting on About.
- **Roll back.** Revert the single commit for the fix, then rebuild.

### UI and UX review of the whole site (13 December, read only, nothing changed)

Akshar asked to improve UI and UX and chose "review the whole site first", with phone, looks, findability, speed and accessibility all in scope. I checked the home page, About, Services, Your visit, Patient education, an article, and Contact at phone (375px), and the main pages at tablet (768px) and desktop (1280px), with scripted checks plus screenshots.

- **Passes.** No sideways scrolling at any width. Every page has one main heading, headings in order, titles and descriptions present, no missing image text, no unlabelled boxes. Text lines stay short. Speed check scores 99 to 100 on the pages checked (the Search page's lower SEO score is intended). The bottom bar on phones does not hide the end of pages.
- **Must fix.** Many small tap targets on phones: footer links and breadcrumbs are 17 to 18px tall, "Email us" 32px, and several "arrow" links 25 to 29px outside the three-card sections (our own rule is 44px).
- **Should fix.** (1) On article pages the "On this page" buttons fill a whole phone screen (10 big buttons) before the content starts. (2) The home page shows address, hours and phone three times on a phone (strip under the hero, "We are here to help you", footer) plus the Call button in the bottom bar. (3) About shows the care plan as three plain cards while Your visit now has the animation. (4) "What we treat" is still four plain identical cards (illustration on hold). (5) Patient education is about 16,800px long on a phone.
- **Nice to have.** Smallest text is 12px (Address and Opening hours labels). The doctor cards on the home page scroll sideways on a phone with only a peeking card as a hint.
- **Not checked.** Colour contrast numbers (no tool), screen reader use, real phones, the Dr Bhavani and Dr Darren Lee pages, slow connections. The speed check also fails on /dr-sriram-shankar-full-profile (zero scores, cause not investigated, page not touched by recent work).

### Care algorithm animation on Your visit (13 December, branch claude/care-algorithm-animation)

- **What it is.** A new section "Our Algorithm of Care" on Your visit, between the three booking steps and "Where and when", with a "Care plan" button added to the jump buttons. A line fills down the page as you scroll and each step lights up as you reach it. After step 3 there is a fork, "Your plan, chosen with you", showing Observation, Medical treatment and Surgery, and phases 2 and 3 are labelled "if you choose surgery". This keeps the page from suggesting that surgery is the only option.
- **Wording.** All step text comes from the same wording file as the About page (`algorithm.ts`), so the two cannot disagree. The only new words are the fork labels, taken from the Services page and the care journey article. The About page is unchanged.
- **Motion rules.** Only scrolling moves anything. No looping. With "reduce motion" switched on, or without JavaScript, the section shows all seven steps in their lit state and nothing moves. Plain styling plus about 30 lines of script, no library.
- **Files.** New `src/components/CareFlow.astro`; small edits to `src/pages/your-visit.astro`, `src/sites/shankar-surgery/visit.ts` and `src/styles/global.css`. To remove it: delete the component, the import and the tag in `your-visit.astro`, and the "Care plan" line in `visit.ts`.
- **Tested.** Local preview at 1280px and 375px: the line and the lit steps follow scrolling (1 of 8 lit at the start, 8 of 8 at the end), the fork shows three choices in a row on desktop and stacked on a phone, no sideways scroll, the static state (no script) shows a full line and all steps lit. Builds: normal 13 pages, drafts 89 pages, 0 errors. Speed check: Your visit scores 100 on all four, 52 KB. The speed check as a whole still reports FAILED because /dr-sriram-shankar-full-profile returned zero scores (the page was not touched by this work and the cause is not investigated; it needs a check on main). I did not test with the computer's real "reduce motion" setting, only the no-script state. Tablet width not checked.
- **Small fix, same branch (13 December).** On Your visit, step 2 (What to bring) showed two identical "Know more" buttons side by side, because it links to two different articles. Akshar asked why. They are now labelled "Preparing for your visit" and "About second opinions" (edit in `visit.ts`). It was the only place with two buttons in a row. Checked in the local preview and both builds pass.
- **Not done.** Nothing committed. Not shown on About.

### The 8 short overview articles rewritten to the full layout (13 December)

- **What changed.** Coronary heart disease and bypass, Heart valve disease, Aortic aneurysm, Lung and chest (adults and children), Lung and chest (children), Hole in the heart (ASD and VSD), Heart conditions from birth, and Conventional (open heart) surgery now follow the same layout as the operation articles: What it is, What you may notice, How it is checked, Your choices, The operation, Before and after, Risks, Questions to ask your surgeon, When to get urgent help. Lengths went from 240 to 430 words to 700 to 1,330 words. Titles, addresses and Services links are unchanged. The conventional surgery page describes an approach, so it has no "What you may notice" or "How it is checked".
- **Where the wording came from.** Every new section reuses sentences from the operation articles that were already fact-checked on 12 December (coronary bypass, mitral and aortic valve, aortic aneurysm, lung cancer, mediastinal tumour, ECMO, chest wall, ASD, VSD, windpipe, lung malformations). No new medical claims, no figures, no stays or recovery times, no year claims. The old "technique we started in 1997 / 2015" lines are still not used in articles. The overview pages themselves were not fact-checked separately, and each draft note for Dr Sriram says so and names the articles to check them against.
- **Safety wording.** Each page has an urgent-help section that starts with calling 995. A banned-word check caught the word "best" in one page. It was reworded and the check passed.
- **Tested.** Normal build: 13 pages, 0 errors. Drafts build: 89 pages, 0 errors. In the local preview all 8 pages load, each has the right section list, one disclaimer, the draft banner and the draft note. Patient education still lists 68 articles. I did not read the 8 pages word by word in the browser. Tablet width not checked.
- **Not done.** The 7 other journey and approach articles (care journey, recovery, paying for surgery and similar; the earlier count of 8 included Conventional surgery, which is now done) and Dr Sriram's 2021 blog were left as they are, on purpose. About 20 operation articles use slightly different section names ("How it is found" or "What goes wrong" instead of "How it is checked"); that tidy-up was not done. Nothing is committed.

### Services page heading now matches Patient education (13 December)

- The Services page now has the same heading block as Patient education: the "Find your condition or operation" box sits inside the grey heading, with a **Filters** button that folds away "Show services for" (Everyone, Adults, Children) and "Jump to a section" (Adults, Children, More). The old separate grey search box and its styles were removed.
- Lines that cover both ages stay visible under either filter: Coronary heart disease, Heart valve disorders, and Lung and chest (their own text says adults and children). Aortic aneurysm shows for Adults only; Hole in the heart, Heart defects from birth and Lung and chest in children show for Children only. The "More" group shows for everyone. The search hint was shortened to "For example: valve, aorta" so it fits on a phone.
- Tested in the local preview at 1280px and 375px: panel starts closed and opens and closes, the button shows the chosen filter, Children gives 50 matches and Adults 21, typing "valve" gives 21 and "valve" plus Children gives 16, a nonsense word shows the no-match message with the phone number, section buttons follow the filter, no sideways scroll, buttons 44px tall. Builds: normal 13 pages, 0 errors; drafts 89 pages, 0 errors. Tablet width not checked.
- Article format check (read only, nothing rewritten): of 68 articles, 52 use the full per-operation layout (Risks, Questions to ask your surgeon, When to get urgent help). The 8 short overview articles tied to the Services lines (240 to 430 words) and the 8 journey and approach articles use older, shorter layouts, and one is Dr Sriram's published 2021 blog. Akshar then said yes to rewriting the 8 short overviews (see next entry).

### Service pages made even, arch and ring articles merged (13 December)

Akshar said yes to the merge and asked for all Services pages to be the same length and format.

- **Merged article.** "Vascular ring and double aortic arch repair" now lives at the address `/patient-education/vascular-ring-repair`. It holds the double aortic arch details (symptoms, repair, the arch divided between clamps, breastbone occasionally opened) that were in the separate article. The separate `double-aortic-arch-repair` article is deleted (its old address no longer exists; it was never public). The Services entry, the Patient education grouping and ARTICLE-PLAN.md were updated. Articles: 68, Services items: 52. The Dr Sriram note on the merged article lists the extra questions from the old arch page.
- **Eight Services pages, one format.** Each now follows: What it is, What we treat, How we operate, How we plan your care, Next step. Children's heart surgery adds "Before birth" and "Long term follow-up". Second opinions uses What it is, What we offer, How it works, What to bring, Next step. The less invasive page keeps its two detail panels word for word. Sizes went from 649 to 4,867 bytes to 1,263 to 5,380 bytes (the less invasive page is long only because of Dr Sriram's own technique text).
- **No new medical claims.** Only wording already on the pages or on Dr Sriram's list. The two unconfirmed year claims (1997 bypass, 2015 less invasive) stay as before and are flagged by the site check as "claim to confirm". The generic "How we plan your care" paragraph (observation, medicine or surgery) uses Akshar's own wording from earlier today. Pages are still hidden drafts.
- **Tested.** Normal build: 13 pages, 0 errors. Drafts build: 89 pages, 0 errors, 81 warnings (draft notices and the known claims). In the local preview: all eight pages show exactly one disclaimer, the right headings, the old arch address gives 404, the merged article shows the new title and the double arch section, and Services shows the merged entry with one link. Tablet width not checked.
- **Not done.** Nothing committed or pushed on this branch yet.

### Akshar's answers after pull request 13 (13 December)
- Pull request 13 (folding filters) is merged; the private test site shows the Filters button. Pull request 12 was merged earlier the same day. The branch `claude/after-pr-13-polish` was started from `main` for later work.
- Illustrator for the home page "What we treat" section: on hold. Dr Sriram's review of the drafts: after the final UI polish. Cloudflare items (old token, crawler check, red Workers Builds check): Akshar said skip, "it works fine". Items 7 and 8 (outside-the-site checks, going live): pending.
- Bahasa: removed from Ms Kaur's bio on the website (it now reads English, Malay, Hindi and Punjabi). Not committed yet.
- Article overlap, Akshar's rule: decide by patient ease of understanding and SEO. Claude measured every pair of the 69 articles (shared six-word phrases). The valve pairs score about 50 to 55 percent but are different conditions with a shared layout. Only double aortic arch and vascular ring are the same condition (24 identical sentences of about 55; the ring page already says a double arch is one kind). Recommendation: merge them into one article, "Vascular ring and double aortic arch repair", which would make 52 articles. Waiting for Akshar's yes because it deletes one article file.
- Akshar pasted a gaps list; checked against the files on 13 December: service pages are 649 to 4,867 bytes (all are hidden drafts); `srirams-first-blog.md` is a published 2021 article by Dr Sriram; `DRAFT-NOTES.md` sits in the content folder (not built into the site); `dr-darren-lee.jpg` is 2.79 MB in the source but the site serves 18 and 34 KB versions; `hands-heart.png` (932 KB) is copied into the built site but no page refers to it.

### Patient education: filters fold away (13 December, Akshar: make the filter section collapsible; since committed and merged)
- The Everyone / Adults / Children buttons and the topic jump buttons now sit behind one "Filters" button under the search box. It starts closed. When a filter is chosen the button shows it, for example "Filters: Children", even when closed. Without JavaScript the folding does not apply and the topic buttons simply show.
- Same day: the opened panel now has two visible headings: "Show articles for" above Everyone / Adults / Children, and "Jump to a topic" above the topic buttons. Both fold away with the panel.
- Tested: normal build 13 pages 0 errors; browser at 1280px and 375px: opens and closes, filter chosen is shown on the closed button, counts correct (Children 47, Adults 31), no sideways scrolling, button 44px tall.

### Home page "What we treat" section: design decision (13 December, not on the site)
- Akshar found the section boring. Two new ideas were built on a temporary sample page (`src/pages/sample-treat.astro`, not part of the site, must be deleted before any commit): a drawing of the lungs, heart and aorta that stays pinned while the list of conditions scrolls, with the matching part highlighted; and a "I have been told I have..." plain-words list.
- Akshar chose the drawing (Idea A), then said the hand-built drawing is too basic and chose a professional illustration.
- Next step is Akshar's: approve a budget (a new cost), get quotes from medical illustrators and send them `ILLUSTRATION-BRIEF.md`. Claude cannot hire anyone or send messages. Dr Sriram must check the anatomy in two stages.
- Until the illustration arrives the home page keeps its current "What we treat" cards. The sample page and its scroll behaviour are the starting point for building it in. Nothing was committed.

### Patient education page rebuilt (13 December, Akshar: "update all pages especially patient education"; since committed and merged)
- Why: the page was one very long scroll (about 10,800 px) with the 53 condition articles in a single "Conditions we treat" group, so a parent or patient could not find their condition.
- Now: conditions are split into seven groups by body area and age (Heart valves in adults; Coronary arteries and the aorta in adults; Lung and chest in adults; Holes and blood vessel conditions in children; Valve and complex heart conditions in children; Single ventricle care in children; Lung, windpipe and chest in children). Each group is a plain list of titles with a one-line description. The groups are set in `src/sites/shankar-surgery/patient-education.ts` (`conditionGroups`); an article not named there still shows, under "More conditions".
- New "Find an article" box (type a word) and Everyone / Adults / Children buttons. Without JavaScript the box is hidden and every article shows. On phones the ten jump buttons are hidden so the search box is on the first screen.
- The site-wide search box was removed from this page (it is still on the Search page).
- Same day, Akshar's two follow-ups: (1) the find box and Everyone/Adults/Children buttons now sit inside the grey heading block with the title and intro, above the jump buttons; (2) wording no longer suggests surgery is the only option: group "Your visit and your surgery" is now "Your visit and your care"; the page intro says conditions and "how they are treated, with or without surgery"; the first article is retitled "Your care journey, step by step" (web address unchanged), with its description and two takeaways reworded so steps 4 to 7 read as applying if surgery is chosen. The article body already described observation, medicine and surgery.
- Tested: normal build 13 pages 0 errors; drafts build 90 pages 0 errors; browser at 1280px and 375px: all 69 articles listed, search "valve" gives 18, Children gives 47, Adults 31, no results message works, jump buttons follow the filter, no sideways scrolling, tap targets 44px or more, keyboard focus outline visible.
- Not tested: on the Cloudflare test site (not deployed); tablet width by eye.

### General-information notice on every page (13 December, Akshar: "add disclaimer to all pages")
- Before: the footer on every page already had one small grey line, and the full notice box showed only on articles, service pages, Services and Patient education.
- Now: the full notice box also shows at the bottom of every other page (home, About, Contact, Your visit, both doctor profiles, Privacy, Search). It says "This website explains..." on those pages and "This page explains..." on the medical pages. Not added to Terms (it is the full disclaimer itself) or the 404 page.
- Tested: normal build 13 pages 0 errors; drafts build 90 pages 0 errors; checked 17 pages in the browser: exactly one notice on each, none on Terms and 404.
- Not every page got the new design: only the home page opening and the article contents list changed visually. The review fixes (header, breadcrumbs, tap areas, emergency wording) apply to all pages.

### Design polish: home page opening and article contents list (13 December, Akshar approved the samples)
- Home page opening: the small all-capitals label and the pale-blue phrase are gone, the headline is one colour and larger, and the three grey boxes under the hero are now one calm row with thin dividers (address, hours, phone and email). Akshar asked for NO "open now" status line, so there is none. Opening hours are shown in the row under the hero.
- Long articles on wide screens (about 1150px and up): the contents list now sits beside the text and highlights the section you are reading. On phones and tablets nothing changes (the pill list stays at the top). It applies to the 53 article pages only, through one shared template setting.
- Samples were shown first on a private local server (not part of the site) and approved before the real change.
- Tested: normal build 13 pages 0 errors; drafts build 90 pages 0 errors; browser check at phone, tablet and wide widths: no sideways scrolling, contents list follows jumps and scrolling, About, Services and Contact unchanged. Rollback: revert the commit.

### Website design review and fixes (12 December, Akshar: "fix rest also")
- Review done on the local preview at phone (375px), tablet (768px) and desktop. No sideways scrolling, contrast passes, focus ring visible, page basics complete.
- Emergency wording (Akshar's instruction): every page now says call 995 first. The number +65 6535 8833 is now described as the after-hours number for Dr Shankar's assistance (Contact, Your visit, home page band). Akshar said "call the number" without naming it, so I used the number already on the old site. Please confirm it is the right after-hours number.
- Header: the full menu now shows from 992px wide (was 768px, where it wrapped onto two lines); the brand name no longer wraps.
- Services page: shorter search placeholder (no longer cut off on phones), more compact disclaimer on phones, group buttons now say "Read the overview" while each condition keeps "Know more".
- Home page: the four "What we treat" cards now link to the matching part of the Services page with their own labels (before, three said "Adult services" and went to the same place). Hours wording made consistent.
- Article text column slightly narrower (about 68 characters per line, was 76). "Email us" and brand link now have a 44px tap area.
- Full sweep of all 90 pages (12 December): checked at phone width for page title and description, one heading 1, heading order, sideways scrolling, text contrast, image descriptions and every internal link (89 unique links, none broken). No failures. Also looked at on screen: About, Your visit, Contact, Services, Dr Sriram's profile, a service detail page, Terms, the 404 page and Search (tested on the built site: typing "valve" gives a result).
- Fixed from the sweep: breadcrumb no longer breaks onto two lines on long page names, a gap between a Know more button and the next heading on About, and every arrow link now has a 44px tap area.
- Seen but left alone: Dr Sriram's profile shows FAMS(Singapore) while the home page team card does not (FAMS decision still pending his certificate).
- Not done: a sticky "On this page" list beside long articles on wide screens (the pill list at the top already does that job).
- Tested: normal build 13 pages 0 errors; drafts build 90 pages 0 errors; checked in the browser at 375, 768 and desktop widths.

### Final batch of in-depth articles written: twelve articles, all 53 now drafted (12 December, Akshar: "Yes, final batch")
- Hidden drafts, not published: `anomalous-left-coronary-artery-reimplantation`, `coronary-artery-fistula-repair`, `valvular-aortic-stenosis-repair`, `supravalvular-aortic-stenosis-repair`, `ebsteins-anomaly-repair`, `nikaidoh-procedure`, and the single-ventricle series: `single-ventricle-repair`, `blalock-taussig-shunt`, `norwood-procedure`, `sano-modification-of-the-norwood-procedure`, `damus-kaye-stansel-procedure`, `fontan-operation`. Every one of the 53 lookup items on the Services page now has an article.
- Checked in the local browser: the Services page shows 53 Know more buttons, all different, all opening a page that loads. On the real build they stay hidden until each article is reviewed and published.
- Fact-check: two separate readers, one for the six condition articles and one, with extra care, for the single-ventricle series. Sources read: published case series and reviews, Wisconsin, Rady, Cincinnati and Merck pages, ACC summaries, the 2010 trial paper on the Norwood shunt compared with the ventricle tube. CHOP, Cleveland Clinic, Boston Children's, NHS, StatPearls and the American Heart Association text could not be opened for these, so some points rest on general knowledge (each draft's note lists them).
- Corrections applied: dental antibiotics (for life after a valved tube, donor valve or new valve, and also applied to the earlier children's articles with tubes), what happens without treatment for hypoplastic left heart syndrome and honest wording on transplant and comfort care, the trial result on the two Norwood methods described without figures, aspirin cautions and dehydration warning signs for a shunt, the opening in the Fontan and its stroke risk, blood thinner and pregnancy advice for the Fontan, the extra electrical pathway in Ebstein's anomaly (about one in five), the one-and-a-half ventricle repair, anaesthesia caution in supravalvular stenosis beyond Williams syndrome, balloon risks in aortic stenosis.
- Questions for Dr Sriram raised: does he do all three stages of the single-ventricle series and at what ages; the hybrid approach; heart transplant availability in Singapore (not checked); which technique for Ebstein's and Nikaidoh; the Ross and balloon choices in aortic stenosis; what he tells families about comfort-focused care. Dr Sriram must read the comfort-care wording in particular.
- Tested: normal build 13 pages 0 errors 2 warnings; drafts build 90 pages 0 errors; banned-word scan clean.

### Batch 5 of in-depth articles written: eleven children's heart-defect articles (12 December, Akshar: "Yes, next batch")
- Hidden drafts, not published: `pulmonary-stenosis-repair`, `pulmonary-atresia-repair`, `absent-pulmonary-valve-repair`, `truncus-arteriosus-repair`, `transposition-of-the-great-arteries-repair`, `double-outlet-right-ventricle-repair`, `total-anomalous-pulmonary-venous-repair`, `partial-anomalous-pulmonary-venous-repair`, `complete-atrioventricular-septal-defect-repair`, `partial-atrioventricular-septal-defect-repair`, `aortopulmonary-window-repair`. With the earlier batches, 41 of the 53 items now have an article. 12 remain: anomalous left coronary artery, coronary fistula, aortic stenosis (valve and above the valve), Ebstein's anomaly, and the single-ventricle series (single ventricle, Blalock-Taussig shunt, Norwood, Sano, Damus-Kaye-Stansel, Fontan), plus Nikaidoh.
- Written for parents. Same outline, disclaimer and rules. No outcome figures, stays or recovery times.
- Fact-check: a separate reader compared the statements with CHOP, Boston Children's, UCSF, Merck Manual, Wisconsin and Arkansas children's heart pages and search summaries of reviews. NHS, BHF, GOSH treatment pages, StatPearls and the American Heart Association text could not be opened, so some points rest on general knowledge (listed in each draft's note). Corrections applied: pulmonary atresia lung blood supply wording (the one factual error), a repeated "and and" typo, risks now mention stroke, kidney problems and effects on learning and development, dental antibiotics wording made consistent, transposition timing (first days to two weeks), double-outlet right ventricle wording, partial veins repair wording, aortopulmonary window timing, balloon treatment in pulmonary stenosis.
- Questions for Dr Sriram raised: at what age he operates for each condition; whether he repairs the truncal valve or replaces it; which tube he uses between the heart and the lung arteries; whether he does the arterial switch in the first two weeks; whether he uses the less invasive approach for partial anomalous veins; whether he repairs scimitar syndrome.
- Tested: normal build 13 pages 0 errors 2 warnings; drafts build 78 pages 0 errors; banned-word scan clean.

### Batch 4 of in-depth articles written: nine children's articles (12 December, Akshar: "now continue with next")
- Hidden drafts, not published: `patent-ductus-arteriosus-ligation`, `coarctation-of-the-aorta-repair`, `interrupted-aortic-arch-repair`, `double-aortic-arch-repair`, `vascular-ring-repair`, `chest-wall-defects-in-children`, `tracheal-stenosis-in-children`, `tracheomalacia`, `congenital-lung-malformations`. With the earlier batches, 30 of the 53 items now have an article. 23 remain, all children's heart defects. The lung and chest group is finished.
- Written for parents ("your child"). Same outline, disclaimer and rules. No outcome figures, stays or recovery times.
- Fact-check: a separate reader compared the statements with CHOP pages and review articles (Cleveland Clinic, Seattle Children's, MedlinePlus, NHS could not be opened, so some points rest on general knowledge; each draft's note lists them). Corrections applied: a repeated "and and" typo; where a child is looked after after the operation (not always intensive care); PDA medicines work only in premature babies in the first weeks; double arch is usually repaired even if mild; the arm-artery item is not a complete ring; tracheomalacia and a food pipe that was not joined; lung malformation tumour mention and the debate on removing one that causes no symptoms; suction cup and brace cautions; brain protection wording in the arch repair; extra checks with 22q11 deletion.
- Questions for Dr Sriram raised: whether he operates on premature babies for PDA; the repairs he uses for coarctation; whether he repairs interrupted arch in one stage; keyhole or side-of-chest approach for rings; whether he uses a heart-lung machine or ECMO for windpipe operations; which chest wall operations he offers in children; whether he removes lung malformations that cause no symptoms. Akshar to decide whether the double arch and vascular ring pages stay separate or merge (they overlap).
- Tested: normal build 13 pages 0 errors 2 warnings; drafts build 67 pages 0 errors; banned-word scan clean.

### Batch 3 of in-depth articles written: ten articles (12 December, Akshar: "Yes, next batch")
- Hidden drafts, not published: `pulmonary-valve-implantation`, `ross-procedure`, `marfan-syndrome-aortic-repair`, `redo-aortic-surgery`, `lung-cancer-and-lung-disease-surgery`, `mediastinal-tumour-surgery`, `ecmo-for-lung-failure`, `chest-wall-defects-in-adults`, `atrial-septal-defect-repair`, `ventricular-septal-defect-repair`. With the earlier two batches, 21 of the 53 items now have an article. All adult items are done.
- Same outline, disclaimer and rules as before. Each draft's note lists what is from Dr Sriram's own site and what is new general text for him to check. No outcome figures, sizes, stays or recovery times.
- Questions for Dr Sriram raised by these drafts: which lung diseases besides cancer he operates on; which chest wall operations he does in adults; whether he runs ECMO himself and for which ages; which valve he uses in the pulmonary position; whether he closes holes with a device or only by surgery.
- Tested: normal build 13 pages 0 errors 2 warnings; drafts build 58 pages 0 errors; banned-word scan clean.
- Independent fact-check: a separate reader compared the statements with Cleveland Clinic, published reviews, MedlinePlus and guideline and trial summaries. NHS, BHF, full guideline texts and Marfan Foundation documents could not be opened, so some points rest on general knowledge (listed in each draft's note). Corrections applied: antibiotics before dental work, balloon first for a narrowed pulmonary valve, the Ross valve faces body pressure and has only a limited guideline recommendation, Marfan medicines and pregnancy (some are stopped before pregnancy), checks before a valve placed inside an old valve, segment removal for some small lung growths and radiotherapy as an alternative, teratoma and myasthenia points, brain bleeding as an ECMO risk and that ECMO does not treat the lung illness itself, both chest wall operations are used in adults, Eisenmenger and device erosion for ASD, heart block timing and infant timing for VSD.

### Batch 2 of in-depth articles written: eight adult articles (12 December, Akshar: "Write next batch")
- Hidden drafts, not published: `coronary-artery-bypass-surgery`, `aortic-valve-repair-or-replacement`, `mitral-stenosis-repair`, `mitral-valve-prolapse-repair`, `aortic-aneurysm-surgery`, `valve-sparing-aortic-root-repair`, `bicuspid-aortic-valve-repair`, `tricuspid-valve-repair-or-replacement`. With the pilot, 11 of the 53 items now have an article, so 11 Know more buttons show in the local preview and on the private test site. On the real site they stay hidden until Dr Sriram reviews and Akshar publishes.
- Fact-check: a separate reader compared the statements with public pages (ACC summaries of the 2020 and 2021 US guidelines, a summary of the 2021 ESC/EACTS guideline, MedlinePlus, Cleveland Clinic, Mayo Clinic, NHS trust leaflets, the FDA notice on certain antibiotics). The NHS and British Heart Foundation pages and the full 2020 and 2022 guideline texts could not be opened, so a few points rest on general medical knowledge; each draft's note lists them.
- Corrections applied: when bypass is advised rather than a stent (diabetes alone is not a reason), "beating heart suits some people and not others", transcatheter valve ages and pacemaker, severe narrowing before treatment, balloon valvotomy suitability, warfarin for rheumatic narrowing, causes of prolapse, spinal cord and bowel risks of aortic operations, scans for life after a stent graft, a pacemaker wire passing through the tricuspid valve, pregnancy with a mechanical valve, aspirin after a tissue valve. The same pregnancy and aspirin corrections were also made to the pilot mitral valve article.
- Decision for Dr Sriram: his old site says all his bypass operations are done on a beating heart. Large trials found no overall advantage over stopped-heart surgery, so the page says it suits some people and that a heart-lung machine may be needed. He must correct it to his practice.
- Tested: normal build 13 pages 0 errors 2 warnings (same as before); drafts build 0 errors; local browser shows all eight pages, the disclaimer and the Know more buttons.
- Still to write: 42 articles (see ARTICLE-PLAN.md). Dr Sriram must review before anything is published.

### How the papers were checked
Each title was searched on PubMed with his surname through the public NCBI search service. 12 of 20 titles matched, and the co-authors match the CV (for example Russell, Goldstraw, Brawn, Sethia, Caleb, Chua). 8 were not found (mostly Asian Cardiovascular and Thoracic Annals 2000 and 2001, and a 2016 CT paper). The Rastelli paper's PubMed title differs from the CV's; the PubMed title is used. Not checked: that the "S Shankar" on every match is him beyond title and co-author agreement.

### Tested
- Normal build: 12 pages, 0 errors, 0 warnings (the new page is not built, as intended).
- Drafts build: 37 pages, 0 errors, 29 warnings (25 "draft page was built" plus 4 to review: the 3 old ones, and "Specialist Training Committee" in the new page, which is the committee's real name, so a false alarm).
- Local browser (dev server, port 4330): the page shows the DRAFT banner, 6 section headings, 12 PubMed links, no sideways scroll, and the HTML note is present in the source. Not tested at other screen widths. Not checked on the Cloudflare test site (not pushed).

### Still open
- SMC register, detail page (Akshar's second screenshot, 12 December): Register of Specialists, **Cardiothoracic Surgery**, entry 9 November 1998; registration M05282E; full registration 17 September 1990; practising certificate 1 January 2026 to 31 December 2027; primary place of practice Shankar Surgery, Gleneagles Medical Centre #02-03. This confirms the title "Cardiothoracic Surgeon" and the right to say "specialist". **Two mismatches found:** the register lists only MBBS (University of Madras) **1983** and FRCS (Gen Surg) 1987. His CV says MBBS **1981** and FAMS (Singapore) 1995, and **FAMS is not on the register**. The hidden profile draft now follows the register (no FAMS, no graduation year). The existing pages still show FAMS: clinic.ts (qualifications line, which also feeds the hidden search data), dr-sriram-shankar.md (a FAMS bullet), and home.ts says "cardiac surgeon" where the register term is cardiothoracic surgery. Akshar's decision (12 December): keep FAMS on the existing pages for now and wait for Dr Sriram's confirmation (question 1). The "cardiac surgeon" wording on Home was not decided and is unchanged. Question 1 in the list now asks Dr Sriram for the FAMS certificate and the MBBS year (internship ran to February 1983, so 1983 may be the degree date; unconfirmed). Dr Bhavani's page also shows FAMS(Singapore) and should be checked on the register the same way.
- Everything in Part 1 of the questions list needs Dr Sriram. A Word version of the list has not been made yet.
- The draft page's internal note must be removed when its content is merged into his real profile page.
- Not done yet, waiting for Akshar's yes: remove "Over the last 10 years" from about.md, dr-sriram-shankar.md and the less invasive article, because no CV gives a year for it. Also the three unproven dates stay in the coronary and valve service page drafts until Dr Sriram answers question 1.

## 10 December 2026: article "Key takeaways" and "Next step" blocks, wider word check (branch claude/article-structure-and-word-audit, for Akshar to review)

### Why
Akshar chose "safe structure first" from a list of content ideas. This step adds no new medical claims and publishes nothing: all 11 articles are still drafts.

### What changed
- **Key takeaways box** at the top, and a **Next step** block at the end, of the 11 draft articles (not the 2021 blog post). The takeaways are written in each article's file and only restate what that article already says; Dr Sriram's review of each article covers them too. Files: the 11 files in src/sites/shankar-surgery/content/articles, src/content.config.ts (new optional fields `takeaways` and `nextSteps`, with length limits), new src/components/KeyTakeaways.astro and NextStep.astro, src/pages/patient-education/[slug].astro, src/styles/global.css.
- **Next step links hide themselves while their target is a draft.** Tested: with one article temporarily published, its link to the still-draft aortic service page was left out and "Your visit" remained. "Your visit" is always offered. A service page's link appears by itself when that page is published, with no further edit.
- **Word check widened** (scripts/banned-words.json). Added as build-stopping: "unparalleled, unsurpassed, unmatched, unrivalled, peerless, second to none" and "world, market, industry, regional, global leader". Added as warnings only: outcome numbers and rates (percentages, "success rate"), "cure", "complication-free / no risk / low risk", "one-stop", "award-winning / sought-after / trusted by / internationally recognised", and "from $" prices. These come from the clinic's own rules in SEO-AUDIT.md section 6, NOT from MOH.
- Not changed: how cards and search use summaries. Every service, article and page description is already unique and between 119 and 155 characters (limit 155), so nothing needed fixing.

### Services page: one "Know more" per card (Akshar's request, 10 December)
- Each condition card on /services showed both "Read more" (service page) and "Know more" (article). Now only "Know more". It opens the article when there is a published one, otherwise the service page, so a card with no article (Hole in the heart, Less invasive surgery) still has a way in. File: src/pages/services.astro.
- Effect to know about: once a service page is published, the Services page no longer links straight to it for cards that have an article. Visitors reach it from the article's "Next step" block instead.
- Tested: local dev server (10 cards, none with "Read more"); normal build 12 pages 0 errors; drafts build 32 pages 0 errors.

### Questions list for Dr Sriram written (Akshar's request, 10 December)
- New file QUESTIONS-FOR-DR-SRIRAM.md at the top of the project: 63 numbered questions with an "Answer:" line each, in plain language, six parts: about Dr Sriram (title, dates, hospitals, languages, publications, videos), his colleagues (Dr Bhavani, Dr Darren Lee, Ms Kaur), the clinical pages, what is deliberately not written yet, fees and insurance (for Ms Manjit), and a short list for Akshar and the clinic. Questions needed before the first pages can go live are marked with a star.
- It gathers every open question from: SEO-AUDIT.md section 7, DRAFT-NOTES.md, the hidden draft note at the top of each article, clinic.ts and the earlier STATUS entries. Those sources are unchanged and still valid. Nothing was invented: each question traces to a note or a rule already in the project.
- Not verified: I did not check the answers to any question (the SMC register, hospital listings, insurer panels). One question (the Ms Kaur praise lines) refers to wording that is only on the old live Webflow site, not the new site.
- Plain markdown, so Dr Sriram cannot open it comfortably as it is; a Word version is the sensible way to send it. It was left out of pull request 10 and later carried to the branch claude/doctor-page-from-cvs (see the 12 December entry); updated there (now 70 questions).

### Two missing articles added, every Services card now has one (Akshar's request, 10 December)
- New draft articles in the "Conditions we treat" group: **Hole in the heart: ASD and VSD** (file hole-in-the-heart-asd-and-vsd.md) and **Lung and chest conditions in children** (file lung-and-chest-conditions-in-children.md). They fill the two cards that had no article ("Hole in the heart", "Lung and chest in children"; the second had no link at all).
- Wording comes only from the old Services page, the service page drafts, the existing articles and the two lists of operations on the old less invasive page. No new medical claims. Left unwritten on purpose, because the old site says nothing: symptoms, when a hole needs closing, how common they are, risks, recovery time and hospital stay. Each article's draft note lists these as questions for Dr Sriram.
- Cross-links added (Next step): the "Heart conditions from birth" article now points to the hole-in-the-heart article, and the adult "Lung and chest" article to the children's one. Order numbers of the later articles moved down by 2. Files: the two new articles, services-overview.ts, two existing articles.
- Note: the adult "Lung and chest conditions in adults and children" article still has its own children section, so the children's article repeats it in more detail. If Dr Sriram prefers, the adult article can later be trimmed to adults only.
- Tested: normal build 12 pages 0 errors; drafts build 36 pages 0 errors (27 warnings: 24 "draft built" and the same 3 review items); in the local browser all 10 Services cards link to an article, and the new articles' takeaways and next-step links resolve.

### Conventional and less invasive surgery split into three articles (Akshar's request, 10 December)
- The one combined article is now three draft articles, group "How we operate" on Patient education: **Conventional (open heart) surgery**, **Less invasive heart surgery** (holds the two detailed adult and children sections moved earlier today), and **Choosing between conventional and less invasive surgery** (what we look at, who decides, questions to ask). All wording comes from the old combined article, the old Services page and the About page; no new medical claims, and nothing on recovery, pain, scars or risks of either approach because we have no evidence from Dr Sriram. Each has a draft note for him at the top of its file, plus Key takeaways and Next step blocks.
- The old file was not deleted: its text was split into the three new files (git's history shows the old file as becoming the Less invasive article, which kept the most text). The old address /patient-education/conventional-and-less-invasive-surgery no longer exists; it was never published, so no redirect is needed.
- Links changed: Services page card "Conventional surgery" opens the conventional article; card "Less invasive surgery" opens the less invasive article (it used to fall back to the service page); the About page and Dr Sriram's profile "Know more" now open the Choosing article. Files: services-overview.ts, src/pages/[slug].astro.
- Article order numbers for the other articles were moved down by 2 to make room (same relative order).
- Tested: normal build 12 pages 0 errors; drafts build 34 pages 0 errors (25 warnings: 22 "draft built" plus the same 3 review items as before); in the local browser every card, About and profile link, takeaway and next-step link resolves, the old address returns 404, and the Patient education list shows the three in order. A first attempt failed the build because an unquoted colon in a description broke the file header; fixed by quoting.

### Services page: Know more button fixed at the card bottom, a little smaller (Akshar's request, 10 December)
- The button now always sits at the bottom of its card (22 px above the edge), so buttons line up across a row whatever the text length. Button height 48 px down to 41 px, text slightly smaller. Only the Services page cards are affected (rule scoped to `.svc-group`). File: src/styles/global.css.
- Tested: every card's button measured at the same distance from the bottom on desktop; phone width 375 px, no sideways scroll; normal build 12 pages 0 errors.

### Service page content moved into the articles (Akshar's request, 10 December)
Because the Services page no longer links to the "Read more" service pages, I compared each service page with its article and moved over what the article lacked. Old site wording, no new medical claims. Each article's draft note (the comment at the top of its file) lists what was moved, for Dr Sriram to confirm.
- **Conventional and less invasive surgery:** new section "How less invasive surgery is done" with the two collapsible detail sections (adults, children: access, procedure, assessment, lists of operations), word for word from the Less invasive heart surgery page. They are technical; Dr Sriram may want a plain-language version.
- **Heart valve disease:** new "Valves we treat" list (mitral, tricuspid, pulmonary, aortic and root repair); the rhythm sentence now uses the old site's term "electrophysiological resetting"; one more key takeaway.
- **Coronary heart disease:** one sentence that bypass for a single blocked vessel can be done through a less invasive incision.
- **Aortic aneurysm:** new "Less invasive access" section (aortic valve repair or replacement, valve sparing root repair).
- **Heart conditions from birth:** new "Chest and airway conditions" and "How a plan is made" sections, the echocardiography line, and "some are found only later in life".
- **Nothing to move:** Lung and chest (thoracic) and Second opinions were already fully covered by their articles.
- **Left out on purpose:** "a technique we started in 1997" (coronary), "in 2015" (valve) and "since 1987" (children's). Earlier notes keep these out until Dr Sriram confirms them. They remain in the service page drafts only.
- The service pages themselves are unchanged (still drafts).
- Tested: normal build 12 pages 0 errors; drafts build 32 pages 0 errors (same 23 warnings as before); local browser check of the new sections.

### Still not verified
- **MOH's official banned-word list (Annex A) is still unchecked.** On 10 December the Singapore Statutes Online page refused automated access (HTTP 403) and a web search did not find the Annex A document. The list in the file is still our own compilation. Someone should open the official document in a normal browser and compare.
- The one new warning on the drafts build is a false alarm: the "AI and the internet" article says "be wary of any page that promises a cure", which is advice to readers.
- `npm run speed` (Lighthouse) was not run; the change adds a few lines of HTML to article pages only.

### How it was tested
- Normal build (drafts hidden): 12 pages, 0 errors, 0 warnings, same as before the change.
- Build with drafts shown (the Dr Sriram test copy setting): 32 pages, 0 errors, 23 warnings (20 are the expected "draft page was built"; 3 are review-list items: the "cure" false alarm above, and "a technique we started in 1997 / 2015" in the coronary bypass and heart valve service drafts, which were already flagged before this change). All 11 articles show both blocks, the blog post shows neither.
- Browser, local dev server: aortic article at 1280 px wide and the congenital article at 375 px wide (no sideways scroll, box fits). Server stopped afterwards.
- The word list was run against 39 sample phrases before and after the change.

### How to roll back
Nothing is live. To undo, do not merge the pull request, or revert it on GitHub. The public site is unaffected either way because every article is a draft.

## 10 December 2026: Book buttons open in a new tab (branch claude/book-opens-new-tab, pull request for Akshar to merge)

### What changed
- Akshar reported that "Book an appointment" still did not open a new tab. Checked on the Cloudflare test site: none of the Book links (menu, mobile bottom bar, footer, Home, Your visit, Contact, About card) had a new-tab setting. The live Webflow site was already correct (3 of 3 Plato links on its home page open a new tab).
- All 7 places in the code that use the booking address now have target="_blank" and rel="noopener" (files: Header, Footer, Visit components, pages index, your-visit, contact). Patients keep the clinic site open behind the booking page.
- Not done: no spoken hint that the link opens a new tab (the visible words are unchanged). Booking still happens on Plato's own page; a fully in-site booking needs Plato's API (message drafted for Akshar's WhatsApp group, no reply recorded).

### How it was tested
- Build: 12 pages, 0 errors, 0 warnings; drafts build 32 pages, 0 errors.
- Checked the built pages: 47 links to Plato, all 47 have a new-tab setting; none without.
- Not clicked in a browser, and no real booking made. Not on the test site until the pull request is merged. Nothing is live.

### How to roll back
Revert the pull request on GitHub.

## 10 December 2026: more profile links for search engines only (now combined into pull request 7, branch claude/insurance-panel-wording)

### What changed
- Dr Sriram's hidden search data (the "sameAs" list that Google and AI tools read) now also points to his AIA, Mount Alvernia, Thomson Medical and Raffles pages. Akshar's instruction: these must NOT be shown to visitors. The visible "elsewhere online" list on his profile page is unchanged (Gleneagles, YouTube, LinkedIn). Files: src/sites/shankar-surgery/clinic.ts (new field searchOnlySameAs), src/lib/schema.ts, scripts/site-checks.mjs.
- Also added, at Akshar's request ("all of them, search data only, no content changes"): Thomson Medical and Raffles Health Insurance. Thomson's address contains the word "expert", which the banned-words check rejected. The check (scripts/site-checks.mjs) now skips web addresses inside the hidden search data only; every other word there, and all visible text, is still checked. Tested both ways: the build passes with the Thomson link, and an injected "expert" in the search-data wording still fails the build.
- Raffles: I could not open it (its site showed a bot check, which I did not get past), so it is added from Akshar's list without my confirming it shows him.
- Not added: SGIH (a page listing several surgeons, not a page about him, so it would give search engines wrong information) and Prudential (its list has no page of its own for him).
- Pages found to show different details from this site (not changed here, for the clinic to ask the hospitals): Mount Alvernia lists phone 8943 0368, "Heart & Lung Centre @ Alvernia Pte Ltd" and the old web address drshankarsurgery.com; Thomson Medical lists a clinic at Thomson Medical Centre, phone +65 6350 8817. Whether Dr Sriram consults there needs his confirmation before the site says so.

### How it was tested
- Build: 12 pages, 0 errors, 0 warnings. Drafts build (test site): 32 pages, 0 errors.
- Built Dr Sriram page: the visible list still shows only the 3 earlier links; the 4 new addresses appear only in the hidden data and nowhere in the page text. No em dashes added.
- Not looked at in a browser; not on the test site until the pull request is merged. Nothing is live.

### How to roll back
Revert the pull request on GitHub.

## 10 December 2026: insurer panel wording (pull request 7, branch claude/insurance-panel-wording; this pull request now also holds the profile links entry above)

### What changed
- Fees card on Your visit (file src/sites/shankar-surgery/visit.ts) now ends: "Dr Sriram Shankar is on the panel of AIA, Prudential, AXA, Aviva, Alliance Medinet, Parkway Shenton and Singlife. Please check with your insurer."
- Draft article "Paying for surgery" (Insurance section) lists the same panel. It stays a draft until Dr Sriram reviews it.
- The national basic hospital insurance scheme is no longer mentioned anywhere on the site, as Akshar instructed. The draft article's old sentence about it was removed.
- Insurance section of the draft article rewritten (10 Dec 2026, Akshar asked for it to be more accurate and said to keep Prudential): states Dr Sriram is in private practice (a sentence about public ward subsidies was removed at Akshar's request); cover depends on plan, hospital and ward; some plans leave a deductible or co-payment; panel arrangements can differ by insurer, plan and hospital; and "We will assist you with your insurance questions and your claim" (added at Akshar's request, a service promise the clinic must be able to keep). These are general statements written by Claude, not confirmed by the clinic. Prudential stays in the list although Prudential's own page lists him for Mount Alvernia only; the new sentence about arrangements differing by hospital is the only caveat.
- Source of the list: Akshar's message, not checked with each insurer. One more name Akshar gave ("Ixchange Parway/Healthcare") was left out because the exact name is unconfirmed. The clinic must confirm the list and keep it current.
- Not checked by me: Akshar's statement about which public hospital insurance applies to private practice. Nothing about it is on the site.

### How it was tested
- Build: 12 pages, 0 errors, 0 warnings (the banned-words check passes). With the drafts switch (test site only): 32 pages, 0 errors.
- Built Your visit page contains the new sentence; built article contains the panel line; no mention of the removed scheme anywhere in the build. No em dashes added.
- Not yet looked at in a browser, not on the Cloudflare test site until the pull request is merged. Nothing is live.

### How to roll back
Revert the pull request on GitHub. The live Webflow site is untouched.

## 9 December 2026: page-by-page content update, Home first (new site, branch claude/site-v2-895bbe)

### What changed (Home wording only, file src/sites/shankar-surgery/home.ts; not committed, not on the test copy yet)
- Intro under the main heading now says "Dr Sriram Shankar is a cardiac surgeon at Gleneagles Medical Centre, Singapore. Conventional and less invasive surgery, planned around each patient." (Akshar wanted it to say he is a cardiac surgeon.)
- The three "What we treat" tiles (heart, blood vessels, lungs) no longer list particular operations or conditions, so they do not limit his scope. They now read "Surgery and care for conditions of the heart / blood vessels / lungs and chest."
- "Why Shankar Surgery" intro is now "What you can expect when you see us." Third point is now "Less invasive surgery. Used where it suits the patient."
- Contact band now ends "In an emergency, call +65 6535 8833." (number given by Akshar).
- Children's heart surgery tile left as it was (still names antenatal counselling and complex defects); Akshar has not said whether it should be broadened.

### About page: "Our Algorithm of Care" seven steps added (not committed yet)
- On the live site (shankarsurgery.com/about) the seven steps are a picture (an SVG graphic), so the words cannot be read by search engines or screen readers. On the new site they are real text, in numbered tiles. Files: src/sites/shankar-surgery/content/pages/about.md and src/styles/global.css (.steps).
- The steps are the live wording: 1 Thorough consultation, 2 Clinical diagnosis, 3 Care and surgical options, 4 Pre-surgery arrangements (including financial counselling), 5 Meet the team, 6 Post-surgery updates, 7 Post-operative rehabilitation.
- Small wording differences from the live picture: sentence case for titles ("Care and surgical options" instead of "Care & Surgical Options"); "relevent" spelling corrected; step 6 "Post Surgery, we will..." now "After surgery, we will..."; step 7 "predischarge advise" now "advice before you leave" and "options for your post operative rehabilitation" now "options for your rehabilitation after the operation". The meaning is unchanged. The sentence "It has seven steps." was added to the intro.
- Tested: build 12 pages, 0 errors, 0 warnings; About page checked at 1280 and 375 wide, no sideways scroll, 7 tiles show.

### Workflow change (9 December 2026, Akshar)
- From now the test copy is meant to update by itself when code is pushed to GitHub, instead of Claude uploading the `dist` folder by hand. A manual upload of the latest version was started and cancelled (no sign-in was completed; wrangler is signed out). So https://shankar-surgery-preview.pages.dev still shows the version uploaded earlier on 9 December (before the Patient education redesign). The latest code is on GitHub, not yet on the test address.
- Still to set up in Cloudflare (Akshar's account): connect a Pages project to the GitHub repository and allow Cloudflare's GitHub app to read it. The existing project `shankar-surgery-preview` was created by direct upload, so it may need to be replaced by a new Git-connected project. Settings to use: Node 24 (file `.node-version`), command `npm run build`, output folder `dist`. Decided (Akshar): `main` is the production branch of the test project. `main` was created on GitHub on 9 December 2026 from the branch `claude/site-v2-895bbe` (same commit, nothing new written to it) and set as the repository's default branch. From now on work happens on a branch, a pull request is opened, and Akshar merges it into `main`; each merge will redeploy the test address once Cloudflare is connected. Claude never merges.
- The real domain is not involved. This only changes the test address (which tells Google not to index it).

### One Know more per place (9 December 2026, Akshar)
- Akshar noticed two Know more buttons in some places. Cause: on Services, three pairs of tiles shared one article (Heart defects from birth and Hole in the heart; Lung and chest and Lung and chest in children; Conventional surgery and Less invasive surgery), and the About page Phase 02 card had two buttons.
- Now the first tile of each pair keeps the button and the second does not; Phase 02 keeps only "Getting ready for surgery" (the costs button was dropped, matching the earlier request to remove the fees link there). The costs article is still linked from Your visit and Contact.
- Tested with drafts on: no repeated link on About or Services. Real build: 12 pages, 0 errors.

### Cloudflare clean-up (9 December 2026, Akshar said yes)
- Deleted: the broken build trigger (it pointed at a Worker that does not exist), the Pages project `shankar-surgery-site` and the older upload-based Pages project `shankar-surgery-preview` (its earlier uploads, 2859db40 and 8b213dfa, are gone with it).
- The only test copy now is https://shankar-surgery-website.shankar-surgery.workers.dev, built from GitHub `main` by one trigger. A merge to `main` started a build by itself and it succeeded.
- GitHub has only the `main` branch (Akshar's request). Work now goes on a short-lived branch, a pull request, Akshar merges, then the branch is deleted.

### Test site for Dr Sriram: workers.dev address, drafts visible (9 December 2026)
- Akshar's test address to share with Dr Sriram is https://shankar-surgery-website.shankar-surgery.workers.dev (a Cloudflare Worker, built from GitHub `main`).
- Why it was not updating: Cloudflare had two build triggers. One pointed at a Worker ID that does not exist (so every deploy was refused) and the real one still watched the old branch name. Fixed in Cloudflare: the real trigger now watches `main` and deploys with `npx wrangler deploy`. The broken trigger can be deleted.
- Why the articles were missing: all 11 articles (and Dr Bhavani's page and the service pages) are drafts, and drafts are never built. Added a switch: if the build variable `PUBLIC_SHOW_DRAFTS` is `true`, drafts are built and each shows a DRAFT banner. It is set only on the test Worker. NEVER set it on the real website. Without it the build is unchanged (12 pages, 0 errors); with it 32 pages build and the draft check becomes a warning instead of an error.
- Fixed while testing: the article "Heart conditions from birth and holes in the heart" had a page title over the 70 character limit (it would have blocked publication); shortened.
- Also on the Pages project `shankar-surgery-site` (https://shankar-surgery-site.pages.dev): it builds without the switch, so it shows no drafts. Optional to keep or delete.
- Roll back: revert the pull request on GitHub, or remove the `PUBLIC_SHOW_DRAFTS` variable in Cloudflare to hide drafts again.

### Cloudflare connected to GitHub (9 December 2026)
- Akshar connected the repository in Cloudflare. It was created as a Cloudflare "Workers Builds" project named `shankar-surgery-website` (not a Pages project), building from `main`. The first build ran the site build fine (12 pages, 0 errors) but the deploy step failed, because the project's deploy command is `npx wrangler preview` and the repository had no Cloudflare settings file.
- Fix prepared on branch `claude/cloudflare-deploy-config` (pull request into `main`): adds `wrangler.jsonc` (serves the `dist` folder, 404 page on) and a noindex rule for `*.workers.dev` addresses in `public/_headers` (the old rule only covered `*.pages.dev`, so without it Google could index the test site). Tested locally with `wrangler dev`: pages 200, `/blog` 301, `/about/` redirects to `/about`, unknown address shows 404, security headers present.
- Still needed from Akshar after merging that pull request: in Cloudflare, Workers & Pages, `shankar-surgery-website`, Settings, Builds, set the Deploy command to `npx wrangler deploy`. Then each merge to `main` redeploys the test site.
- The old Pages project `shankar-surgery-preview` still exists and still shows the earlier upload. Delete it only when Akshar says so.

### Code on GitHub (9 December 2026)
- New private repository https://github.com/Sankaranakshar/Shankar-Surgery-Website, created at Akshar's request. The branch `claude/site-v2-895bbe` (all the history from the first Astro import to today) was pushed to it. Because the repository was empty, GitHub made that branch its default branch. There is no `main` branch yet; creating one (and deciding what merges into it) is Akshar's call. Nothing was merged. Cloudflare is NOT connected to this repository; the test copy is still uploaded by hand.
- Secret check before the push: no keys, tokens or passwords found in the tracked files; `.env*`, `dist`, `node_modules` are ignored.

### Patient education redesigned and articles 3 to 9 written (not committed, not on the test copy yet)
- Patient education page: new layout. Articles are grouped under four headings (Your visit and your surgery; How we operate; Conditions we treat; From the clinic) with jump pills, a navy "Start here" panel pointing at the journey article, and cards showing reading time and date. A group with no published article is hidden, so on the real site (today) only "From the clinic" with Sriram's blog shows, plus the search box. The page intro is now "Plain-language articles for patients and families about heart, lung and blood vessel conditions and surgery." (the old intro said "perspectives and up-to-date information"). Each article now ends with "Keep reading" (two other published articles). Groups live in src/sites/shankar-surgery/patient-education.ts; each article's file has a `topic:` line; cards in src/components/ArticleCards.astro.
- Written as drafts (all in content/articles, each with a hidden note listing what Dr Sriram must confirm): 3 coronary heart disease and bypass surgery, 4 heart valve disease: repair or replacement, 5 aortic aneurysm, 6 lung and chest conditions in adults and children, 7 heart conditions from birth including holes in the heart, 8 second opinions and what to bring, 9 paying for surgery: fees, MediSave and insurance. With the first four that is all 11 topics. The build checks the draft files for banned words (it caught one in a note and it was reworded).
- Article 9 contains NO amounts, no MediSave limits and no insurer names; the clinic must supply anything of that kind. Its general explanations of MediSave, MediShield Life and insurance must be checked by the clinic.
- "Know more" buttons added: on every Services tile (each tile has a Read more link to its service page once published, and a Know more button to its article once published); Your visit (Step 2 has the AI article and the second opinions article; Step 3 the journey article; the Fees card the fees article); About (Phase 02 now also has "Know more: costs"); Contact (AI article and fees article). Not added: the Home tiles, because each whole tile already links to Services; adding a second link inside it needs a small redesign of those tiles. Ask Akshar.
- Nothing in the real site changes until Dr Sriram reviews an article and its "draft: true" is removed (reviewer and review date added). The Know more buttons then appear by themselves.
- Tested: build 12 pages, 0 errors, 0 warnings; the built pages contain no Know more button and no new article (drafts stay out); dev preview: Patient education, the Services tiles and an article's "Keep reading" show correctly, no sideways scroll at 1280.

### Test copy updated on Cloudflare (9 December 2026, afternoon)
- Akshar asked for all changes to be pushed to the test copy. Uploaded the built `dist` folder to https://shankar-surgery-preview.pages.dev (deployment 2859db40, the real web address is not involved). It contains everything described in the entries below up to this point: Home wording, About (three phase cards), Services, Your visit, Contact, Dr Sriram's profile. Not on it, on purpose: Dr Bhavani's page and the four articles (drafts are never built).
- Checked live: home, About, Services, Your visit, Contact, Dr Sriram, Patient education, sitemap all load (200); `/blog` still redirects (301); Dr Bhavani's page and the draft article return 404 as intended; `noindex` header present; new wording confirmed on Services and Contact.
- Signing in: Akshar approved a Cloudflare sign-in in his browser for the upload; wrangler was signed out again straight after. The `cf` tool on his Mac is still signed in.
- Nothing committed to git: the uploaded files came from the working tree.
### How to roll back the test copy
In the Cloudflare dashboard open Workers & Pages, shankar-surgery-preview, Deployments, find deployment 8b213dfa (the previous version, the redesign of the morning) and choose "Rollback to this deployment". The test copy only; the live Webflow site is untouched.

### Patient education: first four draft articles and "Know more" buttons (not committed yet)
- Akshar approved a list of 11 article topics (list in the chat on 9 Dec). Written so far, as DRAFTS (visible only in the local preview, not built, not in the sitemap or search): (1) your-heart-surgery-journey, (2) conventional-and-less-invasive-surgery, (10) recovery-after-heart-surgery, (11) before-your-visit-using-ai-and-the-internet. Each has a note at the top (inside the file, hidden on the page) listing what Dr Sriram must confirm. Nothing in them is a statistic, a promise, a recovery time or a date. Banned-words list checked by hand on all four: no hits.
- NOT yet written: 3 coronary heart disease and bypass, 4 heart valve disease, 5 aortic aneurysm, 6 lung and chest conditions, 7 heart conditions from birth including holes in the heart, 8 second opinions and what to bring, 9 fees, MediSave and insurance (needs the clinic's real fee and MediSave facts; no amounts will be invented).
- To publish an article: Dr Sriram reads it, then in its file delete "draft: true" and add "reviewer: Dr Sriram Shankar" and "reviewed: <date>". The build refuses a medical page without those two lines. The author line on each draft says Dr Sriram Shankar, as on the other draft pages; the byline only shows once it is reviewed.
- "Know more" buttons (new component src/components/KnowMore.astro). A button shows only when its article is published, so none appears on the real site yet and no button can lead to a missing page. In the local preview (drafts visible) they appear on: About (under "Conventional and less invasive surgery", and at the bottom of each of the three phase cards: Phase 01 and 02 go to the journey article, Phase 03 to the recovery article); Services (More group: conventional and less invasive surgery); Your visit (Step 2 goes to the AI article, Step 3 to the journey article); Contact (AI article); Dr Sriram's page (journey and conventional articles). More will be added as articles 3 to 9 are written (the Services tiles and the Home tiles).
- Layout change: on About, the heading and intro of "Our Algorithm of Care" now live in the component with the phase cards (src/components/CareSteps.astro and algorithm.ts), so the Know more button for conventional surgery sits under its own section. The jump link and the #our-algorithm-of-care address still work.
- Tested: build 12 pages, 0 errors, 0 warnings (drafts are not built, so the real build contains no new article or button, checked); dev preview: buttons and anchors (#your-first-consultation, #getting-ready-for-surgery) work; phase-card buttons line up at the bottom.

### Contact page revamped (not committed yet)
- Update (Akshar, 9 Dec): the booking form lets people enter remarks. The Contact note and the Your visit Booking step now say "You can add remarks when you book online. This website has no form of its own, so no health details pass through it." Remarks go into the booking system (Plato), not this website; Akshar to confirm that is how he wants it described, and whether people should be told what not to put in the remarks box. Also removed the extra space under the grey note box.
- At Akshar's request. Three cards: Call us (+65 6479 7718, "During opening hours"), Email us (healthyheart@shankarsurgery.com, "After hours"), Book online (the Book button). Then two cards: Find us (address and Google Maps link) and Opening hours (days and times in two aligned columns). Then a short note ("We have no web form, so no health details pass through this website", plus a link to Your visit) and the navy emergency panel. Stacks in one column on a phone.
- The page no longer repeats the big button row and the long list of facts; the details are the same as before (all still read from clinic.ts).
- The emergency panel uses the same wording and numbers as Your visit (visit.ts), so the two pages now agree: the +65 6535 8833 line plus 995 for an ambulance. Akshar still to confirm that (see Your visit entry).
- New small wording: "To ask a question or book an appointment." (from the live site) and "For questions outside opening hours." and "Choose a time that suits you." (new, plain; change if not wanted). The eyebrow "Online" replaces any claim that online booking works at any time, which has not been checked.
- Tested: build 12 pages, 0 errors, 0 warnings; at 1280 (three cards, two cards) and 375 (one column) wide, no sideways scroll; the phone and email links are 44px tall.

### Your visit page revamped (not committed yet)
- At Akshar's request. The page is now: three step cards side by side (Step 1 Booking with the Book button, Call and Email links; Step 2 What to bring; Step 3 At the consultation, with a link to Our Algorithm of Care), then two cards (Where and when: address, map link, hours; Fees, MediSave and insurance), then a navy emergency panel. Jump pills under the intro (Booking, What to bring, Consultation, Find us, Fees, Emergency). On a phone everything stacks in one column.
- Wording is kept as it was, with two small edits: "so that no health details pass" became "so no health details pass", and the fees line now starts with the request to call or email, then names Ms Manjit Kaur.
- Emergency: the old text said only "Call 995". It now shows the emergency line +65 6535 8833 (24 hrs international service) as a large tap-to-call number, as chosen for Home, and keeps 995 for an ambulance. Akshar to confirm that is how he wants both numbers shown; the Contact page still shows only the +65 line.
- The page text now lives in src/sites/shankar-surgery/visit.ts (layout in src/pages/your-visit.astro, styles .visit-*, .info-card, .emergency in src/styles/global.css). Phone, email, address, hours and the emergency number still come from clinic.ts. The links #booking and #fees-medisave-and-insurance still work.
- Tested: build 12 pages, 0 errors, 0 warnings; at 1280 (three step cards, two info cards) and 375 (one column) wide, no sideways scroll; jump pills 44px tall.

### Services page revamped (not committed yet)
- At Akshar's request ("completely revamp"). Each of the three groups (Adults, Children, More) now has its own header on the left (small label, heading, one line) with the condition tiles on the right; on a phone the header sits above the tiles. Jump pills (Adults, Children, More) are under the intro. A light band at the bottom, "How we plan your care", links to Our Algorithm of Care on the About page.
- Wording changes (the ones proposed in chat): intro now "Surgery for conditions of the heart, the blood vessels, and the lungs and chest, in adults and children."; the sentence "Choose a condition to read more" appears automatically only once at least one condition page is published (none are yet, so no tile is a link); Coronary heart disease starts "In adults and children."; new third children's tile "Lung and chest in children" (chest wall defects, windpipe problems, lung conditions present from birth); Second opinions line now mentions medico-legal opinions.
- Added at Akshar's request (9 Dec): a "Conventional surgery" tile in the More group, before "Less invasive surgery": "Open heart surgery in the conventional way, including surgery on a beating heart." Akshar meant conventional open heart surgery and beating heart surgery (not general surgery). It points at a page that does not exist yet (slug conventional-heart-surgery), so it shows without a link.
- NOT added on purpose: the live page's dates ("since 1997", "since 2015", "since 1987") and the word "specialise". Dr Sriram must confirm the dates first.
- To do: the new tile "Lung and chest in children" points at a page that does not exist yet (slug childrens-lung-and-chest); it shows without a link until that page is written and published.
- Also fixed: tile headings had an extra gap above them on every page that uses tiles (a leftover spacing rule).
- Files: src/pages/services.astro, src/sites/shankar-surgery/services-overview.ts, content/pages/services.md, styles .svc-* in src/styles/global.css.
- Tested: build 12 pages, 0 errors, 0 warnings; Services at 1280 (header plus two columns of tiles) and 375 (one column), no sideways scroll, jump pills 44px tall.

### About page: "Our Algorithm of Care" redesigned as three phase cards (not committed yet)
- At Akshar's request the seven steps are now three side-by-side cards on a wide screen (stacked on a phone): Phase 01 Assessment & Plan (steps 01 to 03), Phase 02 Preparing for Surgery (04 to 05), Phase 03 Recovery & Aftercare (06 to 07). Navy and navy tints only, no script. This replaces the single stacked list described below.
- Step titles follow Akshar's wording: Thorough Consultation, Clinical Diagnosis, Care & Surgical Options, Pre-Surgery Arrangements, Meet Your Care Team, Discharge & Rehabilitation (the live picture said "Meet The Team" and "Post-Operative Rehabilitation"). They are in Title Case as given; the rest of the site uses sentence case for headings.
- Link in the cards: "See how to book →" (step 01, Your visit, Booking); its tap area is 44px tall. The "View fees, MediSave & insurance →" link on step 04 was removed at Akshar's request (9 Dec).
- Wording lives in src/sites/shankar-surgery/algorithm.ts; layout in src/components/CareSteps.astro; styles .phases in src/styles/global.css. The intro line now says "It has seven steps in three phases."
- Tested: build 12 pages, 0 errors, 0 warnings; About page at 1280 (three equal columns) and 375 (one column) wide, no sideways scroll.

### About page: five tidy-ups (not committed yet)
Files: content/pages/about.md, src/pages/[slug].astro, src/sites/shankar-surgery/clinic.ts, src/styles/global.css.
1. Jump links under the heading (Our Algorithm of Care, Dr Sriram, Dr Bhavani, Dr Darren, Ms Manjit). The pills are now 44px tall (they were 29px). Jump targets stop below the floating menu.
2. Order: "Conventional and less invasive surgery" now has its own heading before the seven steps. "Patient education" moved to the end, after the team.
3. Step 1 links to "See how to book" (Your visit, Booking). Step 4 links to "See fees, MediSave and insurance" (Your visit). The Plato booking link itself is not copied into the About text, so it stays in one place.
4. Dr Sriram's bio on About cut to two sentences plus the link to his profile page. The longer text repeated his profile page. Only the About page showed that bio.
5. Page name made consistent: heading "About Shankar Surgery", breadcrumb and browser tab "About us". The browser tab was "Our approach, doctors and team" before, so the tab title is now shorter and carries fewer search words; the description still carries them.
- Tested: build 12 pages, 0 errors, 0 warnings; About page at 1280 and 375 wide, no sideways scroll, all five jump links reach their targets.
- Still needs the clinic: Dr Darren's plain-language line, Dr Bhavani's and Dr Darren's titles, which languages Ms Kaur speaks, a role line for Dr Bhavani.

### Doctor profiles: Dr Sriram improved, Dr Bhavani added as a draft (not committed yet)
Files: content/pages/dr-sriram-shankar.md, content/pages/dr-bhavani-sriram.md (new), clinic.ts, [slug].astro, Team.astro, index.astro, PageLayout.astro.
- Dr Sriram's page: new "What he treats" (links to Services), "Qualifications" with plain meanings (MBBS, FRCS(Eng), FAMS(Singapore)), training and career joined, "What to expect when you see him" (links to Our Algorithm of Care). No years or hospital affiliations added, because none are confirmed.
- Dr Bhavani's page is a DRAFT (`draft: true`): visible only in the local preview, not built, not in the sitemap or search, not linked. Her card on Home and About still goes to her place on the About page. Remove `draft: true` and her page goes live and her cards link to it automatically.
- Her page says: trained in paediatrics and neonatology; Visiting Consultant in the Neonatal Intensive Care Unit at KK Women's and Children's Hospital (KKH page, read 9 Dec 2026); established a clinic for people with Down's syndrome at KKH (the clinic's own earlier wording); received a Healthcare Humanity Award, Selflessness category (Akshar confirmed she won; the Straits Times article could not be read from here, so year and organiser are not shown).
- MINDS: Akshar first asked for no mention, then asked for her work as a founder of the MINDS Developmental Disabilities Medical Clinic to be on her profile page, under the Down's syndrome work. It is now there (section "Down’s syndrome and intellectual disability"): one of the founders, opened 2018, health checks and preventive care for people with intellectual disability, and she leads the clinic. Sources: Straits Times article of 22 Mar 2018 (reprinted on the NTU blog) and a MINDS Instagram post of 19 Dec 2025. Because her page is a draft, MINDS is not in the built site. Her short bio on the About page still does not mention MINDS (the earlier line was removed); add it back if wanted.
- Update from Akshar (9 Dec): she is no longer a Visiting Consultant at KKH and now works full time at MINDS. Employment details are not to be shown. Removed: the "Newborn care / Visiting Consultant" section, the KKH profile link (it still listed her as a visiting consultant), "cares for newborn babies" in her page description, and "In addition to her neonatal duties" in her About-page bio. Kept: her training, the Down's syndrome clinic she established at KKH, the MINDS founding role, the award. Her page no longer says where she works now.
- ON HOLD (Akshar, 9 Dec): adding more about Dr Bhavani's paediatrics and neonatology work. No checkable public details were found (PubMed and Europe PMC searches gave nothing usable), so it needs facts from her: where and when she trained and worked, her neonatal and paediatric focus, and any papers or talks she wants listed. Also check the line "established a clinic for people with Down's syndrome at KKH": KKH's own Down Syndrome Clinic is co-led by other doctors, and the 2018 article about her founding role is about the MINDS clinic. Her page stays a draft.
- Earlier in the same day, also added to her page: a Qualifications list (MBBS, MRCP(UK), FAMS(Singapore) with plain meanings) and a link to her KKH profile ("elsewhere online" and in the hidden search data). The "elsewhere online" label on profile pages now uses the doctor's own name.
- Before her page goes live, confirm with her: SMC register title, that she still holds FAMS (KKH lists only MBBS and MRCP(UK)(Paed)), that she is still at KKH, the Down's syndrome clinic wording, the award wording and year (and that an award line is allowed under the MOH advertising rules), and her role at Shankar Surgery. The list is also written as a comment at the top of her file.
- Doctor profile pages no longer show a row of jump links (they are short). The draft banner now says "the doctor concerned".
- Tested: build 12 pages, 0 errors, 0 warnings; Dr Sriram's page at 1280 and 375 wide; Dr Bhavani's draft in the dev preview at 1280 and 375 wide; no sideways scroll.
- Gleneagles' page for Dr Sriram could not be read (access refused), so nothing new from it was used. A search summary mentioned a National Heart Centre role; not used, as SEO-AUDIT.md says that line is out of date.

### Questions to settle
- "Cardiac surgeon": the rest of the site says "Cardiothoracic Surgeon" (the registered specialty is cardiothoracic surgery, to be confirmed on the SMC register, see the 8 Dec questions below). Dr Sriram should confirm he is happy to be called a "cardiac surgeon" in advertising.
- The Your visit page still says "In an emergency: call 995 or go to the nearest hospital emergency department". Home now gives +65 6535 8833. For a life-threatening heart emergency the usual advice is 995. Decide whether both pages should say the same, for example "call 995, or +65 6535 8833". Whose number is +65 6535 8833 is not recorded here.
- The emergency number is plain text, not a tap-to-call link.

### How it was tested
- Site build: 12 pages, 0 errors, 0 warnings (this includes the banned-words check). No em dashes.
- Built home page checked in the browser at 1280 and 375 wide: new wording shows, no sideways scroll.
- Not yet checked on the Cloudflare test copy (not uploaded). Nothing is live.

### How to roll back
Not committed: discard the change to src/sites/shankar-surgery/home.ts (git restore), or revert the commit once it is committed.

## 8 December 2026 (afternoon): advertising-rules wording

### IMPORTANT: the live site already matches the preview
- Found at 11:19 UTC: shankarsurgery.com was published at 11:07:42 UTC on 8 Dec 2026. It now matches the preview from that time: testimonials removed, new contact line, /blog redirects to /patient-education, the new headings and degrees.
- This means the earlier notes below that say "live unchanged" were true only before 11:07. Who or what published to live is not known. The likely cause is the Publish button in the Webflow Designer, which publishes to every domain unless the custom domains are unticked.
- Live robots.txt still allows Google ("Allow: /"). Checked.
- At first the live site still had the old praise wording, because the 11:22 publish went to webflow.io only. It was released to live at 11:24, see below.
- Decision needed from Akshar: whether to release this wording to live (needs his explicit yes and a rollback note).

### Released to live (11:24 UTC, on Akshar's "yes push to live")
- Published the whole site to shankarsurgery.com, www.shankarsurgery.com, drshankarsurgery.com, www.drshankarsurgery.com and webflow.io. Before publishing, checked that no page was edited after the 11:22 preview publish, so live got exactly what was tested.
- Tested on live: live shows "Last Published 11:24:15". None of the old praise wording is on any live page (Home, Services, About, Contact, Patient Education, the article). Hidden page data is valid. Home, Services, About, Contact and Patient Education are identical to the tested preview, apart from the web address. www and drshankarsurgery.com still redirect (301) to shankarsurgery.com. robots.txt still allows Google. Visual check of the live homepage looks right.
- Rollback: restore the Webflow backup from before 8 Dec 2026 11:21 UTC (Site settings > Backups), then publish to all domains. That brings back the 11:07 version, which had the old praise wording.

### What changed (preview only: shankarsurgery.webflow.io, published 11:22 UTC)
Reason: Singapore's Healthcare Services (Advertisement) Regulations 2021, MOH's advertising FAQ (Annex A banned praise words) and SMC Ethical Code G2. Wording only, no layout or style changes.
- Home: intro paragraph now "Shankar Surgery provides surgical care for adults and children with heart, lung and blood vessel conditions." and "We treat heart, lung and blood vessel conditions using both conventional and less invasive surgery." Google description "expert" changed to "specialist". Social share description and hidden page data: "with expertise in" changed to "including".
- Services: "experienced specialists", "extensive experience", "wide experience", "We are experienced in" (twice), "We have experience in managing chest wall defects" and "expert opinions" replaced with plain wording ("The doctors at...", "We perform...", "We manage..."). "Trachomalacia" corrected to "tracheomalacia".
- About: "experienced team" and "innovative centre" sentences replaced; "one stop" sentence replaced (same as Home); "trained extensively" and "extensive training" changed to "trained" and "training"; Google description no longer says "clinical excellence" (social share copies it).
- Patient Education: footnote typo "a your healthcare provider" corrected.

### Not changed, questions for Dr Sriram
- Dr Bhavani Sriram's title "Paediatric Practitioner" (Home, About, About hidden data). If she is on the SMC Specialist Register, the title is "Paediatrician".
- "Adult Cardiothoracic Surgeon" for Dr Darren Hai Liang Lee (About and hidden data, where he is "Dr. Lee"). Is he on the Specialist Register, and what is his registered title?
- "Specialist" is used on the Home descriptions. Confirm Dr Sriram is on the Specialist Register (cardiothoracic surgery).
- Left as is, for later: About, Ms Manjit Kaur, "She has been pivotal in managing patients" and "She is well versed in the conditions we treat".

### How it was tested
- Downloaded every preview page (Home, Services, About, Contact, Patient Education, the article, Search, 404) after publishing: none of the old wording is left, all new wording is present, hidden page data is valid on every page, no em dashes.
- Compared the page code before and after: the structure is identical on all five main pages, only the words changed.
- Browser check: Home intro and About "Why Shankar Surgery?" text look right.
- Live site checked after publishing: still "Last Published 11:07:42", still the old wording, so this publish did not touch it.

### How to roll back (this afternoon's wording)
Restore the Webflow backup from before 8 Dec 2026 11:21 UTC (Site settings > Backups), then publish to the webflow.io address only.

## 8 December 2026

### What changed (preview only: shankarsurgery.webflow.io)
The live site, shankarsurgery.com, was NOT changed. Checked after publishing: its homepage title is still "Shankar Surgery".

- Page titles and descriptions: "Pediatric" changed to "Paediatric" on Home, Services, Contact and Patient Education. The homepage title now starts with "Dr Sriram Shankar".
- Article pages: the title is now the article's own title plus "| Shankar Surgery Singapore". The description is the article's Post Summary. The one published article (2021) has no summary, so its description is empty.
- Structured data (the hidden information for Google):
  - All addresses now use https://shankarsurgery.com.
  - The logo points to the real logo file. The two broken links (/logo.png, /og-image.jpg) are gone.
  - The full clinic address (#02-03 Gleneagles Medical Centre, 6 Napier Road, Singapore 258499) and phone number are now in the data.
  - Doctors' full names are used.
  - The 5 patient review entries were removed from the About page data. The SMC ethics code bans testimonials on sites the doctor controls.
- Headings: the "We are here to help you!" block is now an H2 on Home, Services and About. "Clinic Manager & Head Nurse" on About is now H2. The article title in the Patient Education list is now H2. Visual size is unchanged (checked in the browser).
- Footer: "© 2021" changed to "© 2026".
- The Elfsight widget code moved from the page header to the end of the page. The Google Analytics tag and the security setting now load correctly in the header. (Later the same day Elfsight was removed entirely, see below.)

### Already in place (no change needed)
- /blog redirects (301) to /patient-education on the PREVIEW only. Corrected later the same day: on the live site the Patient Education page is still at /blog (200) and /patient-education returns 404. Go-live will move it and the redirect will start working.

### Done later the same day (in Webflow, via Claude in Chrome)
- Canonical tags: removed the per-page overrides on Home, Services, Contact and Patient Education. All of them pointed to www.shankarsurgery.com, and Services pointed to the homepage. Every page now falls back to the site-wide setting, which was already https://shankarsurgery.com. Checked on the preview: all 6 pages, including the article, now point to https://shankarsurgery.com plus their own path.
- Webflow subdomain indexing is now OFF (Site settings > SEO). The preview's robots.txt now says "Disallow: /". The live robots.txt is unchanged and still allows everything.

### Removed on Akshar's instruction (preview only)
- Patient testimonials: removed the "What our Patients Say" section (5 testimonials) and the 3 pop-up boxes holding the full letters from the About page. Reason: the SMC Ethical Code (section G2) bans testimonials on websites the doctor controls. No other page had testimonials.
- Weglot (translation tool): removed from the site header code and from the Home and Contact page code. It was already broken on the live site, with the error "project has been deleted".
- Elfsight widget: removed from the site footer code. It was already empty on the live site and showed nothing.
- Google Analytics and the security setting were kept.
- Tested: no page on the preview contains Weglot, Elfsight or testimonial text. Google Analytics is still on every page. The About page looks clean on desktop and mobile, with no console errors. The live About page still has the testimonials, because live is unchanged.

### Degree and main headings (preview only)
- Dr Sriram's degree corrected to "MBBS, FRCS(Eng), FAMS(Singapore)" on the Home page (was "MB.") and the About page (was "BS"), and in the About page Google data. Source: his Gleneagles Hospital profile, which lists MBBS (Chennai, India), FRCS (England), FAMS (Singapore).
- Main headings (H1) added:
  - Services: new visible heading "Cardiothoracic, Paediatric and Vascular Surgery", above the intro text. This is new wording on the page.
  - Contact: "LET'S TALK" is now the H1. Same text and look as before.
  - Patient Education: "Patient Education" is now the H1. Same text and look as before.
- Tested: every page on the preview now has exactly one H1. Visual check of Services, Contact and Patient Education looks right. The live site still shows "MB." on the homepage (live unchanged).

### Not done
- The Services page tab button still says "Pediatric" (US spelling) in visible text. Adding one changes the visible design, so the wording needs approval.

### Found during testing
- Dr Sriram's degree was written "MB." on the homepage and "BS" on the About page. Corrected on the preview, see "Degree and main headings".
- The homepage line "we are available 24x7 for you help!" had a grammar error and an unconfirmed claim. Replaced on the preview after Dr Sriram's answer, see "24x7 line replaced".

### How it was tested
- Downloaded every page on the preview and checked the title, canonical tag, headings, footer year and code placement.
- Checked that each page's structured data is valid.
- Visual check of the homepage in the browser.
- Confirmed the live site is unchanged.

### Go-live sign-off document
- Written for Dr Sriram in Claude Docs: "Shankar Surgery website: go-live sign-off" (https://claude.ai/artifact/Pt39BSBF152djrCRXavQgw). It is private to Akshar until he shares it.
- It lists the visible changes page by page, the search fixes, a 6-item checklist (degree, Services heading, testimonial removal, the 24x7 line, the "Pediatric" button, approval to publish), the go-live steps and the rollback.
- Next step: Dr Sriram reviews and ticks the checklist. Then make any wording changes on the preview, recheck, and publish to live only with Akshar's explicit yes.

### 24x7 line replaced (preview only)
- Dr Sriram answered: available on the clinic phone during working hours, and by email or WhatsApp after hours.
- On Home, Services and About, "we are available 24x7 for you help! You can also chat with us through whatsapp." is now "To ask a question or book an appointment, call the clinic on +65 6479 7718 during opening hours. After hours, email us at healthyheart@shankarsurgery.com."
- WhatsApp not added: the site has no WhatsApp number or link anywhere. Akshar decided on 8 Dec 2026 to leave WhatsApp off the website.
- Tested: published to webflow.io only. "24x7" no longer appears on any of the three preview pages. Visual check of the homepage block in the browser looks right. Live site still shows the old 24x7 line (unchanged).

### Google Search Console findings (read only, nothing changed)
Checked on 8 Dec 2026 with the clinic's Google account (signed in by Akshar in the FettleMed Chrome profile). Last 12 months, all versions of shankarsurgery.com together:
- 530 clicks, 16,300 times shown in Google, average position 11.9.
- Google splits the homepage in two: https://shankarsurgery.com/ (position 12.7) and https://www.shankarsurgery.com/ (position 5.3). Cause: the live pages tell Google the www version is the main one, but www redirects to the non-www one. The preview fix (canonicals) ends this once live.
- Searches for Dr Sriram's name: "dr sriram shankar" shown 2,093 times at position 13.9, "sriram shankar" 1,577 times at 13.3 (page 2). "shankar surgery" ranks 1.9.
- Specialist searches rank very low: "best aorta surgeon singapore" 222 times at 58.9, "aorta surgeon singapore" 194 at 60.4, "heart surgeon singapore" 113 at 67.7, "cardiothoracic surgeon singapore" 53 at 58.3. Chinese-language heart specialist searches also appear (positions 24 to 72).
- "dr shankar cardiologist" is searched (332 times) though Dr Sriram is a surgeon.
- Indexing: 6 pages indexed. Only index.html excluded (normal). Sitemap last read by Google on 6 Sep 2025, 6 pages. /patient-education is unknown to Google (expected, it is not live yet).
- Speed (Core Web Vitals): not enough visitors for Google to report.
- drshankarsurgery.com and www both redirect (301) to shankarsurgery.com correctly.
- Small issue: the preview sitemap lists /search (Webflow's site search page), which should not be in Google.

### How to roll back
Only the preview changed. To undo, restore a Webflow backup from before 8 December 2026, 06:30 UTC (Site settings > Backups). Then publish to the webflow.io address only.

---

## 8 December 2026 (later): local copy of the website for Cloudflare Pages

### What changed
- New project in `Desktop/SHANKAR SURGERY/Website`, on the git branch `astro-rebuild` (nothing on main). Built with Astro, a tool that turns page files into a plain website.
- The six pages (Home, Services, About, Contact, Patient Education, Sriram's first blog) and Webflow's "Page Not Found" page are copied from the PREVIEW (shankarsurgery.webflow.io), last published 10:18 UTC on 8 Dec 2026, copied at about 15:53 Singapore time.
- Copied exactly: page titles, descriptions, social tags, canonical addresses, headings, structured data (JSON-LD), page custom code (for example the Services tab fix), the Google Analytics tag G-LYXCDC2595, the "© 2026" footer and all "Appointment" links to Plato Medical.
- All 42 images and the stylesheet now come from this project, not from Webflow. Images are compressed when the site is built: 20.4 MB down to 4.4 MB.
- Webflow's JavaScript is gone. Two small pieces of our own replace it: the mobile menu and the Services tabs (also usable with a keyboard).
- Added: `robots.txt`, `sitemap.xml` (the six pages, no /search) and `_redirects` (/blog goes to /patient-education with a permanent 301 redirect).
- The Services video now uses Vimeo's own player address instead of Webflow's embed service (the video is the same).
- Contact form: replaced by two buttons, "Call +65 6479 7718" and "Email us" (opens the visitor's own email to healthyheart@shankarsurgery.com). Akshar's decision, 8 Dec 2026: no form, so no patient message (which may contain health data) passes through the website. The buttons sit in the same light band where the form was.

### How it was tested
- Automatic check (`npm run check`) against the live preview, all pages: titles, descriptions, social tags, canonicals, H1/H2 order, structured data, page custom code, Analytics, footer, appointment links, every image present, robots/sitemap/redirect files. All passed.
- Full-page screenshots of both sites at desktop (1440 wide), tablet (768) and mobile (375), compared pixel by pixel. Home, Services, Patient Education and the article: identical (Services on mobile: tiny JPEG speckles only). About: identical except tiny compression speckles in two photos, not visible. Contact: differs only where the form was (now the two buttons).
- In the browser: mobile menu opens and closes the same way as the preview; Services tabs switch correctly and open on "Adult"; map and video load; no console errors; no files load from Webflow.
- Not tested locally: the /blog redirect (the local preview server ignores `_redirects`; it only works on Cloudflare). The file itself was checked.

### Open questions for Akshar
1. DECIDED: contact form replaced by Call and Email buttons (see above). Still open: the Contact page intro says questions can be sent "through the form below". That text comes from the preview, so it should be changed in Webflow (with Dr Sriram's sign-off) and re-copied, for example to "...through the buttons below or the telephone numbers on this page".
2. Patient Education has a search box that uses Webflow's search page (/search). On the new site that page does not exist, so searching shows "Page Not Found". Options: remove the box (there is only one article), or point it at a Google search of the site.
3. The structured data still names the logo by its Webflow address. Before the Webflow plan is cancelled, it must point at our own copy, otherwise Google sees a broken logo.

### How to work on it (for the next session)
- `npm run import` re-copies everything from the preview (run it again after any Webflow edit; the preview is still being changed today).
- `npm run build`, then `npm run check` compares the result with the preview.
- `npm run preview` shows the built site at http://localhost:4321.

### Contact buttons: how they were tested
- Built the site, `npm run check` passed on all pages.
- In the browser on desktop and phone size: both buttons show, are the same size, call +65 6479 7718 and email healthyheart@shankarsurgery.com. On a phone they stack one above the other. No console errors. The space below them is the Google map loading, the same as on the preview.

### How to roll back
Nothing was deployed, no accounts were created and no DNS was touched. To undo, delete the branch `astro-rebuild` or the `Website` folder. The Webflow site is unaffected.

---

## 8 December 2026 (evening): search and AI-search audit

### What was done
- Wrote SEO-AUDIT.md: a full audit of how the clinic shows up on Google, Bing and AI tools, with a page plan, a 4-phase plan and the Singapore advertising rules. Nothing on any website was changed.

### How it was checked
- Speed and search checks (Lighthouse, simulated phone) on the local copy, the preview and the live site. Local home page: speed score 94, main image in 2.9 s. Live: 68 and 7.8 s.
- Word counts, headings, image descriptions and links counted on every page of the local copy.
- Competitor research on Bing (Singapore setting), because Google blocked automated searches; Google Maps for business profiles.
- Rules read from the primary texts: Healthcare Services (Advertisement) Regulations 2021, MOH advertising FAQ (Oct 2023, banned-words list), SMC Ethical Code 2016 and the edition that starts 1 Jan 2027 (advertising section unchanged).

### Main findings
- Outside profiles (Gleneagles, Thomson, Practo, healthfinder, sgih) outrank the site for his name; several are wrong (cardiologist, wrong phone, old roles) and most do not link to the site. Google Business Profile says "Floor 4" instead of #02-03.
- The site has no separate pages per condition; competitors rank with them. The aorta searches are led by thin or vascular-surgeon sites, so they are winnable.
- Wording that breaches MOH's banned list is still on the preview: "extensive experience" (Services), "innovative centre" (About). Fix before go-live.
- Doctor titles to check on the SMC register: "Paediatric Practitioner" (Dr Bhavani), "Adult Cardiothoracic Surgeon" (Dr Darren Lee).

### Next
- Akshar decides which phase to start; Dr Sriram answers the questions in section 7 of SEO-AUDIT.md.

---

## 8 December 2026 (evening): wording fixed for advertising rules, local copy updated

### What changed
- On the Webflow preview (done in another session, published to webflow.io only, 11:24 UTC): every phrase flagged in SEO-AUDIT.md section 6 was rewritten, including the hidden page descriptions and page data. Examples: "extensive experience" became "We perform surgery for patients with complex heart defects"; "innovative centre" removed; "expert" and "clinical excellence" removed from search descriptions; typing errors "Trachomalacia" and "a your" fixed.
- Kept on purpose until checked on the SMC register: "Paediatric Practitioner" (Dr Bhavani Sriram) and "Adult Cardiothoracic Surgeon" (Dr Darren Lee).
- Local copy re-imported from the preview. It also brought in the other session's formatting code: the phone and tablet menu layout, the 404 page styling, and the Services tabs fix.

### How it was tested
- `npm run check`: all pages match the preview (titles, descriptions, headings, page data, custom code, Analytics, footer, appointment links, images). Passed.
- Searched every built page, including hidden descriptions and page data, for the 16 flagged phrases: none left. All 7 new phrases found.
- Screenshot comparison at desktop, tablet and phone sizes: Home, Services, Patient Education and the article match. Contact differs only where the call and email buttons replace the form. About matched once the screenshot tool's glitch on long pages was ruled out (checked screen by screen and in a real browser window: identical apart from compression specks).

---

## 8 December 2026 (late): plan for the new website

### What changed
- Akshar decided: Webflow is no longer the source. The new site will be built in this project only, in a new session, after the plan is approved.
- Confirmed the live site now shows today's fixes (live homepage "Last Published" 11:24 UTC, title "Dr Sriram Shankar | Cardiothoracic & Paediatric Surgery Singapore"; /patient-education returns 200).
- Wrote WEBSITE-PLAN.md: goals and targets, what stays the same, 9 decisions with recommendations, new site map, page template, design direction, technical build, advertising-rule checks built into the build, sister-company setup, content workflow, testing and launch with rollback, phases, costs and risks. Nothing was built.

### Next
- Akshar approves the plan and answers the 9 decisions in section 3.
- Send Dr Sriram the questions in SEO-AUDIT.md section 7.
- Then a new session starts Phase A (two home page designs) on a new branch, `site-v2`.

---

## 8 December 2026 (night): new website, Phase A (foundation) built locally

Branch: `claude/site-v2-895bbe` (cut from `astro-rebuild`). Nothing merged, pushed or deployed. No accounts created, DNS untouched.

### What changed
- **Akshar's answers to the 9 decisions** are recorded in WEBSITE-PLAN.md section 3. Three differ from my recommendation: wait until all service pages are written before launching (4B); copy the project later for the sister company instead of building a shared two-site setup now (5B); search added now (8B; Akshar confirmed after I first read "Add search" as later). Chinese pages are widened to **Chinese and Bahasa Melayu**.
- **Design:** I built two home page designs (A clean and clinical, B warm and personal). Akshar chose **A**, with the instruction to keep the design and improve structure, content and usability. The two trial pages are removed again (they stay in the git history).
- **New foundation** replaces the Webflow copy:
  - One layout for every page: header, menu that works on phones without any code, footer, and a Book / Call / Email bar fixed to the bottom of the screen on phones.
  - **Clinic facts file** (`src/sites/shankar-surgery/clinic.ts`): name, address, phone, hours, emergency number, appointment link, analytics ID, profile links, doctors with qualifications and short biographies. The header, footer, contact page, home page and the hidden search data all read from it.
  - **Text lives in Markdown files** in `src/sites/shankar-surgery/content/` (pages, articles, services). Each file must have a title (60 characters or fewer), a description (155 or fewer) and a last-changed date; medical pages must also have an author, a reviewer and a review date, or the build stops.
  - **Hidden search data** on every page: clinic (MedicalClinic) with address, hours and the Gleneagles, YouTube, LinkedIn links; doctors (Physician); breadcrumbs; page type and dates. No reviews or ratings, ever. Doctor titles that are not confirmed are not published.
  - Automatic **sitemap with last-changed dates**, `robots.txt` allowing all search and AI crawlers (decision 7), `_redirects` (old /blog and /posts/srirams-first-blog now go to the Patient Education addresses, permanent 301), a **404 page**, and `_headers` (caching and basic security headers for Cloudflare).
  - **Fonts stored on our own site** (Montserrat and Source Sans 3, 3 files, about 100 KB in total instead of 7 Google font families). Images are converted to WebP in several sizes automatically.
  - Analytics: Google Analytics kept. A slot for the Cloudflare Web Analytics token is ready (decision 6C); it needs the token from Akshar's Cloudflare account.
  - **Removed:** the Webflow import and check scripts, the Webflow CSS and JavaScript, the old images and the old page copies. They remain in the git history on `astro-rebuild`.
- **Pages (skeletons, existing text only):** Home, About (with team), Services, Contact, Patient Education and the blog post. All old addresses work: /, /services, /about, /contact, /patient-education work directly; /blog and /posts/srirams-first-blog redirect.
- **Structure and usability improvements, same design:** the Services page text is now real headings (Adults, Children, Consultation and second opinions, Less invasive surgery) with a "jump to" row of buttons; the long surgical technique descriptions are folded away by default; the home page cards link to the right part of Services; breadcrumbs on every inner page; the Contact page lists address, hours, phone, email and emergency number as separate cards with an "Open in Google Maps" link; the home page headline now says "heart, lung and blood vessel surgery" and the page title says "surgeon in Singapore".

- **Site search (added later the same night, at Akshar's request):** a search box on Patient Education and a /search page (hidden from Google), built with Pagefind (free, runs inside the build, no server). Searches the text of About, Services, Contact and the articles. Results link to clean addresses. Tested in the Browser pane ("valve" and "aortic" find the Services page). It does not work in `npm run dev`; use `npm run build` then `npm run preview`. The Lighthouse speed check still gives 100 on all measures (the /search page is hidden from Google on purpose, so SEO is not scored there). Patient Education first load is now 291 KB.

### Wording edits made while moving the text (please keep or reject)
- "We specialise in a minimally invasive approach" became "We use a minimally invasive approach".
- "determine the best approach" became "determine the most suitable approach" (the word "best" is on MOH's list, even in a clinical sense).
- "We believe a less invasive approach ... is the way to go" became "We prefer a less invasive approach".
- Dr Sriram's 2021 blog: "Knowledge sharing at best was limited to" became "Knowledge sharing was limited to" (same reason).
- Biographies rewritten in the third person. Removed the running counts that go out of date ("a doctor for over 39 years", "a surgeon for 34 years", "over the last 5 years"). Dr Sriram should give fixed years instead (for example the year he qualified).
- "Paediatric Practitioner" (Dr Bhavani) and "Adult Cardiothoracic Surgeon" (Dr Darren Lee) are **not shown anywhere**, and are kept out of the search data, until confirmed on the SMC register. Their qualifications and bios are shown.
- The Google Maps screenshot on the old Contact page is not used (it is Google's image, and showed other businesses). A link to Google Maps is used instead.

### Claims to confirm with Dr Sriram (the build prints these as warnings)
"a technique we started in 1997" (beating-heart bypass), "a technique we started in 2015" (less invasive valve repair), "since 1987" (antenatal counselling). Such priority claims need to be provable; Dr Sriram confirms the years or the sentences change.

### How it was tested (all local)
- `npm run build` runs the **site checks** on every build and fails the build on any error: 7 pages, 2 redirects, 0 errors, 1 warning (the claim above). The checks cover: MOH banned words and similar phrases (list in `scripts/banned-words.json`), no forms, no WhatsApp, no review links or ratings, every link and in-page link, every old address resolves or redirects, redirect targets exist, one h1 per page and heading order, every image has a description, titles and descriptions present and not too long, canonical links, structured data (valid JSON, required clinic fields, phone and postcode match the clinic file, no unconfirmed titles, breadcrumbs), sitemap (every page listed, dates valid), robots file, first-load weight under 500 KB.
- **Proof the banned-word check works:** I temporarily added "best", "world-class", "state-of-the-art", "five-star reviews" and a review link to the About page: the build failed with 5 errors. I then removed them and the build passed.
- `npm run speed` (Lighthouse, simulated phone on a slow connection) for all 6 pages: performance 100, accessibility 100, best practices 100, SEO 100. Home page first load 403 KB (257 to 327 KB on the others; most of the home page figure is Google Analytics). Main image appears in 0.8 to 1.3 s (live Webflow site: 7.8 s).
- Looked at every page on desktop width, and in the Browser pane at phone size (375 px wide): no sideways scrolling on any page, menu opens and works, call/email/book bar visible.
- Not tested here (needs Cloudflare, Phase C): that Cloudflare applies the `_redirects` and `_headers` files, and real redirects on a live address.

### What is NOT done or not verified
- **MOH Annex A word list:** I could not download MOH's PDF (the link returned "not found"). `scripts/banned-words.json` was built from the rules summarised in SEO-AUDIT.md and MOH's published examples. It must be compared with the official Annex A and any missing word added. (Single most important open check.)
- Structured data was checked by my own script, not by Google's Rich Results Test (needs a live address).
- Google Business Profile address is not in the profile links yet (not supplied).
- Doctor photos are the existing ones; the generic stock photo on the home page remains until the professional photo session (decision 2).
- No Privacy notice or Terms page yet (Phase B). Google Analytics sets cookies; the privacy page should say so.
- Cloudflare Pages build settings: Node 24 (file `.node-version`), command `npm run build`, output folder `dist`. Decided in Phase C with Akshar.

### Next (Phase B needs)
1. Dr Sriram's answers to SEO-AUDIT.md section 7 (hospitals, current roles, SMC titles for Dr Bhavani and Dr Darren, languages, publications, fixed years, insurance panels, suitable videos, author and reviewer names).
2. Check `scripts/banned-words.json` against MOH's Annex A.
3. Akshar: whether to order the photo session.
4. Then write: doctor profile page, home, about, your visit, contact, privacy, terms, aortic surgery, children's heart surgery (WEBSITE-PLAN.md section 4).

---

## 8 December 2026 (night, later): design made calmer and less generic

### Why
Akshar said the design looked "super AI generated" and asked for it to be closer to the existing Shankar Surgery design, or inspired by the FettleMed website, using only Shankar Surgery's colours.

### What changed (look only; no wording or facts changed)
- **Colours:** only navy and tints of navy. After Akshar asked for less red, the heart red and orange now appear only in the logo (and orange in the keyboard focus ring). The key phrase in the home headline, the small numbers and hover effects use a lighter navy tint (#3d6a85); doctor titles are navy. Removed the gradient backgrounds, the orange card borders and the gradient dots.
- **Font:** Montserrat only, as on the existing site. The second font (Source Sans) is removed, so there is one font file instead of two.
- **Shapes:** small square-cornered buttons instead of pill buttons; thin lines between items instead of boxed cards; no shadows; no decorative icons.
- **Home page:** the headline has a two-colour phrase, like FettleMed. A real photo of Dr Sriram replaces the stock "hands and heart" picture. A new strip under the headline shows address, opening hours, phone and email. "What we treat" is a list with thin lines and links to Adults or Children on the Services page. "Why Shankar Surgery" is a numbered list. The team is a row of four real photos with names (faces framed properly by a per-person crop setting in the clinic facts file). The stock heart-model picture is no longer used.
- **Inner pages:** flat headings with a thin line, section headings separated by lines, the Contact page is a clean list instead of four boxes, Patient Education is a plain list of articles, team photos are portrait-shaped.
- Social sharing picture is now the photo of Dr Sriram.

### How it was tested
- Build checks: 8 pages, 0 errors (1 warning: the "started in 1997 / 2015" claims to confirm).
- Lighthouse on a simulated phone: 100 on performance, accessibility and best practices for every page; SEO 100 (the hidden search page is not scored on SEO). Home first load 404 KB, other pages 229 to 298 KB.
- Looked at home, About and Contact on desktop, and home on a phone-sized screen, in the Browser pane.

---

## 8 December 2026 (night, later still): Phase B, safe pages and draft medical pages

### Why
Akshar chose "Safe pages + draft medical pages". Pages that only state facts already on the site can be written now. Medical pages must not go live before Dr Sriram has read them, so they are written as drafts that cannot be published by accident.

### What changed
- **New pages (written, will be built):**
  - `/dr-sriram-shankar`: profile with photo, qualifications, training, career, links to his Gleneagles, YouTube and LinkedIn profiles. Only facts already on the current site. Search engines also get a "Physician" profile for him.
  - `/your-visit`: how to book, what to bring (reports and scans), what happens at the consultation, who to ask about fees, MediSave and insurance (call or email; Ms Manjit Kaur offers financial counselling), emergency advice (995). No prices, no insurance list, no referral rule, because none of these are known.
  - `/privacy`: privacy notice (Singapore PDPA). Says there is no form, explains Google Analytics (cookies) and Cloudflare Web Analytics, calls and emails, the Plato booking link, and how to ask for or correct your data.
  - `/terms`: website terms and medical disclaimer (general information, no doctor and patient relationship from the website, emergencies, other websites, copyright, Singapore law).
- **Menu and footer:** "Your visit" added to the menu. The footer has a new column: Dr Sriram's profile, Privacy notice, Terms and disclaimer. Dr Sriram's card on the home page and the About page now link to his profile.
- **Draft pages (not published):** `/services/aortic-surgery` and `/services/childrens-heart-surgery`. They are written from the text already on the Services page.
  - A file marked `draft: true` shows in the local preview with a "DRAFT" banner but is **not built**: no page, no sitemap line, no search entry, no link.
  - A medical page that is not a draft must name a reviewer and a review date, or the build fails.
  - The build fails if a draft page is ever built, and the banned-word check now also reads the source text of drafts.
  - Questions for Dr Sriram are in `src/sites/shankar-surgery/content/DRAFT-NOTES.md`.

### How it was tested
- Build: 12 pages (the 4 new pages included, the 2 drafts not), 0 errors, 1 warning (the "started in 1997" claim to confirm).
- Deliberate failures: a banned word ("best") added to a draft failed the build; removing `draft: true` without a reviewer failed the build. Both files were restored afterwards.
- Lighthouse on a simulated phone: 100 on all four scores for every new page; first load 230 to 261 KB.
- Looked at the profile, Your visit and the draft aortic page (with its DRAFT banner) in the Browser pane; no sideways scrolling on phone width.

### Needs checking by people (not verified by me)
1. **Privacy and Terms** are standard wording that I wrote; they were not reviewed by a lawyer. Points to confirm: (a) Cloudflare Web Analytics is mentioned, but its token is not set up yet, so it is not active; either set it up in Phase C or delete that line; (b) "we do not sell personal data" and "share only with the services that run this website and the booking service"; (c) the clinic's named contact for personal data questions (a PDPA requirement, currently the clinic email); (d) "photographs and logo belong to Shankar Surgery or are used with permission".
2. **Your visit:** the clinic should add real answers on fees, MediSave, insurance panels and whether a referral letter is needed. Nothing is claimed about these now.
3. **Dr Sriram's profile:** add hospitals, languages, publications and videos once he answers SEO-AUDIT.md section 7. "Training", "Career" and "Less invasive surgery" reuse the current wording.
4. **Draft pages:** Dr Sriram must read both. The short plain explanations (what an aorta is, what congenital means, what a redo operation is) are new wording. After his review: delete `draft: true`, add `reviewer` and `reviewed`, link from the Services page, build and run the speed check.
5. Still open from before: the MOH Annex A comparison, Akshar's decision on the photo session, the Google Business Profile address, Dr Bhavani's and Dr Darren's SMC titles.

---

## 8 December 2026 (night, last): wording shortened

### Why
Akshar said all the pages were too wordy.

### What changed (words only; no layout or facts changed)
- Shortened the home page, About, Services, Contact, Dr Sriram's profile, Your visit, Privacy, Terms and the two draft pages. Repeated sentences and long phrases were removed. Pages are about 25 to 45 percent shorter (for example About 190 to 115 words, Privacy 509 to 300, Terms 373 to 286).
- Not touched: Dr Sriram's own blog article, and the "how less invasive surgery is done" detail on the Services page (it is folded away and written for readers who want the detail).
- Meaning check for Dr Sriram: three phrases were reworded in plainer words. "concomitant electrophysiological resetting of the heart rhythm" is now "reset the heart rhythm during the same operation (electrophysiological resetting)"; "malignancy and mediastinal tumours" is now "cancer and tumours in the centre of the chest"; "minimally invasive" on the services text is now "less invasive". Please have him confirm these.

### How it was tested
Build: 12 pages, 0 errors, the same 1 warning (the "started in 1997 / 2015" claim). Looked at home and Services in the Browser pane. The speed check was not rerun, because only text got shorter.

---

## 8 December 2026 (night, last): Services split into short pages

### Why
Akshar said the structure should change and chose "split Services into short pages".

### What changed
- **/services is now a short overview**: three groups (Adults, Children, More), one line per condition, instead of one long page. The list is in `src/sites/shankar-surgery/services-overview.ts`.
- **Eight condition pages are written as drafts** (the aortic and children's pages from before, plus coronary bypass, heart valves, lung and chest, hole in the heart, second opinions, and less invasive heart surgery). The old long Services text now lives in these pages; the detailed "how less invasive surgery is done" sections moved unchanged to the last one. They are shown only in the local preview.
- **Links appear by themselves**: a line on the overview links to its page only once that page is no longer a draft. Until then it shows as plain text, so nothing points at a missing page.
- Dr Sriram's profile no longer links to the folded surgery detail (that page is a draft).

### Important consequence
In the built site (what would be deployed), /services is now just the short list with no "Read more" links, because all eight pages are drafts waiting for Dr Sriram. The current live website is not affected, because nothing has been deployed. This fits decision 4B: launch only when all service pages are written and reviewed.

### How it was tested
- Build: 12 pages, 0 errors, 0 warnings; no draft page in the build, sitemap or overview.
- Looked at the overview, a condition page and the less invasive page in the local preview.
- Review questions for Dr Sriram are in `src/sites/shankar-surgery/content/DRAFT-NOTES.md`.

---

## 9 December 2026: private test copy on Cloudflare Pages (staging)

### Why
Release gate: the redirects and page headers can only be tested on Cloudflare itself. This is a test copy, not the launch. The real domain and DNS were not touched.

### What was done
- Cloudflare account "Shankar Surgery" (created by Akshar). Pages project `shankar-surgery-preview`, test address https://shankar-surgery-preview.pages.dev. Files uploaded directly from this branch (`dist` folder); it is not linked to GitHub, so it only changes when someone uploads again.
- `public/_headers`: added a rule so Google does not index `*.pages.dev` addresses (the real domain is not affected).
- Google Analytics now loads only on shankarsurgery.com (and www), so test visits and local previews are not counted. **Not yet verified on the real domain**; check in Google Analytics after launch that visits appear.
- Tools installed on Akshar's Mac: Cloudflare plugin for Claude Code (needs `/reload-plugins`), the `cf` command-line tool, and the wrangler upload tool was used through npx (not installed). Wrangler was signed out after the upload. `cf` is still signed in (end it with `cf auth logout`).
- A Cloudflare API token was pasted into the chat earlier. It must be deleted in the Cloudflare dashboard (My Profile, API Tokens) by Akshar. Not confirmed done.

### Tested live on the test copy
- All 11 pages and the sitemap, robots.txt and search files load (200). The draft aortic page returns 404 as intended, and an unknown address shows the 404 page.
- `/blog` and `/posts/srirams-first-blog` redirect permanently (301) to the new addresses. `/about/` redirects (308) to `/about`.
- Security headers present; `x-robots-tag: noindex` present on the test address; fonts cached for a year.
- Search works in a browser ("aortic" found a result). Phone width (375): no sideways scroll. No browser console errors.
- Build: 12 pages, 0 errors. Lighthouse (simulated phone): 99 to 100 on every score; first load now 50 to 224 KB because Google Analytics no longer loads in the test run.

### Not done / open
- Real domain not connected (needs the domain on Cloudflare and DNS changes, with Akshar's approval and a rollback note).
- Cloudflare Web Analytics token not set up yet (the privacy notice mentions it).
- Plan check: I expect the free Pages plan, but did not confirm it on the account's billing page.

---

## 9 December 2026 (later): look redesigned from Akshar's reference

### Why
Akshar asked for a complete redesign of the look, based on a Pinterest reference (a clinic site called "Synora") and the FettleMed site, using only Shankar Surgery's colours.

### What changed (look only; no wording, facts, addresses or checks changed)
- **Overall:** softer and photo-led. Rounded panels and tiles, pill-shaped buttons, a floating pill menu, rounded footer top. Navy and tints of navy only; the heart's red and orange remain only in the logo (orange also in the keyboard focus ring).
- **Home:** a large navy hero card with Dr Sriram's photo on the right (fading into the navy) and a caption chip; address, hours and contact as three soft tiles; "What we treat" as a grid of tiles; "Why Shankar Surgery" in a soft panel; the team as photo cards with names on the photos (scroll sideways on a phone); the contact band is an inset rounded navy panel.
- **Inner pages:** a soft heading panel, section jump links as small pills, Services as tiles (wide layout), Contact, team, article list, folded detail sections and notices as soft tiles.
- **Not copied from the reference, on purpose:** statistics and ratings (banned), the stock photo of a woman in a white coat (we use the clinic's own photos only), "find a doctor" and "locations", and the small icons.
- **Photos:** still the existing snapshots. The hero photo is a portrait source shown at about half the card width so it stays sharp. A professional photo session would lift this design the most; it costs money and is Akshar's decision.

### How it was tested
- Build: 12 pages, 0 errors, 0 warnings.
- Lighthouse (simulated phone): 99 to 100 on every score for every page (the hidden search page is not scored on SEO). Home first load 287 KB.
- Looked at home, About, Services, Contact, Dr Sriram's profile and Patient education on desktop, and the home page on a phone-sized screen (no sideways scrolling), in the local preview.

### Test copy updated (9 December 2026)
The redesigned site was uploaded to https://shankar-surgery-preview.pages.dev. Checked live: home, About, Services, Contact and the doctor profile load (200); the draft aortic page is still 404 (correct); `/blog` still redirects (301). Wrangler was signed out after the upload.
