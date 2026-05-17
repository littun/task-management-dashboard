# TaskFlow - Task Management Dashboard

TaskFlow is a highly polished, responsive task management application built with React and TypeScript. It features a stunning glassmorphism design, dark/light mode support, and drag-and-drop capabilities.

## Features

- **Task Creation & Editing**: Quickly create and modify tasks with title, description, priority, and due dates using an inline form or modal.
- **Task Views**: Switch between a spacious Card View and a compact List View to suit your workflow.
- **Drag & Drop**: Easily reorder your tasks using the drag handle on each task.
- **Status Tracking**: Mark tasks as complete/incomplete with clear visual cues (strikethrough, opacity changes).
- **Advanced Filtering**: Search by task title/description and filter by priority and status.
- **Data Persistence**: All your tasks and preferences are saved locally in your browser so you never lose your work.
- **Premium Design**: Built from scratch using raw CSS featuring glassmorphism, dynamic micro-interactions, smooth animations, and theming (dark/light mode).
- **Responsive**: Fully optimized for mobile, tablet, and desktop viewports.

## Tech Stack

- React 18
- TypeScript
- Vite
- lucide-react (Icons)
- date-fns (Date formatting)
- @hello-pangea/dnd (Drag and drop)
- Vanilla CSS (for maximum control and optimized styling)

## Setup Instructions

1. Clone the repository to your local machine.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

## Build for Production

To create a production-ready bundle:

```bash
npm run build
```

The optimized files will be generated in the `dist` folder.

## Design Decisions

- **Glassmorphism Aesthetic**: We opted for a translucent "glass" UI to give the app a premium, modern feel. This also elegantly supports the background transitioning seamlessly between light and dark modes.
- **Vanilla CSS**: We intentionally bypassed utility-first frameworks like Tailwind to fully control CSS custom properties, grid layouts, and advanced animations natively, prioritizing a deep understanding of standard CSS patterns.
- **State Management**: React's built-in hooks (`useState`, `useEffect`) and custom hooks (`useTasks`, `useTheme`) were used instead of Redux or Zustand. For a dashboard of this complexity, contextual/local state combined with LocalStorage is more than sufficient and keeps the app lightweight.
- **Drag-and-Drop library**: We chose `@hello-pangea/dnd` as it's a modern, maintained fork of `react-beautiful-dnd`, providing excellent accessibility and reliable touch device support.
- **TypeScript**: Used extensively to define specific interfaces (`Task`, `FilterOptions`, etc.) to guarantee robustness throughout component interactions.

## Screenshots

*(Screenshots of the light/dark modes and drag-and-drop feature would be placed here)*

## Deployment

You can deploy this static site to:

- **Vercel**: Run `npm run build` then `vercel --prod` or connect the repository on the Vercel dashboard.
- **Netlify**: Drag the `dist` folder onto Netlify Drop, or connect the repo and set the build command `npm run build` and publish directory `dist`.
- **GitHub Pages**: Push the `dist` folder to the `gh-pages` branch (e.g., using `npm run build && npx gh-pages -d dist`).

After deployment, replace the placeholder below with your live URL:

🔗 **Live URL:** [https://dist-tawny-six-28.vercel.app](https://dist-tawny-six-28.vercel.app)


---
*Built with ❤️ for better productivity.*
