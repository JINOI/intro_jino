import React from "react";

const projects = [
  {
    title: "Pacer",
    description: "A personalized routine-building partner that syncs with the user's lifestyle and dynamically coordinates schedules through conversational AI.",
    techStack: ["2026 Energy AI Workflow Education & Hackathon with upstage","n8n","html","css"],
    images: ["/pacer1.png", "/pacer2.png", "/pacer3.png"]
  },
  {
    title: "Military MBTI (JJAMBTI)",
    url: "https://jjambti.lovable.app",
    description: "A fun personality type test (MBTI) tailored to Korean military life experiences and ranks.",
    techStack: ["lovable","cursor"],
    images: ["/jjambti1.png", "/jjambti2.png", "/jjambti3.png"]
  },
  {
    title: "RunderLand",
    url: "https://infinite-project.bubbleapps.io/version-test?debug_mode=true",
    description: "A gamified running community platform that turns running into play by integrating offline activity elements like 'cops and robbers'.",
    techStack: ["dwnc Internal Hackathon","bubble"],
    images: ["/runderland1.png", "/runderland2.png", "/runderland3.png"]
  },
  {
    title: "Decision Helper",
    url: "https://newapp-2r4b.vercel.app/",
    description: "A web service that facilitates rational decision-making by quantifying options based on weighted criteria and presenting them in a transparent comparison table.",
    techStack: ["figma", "cursor", "github", "vercel"],
    images: ["/decisionhelper1.png", "/decisionhelper2.png", "/decisionhelper3.png"]
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="w-full max-w-5xl mx-auto px-4 md:px-8 py-24">
      <div className="flex flex-col gap-12">
        <div className="space-y-4 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
            Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            A selection of my recent works and explorations.
          </p>
        </div>

        <div className="flex flex-col gap-16">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="group relative flex flex-col gap-6 p-8 rounded-3xl bg-white/40 dark:bg-black/20 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_rgba(255,255,255,0.02)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Header */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-500 transition-colors">
                    {project.title}
                  </h3>
                  {project.url && (
                    <a 
                      href={project.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white transition-all bg-indigo-600 rounded-full hover:bg-indigo-700 shadow-sm hover:shadow-md w-fit"
                    >
                      Visit Project
                      <svg className="w-4 h-4 ml-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl pt-1">
                  {project.description}
                </p>
              </div>

              {/* Image Gallery */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                {(project.images ?? [1, 2, 3]).map((item, idx) => (
                  <div 
                    key={idx} 
                    className="aspect-[4/3] rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:bg-black/10 dark:group-hover:bg-white/10"
                  >
                    {typeof item === 'string' ? (
                      <img 
                        src={item} 
                        alt={`${project.title} screenshot ${idx + 1}`}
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

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 pt-2">
                {project.techStack.map((tech) => (
                  <span 
                    key={tech} 
                    className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-800/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
