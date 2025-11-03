import { AppSidebar } from '../AppSidebar';
import { SidebarProvider } from "@/components/ui/sidebar";

export default function AppSidebarExample() {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar 
          role="admin" 
          userName="John Doe" 
          userEmail="john@example.com"
          collegeName="MIT College"
        />
        <div className="flex-1 p-6 bg-background">
          <h1 className="text-2xl font-semibold">Sidebar Preview</h1>
          <p className="text-muted-foreground mt-2">This is how the sidebar appears in the application</p>
        </div>
      </div>
    </SidebarProvider>
  );
}
