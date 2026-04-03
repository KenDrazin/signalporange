import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { AnnouncementBanner } from "@/components/AnnouncementBanner";
import { ProtectedPage } from "@/components/ProtectedPage";
import { PageViewTracker } from "@/components/PageViewTracker";
import { RoutePrefetcher } from "@/components/RoutePrefetcher";
import { lazy, Suspense } from "react";

// Core pages - loaded immediately
import Home from "@/pages/Home";
import About from "@/pages/About";
import TechBlog from "@/pages/TechBlog";
import PersonalBlog from "@/pages/PersonalBlog";
import Projects from "@/pages/Projects";
import BlogPost from "@/pages/BlogPost";
import ProjectDetail from "@/pages/ProjectDetail";
import Contact from "@/pages/Contact";
import Pricing from "@/pages/Pricing";
import AIGuideLanding from "@/pages/AIGuideLanding";
import NotFound from "@/pages/not-found";

// Lazy-loaded pages - loaded on demand
const Podcast = lazy(() => import("@/pages/Podcast"));
const Subscribe = lazy(() => import("@/pages/Subscribe"));
const Welcome = lazy(() => import("@/pages/Welcome"));
const Billing = lazy(() => import("@/pages/Billing"));
const Terms = lazy(() => import("@/pages/Terms"));
const Privacy = lazy(() => import("@/pages/Privacy"));

// Admin pages - lazy loaded
const Login = lazy(() => import("@/pages/Login"));
const Verify2FA = lazy(() => import("@/pages/Verify2FA"));
const Setup2FA = lazy(() => import("@/pages/Setup2FA"));
const AdminDashboard = lazy(() => import("@/pages/AdminDashboard"));
const AdminAccountSettings = lazy(() => import("@/pages/AdminAccountSettings"));
const AdminForcePasswordChange = lazy(() => import("@/pages/AdminForcePasswordChange"));
const AdminForgotPassword = lazy(() => import("@/pages/AdminForgotPassword"));
const AdminResetPassword = lazy(() => import("@/pages/AdminResetPassword"));
const AdminRecoverUsername = lazy(() => import("@/pages/AdminRecoverUsername"));
const ManageTrainingUsers = lazy(() => import("@/pages/ManageTrainingUsers"));
const ZohoOAuthSetup = lazy(() => import("@/pages/ZohoOAuthSetup"));
const ZohoOAuthCallback = lazy(() => import("@/pages/ZohoOAuthCallback"));

// Training pages - lazy loaded
const PaidLogin = lazy(() => import("@/pages/PaidLogin"));

// AI Literacy pages - lazy loaded
const AILiteracy = lazy(() => import("@/pages/AILiteracy"));
const AILiteracyModule = lazy(() => import("@/pages/AILiteracyModule"));
const AILiteracyComplete = lazy(() => import("@/pages/AILiteracyComplete"));

// CX Book landing page - lazy loaded
const CXBook = lazy(() => import("@/pages/CXBook"));

// AI Productivity product pages - lazy loaded
const AIProductivity = lazy(() => import("@/pages/AIProductivity"));
const AIProductivityFree = lazy(() => import("@/pages/AIProductivityFree"));
const AIProductivityFreeSuccess = lazy(() => import("@/pages/AIProductivityFreeSuccess"));
const AIProductivityCheckout = lazy(() => import("@/pages/AIProductivityCheckout"));
const AIProductivityConfirmation = lazy(() => import("@/pages/AIProductivityConfirmation"));
const PaidForcePasswordChange = lazy(() => import("@/pages/PaidForcePasswordChange"));
const PaidForgotPassword = lazy(() => import("@/pages/PaidForgotPassword"));
const PaidResetPassword = lazy(() => import("@/pages/PaidResetPassword"));
const PaidAccountSettings = lazy(() => import("@/pages/PaidAccountSettings"));
const TrainingMaterials = lazy(() => import("@/pages/TrainingMaterials"));

