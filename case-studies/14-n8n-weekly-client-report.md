# n8n demo: Weekly client report

**Every Monday, the client gets last week's numbers and three plain sentences about them**

**Status:** Demo build, not delivered to a client

![Demo](https://img.shields.io/badge/Demo-b45309)

[← All projects](../README.md#n8n-automations-for-agencies)

## The problem

An account manager spends Monday morning copying ad numbers into a slide or an email for each client. It is the same work every week. When it is late or skipped, the client feels the agency is not watching their money.

## The workflow

Six n8n nodes. A schedule starts it every Monday at 8:00 (London time). The numbers are pulled from an API, a code node computes this week against last week, an AI model writes three short bullet points, and the email goes out under the agency's name.

```mermaid
flowchart LR
  A[Schedule<br/>Monday 8:00] --> B[HTTP Request<br/>campaign data]
  B --> C[Code<br/>KPIs: spend, leads,<br/>clicks, cost per lead,<br/>% vs last week]
  C --> D[HTTP Request<br/>AI comment<br/>3 bullet points]
  D --> E[Set<br/>compose HTML email]
  E --> F[Gmail<br/>send with the<br/>agency's name]
```

![Weekly client report workflow: Monday schedule, campaign data, KPI calculation, AI comment, compose email, send under the agency's name](../assets/case-studies/14-n8n-weekly-client-report.png)

### What the client reads

- Leads this week, and the change against last week in %
- Cost per lead
- Three bullet points written by the AI model. Its instruction is: plain English, no hype, no guesses beyond the numbers.

The sender name is the agency's (`[AGENCY NAME]`). The client never sees my name or n8n: this is white-label.

## Result

- **Built and run:** the workflow exists in my n8n Cloud instance and ran once in test mode, with sample data, on 14 December 2026. The run succeeded.
- **Not yet measured:** no client uses it, so there is no real time-saved figure.
- **For a client:** the demo calls a placeholder URL (`example.com`) for campaign data. In setup it is pointed at the ad platform or the sheet the agency already uses.

[← Portfolio](../README.md#n8n-automations-for-agencies)
