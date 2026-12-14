# n8n demo: Speed-to-lead

**Score a web-form lead and answer the hot ones in under a minute**

**Status:** Demo build, not delivered to a client

![Demo](https://img.shields.io/badge/Demo-b45309)

[← All projects](../README.md#n8n-automations-for-agencies)

## The problem

An agency gets a request from its contact form at 9 pm. Someone reads it the next morning, and by then the lead has written to two other agencies. Every lead also gets the same treatment, so a €5,000 project with a deadline waits in the same queue as a "just looking" message.

## The workflow

Seven n8n nodes. A webhook receives the form, the data is cleaned, a code node scores the lead, and an IF node splits hot leads from the rest.

```mermaid
flowchart LR
  A[Webhook<br/>new form lead] --> B[Set<br/>clean name, email,<br/>service, budget]
  B --> C[Code<br/>score 0-100]
  C --> D{IF<br/>score ≥ 60?}
  D -- hot --> E[Slack<br/>alert #new-leads<br/>with the reasons]
  E --> F[Gmail<br/>reply with<br/>booking link]
  D -- not yet --> G[Google Sheets<br/>nurture list]
```

![Speed-to-lead workflow: webhook, clean data, score, IF hot, Slack alert and Gmail reply for hot leads, Google Sheets nurture list for the rest](../assets/case-studies/12-n8n-speed-to-lead.png)

### How the score works

The rules are plain and visible, so the agency can change them:

| Signal | Points |
|---|---|
| Budget of 2,000 or more (800 or more: 20) | 40 |
| Urgency words in the message (urgent, asap, this week, subito, urgente) | 25 |
| A service was chosen in the form | 15 |
| Company email, not Gmail, Yahoo, Hotmail, or Outlook | 20 |

60 points or more is a hot lead. The Slack alert carries the score and the reasons, so the salesperson knows why before they call.

## Result

- **Built and run:** the workflow exists in my n8n Cloud instance and ran once in test mode, with sample data, on 14 December 2026. The run succeeded.
- **Not yet measured:** no client uses it, so there is no real response-time or conversion figure. Any number here would be invented, so there is none.
- **For a client:** the Slack channel, the booking link (`[BOOKING_LINK]`), the Sheet, and the scoring thresholds are set during setup, under the agency's brand.

[← Portfolio](../README.md#n8n-automations-for-agencies)
