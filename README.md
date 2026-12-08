# Medielixir Learning Hub

# Project: Medielixir – Doctor Education & Learning Management System

Build a modern, premium, fully responsive Learning Management System (LMS) for **Medielixir**, a medical education platform designed for doctors and healthcare professionals.

The platform will allow doctors to register for medical education sessions, attend live online classes, track their learning progress, and access recorded sessions and educational resources.

The majority of platform operations must be manageable through a comprehensive Admin Panel.

## 1. CLIENT INFORMATION

- Client Name: RAMPRASAD KRISHNARAJ BHAT
- Business Name: Medielixir
- Location: Mumbai, Maharashtra, India
- Contact Number: 9876543210
- Email: support@medielixir.com

Use Medielixir as the primary brand throughout the application.

## 2. STRICT TECHNOLOGY REQUIREMENTS

IMPORTANT: Follow these technology requirements strictly.

Use ONLY:

- React
- Vite
- Tailwind CSS
- Standard JavaScript
- Standard HTML
- Standard CSS

DO NOT USE:

- Next.js
- TypeScript
- Bootstrap
- Material UI
- Shadcn UI
- Ant Design
- Chakra UI
- Redux
- React Router
- Firebase
- Supabase
- Node.js backend
- Express.js
- Any database
- Any external component library
- Any additional npm library or package

Use React functional components and React Hooks.

Use Tailwind CSS for styling.

For icons, use simple inline SVG icons or CSS-based icons. Do not install an icon library.

For navigation, implement simple React state-based view switching instead of React Router.

The entire project must run using Vite.

## 3. DATA MANAGEMENT – MOCK DATA ONLY

This is a frontend-only demonstration project.

Do not create or connect any database.

Do not create backend APIs.

Do not require authentication services.

Use realistic mock data stored in JavaScript files.

Use React useState and useEffect for managing application state.

All operations should work as frontend simulations:

- Add new sessions.
- Edit existing sessions.
- Delete sessions.
- Register doctors.
- Approve or reject registrations.
- Mark attendance.
- Upload learning resources through a simulated upload interface.
- Add recorded video information.
- Manage doctors.
- Manage educators.
- View analytics.
- Manage website content.

Changes should reflect immediately throughout the interface using shared React state.

Use mock data as the initial dataset. Data persistence between refreshes is not mandatory.

## 4. BRAND IDENTITY & COLOR PALETTE

Create a premium medical education brand identity for Medielixir.

The design should communicate:

- Medical professionalism
- Trust
- Knowledge
- Innovation
- Healthcare expertise
- Academic excellence

Use the following color palette:

Primary Brand Color: Deep Medical Teal – #087F8C

Secondary Color: Dark Navy – #16324F

Accent Color: Emerald Green – #19A974

Background Color: #F5F9FA

Card Background: #FFFFFF

Main Text: #1E293B

Secondary Text: #64748B

Border Color: #E2E8F0

Success: #16A34A

Warning: #F59E0B

Danger: #DC2626

Use teal for primary buttons, active navigation, and important actions.

Use navy for headings and sidebar backgrounds.

Use emerald for success indicators and completed learning activities.

Maintain a clean white and light-grey interface with subtle shadows, rounded cards, generous spacing, and excellent readability.

Avoid excessive gradients, excessive animations, and overly decorative elements.

## 5. APPLICATION STRUCTURE

Create two separate experiences:

1. Doctor Portal
2. Admin / Educator Dashboard

The application should have a professional login page with role-based demo access.

Create a clean and attractive landing/login screen with:

- Medielixir logo (create a text-based logo using typography and a simple medical-inspired symbol).
- Welcome heading.
- Email field.
- Password field.
- Login button.
- Doctor Login option.
- Admin Login option.
- Forgot Password UI.
- Professional medical education background design.

### Demo Login Credentials

Admin:
Email: admin@medielixir.com
Password: Admin@123

