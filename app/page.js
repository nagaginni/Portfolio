"use client";
import Image from "next/image";

export default function Home() {
  const highlights = [
    {
      value: "5+",
      title: "Years of Experience",
      subtitle: "Healthcare analytics and reporting",
    },
    {
      value: "25%",
      title: "Efficiency Gain",
      subtitle: "Reporting automation improvement",
    },
    {
      value: "3.92",
      title: "Master's GPA",
      subtitle: "Health Data Science",
    },
    {
      value: "2",
      title: "Major Organizations",
      subtitle: "Optum and UnitedHealth Group",
    },
  ];

  const skillGroups = [
    {
      title: "Reporting & Visualization",
      skills: ["Power BI", "Tableau", "Excel", "Dashboard Design", "Scorecards"],
    },
    {
      title: "SQL & Data Handling",
      skills: ["SQL", "MySQL", "Snowflake", "Data Validation", "Reconciliation"],
    },
    {
      title: "Healthcare Domain",
      skills: ["Medical Claims", "Pharmacy Claims", "Healthcare Quality", "Utilization", "Population Health"],
    },
    {
      title: "Analytics & Statistics",
      skills: ["Python", "R", "SAS", "SPSS", "Regression", "Predictive Analytics"],
    },
  ];

  const projects = [
    {
      status: "ACTIVE",
      statusColor: "bg-emerald-500/15 text-emerald-300 border border-emerald-400/20",
      title: "Healthcare Performance Dashboarding",
      company: "Optum",
      description:
        "Built Power BI dashboards and Excel reporting assets that converted large healthcare datasets into leadership-ready insights for operations and performance monitoring.",
      tech: ["Power BI", "Excel", "SQL"],
      outcome: "Leadership-ready reporting",
    },
    {
      status: "COMPLETED",
      statusColor: "bg-cyan-500/15 text-cyan-300 border border-cyan-400/20",
      title: "Claims & Utilization Analysis",
      company: "UnitedHealth Group",
      description:
        "Analyzed medical and pharmacy claims data to identify healthcare quality patterns, utilization trends, and operational opportunities across healthcare programs.",
      tech: ["Claims Data", "SQL", "Excel"],
      outcome: "Better operational insight",
    },
    {
      status: "COMPLETED",
      statusColor: "bg-cyan-500/15 text-cyan-300 border border-cyan-400/20",
      title: "Automated Reporting Workflow",
      company: "Optum",
      description:
        "Streamlined recurring reporting and dashboard refresh processes to reduce manual effort and improve consistency of recurring analytics deliverables.",
      tech: ["Automation", "Power BI", "Reporting"],
      outcome: "25% efficiency improvement",
    },
    {
      status: "COMPLETED",
      statusColor: "bg-cyan-500/15 text-cyan-300 border border-cyan-400/20",
      title: "Executive Dashboard Reporting",
      company: "UnitedHealth Group",
      description:
        "Created Tableau dashboards, Excel scorecards, and executive summaries to communicate trends and performance metrics clearly to business stakeholders.",
      tech: ["Tableau", "Excel", "Visualization"],
      outcome: "Clear executive insight",
    },
  ];

  const experiences = [
    {
      role: "Data Analyst",
      company: "Optum",
      time: "November 2023 – Present",
      location: "Saint Louis, MO",
      bullets: [
        "Perform detailed analysis of large-scale healthcare datasets to identify trends, care opportunities, utilization patterns, and areas for cost and performance improvement",
        "Develop and maintain Power BI dashboards and Excel-based reporting solutions that translate complex healthcare data into clear, actionable visual insights",
        "Write and optimize complex SQL queries to extract, cleanse, transform, and analyze data from healthcare data warehouses and relational database environments",
        "Support reporting initiatives involving medical claims, pharmacy claims, provider performance, and healthcare quality metrics",
        "Conduct data validation and reconciliation activities to confirm alignment between source data, transformed outputs, and final reports",
        "Drive automation efforts to streamline recurring reporting and dashboard refresh processes, improving reporting efficiency by 25%",
      ],
    },
    {
      role: "Data Analyst",
      company: "UnitedHealth Group",
      time: "August 2020 – December 2022",
      location: "Remote",
      bullets: [
        "Analyzed large-scale medical and pharmacy claims data to evaluate healthcare quality, utilization trends, and operational performance across healthcare programs",
        "Performed data extraction, transformation, and validation using SQL and advanced Excel, ensuring accuracy and integrity of enterprise data",
        "Created and maintained Tableau dashboards, Excel reports, and visual scorecards to present healthcare trends and operational insights",
        "Collaborated with medical directors, consultants, and business stakeholders to translate reporting needs into structured data models and visual insights",
        "Supported quarterly and ad hoc reporting for senior leadership and Board-level review materials",
        "Participated in data quality assurance efforts by validating source-to-report logic and identifying reporting gaps for correction",
      ],
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07131d] text-white">
      <HealthcareBackground />

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
          <aside className="lg:sticky lg:top-6 h-fit rounded-[28px] border border-white/10 bg-[#0d1b28]/78 backdrop-blur-xl shadow-[0_0_35px_rgba(0,180,200,0.06)] p-7">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <div className="absolute inset-0 rounded-full blur-xl bg-cyan-400/20 scale-110" />
                <div className="relative rounded-full p-[3px] bg-gradient-to-br from-cyan-300 via-teal-300 to-blue-400">
                  <div className="w-[122px] h-[122px] rounded-full overflow-hidden bg-slate-200">
                    <Image
                      src="/profile.jpg"
                      alt="Naga Pushpa Latha Ginni"
                      width={122}
                      height={122}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <h1 className="mt-7 text-3xl font-bold leading-tight">
                Naga Pushpa Latha Ginni
              </h1>
              <p className="mt-3 text-cyan-300 text-xl font-semibold">
                Health Data Analyst
              </p>
              <p className="mt-2 text-slate-400">Saint Louis, MO</p>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="space-y-5">
                <MiniStat value="5+" label="Years Experience" />
                <MiniStat value="25%" label="Efficiency Gain" />
                <MiniStat value="3.92" label="Master's GPA" />
              </div>
            </div>

            <div className="mt-8 space-y-4 text-sm">
              <InfoRow icon="✉" text="nagapushpalathaginni@gmail.com" />
              <InfoRow icon="📞" text="+1 (314) 728-5360" />
              <InfoRow icon="🎓" text="Master's in Health Data Science" />
            </div>

            <a
              href="https://www.linkedin.com/in/naga-pushpa-latha-ginni/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold py-3.5 shadow-[0_0_20px_rgba(34,211,238,0.25)] text-center block hover:opacity-90 transition"
            >
              Get In Touch
            </a>
          </aside>

          <section className="space-y-8">
            <div className="rounded-[30px] border border-white/10 bg-[#0d1b28]/58 backdrop-blur-xl p-8 md:p-10">
              <div className="max-w-4xl">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">
                  Portfolio
                </p>
                <h2 className="mt-4 text-4xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-cyan-200 via-teal-200 to-blue-300 bg-clip-text text-transparent">
                  Health Data Analytics Portfolio
                </h2>
                <p className="mt-5 text-lg md:text-xl text-slate-300 leading-8 max-w-3xl">
                  Highly analytical healthcare data professional with strong experience
                  translating large and complex datasets into clear reporting,
                  dashboards, and business insights that support operational,
                  clinical, and executive decision-making.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-[#0d1b28]/65 backdrop-blur-xl p-6 shadow-[0_0_20px_rgba(30,200,220,0.04)]"
                >
                  <div className="text-4xl font-bold text-white">{item.value}</div>
                  <div className="mt-3 text-cyan-300 font-semibold">{item.title}</div>
                  <div className="mt-2 text-sm text-slate-400 leading-6">{item.subtitle}</div>
                </div>
              ))}
            </div>

            <SectionCard
              title="Professional Summary"
              subtitle="Healthcare reporting, data analysis, validation, and dashboard development"
            >
              <p className="text-slate-300 leading-8 text-[15px] md:text-base">
                Skilled in healthcare analytics with hands-on experience in Power BI,
                Tableau, Excel, and advanced SQL for extracting, validating,
                transforming, and analyzing large healthcare datasets. Strong
                background in medical claims, pharmacy claims, healthcare quality,
                utilization reporting, data reconciliation, and reporting automation.
                Experienced in turning technical data into executive-friendly visual
                insights and recurring operational reporting.
              </p>
            </SectionCard>

            <SectionCard
              title="Technical Skills"
              subtitle="Core tools, healthcare analytics strengths, and reporting capabilities"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {skillGroups.map((group) => (
                  <div
                    key={group.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <h4 className="text-lg font-semibold text-white">{group.title}</h4>
                    <div className="flex flex-wrap gap-3 mt-4">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-200 text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard
              title="Portfolio Highlights"
              subtitle="Representative work aligned to the resume content"
            >
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {projects.map((project) => (
                  <div
                    key={project.title}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                  >
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                      <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${project.statusColor}`}>
                        {project.status}
                      </span>
                      <span className="text-sm text-slate-400">{project.company}</span>
                    </div>

                    <h4 className="mt-5 text-2xl font-bold">{project.title}</h4>
                    <p className="mt-4 text-slate-300 leading-7">{project.description}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-full bg-cyan-400/10 text-cyan-200 border border-cyan-300/15 text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 text-teal-300 font-semibold">
                      {project.outcome}
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard
              title="Professional Experience"
              subtitle="Experience adapted directly from the uploaded resume"
            >
              <div className="space-y-6">
                {experiences.map((exp) => (
                  <div
                    key={`${exp.company}-${exp.time}`}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                  >
                    <h4 className="text-2xl font-bold">{exp.role}</h4>
                    <p className="mt-2 text-cyan-300 font-semibold text-lg">{exp.company}</p>
                    <div className="mt-2 text-slate-400 text-sm md:text-base">
                      {exp.time} · {exp.location}
                    </div>

                    <ul className="mt-5 space-y-3">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex gap-3 text-slate-300 leading-7">
                          <span className="text-teal-300 mt-0.5">▸</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard
              title="Education"
              subtitle="Academic background"
            >
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h4 className="text-2xl font-bold">Master&apos;s in Health Data Science</h4>
                <p className="mt-3 text-cyan-300 font-semibold">Saint Louis University</p>
                <p className="mt-2 text-slate-300">St. Louis, United States</p>
                <p className="mt-2 text-slate-300">GPA: 3.92 / 4.0</p>
              </div>
            </SectionCard>
          </section>
        </div>
      </div>
    </main>
  );
}

function MiniStat({ value, label }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-2xl font-bold text-cyan-300">{value}</span>
      <span className="text-slate-400 text-sm">{label}</span>
    </div>
  );
}

function InfoRow({ icon, text }) {
  return (
    <div className="flex items-start gap-3 text-slate-300 break-all">
      <span className="text-cyan-300">{icon}</span>
      <span>{text}</span>
    </div>
  );
}

function SectionCard({ title, subtitle, children }) {
  return (
    <div className="rounded-[30px] border border-white/10 bg-[#0d1b28]/62 backdrop-blur-xl p-8">
      <h3 className="text-3xl md:text-4xl font-bold">{title}</h3>
      <p className="mt-2 text-slate-400">{subtitle}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function HealthcareBackground() {
  const points = Array.from({ length: 30 }, (_, i) => i);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.08),transparent_28%),radial-gradient(circle_at_top_right,rgba(20,184,166,0.07),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.06),transparent_28%)]" />

      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(120,220,255,0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(120,220,255,0.12) 1px, transparent 1px)
          `,
          backgroundSize: "78px 78px",
        }}
      />

      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="dnaA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5eead4" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#67e8f9" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#5eead4" stopOpacity="0.08" />
          </linearGradient>

          <linearGradient id="dnaB" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#5eead4" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.08" />
          </linearGradient>

          <filter id="dnaGlow">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* main DNA group */}
        <g>
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0; 8 -3; 0 0; -6 3; 0 0"
            dur="8s"
            repeatCount="indefinite"
          />

          {/* top strand */}
          <path
            d="M-80,315 C120,255 300,405 500,355 C700,305 900,250 1100,290 C1300,330 1480,425 1700,365"
            fill="none"
            stroke="url(#dnaA)"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#dnaGlow)"
          />

          {/* bottom strand */}
          <path
            d="M-80,375 C120,435 300,285 500,335 C700,385 900,440 1100,400 C1300,360 1480,265 1700,325"
            fill="none"
            stroke="url(#dnaB)"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#dnaGlow)"
          />

          {/* connectors + nodes + network */}
          {points.map((i) => {
            const x = 10 + i * 56;
            const yTop = 345 + Math.sin(i * 0.5) * 30;
            const yBottom = 345 + Math.cos(i * 0.5) * 30;

            const nextX = 10 + (i + 1) * 56;
            const nextTop = 345 + Math.sin((i + 1) * 0.5) * 30;
            const nextBottom = 345 + Math.cos((i + 1) * 0.5) * 30;

            return (
              <g key={i}>
                {/* DNA rung */}
                <line
                  x1={x}
                  y1={yTop}
                  x2={x}
                  y2={yBottom}
                  stroke="rgba(190,245,255,0.18)"
                  strokeWidth="1.1"
                />

                {/* network diagonals */}
                {i < points.length - 1 && (
                  <>
                    <line
                      x1={x}
                      y1={yTop}
                      x2={nextX}
                      y2={nextBottom}
                      stroke="rgba(130,220,255,0.10)"
                      strokeWidth="0.8"
                    />
                    <line
                      x1={x}
                      y1={yBottom}
                      x2={nextX}
                      y2={nextTop}
                      stroke="rgba(130,220,255,0.08)"
                      strokeWidth="0.8"
                    />
                    <line
                      x1={x}
                      y1={yTop}
                      x2={nextX}
                      y2={nextTop}
                      stroke="rgba(94,234,212,0.08)"
                      strokeWidth="0.7"
                    />
                    <line
                      x1={x}
                      y1={yBottom}
                      x2={nextX}
                      y2={nextBottom}
                      stroke="rgba(96,165,250,0.08)"
                      strokeWidth="0.7"
                    />
                  </>
                )}

                {/* top node */}
                <circle cx={x} cy={yTop} r="3.2" fill="rgba(94,234,212,0.92)" filter="url(#dnaGlow)">
                  <animate
                    attributeName="opacity"
                    values="0.75;1;0.75"
                    dur={`${3 + (i % 4)}s`}
                    repeatCount="indefinite"
                  />
                </circle>

                {/* bottom node */}
                <circle cx={x} cy={yBottom} r="3.2" fill="rgba(96,165,250,0.88)" filter="url(#dnaGlow)">
                  <animate
                    attributeName="opacity"
                    values="0.7;1;0.7"
                    dur={`${2.8 + (i % 3)}s`}
                    repeatCount="indefinite"
                  />
                </circle>

                {/* soft halos */}
                <circle cx={x} cy={yTop} r="9" fill="rgba(94,234,212,0.04)" />
                <circle cx={x} cy={yBottom} r="9" fill="rgba(96,165,250,0.04)" />
              </g>
            );
          })}
        </g>

        {/* subtle lower data line */}
        <path
          d="M0,760 C260,725 520,800 800,760 C1080,720 1320,800 1600,770"
          fill="none"
          stroke="rgba(94,234,212,0.08)"
          strokeWidth="1.6"
        />

        {/* professional tiny particles only */}
        {Array.from({ length: 26 }, (_, i) => (
          <circle
            key={`particle-${i}`}
            cx={70 + (i * 59) % 1500}
            cy={70 + ((i * 97) % 760)}
            r={i % 4 === 0 ? 1.8 : 1.2}
            fill={i % 3 === 0 ? "rgba(94,234,212,0.55)" : "rgba(96,165,250,0.45)"}
          >
            <animate
              attributeName="opacity"
              values="0.25;0.8;0.25"
              dur={`${4 + (i % 5)}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}

        {/* subtle molecular lines around DNA center */}
        <g opacity="0.12">
          <line x1="340" y1="280" x2="430" y2="230" stroke="#8be9fd" strokeWidth="1" />
          <line x1="430" y1="230" x2="500" y2="300" stroke="#8be9fd" strokeWidth="1" />
          <line x1="500" y1="300" x2="610" y2="250" stroke="#8be9fd" strokeWidth="1" />
          <line x1="890" y1="260" x2="980" y2="220" stroke="#8be9fd" strokeWidth="1" />
          <line x1="980" y1="220" x2="1060" y2="285" stroke="#8be9fd" strokeWidth="1" />
          <line x1="1060" y1="285" x2="1160" y2="245" stroke="#8be9fd" strokeWidth="1" />

          <circle cx="340" cy="280" r="2.5" fill="#7dd3fc" />
          <circle cx="430" cy="230" r="2.5" fill="#7dd3fc" />
          <circle cx="500" cy="300" r="2.5" fill="#5eead4" />
          <circle cx="610" cy="250" r="2.5" fill="#7dd3fc" />
          <circle cx="890" cy="260" r="2.5" fill="#5eead4" />
          <circle cx="980" cy="220" r="2.5" fill="#7dd3fc" />
          <circle cx="1060" cy="285" r="2.5" fill="#5eead4" />
          <circle cx="1160" cy="245" r="2.5" fill="#7dd3fc" />
        </g>
      </svg>

      <div className="absolute inset-0 bg-gradient-to-b from-[#07131d]/30 via-transparent to-[#07131d]/72" />
    </div>
  );
}