// Loading fallback component
function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="animate-pulse text-muted-foreground">Loading...</div>
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about">
          <ProtectedPage pageKey="about" pageName="About Me">
            <About />
          </ProtectedPage>
        </Route>
        <Route path="/blog">
          {() => { window.location.replace("/blog/tech"); return null; }}
        </Route>
        <Route path="/blog/tech">
          <ProtectedPage pageKey="tech-blog" pageName="Tech Blog">
            <TechBlog />
          </ProtectedPage>
        </Route>
        <Route path="/blog/personal">
          <ProtectedPage pageKey="personal-blog" pageName="Personal Blog">
            <PersonalBlog />
          </ProtectedPage>
        </Route>
        <Route path="/blog/:category/:slug" component={BlogPost} />
        <Route path="/projects">
          <ProtectedPage pageKey="projects" pageName="Projects">
            <Projects />
          </ProtectedPage>
        </Route>
        <Route path="/projects/:slug" component={ProjectDetail} />
        <Route path="/podcast">
          <ProtectedPage pageKey="podcast" pageName="Podcast">
            <Podcast />
          </ProtectedPage>
        </Route>
        <Route path="/contact">
          <ProtectedPage pageKey="contact" pageName="Contact">
            <Contact />
          </ProtectedPage>
        </Route>
        <Route path="/ai-guide">
          <ProtectedPage pageKey="ai-guide" pageName="AI Learning Guide">
            <AIGuideLanding />
          </ProtectedPage>
        </Route>
        <Route path="/pricing">
          <ProtectedPage pageKey="pricing" pageName="Pricing">
            <Pricing />
          </ProtectedPage>
        </Route>
        <Route path="/cx-book" component={CXBook} />
        <Route path="/ai-literacy" component={AILiteracy} />
        <Route path="/ai-literacy/module/:id" component={AILiteracyModule} />
        <Route path="/ai-literacy/complete" component={AILiteracyComplete} />
        <Route path="/ai-productivity" component={AIProductivity} />
        <Route path="/ai-productivity/free" component={AIProductivityFree} />
        <Route path="/ai-productivity/free/success" component={AIProductivityFreeSuccess} />
        <Route path="/ai-productivity/checkout" component={AIProductivityCheckout} />
        <Route path="/ai-productivity/confirmation" component={AIProductivityConfirmation} />
        <Route path="/subscribe" component={Subscribe} />
        <Route path="/welcome" component={Welcome} />
        <Route path="/billing" component={Billing} />
        <Route path="/terms" component={Terms} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/admin/login" component={Login} />
        <Route path="/admin/force-password-change" component={AdminForcePasswordChange} />
        <Route path="/admin/forgot-password" component={AdminForgotPassword} />
        <Route path="/admin/reset-password/:token" component={AdminResetPassword} />
        <Route path="/admin/recover-username" component={AdminRecoverUsername} />
        <Route path="/admin/verify-2fa" component={Verify2FA} />
        <Route path="/admin/setup-2fa" component={Setup2FA} />
        <Route path="/admin/dashboard" component={AdminDashboard} />
        <Route path="/admin/account-settings" component={AdminAccountSettings} />
        <Route path="/admin/training-users" component={ManageTrainingUsers} />
        <Route path="/training/login" component={PaidLogin} />
        <Route path="/training/force-password-change" component={PaidForcePasswordChange} />
        <Route path="/training/forgot-password" component={PaidForgotPassword} />
        <Route path="/training/reset-password/:token" component={PaidResetPassword} />
        <Route path="/training/account-settings" component={PaidAccountSettings} />
        <Route path="/training" component={TrainingMaterials} />
        <Route path="/admin/zoho-setup" component={ZohoOAuthSetup} />
        <Route path="/admin/zoho-callback" component={ZohoOAuthCallback} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function Layout() {
  const [location] = useLocation();
  const isAdminRoute = location.startsWith("/admin");
  const isTrainingRoute = location.startsWith("/training");

  if (isAdminRoute || isTrainingRoute) {
    return <Router />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <AnnouncementBanner />
      <main className="flex-1">
        <Router />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <PageViewTracker />
          <RoutePrefetcher />
          <Layout />
          <Toaster />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