Doctor:
Email: doctor@medielixir.com
Password: Doctor@123

Implement simulated authentication using mock credentials.

After successful login, redirect users to the appropriate dashboard.

Provide a logout button.

Protect the Admin and Doctor views through frontend role-based conditional rendering.

## 6. ADMIN DASHBOARD

This is the most important section of the application.

The Admin Panel should control almost every module of the LMS.

Create a modern dashboard layout with:

- Fixed or collapsible left sidebar.
- Top navigation bar.
- Search functionality.
- Notification icon.
- Admin profile dropdown.
- Main dashboard content area.

### Admin Sidebar Navigation

Create the following modules:

1. Dashboard
2. Live Sessions
3. Session Calendar
4. Doctor Management
5. Registrations
6. Attendance Management
7. Recorded Sessions
8. Learning Materials
9. Educator Management
10. Notifications
11. Reports & Analytics
12. Website / Content Management
13. Settings
14. Logout

### A. Admin Dashboard Overview

Display dashboard summary cards:

- Total Registered Doctors
- Total Live Sessions
- Upcoming Sessions
- Completed Sessions
- Total Recorded Videos
- Total Learning Materials
- Pending Registrations
- Average Attendance Rate

Add analytics sections:

- Doctor Registration Growth Chart
- Monthly Session Statistics
- Attendance Overview
- Most Popular Medical Topics
- Recent Doctor Registrations
- Upcoming Live Sessions
- Recent Admin Activities

Use custom CSS-based charts or simple visual progress bars. Do not install chart libraries.

### B. Live Session Management

Admin must be able to create and manage all live educational sessions.

Create an Add New Session form with:

- Session Title
- Medical Specialty
- Session Description
- Speaker / Doctor Name
- Speaker Designation
- Speaker Profile Image URL
- Session Date
- Start Time
- End Time
- Session Duration
- Maximum Participants
- Session Thumbnail URL
- Google Meet URL
- Registration Deadline
- Session Status
- Featured Session Toggle

Actions:

- Create Session
- Edit Session
- Delete Session
- Publish Session
- Unpublish Session
- View Registrations
- View Attendance
- Copy Meeting Link

Include search, filtering, sorting, and pagination-style controls.

Session statuses:

- Draft
- Published
- Upcoming
- Live
- Completed
- Cancelled

### C. Google Meet Integration UI

Create a dedicated Google Meet integration section.

Include:

- Connect Google Account button (simulated).
- Google Workspace connection status.
- Create Google Meet Link button.
- Display Meeting URL.
- Copy Meeting URL.
- Launch Meeting button.
- Link Meeting to Session.

Since this project is frontend-only, simulate Google Meet link generation.

Do not claim that actual Google Meet meetings are created.

Create placeholder integration functions and clearly label the integration as Demo Mode.

Structure the UI so a real Google Workspace API integration can be implemented in the future.

### D. Session Calendar

Create a professional calendar interface.

Include:

- Monthly calendar view.
- Weekly calendar view.
- Daily schedule view.
- Upcoming session indicators.
- Session details on date selection.
- Edit session option.
- Create session shortcut.

Display sessions with color-coded statuses.

### E. Doctor Management

Admin should have complete control over doctor accounts.

Create a doctor listing table with:

- Doctor Name
- Email
- Phone Number
- Medical Registration Number
- Specialization
- City
- Registration Date
- Total Sessions Attended
- Account Status

Admin actions:

- Add Doctor
- Edit Doctor
- View Doctor Profile
- Activate / Deactivate Doctor
- Delete Doctor
- Search Doctors
- Filter by Specialization
- Export Doctor List (frontend CSV download using native browser functionality)

Create a detailed Doctor Profile page showing:

- Personal Details
- Professional Details
- Registered Sessions
- Attendance History
- Watched Recordings
- Downloaded Learning Materials
- Learning Activity

### F. Registration Management

