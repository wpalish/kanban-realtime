# kanban-realtime

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![Socket.io](https://img.shields.io/badge/Socket.io-4-green) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

Real-time Kanban board with WebSocket collaboration. Multiple users can drag and drop tasks simultaneously.

## Features
- 🎯 Drag-and-drop task management (dnd-kit)
- ⚡ Real-time sync via Socket.io — all users see changes instantly
- 👥 Multi-user presence indicators
- 🏷️ Task labels, priorities, assignees
- 📊 Board analytics (velocity, completion rate)

## Tech Stack
- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, @dnd-kit
- **Backend**: Node.js, Socket.io, Prisma ORM
- **DB**: PostgreSQL

## Setup
```bash
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev
```
