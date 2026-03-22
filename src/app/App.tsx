import { Toaster } from "sonner";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ChallengesSection } from "./components/ChallengesSection";

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-indigo-500/30">
      <Navbar />
      
      <main className="flex flex-col items-center overflow-hidden pb-20">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ChallengesSection />
      </main>

      <Toaster position="bottom-right" />
    </div>
  );
}
