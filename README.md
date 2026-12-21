<div align="center">

# PhysicsLab BD

**Interactive physics simulations for Bangladesh HSC students.**

Instead of only reading formulas, students move sliders and watch the physics
happen — a live animation, the values they control, and the formula behind each
topic — across **48 simulations** spanning the full NCTB 1st & 2nd paper syllabus.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![Canvas](https://img.shields.io/badge/HTML5_Canvas-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![KaTeX](https://img.shields.io/badge/KaTeX-0F9D58?style=for-the-badge&logo=latex&logoColor=white)

</div>

---

## Features

- **48 interactive simulations** across all 21 chapters of the HSC Physics 1st & 2nd paper — each driven by sliders, not static diagrams.
- **Live Canvas animation** — real-time `requestAnimationFrame` loops render the physics as it happens.
- **Rendered formulas** — equations typeset with KaTeX, the way they appear in the textbook.
- **Chapter-by-chapter navigation** — pick a paper, then a chapter, then a simulation.
- **Bilingual interface** — English and Bangla labels, matching the NCTB textbooks.

---

## How It Works

Two levels of navigation, all driven by a single data file (`data/topics.js`):

```
/first-paper             →  cards for all 10 chapters
/first-paper/ch/waves    →  cards for that chapter's simulations
/first-paper/waves       →  the simulation itself
```

Every simulation reuses `components/SimulationLayout.js` (animation + controls +
explanation), so adding a new simulation means writing **only its physics** — one
data entry plus a page, not a new layout from scratch.

---

## Tech Stack

| Layer | Technology |
| ----- | ---------- |
| Framework | Next.js (App Router) + React |
| Animation | Plain JavaScript + HTML5 Canvas (`requestAnimationFrame`) |
| Math | KaTeX for formula rendering |
| Styling | Plain CSS (`app/globals.css`) — framework-free and readable |

---

## Run Locally

```bash
npm install
npm run dev          # http://localhost:3000
```

### Environment Variables

| Variable | Required | Purpose |
| -------- | -------- | ------- |
| `OPENAI_API_KEY` | optional | OpenAI API key for the AI tutor (feature hides if unset) |
| `EXPLAIN_MODEL` | optional | Override the OpenAI model (default `gpt-4o-mini`) |

---

## Project Structure

```
app/            pages (Home, paper menus, chapter lists, each simulation, About)
components/     reused pieces: Navbar, ChapterGrid, TopicGrid, SimulationLayout, Slider
data/topics.js  chapters + their simulations, which drive the menus
```

---

## Developed by Ishmam Ayon

This project is developed and maintained by [Ishmam Ayon](https://ishmamayon.vercel.app/).

Released under the MIT License.
