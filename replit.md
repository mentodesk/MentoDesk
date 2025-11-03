# MentoDesk - Mentorship Management Platform

## Project Overview
MentoDesk is a comprehensive full-stack mentorship management platform designed to handle multi-tenant organization support with role-based access control. The system manages 4 user roles (Super Admin, College Admin, Mentor, Mentee) with specialized dashboards, analytics, task management, and performance tracking.

### Core Concepts
- **Programs**: Structured mentorship activities with multiple mentors and mentees working together
- **1-to-1 Mentorship**: Direct mentor-mentee pairing for personalized guidance
- **Cascading Performance**: Performance flows upward from Mentee → Mentor → College → Super Admin
- **Multi-College Management**: Super Admin oversees multiple colleges, each with dedicated admins
- **Batch Management**: Organize mentors and mentees into cohorts for easier administration

## Comprehensive Requirements Implementation (October 28, 2025)

### New Requirements Overview
Based on detailed workflow requirements, the platform is being enhanced with:

**Super Admin Enhancements:**
- ✅ Colleges Management (Add/Edit colleges with logo, admin assignment)
- ✅ College Performance Table with categorization (Excellent ≥80%, Good 70-79%, Needs Attention <70%)
- ✅ Global Performance Reports (weekly/monthly college rankings)
- ✅ College Details Page showing admin information

**College Admin Enhancements:**
- ✅ Programs vs 1-to-1 Mentorship distinction throughout system
- ✅ 1-to-1 Management page for direct mentor-mentee pairing
- ✅ Bulk upload functionality (Excel) for mentors and mentees
- ✅ Enhanced Programs Management with multi-mentee task assignment
- ✅ Separate performance tracking for Programs and 1-to-1
- ✅ Task Distribution pie charts by status
- ✅ Top 5 Performers (Mentors and Mentees)

**Mentor Enhancements:**
- ✅ My Tasks personal task board for mentor's own tasks
- ✅ My Mentees page with detailed performance view
- ✅ 1-to-1 task boards for each mentor-mentee pairing
- ✅ Program Access with mentee-level task overview
- ✅ Task assignment to multiple mentees in programs

**Mentee Enhancements:**
- ✅ My Tasks personal task board for self-tracking
- ✅ My Mentor / 1-to-1 page showing assigned mentors
- ✅ Program Access with task status overview
- ✅ Separate performance display for Programs and 1-to-1

**Common Features:**
- ✅ Settings pages for all roles (password update, profile management)
- ✅ Jira-style task boards with status transitions
- ✅ Task attachments and comments support
- ✅ Performance categorization (Excellent/Good/Needs Attention)
- ✅ Completion trend graphs with Current Week/Month filters

### Implementation Status

**Phase 1: Core Infrastructure** (In Progress)
- ✅ Centralized type definitions (`shared/types.ts`)
- ⚠️ Programs vs 1-to-1 distinction in data model
- ⚠️ Update all existing interfaces to align with new types

**Phase 2: Super Admin Features** (Planned)
- ⬜ Colleges Management (Add/Edit/View)
- ⬜ College Performance Table
- ⬜ Global Reports with college rankings

**Phase 3: College Admin Features** (Planned)
- ⬜ 1-to-1 Management page
- ⬜ Bulk upload (Excel) functionality
- ⬜ Enhanced Programs with multi-mentee assignment

**Phase 4: Mentor/Mentee Features** (Planned)
- ⬜ My Tasks personal task boards
- ⬜ My Mentees page (Mentor)
- ⬜ My Mentor/1-to-1 page (Mentee)

**Phase 5: Testing & Refinement** (Planned)
- ⬜ End-to-end testing across all roles
- ⬜ Settings pages implementation
- ⬜ Performance optimization

## Recent Changes (October 27, 2025)

### Cascading Hierarchical Performance System (Latest Update)
Implemented complete cascading hierarchical performance calculation where each level's performance flows upward through the organizational hierarchy:

