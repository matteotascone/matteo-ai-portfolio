# Matteo Tascone — AI Builder & Automation

I am Matteo Tascone, an independent AI builder, automation creator, and Italian language tutor. Before moving into software and AI, I spent 12 years working in fast-paced hospitality environments across London, Manchester, Melbourne, Sydney, and Northern Italy, progressing from commis and waiter to manager. Running busy teams and high-pressure operations taught me how to spot bottlenecks quickly, design repeatable workflows, and keep systems reliable under real-world conditions. Today, I apply that same operational mindset to building practical Python pipelines, local AI coordination tools, and interactive web experiences that solve everyday business and teaching problems.

## What I build

### Studio KDP
Self-publishing on Amazon KDP generates fragmented reports across marketplaces, currencies, royalties, and advertising campaigns, making it hard to see real net performance at a glance. Studio KDP solves this by centralizing KDP publishing analytics into a single, structured dashboard backed by a Python data pipeline. The pipeline imports raw Amazon KDP spreadsheets, normalizes and updates royalty records across markets, and integrates Amazon Ads data so spend and returns can be tracked alongside book sales. Automated checks validate incoming files before updating the dashboard, turning a repetitive manual reconciliation process into a reliable workflow.

![Studio KDP dashboard overview (demo data)](assets/studio-kdp-dashboard.svg)

*Studio KDP dashboard overview, rendered from the project's built-in demo fixture (invented data, clearly flagged "DATI DEMO" in the UI). The interface is in Italian because it is built for my own day-to-day use.*

### 3D Italian Lessons with Three.js
Grammar concepts like spatial prepositions and everyday scenarios are often taught through static tables that learners struggle to internalize. This project brings Italian language lessons into interactive 3D web spaces built with Three.js, allowing students to explore objects, movement, and context visually right in the browser. It is designed primarily for adult learners — from pre-intermediate to advanced students — as well as curious visual learners who want a more engaging, intuitive way to grasp Italian structure and vocabulary. By pairing direct visual interaction with clear explanations, the lessons bridge the gap between textbook rules and real comprehension.

**[Open the interactive 3D Italian Lessons page](https://mtascone92-boop.github.io/matteo-ai-portfolio/lessons-3d/)**: a bright whiteboard page split 50/50 between the lesson (video slot plus a Three.js 3D whiteboard for Italian prepositions: su, in, sotto, vicino, davanti, tra) and a talking illustrated avatar of me that speaks Italian with a natural browser voice, with lip-sync and live subtitles.

## Tech

Python · Three.js · HTML/CSS/JavaScript · Grok · Z.ai · DeepSeek · Kimi · Codex · DaVinci Resolve · CapCut · Wispr Flow · Gemini

## Getting Started

The projects are private, local-only builds, so their source code is not part of this repository. These are the real commands I use to run them on my own machine.

### Studio KDP (Python 3.10+, offline dashboard)

```bash
# 1. Open the dashboard: double-click index.html (any modern browser), no server needed.

# 2. (Optional) Rebuild index.html from the local data in the project folder
python3 strumenti/build_dashboard.py aggiorna

# 3. Import a new Amazon KDP export (XLSX); needs: python3 -m pip install openpyxl
python3 strumenti/build_dashboard.py importa-kdp KDP_Dashboard.xlsx 2026-12-01 2026-12-31 --usd-a-video 207.96

# 4. Import a daily Amazon Ads campaign report (CSV)
python3 strumenti/build_dashboard.py importa-ads Campaign-Daily.csv 2026-11-28 2026-12-31

# 5. Undo the last import (nothing is deleted)
python3 strumenti/build_dashboard.py annulla-import
```

On Windows, replace `python3` with `py`. Dates use `YYYY-MM-DD`.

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

**[Filosofia di ragionamento (diagramma a flusso)](https://mtascone92-boop.github.io/matteo-ai-portfolio/philosophy/)**

## Get in touch

- YouTube: [Italian with Matteo](https://www.youtube.com/@SpeakItalianWithMatteo)
- Preply: [Matteo Tascone on Preply](https://preply.com/en/tutor/8893470)
- AmazingTalker (English): [Matteo Tascone on AmazingTalker](https://en.amazingtalker.com/teachers-and-tutors/matteo-tascone)
- TikTok: [Speak Italian with Matteo (@italianwithmatteo)](https://www.tiktok.com/@italianwithmatteo)
- Portfolio: [Matteo Tascone Web Portfolio](https://mtascone92-boop.github.io/matteo-ai-portfolio/)
- Instagram: [@m.tascone92](https://www.instagram.com/m.tascone92/)
- Facebook: [Matteo Tascone on Facebook](https://www.facebook.com/people/Matteo-Tascone/pfbid06YXYm2jAFp3H3DfGSZf3Z2z1Yc2iHPKBYcFpFczBSYJrMVw85SMumkJAarqAE869l/)
