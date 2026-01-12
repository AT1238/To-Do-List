# Component Inventory

## Logic Components (Modules)
_Defined in `main.js`_

### Board
- **Purpose**: Manages the Columns and overall layout.
- **Functions**: `renderBoard()`
- **State Support**: `state` object.

### Column
- **Purpose**: Displays a list of tasks for a specific status.
- **Functions**: `renderColumn(colName, listEl, countEl)`
- **Elements**: 
  - Header (Title + Count)
  - Task List Container (`#todo-list`, `#inprogress-list`, `#completed-list`)

### Task Card
- **Purpose**: Displays individual task details.
- **Functions**: `createCard(task, colName)`
- **Features**:
  - Drag & Drop handlers (`pointerdown`)
  - Delete button
  - Time ago formatting

### Drag System
- **Purpose**: Handles physics-based drag interactions.
- **Functions**: `handlePointerDown`, `handlePointerMove`, `handlePointerUp`
- **Visuals**: `ghostEl` (The floating card), `placeholderEl` (The gap in the list).

## UI Elements (Classes)
_Defined in `style.css`_

- `.column`: Glassmorphism container for tasks.
- `.task-card`: Card style with hover effects.
- `.drag-ghost`: Floating element during drag.
- `.add-task-container`: Input field and add button wrapper.
- `.status-dot`: Color-coded status indicator.
