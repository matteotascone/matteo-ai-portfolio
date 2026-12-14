# Matteo Tascone — AI Builder & Automation

**[Open the designed site →](https://mtascone92-boop.github.io/matteo-ai-portfolio/)** · **[Page for agencies →](https://mtascone92-boop.github.io/matteo-ai-portfolio/agencies/)**

> **I build tools for problems I have lived:** on the restaurant floor, in the auto-parts warehouse, in the workshop, and as a customer, traveler, and tutor.

I am Matteo Tascone, an independent AI builder and automation creator. I build n8n automations that agencies can resell under their own brand.

## n8n automations for agencies

White-label workflows: your client sees your agency's name, not mine and not n8n. The three below are **demo builds** with AI, a CRM, duplicate checks and error branches. They exist in my n8n Cloud instance and ran in test mode with sample data on 14 December 2026. **None has been delivered to a client yet**, so there are no client results to quote, and none are invented here. The screenshots are the real n8n canvas and the real output of the test runs.

| Demo | The problem | What it does | Write-up |
|---|---|---|---|
| **Speed-to-lead** (17 nodes) | A form lead waits until morning and writes to other agencies | AI reads the message, rules score it, hot leads get HubSpot + Slack + a booking email | [Read](case-studies/12-n8n-speed-to-lead.md) |
| **No-show recovery** (11 nodes) | A client misses the appointment and nobody calls | AI writes a kind rebook SMS, email if the SMS fails, booking marked for follow-up | [Read](case-studies/13-n8n-no-show-recovery.md) |
| **Weekly client report** (10 nodes) | Friday afternoon spent copying numbers into slides | Week-on-week KPIs, AI summary, branded email, Slack flag when a client is off track | [Read](case-studies/14-n8n-weekly-client-report.md) |

### Speed-to-lead

![Speed-to-lead workflow on the n8n canvas: intake with 200 and 422 replies, skip repeat submissions, AI qualify lead, score, route by tier to HubSpot, Slack, Gmail and Google Sheets, with a Slack alert if the CRM fails](assets/case-studies/12-n8n-speed-to-lead-canvas.jpg)

![Test run output: three leads read by the AI and scored hot 100, warm 40 and cold 0, the Slack alert and the booking email built for the hot lead](assets/case-studies/12-n8n-speed-to-lead-output.jpg)

*Demo, not a client build. Estimated time saved: about 5 minutes per lead (estimate, not measured). [Case study](case-studies/12-n8n-speed-to-lead.md).*

### No-show recovery

![No-show recovery workflow on the n8n canvas: every 15 minutes, find no-shows, skip already contacted, AI write rebook message, SMS with email fallback, mark as contacted](assets/case-studies/13-n8n-no-show-recovery-canvas.jpg)

![Test run output: the rebook SMS and email written by the AI for two clients who missed their appointment](assets/case-studies/13-n8n-no-show-recovery-output.jpg)

*Demo, not a client build. Estimated time saved: about 10 minutes per no-show (estimate, not measured). [Case study](case-studies/13-n8n-no-show-recovery.md).*

### Weekly client report

![Weekly client report workflow on the n8n canvas: Monday 08:00, 14 days of KPIs, this week vs last week, AI summary, branded HTML email with an error alert, off-track flag to the account manager](assets/case-studies/14-n8n-weekly-client-report-canvas.jpg)

![Test run output: the HTML weekly report for a client with leads down 38 percent and the Slack flag sent to the account manager](assets/case-studies/14-n8n-weekly-client-report-output.jpg)

*Demo, not a client build. Estimated time saved: about 30 minutes per client per week (estimate, not measured). [Case study](case-studies/14-n8n-weekly-client-report.md).*

### How we start

1. **Free audit.** I look at how your leads, bookings, and reports move today and send you three concrete points.
2. **Standard package: 3 workflows + 30 days of support, €990–1,490.** Built on your accounts, under your brand, handed over with notes. A single workflow: €290–490.

## Selected work

Screenshots of real pages and builds. Each says what it is: **Live**, **Demo**, **Design study** (not published), or **In progress**.

| | |
|---|---|
| [![Agency page with the real n8n canvas of the speed-to-lead demo](assets/work/agencies-demos.jpg)](https://mtascone92-boop.github.io/matteo-ai-portfolio/agencies/) **Demo** · Page for agencies | ![Dark offer page hero with hand-drawn coloured rays: Too many workflows. Not enough hands?](assets/work/offer-hook.jpg) **Design study** · Offer page, the question first |
| ![Black and white block frame around the headline Your brand. My builds.](assets/work/offer-frame.jpg) **Design study** · Block frame | ![Dotted lawn that reveals an early-client gift when you drag across it](assets/work/offer-lawn.jpg) **Design study** · Mow the lawn, a canvas game |
| [![3D lessons page with a Three.js whiteboard and a talking avatar](assets/work/lessons.jpg)](https://mtascone92-boop.github.io/matteo-ai-portfolio/lessons-3d/) **Live** · 3D lessons | [![Eight-step reasoning flowchart](assets/work/philosophy.jpg)](https://mtascone92-boop.github.io/matteo-ai-portfolio/philosophy/) **Live** · Reasoning flowchart |

## The code behind it

Short excerpts. No keys, no client data.

**n8n Code node: lead score** (from the speed-to-lead demo; the AI fields come from the node before it)

```javascript
const lead = $('Normalize lead').item.json;
const ai = $json.output || {};          // intent, urgency, summary from the AI node
let score = 0; const reasons = [];
const budget = parseInt(String(lead.budget).replace(/[^0-9]/g, ''), 10) || 0;
if (budget >= 3000) { score += 40; reasons.push('budget ' + lead.budget); }
else if (budget >= 1000) { score += 20; reasons.push('budget ' + lead.budget); }
if (ai.intent === 'buy_now') { score += 30; reasons.push('ready to buy'); }
if (ai.urgency === 'high') { score += 20; reasons.push('urgent'); }
if (lead.company) { score += 10; reasons.push('company given'); }
if (ai.intent === 'spam') score = 0;
const tier = score >= 70 ? 'hot' : score >= 40 ? 'warm' : 'cold';
return { json: { ...lead, ...ai, score, tier, reasons: reasons.join(', ') } };
```

**Python: Google Places lead search** (from my own lead-research pipeline)

```python
def search(q):
    req = urllib.request.Request(
        "https://places.googleapis.com/v1/places:searchText",
        data=json.dumps({"textQuery": q, "pageSize": 20}).encode(),
        headers={"X-Goog-Api-Key": KEY,  # read from an environment variable
                 "X-Goog-FieldMask": FIELDS})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r).get("places", [])

for p in search("digital marketing agency"):
    if p.get("businessStatus") not in (None, "OPERATIONAL"):
        continue  # closed places never reach the sheet
```

## Other projects

The projects below start from work I have actually done, before and alongside automation.

| | | |
|---|---|---|
| **Hospitality** | **Mechanics, parts, precision** | **Customer, traveler, tutor** |
| 12 years, about 15 fast-paced workplaces, from commis and waiter to supervisor and manager. London, Manchester, Stirling (Scotland), Melbourne, Sydney, and Northern Italy, plus a six-month internship at Hilton Milano at 18. | Scooter and moto mechanic assistant at 16, and basic car-mechanic work. Three years at GMF Auto Ricambi in Milan, in sales, with customers, and in the warehouse, starting in the warehouse and moving up to sales. Later, bid and proposal work at Leonardo Helicopters. | I use a listing, a menu, and a lesson the way a guest or a student does. I teach Business and Conversational Italian to adults on Preply, English on AmazingTalker, and Italian on YouTube and TikTok as Italian with Matteo. |

**Reusable method, open or download:** [Pipeline servizi 80/20 for restaurants, cafés, and local businesses (PDF, 16 pages)](docs/Pipeline_servizi_80-20_ristoranti_caffe.pdf). Italian and Thai, version 1, 10 December 2026. The document is a draft: nothing in it has been published or sent. The write-up is the [MotoGP and pipeline case study](case-studies/09-motogp-buriram-and-local-pipeline.md).

## How I think

Every case study on this site follows one cycle: find the problem, analyze the situation, name strengths and weaknesses, recap, take one action, look at the result, and iterate. The cycle is drawn in Italian on the live page **Filosofia di ragionamento**.

[![Filosofia di ragionamento: eight steps from finding the problem to iterating, with a loop back to analysis](assets/case-studies/03-philosophy-flowchart.png)](https://mtascone92-boop.github.io/matteo-ai-portfolio/philosophy/)

*Filosofia di ragionamento. [Open the live flowchart](https://mtascone92-boop.github.io/matteo-ai-portfolio/philosophy/). The same method is the frame of the [3D Italian Lessons](https://mtascone92-boop.github.io/matteo-ai-portfolio/lessons-3d/).*

Two pages are already live on this site:

- **[3D Italian Lessons](https://mtascone92-boop.github.io/matteo-ai-portfolio/lessons-3d/)** — a bright whiteboard, split 50/50, for Italian prepositions (*su, in, sotto, vicino, davanti, tra*) and a talking avatar.
- **[Filosofia di ragionamento](https://mtascone92-boop.github.io/matteo-ai-portfolio/philosophy/)** — the eight-step cycle above.

### How a number is labelled

- **Verified** — read from a named source
- **Proposed** — a decision or a plan
- **Missing** — the work says the figure is not available
- **Estimate** — only when the source itself calls it an estimate

[All write-ups](case-studies/README.md)

## Projects

| Project | Status | The problem in one line | Case study |
|---|---|---|---|
| Hospitality Rota | ![Concept & Research](https://img.shields.io/badge/Concept_%26_Research-6b21a8) | Weekly shifts and handovers that staff can read on a phone | [Read](case-studies/01-hospitality-rota.md) |
| Korat Hotel & Expo 2029 | ![In Progress](https://img.shields.io/badge/In_Progress-1d4ed8) | Which guests a small Korat hotel serves, and how to prepare for Expo 2029 | [Read](case-studies/02-korat-hotel-expo-2029.md) |
| HakKhao Camping, Buriram | ![In Progress](https://img.shields.io/badge/In_Progress-1d4ed8) | Tell the lake, the garden, and the house with checked facts | [Read](case-studies/03-hakkhao-camping.md) |
| Nai Baan Coffee & Stay | ![In Progress](https://img.shields.io/badge/In_Progress-1d4ed8) | A café with rooms that a new customer cannot see or book online | [Read](case-studies/04-nai-baan-coffee.md) |
| Moto & Scooter Dealership Website | ![In Progress](https://img.shields.io/badge/In_Progress-1d4ed8) | A local dealership homepage that leads to one next step | [Read](case-studies/05-moto-scooter-dealership.md) |
| GMF Auto-Parts & Warehouse | ![Concept & Research](https://img.shields.io/badge/Concept_%26_Research-6b21a8) | The rota idea adapted to parts, still research until a dealer confirms the pain | [Read](case-studies/06-gmf-auto-parts.md) |
| 3D Italian Lessons | ![Live](https://img.shields.io/badge/Live-166534) | Spatial prepositions you can see, hear, and tap | [Read](case-studies/08-italian-lessons-3d.md) |
| MotoGP Buriram 2027 & 80/20 Pipeline | ![Concept & Research](https://img.shields.io/badge/Concept_%26_Research-6b21a8) | An event-weekend offer, plus a [16-page method](docs/Pipeline_servizi_80-20_ristoranti_caffe.pdf) for local businesses | [Read](case-studies/09-motogp-buriram-and-local-pipeline.md) |
| Italian with Matteo | ![Live](https://img.shields.io/badge/Live-166534) | Teach one useful thing on each public channel | [Read](case-studies/10-italian-with-matteo.md) |
| What Heroes Hide | ![In Progress](https://img.shields.io/badge/In_Progress-1d4ed8) | A faceless story: the hard moment, the feeling, the lesson | [Read](case-studies/11-what-heroes-hide.md) |

Hospitality Rota and the GMF concept have workflow diagrams in their case studies. No product screenshot exists for either, so none is shown here.

## The pictures

### Korat Hotel & Expo 2029

![English proposal cover titled A hotel in Korat, for a small hotel in Nakhon Ratchasima ahead of Expo 2029, with Korat city and Pak Chong about 90 to 100 kilometres apart](assets/case-studies/07-korat-hotel-proposal-cover.png)

*English proposal cover, 2 December 2026. The hotel is not named. [Case study](case-studies/02-korat-hotel-expo-2029.md).*

![Find the waste game sheet with six steps and three scenarios: a bedroom at night, a messy kitchen, and a design studio](assets/case-studies/08-korat-find-the-waste-game.png)

*Find the waste, the interior-design learning game, 4 December 2026. [Case study](case-studies/02-korat-hotel-expo-2029.md).*

### HakKhao Camping, Buriram

![Lakeside house at HakKhao Camping: a single-storey house with a dark roof and large windows, a planted garden, and the lake under a blue sky](assets/case-studies/04-hakkhao-camping-lake-house.jpg)

*ฮักเขา (HakKhao) Camping. House, garden, and lake. [Case study](case-studies/03-hakkhao-camping.md).*

### Nai Baan Coffee & Stay

![Nai Baan Coffee garden: a rock waterfall, dense plants, string lights, hanging ferns, and shaded seating](assets/case-studies/06-naibaan-coffee-garden.jpg)

*The garden a new customer should be able to see. [Case study](case-studies/04-nai-baan-coffee.md).*

### Moto & Scooter Dealership Website

![Dealership homepage prototype: a mint Vespa in a large product panel, with Vespa, Piaggio, and Kymco tabs and prices shown as da euro placeholders](assets/case-studies/10-dealership-website-vespa-catalog.png)

*Homepage prototype, 11 December 2026. The logo was created by the client and is outside this crop. Prices on the cards are placeholders (`da € –`). [Case study](case-studies/05-moto-scooter-dealership.md).*

### 3D Italian Lessons

Grammar concepts like spatial prepositions and everyday scenarios are often taught through static tables that learners struggle to internalize. This project brings Italian language lessons into interactive 3D web spaces built with Three.js, allowing students to explore objects, movement, and context visually right in the browser. It is designed primarily for adult learners — from pre-intermediate to advanced students — as well as curious visual learners who want a more engaging, intuitive way to grasp Italian structure and vocabulary. By pairing direct visual interaction with clear explanations, the lessons bridge the gap between textbook rules and real comprehension.

**[Open the interactive 3D Italian Lessons page](https://mtascone92-boop.github.io/matteo-ai-portfolio/lessons-3d/)**: a bright whiteboard page split 50/50 between the lesson (video slot plus a Three.js 3D whiteboard for Italian prepositions: su, in, sotto, vicino, davanti, tra) and a talking illustrated avatar of me that speaks Italian with a natural browser voice, with lip-sync and live subtitles.

![3D Italian Lessons page, split in half: preposition buttons su, in, sotto, vicino, davanti, tra, and the sentence La palla è sul cubo, beside an illustrated talking avatar of Matteo](assets/case-studies/02-3d-italian-lessons-whiteboard.png)

*The live lessons page, with "su" selected: "La palla è sul cubo".* [Case study](case-studies/08-italian-lessons-3d.md).

### MotoGP Buriram 2027

![Draft title band reading Hug Khao MotoGP Weekend 2027, with an Italian line for the Thai Grand Prix in Buriram on 5 to 7 March 2027, above the HakKhao lakeside house](assets/case-studies/09-motogp-buriram-2027-proposal.jpg)

*Draft presentation page. It has not been sent. [Case study](case-studies/09-motogp-buriram-and-local-pipeline.md).*

### Local business 80/20 pipeline

![Cover of the reusable pipeline for restaurants, cafés, and local businesses, Italian title, version 1, 10 December 2026, marked as a draft](assets/case-studies/11-local-business-8020-pipeline.png)

*Cover of the 16-page method, version 1, 10 December 2026. **[Open the PDF](docs/Pipeline_servizi_80-20_ristoranti_caffe.pdf).** [Case study](case-studies/09-motogp-buriram-and-local-pipeline.md).*

### Italian with Matteo

YouTube, TikTok, and Instagram, under the name Italian with Matteo. Each place is meant to teach one useful thing and point to the lessons. The live page carries "Speak Italian with Matteo" / *Lezioni di italiano con Matteo*. The lessons screenshot in the [3D Italian Lessons](#3d-italian-lessons) section is that page. [Case study](case-studies/10-italian-with-matteo.md).

### What Heroes Hide

A faceless storytelling format on Instagram and TikTok. The beat of a post is a character's hard moment, what they feel, then the lesson. The production rule is no anime clips, and no generated images of the characters. No separate image is published for this format. [Case study](case-studies/11-what-heroes-hide.md).

## Tech

n8n · Python · Three.js · HTML/CSS/JavaScript · Grok · Z.ai · DeepSeek · Kimi · Codex · DaVinci Resolve · CapCut · Wispr Flow · Gemini

## Getting Started

The projects are private, local-only builds, so their source code is not part of this repository. These are the real commands I use to run them on my own machine.

### 3D Italian Lessons (Three.js)

The lessons are plain HTML/JavaScript modules, so they only need a local static server (ES modules do not load from `file://`):

```bash
cd libreria-3d
python3 -m http.server 8000
# then open:
#   http://localhost:8000/lezione-1/index.html
#   http://localhost:8000/lezione-2/index.html
#   http://localhost:8000/preposizioni/preposizioni-3d.html   (loads Three.js from a CDN, needs internet)
```

## Why this profile

Building AI tools and teaching Italian are two sides of the same work for me: both are about breaking complex systems down into clear, usable steps that help people get real results. As an Italian tutor for adults on Preply and YouTube, I build automations and interactive web tools to improve how I teach, run my independent businesses, and share practical learning experiences at scale.

The case studies are that habit applied to rooms I have worked in, parts I have sold, lessons I teach, and a faceless story format. The live map of the habit is **[Filosofia di ragionamento (diagramma a flusso)](https://mtascone92-boop.github.io/matteo-ai-portfolio/philosophy/)**.

## Get in touch

- YouTube: [Italian with Matteo](https://www.youtube.com/@SpeakItalianWithMatteo)
- Preply: [Matteo Tascone on Preply](https://preply.com/en/tutor/8893470)
- AmazingTalker (English): [Matteo Tascone on AmazingTalker](https://en.amazingtalker.com/teachers-and-tutors/matteo-tascone)
- TikTok: [Speak Italian with Matteo (@italianwithmatteo)](https://www.tiktok.com/@italianwithmatteo)
- Portfolio: [Matteo Tascone Web Portfolio](https://mtascone92-boop.github.io/matteo-ai-portfolio/)
- Instagram: [@m.tascone92](https://www.instagram.com/m.tascone92/)
- Facebook: [Matteo Tascone on Facebook](https://www.facebook.com/people/Matteo-Tascone/pfbid06YXYm2jAFp3H3DfGSZf3Z2z1Yc2iHPKBYcFpFczBSYJrMVw85SMumkJAarqAE869l/)
