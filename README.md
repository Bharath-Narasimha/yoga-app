# Yoga Studio - Premium Wellness Web Application

A modern, premium yoga studio web application built with React and Tailwind CSS, featuring a calm and minimal design focused on wellness and mindfulness.

## Features

- 🧘 **Premium UI/UX** - Calm, minimal design with yoga-centric color palette
- 📱 **Responsive Design** - Mobile-first with bottom navigation on mobile, top navbar on desktop
- 🔐 **Authentication** - Google OAuth + Email OTP verification flow
- 🎨 **Custom Theme** - Extended Tailwind config with premium color palette
- ✨ **Smooth Animations** - Framer Motion for page transitions and micro-interactions
- 🎯 **Multiple Pages** - Home, Classes, Instructors, Profile, and Auth pages
- 🔔 **Toast Notifications** - Elegant toast system for user feedback

## Tech Stack

- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **React Router v6** - Client-side routing
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **Zustand** - State management (available, using Context for auth)
- **Vite** - Build tool

## Color Palette

- **Primary**: #2F6F6A (Deep Teal)
- **Secondary**: #A7D7C5 (Soft Mint)
- **Accent**: #F4B860 (Warm Sand)
- **Background**: #F8FBFA (Off-white)
- **Surface**: #FFFFFF
- **Text Primary**: #1F2933
- **Text Muted**: #6B7280
- **Border**: #E5E7EB

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── navigation/
│   │   ├── BottomNavBar.jsx
│   │   └── TopNavbar.jsx
│   └── ui/
│       ├── Card.jsx
│       ├── Loader.jsx
│       ├── Modal.jsx
│       ├── OTPInput.jsx
│       └── ToastContainer.jsx
├── contexts/
│   └── AuthContext.jsx
├── pages/
│   ├── Auth.jsx
│   ├── Classes.jsx
│   ├── Home.jsx
│   ├── Instructors.jsx
│   └── Profile.jsx
├── routes/
│   └── AppRoutes.jsx
├── utils/
│   └── toast.js
├── App.jsx
├── main.jsx
└── index.css
```

## Authentication Flow

1. User clicks "Register with Google"
2. Google OAuth sign-in (simulated in demo)
3. Email is captured (currently set to: bharathgoud.n48@gmail.com)
4. OTP is generated and sent:
   - **Testing Mode**: OTP is logged to browser console
   - **Production Mode**: OTP is sent via EmailJS (see EMAILJS_SETUP.md)
5. User enters OTP for verification
6. Session is created and user is redirected to profile

### OTP Testing

Currently in **testing mode**:
- OTP is displayed in the browser console (F12 → Console tab)
- Email: **bharathgoud.n48@gmail.com** (hardcoded for testing)
- To enable actual email sending, configure EmailJS (see `EMAILJS_SETUP.md`)

## Notes

- The authentication flow is simulated for demo purposes. In production, integrate with actual Google OAuth and backend API for OTP sending/verification.
- All images use UI Avatars service for demo purposes. Replace with actual instructor photos in production.

## License

MIT

