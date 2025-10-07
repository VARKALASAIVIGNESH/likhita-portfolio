// import { ExternalLink, Github, TrendingUp, Brain } from "lucide-react";
// import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

// const projects = [
//   {
//     title: "HR KPI Analysis Using Python",
//     icon: TrendingUp,
//     description: "Comprehensive employee retention and performance analysis",
//     details: [
//       "Analyzed 1,000+ employee records to identify attrition patterns and retention drivers",
//       "Built predictive models to forecast employee turnover with 85% accuracy",
//       "Created interactive visualizations showcasing salary trends, performance ratings, and tenure analysis",
//       "Delivered actionable insights that informed HR policy recommendations",
//     ],
//     metrics: {
//       records: "1,000+",
//       accuracy: "85%",
//       insights: "12 Key",
//     },
//     chartData: [
//       { name: "Jan", retention: 92 },
//       { name: "Feb", retention: 89 },
//       { name: "Mar", retention: 85 },
//       { name: "Apr", retention: 88 },
//       { name: "May", retention: 91 },
//       { name: "Jun", retention: 93 },
//     ],
//     chartType: "line",
//     github: "https://github.com/LikhitaMehar/",
//     tags: ["Python", "Pandas", "Machine Learning", "Data Visualization"],
//   },
//   {
//     title: "Dataset Analyzer Using Llama Models",
//     icon: Brain,
//     description: "AI-powered data preprocessing and intelligent chart generation",
//     details: [
//       "Developed an automated data analysis tool leveraging Llama language models",
//       "Implemented intelligent data cleaning, missing value imputation, and outlier detection",
//       "Generated context-aware visualizations and statistical summaries automatically",
//       "Reduced data preprocessing time by 60% while maintaining analysis quality",
//     ],
//     metrics: {
//       automation: "60%",
//       charts: "Auto-gen",
//       quality: "High",
//     },
//     chartData: [
//       { name: "Data Cleaning", time: 45 },
//       { name: "Analysis", time: 72 },
//       { name: "Visualization", time: 88 },
//       { name: "Reporting", time: 65 },
//     ],
//     chartType: "bar",
//     github: "https://github.com/LikhitaMehar/",
//     video: "https://www.linkedin.com/posts/likhita-mehar-0a882127a_datascience-ai-chatbot-activity-7371064781925130240-XXM0?utm_source=share&utm_medium=member_desktop&rcm=ACoAADt6HYgBw_RMQRZY_jaWM_O9Hzd_1ybp8no",
//     tags: ["Python", "Llama AI", "NLP", "Automation"],
//   },
// ];

// const CustomTooltip = ({ active, payload }: any) => {
//   if (active && payload && payload.length) {
//     return (
//       <div className="glass rounded-lg p-3 border border-accent/20 shadow-lg">
//         <p className="text-sm font-semibold text-foreground">{payload[0].name}</p>
//         <p className="text-sm text-accent">{payload[0].value}%</p>
//       </div>
//     );
//   }
//   return null;
// };

// export const ProjectsSection = () => {
//   return (
//     <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16 bg-secondary/30">
//       <div className="max-w-6xl mx-auto">
//         <div className="text-center mb-16 animate-fade-in-up">
//           <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
//             Key Projects & Case Studies
//           </h2>
//           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//             Showcasing data-driven solutions that combine technical expertise 
//             with business impact and innovation.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {projects.map((project, index) => {
//             const Icon = project.icon;
//             return (
//               <div
//                 key={project.title}
//                 className="glass rounded-2xl p-8 border border-accent/20 hover:border-accent/40 hover:shadow-xl transition-all duration-300 animate-fade-in-up"
//                 style={{ animationDelay: `${index * 0.15}s` }}
//               >
//                 {/* Header */}
//                 <div className="flex items-start gap-4 mb-6">
//                   <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
//                     <Icon size={28} className="text-accent" />
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
//                     <p className="text-sm text-muted-foreground">{project.description}</p>
//                   </div>
//                 </div>

