import jsPDF from "jspdf";

export async function generateFreePromptsPDF(): Promise<void> {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const primaryColor = "#FF6A00";
  const textColor = "#1a1a1a";
  const mutedColor = "#666666";

  const checkPageBreak = (needed: number) => {
    if (y + needed > pageHeight - 25) {
      doc.addPage();
      y = margin;
    }
  };

  const addFooter = () => {
    doc.setFontSize(8);
    doc.setTextColor(mutedColor);
    doc.text("Signal Orange", margin, pageHeight - 10);
    doc.text("signalorange.io", pageWidth - margin, pageHeight - 10, { align: "right" });
  };

  // Cover
  doc.setFillColor(255, 106, 0);
  doc.rect(0, 0, pageWidth, 55, "F");
  
  doc.setFontSize(28);
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.text("10 AI Prompts", pageWidth / 2, 32, { align: "center" });
  doc.setFontSize(14);
  doc.text("to Save You an Hour a Day", pageWidth / 2, 46, { align: "center" });

  y = 75;
  doc.setFontSize(11);
  doc.setTextColor(textColor);
  doc.setFont("helvetica", "normal");
  
  const introText = "These prompts aren't magic tricks. They work because they reduce friction, cut down on mental load, and help you avoid rework. The real power comes from how you use them—not from copying them perfectly. Adapt them. Talk back to AI. Make them yours.";
  const introLines = doc.splitTextToSize(introText, contentWidth);
  doc.text(introLines, margin, y);
  y += introLines.length * 5.5 + 12;

  // Prompts data with full structure
  const prompts = [
    {
      num: 1,
      title: "Clarity Prompt",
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
      tip: "Replace the bracketed tone with what you actually need. 'More diplomatic' and 'less passive' work well too."
    },
    {
      num: 3,
      title: "Planning Prompt",
      scenario: "When you're overwhelmed by a project or goal and don't know where to begin.",
      prompt: "I need to [goal] within [timeframe]. Break this into a simple step-by-step plan with realistic phases. Flag anything I might be underestimating.",
      why: "The 'flag anything I might be underestimating' part is crucial. It catches blind spots before they become problems.",
      tip: "After you get the plan, ask 'What's the smallest first step I can take today?' to build momentum."
    },
    {
      num: 4,
      title: "Decision Support",
      scenario: "When you're stuck between options and can't see clearly.",
      prompt: "I'm deciding between [Option A] and [Option B]. Give me three arguments for each. Then tell me what questions I should be asking myself to make this decision.",
      why: "This doesn't outsource your judgment—it sharpens it. The questions at the end force you to think about what actually matters to you.",
      tip: "Add context about your priorities: 'I value stability over growth' or 'Time is more important than cost right now.'"
    },
    {
      num: 5,
      title: "Learning Prompt",
      scenario: "When you need to understand something new quickly without getting lost in jargon.",
      prompt: "Explain [topic] as if I'm smart but completely new to this field. Use one clear analogy. Then give me three follow-up questions I should ask to go deeper.",
      why: "The 'smart but new' framing gets you explanations that respect your intelligence without assuming prior knowledge.",
      tip: "Actually ask those follow-up questions. The learning happens in the back-and-forth, not the first answer."
    },
    {
      num: 6,
      title: "Time-Saving Work Prompt",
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
      why: "The 'minimum viable' framing prevents AI from suggesting overcomplicated systems you'll abandon in a week.",
      tip: "Be honest about your constraints: 'I have 10 minutes a day max for this' gets better suggestions."
    },
    {
      num: 8,
      title: "Reflection & Thinking Prompt",
      scenario: "When you need to think something through but don't have a good sounding board.",
      prompt: "I'm trying to figure out [situation]. I think [your current thinking]. Play devil's advocate—challenge my assumptions and help me see what I might be missing.",
      why: "This uses AI as a thinking partner, not an answer machine. The pushback helps you pressure-test your own reasoning.",
      tip: "Follow up with 'What's the strongest argument against what you just said?' to go even deeper."
    },
    {
      num: 9,
      title: "Prompt Repair",
      scenario: "When AI gave you a bad response and you don't want to start over.",
      prompt: "That response wasn't quite right. The problem is [what was wrong]. Keep [what was good] but change [what needs fixing]. Try again with those adjustments.",
      why: "Most people start over when they get a bad response. Repairing is faster and teaches you what makes prompts work.",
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

  // Render each prompt
  prompts.forEach((p) => {
    checkPageBreak(75);
    
    // Title
    doc.setFontSize(13);
    doc.setTextColor(primaryColor);
    doc.setFont("helvetica", "bold");
    doc.text(`${p.num}. ${p.title}`, margin, y);
    y += 8;
    
    // Scenario
    doc.setFontSize(9);
    doc.setTextColor(mutedColor);
    doc.setFont("helvetica", "italic");
    const scenarioLines = doc.splitTextToSize(`When to use: ${p.scenario}`, contentWidth);
    doc.text(scenarioLines, margin, y);
    y += scenarioLines.length * 4 + 5;
    
    // The Prompt (in a box)
    doc.setFillColor(255, 245, 235);
    const promptLines = doc.splitTextToSize(p.prompt, contentWidth - 16);
    const boxHeight = promptLines.length * 4.5 + 12;
    doc.roundedRect(margin, y - 3, contentWidth, boxHeight, 2, 2, "F");
    
    doc.setFontSize(10);
    doc.setTextColor(textColor);
    doc.setFont("helvetica", "normal");
    doc.text(promptLines, margin + 8, y + 5);
    y += boxHeight + 5;
    
    // Why This Works
    doc.setFontSize(9);
    doc.setTextColor(textColor);
    doc.setFont("helvetica", "bold");
    doc.text("Why this works:", margin, y);
    doc.setFont("helvetica", "normal");
    const whyLines = doc.splitTextToSize(p.why, contentWidth - 25);
    doc.text(whyLines, margin + 28, y);
    y += Math.max(whyLines.length * 4, 4) + 4;
    
    // Pro Tip
    doc.setTextColor(primaryColor);
    doc.setFont("helvetica", "bold");
    doc.text("Pro tip:", margin, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(textColor);
    const tipLines = doc.splitTextToSize(p.tip, contentWidth - 20);
    doc.text(tipLines, margin + 18, y);
    y += Math.max(tipLines.length * 4, 4) + 12;
  });

  // Closing section
  checkPageBreak(60);
  y += 5;
  
  doc.setFontSize(14);
  doc.setTextColor(primaryColor);
  doc.setFont("helvetica", "bold");
  doc.text("What Now?", margin, y);
  y += 10;
  
  doc.setFontSize(10);
  doc.setTextColor(textColor);
  doc.setFont("helvetica", "normal");
  
  const closingText = "Prompts are a skill, not a hack. The more you use them, the more natural they become. Start with one or two that fit your day. Experiment. Pay attention to what works.";
  const closingLines = doc.splitTextToSize(closingText, contentWidth);
  doc.text(closingLines, margin, y);
  y += closingLines.length * 5 + 8;
  
  const closing2 = "If these helped, the full Signal Orange guide goes much deeper into how and why this works—with real examples, a 14-day habit builder, and techniques that stick.";
  const closing2Lines = doc.splitTextToSize(closing2, contentWidth);
  doc.text(closing2Lines, margin, y);
  y += closing2Lines.length * 5 + 8;
  
  doc.setTextColor(mutedColor);
  doc.setFontSize(9);
  doc.text("signalorange.io/ai-productivity", margin, y);

  // Add footers to all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    addFooter();
  }

  doc.save("Signal_Orange_10_AI_Prompts.pdf");
}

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
  const lightBg = "#FFF5EB";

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
    y = checkPageBreak(25);
    doc.setFontSize(18);
    doc.setTextColor(primaryColor);
    doc.setFont("helvetica", "bold");
    doc.text(title, margin, y);
    y += 12;
    doc.setTextColor(textColor);
    doc.setFont("helvetica", "normal");
    return y;
  };

  const addSubHeader = (title: string): number => {
    y = checkPageBreak(18);
    doc.setFontSize(13);
    doc.setTextColor(textColor);
    doc.setFont("helvetica", "bold");
    doc.text(title, margin, y);
    y += 8;
    doc.setFont("helvetica", "normal");
    return y;
  };

  const addParagraph = (text: string, fontSize: number = 11): number => {
    doc.setFontSize(fontSize);
    doc.setTextColor(textColor);
    const lines = doc.splitTextToSize(text, contentWidth);
    for (const line of lines) {
      y = checkPageBreak(7);
      doc.text(line, margin, y);
      y += 5.5;
    }
    y += 4;
    return y;
  };

  const addBulletPoint = (text: string): number => {
    y = checkPageBreak(12);
    doc.setFontSize(11);
    doc.setTextColor(primaryColor);
    doc.text("•", margin, y);
    doc.setTextColor(textColor);
    const lines = doc.splitTextToSize(text, contentWidth - 10);
    doc.text(lines, margin + 8, y);
    y += lines.length * 5.5 + 4;
    return y;
  };

  const addReflectionBox = (title: string, content: string): number => {
    y = checkPageBreak(35);
    y += 5;
    doc.setFillColor(255, 245, 235);
    const boxHeight = 30 + doc.splitTextToSize(content, contentWidth - 16).length * 5;
    doc.roundedRect(margin, y - 5, contentWidth, boxHeight, 3, 3, "F");
    doc.setFontSize(10);
    doc.setTextColor(primaryColor);
    doc.setFont("helvetica", "bold");
    doc.text(title, margin + 8, y + 3);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(textColor);
    const lines = doc.splitTextToSize(content, contentWidth - 16);
    doc.text(lines, margin + 8, y + 12);
    y += boxHeight + 8;
    return y;
  };

  const addScenarioBox = (scenario: string, prompt: string, outcome: string): number => {
    y = checkPageBreak(50);
    doc.setFillColor(245, 245, 245);
    const scenarioLines = doc.splitTextToSize(scenario, contentWidth - 16);
    const promptLines = doc.splitTextToSize(prompt, contentWidth - 16);
    const outcomeLines = doc.splitTextToSize(outcome, contentWidth - 16);
    const boxHeight = 35 + (scenarioLines.length + promptLines.length + outcomeLines.length) * 5;
    doc.roundedRect(margin, y, contentWidth, boxHeight, 3, 3, "F");
    
    let boxY = y + 8;
    doc.setFontSize(10);
    doc.setTextColor(mutedColor);
    doc.setFont("helvetica", "bold");
    doc.text("SCENARIO:", margin + 8, boxY);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(textColor);
    boxY += 6;
    doc.text(scenarioLines, margin + 8, boxY);
    boxY += scenarioLines.length * 5 + 5;
    
    doc.setTextColor(primaryColor);
    doc.setFont("helvetica", "bold");
    doc.text("PROMPT:", margin + 8, boxY);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(textColor);
    boxY += 6;
    doc.text(promptLines, margin + 8, boxY);
    boxY += promptLines.length * 5 + 5;
    
    doc.setTextColor(mutedColor);
    doc.setFont("helvetica", "bold");
    doc.text("RESULT:", margin + 8, boxY);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(textColor);
    boxY += 6;
    doc.text(outcomeLines, margin + 8, boxY);
    
    y += boxHeight + 10;
    return y;
  };

  // ============================================
  // COVER PAGE
  // ============================================
  doc.setFillColor(255, 106, 0);
  doc.rect(0, 0, pageWidth, 70, "F");
  
  doc.setFontSize(36);
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.text("AI for Everyday", pageWidth / 2, 40, { align: "center" });
  doc.text("Productivity", pageWidth / 2, 58, { align: "center" });

  doc.setFontSize(14);
  doc.setTextColor(textColor);
  doc.setFont("helvetica", "normal");
  y = 90;
  doc.text("A Practical Guide to Working Smarter with AI", pageWidth / 2, y, { align: "center" });
  
  y = 110;
  doc.setFontSize(11);
  doc.setTextColor(mutedColor);
  doc.text("No jargon. No hype.", pageWidth / 2, y, { align: "center" });
  doc.text("Just skills you can use today.", pageWidth / 2, y + 7, { align: "center" });

  y = 145;
  doc.setFontSize(10);
  doc.setTextColor(textColor);
  doc.text("Written by someone who uses AI every day", pageWidth / 2, y, { align: "center" });
  doc.text("not someone who writes about it.", pageWidth / 2, y + 6, { align: "center" });

  y = 180;
  doc.setFontSize(12);
  doc.setTextColor(primaryColor);
  doc.setFont("helvetica", "bold");
  doc.text("Signal Orange", pageWidth / 2, y, { align: "center" });

  // ============================================
  // TABLE OF CONTENTS
  // ============================================
  doc.addPage();
  y = margin;
  
  addSectionHeader("What's Inside");
  y += 5;

  const tocItems = [
    { title: "Introduction: A Different Kind of AI Guide", page: "3" },
    { title: "The Basics (Without the Buzzwords)", page: "4" },
    { title: "What AI Actually Does Well", page: "6" },
    { title: "Real Life: Four People, Four Mornings", page: "8" },
    { title: "Prompting: The Skill That Changes Everything", page: "11" },
    { title: "Prompt Evolution: Getting Better Results", page: "14" },
    { title: "Thinking With AI", page: "17" },
    { title: "Common Mistakes (And How to Avoid Them)", page: "19" },
    { title: "Safety and Common Sense", page: "22" },
    { title: "Your 14-Day Habit Builder", page: "24" },
    { title: "Before and After: What Changes", page: "29" },
    { title: "Moving Forward", page: "31" },
  ];

  tocItems.forEach(item => {
    y = checkPageBreak(10);
    doc.setFontSize(11);
    doc.setTextColor(textColor);
    doc.text(item.title, margin, y);
    doc.setTextColor(mutedColor);
    doc.text(item.page, pageWidth - margin, y, { align: "right" });
    y += 8;
  });

  // ============================================
  // INTRODUCTION
  // ============================================
  doc.addPage();
  y = margin;
  
  addSectionHeader("Introduction: A Different Kind of AI Guide");
  y += 5;
  
  addParagraph("I've read dozens of AI guides. Most of them have the same problem: they're written by people explaining AI, not people using it.");
  
  addParagraph("You can tell within the first page. Everything sounds technically correct but practically useless. Lots of definitions. Lots of theory. Very little that helps you actually get things done on a Tuesday afternoon when you're staring at a blank email and don't know where to start.");
  
  addParagraph("This guide is different. I use AI tools daily, not as a novelty, but as part of how I work. And I've noticed something: the gap between 'knowing about AI' and 'using AI well' is enormous. Most people get stuck in the middle.");
  
  addParagraph("They sign up for ChatGPT. They try it once or twice. It feels underwhelming. They forget about it. Months later, they hear someone talking about how AI 'changed their workflow' and wonder what they're missing.");
  
  addParagraph("Usually, they're missing two things: realistic expectations and practical technique.");
  
  y += 5;
  addSubHeader("What This Guide Will (and Won't) Do");
  
  addParagraph("This isn't a comprehensive manual on artificial intelligence. It's not going to teach you machine learning or help you build AI systems. It won't make you an expert in prompt engineering or turn you into a tech influencer.");
  
  addParagraph("What it will do is give you a practical foundation. By the end, you'll know how to use AI as a thinking partner, a writing assistant, and a productivity tool. You'll understand when AI helps and when it doesn't. You'll have prompts you can use immediately. And you'll have a two-week plan to build the habit.");
  
  addParagraph("That's it. Practical. Usable. Real.");
  
  addReflectionBox("Why This Actually Works", "Most AI guides overwhelm you with possibilities. This one focuses on repetition and refinement. You'll learn a few techniques and practice them until they feel natural. That's how real skill develops.");

  // ============================================
  // THE BASICS
  // ============================================
  doc.addPage();
  y = margin;
  
  addSectionHeader("The Basics (Without the Buzzwords)");
  y += 5;
  
  addParagraph("Let's get the definitions out of the way, but let's make them actually useful.");
  
  y += 3;
  addSubHeader("Artificial Intelligence (AI)");
  addParagraph("Software that can process information, recognize patterns, and respond in ways that seem intelligent. Think of it like a very capable assistant that learned by reading enormous amounts of text, code, and data. It doesn't 'think' like you do, but it can do things that look like thinking.");
  
  addSubHeader("Large Language Models (LLMs)");
  addParagraph("These are the AI systems you interact with through chat. ChatGPT, Claude, Gemini: they're all LLMs. They predict what text should come next based on patterns they learned during training. It sounds simple, but it's remarkably powerful in practice.");
  
  addSubHeader("Prompts");
  addParagraph("The instructions you give to AI. This is the most important concept in this guide. Better prompts lead to dramatically better results. We'll spend a lot of time on this.");
  
  addSubHeader("Generative AI");
  addParagraph("AI that creates new content rather than just retrieving it. When you ask ChatGPT to write an email, it's generating that email from scratch based on your instructions. It's not copying from a database somewhere.");
  
  addSubHeader("Copilots and Assistants");
  addParagraph("AI features built into tools you already use. Microsoft Copilot in Word, Google's AI in Docs, Notion AI: these are examples. They're the same underlying technology, just integrated into familiar software.");
  
  y += 5;
  addReflectionBox("What You Can Ignore", "You don't need to understand neural networks, transformers, or training data. You don't need to know how AI 'works' technically. You just need to know how to work with it. That's what we'll focus on.");

  // ============================================
  // WHAT AI DOES WELL
  // ============================================
  doc.addPage();
  y = margin;
  
  addSectionHeader("What AI Actually Does Well");
  y += 5;
  
  addParagraph("AI isn't magic. It's a tool with specific strengths. Understanding what it's good at helps you use it effectively instead of getting frustrated when it doesn't read your mind.");
  
  y += 3;
  addSubHeader("AI Excels At:");
  
  addBulletPoint("Drafting first versions: Getting words on the page when you're stuck staring at a blank screen. The first draft is often the hardest part, and AI handles it well.");
  
  addBulletPoint("Rewriting and refining: Taking something you've written and making it clearer, shorter, more professional, or adjusted for a different audience.");
  
  addBulletPoint("Summarizing: Condensing long documents, articles, or meeting notes into key points. Great for catching up quickly.");
  
  addBulletPoint("Brainstorming: Generating ideas, alternatives, or angles you might not have considered. It won't replace creative thinking, but it's a useful starting point.");
  
  addBulletPoint("Explaining complex topics: Breaking down technical or unfamiliar subjects into understandable language. Useful for learning or preparing presentations.");
  
  addBulletPoint("Structuring information: Taking messy notes or scattered thoughts and organizing them into outlines, lists, or frameworks.");
  
  addBulletPoint("Routine writing tasks: Form emails, templates, standard responses, the kinds of things that take time but don't require deep thought.");
  
  y += 5;
  addSubHeader("AI Struggles With:");
  
  addBulletPoint("Facts and recent information: AI's training data has a cutoff date. It can be confidently wrong about current events, recent statistics, or anything that changed after its training.");
  
  addBulletPoint("Your personal context: It doesn't know your relationships, your company culture, your specific situation. You have to provide that context explicitly.");
  
  addBulletPoint("Judgment calls: AI can present options, but it can't weigh trade-offs the way you can. Important decisions still require your judgment.");
  
  addBulletPoint("Emotional nuance: It can approximate tone, but it doesn't truly understand the emotional stakes of a difficult conversation or sensitive topic.");
  
  addBulletPoint("Original expertise: AI synthesizes existing information. It's not going to generate genuine insights in specialized domains where you're the expert.");
  
  addReflectionBox("The Real Lesson Here", "AI is a tool, not an oracle. It works best when you give it clear tasks and stay in control of the outcome. Use it for speed and scale. Use yourself for judgment and nuance.");

  // ============================================
  // REAL LIFE SCENARIOS
  // ============================================
  doc.addPage();
  y = margin;
  
  addSectionHeader("Real Life: Four People, Four Mornings");
  y += 5;
  
  addParagraph("Abstract advice only goes so far. Let's look at how AI actually fits into real workdays for real people.");
  
  y += 8;
  addSubHeader("Sarah: The Overwhelmed Professional");
  
  addParagraph("It's Monday morning. Sarah has 47 unread emails, a presentation due Thursday, and a performance review to write for someone on her team. She used to spend the first two hours of Monday just processing email. Now she starts differently.");
  
  addParagraph("She copies her five most complex emails into ChatGPT and asks: 'Summarize what each person needs from me and suggest a one-sentence response for each.' Within two minutes, she has a clear picture of priorities and draft responses to customize.");
  
  addParagraph("For the presentation, she pastes her rough notes and asks: 'Turn these into a 6-slide outline with key talking points for each slide.' She'll refine it, but the structure is there immediately.");
  
  addParagraph("The performance review takes the longest because it requires her judgment, but she uses AI to help with phrasing: 'Make this feedback about missed deadlines sound constructive rather than critical.'");
  
  addParagraph("By 10 AM, she's caught up on email and has drafts for both the presentation and review. She used to hit that point around 2 PM.");
  
  y += 8;
  addSubHeader("Marcus: The Parent Helping with Homework");
  
  addParagraph("Marcus's daughter is working on an essay about the Industrial Revolution. He remembers studying it decades ago, but the details are fuzzy. Instead of pretending to know or spending an hour on Wikipedia, he opens an AI assistant.");
  
  addScenarioBox(
    "His daughter is stuck on how to structure her essay.",
    "My 8th grader needs to write a 5-paragraph essay on how the Industrial Revolution changed daily life. Give me an outline she could use, with one specific example for each paragraph.",
    "A clear structure she can follow, with real examples like factory work schedules and child labor. Marcus doesn't write the essay for her. He gives her a framework to work within."
  );

  doc.addPage();
  y = margin;

  addSubHeader("Jamie: The Anxious Email Writer");
  
  addParagraph("Jamie has to send a difficult email to a client. The project is behind schedule, and it's partially Jamie's fault. The email has been sitting in drafts for three days because every version sounds either too defensive or too apologetic.");
  
  addParagraph("Jamie finally tries a different approach. Copies the situation into ChatGPT with one request: 'Write three different versions of this email. One that's direct and takes responsibility. One that's more formal and focuses on the solution. One that's warmer and emphasizes the relationship.'");
  
  addParagraph("Seeing three options side by side makes the choice clear. Jamie takes pieces from two versions, adds a personal touch, and sends the email within ten minutes. It's not perfect, but it's done.");
  
  y += 8;
  addSubHeader("David: The Trip Planner");
  
  addParagraph("David is planning a week in Portugal with his partner. They have different travel styles: he wants history and architecture, she wants beaches and good food. Planning usually means hours of reading travel blogs and arguing about priorities.");
  
  addParagraph("This time, David starts with AI: 'We're spending 7 days in Portugal. I like historical sites and architecture. My partner prefers beaches, food, and relaxing. Create a day-by-day itinerary that balances both, with specific recommendations for each.'");
  
  addParagraph("The first suggestion isn't perfect, but it's a starting point. He asks follow-up questions: 'Move the beach days to the end' and 'Add more restaurant recommendations for Lisbon.' Within 20 minutes, he has a detailed itinerary both of them are excited about.");
  
  addReflectionBox("The Pattern to Notice", "None of these people used AI to replace their thinking. They used it to speed up the parts that were slowing them down: processing information, generating drafts, exploring options. The final decisions were still theirs.");

  // ============================================
  // PROMPTING DEEP DIVE
  // ============================================
  doc.addPage();
  y = margin;
  
  addSectionHeader("Prompting: The Skill That Changes Everything");
  y += 5;
  
  addParagraph("Here's the uncomfortable truth: most people get mediocre results from AI because they write mediocre prompts. And they don't realize it's their prompts that are the problem.");
  
  addParagraph("A prompt isn't just a question. It's a set of instructions. The more specific and clear those instructions are, the better the output. This sounds obvious, but it's surprisingly hard to do well at first.");
  
  y += 5;
  addSubHeader("The Core Framework: Role + Task + Context + Format");
  
  addParagraph("There are many prompting frameworks, but this one covers most use cases. Think of it as four elements you're providing to the AI:");
  
  addBulletPoint("Role: Who should AI pretend to be? An editor? A teacher? A strategy consultant? This shapes the perspective and expertise of the response.");
  
  addBulletPoint("Task: What exactly do you want? Be specific. 'Write an email' is vague. 'Write a follow-up email to a client who missed our meeting' is clear.");
  
  addBulletPoint("Context: What background information does AI need? Who's the audience? What's the situation? What have you already tried?");
  
  addBulletPoint("Format: How should the output look? Bullet points? A paragraph? A table? A specific length? Tell AI what you want.");
  
  y += 5;
  addSubHeader("A Practical Example");
  
  addParagraph("Bad prompt: 'Help me write an email.'");
  addParagraph("This gives AI almost nothing to work with. You'll get a generic email about nothing in particular.");
  
  y += 3;
  addParagraph("Better prompt: 'Act as a professional communicator. Write a follow-up email to a client named Rachel who missed our scheduled call yesterday. I want to reschedule without sounding frustrated. Keep it under 100 words and suggest two alternative time slots.'");
  
  addParagraph("This prompt has all four elements: role (professional communicator), task (follow-up email), context (missed call, client named Rachel, don't sound frustrated), and format (under 100 words, two time slots).");
  
  addReflectionBox("Why Specificity Matters", "AI fills in blanks with assumptions. Vague prompts lead to generic assumptions. Specific prompts constrain the response to what you actually need. It takes practice to get specific enough, but it makes a dramatic difference.");

  // ============================================
  // PROMPT EVOLUTION
  // ============================================
  doc.addPage();
  y = margin;
  
  addSectionHeader("Prompt Evolution: Getting Better Results");
  y += 5;
  
  addParagraph("Good prompting isn't about writing one perfect prompt. It's about iteration. Your first prompt is rarely your best. The magic happens when you talk back to AI, refine the output, and guide it toward what you actually need.");
  
  y += 5;
  addSubHeader("The Iteration Mindset");
  
  addParagraph("Think of prompting as a conversation, not a command. You're not searching Google where you type once and get results. You're working with an assistant who can take feedback.");
  
  addParagraph("This changes how you approach prompts. You don't need to get everything right on the first try. You can start simple and refine.");
  
  y += 5;
  addSubHeader("Example: Evolving a Prompt");
  
  addParagraph("First attempt: 'Write a bio for my LinkedIn.'");
  addParagraph("Result: Generic bio that sounds like everyone else.");
  
  y += 3;
  addParagraph("Refinement 1: 'Make it sound less formal and more like me. I'm not corporate.'");
  addParagraph("Result: Better tone, but still missing specifics.");
  
  y += 3;
  addParagraph("Refinement 2: 'Include my background in customer experience and my interest in AI. Keep it under 200 characters.'");
  addParagraph("Result: Now it's personal and properly sized.");
  
  y += 3;
  addParagraph("Refinement 3: 'Start with something more interesting than my job title. Maybe mention what I actually care about.'");
  addParagraph("Result: A bio that sounds like a real person wrote it.");
  
  addParagraph("Four prompts. Maybe two minutes total. Much better than staring at a blank profile trying to write it from scratch.");
  
  y += 5;
  addSubHeader("Common Refinement Phrases");
  
  addBulletPoint("'Make this shorter / longer'");
  addBulletPoint("'Less formal / more professional'");
  addBulletPoint("'Focus more on [specific aspect]'");
  addBulletPoint("'Remove the part about [thing you don't want]'");
  addBulletPoint("'Give me three alternatives'");
  addBulletPoint("'Explain why you chose this approach'");
  addBulletPoint("'Now do the same thing but for [different context]'");
  
  doc.addPage();
  y = margin;
  
  addSubHeader("When to Stop Refining");
  
  addParagraph("This is important: don't chase perfection. AI output is a starting point. At some point, it's faster to edit the text yourself than to keep prompting. Usually, three or four rounds of refinement gets you 90% of the way there. The last 10% is your job.");
  
  addParagraph("If you find yourself on the sixth or seventh refinement and still not happy, step back. Either the task isn't right for AI, or you need to rethink your approach entirely.");
  
  addReflectionBox("The 80/20 Rule of Prompting", "Most people either give up after one mediocre response or spend forever trying to get perfect output. The sweet spot is in the middle: refine until it's good enough to work with, then finish it yourself. That's where the real time savings are.");

  // ============================================
  // THINKING WITH AI
  // ============================================
  doc.addPage();
  y = margin;
  
  addSectionHeader("Thinking With AI");
  y += 5;
  
  addParagraph("This section might be the most valuable in the whole guide. It's not about getting AI to do tasks for you. It's about using AI to think more clearly.");
  
  y += 5;
  addSubHeader("AI as a Thinking Partner");
  
  addParagraph("Sometimes the problem isn't that you need something written. It's that you need to think through something, and you don't have a good sounding board. AI can fill that gap.");
  
  addParagraph("I use AI to clarify my own thinking more than I use it to write for me. When I'm stuck on a decision, I'll describe the situation to ChatGPT and ask: 'What am I not considering here?' or 'Play devil's advocate on my current plan.'");
  
  addParagraph("The AI doesn't make the decision for me. But articulating the problem clearly enough to prompt AI forces me to organize my thoughts. And the response often highlights angles I'd missed.");
  
  y += 5;
  addSubHeader("Reducing Mental Load");
  
  addParagraph("There's a specific kind of mental exhaustion that comes from having too many small decisions swirling around. What should I prioritize this morning? How should I phrase this message? What's the best way to structure this project?");
  
  addParagraph("AI can absorb some of that load. Not by deciding for you, but by giving you something to react to. It's easier to say 'no, not that' or 'yes, but adjust this' than to create from nothing.");
  
  addParagraph("Try prompts like:");
  addBulletPoint("'Given these five tasks, suggest an order to tackle them and explain why.'");
  addBulletPoint("'I'm deciding between X and Y. List three arguments for each.'");
  addBulletPoint("'What questions should I be asking myself about this situation?'");
  
  y += 5;
  addSubHeader("The Second Brain Effect");
  
  addParagraph("You can use AI to extend your memory and processing capacity. Paste in your notes from a meeting and ask: 'What were the main decisions and who's responsible for each?' Dump your project ideas and ask: 'Which of these are most related? Can you group them?'");
  
  addParagraph("This isn't replacing your thinking. It's augmenting it. You're still the one who knows the context, judges the quality, and makes the final call. AI handles the processing so you can focus on the judgment.");
  
  addReflectionBox("An Important Distinction", "AI is for decision support, not decision making. It can present options, highlight trade-offs, and challenge your assumptions. But the decision is yours. Don't outsource your judgment. Use AI to sharpen it.");

  // ============================================
  // COMMON MISTAKES
  // ============================================
  doc.addPage();
  y = margin;
  
  addSectionHeader("Common Mistakes (And How to Avoid Them)");
  y += 5;
  
  addParagraph("After watching people use AI tools for the first time, the same mistakes come up again and again. Avoid these and you'll be ahead of most users.");
  
  y += 5;
  addSubHeader("Mistake 1: Over-Trusting the Output");
  
  addParagraph("AI sounds confident even when it's wrong. It will state incorrect facts with the same tone as correct ones. It will make up sources. It will present plausible-sounding information that's completely fabricated.");
  
  addParagraph("The fix: Verify anything that matters. If you're using AI for research, cross-check the facts. If you're using it to learn something new, confirm the concepts with reliable sources. Trust AI for structure and drafting, not for facts.");
  
  y += 5;
  addSubHeader("Mistake 2: Under-Using Context");
  
  addParagraph("People ask questions as if AI already knows their situation. It doesn't. Every conversation starts fresh. If you want relevant output, you need to provide relevant context.");
  
  addParagraph("The fix: Imagine you're briefing a smart colleague who just joined your team. What would they need to know to help you? Include that in your prompt.");
  
  y += 5;
  addSubHeader("Mistake 3: Expecting Perfection on the First Try");
  
  addParagraph("Some people try one prompt, get a mediocre result, and conclude that AI 'doesn't work.' That's like trying to have a conversation with one sentence and giving up when the other person asks for clarification.");
  
  addParagraph("The fix: Plan to iterate. First responses are starting points. Refinement is part of the process.");
  
  y += 5;
  addSubHeader("Mistake 4: Using AI Reactively Instead of Intentionally");
  
  addParagraph("It's easy to fall into the pattern of only using AI when you're stuck or overwhelmed. By then, you're already stressed and less likely to use it effectively.");
  
  addParagraph("The fix: Build AI into your routine proactively. Use it at the start of tasks, not just when you're desperate. Morning planning. Weekly reviews. Project kickoffs. Make it a habit, not an emergency tool.");
  
  doc.addPage();
  y = margin;
  
  addSubHeader("Mistake 5: Treating AI Like Search");
  
  addParagraph("Google trained us to use keywords. 'Best restaurants Portland.' AI works better with natural language and context. 'I'm visiting Portland for two days with my partner. We like craft cocktails and interesting food, nothing too fancy. What neighborhoods should we focus on and what are some specific restaurant recommendations?'");
  
  addParagraph("The fix: Write prompts like you're talking to a person. Complete sentences. Context. Specifics about what you're looking for.");
  
  y += 5;
  addSubHeader("Mistake 6: Not Saving Good Prompts");
  
  addParagraph("You craft a perfect prompt for a specific task. It works great. A month later, you need to do the same task and you can't remember what you wrote. You start from scratch.");
  
  addParagraph("The fix: Keep a simple document of prompts that worked well. Copy them when you find one that's particularly effective. Build a personal prompt library over time.");
  
  addReflectionBox("The Meta-Mistake", "The biggest mistake is thinking AI will be immediately transformative without any effort on your part. Like any tool, it requires practice. The people who get the most value are the ones who use it consistently and pay attention to what works.");

  // ============================================
  // SAFETY AND ETHICS
  // ============================================
  doc.addPage();
  y = margin;
  
  addSectionHeader("Safety and Common Sense");
  y += 5;
  
  addParagraph("AI is powerful, which means it requires responsibility. Here are the principles that should guide your use.");
  
  y += 5;
  addSubHeader("Protect Sensitive Information");
  
  addParagraph("Don't paste passwords, financial details, personal health information, or confidential business data into AI tools. Most AI services use your inputs to improve their systems. Even if they don't, data breaches happen.");
  
  addParagraph("Be especially careful with client information, employee details, and anything covered by privacy regulations. When in doubt, anonymize or don't share.");
  
  y += 5;
  addSubHeader("Verify Before You Trust");
  
  addParagraph("Anything important should be fact-checked. AI can generate plausible-sounding misinformation. It can cite sources that don't exist. It can be completely wrong while sounding completely confident.");
  
  addParagraph("For casual use, this matters less. For professional work, research, or anything with real consequences, verify independently.");
  
  y += 5;
  addSubHeader("Keep Humans in Control");
  
  addParagraph("Review AI output before using it publicly. Edit it. Improve it. Make it yours. This isn't just about quality. It's about responsibility. If you send an email AI wrote, you're responsible for that email. If you publish AI-generated content, you're responsible for its accuracy.");
  
  y += 5;
  addSubHeader("Be Transparent When It Matters");
  
  addParagraph("There's no universal rule about disclosing AI use. Using AI to help draft an email? You don't need to mention it. Using AI to write an article with your byline? That's a judgment call. Using AI to do work you're being paid for as your own expertise? That's getting into ethically murky territory.");
  
  addParagraph("The general principle: if someone would reasonably expect the work to be entirely yours, think carefully about how much AI help is appropriate.");
  
  addReflectionBox("The Bottom Line", "AI is a tool. Like any tool, it can be used well or used poorly. The goal is to enhance your capabilities without compromising your integrity, your privacy, or your judgment.");

  // ============================================
  // 14-DAY HABIT BUILDER
  // ============================================
  doc.addPage();
  y = margin;
  
  addSectionHeader("Your 14-Day Habit Builder");
  y += 5;
  
  addParagraph("Reading about AI is useful. Using AI is essential. This 14-day plan gives you structured practice to build real competence and make AI a natural part of how you work.");
  
  addParagraph("Each day has a specific focus, a practice task, and a reflection prompt. Don't skip the reflections. They're what turn practice into learning.");
  
  y += 5;
  
  const days14 = [
    {
      day: "Day 1: First Contact",
      task: "Open an AI assistant and have a genuine conversation. Ask about something you're curious about. Don't worry about technique yet, just get comfortable with the interface.",
      reflection: "How did the interaction feel? Natural? Awkward? What surprised you?"
    },
    {
      day: "Day 2: Rewrite Something",
      task: "Take an email or document you've already written. Ask AI to improve it. Compare the versions.",
      reflection: "What changed? Did the AI version capture your voice? What would you keep versus discard?"
    },
    {
      day: "Day 3: Summarize",
      task: "Find a long article or document. Ask AI to summarize it in three bullet points. Then ask for more detail on the most interesting point.",
      reflection: "How accurate was the summary? Did it miss anything important?"
    },
    {
      day: "Day 4: Brainstorm",
      task: "Pick a problem you're facing, work or personal. Ask AI for ten possible solutions. Don't judge them initially, just collect ideas.",
      reflection: "Were any suggestions genuinely useful? Which ones would you have never thought of?"
    },
  ];

  days14.forEach(({ day, task, reflection }) => {
    y = checkPageBreak(45);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(primaryColor);
    doc.setFontSize(12);
    doc.text(day, margin, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(textColor);
    doc.setFontSize(10);
    const taskLines = doc.splitTextToSize("Practice: " + task, contentWidth);
    doc.text(taskLines, margin, y);
    y += taskLines.length * 5 + 3;
    doc.setTextColor(mutedColor);
    doc.setFontSize(9);
    const reflLines = doc.splitTextToSize("Reflect: " + reflection, contentWidth);
    doc.text(reflLines, margin, y);
    y += reflLines.length * 4.5 + 8;
  });

  doc.addPage();
  y = margin;

  const days5to8 = [
    {
      day: "Day 5: Plan Your Week",
      task: "List your priorities for the coming week. Ask AI to help you organize them into a schedule with realistic time blocks.",
      reflection: "Does the AI schedule match how you actually work? What adjustments did you make?"
    },
    {
      day: "Day 6: Learn Something",
      task: "Pick a topic you've wanted to understand. Ask AI to explain it simply, then ask follow-up questions until you genuinely understand it.",
      reflection: "Was AI a good teacher? What would have made the explanation better?"
    },
    {
      day: "Day 7: Organize Chaos",
      task: "Find some messy notes or scattered thoughts. Paste them in and ask AI to create a clear structure: an outline, categories, or action items.",
      reflection: "Did the organization match how you think? What did AI get right versus wrong?"
    },
    {
      day: "Day 8: Practice Iteration",
      task: "Write a prompt, get a response, then refine it at least three times. Notice how each refinement changes the output.",
      reflection: "Which refinements had the biggest impact? What did you learn about giving instructions?"
    },
  ];

  days5to8.forEach(({ day, task, reflection }) => {
    y = checkPageBreak(45);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(primaryColor);
    doc.setFontSize(12);
    doc.text(day, margin, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(textColor);
    doc.setFontSize(10);
    const taskLines = doc.splitTextToSize("Practice: " + task, contentWidth);
    doc.text(taskLines, margin, y);
    y += taskLines.length * 5 + 3;
    doc.setTextColor(mutedColor);
    doc.setFontSize(9);
    const reflLines = doc.splitTextToSize("Reflect: " + reflection, contentWidth);
    doc.text(reflLines, margin, y);
    y += reflLines.length * 4.5 + 8;
  });

  doc.addPage();
  y = margin;

  const days9to11 = [
    {
      day: "Day 9: Creative Application",
      task: "Use AI for something creative: brainstorming gift ideas, planning a meal, drafting a personal message, anything outside of work.",
      reflection: "Did AI feel more or less useful for personal tasks? Why might that be?"
    },
    {
      day: "Day 10: The Thinking Partner",
      task: "Describe a decision you're facing and ask AI to present arguments for different options. Don't ask it to decide; ask it to help you think.",
      reflection: "Did seeing structured arguments clarify anything? What did you decide?"
    },
    {
      day: "Day 11: Speed Run",
      task: "Tackle three small tasks with AI as quickly as possible: an email, a list, and a summary. Time yourself.",
      reflection: "How much faster were you than usual? Was the quality acceptable?"
    },
  ];

  days9to11.forEach(({ day, task, reflection }) => {
    y = checkPageBreak(45);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(primaryColor);
    doc.setFontSize(12);
    doc.text(day, margin, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(textColor);
    doc.setFontSize(10);
    const taskLines = doc.splitTextToSize("Practice: " + task, contentWidth);
    doc.text(taskLines, margin, y);
    y += taskLines.length * 5 + 3;
    doc.setTextColor(mutedColor);
    doc.setFontSize(9);
    const reflLines = doc.splitTextToSize("Reflect: " + reflection, contentWidth);
    doc.text(reflLines, margin, y);
    y += reflLines.length * 4.5 + 8;
  });

  const days12to14 = [
    {
      day: "Day 12: Build Your Library",
      task: "Review your best prompts from the past 11 days. Save them in a document you can reference later.",
      reflection: "What patterns do you notice in your effective prompts?"
    },
    {
      day: "Day 13: Teach Someone",
      task: "Explain to a friend or colleague how you've been using AI. Show them one specific example.",
      reflection: "What questions did they ask? What did you realize you still don't understand?"
    },
    {
      day: "Day 14: Plan Forward",
      task: "Identify three recurring tasks where AI can help. Commit to using it for those tasks going forward.",
      reflection: "What will your new normal look like? Where does AI fit into your routine?"
    },
  ];

  days12to14.forEach(({ day, task, reflection }) => {
    y = checkPageBreak(45);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(primaryColor);
    doc.setFontSize(12);
    doc.text(day, margin, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(textColor);
    doc.setFontSize(10);
    const taskLines = doc.splitTextToSize("Practice: " + task, contentWidth);
    doc.text(taskLines, margin, y);
    y += taskLines.length * 5 + 3;
    doc.setTextColor(mutedColor);
    doc.setFontSize(9);
    const reflLines = doc.splitTextToSize("Reflect: " + reflection, contentWidth);
    doc.text(reflLines, margin, y);
    y += reflLines.length * 4.5 + 8;
  });

  addReflectionBox("If It Feels Awkward, That's Normal", "Using AI well is a skill. Like any skill, it feels clumsy at first. The people who get the most value are the ones who push through the awkward phase. After 14 days of consistent practice, you'll be past it.");

  // ============================================
  // BEFORE AND AFTER
  // ============================================
  doc.addPage();
  y = margin;
  
  addSectionHeader("Before and After: What Changes");
  y += 5;
  
  addParagraph("Let's be honest about what AI can and can't change in your life. No hype. Just realistic expectations.");
  
  y += 5;
  addSubHeader("Before: The Friction Points");
  
  addBulletPoint("Staring at blank pages, struggling to start writing tasks.");
  addBulletPoint("Spending 20 minutes wordsmithing a simple email.");
  addBulletPoint("Putting off tasks because they feel tedious or overwhelming.");
  addBulletPoint("Reading long documents to find the two paragraphs that matter.");
  addBulletPoint("Brainstorming alone and hitting walls.");
  addBulletPoint("Forgetting good ideas because you didn't have time to develop them.");
  
  y += 5;
  addSubHeader("After: What Shifts");
  
  addBulletPoint("First drafts appear in seconds, not hours. You spend time editing, not agonizing.");
  addBulletPoint("Routine writing tasks take a fraction of the time. Email is less painful.");
  addBulletPoint("You start tasks faster because the blank page problem is solved.");
  addBulletPoint("Long documents get summarized. You focus on what matters.");
  addBulletPoint("Ideas have a sounding board. You get unstuck more easily.");
  addBulletPoint("Scattered thoughts get organized into usable formats.");
  
  y += 5;
  addSubHeader("What Doesn't Change");
  
  addParagraph("AI doesn't make you smarter. It doesn't improve your judgment. It doesn't handle the parts of work that require genuine expertise, relationship building, or creative vision. It doesn't solve problems that require understanding context you haven't provided.");
  
  addParagraph("What it does is remove friction from certain types of tasks. That's real, meaningful, and worth the investment of learning to use it well. But it's not magic.");
  
  addReflectionBox("The Honest Assessment", "If you follow this guide and practice consistently, you'll save time on specific tasks, experience less friction in routine work, and have a useful thinking partner available on demand. That's the realistic outcome. That's enough.");

  // ============================================
  // CLOSING
  // ============================================
  doc.addPage();
  y = margin;
  
  addSectionHeader("Moving Forward");
  y += 5;
  
  addParagraph("You've finished this guide. You understand the basics. You have a framework for prompting. You have a two-week plan. Now comes the part that actually matters: using it.");
  
  addParagraph("The gap between knowing about AI and being good at using AI is practice. Consistent, intentional practice. The guide gave you information. The 14-day plan gives you structure. But you have to show up and do it.");
  
  y += 5;
  addSubHeader("Three Things to Remember");
  
  addBulletPoint("Start small. Pick one or two tasks and use AI for them consistently. Don't try to transform your entire workflow overnight.");
  
  addBulletPoint("Iterate. Your first prompts won't be great. Your fifth versions will be better. Keep refining.");
  
  addBulletPoint("Stay in control. AI is a tool. You're the one with judgment, context, and responsibility. Don't outsource your thinking; enhance it.");
  
  y += 5;
  addSubHeader("When You Get Stuck");
  
  addParagraph("If something isn't working, check your prompt. Are you being specific enough? Are you providing enough context? Are you asking for the format you actually want?");
  
  addParagraph("If the output is mediocre, refine. Ask for alternatives. Give feedback. The back-and-forth is part of the process.");
  
  addParagraph("If AI seems useless for a particular task, maybe it is. Not everything is better with AI. Sometimes the old way works fine. That's okay.");
  
  y += 10;
  doc.setFontSize(14);
  doc.setTextColor(primaryColor);
  doc.setFont("helvetica", "bold");
  doc.text("Work Smarter. Live Better.", pageWidth / 2, y, { align: "center" });
  
  y += 15;
  doc.setFontSize(11);
  doc.setTextColor(mutedColor);
  doc.setFont("helvetica", "normal");
  doc.text("Signal Orange", pageWidth / 2, y, { align: "center" });
  y += 6;
  doc.setFontSize(10);
  doc.text("signalorange.io", pageWidth / 2, y, { align: "center" });

  // ============================================
  // BONUS: PROMPT REFERENCE
  // ============================================
  doc.addPage();
  y = margin;
  
  addSectionHeader("Quick Reference: Prompts That Work");
  y += 5;
  
  addParagraph("Copy and adapt these for common tasks:");
  y += 3;
  
  addSubHeader("Writing & Communication");
  addBulletPoint("\"Rewrite this to sound more [professional/casual/friendly]: [paste text]\"");
  addBulletPoint("\"Write three versions of this email: direct, warm, and formal.\"");
  addBulletPoint("\"Make this 50% shorter while keeping the key points.\"");
  
  addSubHeader("Learning & Research");
  addBulletPoint("\"Explain [topic] as if I'm new to it. Use simple analogies.\"");
  addBulletPoint("\"What are the most important things to understand about [topic]?\"");
  addBulletPoint("\"Summarize this in three bullet points: [paste text]\"");
  
  addSubHeader("Planning & Organization");
  addBulletPoint("\"Help me create a weekly schedule that includes [list priorities].\"");
  addBulletPoint("\"Turn these scattered notes into a clear outline: [paste notes]\"");
  addBulletPoint("\"Create a checklist for [task or project].\"");
  
  addSubHeader("Thinking & Decisions");
  addBulletPoint("\"I'm deciding between X and Y. Give me three arguments for each.\"");
  addBulletPoint("\"What am I not considering about this situation?\"");
  addBulletPoint("\"Play devil's advocate on my current plan.\"");
  
  addSubHeader("Creative & Personal");
  addBulletPoint("\"Give me ten ideas for [gift/meal/activity] for [person/occasion].\"");
  addBulletPoint("\"Help me plan a [trip/event] that balances [preference A] and [preference B].\"");
  addBulletPoint("\"Draft a thoughtful message for [situation].\"");

  // Add page numbers
  const totalPages = doc.getNumberOfPages();
  for (let i = 2; i <= totalPages; i++) {
    doc.setPage(i);
    addFooter(i - 1, totalPages - 1);
  }

  doc.save("Signal_Orange_AI_for_Everyday_Productivity.pdf");
}
