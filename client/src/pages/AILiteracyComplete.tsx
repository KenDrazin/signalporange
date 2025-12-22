import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Download, RotateCcw, Calendar, Clock } from "lucide-react";
import { SEO } from "@/components/SEO";
import { aiLiteracyModules } from "@/data/aiLiteracyModules";
import {
  getProgress,
  resetProgress,
  isModuleComplete,
  AILiteracyProgress
} from "@/lib/aiLiteracyProgress";
import { generateCompletionPDF } from "@/lib/aiLiteracyPDF";

export default function AILiteracyComplete() {
  const [progress, setProgress] = useState<AILiteracyProgress>(getProgress());

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all your progress? This will clear your completion status.")) {
      const newProgress = resetProgress();
      setProgress(newProgress);
    }
  };

  const handleDownloadPDF = () => {
    generateCompletionPDF(progress, aiLiteracyModules);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Not recorded";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const allCompleted = aiLiteracyModules.every(m => isModuleComplete(progress, m.id));

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Program Complete | AI Literacy for CX Leaders" 
        description="Congratulations on completing the AI Literacy for CX Leaders program." 
      />
      
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <Badge variant="outline" className="mb-4 text-green-600 border-green-600">Program Complete</Badge>
          <h1 className="text-4xl font-bold mb-4">
            {allCompleted ? "Congratulations!" : "Program Summary"}
          </h1>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto">
            {allCompleted 
              ? "You've completed the AI Literacy for CX Leaders program."
              : "Here's your progress on the AI Literacy program."}
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Timeline
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-muted-foreground">Started</span>
              <span className="font-medium">{formatDate(progress.startedAt)}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-muted-foreground">Completed</span>
              <span className="font-medium">{formatDate(progress.completedAt)}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Module Completion Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {aiLiteracyModules.map((module) => {
              const isComplete = isModuleComplete(progress, module.id);
              const moduleProgress = progress.modules[String(module.id)];
              
              return (
                <div key={module.id} className="flex items-center justify-between py-3 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    {isComplete ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30" />
                    )}
                    <div>
                      <p className="font-medium">Module {module.id}: {module.title}</p>
                      {isComplete && moduleProgress?.completedAt && (
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Completed {formatDate(moduleProgress.completedAt)}
                        </p>
                      )}
                    </div>
                  </div>
                  <Link href={`/ai-literacy/module/${module.id}`}>
                    <Button variant="ghost" size="sm" data-testid={`button-review-module-${module.id}`}>
                      Review
                    </Button>
                  </Link>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" onClick={handleDownloadPDF} data-testid="button-download-completion-pdf">
            <Download className="w-4 h-4 mr-2" />
            Download Completion Summary
          </Button>
          <Button variant="outline" size="lg" onClick={handleReset} data-testid="button-restart-program">
            <RotateCcw className="w-4 h-4 mr-2" />
            Restart Program
          </Button>
        </div>

        <div className="text-center mt-12">
          <Link href="/ai-literacy">
            <Button variant="ghost" data-testid="link-back-to-overview">
              Back to Program Overview
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
