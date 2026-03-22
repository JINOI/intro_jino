import { motion } from "motion/react";

const skills = [
  "React", "Next.js", "TypeScript", "Tailwind CSS", 
  "Framer Motion", "Node.js", "GraphQL", "Figma", 
  "UI/UX Design", "Git"
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  show: { opacity: 1, scale: 1, y: 0 }
};

export function SkillsSection() {
  return (
    <section className="py-20 px-4 md:px-8 max-w-5xl mx-auto w-full" id="skills">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4">
          Tech Stack & Skills
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Tools I use to bring ideas to life.
        </p>
      </div>

      <motion.div 
        className="flex flex-wrap justify-center gap-3 md:gap-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
      >
        {skills.map((skill) => (
          <motion.div key={skill} variants={itemVariants}>
            <div className="px-5 py-2.5 rounded-full bg-white/20 dark:bg-white/5 border border-white/30 dark:border-white/10 backdrop-blur-sm shadow-sm flex items-center gap-2 hover:scale-105 hover:bg-white/30 dark:hover:bg-white/10 transition-all cursor-default">
              <div className="w-2 h-2 rounded-full bg-indigo-500" />
              <span className="text-sm md:text-base font-medium text-gray-800 dark:text-gray-200">
                {skill}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
