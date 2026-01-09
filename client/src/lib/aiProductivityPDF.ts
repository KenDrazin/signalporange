import jsPDF from "jspdf";

const COLORS = {
  orange: "#FF6A00",
  charcoal: "#2D2D2D",
  text: "#333333",
  muted: "#666666",
  lightGray: "#F5F5F5",
  white: "#FFFFFF"
};

export async function generateFreePromptsPDF(): Promise<void> {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 25;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const checkPageBreak = (needed: number) => {
    if (y + needed > pageHeight - 30) {
      doc.addPage();
      y = margin + 15;
    }
  };

  const addFooter = (pageNum: number, totalPages: number) => {
    doc.setDrawColor(230, 230, 230);
    doc.line(margin, pageHeight - 18, pageWidth - margin, pageHeight - 18);
    doc.setFontSize(8);
    doc.setTextColor(COLORS.muted);
    doc.text("Signal Orange", margin, pageHeight - 10);
    if (pageNum > 1) {
      doc.text(`${pageNum}`, pageWidth - margin, pageHeight - 10, { align: "right" });
    }
  };

  const addOrangeRule = () => {
    doc.setDrawColor(255, 106, 0);
    doc.setLineWidth(0.5);
    doc.line(margin, y, margin + 30, y);
    y += 8;
  };

  // COVER PAGE
  y = 60;
  
  doc.setFontSize(32);
  doc.setTextColor(COLORS.charcoal);
  doc.setFont("helvetica", "bold");
  doc.text("10 AI Prompts", margin, y);
  
  y += 14;
  doc.setFontSize(18);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(COLORS.muted);
  doc.text("to Save You an Hour a Day", margin, y);
  
  y += 25;
  addOrangeRule();
  
  y += 5;
  doc.setFontSize(11);
  doc.setTextColor(COLORS.text);
  doc.setFont("helvetica", "normal");
  
  const introText = "These prompts aren't magic tricks. They work because they reduce friction, cut down on mental load, and help you avoid rework.";
  const introLines = doc.splitTextToSize(introText, contentWidth);
  doc.text(introLines, margin, y);
  y += introLines.length * 5.5 + 8;
  
  const intro2 = "The real power comes from how you use them—not from copying them perfectly. Adapt them. Talk back to AI. Make them yours.";
  const intro2Lines = doc.splitTextToSize(intro2, contentWidth);
  doc.text(intro2Lines, margin, y);
  y += intro2Lines.length * 5.5 + 15;

  doc.setFontSize(10);
  doc.setTextColor(COLORS.orange);
  doc.setFont("helvetica", "bold");
  doc.text("Signal Orange", margin, y);

  // PROMPTS
  doc.addPage();
  y = margin + 10;

  const prompts = [
    {
      num: 1,
      title: "Clarity",
      scenario: "When your thoughts are scattered and you can't figure out where to start.",
      prompt: "I have a messy set of thoughts about [topic]. Help me organize them into a clear structure. Ask me clarifying questions first, then suggest how to arrange these ideas logically.",
      why: "Instead of expecting AI to read your mind, this prompt invites a conversation. The clarifying questions surface what you actually mean.",
      tip: "Don't paste everything at once. Start with the messiest part and let the back-and-forth refine it."
    },
    {
      num: 2,
      title: "Email & Message Rewrite",
      scenario: "When you've written something but it sounds wrong, too harsh, or too weak.",
      prompt: "Rewrite this message to sound [more confident / warmer / more direct]. Keep my meaning but adjust the tone. Show me two versions so I can pick the right one: [paste your draft]",
      why: "Seeing two options helps you identify what feels right faster than endlessly tweaking one version.",
      tip: "Replace the bracketed tone with what you actually need. 'More diplomatic' or 'less passive' work well too."
    },
    {
      num: 3,
      title: "Planning",
      scenario: "When you're overwhelmed by a project or goal and don't know where to begin.",
      prompt: "I need to [goal] within [timeframe]. Break this into a simple step-by-step plan with realistic phases. Flag anything I might be underestimating.",
      why: "The 'flag anything I might be underestimating' part catches blind spots before they become problems.",
      tip: "After you get the plan, ask 'What's the smallest first step I can take today?' to build momentum."
    },
    {
      num: 4,
      title: "Decision Support",
      scenario: "When you're stuck between options and can't see clearly.",
      prompt: "I'm deciding between [Option A] and [Option B]. Give me three arguments for each. Then tell me what questions I should be asking myself to make this decision.",
      why: "This doesn't outsource your judgment—it sharpens it. The questions force you to think about what actually matters.",
      tip: "Add context about your priorities: 'I value stability over growth' or 'Time is more important than cost.'"
    },
    {
      num: 5,
      title: "Learning",
      scenario: "When you need to understand something new quickly without getting lost in jargon.",
      prompt: "Explain [topic] as if I'm smart but completely new to this field. Use one clear analogy. Then give me three follow-up questions I should ask to go deeper.",
      why: "The 'smart but new' framing gets explanations that respect your intelligence without assuming prior knowledge.",
      tip: "Actually ask those follow-up questions. The learning happens in the back-and-forth."
    },
    {
      num: 6,
      title: "Time-Saving Work",
      scenario: "When you're doing repetitive work that feels like it should be faster.",
      prompt: "I need to [task] for [number] items. Here's an example of what the input looks like and what the output should be. Create a template or approach I can reuse: [paste example]",
      why: "Showing AI an input/output pair teaches it your pattern. It can then apply that pattern at scale.",
      tip: "Start with 2-3 items to verify the pattern works before processing everything."
    },
    {
      num: 7,
      title: "Personal Life Organization",
      scenario: "When home, family, or personal admin is piling up and you need to get organized.",
      prompt: "Help me create a simple system for [managing groceries / coordinating family schedules / tracking household tasks]. I want something I'll actually stick to, not an elaborate system. What's the minimum viable approach?",
      why: "The 'minimum viable' framing prevents AI from suggesting overcomplicated systems you'll abandon.",
      tip: "Be honest about your constraints: 'I have 10 minutes a day max for this' gets better suggestions."
    },
    {
      num: 8,
      title: "Reflection & Thinking",
      scenario: "When you need to think something through but don't have a good sounding board.",
      prompt: "I'm trying to figure out [situation]. I think [your current thinking]. Play devil's advocate—challenge my assumptions and help me see what I might be missing.",
      why: "This uses AI as a thinking partner, not an answer machine. The pushback helps you pressure-test your reasoning.",
      tip: "Follow up with 'What's the strongest argument against what you just said?' to go deeper."
    },
    {
      num: 9,
      title: "Prompt Repair",
      scenario: "When AI gave you a bad response and you don't want to start over.",
      prompt: "That response wasn't quite right. The problem is [what was wrong]. Keep [what was good] but change [what needs fixing]. Try again with those adjustments.",
      why: "Most people start over when they get a bad response. Repairing is faster and teaches you what works.",
      tip: "Be specific about what was wrong. 'Too formal' or 'missed my main point' gives AI something to fix."
    },
    {
      num: 10,
      title: "Daily Second Brain",
      scenario: "At the end of a busy day when your head is full and you need to clear it.",
      prompt: "I'm doing a brain dump. Here's everything on my mind right now. Help me sort this into: things I can act on tomorrow, things that can wait, and things I should let go of: [paste your thoughts]",
      why: "This reduces mental clutter so you can actually rest. The 'let go of' category is often the most valuable.",
      tip: "Do this at the same time each day. It works better as a habit than a one-off."
    }
  ];

  prompts.forEach((p) => {
    checkPageBreak(70);
    
    doc.setFontSize(12);
    doc.setTextColor(COLORS.charcoal);
    doc.setFont("helvetica", "bold");
    doc.text(`${p.num}. ${p.title}`, margin, y);
    y += 7;
    
    doc.setFontSize(9);
    doc.setTextColor(COLORS.muted);
    doc.setFont("helvetica", "italic");
    const scenarioLines = doc.splitTextToSize(p.scenario, contentWidth);
    doc.text(scenarioLines, margin, y);
    y += scenarioLines.length * 4 + 6;
    
    doc.setDrawColor(255, 106, 0);
    doc.setLineWidth(0.3);
    doc.line(margin, y - 3, margin + 2, y - 3);
    
    doc.setFontSize(10);
    doc.setTextColor(COLORS.text);
    doc.setFont("helvetica", "normal");
    const promptLines = doc.splitTextToSize(p.prompt, contentWidth);
    doc.text(promptLines, margin, y + 2);
    y += promptLines.length * 4.5 + 8;
    
    doc.setFontSize(9);
    doc.setTextColor(COLORS.muted);
    doc.setFont("helvetica", "normal");
    const whyLines = doc.splitTextToSize(`Why it works: ${p.why}`, contentWidth);
    doc.text(whyLines, margin, y);
    y += whyLines.length * 4 + 4;
    
    doc.setTextColor(COLORS.orange);
    const tipLines = doc.splitTextToSize(`Tip: ${p.tip}`, contentWidth);
    doc.text(tipLines, margin, y);
    y += tipLines.length * 4 + 14;
  });

  // CLOSING
  checkPageBreak(50);
  y += 8;
  addOrangeRule();
  
  doc.setFontSize(14);
  doc.setTextColor(COLORS.charcoal);
  doc.setFont("helvetica", "bold");
  doc.text("What Now?", margin, y);
  y += 10;
  
  doc.setFontSize(10);
  doc.setTextColor(COLORS.text);
  doc.setFont("helvetica", "normal");
  
  const closingText = "Prompts are a skill, not a hack. The more you use them, the more natural they become. Start with one or two that fit your day. Experiment. Pay attention to what works.";
  const closingLines = doc.splitTextToSize(closingText, contentWidth);
  doc.text(closingLines, margin, y);
  y += closingLines.length * 5 + 10;
  
  doc.setTextColor(COLORS.muted);
  const closing2 = "If these helped, the full Signal Orange guide goes deeper into how and why this works—with real examples, a 14-day habit builder, and techniques that stick.";
  const closing2Lines = doc.splitTextToSize(closing2, contentWidth);
  doc.text(closing2Lines, margin, y);
  y += closing2Lines.length * 5 + 10;
  
  doc.setFontSize(9);
  doc.setTextColor(COLORS.orange);
  doc.text("signalorange.io/ai-productivity", margin, y);

  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    addFooter(i, totalPages);
  }

  doc.save("Signal_Orange_10_AI_Prompts.pdf");
}

