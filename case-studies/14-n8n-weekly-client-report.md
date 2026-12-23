# n8n demo: Weekly client report

**Every client gets a clear report on Monday morning, and the account manager hears about problems first**

**Status:** Demo build, not delivered to a client

![Demo](https://img.shields.io/badge/Demo-b45309)

[← All projects](../README.md)

## The problem

An operations team spends Friday afternoon copying numbers from ad platforms into slides, one client at a time. The report is a table nobody reads, and when a campaign goes wrong the client often spots it before the team does.

## The workflow

10 nodes in n8n, every Monday at 08:00. This is the real canvas, not a drawing.

![The weekly client report workflow on the n8n canvas: schedule, get 14 days of KPIs, compare this week with last week, AI write the summary with a DeepSeek model, build branded HTML, email the client with an error alert, off track check and Slack flag to the account manager](../assets/case-studies/14-n8n-weekly-client-report-canvas.jpg)

| Stage | What happens |
|---|---|
| **Numbers** | Reads 14 days of KPIs (sessions, leads, spend) for every client and compares this week with last week. A drop of 20% or more in leads, or a cost per lead up 25% or more, is flagged. |
| **Write** | An AI node writes four plain lines: the headline, the win, what to watch, and one next step. A code node puts them in a branded HTML email. |
| **Deliver** | Each client gets the email. If a send fails, `#ops-alerts` is told. A client that is off track also pings the account manager on Slack with the suggested next step. |

## What the test run produced

Two sample clients with 14 days of made-up numbers, run in test mode on 14 December 2026 (2.4 seconds). One was doing well, one was off track. The email and the Slack text below are the real output of that run. Gmail and Slack were not connected, so nothing was delivered.

![Output of the test run: the HTML weekly report for Oakline Roofing, with leads down 38% and cost per lead up 69%, the Slack flag to the account manager, and the one-line headline for Harbour Kitchens, which was on track](../assets/case-studies/14-n8n-weekly-client-report-output.jpg)

## Time saved (estimate)

A hand-made weekly report takes about 30 minutes per client. With 10 clients that is about 5 hours every week. **This is an estimate, not a measurement:** no client uses this workflow yet.

## For a client

The data sources (GA4, Google Ads, Meta Ads or a sheet), the KPIs, the alert thresholds, the logo and colours of the email are set during setup. A person still owns the next step when a client is off track; the workflow writes the report and raises the flag.

[← Portfolio](../README.md)
