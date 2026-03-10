import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectCard, { ProjectType } from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";

const dummyProjects: ProjectType[] = [
  {
    title: "EcoTrack Dashboard",
    description: "A comprehensive analytics dashboard for tracking personal carbon footprint and eco-friendly habits. Built with Next.js App Router and complex charting.",
    tags: ["Next.js", "Tailwind", "D3.js"],
    link: "https://example.com/demo1",
    github: "https://github.com/example/demo1"
  },
  {
    title: "Aura Commerce",
    description: "Headless e-commerce storefront with instantaneous page transitions. Includes custom Stripe integration and complex state management.",
    tags: ["React", "Framer Motion", "Stripe"],
    link: "https://example.com/demo2",
  },
  {
    title: "SecureVault API",
    description: "High-performance, secure document sharing API utilizing end-to-end encryption. Scalable architecture built for handling high concurrency.",
    tags: ["Node.js", "Redis", "Cryptography"],
    github: "https://github.com/example/demo3"
  }
];

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main className="flex-1 w-full flex flex-col items-center">
        <Hero />
        
        {/* Work Section */}
        <section id="work" className="w-full py-24 border-t border-white/5 relative">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Featured Work</h2>
              <div className="w-20 h-1 bg-emerald-500 rounded-full" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {dummyProjects.map((project, idx) => (
                <ProjectCard key={idx} project={project} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="w-full py-24 border-t border-white/5 relative">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-bold text-white mb-4">Get in Touch</h2>
              <div className="w-20 h-1 bg-emerald-500 rounded-full mx-auto" />
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      
      <footer className="w-full py-6 border-t border-white/10 text-center">
        <p className="text-sm text-neutral-500">
          © {new Date().getFullYear()} John Doe. Built with Next.js and Tailwind.
        </p>
      </footer>
    </>
  );
}
