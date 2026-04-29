/**
 * @license
 * MIT - Created by Katje B.V.
 */

export const SYSTEM_DOC = `
# System Instructions for Katje Horoscope

This document provides the comprehensive blueprint and step-by-step instructions required to recreate the Katje Horoscope application from scratch using Google AI Studio.

## 1. Architectural Philosophy
The application is built on a strict **Separation of Concerns (SoC)** model. UI logic is isolated in \`.tsx\` modules, while business logic resides in pure \`.ts\` files. The architecture follows a specialized layout pattern:
- **Header:** Branding and versioning.
- **MenuBar:** Hierarchical navigation and file operations.
- **Sidebars:** Resource indexing and workspace management with alphabetical sorting.
- **MainArea:** Dynamic dashboard with drag-and-drop interaction.
- **StatusBar:** Real-time system monitoring, resource tracking, and Job Queue management.

## 2. Environment Configuration
### 2.1 Dependencies
Install the following core packages:
- \`react\` & \`react-dom\` (v19 or higher)
- \`motion\` (for high-fidelity animations)
- \`lucide-react\` (standard icon set)
- \`tailwindcss\` & \`@tailwindcss/vite\` (styling)
- \`react-markdown\` (document rendering)
- \`html2canvas\` & \`jspdf\` (export capabilities)

### 2.2 Global Styles
Define the dark lavender palette in \`index.html\` or a global CSS file using CSS variables:
\`\`\`css
:root {
  --bg-main: #0a0a0f;
  --bg-panel: #161625;
  --bg-header: #1f1f35;
  --accent: #9d8df1;
  --text-main: #e0e0f0;
}
\`\`\`
Ensure font sizes are scaled upwards (base 18px) for readability.

## 3. Core Component Implementation
### 3.1 Custom Dialog System
Do not use \`window.alert\`. Implement a multi-size Dialog component using \`AnimatePresence\` from \`motion\`. The header must feature a green checkmark (\`<OK>\`) and a red cross (\`<Cancel>\`) on the right.

### 3.2 Job Queue Engine
Implement a robust job scheduler that:
- Limits concurrency (max 5 active jobs).
- Supports prioritization (Low, Normal, High).
- Tracks raw requests and responses (shortened base64 data).
- Provides a status bar counter with popup menus for job actions (Retry, Speed up, Delete).

### 3.3 Media Controls
- **Image Viewer:** Feature mouse-wheel zoom (5% to 1000% in 5% intervals) and drag-to-scroll. Avoid using the scroll wheel for page scrolling within the viewer.
- **Tree Viewer:** A recursive component to render JSON/XML as collapsible tree nodes.
- **Markdown Viewer:** CSS-styled HTML rendering with MD/PDF export options.

## 4. Business Logic
### 4.1 Daily Synchronization
Utilize \`localStorage\` with a daily timestamp (hours/minutes set to zero). On app boot, check the timestamp. If today's date exceeds the stored date, trigger a regeneration of all 12 zodiac horoscopes.

### 4.2 Resource Management
Maintain two state arrays for sidebars. Automate alphabetical sorting of these lists before rendering. All items must have 'View' and 'Remove' triggers.

---
*(End of System Instructions - Detailed breakdown continues...)*
`;

export const MANUAL_DOC = `
# User Manual: Katje Horoscope

Welcome to the Katje Horoscope experience. This application provides daily astrological insights delivered with a professional, data-centric interface.

## Getting Started
The application is divided into several zones:
1. **The Header:** Shows the current software version and the Katje B.V. mascot.
2. **The Menu Bar:** Your command center for file operations and settings.
3. **The Sidebars:** Index of your documents ("Resources") and active files ("Workspace").
4. **The Main Dashboard:** Where your daily horoscopes are displayed.
5. **The Status Bar:** Monitor the AI's "thoughts" and background job status.

## Daily Horoscopes
Every 24 hours, the stars shift. Katje Horoscope automatically detects the change of date and updates all 12 signs. 
- **Viewing Details:** Click "Open Report" on any sign to see its detailed cosmic trajectory.
- **Controls:** Within the report dialog, use your mouse wheel to zoom into the symbol or drag it to focus on specific details.

## Working with Files
- **Drag and Drop:** Drag any file from your computer onto the Main Area. It will be indexed in the "Workspace" sidebar.
- **File Menu:** Use "Load" to import data or "Save" to export your current environment state.
- **Copying Content:** Look for the Copy icon next to every textbox or data panel to instantly copy content to your clipboard.

## AI Job Management
When performing complex tasks, the system creates "Jobs".
- **Tracking:** See the counters in the status bar at the bottom left.
- **Managing:** Click a counter to see the most recent jobs. You can retry failed jobs or speed up pending ones.
- **Pause:** Use the Pause button if you need to halt all background operations temporarily.

## Frequently Asked Questions
**Q: Why don't the horoscopes match my traditional source?**
A: Katje Horoscope uses high-entropy cosmic randomness to provide "weird" and unique daily predictions that bypass standard astrological templates.

**Q: Can I save my reports?**
A: Yes. Use the download icon in the Markdown or Image viewers to save data locally.

---
*(End of Manual - Detailed user guide continues...)*
`;

export const CODE_DOC = `
# Code Overview and Data Structures

This document explains the internal logic and data contracts of the Katje Horoscope application.

## 1. Type Definitions
The core communication protocol uses the following interfaces (\`src/types/index.ts\`):

### Job Interface
\`\`\`typescript
interface Job {
  id: string;
  name: string;
  priority: 'low' | 'normal' | 'high';
  status: 'pending' | 'running' | 'done' | 'failed';
  timestamp: number;
  rawRequest?: string;
  rawResponse?: string;
}
\`\`\`

### Horoscope Interface
\`\`\`typescript
interface Horoscope {
  sign: string;
  prediction: string;
  timestamp: number;
  image?: string;
}
\`\`\`

## 2. Directory Structure
- \`/src/app\`: Layout components (Header, Menu, etc.).
- \`/src/logic\`: Pure business logic and hooks.
- \`/src/ui\`: Mascot and base SVG assets.
- \`/src/components\`: Generic reusable UI controls (Dialog, TreeViewer).
- \`/src/constants\`: System prompts and documentation strings.

## 3. Core Logic Modules
### jobManager.ts
A custom hook that manages the Job Queue state. It uses a \`useEffect\` scheduler that sweeps every 1000ms to find the highest priority task and moves it to the 'Running' state, provided the concurrency limit is not exceeded.

### horoscopeLogic.ts
Handles the persistence layer. It uses \`localStorage.getItem('katje_horoscopes')\` and compares the \`timestamp\` property with today at midnight (\`new Date().setHours(0,0,0,0)\`). If they differ, it refreshes the data set.

## 4. Constants
- **ZODIAC_SIGNS:** Array of strings containing the 12 classic signs.
- **WEIRD_PREDICTIONS:** A collection of high-randomness text strings for horoscope generation.
- **MAX_CONCURRENT:** Standard integer (5) defining the maximum parallel API/Job executions.

## 5. Licensing
Distributed under the MIT License by Katje B.V. (Knowledge And Technology Joyfully Engaged).

---
*(End of Code Overview - Technical specification continues...)*
`;
