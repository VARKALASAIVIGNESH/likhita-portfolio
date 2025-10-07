import { Mail, Linkedin, Github } from "lucide-react";
import { toast } from "sonner";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "likhitamehar30@gmail.com",
    href: "mailto:likhitamehar30@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/likhita-mehar-0a882127a/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/LikhitaMehar",
    href: "https://github.com/LikhitaMehar",
  },
];

export const ContactSection = () => {

  const copyEmail = () => {
    navigator.clipboard.writeText("likhitamehar30@gmail.com");
    toast.success("Email copied to clipboard!");
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Let's Connect
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, collaborations, 
            or just having a conversation about data and technology.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Links */}
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="text-2xl font-bold text-foreground mb-6 text-center">Get in Touch</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {contactLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.label !== "Email" ? "_blank" : undefined}
                    rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                    className="glass rounded-2xl p-6 border border-accent/20 hover:border-accent/40 hover:shadow-lg transition-all duration-300 flex flex-col items-center gap-4 group text-center"
                    onClick={link.label === "Email" ? (e) => { e.preventDefault(); copyEmail(); } : undefined}
                  >
                    <div className="w-14 h-14 rounded-xl bg-accent/10 group-hover:bg-accent flex items-center justify-center shrink-0 transition-colors duration-300">
                      <Icon size={24} className="text-accent group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-muted-foreground mb-1">{link.label}</div>
                      <div className="font-medium text-foreground group-hover:text-accent transition-colors">
                        {link.value}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="glass rounded-2xl p-6 border border-accent/20 mt-8 text-center">
              <h4 className="font-semibold text-foreground mb-3">Open to Opportunities</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Currently seeking full-time roles in Data Analytics, Data Science, or related fields. 
                Available for freelance projects and consulting engagements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
