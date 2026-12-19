# Studio KDP

**Amazon KDP analytics dashboard and kit, for my own publishing**

**Status:** Live

![Live](https://img.shields.io/badge/Live-166534)

[← All projects](../README.md#projects)

## Lived-experience context

I self-publish on Amazon KDP. The reports I need are split, and I was the person reconciling them by hand.

## The problem

KDP reports are split across marketplaces, currencies, royalties, and ad campaigns. Real net performance is hard to see. A blank cell is easy to misread as zero. Two currencies are easy to add together by mistake. Ad-attributed sales are easy to treat as royalties.

## Thinking breakdown

The tool stays on my machine. One dashboard page, no account, no telemetry. It reads the KDP and Amazon Ads exports I already download, and checks them before anything changes on screen.

Three simple examples of what it protects me from:

- A missing figure is shown as missing, never as zero
- Two currencies are never added together
- Sales that came from ads are not counted as royalties

The interface is in Italian because I built it for my own day-to-day use. The screenshot on this page is the built-in demo. The banner reads **DATI DEMO**: the figures are invented for testing, they are not my sales.

## What was built

**Status: Live**, for my own use.

What it does: it brings KDP royalties and Amazon Ads spend into one view, across marketplaces, so I can see what each book really earns. Incoming files are checked first; if a check fails, the last good view stays.

The source is private and not in this repository.

## Verified facts and visuals

![Studio KDP dashboard in Italian, Panoramica view, with a red banner reading DATI DEMO, fixture entirely invented for offline testing](../assets/case-studies/01-studio-kdp-dashboard.png)

*Studio KDP, demo fixture. The red banner says the data is invented for offline testing (`DATI DEMO — Fixture interamente inventata per collaudo offline`). A missing figure is labelled `dato assente`, which the dashboard treats as missing rather than as zero.*

[← All projects](../README.md#projects)
