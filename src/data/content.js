export const profile = {
  name: "Dhanyatha Sriram",
  title: "Software Development Engineer",
  location: "Bangalore, Karnataka, India",
  email: "dhanyathasriram21@gmail.com",
  linkedin: "https://www.linkedin.com/in/dhanyatha-sriram/",
  github: "https://github.com/Dhanyatha10",
  summary:
    "I'm a software engineer at AWS working at the intersection of machine learning research and production engineering.",
  aboutIntro: [
    "I'm a software engineer at AWS, and most of the problems I enjoy sit somewhere between machine learning research and production engineering.",
    "Lately, I've been working on LLM-powered tooling, but my interest in AI started earlier, during my master's research in reinforcement learning, NLP, and knowledge graphs for medical decision-making.",
    "What pulls me in isn't just whether a model can produce a good answer. It's everything around it — what context it has, how the right information gets retrieved, how you evaluate its output, what happens when it fails, and how the whole system becomes something people can actually depend on.",
    "A model working in a notebook is exciting. Turning it into something you can trust in the real world is the part I care about.",
  ],
};

export const skills = [
  {
    category: "GenAI & LLMs",
    items: [
      "Amazon Bedrock",
      "RAG",
      "Prompt Engineering",
      "LangChain",
      "LlamaIndex",
      "Hugging Face Transformers",
      "OpenAI API",
      "Semantic Search",
      "Knowledge Graphs",
      "AI Agents",
    ],
  },
  {
    category: "Machine Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Reinforcement Learning",
      "Deep Learning",
      "CNNs",
      "NLP",
      "Predictive Analytics",
      "Model Evaluation",
      "A/B Testing",
    ],
  },
  {
    category: "Programming & Data",
    items: ["Python", "SQL", "Java", "C++", "Pandas", "NumPy", "Neo4j", "Elasticsearch", "ETL Pipelines"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS (Lambda, EC2, S3, CloudFormation)", "Azure (Data Factory, Functions, DevOps)", "CI/CD", "Flask", "React"],
  },
];

// Each role gets a short highlight (1-2 sentences) on its most interesting
// contribution, not a full resume bullet dump — the resume download covers the rest.
export const experience = [
  {
    role: "Software Development Engineer",
    company: "Amazon Web Services (AWS)",
    location: "Seattle, WA, USA",
    period: "Nov 2024 – Present",
    highlight:
      "Building across production systems and applied AI — from LLM-powered developer tooling on Amazon Bedrock using RAG and LangChain, to subscription management and automated validation for complex payment workflows. One of those automation efforts reduced release verification from four months to four weeks.",
  },
  {
    role: "Research Assistant",
    company: "Cleveland State University",
    location: "Cleveland, OH, USA",
    period: "Sep 2022 – May 2024",
    highlight:
      "Worked on large-scale social media data, NLP, and machine learning for sentiment analysis, with a focus on data preprocessing, model evaluation, and improving prediction quality.",
  },
  {
    role: "Full Stack Developer Intern",
    company: "DRB",
    location: "Akron, OH, USA",
    period: "May 2023 – Aug 2023",
    highlight:
      "Refactored legacy C# services and worked closely with QA on debugging and performance improvements, reducing bug reports and application latency.",
  },
  {
    role: "Associate Software Engineer",
    company: "Legato Health Technologies",
    location: "Bangalore, India",
    period: "Sep 2021 – Jul 2022",
    highlight:
      "Worked on production automation and batch-processing systems, including using ML techniques to predict and resolve failures across 500+ job executions.",
  },
  {
    role: "Data Analytics & Machine Learning Intern",
    company: "UnicornMark",
    location: "Bangalore, India",
    period: "Mar 2021 – May 2021",
    highlight:
      "Built healthcare prediction models and explored clustering and anomaly detection to identify patterns in patient data and surface potentially at-risk groups.",
  },
];

// Add more entries here as new projects come in.
export const projects = [
  {
    name: "Reinforcement Learning Knowledge Graphs for Medical Decision-Making",
    tag: "M.S. Thesis · Cleveland State University · 2024",
    summary:
      "Built a medical decision-support system that transforms patient-doctor conversations into a confidence-aware knowledge graph using NLP, Z-numbers, and SARSA reinforcement learning.",
    detail:
      "Instead of treating every extracted relationship as equally reliable, the system updated confidence scores as new dialogue was processed.",
    result:
      "Improved from 70% precision / 84% accuracy with the baseline knowledge graph to 89.3% precision / 97.1% accuracy with confidence modeling and reinforcement learning.",
    stack: ["Python", "spaCy", "SARSA", "NLP", "Knowledge Graphs", "Z-Numbers"],
    link: null,
  },
  {
    name: "Predicting Autism Spectrum Disorder with Machine Learning",
    tag: "Published in IRJET · 2021",
    summary:
      "Built a machine-learning screening framework across adult, adolescent, and toddler datasets, evaluating classification approaches across multiple age groups rather than focusing on a single population.",
    detail: null,
    result: "Achieved 85% predictive accuracy with the hybrid ML framework.",
    stack: ["Python", "Scikit-learn", "Random Forest", "Logistic Regression"],
    link: "https://www.irjet.net/archives/V8/i7/IRJET-V8I7511.pdf",
  },
  {
    name: "Personal Trainer Management App",
    tag: "Independent Project · 2025–Present",
    summary:
      "Developed a cross-platform AI-driven fitness analytics app with a workout recommendation engine and predictive performance analytics.",
    detail:
      "Implemented a real-time data pipeline capturing exercise metrics, performance patterns, and user behavior, and built a machine learning-ready dataset spanning 15+ exercise categories to track volume progression and performance trends.",
    result: null,
    stack: ["React Native", "Expo", "TypeScript", "Supabase"],
    link: null,
  },
];

export const education = [
  {
    degree: "Master of Science, Computer Science (Thesis)",
    school: "Cleveland State University, Cleveland, OH",
    period: "Aug 2022 – May 2024",
  },
  {
    degree: "Bachelor of Engineering, Computer Science",
    school: "Bangalore Institute of Technology, India",
    period: "Aug 2017 – Aug 2021",
  },
];
