import { motion } from "motion/react";
import { GlassCard } from "./GlassCard";
import { BookOpen, Zap, Code2 } from "lucide-react";

export function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-24 px-4 md:px-8 max-w-5xl mx-auto w-full" id="about">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="flex flex-col gap-16"
      >
        {/* Header Section */}
        <motion.div variants={itemVariants} className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            About Me
          </h2>
          <p className="text-xl md:text-2xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">
            Tech-Enthusiast & Educator
          </p>
        </motion.div>

        {/* Content Blocks (Cards) */}
        <motion.div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          
          {/* Card 1 (Left Area) */}
          <motion.div variants={itemVariants} className="flex lg:col-span-2">
            <GlassCard className="w-full flex flex-col gap-4 group hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                <BookOpen className="w-7 h-7 md:w-8 md:h-8" />
              </div>
              <div className="space-y-3 md:space-y-4 flex-1 flex flex-col justify-start mt-2">
                <h3 className="font-bold text-gray-900 dark:text-white leading-tight text-[24px]">
                  Empowering Beginners
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-[16px]">
                  As the Education Team Leader for DWNC, I completely revamped the existing education sessions, transitioning the curriculum from traditional no-code (Bubble) to AI-powered 'Vibe Coding'. I rigorously evaluated multiple AI platforms, selecting the most suitable tools for absolute beginners, and designed a new curriculum and educational materials from scratch.
                </p>
              </div>
            </GlassCard>
          </motion.div>

          {/* Cards 2 & 3 (Right Area) */}
          <motion.div variants={itemVariants} className="flex flex-col gap-6 lg:col-span-3">
            
            {/* Card 2 */}
            <div className="flex-1 flex">
              <GlassCard className="w-full flex flex-col justify-center gap-4 group hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                  Fast Learner & Problem Solver
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm sm:text-base">From performing a German play without knowing the language to mastering the keyboard for a band from scratch, I thrive in the unknown. I bring this fearless mindset to technology. I never hesitate to dive into unfamiliar development tools, genuinely enjoying the fast-paced process of rapidly acquiring and applying new skills to solve problems.</p>
              </GlassCard>
            </div>

            {/* Card 3 */}
            <div className="flex-1 flex">
              <GlassCard className="w-full flex flex-col justify-center gap-4 group hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-600 dark:text-fuchsia-400 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                  <Code2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                  Projects Driven by Curiosity
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm sm:text-base">
                  Below are the projects completed based on my fast learning curve and execution, utilizing diverse technology stacks optimized for each specific purpose.
                </p>
              </GlassCard>
            </div>

          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
