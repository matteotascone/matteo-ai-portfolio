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

The tool stays on my machine. One `index.html` dashboard, no account, no telemetry. A Python pipeline, `build_dashboard.py`, imports KDP XLSX exports and daily Amazon Ads CSV reports.

Safety rules baked into the pipeline:

- No duplicate imports
- The base data is never modified
- If a check fails, the last good HTML is kept
- The declared period is checked
- Undo does not delete

Reading rules on the dashboard itself:

- `dato assente` (a missing figure) is not a zero
- Currencies are never summed together
- Ads-attributed sales are not royalties

The interface is in Italian because I built it for my own day-to-day use. The screenshot on this page is the built-in demo fixture. The banner reads **DATI DEMO**. The figures in that fixture are invented for offline testing. They are not my sales.

## What was built

**Status: Live**, for my own use.

What it does: the pipeline imports raw Amazon KDP spreadsheets, normalizes and updates royalty records across markets, and integrates Amazon Ads data so spend and returns can be read alongside book sales. Automated checks validate incoming files before the dashboard updates.

The real commands I use are on the portfolio under [Getting Started](../README.md#getting-started). Short form:

```bash
# Open the dashboard: double-click index.html. No server.

# Rebuild index.html from the local data
python3 strumenti/build_dashboard.py aggiorna

# Import a KDP XLSX export. Needs: python3 -m pip install openpyxl
python3 strumenti/build_dashboard.py importa-kdp KDP_Dashboard.xlsx 2026-12-01 2026-12-31 --usd-a-video 207.96

# Import a daily Amazon Ads campaign report
python3 strumenti/build_dashboard.py importa-ads Campaign-Daily.csv 2026-11-28 2026-12-31

# Undo the last import. Nothing is deleted.
python3 strumenti/build_dashboard.py annulla-import
```

On Windows, `python3` is `py`. Dates are `YYYY-MM-DD`. The source of this project is a private local build. It is not in this repository.

A vector export of the same demo view is kept at [`assets/studio-kdp-dashboard.svg`](../assets/studio-kdp-dashboard.svg).

## Verified facts and visuals

![Studio KDP dashboard in Italian, Panoramica view, with a red banner reading DATI DEMO, fixture entirely invented for offline testing](../assets/case-studies/01-studio-kdp-dashboard.png)

*Studio KDP, demo fixture. The red banner says the data is invented for offline testing (`DATI DEMO — Fixture interamente inventata per collaudo offline`). A missing figure is labelled `dato assente`, which the dashboard treats as missing rather than as zero.*

[← All projects](../README.md#projects)
