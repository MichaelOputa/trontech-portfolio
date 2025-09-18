import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
    return (
        <section
        id="projects"
        className="min-h-screen flex items-center justify-center py-20"
        >
            <RevealOnScroll>
            <div className="max-w-5xl mx-auto px-4">
               <h2 className="text-3xl font-bold mb-10 bg-gradient-to-r from-purple-800 to-cyan-400 bg-clip-text text-transparent text-center">
                {" "}
                Featured Projects
               </h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                    <h3 className="text-xl font-bold mb-2"> DSA-Frontend Project</h3>
                    <p className="text-gray-400 mb-4">
                        A web application that provides a platform for users to practice data structures and algorithms problems, built with React and Tailwind CSS.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {["TypeScript", "Tailwind CSS", "JavaScript"].map((tech, key) => (
                           <span
                            key={key}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                                >
                                    {tech}

                           </span> 
                           ))}
                    </div>
                    <div className="flex justify-between items-center">
                        <a 
                        href="https://dsa-frontend-project-v4sl.vercel.app/" 
                        className="text-blue-400 hover:text-blue-300 transition-colors m-4"
                        > 
                    {" "}
                    View Project → {" "}
                    </a>
                    </div>
                  </div>
                  <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                    <h3 className="text-xl font-bold mb-2"> DSA Full Stack Mentorship</h3>
                    <p className="text-gray-400 mb-4">
                        Full stack project developed during mentorship program, featuring user authentication, data visualization, and interactive learning modules.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {["JavaScript", "Express.js", "MongoDB"].map((tech, key) => (
                           <span
                            key={key}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                                >
                                    {tech}

                           </span> 
                           ))}
                    </div>
                    <div className="flex justify-between items-center">
                        <a 
                        href="https://dsa-mentorship-project.onrender.com/" 
                        className="text-blue-400 hover:text-blue-300 transition-colors m-4"
                        > 
                    {" "}
                    View Project → {" "}
                    </a>
                    </div>
                  </div>
                  <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                    <h3 className="text-xl font-bold mb-2"> Event Management Website</h3>
                    <p className="text-gray-400 mb-4">
                        A responsive event management website that allows users to create, manage, and RSVP to events, built with Html, CSS, and JavaScript.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {["Html", "Tailwindcss", "Bootstrap", "JavaScript"].map((tech, key) => (
                           <span
                            key={key}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                                >
                                    {tech}

                           </span> 
                           ))}
                    </div>
                    <div className="flex justify-between items-center">
                        <a 
                        href="https://eventpro-web.netlify.app/" 
                        className="text-blue-400 hover:text-blue-300 transition-colors m-4"
                        > 
                    {" "}
                    View Project → {" "}
                    </a>
                    </div>
                  </div>
               </div>
            </div>
            </RevealOnScroll>
    </section>
    );
    
};