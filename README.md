<p align="center">
  <img src="./docs/mern-g06-banner.svg" alt="MERN_G06 — Full-Stack Web Engineering Lab Banner" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white" alt="Axios" />
</p>

# MERN_G06 — Full-Stack Web Engineering Lab

Structured coursework, daily practice labs, and graded assignments for **Group G06** covering semantic HTML5 & CSS3 foundations, modern ES6+ JavaScript, asynchronous programming, Node.js file I/O, and React component architecture with REST API integration.

---

## Repository Overview

| Module | Path | Focus Areas |
| :--- | :--- | :--- |
| **Phase 01 — HTML, CSS & JS** | [`phase_01_htmlcssjs/`](./phase_01_htmlcssjs) | Daily HTML5 layout exercises, semantic markup, CSS containers, and progressive lab workspace (`day_01` – `day_10`) |
| **Practical Assignments** | [`Assignments/`](./Assignments) | Eight progressive hands-on assignments spanning JavaScript ES6+, DOM validation, Promises, Async/Await, Fetch APIs, Node.js `fs`, and React + Axios |

---

## Assignments Index

| # | Folder | Topic & Key Concepts | Core Files |
| :-: | :--- | :--- | :--- |
| **02** | [`Assignment-2`](./Assignments/Assignment-2) | **Student Management System** — Array methods (`map`, `filter`, `reduce`), object manipulation, console workflows | `assign.html`, `assignment.js` |
| **03** | [`Assignment-3`](./Assignments/Assignment-3) | **Student Feedback Form** — DOM selection, event listeners, real-time form validation, error states | `index.html`, `style.css`, `script.js` |
| **04** | [`Assignment-4`](./Assignments/Assignment-4) | **Online Movie Ticket Booking** — JavaScript `Promise` chaining, resolve/reject state handling | `index.html` |
| **05** | [`Assignment-5`](./Assignments/Assignment-5) | **Online Exam Result System** — `async` / `await` workflows, styled triggers, simulated async evaluation | `index.html` |
| **06** | [`Assignment-6`](./Assignments/Assignment-6) | **Product Management System** — REST CRUD (`GET`, `POST`, `PUT`) with `fetch()` against FakeStore API | `index.html`, `script.js` |
| **07** | [`NodeAssignment`](./Assignments/NodeAssignment) | **Node.js File System Reader** — Built-in `fs` & `path` modules reading local data files asynchronously | `app.js`, `data/student.txt` |
| **08** | [`React_Assignment1`](./Assignments/React_Assignment1) | **Student Directory App** — React `useState` hook, reusable `StudentCard` props, dynamic rendering | `App.jsx`, `StudentCard.jsx`, `main.jsx` |
| **09** | [`React_Assignment2`](./Assignments/React_Assignment2) | **Axios Products Dashboard** — React state management paired with Axios HTTP client & JSONPlaceholder API | `App.jsx`, `App.css`, `main.jsx` |

---

## Directory Structure

```text
MERN_G06/
├── docs/
│   └── mern-g06-banner.svg
├── phase_01_htmlcssjs/
│   ├── day_01/                  # Basic HTML pages & CSS container practice
│   └── day_02/ .. day_10/       # Daily progression modules
├── Assignments/
│   ├── README.md                # Detailed assignments guide
│   ├── Assignment-2/            # JS Arrays & Student Management
│   ├── Assignment-3/            # DOM Validation Feedback Form
│   ├── Assignment-4/            # Promises — Ticket Booking
│   ├── Assignment-5/            # Async/Await — Exam Result System
│   ├── Assignment-6/            # Fetch API — Product CRUD
│   ├── NodeAssignment/          # Node.js fs & path File Reader
│   ├── React_Assignment1/       # React useState & Component Props
│   └── React_Assignment2/       # React + Axios REST Integration
└── README.md
```

---

## How to Run Locally

### 1. HTML / CSS / JavaScript Assignments (`Assignment-2` – `Assignment-6`)
Open the `.html` file inside any folder directly in your browser (or use VS Code **Live Server**), and inspect the DevTools Console (`F12`) for output on console-driven exercises.

### 2. Node.js Assignment
```bash
cd Assignments/NodeAssignment
node app.js
```

### 3. React Assignments (`React_Assignment1` & `React_Assignment2`)
Drop the assignment's `src` files (`App.jsx`, `main.jsx`, `App.css`, `index.css`, and `StudentCard.jsx` for Assignment 1) into a Vite React project:
```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm install axios   # Required for React_Assignment2
npm run dev
```

---

<p align="center">
  Maintained by <a href="https://github.com/kunwar2021"><strong>kunwar2021</strong></a> • Group G06 MERN Stack Coursework
</p>
