# BuilderAI

An AI-powered full-stack website builder SaaS built with the **MERN stack**, featuring prompt-driven project generation, live sandbox previews, code exploration, full-page preview, and project publishing.

## Live Links

- **Frontend (Vercel):** [https://builder-ai-one-omega.vercel.app](https://builder-ai-one-omega.vercel.app)
- **Backend API (Render):** [https://builder-ai-5bzn.onrender.com](https://builder-ai-5bzn.onrender.com)

## Key Features

- **AI Project & Component Generation:** Generate multi-file web projects from prompts and iterate via chat-based revisions.
- **Interactive Builder Workspace:** Switch between **Chat** and **Files**, inspect or edit generated files, and view real-time sandbox previews.
- **Full-Page Preview & Publishing:** Open standalone project previews (`/preview/:id`) and publish projects (`/publish/:id`).
- **Authentication & Session Persistence:** JWT-based cookie authentication (`SameSite=None; Secure` for cross-origin production) with session restoration across page reloads.
- **Project Export:** Download project files as a ZIP archive.

## Tech Stack

- **Frontend:** React, React Router, Tailwind CSS, Sandpack
- **Backend:** Node.js, Express.js, JWT, Cookie-based Auth
- **Database:** MongoDB, Mongoose
- **Deployment:** Vercel (Client), Render (Server)

## Project Structure

```text
Builder_ai/
├── client/   # React frontend (Builder, Preview, Publish, Auth)
└── server/   # Express API, Auth, AI generation & project routes
