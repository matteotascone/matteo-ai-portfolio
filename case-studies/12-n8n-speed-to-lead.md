# n8n demo: Speed-to-lead

**Answer a web-form lead in under a minute, and only call the ones worth calling**

**Status:** Demo build, not delivered to a client

![Demo](https://img.shields.io/badge/Demo-b45309)

[← All projects](../README.md#n8n-automations-for-agencies)

## The problem

A request lands on the contact form at 9 pm. Someone reads it the next morning, and by then the lead has written to two other agencies. Every lead also waits in the same queue, so a £4,500 job with a deadline sits behind a spam message selling backlinks.

## The workflow

17 nodes in n8n, in three stages: intake, qualify, route. This is the real canvas, not a drawing.

![The speed-to-lead workflow on the n8n canvas: webhook, normalize, email check, reply 200 or 422, skip repeat submissions, AI qualify lead with a DeepSeek model, score, route by tier to HubSpot, Slack, Gmail and Google Sheets](../assets/case-studies/12-n8n-speed-to-lead-canvas.jpg)

| Stage | What happens |
|---|---|
| **Intake** | The form data is cleaned. A bad email gets an instant `422`; a good one gets `200` at once, so the website never waits. |
| **Qualify** | Repeat submissions from the same email are skipped. An AI node reads the message and returns intent, urgency and a one-line summary. A code node turns that, plus the budget, into a 0-100 score with the reasons. |
| **Route** | **Hot:** contact upserted in HubSpot, alert in Slack, email to the lead with a booking link. **Warm:** HubSpot, then a nurture sheet with the next touch date. **Cold:** logged. |
| **Errors** | If HubSpot fails, the error branch posts to `#ops-alerts` instead of losing the lead silently. |

### How the score works

The AI only reads the message. The points are plain rules the agency can change:

| Signal | Points |
|---|---|
| Budget £3,000 or more (£1,000 or more: 20) | 40 |
| AI says "ready to buy" (researching: 10) | 30 |
| AI says urgency is high | 20 |
| Company name given | 10 |
| AI says spam | score set to 0 |

70 or more is hot, 40 or more is warm.

## What the test run produced

Four sample forms, run once in test mode on 14 December 2026 (3 seconds, 477 AI tokens). The AI text and scores below are the real output of that run. Slack, HubSpot and Gmail were not connected, so the Slack and email cards show the exact messages the workflow built, not a delivered message.

![Output of the test run: AI read three leads as buy now (score 100, hot), researching (40, warm) and spam (0, cold); the invalid email got a 422. The Slack alert and the booking email built for the hot lead](../assets/case-studies/12-n8n-speed-to-lead-output.jpg)

## Time saved (estimate)

Reading, sorting and answering one form by hand takes about 5 minutes. At 100 forms a month that is about 8 hours, and the hot ones get an answer in seconds instead of the next morning. **This is an estimate, not a measurement:** no client uses this workflow yet.

## For a client

The form fields, the CRM (HubSpot, Pipedrive or a sheet), the Slack channel, the booking link and the score thresholds are set during setup, under the agency's brand. The AI model can be swapped for the one the agency already pays for.

[← Portfolio](../README.md#n8n-automations-for-agencies)
