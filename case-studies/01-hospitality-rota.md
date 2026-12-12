# Hospitality Rota

**Restaurant, hotel, and bar weekly shift and handover system**

**Status:** Concept & Research

![Concept & Research](https://img.shields.io/badge/Concept_%26_Research-6b21a8)

A strategy report was finished on 4 December 2026. There is no prototype and no code yet, so this page has a workflow diagram rather than a screen.

[← All projects](../README.md#projects)

## Lived-experience context

For 12 years, across about 15 workplaces, I worked the rota from both sides of the pass: as a commis and a waiter, and later as a supervisor and a manager. In London, Manchester, Stirling, Melbourne, Sydney, and Northern Italy, the rota was an Excel sheet or a printed PDF. It was ugly. When it moved "online", it was still an Excel sheet you had to pinch-zoom on a phone.

That is the view this concept starts from. Staff need to read the week in a few seconds. Managers need a change to land for everyone at once.

The same habit — clear status, who does what, a history of changes — is the seed of the [auto-parts concept](06-gmf-auto-parts.md).

## The problem

The 4 December 2026 strategy report collects public figures. They describe the same failure I saw on the floor: the week arrives late, then moves, and the only way through a change is the manager.

**Verified, United Kingdom.** KAM × Sona 2025, 300 workers. Sona sells rota software, so these percentages need a cautious reading:

- 52% of staff get the rota less than 6 days ahead
- 15% get it less than 2 days ahead
- 27% say it changes often after it is published
- 80% have to contact the manager for a change or for cover
- 50% have thought of leaving because of frustrating systems

Young Women's Trust 2025: 59% of young women in hospitality get less than 24 hours' notice.

UK law: the Employment Rights Act 2025 introduces a right to reasonable notice of shifts, and payment for shifts cancelled at short notice. The date is still to be set (GOV.UK, updated 2 December 2026).

**Verified, Australia.** 834,200 people employed in accommodation and food services (August 2025), 58% of them casual. The Hospitality Award requires 7 days' notice to change the rota without agreement, and a 10-hour minimum break between shifts.

**Verified, Italy.** Fipe 2025: 24.9% of restaurants report staffing problems; 20.1% open 7 days a week; 71.5% open for lunch and dinner. EU Regulation 1169/2011 requires allergen information for 14 allergens, including through staff.

**Verified, Thailand, as context for a pilot.** More of the workforce is part-time and student staff, and turnover is high. LINE has about 54 million monthly users in Thailand.

The report groups the day-to-day failures:

- Rotas go out late and then change often
- Every swap goes through the manager
- The screen is hard to read on a phone
- New and part-time staff cannot see who they work with, or the house rules

## Thinking breakdown

### Why this, and what it should solve

Cheap rota tools are already crowded. Recorded public prices in the strategy report:

| Tool | Price recorded in the report |
|---|---|
| 7shifts | Free up to 15 people; then 39.99 / 79.99 / 134.99 USD per location per month |
| Deputy | 5–9 USD per user per month |
| Planday | From 2.99 GBP per user per month |
| Turnapp | From 1.92 EUR |
| ProHRSoft | 290–490 THB per month |

The report also names Homebase, RotaCloud, and Tanda. It does not record a price for them.

Winning on price or on a longer feature list is a weak plan. Negative reviews of the current tools mention confusing apps, crowded screens, awkward shift swaps, and slow support. The opening is a rota that is clear and human from the staff side, built by someone who has been both the commis and the manager.

### Design choices

These are decisions in the strategy report. They are not a built interface.

- The person is large in the rota. Day, time, name, role, station, and who you work with are on the view.
- Month and year sit on top.
- Tap a person and their card opens. The card carries work information only: role, station, positive comments received, and saved handovers.
- The card rotates and shrinks to a dot. The manager has a personal dot.
- Colours mean role and station. They do not encode gender.
- An absence updates the shift immediately, and everyone sees it.
- Training sits on the same tool: the food course, and allergens.
- The staff view and the manager view are designed together.

### The 3D trade-off

3D is useful for a real room and for a demo. Nielsen Norman Group notes that people have to steer the view and can get lost. WebGL also drains cheap phones. The decision in the report: **the 2D phone view is the default. A 3D view (Three.js) is secondary, with a fixed camera from above and a tap-to-open card, and it loads only when someone asks for it.**

### Business shape

**Proposed.** 29 USD per location per month, not per user, so a manager with many part-timers does not pay more as the team grows. The pilot would be in Thailand. The first paying customers are likely in the UK. Which country comes first is still open.

**Proposed validation, before any MVP.** A clickable prototype in 7 days, shown to 10 former colleagues and managers. If at least 3 managers say they would try it for a month, then build the MVP.

### Risks named in the report

- The manager pays, and the staff do not
- Labour rules differ by country
- Staff personal data
- A 3D build could consume months

## What was built

**Status: Concept & Research.** The strategy report is done (4 December 2026). There is no prototype, no codebase, and no screenshot, because none exists.

## Verified facts and visuals

The diagram below is the workflow from the decisions above. It is not a picture of a product.

```mermaid
flowchart TD
  mgr["Manager publishes the week"] --> rota["Rota shows day, time, name, role, station, and who is on with you"]
  rota --> phone["Default: 2D view on the phone"]
  rota --> view3d["On request: 3D view, fixed camera from above"]
  phone --> tap["Tap a person"]
  view3d --> tap
  tap --> card["Work card: role, station, positive comments, saved handovers"]
  card --> dot["The card turns and shrinks to a dot"]
  absence["Someone is absent"] --> update["The shift updates and everyone sees it"]
  update --> rota
  training["Food course and allergen notes sit on the staff view"] --> phone
```

The cycle I use to test an idea like this is the live page [Filosofia di ragionamento](https://mtascone92-boop.github.io/matteo-ai-portfolio/philosophy/): find the problem, analyze, strengths and weaknesses, recap, one action, look at the result, iterate.

[← All projects](../README.md#projects) · [Auto-parts concept](06-gmf-auto-parts.md) · [3D lessons](08-italian-lessons-3d.md)