Display all doctor registrations for educational sessions.

Table columns:

- Doctor Name
- Session Name
- Registration Date
- Email
- Specialization
- Registration Status

Admin actions:

- Approve Registration
- Reject Registration
- Cancel Registration
- View Doctor Profile
- Search and Filter
- Bulk Approve

Registration statuses:

- Pending
- Approved
- Rejected
- Cancelled

### G. Attendance Management

Create a dedicated attendance tracking module.

Display:

- Session Name
- Session Date
- Registered Doctors
- Attended Doctors
- Absent Doctors
- Attendance Percentage

Admin should be able to:

- View session-wise attendance.
- Mark doctors present.
- Mark doctors absent.
- Manually edit attendance.
- Search doctors.
- Filter attendance by session.
- View attendance history.
- Export attendance reports.

Google Meet native attendance tracking should be represented as a simulated feature.

Show an Import Google Meet Attendance button with a demo import workflow.

Do not claim actual attendance is retrieved from Google APIs.

### H. Recorded Sessions Management

Admin can manage the recorded medical education video library.

Create an interface with:

- Add New Recording
- Video Title
- Description
- Medical Specialty
- Speaker Name
- Session Date
- Thumbnail URL
- Video URL
- Video Duration
- Access Status
- Featured Recording Toggle

Allow Admin to:

- Add recording.
- Edit recording.
- Delete recording.
- Publish / Unpublish recording.
- Assign medical categories.
- Preview video.
- Manage access permissions.

Use mock video URLs and HTML video elements where supported.

Do not implement actual video hosting or storage.

### I. Learning Materials Management

Create a complete resource management interface.

Admin can add:

- PDF Documents
- Medical Guidelines
- Presentation Slides
- Research Papers
- Study Notes
- Other Educational Resources

Fields:

- Resource Title
- Description
- Category
- Upload File
- External Resource URL
- Related Session
- Publish Date
- Access Permission
- Status

Allow editing, deleting, publishing, and categorizing resources.

Use simulated file upload functionality with a browser file input. Do not upload files to any server.

### J. Educator Management

Create an educator/speaker management module.

Fields:

- Name
- Profile Image URL
- Designation
- Medical Specialization
- Qualification
- Experience
- Biography
- Email

Allow Admin to add, edit, delete, and manage educators.

### K. Notifications Management

Admin can create and manage announcements.

Notification types:

- Upcoming Session Reminder
- Registration Confirmation
- Session Cancellation
- New Recording Available
- New Learning Material
- General Announcement

Fields:

- Notification Title
- Message
- Target Audience
- Notification Date
- Notification Type
- Status

Allow Admin to send simulated notifications to:

- All Doctors
- Registered Doctors
- Specific Specialization
- Selected Doctors

Notifications should appear inside the Doctor Portal.

### L. Reports & Analytics

Create reporting dashboards with:

- Total Doctor Registrations
- Monthly Enrollment
- Session Participation
- Attendance Percentage
- Most Viewed Recordings
- Most Popular Specialties
- Learning Resource Usage
- Doctor Engagement

Include filters:

- Date Range
- Medical Specialty
- Session
- Doctor

Include downloadable CSV report options using native JavaScript.

### M. Website / Content Management

Admin should be able to manage the content displayed on the Doctor Portal.

Allow editing of:

- Welcome Banner
- Homepage Heading
- Homepage Description
- Featured Sessions
- Featured Recordings
- Announcement Banner
- Contact Information
- Footer Content

All changes should update the frontend immediately.

### N. Admin Settings

Create settings sections for:

- Business Information
- Brand Information
- Admin Profile
- Session Settings
- Registration Settings
- Notification Preferences
- Integration Settings

Use Medielixir's business information as initial mock data.

## 7. DOCTOR PORTAL

Create a completely separate, mobile-friendly Doctor Portal.

The Doctor experience should be simple, intuitive, professional, and focused on learning.

