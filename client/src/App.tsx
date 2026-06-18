import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CustomCursor } from "./components/CustomCursor";
import { LoadingScreen } from "./components/LoadingScreen";
import { ParticleSystem } from "./components/ParticleSystem";
import { ScrollProgress } from "./components/ScrollProgress";
import { SmoothScroll } from "./components/SmoothScroll";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { useState } from "react";

function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          
          {/* Loading Screen */}
          {!loadingComplete && (
            <LoadingScreen onComplete={() => setLoadingComplete(true)} />
          )}

          {/* Smooth Scroll */}
          <SmoothScroll />

          {/* Custom Cursor */}
          <CustomCursor />

          {/* Scroll Progress */}
          <ScrollProgress />

          {/* Particle System */}
          <ParticleSystem />

          {/* Main Content */}
          <div className="relative z-10">
            <Header />
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
            <Footer />
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

// Error Boundary Component
function ErrorBoundary({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export default App;
