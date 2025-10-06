import { Code, Database, Wrench } from "lucide-react";

const skillCategories = [
  {
    category: "Programming",
    icon: Code,
    skills: ["Python", "SQL", "R", "Java"],
  },
  {
    category: "Data & ML",
    icon: Database,
    skills: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Machine Learning",
      "EDA",
      "Predictive Modeling",
    ],
  },
  {
    category: "Tools",
    icon: Wrench,
    skills: [
      "Power BI",
      "Tableau",
      "MS Excel",
      "JIRA",
      "Git",
      "Google Workspace",
    ],
  },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Core Expertise & Toolkit
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive technical foundation spanning programming, data analysis, 
            machine learning, and industry-standard tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={category.category}
                className="glass rounded-2xl p-8 border border-accent/20 hover:border-accent/40 hover:shadow-xl transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Icon size={24} className="text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{category.category}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-accent/10 text-accent rounded-lg text-sm font-medium hover:bg-accent hover:text-white transition-colors duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Competencies */}
        <div className="mt-12 text-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">Additional Expertise:</span> Pivot Tables, 
            VLOOKUP, Data Visualization, Statistical Analysis, A/B Testing, ETL Processes, 
            Data Cleaning & Preprocessing
          </p>
        </div>
      </div>
    </section>
  );
};
