import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Clock, BookOpen, CheckCircle2, Play, RotateCcw } from "lucide-react";
import { SEO } from "@/components/SEO";
import { aiLiteracyModules } from "@/data/aiLiteracyModules";
import { 
  getProgress, 
  startProgram, 
  resetProgress, 
  getOverallProgress, 
  getModuleStatus,
  AILiteracyProgress 
} from "@/lib/aiLiteracyProgress";

export default function AILiteracy() {
  const [progress, setProgress] = useState<AILiteracyProgress>(getProgress());
  const overallProgress = getOverallProgress(progress, aiLiteracyModules.length);
  const allCompleted = overallProgress === 100;

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const handleStart = () => {
    const newProgress = startProgram();
    setProgress(newProgress);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all your progress?")) {
      const newProgress = resetProgress();
      setProgress(newProgress);
    }
  };

  const getButtonText = (moduleId: number, status: string) => {
    switch (status) {
      case "completed":
        return "Review";
      case "in-progress":
        return "Continue";
      default:
        return "Start";
    }
  };

  const getButtonVariant = (status: string): "default" | "outline" | "secondary" => {
    switch (status) {
      case "completed":
        return "outline";
      case "in-progress":
        return "default";
      default:
        return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="AI Literacy for CX Leaders" 
        description="A practical program for CX leaders to understand AI—what works, what doesn't, and how to lead with confidence." 
        image="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1200&h=630&fit=crop"
      />
      
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">Executive Program</Badge>
          <h1 className="text-4xl font-bold mb-4">AI Literacy for CX Leaders</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A practical program to understand AI in customer experience—what works, what doesn't, and how to lead with confidence.
          </p>
        </div>

        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex-1 w-full">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Your Progress</span>
                  <span className="text-sm text-muted-foreground">{overallProgress}% Complete</span>
                </div>
                <Progress value={overallProgress} className="h-2" data-testid="progress-overall" />
              </div>
              <div className="flex gap-2">
                {allCompleted && (
                  <Link href="/ai-literacy/complete">
                    <Button data-testid="button-view-completion">
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      View Certificate
                    </Button>
                  </Link>
                )}
                {progress.startedAt && (
                  <Button variant="ghost" size="sm" onClick={handleReset} data-testid="button-reset-progress">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {aiLiteracyModules.map((module) => {
            const status = getModuleStatus(progress, module.id, module.sections.length);
            
            return (
              <Card key={module.id} className="relative overflow-hidden" data-testid={`card-module-${module.id}`}>
                {status === "completed" && (
                  <div className="absolute top-4 right-4">
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">Module {module.id}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-1" />
                      {module.estimatedMinutes} min
                    </div>
                  </div>
                  <CardTitle className="text-xl">{module.title}</CardTitle>
                  <CardDescription className="text-base">{module.outcome}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <BookOpen className="w-4 h-4 mr-1" />
                      {module.sections.length} sections
                    </div>
                    <Link href={`/ai-literacy/module/${module.id}`}>
                      <Button 
                        variant={getButtonVariant(status)} 
                        onClick={handleStart}
                        data-testid={`button-module-${module.id}`}
                      >
                        {status === "not-started" && <Play className="w-4 h-4 mr-2" />}
                        {getButtonText(module.id, status)}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="mt-8 bg-muted/50">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold mb-1">Program Details</h3>
                <p className="text-sm text-muted-foreground">
                  Total time: ~52 minutes | 4 modules | Progress saved automatically
                </p>
              </div>
              {!progress.startedAt && (
                <Link href="/ai-literacy/module/1">
                  <Button size="lg" onClick={handleStart} data-testid="button-start-program">
                    <Play className="w-4 h-4 mr-2" />
                    Start Program
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