//                 {/* Details */}
//                 <ul className="space-y-2 mb-6">
//                   {project.details.map((detail, i) => (
//                     <li key={i} className="flex gap-3 text-sm text-muted-foreground">
//                       <span className="text-accent mt-1">•</span>
//                       <span>{detail}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 {/* Chart Visualization */}
//                 <div className="mb-6 p-4 bg-beige-light/50 rounded-xl border border-beige-dark/30">
//                   <ResponsiveContainer width="100%" height={180}>
//                     {project.chartType === "line" ? (
//                       <LineChart data={project.chartData}>
//                         <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 35%, 85%)" />
//                         <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(215, 10%, 40%)" }} />
//                         <YAxis tick={{ fontSize: 12, fill: "hsl(215, 10%, 40%)" }} />
//                         <Tooltip content={<CustomTooltip />} />
//                         <Line
//                           type="monotone"
//                           dataKey="retention"
//                           stroke="hsl(220, 70%, 50%)"
//                           strokeWidth={3}
//                           dot={{ fill: "hsl(220, 70%, 50%)", r: 4 }}
//                           activeDot={{ r: 6 }}
//                         />
//                       </LineChart>
//                     ) : (
//                       <BarChart data={project.chartData}>
//                         <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 35%, 85%)" />
//                         <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(215, 10%, 40%)" }} />
//                         <YAxis tick={{ fontSize: 12, fill: "hsl(215, 10%, 40%)" }} />
//                         <Tooltip content={<CustomTooltip />} />
//                         <Bar dataKey="time" radius={[8, 8, 0, 0]}>
//                           {project.chartData.map((entry, index) => {
//                             const colors = [
//                               "hsl(220, 70%, 50%)", // Blue
//                               "hsl(120, 60%, 50%)", // Green
//                               "hsl(30, 80%, 60%)",  // Orange
//                               "hsl(280, 60%, 60%)", // Purple
//                             ];
//                             return (
//                               <Cell
//                                 key={`cell-${index}`}
//                                 fill={colors[index % colors.length]}
//                               />
//                             );
//                           })}
//                         </Bar>
//                       </BarChart>
//                     )}
//                   </ResponsiveContainer>
//                 </div>

//                 {/* Metrics */}
//                 <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-hsl(40,40%,85%)/50 rounded-xl">
//                   {Object.entries(project.metrics).map(([key, value]) => (
//                     <div key={key} className="text-center">
//                       <div className="text-lg font-bold text-hsl(40,50%,50%) mb-1">{value}</div>
//                       <div className="text-xs text-muted-foreground capitalize">{key}</div>
//                     </div>
//                   ))}
//                 </div>

//                 {/* Tags */}
//                 <div className="flex flex-wrap gap-2 mb-6">
//                   {project.tags.map((tag) => (
//                     <span
//                       key={tag}
//                       className="px-3 py-1 bg-hsl(40,40%,85%)/50 text-hsl(40,50%,50%) border border-hsl(40,50%,50%) rounded-lg text-xs font-medium hover:scale-105 hover:shadow-md transition-all duration-200"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>

