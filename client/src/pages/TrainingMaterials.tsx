import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, Video, File, LogOut, Settings } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { TrainingMaterial } from "@shared/schema";

export default function TrainingMaterials() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);

  const { data, isLoading, error } = useQuery<{ materials: TrainingMaterial[]; total: number }>({
    queryKey: ["/api/training-materials", selectedCategory],
    queryFn: async () => {
      const url = selectedCategory 
        ? `/api/training-materials?category=${selectedCategory}`
        : "/api/training-materials";
      
      const response = await fetch(url);
      if (response.status === 401) {
        setLocation("/training/login");
        throw new Error("Unauthorized");
      }
      if (!response.ok) {
        throw new Error("Failed to fetch training materials");
      }
      return response.json();
    },
  });

  async function handleLogout() {
    try {
      const response = await fetch("/api/paid-auth/logout", {
        method: "POST",
        credentials: "include",
      });

      if (response.ok) {
        toast({
          title: "Logged out",
          description: "You have been logged out successfully",
        });
        setLocation("/training/login");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to logout",
        variant: "destructive",
      });
    }
  }

  function getFileIcon(fileType: string) {
    switch (fileType.toLowerCase()) {
      case 'pdf':
        return <FileText className="h-5 w-5" />;
      case 'video':
      case 'mp4':
      case 'webm':
        return <Video className="h-5 w-5" />;
      default:
        return <File className="h-5 w-5" />;
    }
  }

  const categories = data?.materials
    ? Array.from(new Set(data.materials.map(m => m.category)))
    : [];

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Error</CardTitle>
            <CardDescription>Failed to load training materials</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setLocation("/training/login")}>
              Return to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              <span className="text-[var(--crab-500)]">Signal Orange</span> AI Training Materials
            </h1>
            <p className="text-muted-foreground">
              Access your exclusive training content
            </p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setLocation("/training/account-settings")}
              data-testid="button-account-settings"
            >
              <Settings className="mr-2 h-4 w-4" />
              Account Settings
            </Button>
            <Button 
              variant="outline" 
              onClick={handleLogout}
              data-testid="button-logout"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Category Filter */}
        {categories.length > 0 && (
          <div className="flex gap-2 mb-6 flex-wrap">
            <Button
              variant={selectedCategory === undefined ? "default" : "outline"}
              onClick={() => setSelectedCategory(undefined)}
              data-testid="button-category-all"
            >
              All
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                data-testid={`button-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </Button>
            ))}
          </div>
        )}

        {/* Materials Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 bg-muted rounded w-3/4" />
                  <div className="h-4 bg-muted rounded w-1/2 mt-2" />
                </CardHeader>
                <CardContent>
                  <div className="h-20 bg-muted rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : data?.materials.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>No Materials Available</CardTitle>
              <CardDescription>
                {selectedCategory 
                  ? `No materials found in the ${selectedCategory} category.`
                  : "No training materials are currently available."}
              </CardDescription>
            </CardHeader>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.materials.map((material) => (
              <Card key={material.id} data-testid={`card-material-${material.id}`}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg">{material.title}</CardTitle>
                    <div className="flex-shrink-0">
                      {getFileIcon(material.fileType)}
                    </div>
                  </div>
                  <CardDescription>
                    <Badge variant="secondary">{material.category}</Badge>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {material.description}
                  </p>
                  {material.tags.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                      {material.tags.map((tag, idx) => (
                        <Badge key={idx} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <Button
                    className="w-full"
                    asChild
                    data-testid={`button-download-${material.id}`}
                  >
                    <a
                      href={material.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download {material.fileType.toUpperCase()}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
