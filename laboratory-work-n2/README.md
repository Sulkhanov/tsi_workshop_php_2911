# TaskFlow — TSI Laboratory Work N2

**Course:** Web Application Development Tools  
**Laboratory Work:** N2  
**Variant:** 10 — React ToDo Application  
**University:** Transport and Telecommunication Institute (TSI)  
**Student:** Farrukh Sulkhanov  
**Student ID:** ST79251  
**Group:** 4301-2BDA  
**Academic Year:** 2025/2026

---

## Project Description

TaskFlow is a fully functional, responsive task management (ToDo) web application built with React and Vite. It allows users to add, complete, filter, and delete tasks, with all data persisted automatically in the browser's LocalStorage.

---

## Objectives

- Demonstrate practical knowledge of React functional components and Hooks.
- Implement dynamic, interactive UI elements.
- Apply LocalStorage for client-side data persistence.
- Deliver a production-quality build using Vite.

---

## Technologies Used

| Technology | Version | Purpose |
|---|---|---|
| React | 19.x | UI component library |
| Vite | 8.x | Build tool and dev server |
| JavaScript (ES2022+) | — | Application logic |
| HTML5 | — | Document structure |
| CSS3 | — | Styling and animations |
| LocalStorage API | — | Data persistence |
| Puppeteer | 24.x | Automated screenshot capture |

---

## Application Features

| Feature | Status |
|---|---|
| Add a task (button) | Implemented |
| Add a task (Enter key) | Implemented |
| Prevent empty tasks (shake animation) | Implemented |
| Display all tasks | Implemented |
| Toggle task complete / active | Implemented |
| Delete a task | Implemented |
| Filter: All / Active / Completed | Implemented |
| Task statistics (total / remaining / completed) | Implemented |
| LocalStorage persistence | Implemented |
| Slide-in animation | Implemented |
| Responsive mobile layout | Implemented |

---

## Project Structure

```
tsi-lab-n2/
├── src/
│   ├── components/
│   │   ├── Header.jsx       — App title and subtitle
│   │   ├── TaskForm.jsx     — Input and add button
│   │   ├── TaskList.jsx     — Filtered task list
│   │   ├── TaskItem.jsx     — Individual task row
│   │   └── TaskStats.jsx    — Total / remaining / completed counters
│   ├── App.jsx              — Root component, state management
│   ├── main.jsx             — React entry point
│   └── index.css            — All styles
├── screenshots/             — Captured application screenshots
├── public/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── PROJECT_PASSPORT.md
├── FINAL_REPORT.md
└── README.md
```

---

## Installation

Requires **Node.js 18+** and **npm 9+**.

```bash
# Clone the repository
git clone https://github.com/Sulkhanov/tsi_workshop_php_2911
cd tsi_workshop_php_2911/laboratory-work-n2

# Install dependencies
npm install
```

---

## Running the Application Locally

```bash
npm run dev
```

Open your browser at **http://localhost:5173**

---

## Production Build

```bash
npm run build
npm run preview
```

---

## Testing

Manual testing was performed against 14 test scenarios covering:

- Task creation (button and keyboard)
- Empty task prevention
- Task completion toggle
- Task deletion
- Filter switching (All / Active / Completed)
- Statistics accuracy
- LocalStorage persistence across page reloads
- Mobile responsive layout

All tests passed. See `FINAL_REPORT.md` for the full test report.

---

## Screenshots

Screenshots of the running application are located in the `screenshots/` directory:

| File | Description |
|---|---|
| `01-homepage.png` | Initial empty state |
| `02-added-tasks.png` | Multiple tasks added |
| `03-completed-tasks.png` | Mix of completed and active tasks |
| `04-filtered-tasks.png` | Completed filter active |
| `05-deleted-task.png` | After deleting a task |
| `06-mobile-layout.png` | Mobile viewport (375 px) |

---

## GitHub Repository

[https://github.com/Sulkhanov/tsi_workshop_php_2911](https://github.com/Sulkhanov/tsi_workshop_php_2911)