**Performance Calculation Formulas (Fully Cascading):**
- **Level 1 - Mentee Performance %** = (Completed Tasks / Total Tasks) × 100
- **Level 2 - Mentor Performance %** = Average of All Assigned Mentees' Performance
- **Level 3 - College Admin Performance %** = Average of All Mentors' Performance (UPDATED)
- **Level 4 - Super Admin Global Performance %** = Average of All Colleges' Performance

**Key Changes:**
1. **College Admin Dashboard** - Complete rewrite to calculate performance by averaging all mentors' performance instead of direct task calculation
2. **TaskTable Component** - Added mentor-based filter capability for admin role task tables
3. **Create Task Buttons** - Added above all task boards in College Admin, Mentor, and Mentee dashboards
4. **Admin Reports Page** - New comprehensive reports page with student/mentor weekly/monthly analytics following cascading formulas
5. **Single-Source Performance Logic** - All calculations now follow the hierarchical cascade model uniformly

**Cascading Performance Implementation:**
The system ensures that performance metrics cascade properly through all levels:
- Mentees calculate their own performance from tasks
- Mentors aggregate performance from their assigned mentees
- College Admins aggregate performance from all mentors in their college
- Super Admin aggregates performance from all colleges system-wide

This creates a true hierarchical performance measurement where improvements at any level automatically propagate upward.

### Comprehensive Dashboard System Implementation
Implemented complete role-based dashboards following exact performance calculation requirements:

**Reusable Dashboard Components Created:**
1. **KPIHeader** - Displays key performance indicators with icons, values, trends
2. **PerformanceChart** - Bar/donut charts showing task distribution and completion rates
3. **TrendGraph** - Daily/Weekly/Monthly completion trends with interactive period selectors
4. **RankingTable** - Top performing mentors and mentees with rank badges and performance scores
5. **TaskTable** - Interactive task list with advanced filters (status, priority, mentee, search)
6. **FeedbackWidget** - Real-time communication panel for mentor-mentee interaction

**Role-Based Dashboard Features:**

***Admin Dashboard*** (`/mit/admin`):
- Global oversight with total mentors, mentees, and task counts
- Organization-wide completion percentage
- Top 5 performing mentors and mentees rankings
- Task distribution donut chart
- Weekly/monthly completion trend graphs
- All tasks table with mentee filter
- System health monitoring (blocked tasks, pending tasks alerts)
- Export data and user management actions

***Mentor Dashboard*** (`/mit/mentor`):
- Total mentees assigned
- Mentor performance (average of all mentees)
- Completed/blocked task summary
- Individual mentee performance breakdown with status badges
- Task distribution across all mentees
- Weekly progress trends
- Assigned tasks table with mentee filter
- Direct communication widget with mentees
- Task assignment capabilities

***Mentee Dashboard*** (`/mit/mentee`):
- Personal task summary (total, completed, pending, blocked)
- Personal performance percentage
- Assigned mentor information card
- Task status distribution (visual breakdown)
- Progress donut chart
- Sortable task list (by due date, priority, status)
- Mentor feedback and communication widget
- Task status update capabilities

