# Final Report — Laboratory Work N2

**Project:** TaskFlow  
**Student:** Farrukh Sulkhanov  
**Student ID:** ST79251  
**Group:** 4301-2BDA  
**Course:** Web Application Development Tools  
**Date:** 2026-12-12

---

## 1. Project Overview

TaskFlow is a React-based ToDo application developed for Laboratory Work N2, Variant 10. It was scaffolded with Vite, implemented in vanilla JavaScript with React 19 Hooks, and styled with custom CSS3. All data persists in `localStorage`.

---

## 2. Implemented Functionality

| Requirement | Implementation |
|---|---|
| Add ToDo tasks | `TaskForm.jsx` — input + button, Enter key supported |
| Display all tasks | `TaskList.jsx` with filtered rendering |
| Remove tasks | Delete button on `TaskItem.jsx` |
| Dynamic elements | Animations, hover states, live statistics |
| Mark complete / incomplete | Toggle button with visual strike-through |
| Filter views | All / Active / Completed via filter buttons |
| Statistics | Total, Remaining, Completed counters (live) |
| LocalStorage | Loaded on mount via `useState(loadTasks)`, saved via `useEffect` |
| Responsive design | Mobile layout at 375 px viewport |

---

## 3. Technologies

- **React 19** — functional components, `useState`, `useEffect`
- **Vite 8** — dev server, production build
- **JavaScript ES2022+** — `crypto.randomUUID()`, optional chaining
- **CSS3** — custom properties, flexbox, grid, keyframe animations
- **LocalStorage API** — client-side persistence
- **Puppeteer 24** — automated screenshot capture

---

## 4. Testing Results

| # | Test | Expected | Actual | Result |
|---|---|---|---|---|
| 1 | Application loads | Page renders without errors | Rendered correctly | PASS |
| 2 | Add task via button | Task appears in list | Task appeared | PASS |
| 3 | Add task via Enter | Task appears in list | Task appeared | PASS |
| 4 | Submit empty input | Input shakes, no task added | Shake animation triggered, list unchanged | PASS |
| 5 | Add multiple tasks | All appear in order | 4 tasks visible | PASS |
| 6 | Mark task as completed | Strike-through, green checkbox | Strike-through applied | PASS |
| 7 | Unmark completed task | Returns to active appearance | Reverted correctly | PASS |
| 8 | Filter: All | All tasks visible | All 4 tasks shown | PASS |
| 9 | Filter: Active | Only pending tasks | Pending tasks only | PASS |
| 10 | Filter: Completed | Only completed tasks | Completed tasks only | PASS |
| 11 | Delete a task | Task removed from list | Task removed | PASS |
| 12 | Statistics update | Counters reflect current state | Counters updated live | PASS |
| 13 | LocalStorage persistence | Tasks survive page reload | Tasks persisted | PASS |
| 14 | Mobile layout (375 px) | Responsive, usable on small screens | Layout adapted correctly | PASS |

**All 14 tests: PASS**

---

## 5. Debugging Results

Build output (`npm run build`):
```
✓ 21 modules transformed.
dist/assets/index-*.css   5.37 kB │ gzip: 1.54 kB
dist/assets/index-*.js  222.27 kB │ gzip: 69.56 kB
✓ built in 351ms
```

- Zero build errors.
- Zero React warnings.
- No broken imports.
- No unused variables.
- No console errors during automated test run.

---

## 6. Screenshot Inventory

All screenshots captured by Puppeteer from the live Vite dev server (`http://localhost:5173`).

| File | Size | Description |
|---|---|---|
| `screenshots/01-homepage.png` | 33 KB | Empty state on first load |
| `screenshots/02-added-tasks.png` | 47 KB | 4 tasks added |
| `screenshots/03-completed-tasks.png` | 46 KB | 2 completed, 2 active |
| `screenshots/04-filtered-tasks.png` | 36 KB | Completed filter active |
| `screenshots/05-deleted-task.png` | 41 KB | After deleting one task |
| `screenshots/06-mobile-layout.png` | 34 KB | 375 × 812 px viewport |

---

## 7. GitHub Submission

- **Repository:** https://github.com/Sulkhanov/tsi_workshop_php_2911
- **Directory:** `laboratory-work-n2/`
- **Branch:** main
- See commit history for push confirmation.

---

## 8. Remaining Limitations

- No due-date or priority fields (beyond the scope of the assignment).
- No drag-and-drop reordering (not required by assignment).
- No backend or cloud sync (LocalStorage only, as required).

---

## 9. Assessment

All mandatory requirements from the Laboratory Work N2 assignment are satisfied:

| Requirement | Status |
|---|---|
| React application | PASS |
| Add tasks | PASS |
| Display tasks | PASS |
| Remove tasks | PASS |
| Dynamic elements | PASS |
| Project Passport | PASS |
| Local deployment | PASS |
| Debugging | PASS |
| Testing | PASS |
| Screenshots | PASS |
| GitHub submission | PASS |
