# MentoDesk Design Guidelines

## Design Approach
**Selected System**: Material Design with productivity-focused adaptations inspired by Linear's clarity and Notion's information hierarchy.

**Rationale**: MentoDesk is a complex, data-intensive platform requiring exceptional usability across multiple user roles. Material Design provides robust patterns for dashboards, data tables, and forms while maintaining scalability across Super Admin, College Admin, Mentor, and Mentee interfaces.

---

## Typography System

### Font Families
- **Primary**: Inter (via Google Fonts CDN) - all UI text, tables, forms
- **Monospace**: JetBrains Mono - task IDs, metrics, data displays

### Type Scale
- **Display Large** (32px/2rem, semibold): Page titles, dashboard headers
- **Display Small** (24px/1.5rem, semibold): Section headers, card titles
- **Headline** (20px/1.25rem, medium): Table headers, metric labels
- **Body Large** (16px/1rem, regular): Primary content, form labels
- **Body Small** (14px/0.875rem, regular): Secondary text, table cells, captions
- **Label** (12px/0.75rem, medium): Tags, badges, metadata

---

## Layout System

### Spacing Primitives
**Core Units**: 2, 4, 6, 8, 12, 16 (Tailwind units)
- Component padding: p-4, p-6
- Section spacing: py-8, py-12, py-16
- Card gaps: gap-4, gap-6
- Grid gutters: gap-6, gap-8

### Dashboard Structure
**Sidebar Navigation** (Fixed left, 280px width):
- Logo area: h-16 with p-4
- Navigation items: h-12 with px-4, gap-2
- Section dividers: my-4
- Settings/profile: Anchored to bottom with mt-auto

**Main Content Area**:
- Top bar: h-16 with breadcrumbs, search, notifications
- Content wrapper: max-w-7xl, px-6, py-8
- Grid layouts: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6

---

## Component Library

### Analytics Cards
- Card container: rounded-lg border, p-6
- Metric display: Display Large number + Body Small label
- Trend indicators: inline-flex items-center gap-1
- Clickable cards: cursor-pointer with subtle hover elevation
- Graph area: h-64 for charts, mt-4 separation

### Data Tables
- Table wrapper: rounded-lg border overflow-hidden
- Header row: border-b with Body Small semibold text
- Cells: px-4 py-3 for consistent rhythm
- Hover rows: cursor-pointer for interactive tables
- Action columns: flex justify-end gap-2
- Pagination: flex justify-between items-center p-4

### Kanban Board (Task Management)
- Board container: flex gap-4 overflow-x-auto pb-4
- Column: min-w-80 flex-shrink-0
- Column header: p-4 border-b with task count badge
- Task cards: p-4 rounded-lg border mb-3
- Drag handle: Leading icon with cursor-move
- Task metadata: flex flex-wrap gap-2 mt-3

### Forms & Inputs
- Form sections: space-y-6 organization
- Label placement: mb-2 block
- Input fields: h-12 px-4 rounded-lg border
- Text areas: min-h-32 p-4
- Bulk upload zone: border-2 border-dashed p-8 rounded-lg text-center
- Button groups: flex gap-3 justify-end

### Navigation & Menus
- Primary nav: Vertical list with gap-1
- Active state: Full-width visual treatment
- Nested items: pl-8 indentation
- Breadcrumbs: flex items-center gap-2, Body Small
- Tabs: border-b with active indicator

### Badges & Status
- Priority tags: px-3 py-1 rounded-full, Label text
- Status indicators: inline-flex items-center gap-1.5
- Count badges: min-w-6 h-6 flex items-center justify-center rounded-full

### Modals & Overlays
- Backdrop: Fixed full-screen overlay
- Modal container: max-w-2xl, rounded-xl, max-h-[90vh] overflow-y-auto
- Header: p-6 border-b with title and close button
- Body: p-6 space-y-4
- Footer: p-6 border-t with action buttons

### Rich Text Editor (Task Creation)
- Toolbar: sticky top-0 border-b p-2 flex gap-1
- Editor area: min-h-64 p-4
- Attachment zone: border-t p-4 with file previews
- Assignment selector: max-h-48 overflow-y-auto

---

## Page-Specific Layouts

### Super Admin Dashboard
- Stats grid: grid-cols-4 gap-6 (Total Orgs, Mentors, Mentees, Tasks)
- College performance table: Full width with sortable columns
- Detailed analytics: Tabbed interface switching between colleges

### College Admin Dashboard  
- Quick actions: grid-cols-3 gap-4 (Create Mentor, Create Mentee, Create Program)
- Batch management: Split view with sidebar list + detail panel
- Upload interface: Drag-and-drop zone with template download link

### Mentor/Mentee Program View
- Program cards: grid-cols-1 md:grid-cols-2 gap-6
- Task creation: Floating action button (fixed bottom-right) opening modal
- Board view: Full-width Kanban with horizontal scroll
- Profile sidebar: 320px fixed right panel with mentee details + task summary

---

## Icons
**Library**: Heroicons (via CDN)
- Navigation: 24px outline icons
- Actions: 20px solid icons  
- Inline indicators: 16px icons
- Consistent usage: Leading icons in buttons, trailing in dropdowns

---

## Accessibility Standards
- Focus indicators: 2px ring offset-2 on all interactive elements
- Keyboard navigation: Tab order follows visual hierarchy
- ARIA labels: All icon-only buttons and status indicators
- Form validation: Inline error messages with icons
- Contrast ratios: AAA standard for all text elements

---

## Animation Principles
**Minimal Motion**: Use sparingly for feedback only
- Card hover: Subtle elevation shift (2px translate-y)
- Drawer/modal entry: 200ms ease-out slide
- Status changes: 150ms color transition
- Loading states: Skeleton screens, no spinners
- **No scroll animations, parallax, or decorative motion**

---

## Images
**No hero images** - This is a dashboard application, not a marketing site.

**Profile avatars**: 40px circles throughout, 80px in profile views
**Empty states**: Simple illustrations (max 200px) for empty tables/boards
**File attachments**: Thumbnail previews (64px) in task cards