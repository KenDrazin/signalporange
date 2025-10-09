import { HeroCard } from "../HeroCard";

export default function HeroCardExample() {
  return (
    <div className="max-w-6xl mx-auto p-4">
      <HeroCard
        title="The Future of AI in Contact Centers: What Leaders Need to Know"
        excerpt="Exploring how artificial intelligence is transforming customer experience and what it means for contact center strategy in 2024 and beyond."
        image="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop"
        category="Tech Blog"
        slug="ai-contact-centers-future"
        date="2024-03-15"
        readTime={8}
        tags={["AI", "Contact Centers", "CX Strategy"]}
      />
    </div>
  );
}
