# Build Specification: Elegance Command Centre

## 1. Project Overview
**Elegance** is a premium, minimalist Personal AI Command Centre designed for a high-performing woman balancing multiple roles: nurse/aesthetic practitioner, business owner (clinic, mentorship, digital products), mother, and yoga/meditation teacher.

The goal is to provide a "Quiet Room" for her digital life—reducing overwhelm through clarity, restraint, and intentional design.

## 2. Design Philosophy & Visual Identity
*   **Mood:** Calm, professional, human, and quietly powerful.
*   **Typography:** 
    *   **Sans-Serif (Body/UI):** `Plus Jakarta Sans` (Modern Tahoma-vibe). Clean, highly legible, geometric.
    *   **Serif (Headings):** `Instrument Serif`. Refined, elegant, and confident.
*   **Color Palette:**
    *   `Main BG:` #FDFDFD (Warm White)
    *   `Accent Sage:` #8BA895 (Nourishing Green)
    *   `Accent Beige:` #F5F2ED (Soft Neutral)
    *   `Accent Blush:` #F9EBEC (Gentle Warmth)
    *   `Text Primary:` #121212 (Deep Charcoal, not pure black)
*   **Layout Principles:**
    *   **Glassmorphism:** Use `glass-card` (white/70 backdrop-blur) for depth.
    *   **White Space:** Generous padding (10-16 units) to provide "visual breathing room."
    *   **Hierarchy:** Clear separation of concerns with minimal visible options at once.

## 3. Core Sections & Functionality

### CEO Dash (Main Control Panel)
*   **Daily Flow:** Focus on the "Essential Three" tasks.
*   **Focus for the Week:** Strategic intentions.
*   **Energy Pulse:** A visual vitality tracker (circular progress) with AI-driven wellness recommendations.
*   **Quick Links:** Effortless navigation to critical business tools.

### Focus Zone (Deep Work Sanctuary)
*   **Pomodoro Timer:** Minimalist 25:00 timer.
*   **Current Focus:** Large, clear display of the active task.
*   **Lists:** Quick Wins (low energy), Distraction List (parking lot), and Stop Doing List (energy leaks).

### Thinking Space (The Quiet Room)
*   **Reflection Prompts:** Daily inquiries for mental clarity.
*   **Decision Support:** Frameworks for weighing complex business/personal choices.
*   **Idea Parking Lot:** A place to "seed" future projects without cluttering the present.

### Money Dash (Financial HQ)
*   **Targets vs. Actuals:** Clear tracking of monthly goals.
*   **Revenue Streams:** Visual breakdown of the three core businesses (Clinic, Mentorship, Digital).
*   **Pipeline:** Projected bookings and upcoming revenue.

### Business HQs (The Skin Nurse, Mentorship, MumaLouLou)
*   **Structure:** Each HQ follows a consistent "Systems & Insights" layout.
*   **Modules:** Content Engines, Sales Funnels, Client/Audience Insights, and Consultation Logs.

## 4. Technical Stack
*   **Frontend:** React 19 + TypeScript.
*   **Styling:** Tailwind CSS 4 (using `@theme` variables).
*   **Animations:** `motion` (Motion for React) for fluid, high-end transitions.
*   **Icons:** `lucide-react` (strokeWidth: 1.5 - 2.5).

## 5. Implementation Notes for AI
1.  **State Management:** Currently uses local React state for section switching. For a full build, consider a more robust state for persistence (e.g., habits, tasks).
2.  **Transitions:** Every section change MUST be wrapped in `AnimatePresence` with a subtle Y-axis slide and fade.
3.  **Interactions:** Hover states should be soft (subtle background shifts or scale transforms), never jarring.
4.  **Persona Alignment:** Always ask: "Does this element reduce cognitive load or add to it?" If it adds noise, remove it.

## 6. Key Files
*   `/src/App.tsx`: Main application logic and layout.
*   `/src/index.css`: Theme configuration and global styles.
*   `/metadata.json`: App identity.
