# Todo App

A lightweight task management application built with React. Users can add tasks, edit existing entries, and delete tasks, with task data persisted in browser local storage.

## Features

- Create tasks from a text input.
- Display the current task list.
- Edit an existing task by loading its text back into the input.
- Delete individual tasks.
- Persist tasks in `localStorage` so they remain after a page refresh.
- Use React state and effects to keep the interface and stored task data synchronized.

## Tech Stack

- React
- JavaScript
- Vite
- Browser `localStorage`

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone https://github.com/mdk4if/Todo-React.git
cd Todo-React
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

## Data Storage

Tasks are stored locally in the browser under the `tasks` key. Data is browser-specific and is not synchronized between devices.

## Repository

[github.com/mdk4if/Todo-React](https://github.com/mdk4if/Todo-React)
