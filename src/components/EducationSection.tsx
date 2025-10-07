import { GraduationCap, Award, MessageCircleHeart, Mic2 } from "lucide-react";

const education = {
  degree: "B.Tech in Computer Science and Information Technology",
  institution: "Malla Reddy College of Engineering & Technology",
  period: "Nov 2022 - Jun 2026",
  cgpa: "9.20",
};

const certifications = [
  {
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google / Coursera",
    icon: Award,
    link: "https://www.coursera.org/account/accomplishments/specialization/2TN2NOLXQU9L",
  },
  {
    title: "Google Project Management Professional Certificate",
    issuer: "Google / Coursera",
    icon: Award,
    link: "https://www.coursera.org/account/accomplishments/specialization/certificate/KKZS8AJTDAZQ",
  },
];

const extracurricular = [
  {
    title: "Active Listener at 7 Cups",
    description: "Provided empathetic emotional support to 100+ individuals, offering a safe space for sharing concerns and challenges.",
    icon: MessageCircleHeart,
  },
  {
    title: "Host & Organizer - DevFest 2024",
    description: "Led event coordination for a major tech conference, managing logistics and engaging with 200+ attendees.",
    icon: Mic2,
  },
];

export const EducationSection = () => {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Education & Achievements
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Academic excellence combined with industry-recognized certifications 
            and meaningful community contributions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Education */}
          <div className="glass rounded-2xl p-8 border border-accent/20 hover:border-accent/40 hover:shadow-xl transition-all duration-300 animate-fade-in-up">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <GraduationCap size={28} className="text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground mb-2">Academic Background</h3>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-1">{education.degree}</h4>
                <p className="text-accent font-medium mb-1">{education.institution}</p>
                <p className="text-sm text-muted-foreground">{education.period}</p>
              </div>
              
              <div className="p-4 bg-accent/5 rounded-xl border border-accent/20">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Current CGPA</span>
                  <span className="text-3xl font-bold text-accent">{education.cgpa}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div 
            id="certifications"
            className="glass rounded-2xl p-8 border border-accent/20 hover:border-accent/40 hover:shadow-xl transition-all duration-300 animate-fade-in-up scroll-mt-16"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <Award size={28} className="text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground mb-2">Certifications</h3>
              </div>
            </div>
            
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <a
                  key={cert.title}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 bg-accent/5 rounded-xl border border-accent/20 hover:border-accent/40 hover:bg-accent/10 transition-all duration-300 group"
                >
                  <h4 className="font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">{cert.title}</h4>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  <p className="text-xs text-accent mt-2 opacity-0 group-hover:opacity-100 transition-opacity">Click to view certificate →</p>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Extracurricular */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Extracurricular & Leadership
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {extracurricular.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div
                  key={activity.title}
                  className="glass rounded-2xl p-6 border border-accent/20 hover:border-accent/40 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                      <Icon size={24} className="text-accent" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">{activity.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {activity.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
