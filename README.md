<p align="center">
  <img src="docs/mern-g06-banner.svg" alt="MERN_G06 — Full-Stack Web Engineering Lab Banner" width="100%" />
</p>

<h1 align="center">MERN_G06 — Full-Stack Web Engineering Lab</h1>

<p align="center">
  Structured full-stack coursework, daily lab exercises, and eight progressive practical assignments covering HTML5, CSS3, ES6+ JavaScript, Asynchronous JS, Node.js core I/O, and React + Axios.
</p>

<p align="center">
  <a href="https://github.com/kunwar2021/MERN_G06/actions/workflows/ci.yml"><img src="https://github.com/kunwar2021/MERN_G06/actions/workflows/ci.yml/badge.svg?branch=main" alt="MERN_G06 Verification CI" /></a>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Axios-5A29E4?style=flat-square&logo=axios&logoColor=white" alt="Axios" />
</p>

<p align="center">
  <a href="#overview">Overview</a> &bull;
  <a href="#curriculum-roadmap">Roadmap</a> &bull;
  <a href="#learning-progression">Progression</a> &bull;
  <a href="#assignments-index">Assignments</a> &bull;
  <a href="#tech-stack">Tech Stack</a> &bull;
  <a href="#directory-structure">Structure</a> &bull;
  <a href="#getting-started">Getting Started</a>
</p>

---

## Overview

**MERN_G06** pairs daily frontend labs (`phase_01_htmlcssjs/`) with eight graded assignments (`Assignments/`) — stepping cleanly from semantic HTML5 and ES6+ array pipelines through DOM form validation, `Promise` / `async`/`await` flows, REST `fetch()` CRUD, Node.js file system APIs, and React + Axios components.

---

## Curriculum Roadmap

<p align="center">
  <img src="docs/mern-g06-showcase.svg" alt="MERN_G06 Four-Stage Learning Roadmap" width="100%" />
</p>

---

## Learning Progression

```mermaid
flowchart LR
    P1["Phase 01<br/>HTML5 · CSS3<br/>(day_01 – day_10)"] --> A2["Assignment 2<br/>ES6+ Arrays &amp; HOFs"]
    A2 --> A3["Assignment 3<br/>DOM Events &amp; Validation"]
    A3 --> A4["Assignment 4 &amp; 5<br/>Promises &amp; Async/Await"]
    A4 --> A6["Assignment 6<br/>Fetch REST CRUD"]
    A6 --> N1["NodeAssignment<br/>fs &amp; path Modules"]
    N1 --> R1["React Assignments 1 &amp; 2<br/>Props · useState · Axios"]
```

<details>
<summary><strong>Key APIs, Patterns &amp; Concepts Practiced</strong></summary>

- **JavaScript &amp; DOM**: Higher-order functions (`map`, `filter`, `reduce`), object destructuring, form validation with `preventDefault()`, and error feedback (`Assignment-2`, `Assignment-3`).
- **Asynchronous Workflows**: `Promise` resolve/reject state chains (`Assignment-4`), `async` / `await` delayed evaluation (`Assignment-5`), and REST CRUD (`GET`, `POST`, `PUT`, `DELETE`) with `fetch()` against `fakestoreapi.com` (`Assignment-6`).
- **Node.js Core Runtime**: Asynchronous `fs.readFile` and path metadata inspection via `path.join`, `basename`, `dirname`, and `extname` (`NodeAssignment/app.js`).
- **React Component Architecture**: Stateful lists with `useState`, reusable `StudentCard` props (`React_Assignment1`), and Axios HTTP CRUD state banners (`React_Assignment2` with `jsonplaceholder.typicode.com`).

</details>

---

## Repository Modules

| Module | Path | Focus Areas |
| :--- | :--- | :--- |
| **Phase 01 — HTML, CSS &amp; JS** | [`phase_01_htmlcssjs/`](./phase_01_htmlcssjs) | Daily HTML5 layout exercises (`day_01/basic.html`, `2nd.html`, `practice.html`) and structured daily practice folders (`day_01` – `day_10`) |
| **Practical Assignments** | [`Assignments/`](./Assignments) | Eight graded labs spanning JavaScript ES6+, DOM validation, Promises, `async`/`await`, Fetch CRUD, Node.js `fs`/`path`, and React + Axios |
| **Verification Suite** | [`tests/verify_repo.js`](./tests/verify_repo.js) | Automated file integrity &amp; `NodeAssignment` execution check wired into [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) |

---

## Assignments Index

