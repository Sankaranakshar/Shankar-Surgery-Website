# Draft medical pages: what Dr Sriram must confirm before they go live

These notes are for the clinic, not for the website. This file is not part of the website.

A page with `draft: true` at the top of its file is shown only in the local preview. It is not built, not in the sitemap, not in search and not linked from any page. To publish a page: Dr Sriram reads it, the corrections are made, then in the page's file delete `draft: true` and add two lines, `reviewer: Dr Sriram Shankar` and `reviewed: <date of his review>`. A page without those two lines will fail the build.

Every sentence in both drafts comes from text already on the current website (services page and Dr Sriram's descriptions of his technique). The plain-language explanations in brackets (what an aorta is, what congenital means, what a redo operation is) are new and need his check.

## /services/aortic-surgery
- Is "adults" correct for the whole page, or does he also operate on the aorta in older children and young adults?
- "Valve sparing aortic root repair, where that is suitable": confirm the wording and which conditions it is used for (for example Marfan syndrome, root aneurysm).
- Does he want to add: what an aortic aneurysm is and its symptoms, how it is found (CT scan, echo), when surgery is advised, what recovery is like, hospital stay? None of this is written, because it is not on the current website.
- Open and endovascular (stent) options: the current site says nothing, so the draft says nothing.
- Which hospital(s) are used for aortic surgery?

## /services/childrens-heart-surgery
- Age range (newborns to teenagers? adults with congenital defects?).
- "Complex heart defects": does he want any named examples?
- Antenatal counselling: where does it happen, and is a referral needed?
- Dr Bhavani's paediatric role: keep her out of this page until her title is confirmed on the SMC register.
- Recovery, hospital stay and follow-up schedule are not written.

## The other six drafts (written 8 Dec 2026 from the old Services page text)
- coronary-bypass: confirm "all procedures on a beating heart, a technique we started in 1997" and "we prefer arterial grafts". Is single vessel bypass through a small incision correct?
- heart-valve-surgery: confirm "we prefer repair in most patients", "less invasive approach, a technique we started in 2015", and the heart rhythm line (the old text said "concomitant electrophysiological resetting of the heart rhythm"; I wrote it as "during the same operation").
- thoracic-surgery: "cancer and tumours in the centre of the chest" replaces "malignancy and mediastinal tumours". Are lung cancer operations done, or only some tumours? Which children's chest wall conditions?
- hole-in-the-heart: the ASD and VSD explanations (upper and lower chambers) and the echocardiography line are new plain-language wording.
- second-opinion: confirm what he reviews, and what the medico-legal service covers (reports? court appearances?). Nothing is said about fees.
- minimally-invasive-heart-surgery: the two folded detail sections are the old text unchanged, moved from the Services page. The new first paragraph is mine.

## How the Services overview works
The /services page is a short list (src/sites/shankar-surgery/services-overview.ts). A line becomes a "Read more" link automatically once its page stops being a draft. Until then the line shows without a link. So pages can be published one at a time, and the overview never links to a missing page.

## Claims already flagged elsewhere
- "A technique we started in 1997 / 2015" and "since 1987" appear on the live services page, not in these drafts. They still need his confirmation (STATUS.md).

## When a page goes live
- Add a link to it from the matching section of /services, and from the home page "areas" list if wanted.
- Run `npm run build` and `npm run speed`.
