# Frontend Marketing - CareerXcelerator Clone

This is the marketing website for CareerXcelerator, built with React + TypeScript and TailwindCSS.

## 🚀 Features

- **Homepage** with hero section and testimonials carousel
- **Services Pages**:
  - Daily Job Updates
  - AI Resume Builder
  - AI Mock Interview
  - Interview Prep
- **Internship Guarantee Page** with 6 domain options
- **Journey Page** showcasing the two-semester program
- **Responsive Design** with mobile-friendly navigation
- **WhatsApp Integration** with floating chat button

## 📁 Project Structure

```
frontend-marketing/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx          # Navigation header with dropdown menu
│   │   │   ├── Footer.tsx          # Footer with links and contact info
│   │   │   └── WhatsAppFloat.tsx   # Floating WhatsApp button
│   │   └── home/
│   │       ├── Hero.tsx            # Hero section with CTA buttons
│   │       └── Testimonials.tsx   # Testimonials carousel
│   ├── pages/
│   │   ├── HomePage.tsx            # Main landing page
│   │   ├── ServicesPage.tsx        # Dynamic service pages
│   │   ├── InternshipPage.tsx     # 100% Internship Guarantee page
│   │   ├── JourneyPage.tsx         # Two-semester journey page
│   │   ├── KnowYourselfPage.tsx   # Know Yourself Better page
│   │   ├── InterviewsPage.tsx     # Interviews page
│   │   ├── BlogsPage.tsx          # Blogs page
│   │   ├── LoginPage.tsx          # Login page
│   │   ├── RegisterPage.tsx       # Registration page
│   │   └── ExplorePage.tsx        # Explore platform page
│   ├── types/
│   │   └── index.ts               # TypeScript type definitions
│   ├── styles/
│   │   └── global.css             # Global styles and Tailwind imports
│   ├── App.tsx                    # Main app component with routing
│   └── main.tsx                   # Entry point
├── package.json
├── tailwind.config.cjs            # Tailwind configuration
└── vite.config.ts                 # Vite configuration
```

## 🛠️ Tech Stack

- **React 18+** with TypeScript
- **React Router v6** for routing
- **TailwindCSS** for styling
- **Lucide React** for icons
- **Vite** as build tool

## 🎨 Design System

### Colors
- **Primary Blue**: `#1e3a8a` (blue-900)
- **Yellow Accent**: `#eab308` (yellow-500)
- **Background**: White with blue-50 gradients

### Typography
- Headings: Bold, blue-900
- Body: Gray-700
- Links: Blue-900 with yellow-500 hover

## 📝 Available Scripts

```bash
# Install dependencies
npm install

# Start development server (port 3003)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Format code
npm run format
```

## 🚦 Routes

- `/` - Homepage
- `/services/daily-job-updates` - Daily Job Updates service
- `/services/ai-resume-builder` - AI Resume Builder service
- `/services/ai-mock-interview` - AI Mock Interview service
- `/services/interview-prep` - Interview Prep service
- `/internship` - 100% Internship Guarantee page
- `/journey` - Career journey page
- `/know-yourself` - Know Yourself Better page
- `/interviews` - Interviews page
- `/blogs` - Blogs page
- `/login` - Login page
- `/register` - Registration page
- `/explore` - Explore platform page

## 🎯 Key Components

### Header
- Responsive navigation with mobile menu
- Services dropdown menu
- Login button

### Testimonials
- Carousel with 5 testimonials
- Navigation arrows and pagination dots
- Success statistics

### ServicesPage
- Dynamic page based on service type
- Service icon and description
- Platform preview placeholder

## 📱 Responsive Design

The website is fully responsive with:
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Mobile hamburger menu
- Responsive grid layouts

## 🔧 Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open http://localhost:3003 in your browser

## 📦 Build

To build for production:

```bash
npm run build
```

The build output will be in the `dist/` directory.

## 🎨 Customization

### Colors
Edit `tailwind.config.cjs` to customize the color scheme.

### Content
- Update testimonials in `src/components/home/Testimonials.tsx`
- Modify service descriptions in `src/pages/ServicesPage.tsx`
- Update footer links in `src/components/layout/Footer.tsx`

## 📄 License

See the main project LICENSE file.
