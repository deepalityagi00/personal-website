export const projects = [
  {
    title: "Ledger sync flow redesign",
    category: "Fintech infrastructure",
    period: "Airbase · 2021 — 2026",
    summary:
      "Rebuilt the full ledger sync flow with Kafka so sync times became predictable, self-inflicted concurrency errors dropped near zero, and the framework could grow without a rewrite.",
    stack: [
      "Python",
      "Kafka",
      "PostgreSQL",
      "NetSuite",
      "Datadog",
      "Sentry",
      "TDD",
      "GitHub Copilot",
    ],
    highlights: [
      "Sync time moved from '15 minutes or hours' to predictable and measurable.",
      "Architecture-driven concurrency-limit errors dropped close to zero.",
      "NPS recovered once customers could trust when syncs would land.",
      "The framework was ready for QuickBooks, Intacct, and tiered SLAs without a rewrite.",
    ],
  },
  {
    title: "Real-time wallet ledger and passbook",
    category: "Fintech platform",
    period: "Airbase · 2021 — 2026",
    summary:
      "Built a real-time passbook and ledger flow that gave merchants up-to-date balances, improved CSAT by 35%, and reduced support pain around stale data.",
    stack: [
      "Python",
      "Kafka",
      "PostgreSQL",
      "Django ORM",
      "ReTool",
      "Datadog",
      "Sentry",
      "TDD",
      "GitHub Copilot",
    ],
    highlights: [
      "CSAT improved by 35% after balance updates became real time.",
      "Customer retention improved as fewer merchants churned over stale balance data.",
      "Support escalations on balance discrepancies dropped significantly.",
      "Finance teams saved hours each month reconciling balances against bank statements.",
    ],
  },
  {
    title: "Customer onboarding optimization",
    category: "Fintech operations",
    period: "Airbase · 2021 — 2026",
    summary:
      "Turned manual onboarding and sync recovery into a self-serve flow that cut failures from 60% to 20% and doubled 7-day onboarding completion from 40% to 80%.",
    stack: [
      "Python",
      "ReTool",
      "NetSuite",
      "Intacct",
      "Datadog",
      "Sentry",
      "TDD",
      "GitHub Copilot",
    ],
    highlights: [
      "Onboarding sync failures dropped from 60% to 20%.",
      "7-day onboarding completion rose from 40% to 80%.",
      "Engineering time on account configuration tickets dropped from hours each week to near zero.",
      "Post-onboarding NPS rose from about 25 to 55.",
    ],
  },
  {
    title: "Core microservice under ambiguity",
    category: "Cybersecurity platform",
    period: "Cyware · 2019 — 2021",
    summary:
      "Defined and built a Kafka and PostgreSQL microservice for a new cybersecurity product while requirements were still changing.",
    stack: ["Python", "Kafka", "PostgreSQL", "ElasticSearch", "AWS"],
    highlights: [
      "Built the validation and storage service when there was no fixed spec and requirements were still moving.",
      "Used Kafka and PostgreSQL to give the new product a modular base that could change without a rewrite.",
      "Worked with stakeholders as I built and documented decisions so the team had a clear reference.",
      "Improved ingestion throughput and gave the product a stronger base for follow-on work.",
    ],
  },
] as const;
