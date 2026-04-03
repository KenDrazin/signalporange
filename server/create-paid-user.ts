import bcrypt from "bcryptjs";
import { db } from "./db";
import { paidUsers, trainingMaterials } from "@shared/schema";

async function createPaidUser() {
  const email = "user@example.com";
  const password = "password123";
  const name = "Test User";

  // Hash the password
  const passwordHash = await bcrypt.hash(password, 10);

  // Create paid user
  const [user] = await db
    .insert(paidUsers)
    .values({
      email,
      passwordHash,
      name,
      isPaid: true,
    })
    .returning();

  console.log("Paid user created successfully!");
  console.log("Email:", email);
  console.log("User ID:", user.id);
  console.log("Password is set. Distribute securely — do not log it.");

  // Create some sample training materials
  const materials = [
    {
      title: "Introduction to AI and Machine Learning",
      description: "Learn the fundamentals of AI and machine learning, including key concepts, algorithms, and applications.",
      fileUrl: "https://example.com/ai-fundamentals.pdf",
      fileType: "pdf",
      category: "Fundamentals",
      tags: ["AI", "Machine Learning", "Basics"],
    },
    {
      title: "Advanced Neural Networks",
      description: "Deep dive into neural network architectures, backpropagation, and optimization techniques.",
      fileUrl: "https://example.com/neural-networks.pdf",
      fileType: "pdf",
      category: "Advanced",
      tags: ["Neural Networks", "Deep Learning", "Advanced"],
    },
    {
      title: "Natural Language Processing Masterclass",
      description: "Comprehensive guide to NLP techniques, transformers, and large language models.",
      fileUrl: "https://example.com/nlp-masterclass.mp4",
      fileType: "video",
      category: "Advanced",
      tags: ["NLP", "Transformers", "LLM"],
    },
    {
      title: "AI for Customer Experience",
      description: "Practical applications of AI in contact centers, chatbots, and customer service automation.",
      fileUrl: "https://example.com/ai-cx.pdf",
      fileType: "pdf",
      category: "Use Cases",
      tags: ["CX", "Contact Centers", "Automation"],
    },
    {
      title: "Building AI Agents",
      description: "Step-by-step guide to building intelligent AI agents for business automation.",
      fileUrl: "https://example.com/ai-agents.pdf",
      fileType: "pdf",
      category: "Use Cases",
      tags: ["AI Agents", "Automation", "Business"],
    },
  ];

  for (const material of materials) {
    await db.insert(trainingMaterials).values(material);
  }

  console.log("\nSample training materials created successfully!");
  console.log("Total materials:", materials.length);

  process.exit(0);
}

createPaidUser().catch((error) => {
  console.error("Error creating paid user:", error);
  process.exit(1);
});
