# Data Models & Schema

## Overview
The application uses a client-side data model persisted in the browser's `localStorage`.

## Schema Definitions

### Task Entity
Represents a single item on the Kanban board.

```typescript
interface Task {
  id: string;        // Unique identifier (Timestamp-based)
  content: string;   // The text content of the task
  createdAt: string; // ISO 8601 Date String
}
```

### Application State
The global state object managing all columns.

```typescript
interface AppState {
  todo: Task[];
  inProgress: Task[];
  completed: Task[];
}
```

## Persistence
- **Storage Mechanism**: `localStorage`
- **Key**: `kanban-board-state`
- **Strategy**: 
  - State is loaded on application init.
  - State is saved to storage after every modification (add, delete, move).
