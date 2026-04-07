import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Post, Project, TrainingMaterial, AboutMe, PageSetting, Lead } from "@shared/schema";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { PenSquare, LogOut, Users, UserPlus, Settings, Edit, Trash2, List, Upload, FileText, BarChart3, TrendingUp, Eye, Briefcase, Tag } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { RichTextEditor } from "@/components/RichTextEditor";
import { ImageCropper } from "@/components/ImageCropper";
import { StockPhotoSelector } from "@/components/StockPhotoSelector";
import { ImageUploader } from "@/components/ImageUploader";

const createPostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  excerpt: z.string().min(1, "Excerpt is required"),
  content: z.string().min(1, "Content is required"),
  image: z.string().min(1, "Image is required"),
  category: z.string().min(1, "Category is required"),
  slug: z.string().min(1, "Slug is required"),
  date: z.string().min(1, "Date is required"),
  readTime: z.coerce.number().min(1, "Read time must be at least 1 minute"),
  tags: z.array(z.string()),
  featured: z.boolean().optional(),
});

type CreatePostFormData = z.infer<typeof createPostSchema>;

const createTrainingMaterialSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  fileUrl: z.string().min(1, "File is required"),
  fileType: z.string().min(1, "File type is required"),
  category: z.string().min(1, "Category is required"),
  tags: z.array(z.string()),
});

type CreateTrainingMaterialFormData = z.infer<typeof createTrainingMaterialSchema>;