| # | Folder | Topic &amp; Key Concepts | Core Files |
| :-: | :--- | :--- | :--- |
| **02** | [`Assignment-2/`](./Assignments/Assignment-2) | **Student Management System** — Array methods (`map`, `filter`, `reduce`), nested objects, console workflows | `assign.html`, `assignment.js` |
| **03** | [`Assignment-3/`](./Assignments/Assignment-3) | **Student Feedback Form** — DOM selection, event listeners, real-time validation, error states | `index.html`, `style.css`, `script.js` |
| **04** | [`Assignment-4/`](./Assignments/Assignment-4) | **Online Movie Ticket Booking** — JavaScript `Promise` chaining, resolve/reject state handling | `index.html` |
| **05** | [`Assignment-5/`](./Assignments/Assignment-5) | **Online Exam Result System** — `async` / `await` evaluation flows with clean error handling | `index.html` |
| **06** | [`Assignment-6/`](./Assignments/Assignment-6) | **Product Management System** — REST CRUD (`GET`, `POST`, `PUT`, `DELETE`) via `fetch()` (`fakestoreapi.com`) | `index.html`, `script.js` |
| **07** | [`NodeAssignment/`](./Assignments/NodeAssignment) | **Node.js File System Reader** — Built-in `fs.readFile` &amp; `path` metadata inspection | `app.js`, `data/student.txt` |
| **08** | [`React_Assignment1/`](./Assignments/React_Assignment1) | **Student Directory App** — React `useState` hook, reusable `StudentCard` props, dynamic rendering | `App.jsx`, `StudentCard.jsx`, `main.jsx` |
| **09** | [`React_Assignment2/`](./Assignments/React_Assignment2) | **Axios Products Dashboard** — React state paired with Axios HTTP requests (`jsonplaceholder.typicode.com`) | `App.jsx`, `App.css`, `main.jsx` |
| **10** | [`Portfolio/`](./Assignments/Portfolio) | **Developer &amp; AI/ML Portfolio** — React 19 + Vite SPA with Motion animations, interactive snapshots, &amp; dual-email contact form | `src/App.jsx`, `src/components/`, `package.json` |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Markup &amp; Styling** | HTML5, CSS3, Responsive Containers &amp; Forms |
| **Client Scripting** | JavaScript (ES6+), DOM APIs, Promises, `async`/`await`, Fetch API |
| **Runtime &amp; Components** | Node.js Core (`fs`, `path`), React (`useState`, Reusable Props), Vite, Axios |
| **Quality &amp; Automation** | Node Assertion Suite (`tests/verify_repo.js`), GitHub Actions CI |

---

## Directory Structure

```text
MERN_G06/
├── .github/workflows/
│   └── ci.yml                   # Automated JS syntax & verification CI checks
├── docs/
│   ├── mern-g06-banner.svg      # Vector repository hero banner
│   └── mern-g06-showcase.svg    # Four-stage curriculum roadmap graphic
├── phase_01_htmlcssjs/
│   ├── day_01/                  # HTML5 starter pages & CSS practice
│   └── day_02/ .. day_10/       # Progressive lab folders
├── Assignments/
│   ├── README.md                # Assignments overview table
│   ├── Assignment-2/            # JS Arrays & Student Management
│   ├── Assignment-3/            # DOM Validation Feedback Form
│   ├── Assignment-4/            # Promises — Ticket Booking
│   ├── Assignment-5/            # Async/Await — Exam Result System
│   ├── Assignment-6/            # Fetch API — Product CRUD
│   ├── NodeAssignment/          # Node.js fs & path File Reader
│   ├── Portfolio/               # React 19 + Vite + Motion Personal Portfolio
│   ├── React_Assignment1/       # React useState & Component Props
│   └── React_Assignment2/       # React + Axios REST Integration
├── tests/
│   └── verify_repo.js           # Automated structure & runtime test runner
├── package.json
├── .gitignore
└── README.md
```

---

## Getting Started

### 1. Verify Repository Integrity &amp; Node.js Lab

```bash
npm run verify
# Or directly run the Node.js fs/path lab:
npm run demo:node
```

### 2. HTML / CSS / JavaScript Labs (`phase_01` &amp; `Assignment-2` – `Assignment-6`)

Open any `.html` file inside your browser (or launch via VS Code **Live Server**). For console-based exercises (`Assignment-2`), inspect DevTools (`F12`).

### 3. React Assignments (`React_Assignment1` &amp; `React_Assignment2`)

Place the assignment files (`App.jsx`, `main.jsx`, `App.css`, `index.css`, and `StudentCard.jsx` for Assignment 1) inside a Vite React project's `src/` directory:

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm install axios   # Needed for React_Assignment2
npm run dev
```

### 4. Personal Portfolio App (`Assignments/Portfolio`)

```bash
cd Assignments/Portfolio
npm install
npm run dev
# Opens on http://localhost:5500
```

---

<p align="center">
  Maintained by <a href="https://github.com/kunwar2021"><strong>kunwar2021</strong></a> &bull; Full-Stack Web Engineering Coursework
</p>