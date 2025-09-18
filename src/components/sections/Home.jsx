import { RevealOnScroll } from "../RevealOnScroll";

export const Home = () => {
    return (
        <section 
    id="home"
    className="min-h-screen flex items-center justify-center relative"
    >
        <RevealOnScroll>
        <div className="text-center z-10 px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to bg-purple-800 bg-clip-text text-transparent leading-right">
                Hi, I'm Tron Tech
            </h1>

            <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
               I'm a passionate frontend developer specializing in building exceptional digital experiences.
               My goal is to create beautiful, functional, and user-friendly websites that give solutions and create a lasting impression.
            </p>
            <div className="flex justify-center space-x-4">
                <a href="#projects" className="bg-purple-900 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5
                hover:shadow-[0_0_15px_rgba(151, 4, 114, 0.4)]">
                    View Projects
                </a>

                <a href="#contact" className="border border-purple-500/50 text-purple-800 py-3 px-6 rounded font-medium transition-all duration-200
                 hover:-translate-y-0.5
                hover:shadow-[0_0_15px_rgba(151, 4, 114, 0.4)] hover:bg-purple-900/10">
                    Contact Me
                </a>
            </div>
        </div>
        </RevealOnScroll>
    </section>
    );  
};