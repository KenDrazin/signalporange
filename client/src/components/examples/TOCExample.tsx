import { TOC } from "../TOC";

export default function TOCExample() {
  const headings = [
    { id: "introduction", text: "Introduction", level: 2 },
    { id: "why-ai-matters", text: "Why AI Matters in CX", level: 2 },
    { id: "current-state", text: "Current State of AI", level: 3 },
    { id: "future-trends", text: "Future Trends", level: 3 },
    { id: "implementation", text: "Implementation Strategies", level: 2 },
    { id: "planning", text: "Planning Phase", level: 3 },
    { id: "execution", text: "Execution", level: 3 },
    { id: "conclusion", text: "Conclusion", level: 2 },
  ];

  return (
    <div className="max-w-md mx-auto p-4 bg-card rounded-lg border">
      <TOC headings={headings} />
    </div>
  );
}