### Doctor Sidebar / Navigation

1. Dashboard
2. Explore Sessions
3. My Registrations
4. Live Classes
5. Recorded Sessions
6. Learning Materials
7. Notifications
8. My Profile
9. Logout

### A. Doctor Dashboard

Show personalized welcome message:

"Welcome Back, Dr. [Doctor Name]"

Display summary cards:

- Registered Sessions
- Upcoming Classes
- Completed Sessions
- Learning Hours

Create sections:

- Upcoming Live Sessions
- Continue Learning
- Recently Added Recordings
- Recommended Learning Materials
- Recent Notifications

### B. Explore Sessions

Create a beautiful session discovery page.

Display sessions in modern cards containing:

- Session Thumbnail
- Session Title
- Specialty
- Speaker Name
- Session Date
- Session Time
- Duration
- Available Seats
- Registration Status
- View Details Button
- Register Now Button

Include filters:

- Medical Specialty
- Date
- Session Status
- Search by Topic

Doctors can open session details and register.

Prevent duplicate registrations in the frontend simulation.

Display registration confirmation after successful registration.

### C. My Registrations

Display all sessions registered by the logged-in doctor.

Show:

- Session Name
- Date
- Time
- Speaker
- Registration Status
- Meeting Link (when available)

Actions:

- View Details
- Cancel Registration
- Add to Calendar (generate downloadable calendar event using a native .ics file)

### D. Live Classes

Create a dedicated live learning page.

Show:

- Currently Live Sessions
- Upcoming Classes
- Meeting Start Time
- Meeting Countdown
- Join Google Meet button

Only show the Join Meeting button for approved registrations.

The Google Meet button should open the configured meeting URL in a new browser tab.

For demo sessions, use sample meeting URLs and label them as demonstration links.

### E. Recorded Sessions Library

Create a modern video library with:

- Video Thumbnails
- Video Title
- Medical Specialty
- Speaker
- Duration
- Session Date
- Description

Features:

- Search recordings.
- Filter by specialty.
- Sort by newest.
- Featured recordings.
- Watch Now button.
- Related learning materials.

Clicking Watch Now should open a video player page or modal.

Track watched recordings in React state for demonstration purposes.

### F. Learning Materials

Create a resource library for doctors.

Display:

- Resource Title
- Category
- Description
- Related Session
- File Type
- Upload Date
- View / Download Button

Allow searching and filtering.

Support PDF and other browser-supported files through mock file URLs.

### G. Doctor Notifications

Display notifications sent by Admin.

Include:

- Notification Icon
- Notification Title
- Message
- Date
- Read / Unread Status

Allow doctors to mark notifications as read.

### H. Doctor Profile

Display:

- Doctor Name
- Email
- Phone
- Medical Registration Number
- Specialization
- City
- Profile Image

Allow doctors to edit their profile using mock state.

Include learning statistics:

- Sessions Attended
- Hours Learned
- Recordings Watched
- Resources Accessed

## 8. MOCK DATA REQUIREMENTS

Create realistic sample data for demonstration.

Include at least:

- 12 Doctors
- 10 Live Sessions
- 8 Recorded Videos
- 15 Learning Materials
- 6 Educators
- 20 Registrations
- Attendance records for multiple sessions
- 10 Notifications

Use realistic Indian doctor names, Indian cities, and medical specialties.

Medical specialties should include:

- Cardiology
- Neurology
- Oncology
- Dermatology
- Orthopedics
- Pediatrics
- General Medicine
- Gastroenterology
- Endocrinology
- Radiology

Create centralized mock data files for easy management.

Use consistent IDs and relationships between doctors, sessions, registrations, attendance, recordings, and resources.

## 9. UI / UX DESIGN REQUIREMENTS

The design quality is extremely important.

Create a polished SaaS-style dashboard inspired by premium healthcare technology platforms.

Design requirements:

