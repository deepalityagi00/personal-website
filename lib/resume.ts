export const experience = [
  {
    title: "Senior Software Engineer",
    company: "Airbase - By Paylocity",
    location: "Remote (Calgary, Canada)",
    period: "Jul 2021 — Apr 2026",
    highlights: [
      "Built an end-to-end real-time transaction sync feature for wallet and passbook balance visibility, improving CSAT by 35% and strengthening customer retention.",
      "Delivered transaction passbook reconciliation across multiple transaction types using PostgreSQL, ORM queries, Python, Celery, and ReTool within a modular TDD workflow.",
      "Led a cross-squad expense-transaction sync initiative that supported post-ledger expense splitting, aligned multiple teams, and shipped with documented TDD coverage.",
      "Automated credit-card onboarding by replacing email and JIRA driven operations with a self-service flow, reducing onboarding failures from 60% to 20% and enabling support to manage 80% of the flow independently.",
      "Integrated Airbase transactions with NetSuite and Intacct general ledgers to reduce manual reconciliation work for finance teams.",
    ],
  },
  {
    title: "Software Developer Engineer - II",
    company: "Cyware",
    location: "Remote (Bangalore, India)",
    period: "Jul 2019 — Jul 2021",
    highlights: [
      "Designed a core microservice for validation and storage using Kafka and PostgreSQL, improving ingestion throughput and cross-service data sharing.",
      "Optimized task throughput with semaphores, Python decorators, raw SQL, and ElasticSearch update strategies to improve system efficiency and failure handling.",
      "Built a Python-based retry layer between REST APIs and downstream consumers using a deque structure for guaranteed message delivery.",
      "Integrated TIP with SOAR to route malicious events into response workflows using Python REST APIs and Celery tasks.",
      "Built data-ingestion and scraping services with Pandas and regex grammars to process roughly 1 million threat actors and indicators for cybersecurity integrations.",
    ],
  },
] as const;

export const education = [
  {
    degree: "Master of Technology",
    school: "Guru Gobind Singh Indraprastha University",
    period: "Jul 2020 — Jun 2022",
  },
] as const;

export const skills = [
  {
    category: "Backend and APIs",
    items: ["Python", "Django", "REST APIs", "SQL", "PostgreSQL", "Redis"],
  },
  {
    category: "Data and distributed systems",
    items: ["Kafka", "Celery", "ElasticSearch", "AWS (EC2, RDS, S3)", "Pandas"],
  },
  {
    category: "Engineering practices",
    items: ["TDD", "CI/CD", "GitHub Actions", "GitHub Copilot", "Datadog", "Sentry", "ReTool", "Jira"],
  },
] as const;

export const publications = [
  {
    title: "Autonomous Cars: A Comprehensive Survey",
    venue: "International Conference on Image Information Processing (ICIIP)",
    date: "May 28, 2024",
    authors: "Deepali Tyagi, Manu Narula",
    href: "https://ieeexplore.ieee.org/document/10537704",
  },
] as const;

export const achievements = [
  "GATE 2019 — 95.4 percentile in a national-level exam.",
  "Smart India Hackathon 2018 — finalist for a nationwide problem-solving initiative.",
] as const;
