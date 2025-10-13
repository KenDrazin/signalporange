import { useQuery } from "@tanstack/react-query";
import type { PageSetting } from "@shared/schema";
import { ComingSoon } from "./ComingSoon";

interface ProtectedPageProps {
  pageKey: string;
  pageName: string;
  children: React.ReactNode;
}

export function ProtectedPage({ pageKey, pageName, children }: ProtectedPageProps) {
  const { data: pageSettings, isLoading } = useQuery<PageSetting[]>({
    queryKey: ["/api/page-settings"],
  });

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  const setting = pageSettings?.find(s => s.pageKey === pageKey);
  
  // If no setting found or page is disabled, show coming soon
  if (setting && !setting.isEnabled) {
    return <ComingSoon pageName={setting.pageName} message={setting.comingSoonMessage || undefined} />;
  }

  // Page is enabled, render children
  return <>{children}</>;
}
