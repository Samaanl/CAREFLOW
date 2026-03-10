# CareFlow — Integrated Hospital Management System

## PROJECT WORK SCHEDULE & LOG

---

|                   |                                                         |
| ----------------- | ------------------------------------------------------- |
| **Course**        | Web Development Lab (MCA — Semester 2)                  |
| **Project Title** | CareFlow — Integrated Hospital Management System        |
| **Team Members**  | 1. Samaa (Lead Developer / Backend-Logic & Integration) |
|                   | 2. [Partner Name] (UI/UX Design & Frontend Components)  |
| **Duration**      | 1 Week (4 March 2026 — 10 March 2026)                   |
| **Tech Stack**    | React.js, Tailwind CSS, Vite, JavaScript (ES6+)         |

---

## Day-Wise Work Breakdown

### Day 1 — Wednesday, 4 March 2026

**Project Planning & Requirement Analysis**

|                   |                                                                                                                                                                        |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Work Done**     | Identified 3 role-based views: Receptionist, Patient Portal, Physician Workspace. Chose React + Tailwind CSS + Vite as tech stack. Drafted wireframes for all 3 views. |
| **Samaa**         | Created project repository & initial folder structure.                                                                                                                 |
| **[Partner]**     | Researched UI references for hospital management apps.                                                                                                                 |
| **Communication** | Met in-person after class (4:00 PM – 5:30 PM)                                                                                                                          |

---

### Day 2 — Thursday, 5 March 2026

**Project Setup & Dummy Data Creation**

|                   |                                                                                                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Work Done**     | Initialized project with Vite (React template). Configured Tailwind CSS with custom color theme. Created realistic dummy data — 8 patients, 6 doctors, departments, appointments, queue entries. |
| **Samaa**         | Set up Vite + React project, installed Tailwind CSS, configured postcss & tailwind.config. Created `data.js` with all dummy patient/doctor data.                                                 |
| **[Partner]**     | Designed the color palette (soft blues, clean whites, status colors). Finalized font choice (Inter from Google Fonts).                                                                           |
| **Communication** | WhatsApp call (7:00 PM – 7:45 PM)                                                                                                                                                                |

---

### Day 3 — Friday, 6 March 2026

**Navigation Bar & App Shell**

|                   |                                                                                                                                                                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Work Done**     | Built responsive top navigation with role switching (Receptionist / Patient / Physician). Implemented mobile-responsive hamburger menu. Set up shared state (patients, queue, appointments) lifted to App component. |
| **Samaa**         | Built `App.jsx` with shared state management (useState for patients, queue, appointments). Implemented mobile hamburger menu.                                                                                        |
| **[Partner]**     | Styled the navigation bar, logo section, designed active/hover states for nav buttons.                                                                                                                               |
| **Communication** | WhatsApp messages exchanged throughout the day. Shared screenshots at 9:00 PM to review.                                                                                                                             |

---

### Day 4 — Saturday, 7 March 2026

**Receptionist Dashboard (Desktop-Optimized)**

|                   |                                                                                                                                                                                                                        |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Work Done**     | Live Queue display with token numbers. Differentiated Walk-in vs Scheduled patients. Quick Patient Lookup (search by name/ID/phone). New Patient Registration form (auto adds to queue). Status badges and stat cards. |
| **Samaa**         | Built patient registration form with validation, auto-add-to-queue logic, search/filter functionality.                                                                                                                 |
| **[Partner]**     | Designed the Live Queue table layout, stat cards (In Queue, Walk-ins, Scheduled, Completed), mobile card view for queue items.                                                                                         |
| **Communication** | Video call (11:00 AM – 12:30 PM). Worked together on the full dashboard layout.                                                                                                                                        |

---

### Day 5 — Sunday, 8 March 2026

**Patient Portal (Mobile-Friendly)**

|                   |                                                                                                                                                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Work Done**     | Interactive calendar grid for date selection. Available vs Unavailable time-slot picker. Doctor selection grid. Upcoming Appointments tab. Visit History tab with prescription details. Appointment booking with confirmation. |
| **Samaa**         | Built the calendar component with month navigation, date selection, past-date/Sunday disabling. Implemented booking logic & appointment state updates.                                                                         |
| **[Partner]**     | Designed the tabbed interface (Upcoming / History / Book), styled appointment cards, time-slot buttons (available/full/selected states), visit history cards with prescription & notes display.                                |
| **Communication** | WhatsApp call (5:00 PM – 6:00 PM)                                                                                                                                                                                              |

