# Matteo Tascone · AI Operations, Process Analysis & Automation Builder

**[Open the site →](https://mtascone92-boop.github.io/matteo-ai-portfolio/)** · **[GitHub](https://github.com/mtascone92-boop)** · **[LinkedIn](https://www.linkedin.com/in/matteo-tascone)** · **[Email](mailto:mtascone92@gmail.com)**

AI Operations, Process Analysis, Problem Solving and Automation Builder in Milan. I map operational bottlenecks, score the 80/20 of a process, and build n8n and web tools with human-in-the-loop controls, error alerts, and figures that can be checked.

The work is aimed at tech teams, SMEs (PMI), and hiring managers who need someone who can read a messy workflow and leave a reliable system behind.

Prototypes and demos use sample data. No client names, no client data. Time-saved figures on the n8n demos are **estimates**, not measured client results.

## Workflow

```mermaid
flowchart LR
  A[Intake & Discovery] --> B[Process Audit & 80/20 Scoring]
  B --> C[Rapid Prototype]
  C --> D[Human-in-the-Loop QA]
  D --> E[Production & Error Alerts]
```

1. **Intake & Discovery** — name the bottleneck: leads that wait overnight, missed appointments, reports copied by hand, a page that hides the next step.
2. **Process Audit & 80/20 Scoring** — map the current flow, mark what is verified, and keep the few steps that move most of the time or risk.
3. **Rapid Prototype** — a working sample on sample data, so the flow can be judged before it touches a live inbox or CRM.
4. **Human-in-the-Loop QA** — a person approves, edits, or stops anything that would go out. Nothing is sent on an unreviewed draft.
5. **Production & Error Alerts** — the live path is watched. A failed step raises an alert with the step name and the reason.

The same cycle is drawn in Italian on **[Filosofia di ragionamento](https://mtascone92-boop.github.io/matteo-ai-portfolio/philosophy/)**.

## Selected case studies

Six write-ups that show the profile: three n8n operations demos, one approval-gated automation, one source-cited AI assistant, and one process-analysis concept.

| Case study | Status | Operational bottleneck | What the build does |
|---|---|---|---|
| [Speed-to-lead](case-studies/12-n8n-speed-to-lead.md) | Demo, sample data | A form lead waits until morning and goes cold | Intake, AI read, 0–100 score, route, CRM error alert. [Live demo page](https://mtascone92-boop.github.io/matteo-ai-portfolio/agencies/) |
| [No-show recovery](case-studies/13-n8n-no-show-recovery.md) | Demo, sample data | A missed appointment is noticed late, or not at all | Finds open bookings, writes a rebook message, SMS with email fallback, logs the contact |
| [Weekly client report](case-studies/14-n8n-weekly-client-report.md) | Demo, sample data | Friday goes on copying KPIs into slides | Week-on-week numbers, a short written report, failed-send alerts, Slack flag when a client is off track |
| [Approval automation](https://mtascone92-boop.github.io/matteo-ai-portfolio/work/approval-automation/) | Built and tested | AI drafts that might send something wrong, or fail in silence | The AI drafts; a person approves on the phone; every failure sends an email and a Telegram alert |
| [AI assistant](https://mtascone92-boop.github.io/matteo-ai-portfolio/work/ai-assistant/) | Demo | Answers that invent facts the source pages do not contain | Every answer cites its source. When the answer is not there, it does not guess |
| [Hospitality Rota](case-studies/01-hospitality-rota.md) | Concept & Research | Weekly shifts that staff cannot read on a phone | Process analysis from 12 years on both sides of a rota. Workflow diagram; no product screenshot yet |

The three n8n demos were built in n8n Cloud and run with sample data on 14 December 2026. None has been delivered to a client. Slack, HubSpot, Gmail, Twilio and similar connectors were not live on those test runs, so the cards show the messages the workflow built.

Estimated time saved on those demos, labelled as estimates in the write-ups: about 5 minutes per lead, about 10 minutes per no-show, about 30 minutes per weekly report.

### Also on the site

Live work pages, each with a problem, the build, the numbers, how it was checked, and what is real:

- [Landlord Radar](https://mtascone92-boop.github.io/matteo-ai-portfolio/work/landlord-radar/) — prototype web app; dates checked against official sources
- [Energy calculator](https://mtascone92-boop.github.io/matteo-ai-portfolio/work/energy-calculator/) — saving, device cost and payback, with a 10–25% reality check
- [Landing page](https://mtascone92-boop.github.io/matteo-ai-portfolio/work/landing-page/) — demo company; score 7.1 → 8.4 after one checked round
- [Clinic redesign](https://mtascone92-boop.github.io/matteo-ai-portfolio/work/clinic-concept/) — concept; no real clinic data
- [Restaurant photo tool](https://mtascone92-boop.github.io/matteo-ai-portfolio/work/instagram-app/) — prototype; invented restaurant, sample photos
- [Book cover test](https://mtascone92-boop.github.io/matteo-ai-portfolio/work/kdp-cover/) — cover checked at phone size, blurred, next to best sellers

Operations and web write-ups that stay in the case-study index:

- [GMF Auto-Parts & Warehouse](case-studies/06-gmf-auto-parts.md) — concept; still research until a dealer confirms the pain
- [Moto & Scooter Dealership Website](case-studies/05-moto-scooter-dealership.md) — homepage prototype. **The logo was created by the client.**
- [Studio KDP](case-studies/07-studio-kdp.md) — analytics dashboard for reconciling publishing reports by hand

[All public write-ups](case-studies/README.md) · [Archived notes](ARCHIVE.md)

## How a number is labelled

- **Verified** — read from a named source
- **Proposed** — a decision or a plan
- **Missing** — the work says the figure is not available
- **Estimate** — only when the source itself calls it an estimate
- **Demo / Prototype / Concept** — sample data, or no live client yet

## Tech

n8n · Python · HTML/CSS/JavaScript · Three.js · Grok · Z.ai · DeepSeek · Kimi · Codex · Gemini

## Get in touch

- LinkedIn: [https://www.linkedin.com/in/matteo-tascone](https://www.linkedin.com/in/matteo-tascone)
- Email: [mtascone92@gmail.com](mailto:mtascone92@gmail.com)
- GitHub: [https://github.com/mtascone92-boop](https://github.com/mtascone92-boop)
- Portfolio: [https://mtascone92-boop.github.io/matteo-ai-portfolio/](https://mtascone92-boop.github.io/matteo-ai-portfolio/)
