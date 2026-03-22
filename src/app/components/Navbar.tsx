import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 h-[60px] bg-white/40 dark:bg-black/40 backdrop-blur-md border-b border-white/20 dark:border-white/10">
      <div className="max-w-5xl mx-auto h-full px-4 md:px-8 flex items-center justify-between">
        <a href="#" onClick={(e) => scrollToSection(e, '#')} className="text-xl font-bold tracking-tight text-black dark:text-white">.KIMJINO</a>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700 dark:text-gray-300">
            <a href="#about" onClick={(e) => scrollToSection(e, '#about')} className="hover:text-indigo-500 transition-colors">About</a>
            <a href="#projects" onClick={(e) => scrollToSection(e, '#projects')} className="hover:text-indigo-500 transition-colors">Projects</a>
            <a href="#challenges" onClick={(e) => scrollToSection(e, '#challenges')} className="hover:text-indigo-500 transition-colors">Challenges</a>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
