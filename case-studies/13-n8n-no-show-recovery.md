# n8n demo: No-show recovery

**When a booked call is missed, start a polite 3-step rebooking sequence**

**Status:** Demo build, not delivered to a client

![Demo](https://img.shields.io/badge/Demo-b45309)

[← All projects](../README.md#n8n-automations-for-agencies)

## The problem

A prospect books a sales call and does not show up. The salesperson means to follow up, gets busy, and the lead goes cold. The calendar slot was paid for with ad money, and nobody tries to win it back.

## The workflow

Six n8n nodes. A calendar event arrives by webhook. If its status is `no_show`, a code node prepares three messages with their send times, the first email goes out, and the case is logged.

```mermaid
flowchart LR
  A[Webhook<br/>calendar event] --> B{IF<br/>status = no_show?}
  B -- yes --> C[Code<br/>build 3-step<br/>sequence]
  C --> D[Gmail<br/>step 1 email]
  D --> E[Google Sheets<br/>no-show log<br/>+ next step time]
  B -- no --> F[No action]
```

![No-show recovery workflow: webhook, IF no-show, build 3-step sequence, Gmail first email, Google Sheets log; other events take no action](../assets/case-studies/13-n8n-no-show-recovery.png)

### The sequence

| Step | Channel | When, after the missed start time | Message |
|---|---|---|---|
| 1 | Email | 15 minutes | "Hi {first name}, we missed you today. Want to pick a new time?" + rebooking link |
| 2 | SMS | 24 hours | "{first name}, still keen? Two slots left this week" + link |
| 3 | Email | 72 hours | "Last note from us. If now is not the right time, reply STOP and we will not chase." |

The demo sends step 1 and writes the time of step 2 into the log. Sending steps 2 and 3 is set up per client, on the SMS provider and calendar tool they already use.

## Result

- **Built and run:** the workflow exists in my n8n Cloud instance and ran once in test mode, with sample data, on 14 December 2026. The run succeeded.
- **Not yet measured:** no client uses it, so there is no real rebooking rate.
- **For a client:** the rebooking link (`[REBOOK_LINK]`), the calendar source, and the wording are set during setup. Step 3 always offers STOP.

[← Portfolio](../README.md#n8n-automations-for-agencies)
