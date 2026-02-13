# Project Nexus – Interactive Job Board Platform (ProDev FE)

## Overview

Project Nexus is a modern, interactive Job Board Platform built using React and modern frontend technologies. The application allows users to explore job listings, apply advanced filters, and submit job applications through accessible forms.

This project demonstrates real-world frontend development skills including API integration, state management using Context API, responsive UI design, and accessibility best practices.

--
## Project Objectives

- Dynamically fetch job postings from a backend API
- Implement advanced filtering (Category, Location, Experience Level)
- Build a fully responsive and accessible UI
- Create validated job application forms
- Follow professional Git workflow and clean architecture

---

##  Technologies Used

- **React (with TypeScript)**
- **Context API** (Global State Management)
- **Tailwind CSS** (Responsive Styling)
- **Axios** (API Integration)
- **React Router**
- **Vite** (Build Tool)
- **Vercel** (Deployment)

---

##  Key Features

###  API Integration
- Fetch job listings dynamically from backend
- Loading states
- Error handling
- Empty state handling

###  Advanced Filtering
Users can filter jobs by:
- Category
- Location
- Experience Level (Entry-Level, Mid-Level, Senior)

Filtering is dynamic and combines multiple filter criteria.

###  Responsive Design
- Mobile-first approach
- Fully responsive across:
  - Mobile
  - Tablet
  - Desktop
- Clean and modern UI using Tailwind CSS

### Accessible Job Application Form
- Proper label associations
- ARIA attributes
- Client-side validation
- Required field validation
- Error messaging

###  Professional State Management
- Context API for global job state
- Centralized filter logic
- Clean separation of concerns

---

## Project Structure






cd job-board-frontend
npm install


npm install axios react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p


Update tailwind.config.js
Replace src/index.css
Clean Default Files

Delete:
App.css
assets/
Everything inside App.tsx


## File: src/pages/Home.tsx
Background color
Grid layout
Page spacing
Title styling

## File: src/components/FilterPanel.tsx
# Edit this file if you want:
Better dropdown styling
Spacing between filters
Rounded inputs
Hover effects