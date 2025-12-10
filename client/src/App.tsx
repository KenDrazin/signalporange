import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { ProtectedPage } from "@/components/ProtectedPage";
import Home from "@/pages/Home";
import About from "@/pages/About";
import TechBlog from "@/pages/TechBlog";
import PersonalBlog from "@/pages/PersonalBlog";
import Projects from "@/pages/Projects";
import Podcast from "@/pages/Podcast";
import BlogPost from "@/pages/BlogPost";
import ProjectDetail from "@/pages/ProjectDetail";
import Login from "@/pages/Login";
import Verify2FA from "@/pages/Verify2FA";
import Setup2FA from "@/pages/Setup2FA";
import AdminDashboard from "@/pages/AdminDashboard";
import AdminAccountSettings from "@/pages/AdminAccountSettings";
import AdminForcePasswordChange from "@/pages/AdminForcePasswordChange";
import AdminForgotPassword from "@/pages/AdminForgotPassword";
import AdminResetPassword from "@/pages/AdminResetPassword";
import AdminRecoverUsername from "@/pages/AdminRecoverUsername";
import ManageTrainingUsers from "@/pages/ManageTrainingUsers";
import PaidLogin from "@/pages/PaidLogin";
import PaidForcePasswordChange from "@/pages/PaidForcePasswordChange";
import PaidForgotPassword from "@/pages/PaidForgotPassword";
import PaidResetPassword from "@/pages/PaidResetPassword";
import PaidAccountSettings from "@/pages/PaidAccountSettings";
import TrainingMaterials from "@/pages/TrainingMaterials";
import ZohoOAuthSetup from "@/pages/ZohoOAuthSetup";
import ZohoOAuthCallback from "@/pages/ZohoOAuthCallback";
import Contact from "@/pages/Contact";
import Pricing from "@/pages/Pricing";
import Subscribe from "@/pages/Subscribe";
import Welcome from "@/pages/Welcome";
import Billing from "@/pages/Billing";
import Terms from "@/pages/Terms";
import Privacy from "@/pages/Privacy";
import AIGuideLanding from "@/pages/AIGuideLanding";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about">
        <ProtectedPage pageKey="about" pageName="About Me">
          <About />
        </ProtectedPage>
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
      <Route path="/pricing" component={Pricing} />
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
      <ThemeProvider>
        <TooltipProvider>
          <Layout />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
