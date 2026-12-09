# Shankar Surgery website: status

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