- Responsive on mobile, tablet, laptop, and desktop.
- Professional sidebar navigation.
- Collapsible sidebar.
- Clean top navigation.
- Modern dashboard cards.
- Attractive data tables.
- Consistent buttons.
- Search and filter functionality.
- Modal dialogs.
- Confirmation dialogs.
- Toast notifications.
- Empty states.
- Loading states where appropriate.
- Form validation.
- Status badges.
- Smooth but subtle hover effects.
- Professional typography.
- Consistent spacing.
- Accessible color contrast.

Use Tailwind CSS utility classes throughout.

Avoid generic template-looking designs.

Make the application look like a real, production-quality medical education SaaS product.

### Mobile Requirements

On mobile devices:

- Convert sidebar into a slide-out navigation drawer.
- Use responsive card layouts.
- Make tables horizontally scrollable or convert them into stacked cards.
- Ensure forms are easy to use.
- Keep important actions accessible.
- Use appropriately sized touch targets.
- Ensure the Doctor Portal is particularly easy to navigate.

## 10. APPLICATION FUNCTIONALITY

All buttons and actions must work.

Do not create buttons that do nothing.

Implement:

- Login and logout simulation.
- Role-based navigation.
- Session CRUD.
- Doctor CRUD.
- Educator CRUD.
- Registration management.
- Attendance management.
- Recorded session CRUD.
- Learning material CRUD.
- Notification management.
- Search functionality.
- Filters.
- Sorting.
- Modal interactions.
- Form validation.
- CSV export.
- Calendar event export.
- Mock Google Meet actions.
- Responsive navigation.

Use shared React state so Admin changes are reflected in the Doctor Portal during the same application session.

For example:

When Admin creates a session, it should appear in Explore Sessions.

When Admin publishes a recording, it should appear in the Doctor's Recorded Sessions Library.

When Admin approves a registration, the doctor should see the updated registration status.

When Admin publishes a notification, it should appear in the Doctor Portal.

When Admin updates website content, the Doctor Portal should display the updated content.

## 11. SUGGESTED PROJECT STRUCTURE

Organize the code professionally.

src/
- components/
  - common/
  - admin/
  - doctor/
  - layout/
  - modals/
- pages/
  - Login.jsx
  - AdminDashboard.jsx
  - DoctorDashboard.jsx
- data/
  - doctors.js
  - sessions.js
  - recordings.js
  - materials.js
  - registrations.js
  - educators.js
  - notifications.js
- context/
  - AppContext.jsx
- utils/
  - helpers.js
  - csvExport.js
  - calendarExport.js
- App.jsx
- main.jsx
- index.css

Use reusable components and keep the code modular.

## 12. FINAL DELIVERY REQUIREMENTS

Build the entire working frontend application, not just a landing page or static dashboard screenshot.

The finished application must have:

1. A professional Medielixir login page.
2. A functional Admin Dashboard.
3. A functional Doctor Portal.
4. Complete session management.
5. Doctor registration management.
6. Attendance tracking.
7. Recorded video library.
8. Learning materials management.
9. Google Meet integration demonstration.
10. Educator management.
11. Notifications.
12. Reports and analytics.
13. Website content management.
14. Responsive mobile layouts.

IMPORTANT FINAL INSTRUCTIONS:

- Do not introduce any additional technologies or npm libraries.
- Do not connect any database.
- Do not implement a backend.
- Do not use real authentication.
- Do not use real Google APIs.
- Do not use real cloud storage.
- Do not leave unfinished screens.
- Do not create non-functional buttons.
- Use mock data throughout.
- Ensure all pages are connected through working navigation.
- Ensure the application starts successfully using Vite.

Prioritize the Admin Panel because Medielixir should be able to manage almost the entire LMS from one central dashboard.

Build a complete, polished, interactive frontend application for Medielixir.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d71d7dd7-a03e-4275-8b38-b2e59633b4f0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