const createPaidUserSchema = z.object({
  email: z.string().email("Must be a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  name: z.string().min(1, "Name is required"),
});

type CreatePaidUserFormData = z.infer<typeof createPaidUserSchema>;

function getPathLabel(path: string): string {
  const map: Record<string, string> = {
    "/": "Home",
    "/about": "About",
    "/blog/tech": "Tech Blog",
    "/blog/personal": "Personal Blog",
    "/projects": "Projects",
    "/contact": "Contact",
    "/podcast": "Podcast",
    "/cx-book": "The Richest Room",
    "/ai-productivity": "AI Productivity Guide",
    "/ai-productivity/free": "Free AI Prompts",
    "/ai-productivity/checkout": "Checkout",
    "/ai-productivity/confirmation": "Purchase Confirmation",
    "/ai-literacy": "AI Literacy Program",
    "/ai-literacy/complete": "AI Literacy — Complete",
    "/ai-guide": "Free AI Learning Guide",
    "/pricing": "Pricing",
    "/training": "Training Portal",
    "/training/login": "Training Login",
    "/privacy": "Privacy Policy",
    "/terms": "Terms of Service",
  };

  if (map[path]) return map[path];

  // Blog post: /blog/tech/some-slug or /blog/personal/some-slug
  const blogMatch = path.match(/^\/blog\/(tech|personal)\/(.+)$/);
  if (blogMatch) {
    const category = blogMatch[1] === "tech" ? "Tech" : "Personal";
    const slug = blogMatch[2].replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
    return `${category}: ${slug}`;
  }

  // Project: /projects/some-slug
  const projectMatch = path.match(/^\/projects\/(.+)$/);
  if (projectMatch) {
    const slug = projectMatch[1].replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
    return `Project: ${slug}`;
  }

  // AI Literacy module: /ai-literacy/module/1
  const moduleMatch = path.match(/^\/ai-literacy\/module\/(\d+)$/);
  if (moduleMatch) return `AI Literacy Module ${moduleMatch[1]}`;

  return path;
}

// Analytics Dashboard Component
function AnalyticsDashboard() {
  const [days, setDays] = useState(30);
  
  const { data: analytics, isLoading: analyticsLoading } = useQuery<{
    totalViews: number;
    viewsByPath: { path: string; views: number }[];
    viewsByPost: { slug: string; title: string; views: number }[];
    viewsByDay: { date: string; views: number }[];
  }>({
    queryKey: [`/api/admin/analytics?days=${days}`],
  });

  if (analyticsLoading) {
    return (
      <div className="text-center py-8 text-muted-foreground">Loading analytics...</div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-primary" />
          Site Analytics
        </h2>
        <Select value={String(days)} onValueChange={(v) => setDays(Number(v))}>
          <SelectTrigger className="w-40" data-testid="select-analytics-days">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7">Last 7 days</SelectItem>
            <SelectItem value="30">Last 30 days</SelectItem>
            <SelectItem value="90">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Page Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary" data-testid="text-total-views">
              {analytics?.totalViews?.toLocaleString() || 0}
            </div>
            <p className="text-xs text-muted-foreground">Last {days} days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Pages</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold" data-testid="text-unique-pages">
              {analytics?.viewsByPath?.length || 0}
            </div>
            <p className="text-xs text-muted-foreground">Unique pages visited</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Blog Posts Read</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold" data-testid="text-posts-read">
              {analytics?.viewsByPost?.reduce((acc, p) => acc + p.views, 0)?.toLocaleString() || 0}
            </div>
            <p className="text-xs text-muted-foreground">Total blog post views</p>
          </CardContent>
        </Card>
      </div>

      {/* Views by Day Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Views Over Time</CardTitle>
          <CardDescription>Daily page views for the selected period</CardDescription>
        </CardHeader>
        <CardContent>
          {analytics?.viewsByDay && analytics.viewsByDay.length > 0 ? (
            <div className="space-y-2">
              {analytics.viewsByDay.slice(-14).map((day) => (
                <div key={day.date} className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground w-24">
                    {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                  <div className="flex-1 bg-muted rounded-full h-4 overflow-hidden">
                    <div 
                      className="bg-primary h-full rounded-full transition-all"
                      style={{ 
                        width: `${Math.max(2, (day.views / Math.max(...analytics.viewsByDay.map(d => d.views))) * 100)}%` 
                      }}
                    />
                  </div>
                  <span className="text-sm font-medium w-12 text-right">{day.views}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">No data available yet. Start browsing your site to see analytics!</p>
          )}
        </CardContent>
      </Card>

      {/* Top Pages and Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Pages</CardTitle>
            <CardDescription>Most visited pages on your site</CardDescription>
          </CardHeader>
          <CardContent>
            {analytics?.viewsByPath && analytics.viewsByPath.length > 0 ? (
              <div className="space-y-3">
                {analytics.viewsByPath.slice(0, 10).map((page, i) => (
                  <div key={page.path} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-muted-foreground w-5">{i + 1}.</span>
                      <span className="text-sm truncate max-w-[200px]" title={page.path}>
                        {getPathLabel(page.path)}
                      </span>
                    </div>
                    <span className="text-sm font-medium">{page.views.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">No page views yet</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Blog Posts</CardTitle>
            <CardDescription>Most read blog posts</CardDescription>
          </CardHeader>
          <CardContent>
            {analytics?.viewsByPost && analytics.viewsByPost.length > 0 ? (
              <div className="space-y-3">
                {analytics.viewsByPost.slice(0, 10).map((post, i) => (
                  <div key={post.slug} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-muted-foreground w-5">{i + 1}.</span>
                      <span className="text-sm truncate max-w-[200px]" title={post.title}>
                        {post.title}
                      </span>
                    </div>
                    <span className="text-sm font-medium">{post.views.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">No blog post views yet</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Project form schema
const createProjectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  outcome: z.string().min(1, "Outcome is required"),
  metric: z.string().optional(),
  tags: z.array(z.string()).default([]),
  slug: z.string().min(1, "Slug is required"),
  image: z.string().optional(),
  content: z.string().min(1, "Content is required"),
});

type CreateProjectFormData = z.infer<typeof createProjectSchema>;

const aboutMeSchema = z.object({
  name: z.string().min(1, "Name is required"),
  title: z.string().min(1, "Title is required"),
  bio: z.string().min(1, "Bio is required"),
  profileImage: z.string().optional().or(z.literal("")).transform(val => val || ""),
  email: z.string().email("Must be a valid email"),
  linkedinUrl: z.string().url("Must be a valid URL"),
  skills: z.array(z.string()),
});

type AboutMeFormData = z.infer<typeof aboutMeSchema>;

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [tagsInput, setTagsInput] = useState("");
  const [deletePostId, setDeletePostId] = useState<string | null>(null);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [editTagsInput, setEditTagsInput] = useState("");
  
  // Training materials state
  const [uploadedFileUrl, setUploadedFileUrl] = useState<string>("");
  
  // Blog post image upload state
  const [uploadedPostImageUrl, setUploadedPostImageUrl] = useState<string>("");
  const [imageInputMethod, setImageInputMethod] = useState<"url" | "upload" | "stock">("url");
  const [editUploadedPostImageUrl, setEditUploadedPostImageUrl] = useState<string>("");
  const [editImageInputMethod, setEditImageInputMethod] = useState<"url" | "upload" | "stock">("url");
  const [materialTagsInput, setMaterialTagsInput] = useState("");
  const [deleteMaterialId, setDeleteMaterialId] = useState<string | null>(null);
  const [deleteUserId, setDeleteUserId] = useState<string | null>(null);
  const [aboutSkillsInput, setAboutSkillsInput] = useState("");
  const [uploadedAboutImageUrl, setUploadedAboutImageUrl] = useState<string>("");
  const [cropperImage, setCropperImage] = useState<string | null>(null);
  const [cropperOpen, setCropperOpen] = useState(false);

  // Project management state
  const [projectTagsInput, setProjectTagsInput] = useState("");
  const [deleteProjectId, setDeleteProjectId] = useState<string | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editProjectTagsInput, setEditProjectTagsInput] = useState("");
  const [projectImageInputMethod, setProjectImageInputMethod] = useState<"url" | "upload">("url");
  const [uploadedProjectImageUrl, setUploadedProjectImageUrl] = useState<string>("");
  const [editProjectImageInputMethod, setEditProjectImageInputMethod] = useState<"url" | "upload">("url");
  const [editUploadedProjectImageUrl, setEditUploadedProjectImageUrl] = useState<string>("");

  // Check authentication status on mount
  const { data: authStatus, isLoading: authLoading } = useQuery<{
    authenticated: boolean;
    requiresTwoFactor: boolean;
    username?: string;
  }>({
    queryKey: ["/api/auth/status"],
    retry: false,
  });

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && authStatus) {
      if (!authStatus.authenticated) {
        setLocation("/admin/login");
      } else if (authStatus.requiresTwoFactor) {
        setLocation("/admin/verify-2fa");
      }
    }
  }, [authStatus, authLoading, setLocation]);

  const form = useForm<CreatePostFormData>({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      title: "",
      excerpt: "",
      content: "",
      image: "",
      category: "Tech Blog",
      slug: "",
      date: new Date().toISOString().split('T')[0],
      readTime: 5,
      tags: [],
      featured: false,
    },
  });

  const editForm = useForm<CreatePostFormData>({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      title: "",
      excerpt: "",
      content: "",
      image: "",
      category: "Tech Blog",
      slug: "",
      date: new Date().toISOString().split('T')[0],
      readTime: 5,
      tags: [],
      featured: false,
    },
  });

  const materialForm = useForm<CreateTrainingMaterialFormData>({
    resolver: zodResolver(createTrainingMaterialSchema),
    defaultValues: {
      title: "",
      description: "",
      fileUrl: "",
      fileType: "pdf",
      category: "Fundamentals",
      tags: [],
    },
  });

  const userForm = useForm<CreatePaidUserFormData>({
    resolver: zodResolver(createPaidUserSchema),
    defaultValues: {
      email: "",
      password: "",
      name: "",
    },
  });

  const aboutForm = useForm<AboutMeFormData>({
    resolver: zodResolver(aboutMeSchema),
    defaultValues: {
      name: "",
      title: "",
      bio: "",
      profileImage: "",
      email: "",
      linkedinUrl: "",
      skills: [],
    },
  });

  const projectForm = useForm<CreateProjectFormData>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      title: "",
      description: "",
      outcome: "",
      metric: "",
      tags: [],
      slug: "",
      image: "",
      content: "",
    },
  });

  const editProjectForm = useForm<CreateProjectFormData>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      title: "",
      description: "",
      outcome: "",
      metric: "",
      tags: [],
      slug: "",
      image: "",
      content: "",
    },
  });

  const { data: postsData, isLoading: postsLoading } = useQuery<{ posts: Post[]; total: number }>({
    queryKey: ["/api/posts"],
  });

  const { data: projectsData, isLoading: projectsLoading } = useQuery<{ projects: Project[]; total: number }>({
    queryKey: ["/api/projects"],
  });

  const { data: materialsData, isLoading: materialsLoading } = useQuery<TrainingMaterial[]>({
    queryKey: ["/api/admin/training-materials"],
  });

  const { data: aboutData } = useQuery<AboutMe>({
    queryKey: ["/api/about"],
  });

  const { data: pageSettingsData, isLoading: pageSettingsLoading } = useQuery<PageSetting[]>({
    queryKey: ["/api/page-settings"],
  });

  const { data: leadsData, isLoading: leadsLoading } = useQuery<Lead[]>({
    queryKey: ["/api/admin/leads"],
  });

  // Promo codes and purchases queries
  const { data: promoCodesData, isLoading: promoCodesLoading } = useQuery<Array<{
    id: string;
    code: string;
    description: string | null;
    maxUses: number | null;
    currentUses: number | null;
    isActive: boolean | null;
    expiresAt: string | null;
    createdAt: string | null;
  }>>({
    queryKey: ["/api/admin/promo-codes"],
  });

  const { data: purchasesData, isLoading: purchasesLoading } = useQuery<Array<{
    id: string;
    email: string;
    name: string | null;
    purchaseType: string;
    stripeSessionId: string | null;
    promoCodeId: string | null;
    promoCode: string | null;
    amount: number | null;
    createdAt: string | null;
  }>>({
    queryKey: ["/api/admin/purchases"],
  });

  // Promo code form state
  const [promoCodeInput, setPromoCodeInput] = useState("");
  const [promoDescriptionInput, setPromoDescriptionInput] = useState("");
  const [promoMaxUsesInput, setPromoMaxUsesInput] = useState("");
  const [promoExpiresAtInput, setPromoExpiresAtInput] = useState("");
  const [deletePromoId, setDeletePromoId] = useState<string | null>(null);

  const createPromoCodeMutation = useMutation({
    mutationFn: async (data: { code: string; description?: string; maxUses?: number; expiresAt?: string }) => {
      return await apiRequest("POST", "/api/admin/promo-codes", data);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["/api/admin/promo-codes"] });
      toast({
        title: "Success",
        description: "Promo code created successfully",
      });
      setPromoCodeInput("");
      setPromoDescriptionInput("");
      setPromoMaxUsesInput("");
      setPromoExpiresAtInput("");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create promo code",
        variant: "destructive",
      });
    },
  });

  const deletePromoCodeMutation = useMutation({
    mutationFn: async (promoId: string) => {
      return await apiRequest("DELETE", `/api/admin/promo-codes/${promoId}`);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["/api/admin/promo-codes"] });
      toast({
        title: "Success",
        description: "Promo code deleted successfully",
      });
      setDeletePromoId(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete promo code",
        variant: "destructive",
      });
    },
  });

  const updatePageSettingMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<PageSetting> }) => {
      return await apiRequest("PATCH", `/api/admin/page-settings/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/page-settings"] });
      toast({
        title: "Success",
        description: "Page setting updated successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update page setting",
        variant: "destructive",
      });
    },
  });

  const deletePostMutation = useMutation({
    mutationFn: async (postId: string) => {
      return await apiRequest("DELETE", `/api/admin/posts/${postId}`);
    },
    onSuccess: async () => {
      // Invalidate all post-related queries
      await queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      await queryClient.invalidateQueries({ queryKey: ["/api/posts/category"] });
      await queryClient.invalidateQueries({ queryKey: ["/api/posts/featured"] });
      await queryClient.invalidateQueries({ queryKey: ["/api/posts/slug"] });
      toast({
        title: "Success",
        description: "Post deleted successfully",
      });
      setDeletePostId(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete post",
        variant: "destructive",
      });
    },
  });

  const updatePostMutation = useMutation({
    mutationFn: async ({ postId, data }: { postId: string; data: any }) => {
      return await apiRequest("PUT", `/api/admin/posts/${postId}`, data);
    },
    onSuccess: async () => {
      console.log('[UPDATE SUCCESS] Invalidating all post caches...');
      // Clear all post-related queries
      await queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      await queryClient.invalidateQueries({ queryKey: ["/api/posts/category"] });
      await queryClient.invalidateQueries({ queryKey: ["/api/posts/featured"] });
      await queryClient.invalidateQueries({ queryKey: ["/api/posts/slug"] });
      
      // Force immediate refetch of all queries
      await queryClient.refetchQueries({ queryKey: ["/api/posts"] });
      await queryClient.refetchQueries({ queryKey: ["/api/posts/category"] });
      await queryClient.refetchQueries({ queryKey: ["/api/posts/slug"] });
      
      console.log('[UPDATE SUCCESS] Cache invalidated and refetched');
      
      toast({
        title: "Success",
        description: "Post updated successfully",
      });
      setEditingPost(null);
      setEditUploadedPostImageUrl("");
      setEditImageInputMethod("url");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update post",
        variant: "destructive",
      });
    },
  });

  // Project mutations
  const createProjectMutation = useMutation({
    mutationFn: async (data: CreateProjectFormData) => {
      return await apiRequest("POST", "/api/admin/projects", data);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({
        title: "Success",
        description: "Project created successfully",
      });
      projectForm.reset();
      setProjectTagsInput("");
      setUploadedProjectImageUrl("");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create project",
        variant: "destructive",
      });
    },
  });

  const updateProjectMutation = useMutation({
    mutationFn: async ({ projectId, data }: { projectId: string; data: Partial<CreateProjectFormData> }) => {
      return await apiRequest("PUT", `/api/admin/projects/${projectId}`, data);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      await queryClient.refetchQueries({ queryKey: ["/api/projects"] });
      toast({
        title: "Success",
        description: "Project updated successfully",
      });
      setEditingProject(null);
      setEditProjectTagsInput("");
      setEditUploadedProjectImageUrl("");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update project",
        variant: "destructive",
      });
    },
  });

  const deleteProjectMutation = useMutation({
    mutationFn: async (projectId: string) => {
      return await apiRequest("DELETE", `/api/admin/projects/${projectId}`);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({
        title: "Success",
        description: "Project deleted successfully",
      });
      setDeleteProjectId(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete project",
        variant: "destructive",
      });
    },
  });

  const deleteMaterialMutation = useMutation({
    mutationFn: async (materialId: string) => {
      return await apiRequest("DELETE", `/api/admin/training-materials/${materialId}`);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["/api/admin/training-materials"] });
      toast({
        title: "Success",
        description: "Training material deleted successfully",
      });
      setDeleteMaterialId(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete training material",
        variant: "destructive",
      });
    },
  });

  // Paid users queries and mutations
  const { data: paidUsersData, isLoading: paidUsersLoading } = useQuery<Array<{
    id: string;
    email: string;
    name: string;
    isPaid: boolean;
    createdAt: string;
  }>>({
    queryKey: ["/api/admin/paid-users"],
  });

  const deleteUserMutation = useMutation({
    mutationFn: async (userId: string) => {
      return await apiRequest("DELETE", `/api/admin/paid-users/${userId}`);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["/api/admin/paid-users"] });
      toast({
        title: "Success",
        description: "Paid user deleted successfully",
      });
      setDeleteUserId(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete user",
        variant: "destructive",
      });
    },
  });

  const updateAboutMutation = useMutation({
    mutationFn: async (data: AboutMeFormData) => {
      return await apiRequest("PATCH", "/api/about", data);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["/api/about"] });
      toast({
        title: "Success",
        description: "About Me content updated successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update About Me content",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (aboutData) {
      aboutForm.reset({
        name: aboutData.name,
        title: aboutData.title,
        bio: aboutData.bio,
        profileImage: aboutData.profileImage || "",
        email: aboutData.email,
        linkedinUrl: aboutData.linkedinUrl,
        skills: aboutData.skills,
      });
      setAboutSkillsInput(aboutData.skills.join(', '));
    }
  }, [aboutData, aboutForm]);

  // Show loading while checking auth - must come after all hooks
  if (authLoading || !authStatus?.authenticated || authStatus?.requiresTwoFactor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Verifying authentication...</p>
        </div>
      </div>
    );
  }

  async function onSubmit(data: CreatePostFormData) {
    setIsLoading(true);
    try {
      const tags = tagsInput.split(',').map(t => t.trim()).filter(Boolean);
      const dateISO = new Date(data.date).toISOString();
      
      const postData = {
        ...data,
        tags,
        date: dateISO,
      };

      const response = await fetch("/api/admin/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create post");
      }

      toast({
        title: "Success",
        description: "Blog post created successfully",
      });

      // Invalidate all post-related queries
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/posts/category"] });
      queryClient.invalidateQueries({ queryKey: ["/api/posts/featured"] });
      form.reset();
      setTagsInput("");
      setUploadedPostImageUrl("");
      setImageInputMethod("url");
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create post",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function onEditSubmit(data: CreatePostFormData) {
    if (!editingPost) return;

    const tags = editTagsInput.split(',').map(t => t.trim()).filter(Boolean);
    const dateISO = new Date(data.date).toISOString();
    
    const postData = {
      ...data,
      tags,
      date: dateISO,
    };

    updatePostMutation.mutate({ postId: editingPost.id, data: postData });
  }

  function handleEditPost(post: Post) {
    setEditingPost(post);
    setEditTagsInput(post.tags.join(', '));
    editForm.reset({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      image: post.image,
      category: post.category,
      slug: post.slug,
      date: new Date(post.date).toISOString().split('T')[0],
      readTime: post.readTime,
      tags: post.tags,
      featured: post.featured || false,
    });
  }

  // Project handlers
  async function onProjectSubmit(data: CreateProjectFormData) {
    const tags = projectTagsInput.split(',').map(t => t.trim()).filter(Boolean);
    const projectData = {
      ...data,
      tags,
    };
    createProjectMutation.mutate(projectData);
  }

  async function onEditProjectSubmit(data: CreateProjectFormData) {
    if (!editingProject) return;
    const tags = editProjectTagsInput.split(',').map(t => t.trim()).filter(Boolean);
    const projectData = {
      ...data,
      tags,
    };
    updateProjectMutation.mutate({ projectId: editingProject.id, data: projectData });
  }

  function handleEditProject(project: Project) {
    setEditingProject(project);
    setEditProjectTagsInput(project.tags.join(', '));
    editProjectForm.reset({
      title: project.title,
      description: project.description,
      outcome: project.outcome,
      metric: project.metric || "",
      tags: project.tags,
      slug: project.slug,
      image: project.image || "",
      content: project.content,
    });
  }

  // Training materials handlers
  const handleGetUploadParameters = async () => {
    const response = await fetch("/api/objects/upload", {
      method: "POST",
      credentials: "include",
    });
    const data = await response.json();
    return {
      method: "PUT" as const,
      url: data.uploadURL,
    };
  };

  const handleUploadComplete = async (result: UploadResult<Record<string, unknown>, Record<string, unknown>>) => {
    if (result.successful && result.successful.length > 0) {
      const uploadedUrl = result.successful[0].uploadURL;
      setUploadedFileUrl(uploadedUrl || '');
      
      // Set ACL policy for the file
      try {
        const response = await fetch("/api/training-files/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fileURL: uploadedUrl }),
          credentials: "include",
        });
        
        const data = await response.json();
        materialForm.setValue("fileUrl", data.objectPath);
        
        toast({
          title: "Success",
          description: "File uploaded successfully",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to process uploaded file",
          variant: "destructive",
        });
      }
    }
  };

  // Blog post image upload handlers
  const handlePostImageUploadComplete = async (result: UploadResult<Record<string, unknown>, Record<string, unknown>>) => {
    if (result.successful && result.successful.length > 0) {
      const uploadedUrl = result.successful[0].uploadURL;
      
      try {
        const response = await fetch("/api/blog-images/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fileURL: uploadedUrl }),
          credentials: "include",
        });
        
        const data = await response.json();
        setUploadedPostImageUrl(data.objectPath);
        form.setValue("image", data.objectPath);
        
        toast({
          title: "Success",
          description: "Image uploaded successfully",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to process uploaded image",
          variant: "destructive",
        });
      }
    }
  };

  const handleEditPostImageUploadComplete = async (result: UploadResult<Record<string, unknown>, Record<string, unknown>>) => {
    if (result.successful && result.successful.length > 0) {
      const uploadedUrl = result.successful[0].uploadURL;
      
      try {
        const response = await fetch("/api/blog-images/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fileURL: uploadedUrl }),
          credentials: "include",
        });
        
        const data = await response.json();
        setEditUploadedPostImageUrl(data.objectPath);
        editForm.setValue("image", data.objectPath);
        
        toast({
          title: "Success",
          description: "Image uploaded successfully",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to process uploaded image",
          variant: "destructive",
        });
      }
    }
  };

  const handleAboutImageUploadComplete = async (result: UploadResult<Record<string, unknown>, Record<string, unknown>>) => {
    if (result.successful && result.successful.length > 0) {
      const uploadedUrl = result.successful[0].uploadURL;
      
      try {
        const response = await fetch("/api/blog-images/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fileURL: uploadedUrl }),
          credentials: "include",
        });
        
        const data = await response.json();
        setUploadedAboutImageUrl(data.objectPath);
        aboutForm.setValue("profileImage", data.objectPath);
        
        toast({
          title: "Success",
          description: "Profile image uploaded successfully",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to process uploaded image",
          variant: "destructive",
        });
      }
    }
  };

  const handleProfileImageFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file",
        description: "Please select an image file",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please select an image under 10MB",
        variant: "destructive",
      });
      return;
    }

    // Read file as data URL and show cropper
    const reader = new FileReader();
    reader.onload = () => {
      setCropperImage(reader.result as string);
      setCropperOpen(true);
    };
    reader.readAsDataURL(file);
  };

  const handleCroppedImage = async (croppedBlob: Blob) => {
    try {
      // Get upload URL
      const uploadResponse = await fetch("/api/objects/upload", {
        method: "POST",
        credentials: "include",
      });

      if (!uploadResponse.ok) {
        throw new Error("Failed to get upload URL");
      }

      const { uploadURL } = await uploadResponse.json();

      // Upload the cropped image
      const uploadResult = await fetch(uploadURL, {
        method: "PUT",
        body: croppedBlob,
        headers: {
          "Content-Type": "image/jpeg",
        },
      });

      if (!uploadResult.ok) {
        throw new Error("Failed to upload image");
      }

      // Set ACL to public
      const aclResponse = await fetch("/api/blog-images/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileURL: uploadURL.split("?")[0] }),
        credentials: "include",
      });

      if (!aclResponse.ok) {
        throw new Error("Failed to set image permissions");
      }

      const { objectPath } = await aclResponse.json();

      // Update form and state
      setUploadedAboutImageUrl(objectPath);
      aboutForm.setValue("profileImage", objectPath);
      setCropperOpen(false);
      setCropperImage(null);

      toast({
        title: "Success",
        description: "Profile image uploaded successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload cropped image",
        variant: "destructive",
      });
      console.error("Upload error:", error);
    }
  };

  async function onMaterialSubmit(data: CreateTrainingMaterialFormData) {
    try {
      const tags = materialTagsInput.split(',').map(t => t.trim()).filter(Boolean);
      const materialData = {
        ...data,
        tags,
      };

      const response = await fetch("/api/admin/training-materials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(materialData),
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create training material");
      }

      toast({
        title: "Success",
        description: "Training material created successfully",
      });

      queryClient.invalidateQueries({ queryKey: ["/api/admin/training-materials"] });
      materialForm.reset();
      setMaterialTagsInput("");
      setUploadedFileUrl("");
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create training material",
        variant: "destructive",
      });
    }
  }

  async function onUserSubmit(data: CreatePaidUserFormData) {
    try {
      const response = await fetch("/api/admin/paid-users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create paid user");
      }

      toast({
        title: "Success",
        description: "Paid user created successfully",
      });

      queryClient.invalidateQueries({ queryKey: ["/api/admin/paid-users"] });
      userForm.reset();
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create paid user",
        variant: "destructive",
      });
    }
  }

  async function onAboutSubmit(data: AboutMeFormData) {
    const skills = aboutSkillsInput.split(',').map(s => s.trim()).filter(Boolean);
    const aboutData = {
      ...data,
      skills,
    };
    updateAboutMutation.mutate(aboutData);
  }

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", { 
        method: "POST",
        credentials: "include",
      });
      toast({
        title: "Logged Out",
        description: "You have been logged out successfully",
      });
      setLocation("/admin/login");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to log out",
        variant: "destructive",
      });
    }
  }

  function generateSlug(title: string) {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  return (
    <>
      <SEO 
        title="Admin Dashboard | Signal Orange"
        description="Create and manage blog posts"
      />
      <div className="min-h-screen bg-gradient-to-br from-background to-muted p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold">
                <span className="text-primary">Signal</span> Orange Admin
              </h1>
              <p className="text-muted-foreground mt-1">Content and user management dashboard</p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setLocation("/admin/account-settings")}
                data-testid="button-account-settings"
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button
                variant="outline"
                onClick={handleLogout}
                data-testid="button-logout"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>

          <Tabs defaultValue="posts" className="w-full">
            <TabsList className="grid w-full max-w-6xl grid-cols-9">
              <TabsTrigger value="posts" data-testid="tab-posts">
                <PenSquare className="h-4 w-4 mr-2" />
                Blog Posts
              </TabsTrigger>
              <TabsTrigger value="projects" data-testid="tab-projects">
                <Briefcase className="h-4 w-4 mr-2" />
                Projects
              </TabsTrigger>
              <TabsTrigger value="about" data-testid="tab-about">
                <Users className="h-4 w-4 mr-2" />
                About Me
              </TabsTrigger>
              <TabsTrigger value="training" data-testid="tab-training">
                <List className="h-4 w-4 mr-2" />
                Training Materials
              </TabsTrigger>
              <TabsTrigger value="users" data-testid="tab-users">
                <Users className="h-4 w-4 mr-2" />
                Paid Users
              </TabsTrigger>
              <TabsTrigger value="leads" data-testid="tab-leads">
                <FileText className="h-4 w-4 mr-2" />
                Leads
              </TabsTrigger>
              <TabsTrigger value="promo" data-testid="tab-promo">
                <Tag className="h-4 w-4 mr-2" />
                Promo Codes
              </TabsTrigger>
              <TabsTrigger value="pages" data-testid="tab-pages">
                <Settings className="h-4 w-4 mr-2" />
                Page Settings
              </TabsTrigger>
              <TabsTrigger value="analytics" data-testid="tab-analytics">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="posts" className="mt-6">
              <Tabs defaultValue="create" className="w-full">
                <TabsList className="grid w-full max-w-md grid-cols-2">
                  <TabsTrigger value="create" data-testid="tab-create-post">
                    <PenSquare className="h-4 w-4 mr-2" />
                    Create New Post
                  </TabsTrigger>
                  <TabsTrigger value="manage" data-testid="tab-manage-posts">
                    <List className="h-4 w-4 mr-2" />
                    Manage Posts
                  </TabsTrigger>
                </TabsList>

            <TabsContent value="create" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <PenSquare className="h-5 w-5 text-primary" />
                    <CardTitle>Create New Blog Post</CardTitle>
                  </div>
                  <CardDescription>
                    Fill in the details below to publish a new blog post
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Title</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                placeholder="Enter post title"
                                disabled={isLoading}
                                data-testid="input-title"
                                onChange={(e) => {
                                  field.onChange(e);
                                  if (!form.getValues("slug")) {
                                    form.setValue("slug", generateSlug(e.target.value));
                                  }
                                }}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="category"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Category</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-category">
                                    <SelectValue placeholder="Select category" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="Tech Blog">Tech Blog</SelectItem>
                                  <SelectItem value="Personal Blog">Personal Blog</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="slug"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Slug</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  placeholder="post-url-slug"
                                  disabled={isLoading}
                                  data-testid="input-slug"
                                />
                              </FormControl>
                              <FormDescription>URL-friendly version of the title</FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="excerpt"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Excerpt</FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                placeholder="Brief description of the post"
                                disabled={isLoading}
                                data-testid="input-excerpt"
                                rows={3}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="content"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Content</FormLabel>
                            <FormControl>
                              <RichTextEditor
                                content={field.value}
                                onChange={field.onChange}
                                placeholder="Write your post content here"
                                className="data-[disabled]:opacity-50"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="image"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Blog Post Image</FormLabel>
                            <Tabs value={imageInputMethod} onValueChange={(v) => setImageInputMethod(v as "url" | "upload" | "stock")} className="w-full">
                              <TabsList className="grid w-full grid-cols-3">
                                <TabsTrigger value="url">Image URL</TabsTrigger>
                                <TabsTrigger value="upload">Upload</TabsTrigger>
                                <TabsTrigger value="stock">Stock Photos</TabsTrigger>
                              </TabsList>
                              <TabsContent value="url" className="mt-4">
                                <FormControl>
                                  <Input
                                    {...field}
                                    type="url"
                                    placeholder="https://example.com/image.jpg"
                                    disabled={isLoading}
                                    data-testid="input-image-url"
                                  />
                                </FormControl>
                              </TabsContent>
                              <TabsContent value="upload" className="mt-4">
                                <ImageUploader
                                  currentImageUrl={uploadedPostImageUrl || field.value}
                                  onUploadComplete={(url) => {
                                    setUploadedPostImageUrl(url);
                                    field.onChange(url);
                                  }}
                                />
                              </TabsContent>
                              <TabsContent value="stock" className="mt-4">
                                <StockPhotoSelector
                                  selectedUrl={field.value}
                                  onSelect={(url) => {
                                    field.onChange(url);
                                    setUploadedPostImageUrl(url);
                                  }}
                                />
                              </TabsContent>
                            </Tabs>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <FormField
                          control={form.control}
                          name="date"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Date</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  type="date"
                                  disabled={isLoading}
                                  data-testid="input-date"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="readTime"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Read Time (minutes)</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  type="number"
                                  min="1"
                                  placeholder="5"
                                  disabled={isLoading}
                                  data-testid="input-readtime"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="featured"
                          render={({ field }) => (
                            <FormItem className="flex flex-col justify-end">
                              <div className="flex items-center gap-2 h-9">
                                <FormControl>
                                  <Switch
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                    disabled={isLoading}
                                    data-testid="switch-featured"
                                  />
                                </FormControl>
                                <FormLabel className="!mt-0">Featured Post</FormLabel>
                              </div>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                          Tags
                        </label>
                        <Input
                          value={tagsInput}
                          onChange={(e) => setTagsInput(e.target.value)}
                          placeholder="AI, CX, Contact Centers (comma-separated)"
                          disabled={isLoading}
                          data-testid="input-tags"
                        />
                        <p className="text-sm text-muted-foreground">Separate tags with commas</p>
                      </div>

                      <Button
                        type="submit"
                        className="w-full"
                        disabled={isLoading}
                        data-testid="button-create-post"
                      >
                        {isLoading ? "Creating..." : "Create Post"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="manage" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <List className="h-5 w-5 text-primary" />
                    <CardTitle>Manage Blog Posts</CardTitle>
                  </div>
                  <CardDescription>
                    Edit or delete existing blog posts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {postsLoading ? (
                    <div className="text-center py-8 text-muted-foreground">Loading posts...</div>
                  ) : !postsData?.posts?.length ? (
                    <div className="text-center py-8 text-muted-foreground">No posts found</div>
                  ) : (
                    <div className="space-y-3">
                      {postsData.posts.map((post) => (
                        <div
                          key={post.id}
                          className="flex items-center justify-between p-4 border rounded-md hover-elevate"
                          data-testid={`post-item-${post.id}`}
                        >
                          <div className="flex-1">
                            <h3 className="font-semibold">{post.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {post.category} • {new Date(post.date).toLocaleDateString()} • {post.featured ? "Featured" : ""}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditPost(post)}
                              data-testid={`button-edit-${post.id}`}
                            >
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setDeletePostId(post.id)}
                              data-testid={`button-delete-${post.id}`}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
              </Tabs>
            </TabsContent>

            <TabsContent value="training" className="mt-6">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Upload className="h-5 w-5 text-primary" />
                      <CardTitle>Upload Training Material</CardTitle>
                    </div>
                    <CardDescription>Upload new AI training materials for paid users</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Form {...materialForm}>
                      <form onSubmit={materialForm.handleSubmit(onMaterialSubmit)} className="space-y-6">
                        <FormField
                          control={materialForm.control}
                          name="title"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Title</FormLabel>
                              <FormControl>
                                <Input placeholder="Introduction to CX AI" {...field} data-testid="input-material-title" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={materialForm.control}
                          name="description"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Description</FormLabel>
                              <FormControl>
                                <Textarea placeholder="Brief overview of the training material..." {...field} data-testid="input-material-description" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={materialForm.control}
                          name="fileType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>File Type</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-file-type">
                                    <SelectValue placeholder="Select file type" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="pdf">PDF Document</SelectItem>
                                  <SelectItem value="video">Video</SelectItem>
                                  <SelectItem value="doc">Word Document</SelectItem>
                                  <SelectItem value="ppt">Presentation</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={materialForm.control}
                          name="category"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Category</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-category">
                                    <SelectValue placeholder="Select category" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="Fundamentals">Fundamentals</SelectItem>
                                  <SelectItem value="Advanced">Advanced</SelectItem>
                                  <SelectItem value="Use Cases">Use Cases</SelectItem>
                                  <SelectItem value="Best Practices">Best Practices</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="space-y-2">
                          <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Tags
                          </label>
                          <Input
                            value={materialTagsInput}
                            onChange={(e) => setMaterialTagsInput(e.target.value)}
                            placeholder="AI, CX, Contact Centers (comma-separated)"
                            data-testid="input-material-tags"
                          />
                          <p className="text-sm text-muted-foreground">Separate tags with commas</p>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium leading-none">File Upload</label>
                          <ObjectUploader
                            maxNumberOfFiles={1}
                            maxFileSize={52428800}
                            onGetUploadParameters={handleGetUploadParameters}
                            onComplete={handleUploadComplete}
                            buttonClassName="w-full"
                          >
                            <div className="flex items-center gap-2">
                              <FileText className="h-4 w-4" />
                              <span>{uploadedFileUrl ? "File Uploaded ✓" : "Upload File"}</span>
                            </div>
                          </ObjectUploader>
                          <p className="text-sm text-muted-foreground">Max size: 50MB</p>
                        </div>

                        <Button
                          type="submit"
                          className="w-full"
                          disabled={!uploadedFileUrl}
                          data-testid="button-create-material"
                        >
                          Create Training Material
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <List className="h-5 w-5 text-primary" />
                      <CardTitle>Manage Training Materials</CardTitle>
                    </div>
                    <CardDescription>
                      View and delete existing training materials
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {materialsLoading ? (
                      <div className="text-center py-8 text-muted-foreground">Loading materials...</div>
                    ) : !materialsData?.length ? (
                      <div className="text-center py-8 text-muted-foreground">No training materials found</div>
                    ) : (
                      <div className="space-y-3">
                        {materialsData.map((material) => (
                          <div
                            key={material.id}
                            className="flex items-center justify-between p-4 border rounded-md hover-elevate"
                            data-testid={`material-item-${material.id}`}
                          >
                            <div className="flex-1">
                              <h3 className="font-semibold">{material.title}</h3>
                              <p className="text-sm text-muted-foreground">
                                {material.category} • {material.fileType} • {material.tags.join(', ')}
                              </p>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setDeleteMaterialId(material.id)}
                              data-testid={`button-delete-material-${material.id}`}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="projects" className="mt-6">
              <Tabs defaultValue="create-project" className="w-full">
                <TabsList className="grid w-full max-w-md grid-cols-2">
                  <TabsTrigger value="create-project" data-testid="tab-create-project">
                    <Briefcase className="h-4 w-4 mr-2" />
                    Create Project
                  </TabsTrigger>
                  <TabsTrigger value="manage-projects" data-testid="tab-manage-projects">
                    <List className="h-4 w-4 mr-2" />
                    Manage Projects
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="create-project" className="mt-6">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-5 w-5 text-primary" />
                        <CardTitle>Create New Project</CardTitle>
                      </div>
                      <CardDescription>
                        Add a new project to your portfolio
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Form {...projectForm}>
                        <form onSubmit={projectForm.handleSubmit(onProjectSubmit)} className="space-y-6">
                          <FormField
                            control={projectForm.control}
                            name="title"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Title</FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    placeholder="Enter project title"
                                    disabled={createProjectMutation.isPending}
                                    data-testid="input-project-title"
                                    onChange={(e) => {
                                      field.onChange(e);
                                      const slug = e.target.value
                                        .toLowerCase()
                                        .replace(/[^a-z0-9\s-]/g, '')
                                        .replace(/\s+/g, '-');
                                      projectForm.setValue('slug', slug);
                                    }}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={projectForm.control}
                            name="slug"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>URL Slug</FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    placeholder="project-url-slug"
                                    disabled={createProjectMutation.isPending}
                                    data-testid="input-project-slug"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={projectForm.control}
                            name="description"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Description</FormLabel>
                                <FormControl>
                                  <Textarea
                                    {...field}
                                    placeholder="Brief description of the project"
                                    disabled={createProjectMutation.isPending}
                                    data-testid="input-project-description"
                                    rows={3}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={projectForm.control}
                            name="outcome"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Outcome</FormLabel>
                                <FormControl>
                                  <Textarea
                                    {...field}
                                    placeholder="What was the outcome or result?"
                                    disabled={createProjectMutation.isPending}
                                    data-testid="input-project-outcome"
                                    rows={2}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={projectForm.control}
                            name="metric"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Key Metric (optional)</FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    placeholder="e.g., 50% increase in efficiency"
                                    disabled={createProjectMutation.isPending}
                                    data-testid="input-project-metric"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={projectForm.control}
                            name="image"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Project Image (optional)</FormLabel>
                                <Tabs value={projectImageInputMethod} onValueChange={(v) => setProjectImageInputMethod(v as "url" | "upload")} className="w-full">
                                  <TabsList className="grid w-full grid-cols-2">
                                    <TabsTrigger value="url">Image URL</TabsTrigger>
                                    <TabsTrigger value="upload">Upload</TabsTrigger>
                                  </TabsList>
                                  <TabsContent value="url" className="mt-4">
                                    <FormControl>
                                      <Input
                                        {...field}
                                        placeholder="https://example.com/image.jpg"
                                        disabled={createProjectMutation.isPending}
                                        data-testid="input-project-image"
                                      />
                                    </FormControl>
                                  </TabsContent>
                                  <TabsContent value="upload" className="mt-4">
                                    <ImageUploader
                                      currentImageUrl={uploadedProjectImageUrl || field.value}
                                      onUploadComplete={(url) => {
                                        setUploadedProjectImageUrl(url);
                                        field.onChange(url);
                                      }}
                                    />
                                  </TabsContent>
                                </Tabs>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <div className="space-y-2">
                            <FormLabel>Tags</FormLabel>
                            <Input
                              placeholder="Enter tags separated by commas"
                              value={projectTagsInput}
                              onChange={(e) => setProjectTagsInput(e.target.value)}
                              disabled={createProjectMutation.isPending}
                              data-testid="input-project-tags"
                            />
                            <FormDescription>
                              Separate tags with commas (e.g., AI, CX, Contact Center)
                            </FormDescription>
                          </div>
                          <FormField
                            control={projectForm.control}
                            name="content"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Full Content</FormLabel>
                                <FormControl>
                                  <Textarea
                                    {...field}
                                    placeholder="Detailed project description..."
                                    disabled={createProjectMutation.isPending}
                                    data-testid="input-project-content"
                                    rows={8}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <Button
                            type="submit"
                            className="w-full"
                            disabled={createProjectMutation.isPending}
                            data-testid="button-create-project"
                          >
                            {createProjectMutation.isPending ? "Creating..." : "Create Project"}
                          </Button>
                        </form>
                      </Form>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="manage-projects" className="mt-6">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <List className="h-5 w-5 text-primary" />
                        <CardTitle>Manage Projects</CardTitle>
                      </div>
                      <CardDescription>
                        Edit or delete existing projects
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      {projectsLoading ? (
                        <div className="text-center py-8 text-muted-foreground">
                          Loading projects...
                        </div>
                      ) : projectsData?.projects && projectsData.projects.length > 0 ? (
                        <div className="space-y-4">
                          {projectsData.projects.map((project) => (
                            <div
                              key={project.id}
                              className="flex items-center justify-between p-4 border rounded-lg"
                              data-testid={`project-item-${project.id}`}
                            >
                              <div className="flex-1">
                                <h4 className="font-semibold">{project.title}</h4>
                                <p className="text-sm text-muted-foreground line-clamp-1">
                                  {project.description}
                                </p>
                                <div className="flex gap-1 mt-1 flex-wrap">
                                  {project.tags.slice(0, 3).map((tag, i) => (
                                    <span
                                      key={i}
                                      className="text-xs bg-muted px-2 py-0.5 rounded"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div className="flex gap-2 ml-4">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  onClick={() => handleEditProject(project)}
                                  data-testid={`button-edit-project-${project.id}`}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  onClick={() => setDeleteProjectId(project.id)}
                                  data-testid={`button-delete-project-${project.id}`}
                                >
                                  <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-center py-8 text-muted-foreground">
                          No projects yet. Create your first project!
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </TabsContent>

            <TabsContent value="about" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <CardTitle>Edit About Me Page</CardTitle>
                  </div>
                  <CardDescription>
                    Update the About Me page content
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...aboutForm}>
                    <form onSubmit={aboutForm.handleSubmit(onAboutSubmit)} className="space-y-6">
                      <FormField
                        control={aboutForm.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-about-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={aboutForm.control}
                        name="title"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Title/Tagline</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="Transforming customer experience..." data-testid="input-about-title" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={aboutForm.control}
                        name="bio"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Bio</FormLabel>
                            <FormControl>
                              <RichTextEditor
                                key="about-bio"
                                content={field.value || ''}
                                onChange={field.onChange}
                                placeholder="Write your bio here..."
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={aboutForm.control}
                        name="profileImage"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Profile Image</FormLabel>
                            <FormControl>
                              <div className="space-y-3">
                                <div>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleProfileImageFileSelect}
                                    className="hidden"
                                    id="profile-image-input"
                                    data-testid="input-profile-image"
                                  />
                                  <label htmlFor="profile-image-input">
                                    <Button
                                      type="button"
                                      variant="outline"
                                      className="w-full"
                                      onClick={() => document.getElementById('profile-image-input')?.click()}
                                      data-testid="button-upload-profile-image"
                                    >
                                      <Upload className="h-4 w-4 mr-2" />
                                      {uploadedAboutImageUrl ? "Change Profile Image" : "Upload Profile Image"}
                                    </Button>
                                  </label>
                                </div>
                                <p className="text-sm text-muted-foreground">Max size: 10MB. JPG, PNG, WebP. You can crop after selecting.</p>
                                {(uploadedAboutImageUrl || field.value) && (
                                  <div className="mt-2">
                                    <p className="text-sm text-muted-foreground mb-2">Preview:</p>
                                    <img 
                                      src={uploadedAboutImageUrl || field.value} 
                                      alt="Profile preview" 
                                      className="w-24 h-24 object-cover rounded-full border-4 border-primary/40 shadow-lg"
                                      onError={(e) => {
                                        console.error('Preview image failed to load:', uploadedAboutImageUrl || field.value);
                                        e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect width="100" height="100" fill="%23ddd"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999"%3EError%3C/text%3E%3C/svg%3E';
                                      }}
                                    />
                                  </div>
                                )}
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={aboutForm.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input {...field} type="email" data-testid="input-about-email" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={aboutForm.control}
                          name="linkedinUrl"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>LinkedIn URL</FormLabel>
                              <FormControl>
                                <Input {...field} type="url" placeholder="https://www.linkedin.com/in/..." data-testid="input-about-linkedin" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={aboutForm.control}
                        name="skills"
                        render={() => (
                          <FormItem>
                            <FormLabel>Skills</FormLabel>
                            <FormControl>
                              <Input
                                value={aboutSkillsInput}
                                onChange={(e) => setAboutSkillsInput(e.target.value)}
                                placeholder="CX AI, Leadership, Strategy (comma separated)"
                                data-testid="input-about-skills"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        disabled={updateAboutMutation.isPending}
                        data-testid="button-save-about"
                      >
                        {updateAboutMutation.isPending ? "Saving..." : "Save Changes"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="users" className="mt-6">
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <UserPlus className="h-5 w-5 text-primary" />
                      <CardTitle>Create Paid User</CardTitle>
                    </div>
                    <CardDescription>Create a new paid user account for training portal access</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Form {...userForm}>
                      <form onSubmit={userForm.handleSubmit(onUserSubmit)} className="space-y-6">
                        <FormField
                          control={userForm.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  placeholder="Enter user's full name"
                                  data-testid="input-user-name"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={userForm.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  type="email"
                                  placeholder="Enter user's email"
                                  data-testid="input-user-email"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={userForm.control}
                          name="password"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Password</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  type="password"
                                  placeholder="Enter password (min 8 characters)"
                                  data-testid="input-user-password"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button
                          type="submit"
                          className="w-full"
                          data-testid="button-create-user"
                        >
                          Create User
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      <CardTitle>Manage Paid Users</CardTitle>
                    </div>
                    <CardDescription>
                      View and delete existing paid user accounts
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {paidUsersLoading ? (
                      <div className="text-center py-8 text-muted-foreground">Loading users...</div>
                    ) : !paidUsersData?.length ? (
                      <div className="text-center py-8 text-muted-foreground">No paid users found</div>
                    ) : (
                      <div className="space-y-3">
                        {paidUsersData.map((user) => (
                          <div
                            key={user.id}
                            className="flex items-center justify-between p-4 border rounded-md hover-elevate"
                            data-testid={`user-item-${user.id}`}
                          >
                            <div className="flex-1">
                              <h3 className="font-semibold">{user.name}</h3>
                              <p className="text-sm text-muted-foreground">
                                {user.email} • {user.isPaid ? 'Paid' : 'Free'}
                              </p>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setDeleteUserId(user.id)}
                              data-testid={`button-delete-user-${user.id}`}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="leads" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <CardTitle>All Leads</CardTitle>
                  </div>
                  <CardDescription>
                    All leads captured across the site — AI Guide downloads, book waitlist, and more
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {leadsLoading ? (
                    <div className="text-center py-8 text-muted-foreground">Loading leads...</div>
                  ) : !leadsData?.length ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <FileText className="h-12 w-12 mx-auto mb-4 opacity-20" />
                      <p>No leads captured yet</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {leadsData.map((lead) => (
                        <div
                          key={lead.id}
                          className="flex items-center justify-between p-4 border rounded-md hover-elevate"
                          data-testid={`lead-item-${lead.id}`}
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-semibold">{lead.name}</h3>
                              {lead.source && (
                                <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border">
                                  {lead.source}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {lead.email}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {lead.createdAt && new Date(lead.createdAt).toLocaleDateString("en-US", { 
                                month: "short", 
                                day: "numeric", 
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit"
                              })}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pages" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-primary" />
                    <CardTitle>Page Visibility Settings</CardTitle>
                  </div>
                  <CardDescription>
                    Control which pages are visible to users. Disabled pages will show a "Coming Soon" message.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {pageSettingsLoading ? (
                    <p className="text-muted-foreground">Loading page settings...</p>
                  ) : pageSettingsData && pageSettingsData.length > 0 ? (
                    <div className="space-y-4">
                      {pageSettingsData.map((setting) => (
                        <div
                          key={setting.id}
                          className="flex items-center justify-between p-4 border rounded-md hover-elevate"
                          data-testid={`page-setting-${setting.pageKey}`}
                        >
                          <div className="flex-1">
                            <h3 className="font-semibold">{setting.pageName}</h3>
                            <p className="text-sm text-muted-foreground">
                              Page Key: {setting.pageKey}
                            </p>
                            {setting.comingSoonMessage && (
                              <p className="text-sm text-muted-foreground mt-1">
                                Message: {setting.comingSoonMessage}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                              <Switch
                                checked={setting.isEnabled ?? false}
                                onCheckedChange={(checked) => {
                                  updatePageSettingMutation.mutate({
                                    id: setting.id,
                                    data: { isEnabled: checked },
                                  });
                                }}
                                data-testid={`switch-page-${setting.pageKey}`}
                              />
                              <span className="text-sm font-medium">
                                {setting.isEnabled ? "Enabled" : "Disabled"}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No page settings found</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="promo" className="mt-6">
              <div className="space-y-6">
                {/* Create Promo Code Card */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Tag className="h-5 w-5 text-primary" />
                      <CardTitle>Create Promo Code</CardTitle>
                    </div>
                    <CardDescription>
                      Create a new promo code for free access to AI Productivity Guide
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const data: { code: string; description?: string; maxUses?: number; expiresAt?: string } = {
                          code: promoCodeInput.toUpperCase(),
                        };
                        if (promoDescriptionInput) data.description = promoDescriptionInput;
                        if (promoMaxUsesInput) data.maxUses = parseInt(promoMaxUsesInput);
                        if (promoExpiresAtInput) data.expiresAt = promoExpiresAtInput;
                        createPromoCodeMutation.mutate(data);
                      }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Code *</label>
                          <Input
                            value={promoCodeInput}
                            onChange={(e) => setPromoCodeInput(e.target.value.toUpperCase())}
                            placeholder="PROMO2024"
                            required
                            data-testid="input-promo-code"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Description (optional)</label>
                          <Input
                            value={promoDescriptionInput}
                            onChange={(e) => setPromoDescriptionInput(e.target.value)}
                            placeholder="Holiday special promo"
                            data-testid="input-promo-description"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Max Uses (optional)</label>
                          <Input
                            type="number"
                            value={promoMaxUsesInput}
                            onChange={(e) => setPromoMaxUsesInput(e.target.value)}
                            placeholder="Leave empty for unlimited"
                            min="1"
                            data-testid="input-promo-max-uses"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Expires At (optional)</label>
                          <Input
                            type="date"
                            value={promoExpiresAtInput}
                            onChange={(e) => setPromoExpiresAtInput(e.target.value)}
                            data-testid="input-promo-expires-at"
                          />
                        </div>
                      </div>
                      <Button
                        type="submit"
                        disabled={!promoCodeInput || createPromoCodeMutation.isPending}
                        data-testid="button-create-promo"
                      >
                        {createPromoCodeMutation.isPending ? "Creating..." : "Create Promo Code"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Promo Codes List Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>Existing Promo Codes</CardTitle>
                    <CardDescription>
                      Manage your promo codes for AI Productivity Guide
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {promoCodesLoading ? (
                      <div className="text-center py-8 text-muted-foreground">Loading promo codes...</div>
                    ) : promoCodesData && promoCodesData.length > 0 ? (
                      <div className="space-y-3">
                        {promoCodesData.map((promo) => (
                          <div
                            key={promo.id}
                            className="flex items-center justify-between p-4 border rounded-md"
                            data-testid={`promo-item-${promo.id}`}
                          >
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-bold text-primary" data-testid={`promo-code-${promo.id}`}>
                                  {promo.code}
                                </span>
                                <span
                                  className={`text-xs px-2 py-0.5 rounded-full ${
                                    promo.isActive
                                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                      : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                                  }`}
                                  data-testid={`promo-status-${promo.id}`}
                                >
                                  {promo.isActive ? "Active" : "Inactive"}
                                </span>
                              </div>
                              {promo.description && (
                                <p className="text-sm text-muted-foreground mt-1" data-testid={`promo-description-${promo.id}`}>
                                  {promo.description}
                                </p>
                              )}
                              <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                                <span data-testid={`promo-uses-${promo.id}`}>
                                  Uses: {promo.currentUses || 0}{promo.maxUses ? ` / ${promo.maxUses}` : " (unlimited)"}
                                </span>
                                {promo.expiresAt && (
                                  <span data-testid={`promo-expires-${promo.id}`}>
                                    Expires: {new Date(promo.expiresAt).toLocaleDateString()}
                                  </span>
                                )}
                              </div>
                            </div>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => setDeletePromoId(promo.id)}
                              data-testid={`button-delete-promo-${promo.id}`}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-center py-4">No promo codes created yet</p>
                    )}
                  </CardContent>
                </Card>

                {/* AI Productivity Purchases Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>AI Productivity Purchases</CardTitle>
                    <CardDescription>
                      View all purchases of the AI Productivity Guide (paid and promo)
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {purchasesLoading ? (
                      <div className="text-center py-8 text-muted-foreground">Loading purchases...</div>
                    ) : purchasesData && purchasesData.length > 0 ? (
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-2 font-medium">Email</th>
                              <th className="text-left py-2 font-medium">Name</th>
                              <th className="text-left py-2 font-medium">Type</th>
                              <th className="text-left py-2 font-medium">Promo Code</th>
                              <th className="text-left py-2 font-medium">Amount</th>
                              <th className="text-left py-2 font-medium">Date</th>
                            </tr>
                          </thead>
                          <tbody>
                            {purchasesData.map((purchase) => (
                              <tr key={purchase.id} className="border-b" data-testid={`purchase-row-${purchase.id}`}>
                                <td className="py-2" data-testid={`purchase-email-${purchase.id}`}>
                                  {purchase.email}
                                </td>
                                <td className="py-2" data-testid={`purchase-name-${purchase.id}`}>
                                  {purchase.name || "-"}
                                </td>
                                <td className="py-2" data-testid={`purchase-type-${purchase.id}`}>
                                  <span
                                    className={`text-xs px-2 py-0.5 rounded-full ${
                                      purchase.purchaseType === "paid"
                                        ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                        : "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
                                    }`}
                                  >
                                    {purchase.purchaseType}
                                  </span>
                                </td>
                                <td className="py-2 font-mono" data-testid={`purchase-promo-${purchase.id}`}>
                                  {purchase.promoCode || "-"}
                                </td>
                                <td className="py-2" data-testid={`purchase-amount-${purchase.id}`}>
                                  {purchase.amount ? `$${(purchase.amount / 100).toFixed(2)}` : "-"}
                                </td>
                                <td className="py-2" data-testid={`purchase-date-${purchase.id}`}>
                                  {purchase.createdAt ? new Date(purchase.createdAt).toLocaleDateString() : "-"}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-center py-4">No purchases yet</p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="mt-6">
              <AnalyticsDashboard />
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletePostId} onOpenChange={() => setDeletePostId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the blog post.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletePostId && deletePostMutation.mutate(deletePostId)}
              data-testid="button-confirm-delete"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Training Material Confirmation Dialog */}
      <AlertDialog open={!!deleteMaterialId} onOpenChange={() => setDeleteMaterialId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the training material.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete-material">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteMaterialId && deleteMaterialMutation.mutate(deleteMaterialId)}
              data-testid="button-confirm-delete-material"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Paid User Confirmation Dialog */}
      <AlertDialog open={!!deleteUserId} onOpenChange={() => setDeleteUserId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the paid user account.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete-user">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteUserId && deleteUserMutation.mutate(deleteUserId)}
              data-testid="button-confirm-delete-user"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Promo Code Confirmation Dialog */}
      <AlertDialog open={!!deletePromoId} onOpenChange={() => setDeletePromoId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the promo code.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete-promo">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletePromoId && deletePromoCodeMutation.mutate(deletePromoId)}
              data-testid="button-confirm-delete-promo"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Edit Post Dialog */}
      <Dialog open={!!editingPost} onOpenChange={() => {
        setEditingPost(null);
        setEditUploadedPostImageUrl("");
        setEditImageInputMethod("url");
      }}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Blog Post</DialogTitle>
            <DialogDescription>
              Update the details of your blog post
            </DialogDescription>
          </DialogHeader>
          <Form {...editForm}>
            <form onSubmit={editForm.handleSubmit(onEditSubmit)} className="space-y-6">
              <FormField
                control={editForm.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Enter post title"
                        data-testid="input-edit-title"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={editForm.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-edit-category">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Tech Blog">Tech Blog</SelectItem>
                          <SelectItem value="Personal Blog">Personal Blog</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={editForm.control}
                  name="slug"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Slug</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="post-url-slug"
                          data-testid="input-edit-slug"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={editForm.control}
                name="excerpt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Excerpt</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        placeholder="Brief description of the post"
                        data-testid="input-edit-excerpt"
                        rows={3}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={editForm.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Content</FormLabel>
                    <FormControl>
                      <RichTextEditor
                        key={editingPost?.id}
                        content={field.value || ''}
                        onChange={field.onChange}
                        placeholder="Write your post content here"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={editForm.control}
                name="image"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Blog Post Image</FormLabel>
                    <Tabs value={editImageInputMethod} onValueChange={(v) => setEditImageInputMethod(v as "url" | "upload" | "stock")} className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="url">Image URL</TabsTrigger>
                        <TabsTrigger value="upload">Upload</TabsTrigger>
                        <TabsTrigger value="stock">Stock Photos</TabsTrigger>
                      </TabsList>
                      <TabsContent value="url" className="mt-4">
                        <FormControl>
                          <Input
                            {...field}
                            type="url"
                            placeholder="https://example.com/image.jpg"
                            data-testid="input-edit-image-url"
                          />
                        </FormControl>
                      </TabsContent>
                      <TabsContent value="upload" className="mt-4">
                        <ImageUploader
                          currentImageUrl={editUploadedPostImageUrl || field.value}
                          onUploadComplete={(url) => {
                            setEditUploadedPostImageUrl(url);
                            field.onChange(url);
                          }}
                        />
                      </TabsContent>
                      <TabsContent value="stock" className="mt-4">
                        <StockPhotoSelector
                          selectedUrl={field.value}
                          onSelect={(url) => {
                            field.onChange(url);
                            setEditUploadedPostImageUrl(url);
                          }}
                        />
                      </TabsContent>
                    </Tabs>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={editForm.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="date"
                          data-testid="input-edit-date"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={editForm.control}
                  name="readTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Read Time (minutes)</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="number"
                          min="1"
                          placeholder="5"
                          data-testid="input-edit-readtime"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={editForm.control}
                  name="featured"
                  render={({ field }) => (
                    <FormItem className="flex flex-col justify-end">
                      <div className="flex items-center gap-2 h-9">
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            data-testid="switch-edit-featured"
                          />
                        </FormControl>
                        <FormLabel className="!mt-0">Featured Post</FormLabel>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Tags
                </label>
                <Input
                  value={editTagsInput}
                  onChange={(e) => setEditTagsInput(e.target.value)}
                  placeholder="AI, CX, Contact Centers (comma-separated)"
                  data-testid="input-edit-tags"
                />
                <p className="text-sm text-muted-foreground">Separate tags with commas</p>
              </div>

              <div className="flex gap-2 justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditingPost(null)}
                  data-testid="button-cancel-edit"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={updatePostMutation.isPending}
                  data-testid="button-save-edit"
                >
                  {updatePostMutation.isPending ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Delete Project Confirmation Dialog */}
      <AlertDialog open={!!deleteProjectId} onOpenChange={() => setDeleteProjectId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the project.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete-project">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteProjectId && deleteProjectMutation.mutate(deleteProjectId)}
              data-testid="button-confirm-delete-project"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Edit Project Dialog */}
      <Dialog open={!!editingProject} onOpenChange={() => {
        setEditingProject(null);
        setEditUploadedProjectImageUrl("");
        setEditProjectImageInputMethod("url");
      }}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Project</DialogTitle>
            <DialogDescription>
              Update the details of your project
            </DialogDescription>
          </DialogHeader>
          <Form {...editProjectForm}>
            <form onSubmit={editProjectForm.handleSubmit(onEditProjectSubmit)} className="space-y-6">
              <FormField
                control={editProjectForm.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Enter project title"
                        data-testid="input-edit-project-title"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editProjectForm.control}
                name="slug"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>URL Slug</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="project-url-slug"
                        data-testid="input-edit-project-slug"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editProjectForm.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        placeholder="Brief description of the project"
                        data-testid="input-edit-project-description"
                        rows={3}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editProjectForm.control}
                name="outcome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Outcome</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        placeholder="What was the outcome or result?"
                        data-testid="input-edit-project-outcome"
                        rows={2}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editProjectForm.control}
                name="metric"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Key Metric (optional)</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="e.g., 50% increase in efficiency"
                        data-testid="input-edit-project-metric"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editProjectForm.control}
                name="image"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Image (optional)</FormLabel>
                    <Tabs value={editProjectImageInputMethod} onValueChange={(v) => setEditProjectImageInputMethod(v as "url" | "upload")} className="w-full">
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="url">Image URL</TabsTrigger>
                        <TabsTrigger value="upload">Upload</TabsTrigger>
                      </TabsList>
                      <TabsContent value="url" className="mt-4">
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="https://example.com/image.jpg"
                            data-testid="input-edit-project-image"
                          />
                        </FormControl>
                      </TabsContent>
                      <TabsContent value="upload" className="mt-4">
                        <ImageUploader
                          currentImageUrl={editUploadedProjectImageUrl || field.value}
                          onUploadComplete={(url) => {
                            setEditUploadedProjectImageUrl(url);
                            field.onChange(url);
                          }}
                        />
                      </TabsContent>
                    </Tabs>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Tags
                </label>
                <Input
                  value={editProjectTagsInput}
                  onChange={(e) => setEditProjectTagsInput(e.target.value)}
                  placeholder="AI, CX, Contact Centers (comma-separated)"
                  data-testid="input-edit-project-tags"
                />
                <p className="text-sm text-muted-foreground">Separate tags with commas</p>
              </div>
              <FormField
                control={editProjectForm.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Content</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        placeholder="Detailed project description..."
                        data-testid="input-edit-project-content"
                        rows={8}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex gap-2 justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditingProject(null)}
                  data-testid="button-cancel-edit-project"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={updateProjectMutation.isPending}
                  data-testid="button-save-edit-project"
                >
                  {updateProjectMutation.isPending ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {cropperImage && (
        <ImageCropper
          image={cropperImage}
          open={cropperOpen}
          onClose={() => {
            setCropperOpen(false);
            setCropperImage(null);
          }}
          onCropComplete={handleCroppedImage}
        />
      )}
    </>
  );
}