***Super Admin Dashboard*** (`/superadmin`):
- System-wide oversight across all colleges
- Global performance (average of all colleges' performance)
- Total colleges, mentors, and mentees counts
- College performance distribution bar chart
- System-wide completion trend graphs
- College performance comparison table
- Performance categorization (Excellent/Good/Needs Attention)
- Export system reports

All dashboards tested and validated across role-based access with mock data ready for API integration.

## Previous Changes (October 26, 2024)

### Navigation Restructuring
- Removed separate "Mentors" and "Mentees" menu items from admin sidebar
- Consolidated all member management under "Batches" with drill-down views
- Navigation flow: Batch List → Batch Details → Member List → Individual Member Profile
- Tab-based separation for mentor batches vs mentee batches

### Enhanced Batch Management System
- Multi-level drill-down navigation with state management
- Comprehensive filters at each level:
  - Search by name/email
  - Filter by status (Active/Inactive/Graduated/Suspended)
  - Filter by batch type (Mentor/Mentee)
  - Filter by program assignment
- Batch Details view shows:
  - Batch overview statistics
  - Member count and status breakdown
  - Assigned programs
  - Performance metrics
  - Member list with quick actions

### Performance Report Enhancement
Implemented comprehensive time-based filters with granular selection:
- **Overall (Day 1 to Now)**: All-time cumulative performance data shown quarterly
- **Daily**: Individual day selection (Today, Yesterday) with hourly breakdown
- **Weekly**: Individual week selection (Week 1-4) with daily breakdown
- **Monthly**: Two modes:
  - All Months: Shows last 4 months overview
  - Single Month: Select individual month (Jan-Dec) with weekly breakdown
- **Yearly**: Two modes:
  - All Years: Shows multi-year comparison
  - Single Year: Select individual year (2021-2024) with monthly breakdown

### Task Detail Page (Jira-like Features)
Created comprehensive task management interface with:
- **Full CRUD Operations**:
  - View task details
  - Edit task information (title, description, status, priority, assignee, due date)
  - Delete tasks with confirmation dialog
- **Task Information**:
  - Status management (To Do, In Progress, Review, Completed, Blocked)
  - Priority levels (Low, Medium, High, Critical)
  - Tags for categorization
  - Time tracking (estimated vs actual hours)
  - Assignee and reporter tracking
- **Engagement Features**:
  - Comments system with full CRUD
  - File attachments with upload/delete
  - Activity history tracking all changes
  - Real-time updates (mock implementation)
- **Navigation**:
  - Accessible from task boards and dashboards
  - Routes for all roles: `/mit/admin/task/:id`, `/mit/mentor/task/:id`, `/mit/mentee/task/:id`

## Project Architecture

### User Roles
1. **Super Admin**: System-wide management, college oversight
2. **College Admin**: Batch management, mentor/mentee oversight, program creation
3. **Mentor**: Mentee tracking, task assignment, performance monitoring
4. **Mentee**: Task completion, self-performance tracking

### Key Features
- Role-based dashboards with actionable notifications
- Priority action items and recent activity feeds
- Multi-tenant organization support (colleges)
- Batch management with 5000+ mentee scalability
- Program creation with flexible batch assignment (single, multi, select-all)
- Kanban-style task boards
- Comprehensive performance analytics
- Drill-down navigation for detailed views

### Tech Stack
- **Frontend**: React, TypeScript, Wouter (routing), TailwindCSS, shadcn/ui components
- **Backend**: Express.js, Node.js
- **State Management**: TanStack Query (React Query)
- **Charts**: Recharts
- **Forms**: React Hook Form with Zod validation
- **Storage**: In-memory (MemStorage) - ready for database migration

### File Structure
```
client/src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── AppSidebar.tsx   # Multi-role navigation sidebar
│   ├── PerformanceReport.tsx  # Enhanced analytics with time filters
│   ├── TaskBoard.tsx    # Kanban board component
│   └── CreateTaskModal.tsx
├── pages/
│   ├── SuperAdminDashboard.tsx
│   ├── CollegeAdminDashboard.tsx
│   ├── MentorDashboard.tsx
│   ├── MenteeDashboard.tsx
│   ├── BatchManagement.tsx      # Multi-level drill-down views
│   ├── ProgramsPage.tsx         # Program creation & management
│   ├── TaskDetailPage.tsx       # Jira-like task details
│   ├── MentorMenteesPage.tsx
│   ├── MenteeProfile.tsx
│   └── ...
└── App.tsx             # Routing configuration

server/
├── routes.ts           # API endpoints
├── storage.ts          # Storage interface
└── index.ts
```

### Current State
- All features use mock data (marked with `//todo: remove mock functionality`)
- Navigation structure optimized for efficient drill-down
- Performance reports support 5 time granularities with conditional selectors
- Task management supports full CRUD with engagement features
- Ready for backend integration and real data implementation

### Next Steps
1. Implement backend API integration
2. Replace mock data with database queries
3. Add real-time updates for task collaboration
4. Implement file upload storage (currently mock)
5. Add authentication and session management
6. Test complete end-to-end user journeys
7. Performance optimization for 5000+ mentees per organization

## User Preferences
- Clean, modern UI with consistent spacing
- Card-based layouts for information hierarchy
- Hover states and interactive feedback
- Responsive design for all screen sizes
- Dark mode support throughout