//                 {/* Links */}
//                 <div className="flex gap-3">
//                   <a
//                     href={project.github}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex items-center gap-2 px-4 py-2 bg-hsl(40,50%,50%) text-white rounded-lg hover:bg-hsl(40,50%,45%) transition-colors text-sm font-medium"
//                   >
//                     <Github size={16} />
//                     View Code
//                   </a>
//                   <a
//                     href={project.title === "HR KPI Analysis Using Python" ? project.github : project.video}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex items-center gap-2 px-4 py-2 border border-hsl(40,50%,50%) text-black rounded-lg hover:bg-hsl(40,50%,50%) hover:text-black transition-colors text-sm font-medium"
//                   >
//                     <ExternalLink size={16} />
//                     Watch Video
//                   </a>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* GitHub CTA */}
//         <div className="mt-12 text-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
//           <a
//             href="https://github.com/LikhitaMehar"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-xl hover:bg-foreground/90 transition-colors font-medium"
//           >
//             <Github size={20} />
//             Explore More Projects on GitHub
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// };
import { ExternalLink, Github, TrendingUp, Brain } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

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
    chartData: [
      { name: "Jan", retention: 92 },
      { name: "Feb", retention: 89 },
      { name: "Mar", retention: 85 },
      { name: "Apr", retention: 88 },
      { name: "May", retention: 91 },
      { name: "Jun", retention: 93 },
    ],
    chartType: "line",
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
    chartData: [
      { name: "Data Cleaning", time: 45 },
      { name: "Analysis", time: 72 },
      { name: "Visualization", time: 88 },
      { name: "Reporting", time: 65 },
    ],
    chartType: "bar",
    github: "https://github.com/LikhitaMehar/",
    video: "https://www.linkedin.com/posts/likhita-mehar-0a882127a_datascience-ai-chatbot-activity-7371064781925130240-XXM0?utm_source=share&utm_medium=member_desktop&rcm=ACoAADt6HYgBw_RMQRZY_jaWM_O9Hzd_1ybp8no",
    tags: ["Python", "Llama AI", "NLP", "Automation"],
  },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-lg p-3 border border-accent/20 shadow-lg">
        <p className="text-sm font-semibold text-foreground">{payload[0].name}</p>
        <p className="text-sm text-accent">{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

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

                {/* Chart Visualization */}
                <div className="mb-6 p-4 bg-beige-light/50 rounded-xl border border-beige-dark/30">
                  <ResponsiveContainer width="100%" height={180}>
                    {project.chartType === "line" ? (
                      <LineChart data={project.chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 35%, 85%)" />
                        <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(215, 10%, 40%)" }} />
                        <YAxis tick={{ fontSize: 12, fill: "hsl(215, 10%, 40%)" }} />
                        <Tooltip content={<CustomTooltip />} />
                        <Line
                          type="monotone"
                          dataKey="retention"
                          stroke="hsl(220, 70%, 50%)"
                          strokeWidth={3}
                          dot={{ fill: "hsl(220, 70%, 50%)", r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    ) : (
                      <BarChart data={project.chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 35%, 85%)" />
                        <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(215, 10%, 40%)" }} />
                        <YAxis tick={{ fontSize: 12, fill: "hsl(215, 10%, 40%)" }} />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="time" radius={[8, 8, 0, 0]}>
                          {project.chartData.map((entry, index) => {
                            const colors = [
                              "hsl(220, 70%, 50%)", // Blue
                              "hsl(120, 60%, 50%)", // Green
                              "hsl(30, 80%, 60%)",  // Orange
                              "hsl(280, 60%, 60%)", // Purple
                            ];
                            return (
                              <Cell
                                key={`cell-${index}`}
                                fill={colors[index % colors.length]}
                              />
                            );
                          })}
                        </Bar>
                      </BarChart>
                    )}
                  </ResponsiveContainer>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-hsl(40,40%,85%)/50 rounded-xl">
                  {Object.entries(project.metrics).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-lg font-bold text-hsl(40,50%,50%) mb-1">{value}</div>
                      <div className="text-xs text-muted-foreground capitalize">{key}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-hsl(40,40%,85%)/50 text-hsl(40,50%,50%) border border-hsl(40,50%,50%) rounded-lg text-xs font-medium hover:scale-105 hover:shadow-md transition-all duration-200"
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
                    className="flex items-center gap-2 px-4 py-2 bg-hsl(40,50%,50%) text-white rounded-lg hover:bg-hsl(40,50%,45%) transition-colors text-sm font-medium"
                  >
                    <Github size={16} />
                    View Code
                  </a>
                  <a
                    href={project.title === "HR KPI Analysis Using Python" ? project.github : project.video}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border border-hsl(40,50%,50%) text-black rounded-lg hover:bg-hsl(40,50%,50%) hover:text-black transition-colors text-sm font-medium"
                  >
                    <ExternalLink size={16} />
                    {project.title === "HR KPI Analysis Using Python" ? "View GitHub Code" : "Watch Video"}
                  </a>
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