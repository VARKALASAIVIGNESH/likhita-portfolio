import { Code, Database, Wrench } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { useState } from "react";

const skillCategories = [
  {
    category: "Programming",
    icon: Code,
    skills: ["Python", "SQL", "R", "Java"],
    color: "hsl(239, 100.00%, 83.90%)", // Warm brown
    value: 25,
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
    color: "hsl(40, 96.80%, 75.30%)", // Beige
    value: 40,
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
    color: "hsl(0, 100.00%, 75.30%)", // Darker brown
    value: 35,
  },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="glass rounded-xl p-4 border border-accent/20 shadow-xl">
        <p className="font-bold text-foreground mb-2">{data.category}</p>
        <div className="flex flex-wrap gap-1.5">
          {data.skills.map((skill: string) => (
            <span
              key={skill}
              className="px-2 py-0.5 rounded text-xs"
              style={{
                backgroundColor: "rgba(40, 116, 166, 0.1)",   // Light blue background
                color: "#2874A6",                               // Blue text
                border: "1.5px solid #2874A6",                  // Blue border
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export const SkillsSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="skills"
      className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16 bg-beige-light/30"
    >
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Interactive Pie Chart */}
          <div className="glass rounded-2xl p-8 border border-accent/20 hover:shadow-xl transition-all duration-300 animate-fade-in-up">
            <h3 className="text-xl font-bold text-foreground mb-6 text-center">
              Skills Distribution
            </h3>
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={skillCategories}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  innerRadius={60}
                  fill="#8884d8"
                  dataKey="value"
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  animationBegin={0}
                  animationDuration={800}
                >
                  {skillCategories.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color}
                      opacity={activeIndex === null || activeIndex === index ? 1 : 0.6}
                      className="transition-opacity duration-300 cursor-pointer"
                      style={{
                        filter: activeIndex === index ? "drop-shadow(0 0 8px rgba(0,0,0,0.3))" : "none",
                        transform: activeIndex === index ? "scale(1.05)" : "scale(1)",
                      }}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value, entry: any) => (
                    <span className="text-sm font-medium text-foreground">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Skill Category Cards */}
          <div className="grid grid-cols-1 gap-6">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.category}
                  className="glass rounded-2xl p-6 border border-accent/20 hover:border-accent/40 hover:shadow-lg transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: category.color + "33" }}
                    >
                      <Icon size={20} style={{ color: category.color }} />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">{category.category}</h3>
                    <span className="ml-auto text-sm font-semibold" style={{ color: "#2874A6" }}>
                      {category.value}%
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-lg text-sm font-medium hover:text-white transition-colors duration-200 cursor-default"
                        style={{
                          backgroundColor: "rgba(40, 116, 166, 0.1)", // Light blue background
                          color: "#2874A6",                             // Blue text
                          border: "1.5px solid #2874A6",                // Blue border
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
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
