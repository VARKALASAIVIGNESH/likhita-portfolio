import { TrendingUp, Database, Users } from "lucide-react";

const impactMetrics = [
  {
    icon: TrendingUp,
    value: "10x",
    label: "Social Media Growth",
  },
  {
    icon: Database,
    value: "80+",
    label: "Datasets Analyzed",
  },
  {
    icon: Users,
    value: "10+",
    label: "Team Members Led",
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Proven Business Impact
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Certified in Google Data Analytics & Project Management with a track record of 
            delivering measurable results through data-driven strategies and technical excellence.
          </p>
        </div>

        {/* Impact Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {impactMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="glass rounded-2xl p-8 border border-accent/20 hover:border-accent/40 hover:shadow-lg transition-all duration-300 text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Icon size={40} className="text-accent mx-auto mb-4" />
                <div className="text-4xl font-bold text-foreground mb-2">{metric.value}</div>
                <div className="text-sm text-muted-foreground">{metric.label}</div>
              </div>
            );
          })}
        </div>

        {/* About Content */}
        <div className="glass rounded-3xl p-8 md:p-12 border border-accent/20 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <h3 className="text-2xl font-bold text-foreground mb-6">Who I Am</h3>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I'm a passionate Data Analyst and aspiring Data Scientist with a strong foundation in 
              transforming complex data into actionable business insights. Currently pursuing my B.Tech 
              in Computer Science and Information Technology, I combine academic excellence (9.20 CGPA) 
              with hands-on professional experience.
            </p>
            <p>
              My journey in data analytics has been marked by meaningful contributions across diverse 
              domains—from healthcare analytics at Jenzy Meditech to predictive modeling at Evoastra Ventures. 
              I specialize in leveraging Python, SQL, and visualization tools to uncover patterns that 
              drive strategic decision-making.
            </p>
            <p>
              Beyond technical skills, I'm deeply committed to leadership and community impact. As a 
              Project Manager, I've successfully led cross-functional teams, and as an Active Listener 
              at 7 Cups, I've provided empathetic support to hundreds of individuals, embodying the 
              intersection of data and human-centered problem solving.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
