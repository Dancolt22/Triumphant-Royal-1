/*
 * React lazy loading utilities to split code bundle and speed up initial page load time.
 */
import { lazy, Suspense } from 'react';

/* Global Context provider that stores and controls dark/light mode settings */
import { ThemeProvider } from './context/ThemeContext';

/* 
 * Layout Components:
 * - Navbar: Navigation bar fixed at top
 * - Footer: Links and details block at bottom
 * - ScrollToTop: Scroll floating button to return home
 * - LoadingScreen: Initial full viewport spinner overlay
 */
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import LoadingScreen from './components/layout/LoadingScreen';

/* Sparkly gold cursor effect that follows user mouse movements */
import CursorGlitter from './components/effects/CursorGlitter';

/* 
 * Code-split page components:
 * Dynamic imports loaded asynchronously on-demand or once App mounts.
 */
const Hero = lazy(() => import('./components/sections/Hero'));
const About = lazy(() => import('./components/sections/About'));
const Vision = lazy(() => import('./components/sections/Vision'));
const Leadership = lazy(() => import('./components/sections/Leadership'));
const LivingScripture = lazy(() => import('./components/sections/LivingScripture'));
const ServiceSchedule = lazy(() => import('./components/sections/ServiceSchedule'));
const Departments = lazy(() => import('./components/sections/Departments'));
const Giving = lazy(() => import('./components/sections/Giving'));
const Contact = lazy(() => import('./components/sections/Contact'));

/*
 * App Root Component:
 * Combines context provider, background cursor particles, loading animations,
 * structural navbar, main sections grid inside React Suspense, and global footer.
 */
export default function App() {
  return (
    /* ThemeProvider manages dark/light mode toggling via React context */
    <ThemeProvider>
      {/* Golden sparkle particles that follow the cursor */}
      <CursorGlitter />
      
      {/* Animated loading overlay shown on initial visit */}
      <LoadingScreen />
      
      {/* Sticky navigation bar that changes appearance on scroll */}
      <Navbar />
      
      {/* Main semantic element containing the page sections layout */}
      <main>
        {/* Suspense boundary shows a dark placeholder while sections load */}
        <Suspense fallback={<div className="min-h-screen bg-church-dark dark:bg-gray-950" />}>
          <Hero />
          <About />
          <Vision />
          <Leadership />
          <LivingScripture />
          <ServiceSchedule />
          <Departments />
          <Giving />
          <Contact />
        </Suspense>
      </main>
      
      {/* Global page footer displaying contacts, services times, and links */}
      <Footer />
      
      {/* Floating button that appears when the user scrolls down */}
      <ScrollToTop />
    </ThemeProvider>
  );
}

