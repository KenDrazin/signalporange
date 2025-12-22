import { useState, useEffect } from "react";
import { Link, useParams, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronLeft, ChevronRight, ChevronDown, CheckCircle2, Download, Lightbulb } from "lucide-react";
import { SEO } from "@/components/SEO";
import { aiLiteracyModules } from "@/data/aiLiteracyModules";
import {
  getProgress,
  startProgram,
  markSectionComplete,
  markSectionIncomplete,
  markModuleComplete,
  isSectionComplete,
  areAllSectionsComplete,
  isModuleComplete,
  markProgramComplete,
  AILiteracyProgress
} from "@/lib/aiLiteracyProgress";
import { generateModulePDF } from "@/lib/aiLiteracyPDF";

export default function AILiteracyModule() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const moduleId = parseInt(params.id || "1");
  const module = aiLiteracyModules.find(m => m.id === moduleId);
  
  const [progress, setProgress] = useState<AILiteracyProgress>(getProgress());
  const [openSections, setOpenSections] = useState<number[]>([0]);

  useEffect(() => {
    const currentProgress = getProgress();
    if (!currentProgress.startedAt) {
      startProgram();
    }
    setProgress(getProgress());
  }, [moduleId]);

  if (!module) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6 text-center">
            <h2 className="text-xl font-semibold mb-2">Module Not Found</h2>
            <p className="text-muted-foreground mb-4">The requested module doesn't exist.</p>
            <Link href="/ai-literacy">
              <Button>Back to Program</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const allSectionsComplete = areAllSectionsComplete(progress, moduleId, module.sections.length);
  const moduleComplete = isModuleComplete(progress, moduleId);
  const isLastModule = moduleId === aiLiteracyModules.length;

  const handleSectionToggle = (sectionIndex: number) => {
    if (isSectionComplete(progress, moduleId, sectionIndex)) {
      const newProgress = markSectionIncomplete(moduleId, sectionIndex);
      setProgress(newProgress);
    } else {
      const newProgress = markSectionComplete(moduleId, sectionIndex);
      setProgress(newProgress);
    }
  };

  const handleMarkModuleComplete = () => {
    let newProgress = markModuleComplete(moduleId);
    
    const allModulesComplete = aiLiteracyModules.every(m => 
      isModuleComplete(newProgress, m.id) || m.id === moduleId
    );
    
    if (allModulesComplete) {
      newProgress = markProgramComplete();
    }
    
    setProgress(newProgress);
    
    if (isLastModule) {
      navigate("/ai-literacy/complete");
    } else {
      navigate(`/ai-literacy/module/${moduleId + 1}`);
    }
  };

  const handleDownloadPDF = () => {
    generateModulePDF(module);
  };

  const toggleSection = (index: number) => {
    setOpenSections(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title={`${module.title} | AI Literacy`} 
        description={module.outcome} 
      />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center gap-2 mb-6">
          <Link href="/ai-literacy">
            <Button variant="ghost" size="sm" data-testid="button-back-to-overview">
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back to Overview
            </Button>
          </Link>
        </div>

        <div className="flex justify-center gap-2 mb-8">
          {aiLiteracyModules.map((m) => (
            <Link key={m.id} href={`/ai-literacy/module/${m.id}`}>
              <Button
                variant={m.id === moduleId ? "default" : "outline"}
                size="sm"
                className="relative"
                data-testid={`stepper-module-${m.id}`}
              >
                {m.id}
                {isModuleComplete(progress, m.id) && (
                  <CheckCircle2 className="w-3 h-3 absolute -top-1 -right-1 text-green-500 bg-background rounded-full" />
                )}
              </Button>
            </Link>
          ))}
        </div>

        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary">Module {module.id}</Badge>
            {moduleComplete && (
              <Badge variant="outline" className="text-green-600 border-green-600">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Completed
              </Badge>
            )}
          </div>
          <h1 className="text-3xl font-bold mb-2">{module.title}</h1>
          <p className="text-lg text-muted-foreground">{module.outcome}</p>
        </div>

        <div className="space-y-4 mb-8">
          {module.sections.map((section, index) => {
            const isComplete = isSectionComplete(progress, moduleId, index);
            
            return (
              <Collapsible
                key={index}
                open={openSections.includes(index)}
                onOpenChange={() => toggleSection(index)}
              >
                <Card className={isComplete ? "border-green-200 dark:border-green-900" : ""}>
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Checkbox
                            checked={isComplete}
                            onCheckedChange={() => handleSectionToggle(index)}
                            onClick={(e) => e.stopPropagation()}
                            data-testid={`checkbox-section-${index}`}
                          />
                          <CardTitle className="text-lg">{section.heading}</CardTitle>
                        </div>
                        <ChevronDown className={`w-5 h-5 transition-transform ${openSections.includes(index) ? "rotate-180" : ""}`} />
                      </div>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent>
                      <ul className="space-y-3">
                        {section.bullets.map((bullet, bulletIndex) => (
                          <li key={bulletIndex} className="flex items-start gap-2">
                            <span className="text-primary mt-1.5 text-xs">●</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </CollapsibleContent>
                </Card>
              </Collapsible>
            );
          })}
        </div>

        <Card className="mb-8 bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Lightbulb className="w-5 h-5 text-amber-600" />
              Key Takeaways
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {module.keyTakeaways.map((takeaway, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <Button variant="outline" onClick={handleDownloadPDF} data-testid="button-download-pdf">
            <Download className="w-4 h-4 mr-2" />
            Download Executive Summary
          </Button>
          
          <Button
            onClick={handleMarkModuleComplete}
            disabled={!allSectionsComplete && !moduleComplete}
            data-testid="button-mark-complete"
          >
            {moduleComplete ? (isLastModule ? "View Completion" : "Next Module") : "Mark Module Complete"}
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="flex justify-between">
          {moduleId > 1 ? (
            <Link href={`/ai-literacy/module/${moduleId - 1}`}>
              <Button variant="ghost" data-testid="button-previous-module">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous Module
              </Button>
            </Link>
          ) : (
            <div />
          )}
          
          {moduleId < aiLiteracyModules.length && (
            <Link href={`/ai-literacy/module/${moduleId + 1}`}>
              <Button variant="ghost" data-testid="button-next-module">
                Next Module
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
