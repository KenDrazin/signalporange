import { PostCard } from "../PostCard";

export default function PostCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto p-4">
      <PostCard
        title="Building High-Performance Teams in Remote Contact Centers"
        excerpt="Best practices and strategies for maintaining team cohesion and productivity in distributed customer service environments."
        image="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop"
        category="Tech Blog"
        slug="remote-contact-center-teams"
        date="2024-02-20"
        readTime={6}
        tags={["Leadership", "Remote Work"]}
      />
      <PostCard
        title="My Essential Travel Gear for Digital Nomads"
        excerpt="A curated list of must-have items that make working from anywhere possible and productive."
        image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop"
        category="Personal Blog"
        slug="travel-gear-essentials"
        date="2024-01-10"
        readTime={5}
        tags={["Travel", "Productivity"]}
        size="large"
      />
      <PostCard
        title="Why YETI Products Are Worth the Investment"
        excerpt="Breaking down the quality, durability, and performance that justify the premium price point."
        image="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop"
        category="Personal Blog"
        slug="yeti-investment-worth"
        date="2023-12-05"
        readTime={4}
        tags={["YETI", "Gear Review"]}
      />
    </div>
  );
}
