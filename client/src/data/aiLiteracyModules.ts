export interface ModuleSection {
  heading: string;
  bullets: string[];
}

export interface AILiteracyModule {
  id: number;
  title: string;
  outcome: string;
  estimatedMinutes: number;
  sections: ModuleSection[];
  keyTakeaways: string[];
}

export const aiLiteracyModules: AILiteracyModule[] = [
  {
    id: 1,
    title: "AI in CX: What's Real vs What's Noise",
    outcome: "Leaders can separate hype from value and ask better questions.",
    estimatedMinutes: 15,
    sections: [
      {
        heading: "What AI means in CX today",
        bullets: [
          "Automation handles repetitive tasks without human intervention",
          "Augmentation enhances human capabilities rather than replacing them",
          "The distinction matters for staffing, training, and customer trust",
          "Most successful CX AI implementations use augmentation first"
        ]
      },
      {
        heading: "Predictive vs generative vs agentic (plain English)",
        bullets: [
          "Predictive AI: Forecasts outcomes based on historical patterns (e.g., churn prediction, demand forecasting)",
          "Generative AI: Creates new content like responses, summaries, or knowledge articles",
          "Agentic AI: Takes autonomous actions to complete multi-step tasks",
          "Each type requires different data, governance, and human oversight"
        ]
      },
      {
        heading: "Where AI reliably works now",
        bullets: [
          "Intelligent routing: Matching customers to the right agent or channel",
          "Summarization: Auto-generating call summaries and case notes",
          "Agent assist: Real-time suggestions, knowledge surfacing, next-best-action",
          "Knowledge retrieval: Finding answers from large document repositories"
        ]
      },
      {
        heading: "Where it fails",
        bullets: [
          "Poor data quality leads to unreliable outputs",
          "Unclear customer intent causes misrouting and frustration",
          "Edge cases and exceptions require human judgment",
          "Compliance gaps create regulatory and brand risk"
        ]
      }
    ],
    keyTakeaways: [
      "Start with use cases tied to measurable outcomes",
      "Avoid 'AI everywhere' programs",
      "Require vendor proof in your environment"
    ]
  },
  {
    id: 2,
    title: "Human + AI: The CX Operating Model",
    outcome: "Leaders know where humans must stay in the loop.",
    estimatedMinutes: 12,
    sections: [
      {
        heading: "Why full automation breaks CX",
        bullets: [
          "Customers still want human connection for complex or emotional issues",
          "Automation without empathy damages brand perception",
          "Edge cases multiply faster than automation can adapt",
          "Trust erodes when customers feel trapped in bot loops"
        ]
      },
      {
        heading: "Human-in-the-loop patterns",
        bullets: [
          "Assist: AI drafts, human reviews and sends",
          "Review: AI handles routine, human reviews exceptions",
          "Approve: AI recommends, human makes final decision",
          "Escalate: AI recognizes limits and hands off gracefully"
        ]
      },
      {
        heading: "Agent + supervisor workflow changes",
        bullets: [
          "Agents shift from handling to overseeing and quality-checking",
          "Supervisors need new dashboards for AI performance monitoring",
          "Training must include AI collaboration skills",
          "Career paths evolve toward AI-human coordination roles"
        ]
      },
      {
        heading: "QA and coaching impact",
        bullets: [
          "QA expands to include AI output quality",
          "Coaching focuses on when to override AI suggestions",
          "New metrics needed for human+AI interaction quality",
          "Feedback loops must improve both human and AI performance"
        ]
      }
    ],
    keyTakeaways: [
      "Design for trust and escalation paths",
      "Protect the agent experience",
      "Pilot before scaling"
    ]
  },
  {
    id: 3,
    title: "Data, Trust, and Governance (No Tech Jargon)",
    outcome: "Leaders understand risk without becoming technical.",
    estimatedMinutes: 14,
    sections: [
      {
        heading: "Data quality and knowledge sources",
        bullets: [
          "AI outputs are only as good as the data they learn from",
          "Outdated knowledge bases lead to wrong answers",
          "Conflicting information sources confuse AI systems",
          "Regular audits of data sources are essential"
        ]
      },
      {
        heading: "Hallucinations and bias (simple definitions)",
        bullets: [
          "Hallucination: AI confidently provides false information",
          "Bias: AI reflects patterns in training data, including unfair ones",
          "Both can damage customer trust and create legal risk",
          "Neither is fully solvable—only manageable with guardrails"
        ]
      },
      {
        heading: "Guardrails to demand",
        bullets: [
          "Content policies that filter inappropriate outputs",
          "PII redaction before AI processing and in outputs",
          "Citations that link AI answers to source documents",
          "Comprehensive logging of all AI decisions for audit"
        ]
      },
      {
        heading: "Governance roles",
        bullets: [
          "Business leaders own use case selection and risk tolerance",
          "IT owns technical implementation and security",
          "Legal/compliance owns policy and regulatory alignment",
          "CX leaders own customer impact and experience quality"
        ]
      }
    ],
    keyTakeaways: [
      "Governance is a business responsibility",
      "Start with safe domains and narrow scope",
      "Log everything from day one"
    ]
  },
  {
    id: 4,
    title: "Metrics That Matter in an AI-Enabled CX",
    outcome: "Leaders measure impact correctly and avoid vanity metrics.",
    estimatedMinutes: 11,
    sections: [
      {
        heading: "Productivity + Experience metrics",
        bullets: [
          "Handle time reduction without quality degradation",
          "Agent utilization and capacity gains",
          "Customer satisfaction scores for AI-assisted interactions",
          "First contact resolution with AI involvement"
        ]
      },
      {
        heading: "Deflection vs containment vs resolution",
        bullets: [
          "Deflection: Customer avoided contacting support (self-serve success)",
          "Containment: Bot handled interaction without human escalation",
          "Resolution: Issue actually solved, not just contained",
          "Track all three—containment without resolution is false success"
        ]
      },
      {
        heading: "Quality and compliance measurements",
        bullets: [
          "Accuracy rate of AI-generated content",
          "Compliance violation rate in AI outputs",
          "Customer effort score for AI interactions",
          "Escalation rate and reasons for escalation"
        ]
      },
      {
        heading: "Early indicators of success/failure",
        bullets: [
          "Agent adoption and override rates",
          "Customer opt-out from AI channels",
          "Repeat contact rate after AI interactions",
          "Sentiment trends in AI-handled conversations"
        ]
      }
    ],
    keyTakeaways: [
      "Track both efficiency and CX",
      "Use a baseline and control groups when possible",
      "Measure adoption, not just capability"
    ]
  }
];
