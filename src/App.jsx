import { lazy, Suspense } from 'react';
import { ThemeProvider } from './context/ThemeContext';

/* Layout components */
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import LoadingScreen from './components/layout/LoadingScreen';

/* Decorative cursor sparkle effect */
import CursorGlitter from './components/effects/CursorGlitter';

/* Lazy loaded page sections for code splitting */
const Hero = lazy(() => import('./components/sections/Hero'));
const About = lazy(() => import('./components/sections/About'));
const Vision = lazy(() => import('./components/sections/Vision'));
const Leadership = lazy(() => import('./components/sections/Leadership'));
const LivingScripture = lazy(() => import('./components/sections/LivingScripture'));
const ServiceSchedule = lazy(() => import('./components/sections/ServiceSchedule'));
const Departments = lazy(() => import('./components/sections/Departments'));
const Contact = lazy(() => import('./components/sections/Contact'));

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
          <Contact />
        </Suspense>
      </main>
      <Footer />
      {/* Floating button that appears when the user scrolls down */}
      <ScrollToTop />
    </ThemeProvider>
  );
}
