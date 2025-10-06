import { ExternalLink, Github, TrendingUp, Brain } from "lucide-react";

const projects = [
  {
    title: "HR KPI Analysis Using Python",
    icon: TrendingUp,
    description: "Comprehensive employee retention and performance analysis",
    details: [
      "Analyzed 1,000+ employee records to identify attrition patterns and retention drivers",
      "Built predictive models to forecast employee turnover with 85% accuracy",
      "Created interactive visualizations showcasing salary trends, performance ratings, and tenure analysis",
      "Delivered actionable insights that informed HR policy recommendations",
    ],
    metrics: {
      records: "1,000+",
      accuracy: "85%",
      insights: "12 Key",
    },
    github: "https://github.com/LikhitaMehar/",
    tags: ["Python", "Pandas", "Machine Learning", "Data Visualization"],
  },
  {
    title: "Dataset Analyzer Using Llama Models",
    icon: Brain,
    description: "AI-powered data preprocessing and intelligent chart generation",
    details: [
      "Developed an automated data analysis tool leveraging Llama language models",
      "Implemented intelligent data cleaning, missing value imputation, and outlier detection",
      "Generated context-aware visualizations and statistical summaries automatically",
      "Reduced data preprocessing time by 60% while maintaining analysis quality",
    ],
    metrics: {
      automation: "60%",
      charts: "Auto-gen",
      quality: "High",
    },
    github: "https://github.com/LikhitaMehar/",
    tags: ["Python", "Llama AI", "NLP", "Automation"],
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Key Projects & Case Studies
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcasing data-driven solutions that combine technical expertise 
            with business impact and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={project.title}
                className="glass rounded-2xl p-8 border border-accent/20 hover:border-accent/40 hover:shadow-xl transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <Icon size={28} className="text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground">{project.description}</p>
                  </div>
                </div>

                {/* Details */}
                <ul className="space-y-2 mb-6">
                  {project.details.map((detail, i) => (
                    <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="text-accent mt-1">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-accent/5 rounded-xl">
                  {Object.entries(project.metrics).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-lg font-bold text-accent mb-1">{value}</div>
                      <div className="text-xs text-muted-foreground capitalize">{key}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-accent/10 text-accent rounded-lg text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors text-sm font-medium"
                  >
                    <Github size={16} />
                    View Code
                  </a>
                  <button className="flex items-center gap-2 px-4 py-2 border border-accent text-accent rounded-lg hover:bg-accent hover:text-white transition-colors text-sm font-medium">
                    <ExternalLink size={16} />
                    Case Study
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* GitHub CTA */}
        <div className="mt-12 text-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <a
            href="https://github.com/LikhitaMehar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-xl hover:bg-foreground/90 transition-colors font-medium"
          >
            <Github size={20} />
            Explore More Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};
