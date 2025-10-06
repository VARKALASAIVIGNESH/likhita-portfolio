import { Heart, ArrowUp } from "lucide-react";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-foreground text-background py-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-3">Likhita Mehar</h3>
            <p className="text-background/70 text-sm leading-relaxed">
              Data Analyst & Aspiring Data Scientist passionate about transforming 
              data into strategic insights and driving business impact.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-accent transition-colors text-sm"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.querySelector(link.href);
                      element?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Connect</h4>
            <div className="space-y-2 text-sm">
              <a
                href="mailto:likhitamehar30@gmail.com"
                className="block text-background/70 hover:text-accent transition-colors"
              >
                likhitamehar30@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/likhita-mehar"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-background/70 hover:text-accent transition-colors"
              >
                LinkedIn Profile
              </a>
              <a
                href="https://github.com/LikhitaMehar"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-background/70 hover:text-accent transition-colors"
              >
                GitHub Profile
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/70 text-sm flex items-center gap-1">
            © {currentYear} Likhita Mehar. Built with 
            <Heart size={14} className="text-accent inline fill-accent" />
            and passion for data.
          </p>
          
          <button
            onClick={scrollToTop}
            className="p-2 bg-accent rounded-lg hover:bg-accent/90 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-foreground"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};
