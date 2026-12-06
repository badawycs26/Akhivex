# AKHIvex website: source of truth (v9 static, 2026-12-05)

Live at akhivex.com on the Cloudflare Worker `cold-disk-08a6`. The build is a **normal folder of plain files uploaded in the Cloudflare dashboard** (`akhivex-site-v9.zip`). There is no database and no Worker code. See `SETUP.md` for the Web3Forms setup.

**Always start from the files in this folder** (`akhivex-site/`). The zip is this folder as a flat folder (`index.html` at the root). Ignore `AKHIvex-website.html`, `claude/AKHIvex-website-v2.html`, and **the old backend attempt**: `akhivex-site/assessment/`, `akhivex-site/worker/`, `wrangler.jsonc`, `package.json` and `schema.sql` are NOT used (Badawy chose no database and plain-file uploads). `ai-readiness/report.js` is also obsolete (v8 prints the report through the browser). There is no Tawk.to chat widget, by decision.

**Task list:** `akhivex-site/TASKS.md`. Read it before starting, and update it when you finish. `ai-readiness/V8-SPEC.md` is superseded by this README and TASKS.md.

## Files
- `index.html`: homepage with inline CSS and a trilingual text object `T={en,ar,fr}` (`data-i` text, `data-ph` placeholders). No assessment or "Strategy" menu items. Has the AI banner under the hero and a link on the AI service card.
- `contact.js`: contact form to Web3Forms (country and mobile required).
- `site.css`, `site-lang.js`: shared styles and language switching for the service pages.
- `strategy-consulting/`, `digital-transformation/`, `ai-transformation/`, `programme-management/`: **generated** by `gen/gen.py`. Edit the text there, then rerun it. It keeps the assessment button on the AI page and the privacy link in the footers.
- `ai-readiness/`: the 12-question assessment, all in the browser. `data.js` (questions, examples, scoring, bands, critical questions, recommendation text), `assessment.js` (one-page form, hCaptcha, sends to Web3Forms with its own access key, results page, print report), `assessment.css` (includes the print stylesheet), `index.html`. No pdf-lib any more.
- `strategy-readiness/`: the Strategy Readiness Assessment (`data.js`, `assessment.js`, `index.html`; shares `ai-readiness/assessment.css`). See below.
- `privacy/index.html`: privacy policy (English only, draft, needs a legal review). Mentions optional comments.
- `_headers` (security headers and CSP allowing Web3Forms and hCaptcha), `robots.txt`, `sitemap.xml`, `llms.txt`, `favicon.svg`.
- `og-image.png` is binary and not stored in the Project. If the sandbox files are gone, ask Badawy to attach the latest zip.

## The assessment (v8, wording v9)
- Purpose: do the business, data, technology and organization foundations exist to start adopting AI? Suits companies with no AI, some AI or just exploring. No AI experience needed. 12 questions, about 5 minutes.
- Sections (3 questions each): A Business Objectives and Processes (Q1-3), B Data Readiness (Q4-6), C Technology Readiness (Q7-9), D Organization and Implementation Readiness (Q10-12). Each question has a plain-language example.
- Urgency ("When do you need to act?") is required and unscored. Results show a short gaps paragraph, "Where to start" (two lowest sections), a 1-business-day follow-up promise and the "Smart First Step" closing block.
- Answers: Yes 2, Partially 1, No 0, in one row of three buttons. All 12 required. Each question has an optional comment box (500 characters, label "Additional comments (optional)"). One scrollable page: intro, A to D, company and contact details (required: name, business email, company, consent; optional: job title, industry, size, country), hCaptcha, Submit Assessment.
- Scoring: maximum 24, each section 6. 0-8 Early Foundations; 9-16 Developing Readiness; 17-24 Strong Foundations (headline and message in `data.js`). Below every result and in the PDF: the "Ready to Start Your AI Transformation?" block (button "Discuss Your AI Transformation", opens email; the PDF shows contact details instead). AKHIvex is positioned as an AI transformation and implementation partner; never tell visitors to wait until fully ready.
- **Critical gaps: Q6 (data ownership), Q9 (security), Q12 (technology approval)**. Any "No" or "Partially" is shown prominently whatever the total.
- Results: score, category, four section scores, critical gaps, recommendations for every section below 6 (lowest first; ties ordered Data, Technology, Organization, Business), a different message when all sections score 6, gaps list, all answers and comments, and the disclaimer that it is an indicative self-assessment, not an audit or certification.
- PDF: the "Download My Report (PDF)" button opens the browser print window (choose Save as PDF); a print stylesheet formats the report. This prints Arabic and other non-Latin comments correctly.
- Email: through Web3Forms (free) with the assessment key, to info@akhivex.com: contact details, score, section scores, critical gaps, identified gaps, all answers with comments, and a separate Comments field. **No confirmation email to the visitor, and the page must not promise one.** No paid plan, no Worker, no database.
- Session storage key: `akhivex-ai-readiness-v8` (old 20-question data is ignored). Comments are escaped on screen.
- Spam check: honeypot plus hCaptcha through Web3Forms (Turnstile is a paid Web3Forms feature).