export async function generateAIProductivityPDF(): Promise<void> {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 25;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  let currentPageNum = 1;

  const addFooter = () => {
    doc.setDrawColor(230, 230, 230);
    doc.line(margin, pageHeight - 18, pageWidth - margin, pageHeight - 18);
    doc.setFontSize(8);
    doc.setTextColor(COLORS.muted);
    doc.text("Signal Orange", margin, pageHeight - 10);
    if (currentPageNum > 1) {
      doc.text(`${currentPageNum}`, pageWidth - margin, pageHeight - 10, { align: "right" });
    }
  };

  const checkPageBreak = (neededSpace: number): number => {
    if (y + neededSpace > pageHeight - 35) {
      doc.addPage();
      currentPageNum++;
      y = margin + 10;
    }
    return y;
  };

  const addOrangeRule = () => {
    doc.setDrawColor(255, 106, 0);
    doc.setLineWidth(0.5);
    doc.line(margin, y, margin + 35, y);
    y += 10;
  };

  const addSectionHeader = (title: string): number => {
    y = checkPageBreak(30);
    y += 5;
    addOrangeRule();
    doc.setFontSize(18);
    doc.setTextColor(COLORS.charcoal);
    doc.setFont("helvetica", "bold");
    doc.text(title, margin, y);
    y += 12;
    doc.setTextColor(COLORS.text);
    doc.setFont("helvetica", "normal");
    return y;
  };

  const addSubHeader = (title: string): number => {
    y = checkPageBreak(18);
    doc.setFontSize(12);
    doc.setTextColor(COLORS.charcoal);
    doc.setFont("helvetica", "bold");
    doc.text(title, margin, y);
    y += 8;
    doc.setFont("helvetica", "normal");
    return y;
  };

  const addParagraph = (text: string, fontSize: number = 10): number => {
    doc.setFontSize(fontSize);
    doc.setTextColor(COLORS.text);
    const lines = doc.splitTextToSize(text, contentWidth);
    for (const line of lines) {
      y = checkPageBreak(6);
      doc.text(line, margin, y);
      y += 5;
    }
    y += 4;
    return y;
  };

  const addBulletPoint = (text: string): number => {
    y = checkPageBreak(12);
    doc.setFontSize(10);
    doc.setTextColor(COLORS.orange);
    doc.text("—", margin, y);
    doc.setTextColor(COLORS.text);
    const lines = doc.splitTextToSize(text, contentWidth - 12);
    doc.text(lines, margin + 10, y);
    y += lines.length * 5 + 3;
    return y;
  };

  const addCallout = (text: string): number => {
    y = checkPageBreak(25);
    y += 3;
    doc.setDrawColor(255, 106, 0);
    doc.setLineWidth(0.5);
    doc.line(margin, y - 2, margin, y + 12);
    doc.setFontSize(10);
    doc.setTextColor(COLORS.muted);
    doc.setFont("helvetica", "italic");
    const lines = doc.splitTextToSize(text, contentWidth - 12);
    doc.text(lines, margin + 8, y + 2);
    y += lines.length * 5 + 10;
    doc.setFont("helvetica", "normal");
    return y;
  };

  const addScenario = (label: string, scenario: string, prompt: string, outcome: string): number => {
    y = checkPageBreak(55);
    
    doc.setFontSize(10);
    doc.setTextColor(COLORS.orange);
    doc.setFont("helvetica", "bold");
    doc.text(label, margin, y);
    y += 8;
    
    doc.setTextColor(COLORS.text);
    doc.setFont("helvetica", "normal");
    const scenarioLines = doc.splitTextToSize(scenario, contentWidth);
    doc.text(scenarioLines, margin, y);
    y += scenarioLines.length * 5 + 6;
    
    doc.setTextColor(COLORS.muted);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    const promptLines = doc.splitTextToSize(`"${prompt}"`, contentWidth);
    doc.text(promptLines, margin, y);
    y += promptLines.length * 4.5 + 6;
    
    doc.setFont("helvetica", "normal");
    doc.setTextColor(COLORS.text);
    doc.setFontSize(10);
    const outcomeLines = doc.splitTextToSize(outcome, contentWidth);
    doc.text(outcomeLines, margin, y);
    y += outcomeLines.length * 5 + 12;
    
    return y;
  };

  // COVER PAGE
  y = 55;
  
  doc.setFontSize(36);
  doc.setTextColor(COLORS.charcoal);
  doc.setFont("helvetica", "bold");
  doc.text("AI for Everyday", margin, y);
  y += 14;
  doc.text("Productivity", margin, y);
  
  y += 20;
  doc.setDrawColor(255, 106, 0);
  doc.setLineWidth(0.8);
  doc.line(margin, y, margin + 45, y);
  
  y += 18;
  doc.setFontSize(13);
  doc.setTextColor(COLORS.muted);
  doc.setFont("helvetica", "normal");
  doc.text("A Practical Guide to Working Smarter with AI", margin, y);
  
  y += 30;
  doc.setFontSize(10);
  doc.setTextColor(COLORS.text);
  doc.text("No jargon. No hype. Just skills you can use today.", margin, y);

  y = 180;
  doc.setFontSize(11);
  doc.setTextColor(COLORS.orange);
  doc.setFont("helvetica", "bold");
  doc.text("Signal Orange", margin, y);

  // TABLE OF CONTENTS
  doc.addPage();
  currentPageNum++;
  y = margin + 15;
  
  addOrangeRule();
  doc.setFontSize(18);
  doc.setTextColor(COLORS.charcoal);
  doc.setFont("helvetica", "bold");
  doc.text("Contents", margin, y);
  y += 15;

  const tocItems = [
    "Introduction",
    "The Basics Without the Buzzwords",
    "What AI Actually Does Well",
    "Real Life: Four People, Four Mornings",
    "Prompting: The Skill That Changes Everything",
    "Prompt Evolution: Getting Better Results",
    "Thinking With AI",
    "Common Mistakes and How to Avoid Them",
    "Safety and Common Sense",
    "Your 14-Day Habit Builder",
    "Before and After: What Changes",
    "Moving Forward"
  ];

  tocItems.forEach((item, index) => {
    doc.setFontSize(10);
    doc.setTextColor(COLORS.text);
    doc.setFont("helvetica", "normal");
    doc.text(item, margin, y);
    y += 9;
  });

  // INTRODUCTION
  doc.addPage();
  currentPageNum++;
  y = margin + 10;
  
  addSectionHeader("Introduction");
  
  addParagraph("I've read dozens of AI guides. Most of them have the same problem: they're written by people explaining AI, not people using it.");
  
  addParagraph("You can tell within the first page. Everything sounds technically correct but practically useless. Lots of definitions. Lots of theory. Very little that helps you actually get things done.");
  
  addParagraph("This guide is different. I use AI tools daily—not as a novelty, but as part of how I work. And I've noticed something: the gap between 'knowing about AI' and 'using AI well' is enormous.");
  
  addParagraph("Most people get stuck in the middle. They sign up for ChatGPT. Try it once or twice. It feels underwhelming. They forget about it. Months later, they hear someone talking about how AI 'changed their workflow' and wonder what they're missing.");
  
  addParagraph("Usually, they're missing two things: realistic expectations and practical technique.");
  
  y += 5;
  addSubHeader("What This Guide Will Do");
  
  addParagraph("This isn't a comprehensive manual on artificial intelligence. It won't teach you machine learning or help you build AI systems.");
  
  addParagraph("What it will do is give you a practical foundation. By the end, you'll know how to use AI as a thinking partner, a writing assistant, and a productivity tool. You'll understand when AI helps and when it doesn't. You'll have prompts you can use immediately. And you'll have a two-week plan to build the habit.");

  addCallout("Most AI guides overwhelm you with possibilities. This one focuses on repetition and refinement. You'll learn a few techniques and practice them until they feel natural.");

  // THE BASICS
  doc.addPage();
  currentPageNum++;
  y = margin + 10;
  
  addSectionHeader("The Basics Without the Buzzwords");
  
  addParagraph("Let's get the definitions out of the way. These are the terms you'll encounter, explained in plain language.");
  
  y += 3;
  addSubHeader("Artificial Intelligence");
  addParagraph("Software that can process information, recognize patterns, and respond in ways that seem intelligent. Think of it like a capable assistant that learned by reading enormous amounts of text and data.");
  
  addSubHeader("Large Language Models");
  addParagraph("The AI systems you interact with through chat—ChatGPT, Claude, Gemini. They predict what text should come next based on patterns they learned during training. Simple idea, remarkably powerful in practice.");
  
  addSubHeader("Prompts");
  addParagraph("The instructions you give to AI. This is the most important concept in this guide. Better prompts lead to dramatically better results. We'll spend a lot of time on this.");
  
  addSubHeader("Generative AI");
  addParagraph("AI that creates new content rather than retrieving it. When you ask ChatGPT to write an email, it's generating that email from scratch based on your instructions.");

  addCallout("You don't need to understand neural networks or training data. You just need to know how to work with AI. That's what we'll focus on.");

  // WHAT AI DOES WELL
  doc.addPage();
  currentPageNum++;
  y = margin + 10;
  
  addSectionHeader("What AI Actually Does Well");
  
  addParagraph("AI isn't magic. It's a tool with specific strengths. Understanding what it's good at helps you use it effectively.");
  
  y += 3;
  addSubHeader("AI Excels At");
  
  addBulletPoint("Drafting first versions — Getting words on the page when you're stuck staring at a blank screen.");
  addBulletPoint("Rewriting and refining — Taking something you've written and making it clearer, shorter, or adjusted for a different audience.");
  addBulletPoint("Summarizing — Condensing long documents or meeting notes into key points.");
  addBulletPoint("Brainstorming — Generating ideas or angles you might not have considered.");
  addBulletPoint("Explaining complex topics — Breaking down technical subjects into understandable language.");
  addBulletPoint("Structuring information — Taking messy notes and organizing them into outlines or frameworks.");
  
  y += 5;
  addSubHeader("AI Struggles With");
  
  addBulletPoint("Facts and recent information — AI's training data has a cutoff date. It can be confidently wrong.");
  addBulletPoint("Your personal context — It doesn't know your relationships, your company culture, or your situation.");
  addBulletPoint("Judgment calls — It can present options but can't weigh them against your values and priorities.");
  addBulletPoint("Consistency across sessions — Each conversation starts fresh unless you provide context.");

  addCallout("The pattern is clear: AI is good at generating and organizing. It's not good at knowing things about your specific situation or making decisions for you.");

  // REAL LIFE SCENARIOS
  doc.addPage();
  currentPageNum++;
  y = margin + 10;
  
  addSectionHeader("Real Life: Four People, Four Mornings");
  
  addParagraph("Theory is useful. Examples are better. Here are four people using AI in ways that actually save time.");
  
  y += 5;
  addScenario(
    "Sarah — Product Manager",
    "Sarah has back-to-back meetings and needs to send a project update. She has notes scattered across three documents.",
    "Here are my scattered notes from this week. Help me write a clear project update email for stakeholders. Keep it under 200 words and highlight the key decision we need from them.",
    "She gets a draft in 30 seconds. Edits two sentences. Sends it. What would have taken 20 minutes of staring at a blank email takes 3."
  );
  
  addScenario(
    "Marcus — Small Business Owner",
    "Marcus needs to respond to a frustrated customer review. He wants to sound professional without being defensive.",
    "A customer left this negative review. Help me draft a response that acknowledges their frustration, explains what happened, and offers a solution. Keep it genuine, not corporate.",
    "He gets a response that sounds human. He adjusts the tone slightly—it was a bit too apologetic—and posts it. Relationship saved."
  );
  
  addScenario(
    "Elena — Graduate Student",
    "Elena is reading a dense academic paper for her research. It's 40 pages and she has two hours before her advisor meeting.",
    "Summarize this paper's main argument, methodology, and key findings. Then give me three questions I should ask about the methodology.",
    "She gets the core ideas in 2 minutes instead of 45. Uses the extra time to actually think about implications."
  );
  
  addScenario(
    "David — Team Lead",
    "David needs to give feedback on a team member's proposal. He wants to be constructive but the proposal needs significant work.",
    "I need to give feedback on this proposal. It has good ideas but the structure is confusing and the timeline is unrealistic. Help me write feedback that's honest but encouraging.",
    "He gets a template that's direct without being harsh. Adjusts a few phrases to match his voice. Sends it feeling confident instead of anxious."
  );

  // PROMPTING
  doc.addPage();
  currentPageNum++;
  y = margin + 10;
  
  addSectionHeader("Prompting: The Skill That Changes Everything");
  
  addParagraph("The difference between frustrating AI interactions and useful ones usually comes down to how you ask. Here's how to ask better.");
  
  y += 3;
  addSubHeader("The Anatomy of a Good Prompt");
  
  addParagraph("Good prompts share common elements. Not every prompt needs all of them, but knowing what's available helps.");
  
  addBulletPoint("Context — What situation are you in? What's the background?");
  addBulletPoint("Task — What do you want AI to do? Be specific.");
  addBulletPoint("Format — How should the output look? Length, structure, tone.");
  addBulletPoint("Constraints — What should it avoid? What limits apply?");
  
  y += 5;
  addSubHeader("Examples That Work");
  
  addParagraph("Vague: 'Help me with my email.'");
  addParagraph("Better: 'Rewrite this email to sound more confident. Keep it under 150 words. The recipient is a potential client.'");
  
  y += 3;
  addParagraph("Vague: 'Explain machine learning.'");
  addParagraph("Better: 'Explain machine learning to someone with no technical background. Use an analogy. Keep it to three paragraphs.'");
  
  addCallout("You don't need perfect prompts. You need prompts that are specific enough to get you 80% of the way there. You can refine from there.");

  // PROMPT EVOLUTION
  doc.addPage();
  currentPageNum++;
  y = margin + 10;
  
  addSectionHeader("Prompt Evolution: Getting Better Results");
  
  addParagraph("Most people give up too early. They send one prompt, get a mediocre response, and assume AI isn't that useful. The skill is in the follow-up.");
  
  y += 3;
  addSubHeader("The Refinement Loop");
  
  addParagraph("Think of prompting as a conversation, not a command. You're iterating toward what you want.");
  
  addBulletPoint("First prompt — Get something on the page. It won't be perfect.");
  addBulletPoint("Identify the gap — What's missing? Too long? Wrong tone? Missing context?");
  addBulletPoint("Refine — Tell AI specifically what to change. 'Make it shorter' or 'Add more examples.'");
  addBulletPoint("Repeat — Keep refining until it's useful. Usually takes 2-3 rounds.");
  
  y += 5;
  addSubHeader("Useful Follow-Up Phrases");
  
  addParagraph("'That's too long. Cut it in half while keeping the main points.'");
  addParagraph("'The tone is too formal. Make it sound like a casual conversation.'");
  addParagraph("'You missed my main point, which is [X]. Rewrite with that as the focus.'");
  addParagraph("'Give me three alternative versions with different approaches.'");
  addParagraph("'What questions should I be asking that I haven't thought of?'");

  addCallout("The best results come from treating AI like a collaborator you're directing, not a magic box you're hoping will read your mind.");

  // THINKING WITH AI
  doc.addPage();
  currentPageNum++;
  y = margin + 10;
  
  addSectionHeader("Thinking With AI");
  
  addParagraph("Most people use AI to do things faster. The more interesting use is thinking better.");
  
  y += 3;
  addSubHeader("AI as a Thinking Partner");
  
  addParagraph("When you're stuck on a problem, AI can help in ways that go beyond just writing things for you.");
  
  addBulletPoint("Devil's advocate — Ask AI to challenge your assumptions or argue the opposite position.");
  addBulletPoint("Steelman — Ask AI to present the strongest version of an argument you disagree with.");
  addBulletPoint("Explore implications — Ask 'What are the second-order effects of this decision?'");
  addBulletPoint("Identify blind spots — Ask 'What am I probably not considering here?'");
  
  y += 5;
  addSubHeader("Questions That Unlock Deeper Thinking");
  
  addParagraph("'What would a skeptic say about this approach?'");
  addParagraph("'What assumptions am I making that might be wrong?'");
  addParagraph("'If this fails, what would be the most likely reason?'");
  addParagraph("'Who has solved a similar problem in a different field?'");

  addCallout("Using AI to think better—not just faster—is where the real leverage comes from. The goal isn't to outsource your thinking. It's to sharpen it.");

  // COMMON MISTAKES
  doc.addPage();
  currentPageNum++;
  y = margin + 10;
  
  addSectionHeader("Common Mistakes and How to Avoid Them");
  
  addParagraph("After watching hundreds of people use AI, I see the same mistakes repeatedly. Here's how to skip the learning curve.");
  
  y += 3;
  addSubHeader("Mistake 1: Expecting Mind Reading");
  addParagraph("AI doesn't know what you want unless you tell it. Vague prompts get vague results. The fix: be specific about context, format, and constraints.");
  
  addSubHeader("Mistake 2: Giving Up After One Try");
  addParagraph("First responses are rarely perfect. That's normal. The fix: treat it as a draft and refine. Tell AI what to change.");
  
  addSubHeader("Mistake 3: Trusting Facts Without Checking");
  addParagraph("AI can be confidently wrong about facts, dates, and current information. The fix: verify anything important. Use AI for drafts and structure, not as a fact source.");
  
  addSubHeader("Mistake 4: Ignoring Tone");
  addParagraph("AI defaults to a generic professional tone that often sounds robotic. The fix: specify the tone you want. 'Sound like a friendly colleague' or 'Keep it casual.'");
  
  addSubHeader("Mistake 5: Massive Prompts");
  addParagraph("Dumping everything into one giant prompt usually backfires. The fix: start simple, then add detail as needed. Build up, don't dump down.");

  addCallout("Most 'AI failures' are actually prompting failures. The tool works. The instructions need adjustment.");

  // SAFETY
  doc.addPage();
  currentPageNum++;
  y = margin + 10;
  
  addSectionHeader("Safety and Common Sense");
  
  addParagraph("AI is powerful. Power requires responsibility. Here's what to keep in mind.");
  
  y += 3;
  addSubHeader("What Not to Share");
  
  addBulletPoint("Personal identifying information — Social security numbers, passwords, sensitive personal details.");
  addBulletPoint("Confidential business information — Trade secrets, proprietary data, unreleased product details.");
  addBulletPoint("Other people's private information — Health records, financial details, personal communications without consent.");
  
  y += 5;
  addSubHeader("Verification Matters");
  
  addParagraph("AI can generate plausible-sounding information that's completely wrong. Always verify facts, statistics, and claims before using them in important contexts. AI is great for drafts; it's not a replacement for fact-checking.");
  
  y += 5;
  addSubHeader("Judgment Is Still Yours");
  
  addParagraph("AI can help you think through decisions, but the decision is still yours. Don't outsource judgment on important matters. Use AI to expand your thinking, then apply your own values and priorities.");

  addCallout("Think of AI like a very capable intern: helpful for drafts and research, but you're still responsible for the final product.");

  // 14-DAY HABIT BUILDER
  doc.addPage();
  currentPageNum++;
  y = margin + 10;
  
  addSectionHeader("Your 14-Day Habit Builder");
  
  addParagraph("Reading about AI won't make you better at using it. Practice will. Here's a two-week plan to build the habit.");
  
  y += 5;
  addSubHeader("Week 1: Foundation");
  
  addBulletPoint("Day 1 — Use AI to rewrite one email before sending it.");
  addBulletPoint("Day 2 — Summarize a long article or document you need to read.");
  addBulletPoint("Day 3 — Ask AI to explain something you've been meaning to learn.");
  addBulletPoint("Day 4 — Draft a message you've been putting off.");
  addBulletPoint("Day 5 — Use AI to brainstorm ideas for a current project.");
  addBulletPoint("Day 6 — Organize scattered notes into a clear outline.");
  addBulletPoint("Day 7 — Reflect: Which of these felt most useful?");
  
  y += 5;
  addSubHeader("Week 2: Integration");
  
  addBulletPoint("Day 8 — Use your most useful technique twice today.");
  addBulletPoint("Day 9 — Try the 'devil's advocate' thinking technique.");
  addBulletPoint("Day 10 — Use the prompt repair technique when you get a bad response.");
  addBulletPoint("Day 11 — End your day with the 'brain dump' prompt.");
  addBulletPoint("Day 12 — Use AI to prepare for a meeting or conversation.");
  addBulletPoint("Day 13 — Help someone else use AI for one of their tasks.");
  addBulletPoint("Day 14 — Review: What's now part of your workflow?");

  addCallout("By day 14, you should have 2-3 use cases that feel natural. That's success. You don't need to use AI for everything—just the things where it genuinely helps.");

  // BEFORE AND AFTER
  doc.addPage();
  currentPageNum++;
  y = margin + 10;
  
  addSectionHeader("Before and After: What Changes");
  
  addParagraph("Here's what to expect as AI becomes part of your workflow.");
  
  y += 5;
  addSubHeader("Before");
  
  addBulletPoint("Staring at blank pages, trying to start writing.");
  addBulletPoint("Putting off difficult messages because you don't know what to say.");
  addBulletPoint("Skimming long documents and missing important details.");
  addBulletPoint("Struggling to organize scattered thoughts.");
  addBulletPoint("Making decisions based on whatever comes to mind first.");
  
  y += 5;
  addSubHeader("After");
  
  addBulletPoint("Starting with a draft in 30 seconds, then editing it into shape.");
  addBulletPoint("Getting help with tricky messages so you can send them with confidence.");
  addBulletPoint("Getting summaries of long documents and focusing on what matters.");
  addBulletPoint("Turning messy notes into clear outlines quickly.");
  addBulletPoint("Using AI to challenge your thinking before making important decisions.");

  addCallout("The change isn't dramatic. It's practical. You save 30 minutes here, avoid a difficult conversation there. Over time, it adds up.");

  // MOVING FORWARD
  doc.addPage();
  currentPageNum++;
  y = margin + 10;
  
  addSectionHeader("Moving Forward");
  
  addParagraph("You now have what you need to start using AI productively. Not as a gimmick or novelty, but as a practical tool that saves time and improves your work.");
  
  addParagraph("The key is practice. Start with the 14-day plan. Notice what works for you. Build on that. Ignore what doesn't fit.");
  
  addParagraph("AI is evolving quickly. New tools and capabilities appear regularly. But the fundamentals don't change much: clear communication, iterative refinement, knowing when AI helps and when it doesn't.");
  
  addParagraph("If you've made it this far, you're already ahead of most people. They're still wondering whether AI is 'worth trying.' You're actually using it.");
  
  y += 10;
  addOrangeRule();
  
  doc.setFontSize(11);
  doc.setTextColor(COLORS.muted);
  doc.text("Thanks for reading.", margin, y);
  y += 8;
  doc.text("Now go save some time.", margin, y);
  
  y += 20;
  doc.setFontSize(10);
  doc.setTextColor(COLORS.orange);
  doc.setFont("helvetica", "bold");
  doc.text("Signal Orange", margin, y);
  doc.setFont("helvetica", "normal");
  y += 6;
  doc.setTextColor(COLORS.muted);
  doc.text("signalorange.io", margin, y);

  // Add footers to all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    currentPageNum = i;
    addFooter();
  }

  doc.save("AI_for_Everyday_Productivity.pdf");
}
