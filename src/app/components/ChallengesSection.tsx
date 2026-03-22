import { motion } from "motion/react";
import { GlassCard } from "./GlassCard";
import { VenetianMask, Music } from "lucide-react";

const challenges = [
  {
    title: "Stage Actor in German",
    description: "Delivered a full stage performance in German as an absolute beginner, proving relentless persistence.",
    icon: VenetianMask,
    iconBg: "bg-rose-100 dark:bg-rose-900/30",
    iconColor: "text-rose-600 dark:text-rose-400",
    images: ["/stageactor1.png", "/stageactor2.png", "/stageactor3.png", "/stageactor4.png"]
  },
  {
    title: "Keyboardist from Scratch",
    description: "Mastered 8 songs in 4 months without prior piano experience, driving teamwork through extreme focus.",
    icon: Music,
    iconBg: "bg-amber-100 dark:bg-amber-900/30",
    iconColor: "text-amber-600 dark:text-amber-400",
    images: ["/keyboardist1.png", "/keyboardist2.png", "/keyboardist3.png", "/keyboardist4.png"]
  }
];

export function ChallengesSection() {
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
    <section id="challenges" className="w-full max-w-5xl mx-auto px-4 md:px-8 py-24">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="flex flex-col gap-16"
      >
        <motion.div variants={itemVariants} className="space-y-4 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white uppercase">
            My Challenges
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            A look at how I tackle new domains and push my limits outside of my comfort zone.
          </p>
        </motion.div>

        {/* 5:5 Ratio Grid */}
        <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {challenges.map((challenge, index) => {
            const Icon = challenge.icon;
            return (
              <motion.div key={index} variants={itemVariants} className="flex">
                <GlassCard className="w-full flex flex-col gap-6 group hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                  
                  {/* Header & Icon */}
                  <div className="flex flex-col gap-4 flex-1">
                    <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl ${challenge.iconBg} ${challenge.iconColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 md:w-8 md:h-8" />
                    </div>
                    
                    <div className="space-y-3 md:space-y-4 flex flex-col justify-start">
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                        {challenge.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm md:text-base lg:text-lg">
                        {challenge.description}
                      </p>
                    </div>
                  </div>

                  {/* Image Gallery (2x2 Grid) */}
                  <div className="grid grid-cols-2 gap-4 w-full mt-4">
                    {(challenge.images ?? [1, 2, 3, 4]).map((item, idx) => (
                      <div 
                        key={idx} 
                        className="aspect-[4/3] rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:bg-black/10 dark:group-hover:bg-white/10"
                      >
                        {typeof item === 'string' ? (
                          <img 
                            src={item} 
                            alt={`${challenge.title} ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <svg 
                            className="w-8 h-8 text-black/20 dark:text-white/20" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        )}
                      </div>
                    ))}
                  </div>

                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
