# BloomTech Internal Dashboard

A modern, premium internal dashboard for tracking enrollments and withdrawals for BloomTech coding school.

## Features

- **Enrollment Tracking**: View, filter, and manage student enrollments
- **Withdrawal Tracking**: Track student withdrawals and refunds
- **Student Management**: Comprehensive student directory with search and filtering
- **Course Management**: Manage courses and cohorts with capacity tracking
- **Analytics Dashboard**: Visual charts and KPIs for enrollment trends
- **Financial Tracking**: Revenue and refund tracking
- **Modern UI**: Premium design with dark mode support
- **Responsive**: Works seamlessly on all device sizes

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components inspired by shadcn/ui
- **Charts**: Recharts
- **State Management**: React hooks
- **Theme**: next-themes for dark mode support

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
internal-dashboard/
├── app/
│   ├── (dashboard)/          # Dashboard pages with layout
│   │   ├── dashboard/         # Main dashboard
│   │   ├── enrollments/       # Enrollment management
│   │   ├── withdrawals/       # Withdrawal tracking
│   │   ├── students/          # Student directory
│   │   ├── courses/           # Course management
│   │   └── analytics/         # Analytics page
│   ├── api/                   # API routes
│   └── layout.tsx             # Root layout
├── components/
│   ├── ui/                    # Reusable UI components
│   ├── dashboard/             # Dashboard-specific components
│   ├── charts/                # Chart components
│   └── layout/                # Layout components (sidebar, header)
├── lib/
│   ├── data/                  # Mock data
│   ├── types.ts               # TypeScript types
│   └── utils.ts               # Utility functions
└── public/                    # Static assets
```

## API Routes

- `/api/enrollments` - Get all enrollments
- `/api/withdrawals` - Get all withdrawals
- `/api/students` - Get all students
- `/api/courses` - Get all courses
- `/api/dashboard/stats` - Get dashboard statistics

## Features in Detail

### Dashboard
- Key performance indicators (KPIs)
- Enrollment vs withdrawal trends chart
- Enrollment by course chart
- Retention rate metrics
- Revenue summary

### Enrollments
- List view with search and filtering
- Status tracking (pending, confirmed, completed, cancelled)
- Payment status tracking
- Student and course information

### Withdrawals
- Withdrawal records with reasons
- Refund status tracking
- Search and filter capabilities

### Students
- Student directory
- Search by name, email, or phone
- Filter by status (active, graduated, withdrawn)
- Course enrollment information

### Courses
- Course cards with capacity visualization
- Cohort tracking
- Enrollment statistics
- Table view for detailed information

### Analytics
- Comprehensive analytics dashboard
- Retention rate calculations
- Average revenue per student
- Financial summaries
- Enrollment trends

## Customization

### Colors
The color scheme can be customized in `app/globals.css` by modifying the CSS variables.

### Mock Data
Mock data is located in `lib/data/mockData.ts`. Replace API routes with real backend endpoints when ready.

## License

This project is private and proprietary.
# internal-dashboard
