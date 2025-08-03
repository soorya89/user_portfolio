# React Dashboard

A modern, responsive React + TypeScript dashboard with beautiful UI, client-side routing, user profile management, and interactive components.

## ✨ Features

### 🎨 Modern UI/UX
- **Glass morphism effects** with backdrop blur
- **Gradient backgrounds** and modern color schemes
- **Smooth animations** and hover effects
- **Responsive design** for all screen sizes
- **Professional styling** with Tailwind CSS

### 🧭 Layout Components
- **Navbar**: Fixed top navigation with responsive design and hamburger menu
- **Sidebar**: Collapsible sidebar with toggle functionality and responsive behavior
- **Footer**: Fixed bottom footer with copyright information
- **Dynamic positioning** based on sidebar state

### 🛣️ Routing & Navigation
- **Client-side routing** using React Router DOM v6
- **Routes**: `/`, `/about`, `/contact`, `/profile`, `/settings`
- **Active route highlighting** with visual feedback
- **Responsive navigation** - links hide on mobile and move to sidebar
- **No full-page reloads** for seamless navigation

### 👤 User Portfolio System
- **UserPortfolio**: Manages user state (name, email, bio, skills, age)
- **ProfileDetails**: Displays user data with enhanced styling and age warning
- **EditProfileModal**: Modal-based editing with controlled forms
- **Real-time form updates** with immediate feedback
- **Skills management** with add/remove functionality
- **Age warning system** for users under 18

### 📄 Pages
- **Home**: Welcome page with stats cards, quick actions, and features showcase
- **About**: Company information with values, tech stack, and contact details
- **Contact**: Contact form, business hours, and additional info cards
- **Profile**: User portfolio with full-width layout and editing capabilities
- **Settings**: Application settings with modern card-based layout

### 🎯 Interactive Components
- **Modal System**: Reusable modal component with multiple sizes
- **Form Components**: Controlled inputs with validation
- **Icon System**: React Icons integration with custom type declarations
- **Stats Cards**: Dynamic statistics with visual indicators

## 🛠️ Technology Stack

- **React 18** with TypeScript
- **React Router DOM v6** for client-side routing
- **Tailwind CSS** for styling and responsive design
- **React Icons** for icon system
- **PostCSS** and **Autoprefixer** for CSS processing
- **Custom TypeScript declarations** for external libraries

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Fixed top navigation
│   │   ├── Sidebar.tsx         # Collapsible sidebar
│   │   └── Footer.tsx          # Fixed bottom footer
│   ├── user/
│   │   ├── UserPortfolio.tsx   # User state management
│   │   ├── ProfileDetails.tsx  # Profile display component
│   │   └── EditProfileModal.tsx # Modal-based editing
│   ├── common/
│   │   └── Modal.tsx           # Reusable modal component
│   └── icons/
│       └── index.tsx           # Icon system
├── pages/
│   ├── Home.tsx                # Dashboard overview
│   ├── About.tsx               # Company information
│   ├── Contact.tsx             # Contact form and info
│   ├── Profile.tsx             # User profile page
│   └── Settings.tsx            # Application settings
├── utils/
│   └── routes.tsx              # Route configuration
├── hooks/
│   └── useMediaQuery.ts        # Responsive utilities
├── types/
│   └── react-icons.d.ts        # TypeScript declarations
├── App.tsx                     # Main application component
├── index.tsx                   # Application entry point
└── index.css                   # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd React-assesment
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open [http://localhost:3002](http://localhost:3002) to view it in the browser.**

### Available Scripts

- `npm run dev` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (not recommended)

## 🎯 Key Features

### 📱 Responsive Design
- **Mobile-first approach** with Tailwind CSS
- **Hamburger menu** for mobile navigation
- **Collapsible sidebar** with toggle functionality
- **Responsive grid layouts** that adapt to screen size
- **Dynamic positioning** based on sidebar state

### 🔄 State Management
- **Local state management** with React hooks
- **User data management** in UserPortfolio component
- **Modal state handling** for profile editing
- **Form state synchronization** with real-time updates

### 🎨 User Experience
- **Smooth transitions** and animations throughout
- **Active route highlighting** with visual feedback
- **Age warning system** for users under 18
- **Real-time form validation** and updates
- **Interactive skill management** with add/remove
- **Modal-based editing** for focused user experience

### 🏗️ Component Architecture
- **Modular component structure** with clear separation
- **Reusable components** (Modal, Icons, etc.)
- **TypeScript interfaces** for type safety
- **Custom hooks** for responsive behavior
- **Props-based communication** between components

## 🌟 Advanced Features

### 🎭 Modal System
- **Reusable Modal component** with multiple sizes (sm, md, lg, xl, 2xl, full)
- **Backdrop click** and escape key support
- **Body scroll lock** when modal is open
- **Customizable styling** and behavior

### 🎨 Enhanced UI Components
- **Stats cards** with dynamic data and gradients
- **Contact form** with modern styling
- **Business hours** display with responsive layout
- **Profile statistics** with visual indicators
- **Skills management** with interactive tags

### 🔧 Technical Enhancements
- **Custom TypeScript declarations** for React Icons
- **Responsive utilities** with custom hooks
- **Route configuration** with icons and labels
- **Icon system** with consistent styling
- **Form validation** and error handling

### 📊 Dynamic Content
- **Real-time editable forms** for user data
- **Conditional rendering** based on user age
- **Dynamic skill management** with add/remove
- **Responsive navigation** that adapts to screen size
- **Interactive components** with hover effects

## 🎨 Design System

### Colors
- **Primary**: Blue gradient (#3B82F6 to #8B5CF6)
- **Secondary**: Purple gradient (#8B5CF6 to #EC4899)
- **Success**: Green gradient (#10B981 to #059669)
- **Warning**: Yellow/Orange gradient (#F59E0B to #EA580C)
- **Error**: Red gradient (#EF4444 to #DC2626)

### Components
- **Cards**: Rounded corners with gradients and shadows
- **Buttons**: Gradient backgrounds with hover effects
- **Forms**: Glass morphism with backdrop blur
- **Modals**: Centered with backdrop blur
- **Navigation**: Fixed positioning with smooth transitions

## 🌐 Browser Support

- **Chrome** (latest)
- **Firefox** (latest)
- **Safari** (latest)
- **Edge** (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **React Icons** for the comprehensive icon library
- **React Router** for client-side routing 