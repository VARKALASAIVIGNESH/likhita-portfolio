import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    company: "Jenzy Meditech",
    role: "Data Analyst Intern",
    period: "Nov 2024 - Feb 2025",
    description: "Healthcare analytics and operational optimization",
    achievements: [
      "Extracted, cleaned, and analyzed datasets using Python (Pandas, NumPy) to improve data quality by 25%",
      "Built interactive dashboards in Power BI for patient demographics and KPIs, supporting leadership decisions",
      "Conducted trend analysis on patient outcomes, identifying 3 key improvement opportunities",
      "Collaborated with cross-functional teams to streamline data collection processes",
    ],
  },
  {
    company: "Evoastra Ventures",
    role: "Data Scientist Intern",
    period: "Oct 2024 - Nov 2024",
    description: "Machine learning and predictive modeling",
    achievements: [
      "Developed and evaluated ML models (logistic regression, decision trees, random forests) for business predictions",
      "Performed exploratory data analysis (EDA) to identify patterns and correlations in large datasets",
      "Visualized insights using Matplotlib and Seaborn to communicate findings to stakeholders",
      "Implemented data preprocessing pipelines to ensure model accuracy and reliability",
    ],
  },
  {
    company: "SpaceECE",
    role: "Project Manager Intern",
    period: "Mar 2024 - Aug 2024",
    description: "Agile project management and team leadership",
    achievements: [
      "Led a 10-member cross-functional team to complete 5 data-driven projects using Agile methodologies",
      "Managed project sprints using JIRA, ensuring on-time delivery and maintaining 95% sprint completion rate",
      "Facilitated daily stand-ups, sprint planning, and retrospective meetings to optimize team performance",
      "Coordinated between technical and non-technical stakeholders, improving communication efficiency by 40%",
      "Implemented project tracking dashboards and reporting systems for real-time progress monitoring",
    ],
  },
  {
    company: "Ship Haven (SpaceECE)",
    role: "Data Analyst Intern",
    period: "Feb 2024 - Jun 2024",
    description: "Social media analytics and growth strategy",
    achievements: [
      "Analyzed social media metrics and user engagement data, increasing reach by 10x",
      "Created automated reports using Excel and Google Sheets to track campaign performance",
      "Identified content trends that boosted audience interaction by 40%",
      "Provided actionable recommendations that informed marketing strategy decisions",
    ],
  },
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Professional Journey
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Proven track record of delivering data-driven insights across healthcare, 
            tech startups, and social media analytics.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-accent/20" />

          {/* Experience entries */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.company}
                className="relative animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-8 top-8 w-4 h-4 rounded-full bg-accent border-4 border-background -translate-x-1/2 z-10" />

                <div className="md:ml-20">
                  <div className="glass rounded-2xl p-8 border border-accent/20 hover:border-accent/40 hover:shadow-xl transition-all duration-300">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground mb-1">{exp.role}</h3>
                        <div className="flex items-center gap-2 text-accent font-semibold mb-2">
                          <Briefcase size={18} />
                          <span>{exp.company}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{exp.description}</p>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground text-sm whitespace-nowrap">
                        <Calendar size={16} />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex gap-3 text-muted-foreground">
                          <span className="text-accent mt-1.5">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
