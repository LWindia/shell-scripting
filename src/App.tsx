import Hero from './components/Hero';
import CourseOverview from './components/CourseOverview';
import Modules from './components/Modules';
import Benefits from './components/Benefits';
import Instructor from './components/Instructor';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="min-h-screen bg-secondary-900">
      {/* Skip to main content for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary-500 text-white px-4 py-2 rounded-lg z-50"
      >
        Skip to main content
      </a>

      <header role="banner">
        <Navbar />
        <div id="hero">
          <Hero />
        </div>
      </header>

      <main id="main-content" role="main">
        <div id="overview">
          <CourseOverview />
        </div>
        <div id="modules">
          <Modules />
        </div>
        <div id="benefits">
          <Benefits />
        </div>
        <div id="instructor">
          <Instructor />
        </div>
        <div id="enroll">
          <CallToAction />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;