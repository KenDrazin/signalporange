import jsPDF from "jspdf";
import { AILiteracyModule } from "@/data/aiLiteracyModules";
import { AILiteracyProgress, isModuleComplete } from "@/lib/aiLiteracyProgress";

const PRIMARY_COLOR = "#FF6A00";
const TEXT_COLOR = "#1a1a1a";
const MUTED_COLOR = "#666666";

function addHeader(doc: jsPDF, title: string) {
  doc.setFillColor(PRIMARY_COLOR);
  doc.rect(0, 0, 210, 25, "F");
  
  doc.setTextColor("#ffffff");
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("Signal Orange", 15, 16);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("AI Literacy for CX Leaders", 195, 16, { align: "right" });
  
  doc.setTextColor(TEXT_COLOR);
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text(title, 15, 40);
  
  return 50;
}

function addFooter(doc: jsPDF) {
  const pageHeight = doc.internal.pageSize.height;
  doc.setFontSize(8);
  doc.setTextColor(MUTED_COLOR);
  doc.setFont("helvetica", "normal");
  const date = new Date().toLocaleDateString("en-US", { 
    year: "numeric", 
    month: "long", 
    day: "numeric" 
  });
  doc.text(`Generated on ${date} | signalorange.io`, 105, pageHeight - 10, { align: "center" });
}

export function generateModulePDF(module: AILiteracyModule) {
  const doc = new jsPDF();
  
  let y = addHeader(doc, `Module ${module.id}: ${module.title}`);
  
  doc.setFontSize(12);
  doc.setTextColor(MUTED_COLOR);
  doc.setFont("helvetica", "italic");
  doc.text(`Outcome: ${module.outcome}`, 15, y);
  y += 10;
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Estimated time: ${module.estimatedMinutes} minutes`, 15, y);
  y += 15;
  
  doc.setFontSize(14);
  doc.setTextColor(TEXT_COLOR);
  doc.setFont("helvetica", "bold");
  doc.text("Key Takeaways", 15, y);
  y += 8;
  
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  module.keyTakeaways.forEach((takeaway) => {
    const checkMark = "\u2713";
    doc.setTextColor(PRIMARY_COLOR);
    doc.text(checkMark, 18, y);
    doc.setTextColor(TEXT_COLOR);
    
    const lines = doc.splitTextToSize(takeaway, 170);
    doc.text(lines, 25, y);
    y += lines.length * 6 + 4;
    
    if (y > 270) {
      doc.addPage();
      y = 20;
    }
  });
  
  y += 10;
  
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Section Summaries", 15, y);
  y += 10;
  
  module.sections.forEach((section, index) => {
    if (y > 250) {
      doc.addPage();
      y = 20;
    }
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(PRIMARY_COLOR);
    doc.text(`${index + 1}. ${section.heading}`, 15, y);
    y += 7;
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(TEXT_COLOR);
    
    section.bullets.slice(0, 2).forEach((bullet) => {
      const lines = doc.splitTextToSize(`• ${bullet}`, 175);
      doc.text(lines, 20, y);
      y += lines.length * 5 + 2;
    });
    
    y += 5;
  });
  
  addFooter(doc);
  
  doc.save(`AI-Literacy-Module-${module.id}-Executive-Summary.pdf`);
}

export function generateCompletionPDF(progress: AILiteracyProgress, modules: AILiteracyModule[]) {
  const doc = new jsPDF();
  
  let y = addHeader(doc, "Program Completion Summary");
  
  doc.setFontSize(14);
  doc.setTextColor(TEXT_COLOR);
  doc.setFont("helvetica", "bold");
  doc.text("AI Literacy for CX Leaders", 15, y);
  y += 8;
  
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(MUTED_COLOR);
  
  if (progress.startedAt) {
    const startDate = new Date(progress.startedAt).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    doc.text(`Started: ${startDate}`, 15, y);
    y += 6;
  }
  
  if (progress.completedAt) {
    const completeDate = new Date(progress.completedAt).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    doc.text(`Completed: ${completeDate}`, 15, y);
    y += 6;
  }
  
  y += 10;
  
  doc.setFontSize(14);
  doc.setTextColor(TEXT_COLOR);
  doc.setFont("helvetica", "bold");
  doc.text("Module Completion Status", 15, y);
  y += 10;
  
  modules.forEach((module) => {
    const isComplete = isModuleComplete(progress, module.id);
    const moduleProgress = progress.modules[String(module.id)];
    
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(TEXT_COLOR);
    
    const status = isComplete ? "\u2713" : "\u25CB";
    doc.setTextColor(isComplete ? PRIMARY_COLOR : MUTED_COLOR);
    doc.text(status, 15, y);
    
    doc.setTextColor(TEXT_COLOR);
    doc.text(`Module ${module.id}: ${module.title}`, 22, y);
    y += 6;
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(MUTED_COLOR);
    doc.text(module.outcome, 22, y);
    y += 6;
    
    if (isComplete && moduleProgress?.completedAt) {
      const completedDate = new Date(moduleProgress.completedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
      doc.setFontSize(9);
      doc.text(`Completed: ${completedDate}`, 22, y);
      y += 6;
    }
    
    y += 4;
  });
  
  y += 10;
  
  const allComplete = modules.every(m => isModuleComplete(progress, m.id));
  if (allComplete) {
    doc.setFillColor(PRIMARY_COLOR);
    doc.roundedRect(15, y, 180, 25, 3, 3, "F");
    
    doc.setTextColor("#ffffff");
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Program Complete", 105, y + 10, { align: "center" });
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Congratulations on completing AI Literacy for CX Leaders!", 105, y + 18, { align: "center" });
  }
  
  addFooter(doc);
  
  doc.save("AI-Literacy-Completion-Summary.pdf");
}