## Strategy readiness assessment
- 12 questions: A Strategic Need (Q1-6), B Strategic Readiness (Q7-12). Need: Q1-5 scored in reverse (No 2, Partially 1, Yes 0), Q6 Yes 2. Readiness: Yes 2. Each 0-12: 0-4 Low, 5-8 Moderate, 9-12 High.
- Outcomes: need 5+ with readiness 9+ Ready to engage, 5-8 Scoping, 0-4 Prepare first; need 0-4 No pressing need. Critical gaps Q7, Q8, Q11. Optional unscored urgency field.
- Same email (Web3Forms assessment key), hCaptcha and print PDF as AI readiness. CTA links to `/#contact`.

## Digital transformation readiness assessment
- `digital-readiness/` (`data.js`, `assessment.js`, `index.html`; shares `ai-readiness/assessment.css`). 12 questions: A Need (Q1-6, Yes = problem, 2 points), B Readiness (Q7-12, Yes = capability, 2 points). Each 0-12: 0-4 Low, 5-8 Moderate, 9-12 High. Critical Q7, Q8, Q11.
- Outcomes: High need + High readiness: Ready to Move Forward; High need otherwise: Transformation Needed; Moderate need: Targeted Digital Improvement; Low need: Validate Priorities. Required unscored timing question; always two starting actions.
- Email (Web3Forms assessment key), hCaptcha and print PDF as the other assessments. Links on the service card and service page only.

## Decisions
- Hero: "Transformation that gets delivered." Three facts in the hero box. The 5-step approach appears only once.
- Do **not** mention the Gulf or "worldwide". Use "Remote-first, on-site when needed".
- Do **not** show a team or bio section, a phone number or WhatsApp, a LinkedIn link (no company page yet) or a UAE address.
- Keep the site simple and easy to maintain.

## Technology consulting and delivery readiness assessment
- `delivery-readiness/` (`data.js`, `assessment.js`, `index.html`; shares `ai-readiness/assessment.css`). 12 questions: A Need (Q1-6, Yes = need, 2 points), B Readiness (Q7-12, Yes = capability, 2 points). Each 0-12: 0-4 Low, 5-8 Moderate, 9-12 High. Critical Q7, Q8, Q11.
- Outcomes: High need + High readiness: Ready to Engage a Delivery Partner; High need otherwise: Delivery Support Needed; Moderate need: Targeted Support (foundations first if readiness is Low); Low need: Validate Priorities. Required unscored timing question; always two starting actions.
- Email (Web3Forms assessment key), hCaptcha and print PDF as the other assessments. Links on the Technology Consulting & Delivery card and the programme management page only.

## Contact options
- The header has a **Contact us** dropdown (Send an enquiry, Book a 30-minute call via Cal.com, Email us) on the homepage, the service pages, the four assessment pages and `/privacy/` (`nav.js`). The homepage body has no Book-a-call buttons; booking is only in the menu.
