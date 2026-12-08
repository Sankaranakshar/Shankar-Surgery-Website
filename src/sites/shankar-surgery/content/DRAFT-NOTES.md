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

## Claims already flagged elsewhere
- "A technique we started in 1997 / 2015" and "since 1987" appear on the live services page, not in these drafts. They still need his confirmation (STATUS.md).

## When a page goes live
- Add a link to it from the matching section of /services, and from the home page "areas" list if wanted.
- Run `npm run build` and `npm run speed`.