---

### Day 6 — Monday, 9 March 2026

**Physician Workspace (Tablet/Desktop)**

|                   |                                                                                                                                                                                                                                                                       |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Work Done**     | Doctor's daily queue (Active/Waiting/Done). Daily schedule from appointments. Patient medical history timeline view. Current Consultation panel with clinical notes. "Complete Consultation" button — advances queue. Patient info chips (age, gender, blood, phone). |
| **Samaa**         | Implemented "Complete Consultation" logic — marks patient as done, auto-promotes next waiting patient to active. Built clinical notes & patient history timeline.                                                                                                     |
| **[Partner]**     | Styled the consultation panel, patient info chips, timeline dots & layout, queue sidebar.                                                                                                                                                                             |
| **Communication** | Met in-person after class (3:30 PM – 5:00 PM) for final integration.                                                                                                                                                                                                  |

---

### Day 7 — Tuesday, 10 March 2026

**Final Polish & Icon Replacement**

|                   |                                                                                                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Work Done**     | Replaced all emojis with clean SVG icons. Created reusable `Icons.jsx` component. Cross-browser & responsive testing. Prepared project for submission. Final build verification (0 errors). |
| **Samaa**         | Replaced all emoji icons with proper SVG icon components (`Icons.jsx`). Final build verification.                                                                                           |
| **[Partner]**     | Final UI review, checked responsive layout on mobile & desktop, tested all interactive flows.                                                                                               |
| **Communication** | WhatsApp call (8:00 AM – 8:30 AM). Final check before submission.                                                                                                                           |
| **Both**          | Prepared this project schedule document.                                                                                                                                                    |

---

## Features Summary

### 1. Receptionist Dashboard (Desktop-Optimized)

- Live Queue Management with token numbers
- Walk-in vs Scheduled patient differentiation
- Quick Patient Lookup (search by name, ID, phone)
- New Patient Registration form with auto-queue addition
- Real-time stat cards (In Queue, Walk-ins, Scheduled, Completed)

### 2. Patient Portal (Mobile-Friendly)

- Touch-friendly calendar grid with month navigation
- Available vs Full time-slot display
- Doctor selection with department info
- Upcoming Appointments dashboard
- Visit History with diagnosis, prescriptions & clinical notes
- One-tap appointment booking with confirmation

### 3. Physician Workspace (Tablet/Desktop)

- Doctor-specific daily queue (Active → Waiting → Done)
- Today's appointment schedule
- Current Consultation panel with clinical notes text area
- "Complete Consultation" button — advances queue automatically
- Chronological patient medical history timeline
- Patient info at a glance (age, gender, blood group, phone)

---

## Tech Details

|                |                                                    |
| -------------- | -------------------------------------------------- |
| **Framework**  | React 18 (with Hooks — useState, useMemo)          |
| **Styling**    | Tailwind CSS 3.4 (utility-first, fully responsive) |
| **Build Tool** | Vite 6                                             |
| **Icons**      | Custom SVG components (no external icon library)   |
| **Data**       | Local state with realistic dummy data (no backend) |
| **Font**       | Inter (Google Fonts)                               |
| **Responsive** | Desktop, Tablet, and Mobile layouts                |

---

## Project File Structure

| File                                                    | Purpose                              |
| ------------------------------------------------------- | ------------------------------------ |
| `src/App.jsx`                                           | Main app + navigation + shared state |
| `src/main.jsx`                                          | Entry point                          |
| `src/index.css`                                         | Tailwind directives + custom styles  |
| `src/data.js`                                           | All dummy data                       |
| `src/components/ReceptionistDashboard.jsx`              | Receptionist view                    |
| `src/components/PatientPortal.jsx`                      | Patient view                         |
| `src/components/PhysicianWorkspace.jsx`                 | Physician view                       |
| `src/components/Icons.jsx`                              | Reusable SVG icon components         |
| `vite.config.js, tailwind.config.js, postcss.config.js` | Configuration files                  |

---

## Signatures

|                    | Signature                      | Date       |
| ------------------ | ------------------------------ | ---------- |
| **Samaa**          | ************\_\_\_************ | 10/03/2026 |
| **[Partner Name]** | ************\_\_\_************ | 10/03/2026 |
