import { motion } from "motion/react";
import { Github, Instagram, Mail } from "lucide-react";

const profileImage = '/profile.png';
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { toast } from "sonner";

export function HeroSection() {
  const handleCopyEmail = () => {
    const email = "jin0626k@snu.ac.kr";
    
    // Using document.execCommand directly as Clipboard API is blocked by permissions policy in this environment
    try {
      const textArea = document.createElement("textarea");
      textArea.value = email;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      const successful = document.execCommand('copy');
      textArea.remove();
      
      if (successful) {
        toast.success("Email address copied to clipboard!");
      } else {
        toast.error(`Could not copy. Please manually copy: ${email}`);
      }
    } catch (error) {
      toast.error(`Could not copy. Please manually copy: ${email}`);
    }
  };

  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] text-center pt-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mb-8">
          <ImageWithFallback
            src={profileImage}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-gray-50 tracking-tight mb-4">Hello, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">KIM JINHO</span></h1>
        
        <h2 className="text-xl md:text-2xl font-medium text-gray-600 dark:text-gray-400 mb-8 max-w-2xl font-[SF_Pro_KR]">DWNC 9th TRAINING TEAM LEADER</h2>

        <div className="flex gap-4">
          <SocialLink href="https://github.com/JINOI" icon={<Github />} target="_blank" />
          <SocialLink href="https://www.instagram.com/_kimjino_?igsh=MW1yNGVnc2VtcnlxMw==" icon={<Instagram />} target="_blank" />
          <button
            onClick={handleCopyEmail}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20 dark:bg-black/20 backdrop-blur-md border border-white/30 dark:border-white/10 shadow-lg shadow-black/5 hover:bg-white/40 dark:hover:bg-white/10 hover:scale-105 transition-all text-gray-800 dark:text-gray-200"
            aria-label="Copy Email"
          >
            <Mail />
          </button>
        </div>
      </motion.div>
    </section>
  );
}

function SocialLink({ href, icon, target }: { href: string; icon: React.ReactNode; target?: string }) {
  return (
    <a
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20 dark:bg-black/20 backdrop-blur-md border border-white/30 dark:border-white/10 shadow-lg shadow-black/5 hover:bg-white/40 dark:hover:bg-white/10 hover:scale-105 transition-all text-gray-800 dark:text-gray-200"
    >
      {icon}
    </a>
  );
}
