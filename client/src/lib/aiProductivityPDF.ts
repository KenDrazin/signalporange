import jsPDF from "jspdf";

export async function generateAIProductivityPDF(): Promise<void> {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const primaryColor = "#FF6A00";
  const textColor = "#1a1a1a";
  const mutedColor = "#666666";

  const addFooter = (pageNum: number, totalPages: number) => {
    doc.setFontSize(8);
    doc.setTextColor(mutedColor);
    doc.text("Signal Orange", margin, pageHeight - 10);
    doc.text(`${pageNum} / ${totalPages}`, pageWidth - margin, pageHeight - 10, { align: "right" });
  };

  const checkPageBreak = (neededSpace: number): number => {
    if (y + neededSpace > pageHeight - 30) {
      doc.addPage();
      y = margin;
    }
    return y;
  };

  const addSectionHeader = (title: string): number => {
    y = checkPageBreak(20);
    doc.setFontSize(16);
    doc.setTextColor(primaryColor);
    doc.setFont("helvetica", "bold");
    doc.text(title, margin, y);
    y += 10;
    doc.setTextColor(textColor);
    doc.setFont("helvetica", "normal");
    return y;
  };

  const addParagraph = (text: string, fontSize: number = 11): number => {
    doc.setFontSize(fontSize);
    doc.setTextColor(textColor);
    const lines = doc.splitTextToSize(text, contentWidth);
    for (const line of lines) {
      y = checkPageBreak(8);
      doc.text(line, margin, y);
      y += 6;
    }
    y += 4;
    return y;
  };

  const addBulletPoint = (text: string): number => {
    y = checkPageBreak(10);
    doc.setFontSize(11);
    doc.setTextColor(primaryColor);
    doc.text("•", margin, y);
    doc.setTextColor(textColor);
    const lines = doc.splitTextToSize(text, contentWidth - 10);
    doc.text(lines, margin + 8, y);
    y += lines.length * 6 + 4;
    return y;
  };

  // Cover Page
  doc.setFillColor(255, 106, 0);
  doc.rect(0, 0, pageWidth, 60, "F");
  
  doc.setFontSize(32);
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.text("AI for Everyday", pageWidth / 2, 35, { align: "center" });
  doc.text("Productivity", pageWidth / 2, 50, { align: "center" });

  doc.setFontSize(14);
  doc.setTextColor(textColor);
  doc.setFont("helvetica", "normal");
  y = 80;
  doc.text("A Simple Guide to Working Smarter with AI", pageWidth / 2, y, { align: "center" });
  
  y = 100;
  doc.setFontSize(12);
  doc.setTextColor(mutedColor);
  doc.text("No jargon. No hype. Just practical skills", pageWidth / 2, y, { align: "center" });
  doc.text("you can use today.", pageWidth / 2, y + 8, { align: "center" });

  y = 140;
  doc.setFontSize(11);
  doc.setTextColor(primaryColor);
  doc.text("Signal Orange", pageWidth / 2, y, { align: "center" });

  // Page 2: Introduction
  doc.addPage();
  y = margin;
  
  addSectionHeader("Introduction: Why AI Matters Now");
  y += 5;
  
  addParagraph("Artificial Intelligence isn't just for tech companies anymore. It's a practical tool that can help anyone work smarter, save time, and reduce stress in everyday life.");
  
  addParagraph("You don't need to be an engineer or understand complex algorithms. You just need to know how to ask good questions and let AI handle the heavy lifting.");
  
  addParagraph("This guide will teach you exactly that. In plain language, you'll learn what AI is, what it's good at, and how to use it for real tasks—from writing emails to planning your week to learning new skills.");
  
  addParagraph("By the end, you'll have the confidence to use AI as a productivity partner. Not as a replacement for your thinking, but as a tool that amplifies it.");

  // Page 3: AI Basics
  doc.addPage();
  y = margin;
  
  addSectionHeader("AI Basics (Plain English Definitions)");
  y += 5;
  
  doc.setFont("helvetica", "bold");
  addParagraph("Artificial Intelligence (AI)");
  doc.setFont("helvetica", "normal");
  addParagraph("Think of AI as a very smart assistant that can process information, recognize patterns, and help you with tasks. It's software that can learn from examples and improve over time.");
  
  doc.setFont("helvetica", "bold");
  addParagraph("Large Language Models (LLMs)");
  doc.setFont("helvetica", "normal");
  addParagraph("These are AI systems trained on massive amounts of text. They can understand and generate human-like language. ChatGPT, Claude, and Gemini are examples.");
  
  doc.setFont("helvetica", "bold");
  addParagraph("Generative AI");
  doc.setFont("helvetica", "normal");
  addParagraph("AI that creates new content—text, images, code, or audio—based on what you ask for. It doesn't just retrieve information; it generates something new.");
  
  doc.setFont("helvetica", "bold");
  addParagraph("Prompts");
  doc.setFont("helvetica", "normal");
  addParagraph("The questions or instructions you give to AI. Better prompts lead to better results. Think of it like giving directions—the clearer you are, the better the outcome.");
  
  doc.setFont("helvetica", "bold");
  addParagraph("Copilots");
  doc.setFont("helvetica", "normal");
  addParagraph("AI assistants built into tools you already use (like Microsoft Copilot in Word). They suggest, help, and automate while you stay in control.");

  // Page 4: What AI Is Good At
  doc.addPage();
  y = margin;
  
  addSectionHeader("What AI Is Good At");
  y += 5;
  
  addBulletPoint("Drafting and rewriting content quickly");
  addBulletPoint("Summarizing long documents or articles");
  addBulletPoint("Brainstorming ideas and alternatives");
  addBulletPoint("Organizing information and notes");
  addBulletPoint("Explaining complex topics simply");
  addBulletPoint("Answering questions on demand");
  addBulletPoint("Automating repetitive writing tasks");
  
  y += 10;
  addSectionHeader("What AI Is NOT Good At");
  y += 5;
  
  addBulletPoint("Making important decisions for you");
  addBulletPoint("Knowing private or real-time information");
  addBulletPoint("Being 100% accurate every time");
  addBulletPoint("Replacing human judgment and intuition");
  addBulletPoint("Understanding emotional context deeply");
  addBulletPoint("Accessing your personal files automatically");

  // Page 5: Everyday Use Cases
  doc.addPage();
  y = margin;
  
  addSectionHeader("Everyday Use Cases");
  y += 5;
  
  doc.setFont("helvetica", "bold");
  addParagraph("Work Emails and Messages");
  doc.setFont("helvetica", "normal");
  addParagraph("Problem: You need to respond to a difficult email professionally.");
  addParagraph("Prompt: \"Rewrite this email to sound more professional and diplomatic: [paste email]\"");
  addParagraph("Outcome: A polished response you can send in seconds instead of agonizing for 20 minutes.");
  
  doc.setFont("helvetica", "bold");
  addParagraph("Planning Schedules");
  doc.setFont("helvetica", "normal");
  addParagraph("Problem: You need to organize a busy week.");
  addParagraph("Prompt: \"Help me create a weekly schedule that includes work tasks, exercise, family time, and 2 hours for a side project.\"");
  addParagraph("Outcome: A structured plan you can adapt and follow.");
  
  doc.setFont("helvetica", "bold");
  addParagraph("Learning New Skills");
  doc.setFont("helvetica", "normal");
  addParagraph("Problem: You want to understand a new topic quickly.");
  addParagraph("Prompt: \"Explain machine learning like I'm completely new to technology. Use simple analogies.\"");
  addParagraph("Outcome: A clear explanation tailored to your level.");

  // Page 6: Prompting 101
  doc.addPage();
  y = margin;
  
  addSectionHeader("Prompting 101: The Core Skill");
  y += 5;
  
  addParagraph("The quality of AI output depends on the quality of your input. Here's a simple framework for writing effective prompts:");
  
  y += 5;
  doc.setFont("helvetica", "bold");
  addParagraph("Role + Task + Context + Output");
  doc.setFont("helvetica", "normal");
  
  addBulletPoint("Role: Tell AI who to be (\"Act as a professional editor...\")");
  addBulletPoint("Task: State clearly what you want (\"...rewrite this email...\")");
  addBulletPoint("Context: Provide relevant details (\"...for my manager who values brevity...\")");
  addBulletPoint("Output: Specify the format (\"...in 3 bullet points.\")");
  
  y += 10;
  doc.setFont("helvetica", "bold");
  addParagraph("Example: Bad vs Good Prompt");
  doc.setFont("helvetica", "normal");
  
  addParagraph("Bad: \"Write an email.\"");
  addParagraph("Good: \"Act as a professional communicator. Write a follow-up email to a client who missed our meeting. Keep it friendly but professional. Include a request to reschedule and 2-3 possible time slots.\"");

  // Page 7: Daily Prompt Cheat Sheet
  doc.addPage();
  y = margin;
  
  addSectionHeader("Daily Prompt Cheat Sheet");
  y += 5;
  
  addParagraph("Copy and adapt these prompts for common tasks:");
  y += 5;
  
  const prompts = [
    "\"Summarize this in plain language: [paste text]\"",
    "\"Rewrite this to sound clearer and more professional: [paste text]\"",
    "\"Create a simple plan for [goal] that takes [time frame]\"",
    "\"Explain [topic] like I'm new to it. Use analogies.\"",
    "\"Give me 5 ideas for [problem or goal]\"",
    "\"Review this and suggest improvements: [paste text]\"",
    "\"Turn these notes into a clear outline: [paste notes]\"",
    "\"Draft a polite response to: [paste message]\"",
    "\"Create a checklist for [task or project]\"",
    "\"Help me prepare for [meeting/interview] about [topic]\""
  ];
  
  prompts.forEach(prompt => addBulletPoint(prompt));

  // Page 8: Safety and Ethics
  doc.addPage();
  y = margin;
  
  addSectionHeader("Safety, Ethics, and Common Sense");
  y += 5;
  
  addParagraph("AI is powerful, but it requires responsible use. Keep these principles in mind:");
  y += 5;
  
  doc.setFont("helvetica", "bold");
  addParagraph("Don't Share Sensitive Data");
  doc.setFont("helvetica", "normal");
  addParagraph("Avoid pasting passwords, financial details, or confidential business information into AI tools.");
  
  doc.setFont("helvetica", "bold");
  addParagraph("Double-Check Important Information");
  doc.setFont("helvetica", "normal");
  addParagraph("AI can be confidently wrong. Verify facts before making decisions based on AI output.");
  
  doc.setFont("helvetica", "bold");
  addParagraph("AI Is a Tool, Not an Authority");
  doc.setFont("helvetica", "normal");
  addParagraph("Use AI to inform your thinking, not replace it. You remain responsible for final decisions.");
  
  doc.setFont("helvetica", "bold");
  addParagraph("Humans Stay in Control");
  doc.setFont("helvetica", "normal");
  addParagraph("Review, edit, and approve AI-generated content before using it publicly or professionally.");

  // Page 9: 7-Day Plan
  doc.addPage();
  y = margin;
  
  addSectionHeader("Your 7-Day Getting Started Plan");
  y += 5;
  
  const days = [
    { day: "Day 1", title: "Ask Questions", desc: "Open an AI assistant and ask 3 questions about topics you're curious about." },
    { day: "Day 2", title: "Rewrite Something", desc: "Take an email or document you've written and ask AI to improve it." },
    { day: "Day 3", title: "Plan Your Week", desc: "Ask AI to help you organize your schedule for the upcoming week." },
    { day: "Day 4", title: "Learn Something New", desc: "Pick a topic you've wanted to understand and ask AI to explain it simply." },
    { day: "Day 5", title: "Organize Ideas", desc: "Give AI a jumbled list of notes and ask it to create a clear outline." },
    { day: "Day 6", title: "Reflect", desc: "Review what worked. What prompts got the best results? What could be better?" },
    { day: "Day 7", title: "Build a Habit", desc: "Identify one daily task where AI can help. Commit to using it regularly." }
  ];
  
  days.forEach(({ day, title, desc }) => {
    y = checkPageBreak(20);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(primaryColor);
    doc.text(day + ": " + title, margin, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(textColor);
    const lines = doc.splitTextToSize(desc, contentWidth);
    doc.text(lines, margin, y);
    y += lines.length * 6 + 6;
  });

  // Page 10: Closing
  doc.addPage();
  y = margin;
  
  addSectionHeader("You're Ready");
  y += 5;
  
  addParagraph("Congratulations. You now have the foundation to use AI effectively in your everyday life.");
  
  addParagraph("Remember: AI is leverage, not replacement. It amplifies your capabilities without taking away your agency. The best results come from combining AI's speed and scale with your judgment and creativity.");
  
  addParagraph("Start small. Experiment often. The more you practice, the more natural it becomes.");
  
  addParagraph("You're not behind. You're exactly where you need to be to start using AI confidently.");
  
  y += 20;
  doc.setFontSize(14);
  doc.setTextColor(primaryColor);
  doc.setFont("helvetica", "bold");
  doc.text("Work Smarter. Live Better.", pageWidth / 2, y, { align: "center" });
  
  y += 15;
  doc.setFontSize(11);
  doc.setTextColor(mutedColor);
  doc.setFont("helvetica", "normal");
  doc.text("Signal Orange", pageWidth / 2, y, { align: "center" });
  doc.text("signalorange.io", pageWidth / 2, y + 6, { align: "center" });

  // Add page numbers
  const totalPages = doc.getNumberOfPages();
  for (let i = 2; i <= totalPages; i++) {
    doc.setPage(i);
    addFooter(i - 1, totalPages - 1);
  }

  doc.save("Signal_Orange_AI_for_Everyday_Productivity.pdf");
}
