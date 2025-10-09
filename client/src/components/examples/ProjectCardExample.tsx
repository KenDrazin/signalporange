import { ProjectCard } from "../ProjectCard";

export default function ProjectCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto p-4">
      <ProjectCard
        title="AI Callback System"
        outcome="Implemented intelligent callback queue management that significantly reduced customer wait times and improved satisfaction scores."
        metric="27% reduction in hold time"
        tags={["AI", "CX", "Contact Centers"]}
        slug="ai-callback-system"
        image="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=500&fit=crop"
      />
      <ProjectCard
        title="Omnichannel Platform Migration"
        outcome="Led the migration from legacy systems to a modern omnichannel platform supporting chat, voice, and social media."
        metric="40% increase in agent efficiency"
        tags={["Platform Migration", "Strategy"]}
        slug="omnichannel-migration"
        image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop"
      />
      <ProjectCard
        title="Customer Sentiment Analysis"
        outcome="Deployed real-time sentiment analysis to help agents better understand and respond to customer emotions."
        metric="15% improvement in CSAT"
        tags={["AI", "Analytics", "CX"]}
        slug="sentiment-analysis"
        image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop"
      />
    </div>
  );
}
