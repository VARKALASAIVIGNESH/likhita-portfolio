import { useEffect, useRef, useState } from "react";
import { Code2, Briefcase, FolderKanban, GraduationCap, Award, Mail } from "lucide-react";
import portraitImage from "@/assets/likhita-portrait.jpg";

interface OrbitNode {
  id: string;
  label: string;
  icon: React.ElementType;
  tooltip: string;
  targetSection: string;
}

const nodes: OrbitNode[] = [
  { id: "skills", label: "Skills", icon: Code2, tooltip: "Core Expertise & Toolkit", targetSection: "skills" },
  { id: "experience", label: "Experience", icon: Briefcase, tooltip: "Professional Journey", targetSection: "experience" },
  { id: "projects", label: "Projects", icon: FolderKanban, tooltip: "Key Projects & Case Studies", targetSection: "projects" },
  { id: "education", label: "Education", icon: GraduationCap, tooltip: "Academic Background", targetSection: "education" },
  { id: "certifications", label: "Certs", icon: Award, tooltip: "Certifications & Achievements", targetSection: "certifications" },
  { id: "contact", label: "Contact", icon: Mail, tooltip: "Get In Touch", targetSection: "contact" },
];

export const OrbitHero = () => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRadius = 220; // Increased by ~22%
  const [rotationSpeed] = useState(() => 
    nodes.map(() => 0.0005 + Math.random() * 0.0003) // Varying speeds for organic motion
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      setMousePosition({
        x: (e.clientX - centerX) / 50,
        y: (e.clientY - centerY) / 50,
      });
    };

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  const handleNodeClick = (targetSection: string) => {
    const element = document.getElementById(targetSection);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      element.classList.add("highlight-section");
      setTimeout(() => element.classList.remove("highlight-section"), 2000);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-20">
      {/* Ambient background with data science visual */}
      <div className="absolute inset-0 bg-gradient-to-br from-beige-light/40 via-background to-accent/5 pointer-events-none" />
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-1/2 h-1/2 bg-gradient-radial from-accent/20 to-transparent blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-1/2 h-1/2 bg-gradient-radial from-beige/30 to-transparent blur-3xl" />
      </div>
      
      <div 
        ref={containerRef}
        className="relative w-full max-w-2xl mx-auto"
        style={{
          transform: `perspective(1000px) rotateX(${mousePosition.y * 2}deg) rotateY(${mousePosition.x * 2}deg)`,
          transition: "transform 0.3s ease-out",
        }}
      >
        {/* Central circle */}
        <div className="relative flex flex-col items-center justify-center z-10">
          {/* Outer glow rings */}
          <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full border border-beige/30 animate-pulse opacity-40" />
          <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full border border-accent/20 animate-pulse opacity-30" style={{ animationDelay: "1s" }} />
          
          <div className="glass relative w-56 h-56 md:w-72 md:h-72 rounded-full border-2 border-accent/30 shadow-2xl flex flex-col items-center justify-center overflow-hidden group hover:border-accent/60 hover:shadow-[0_0_40px_rgba(69,183,209,0.3)] transition-all duration-500">
            <img 
              src={portraitImage} 
              alt="Likhita Mehar - Data Analyst" 
              className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
            <div className="relative z-10 text-center px-6 mt-auto mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-1 drop-shadow-lg">
                Likhita Mehar
              </h1>
              <p className="text-sm md:text-base text-white/90 font-medium drop-shadow">
                Data Analyst & Aspiring Data Scientist
              </p>
            </div>
          </div>

          {/* Desktop: Orbiting nodes */}
          <div className="hidden md:block absolute inset-0">
            {nodes.map((node, index) => {
              const angle = (index / nodes.length) * 2 * Math.PI - Math.PI / 2;
              const x = Math.cos(angle) * orbitRadius;
              const y = Math.sin(angle) * orbitRadius;
              const Icon = node.icon;
              const isHovered = hoveredNode === node.id;

              return (
                  <button
                  key={node.id}
                  className="absolute top-1/2 left-1/2 group animate-float"
                  style={{
                    transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                    animationDelay: `${index * 0.2}s`,
                  }}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => handleNodeClick(node.targetSection)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleNodeClick(node.targetSection);
                    }
                  }}
                  tabIndex={0}
                  aria-label={`Navigate to ${node.label}: ${node.tooltip}`}
                >
                  {/* Connection line */}
                  <svg
                    className="absolute top-1/2 left-1/2 pointer-events-none"
                    style={{
                      width: `${orbitRadius * 2}px`,
                      height: `${orbitRadius * 2}px`,
                      transform: `translate(-50%, -50%) translate(${-x}px, ${-y}px)`,
                    }}
                  >
                    <line
                      x1={orbitRadius}
                      y1={orbitRadius}
                      x2={orbitRadius + x}
                      y2={orbitRadius + y}
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-accent/20 group-hover:text-accent/40 transition-colors duration-300"
                      strokeDasharray="4 4"
                    />
                  </svg>

                  {/* Node */}
                  <div
                    className={`
                      relative w-16 h-16 rounded-full glass border-2 border-accent/30
                      flex items-center justify-center
                      hover:border-accent hover:scale-110 hover:shadow-[0_0_24px_rgba(69,183,209,0.4)]
                      focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2
                      transition-all duration-300 cursor-pointer
                      ${isHovered ? "bg-accent text-white shadow-[0_0_20px_rgba(69,183,209,0.5)]" : "bg-card text-accent"}
                    `}
                    style={{
                      boxShadow: isHovered ? "0 4px 16px rgba(0,0,0,0.1), 0 0 20px rgba(69,183,209,0.3)" : "0 2px 8px rgba(0,0,0,0.05)",
                    }}
                  >
                    <Icon size={24} className="relative z-10" />
                  </div>

                  {/* Tooltip */}
                  {isHovered && (
                    <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 whitespace-nowrap z-50 animate-fade-in">
                      <div className="glass rounded-lg px-4 py-2 border border-accent/20 shadow-xl">
                        <p className="text-sm font-semibold text-foreground">{node.label}</p>
                        <p className="text-xs text-muted-foreground">{node.tooltip}</p>
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile: Stacked nodes below */}
          <div className="md:hidden mt-12 grid grid-cols-3 gap-4 w-full max-w-sm">
            {nodes.map((node) => {
              const Icon = node.icon;
              return (
                <button
                  key={node.id}
                  onClick={() => handleNodeClick(node.targetSection)}
                  className="flex flex-col items-center gap-2 p-4 glass rounded-2xl border border-accent/20 hover:border-accent hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent"
                  aria-label={`Navigate to ${node.label}`}
                >
                  <Icon size={24} className="text-accent" />
                  <span className="text-xs font-medium text-foreground">{node.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tagline below orbit */}
        <div className="text-center mt-16 md:mt-24 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-3">
            Transforming Data into Strategic Insights
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Certified data analyst with proven impact: 10x social media growth, 80+ datasets analyzed, 
            and leadership of 10-member teams across 5 data-driven projects.
          </p>
        </div>
      </div>
    </section>
  );
};
