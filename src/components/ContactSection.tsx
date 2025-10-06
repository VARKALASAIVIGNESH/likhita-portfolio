import { useState } from "react";
import { Mail, Linkedin, Github, Send, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
    href: "https://www.linkedin.com/in/likhita-mehar",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/LikhitaMehar",
    href: "https://github.com/LikhitaMehar",
  },
];

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // For now, open default email client with pre-filled data
    const mailtoLink = `mailto:likhitamehar30@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(
      formData.name
    )}&body=${encodeURIComponent(formData.message + "\n\nFrom: " + formData.email)}`;
    
    window.location.href = mailtoLink;
    
    toast.success("Opening email client...", {
      description: "Your message will be sent via your default email app.",
    });

    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Links */}
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="text-2xl font-bold text-foreground mb-6">Get in Touch</h3>
            
            {contactLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label !== "Email" ? "_blank" : undefined}
                  rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                  className="glass rounded-2xl p-6 border border-accent/20 hover:border-accent/40 hover:shadow-lg transition-all duration-300 flex items-center gap-4 group"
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

            <div className="glass rounded-2xl p-6 border border-accent/20 mt-8">
              <h4 className="font-semibold text-foreground mb-3">Open to Opportunities</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Currently seeking full-time roles in Data Analytics, Data Science, or related fields. 
                Available for freelance projects and consulting engagements.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <div className="glass rounded-2xl p-8 border border-accent/20">
              <h3 className="text-2xl font-bold text-foreground mb-6">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Your Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full resize-none"
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-accent hover:bg-accent/90 text-white"
                >
                  {isSubmitting ? (
                    <>
                      <Check className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
