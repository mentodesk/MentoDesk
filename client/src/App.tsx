import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { TaskModalProvider, useTaskModal } from "@/hooks/use-task-modal";
import { TaskDetailModal } from "@/components/TaskDetailModal";
import { NotificationPopover } from "@/components/NotificationPopover";
import LoginPage from "@/pages/LoginPage";
import SuperAdminDashboard from "@/pages/SuperAdminDashboard";
import CollegeAdminDashboard from "@/pages/CollegeAdminDashboard";
import MentorDashboard from "@/pages/MentorDashboard";
import MenteeDashboard from "@/pages/MenteeDashboard";
import ProgramsPage from "@/pages/ProgramsPage";
import MentorsManagement from "@/pages/MentorsManagement";
import MenteesManagement from "@/pages/MenteesManagement";
import SettingsPage from "@/pages/SettingsPage";
import MenteeProfile from "@/pages/MenteeProfile";
import MentorProgramView from "@/pages/MentorProgramView";
import CollegesManagement from "@/pages/CollegesManagement";
import BatchManagement from "@/pages/BatchManagement";
import MentorMenteesPage from "@/pages/MentorMenteesPage";
import AdminReports from "@/pages/AdminReports";
import { PerformanceReport } from "@/components/PerformanceReport";
import TaskDetailPage from "@/pages/TaskDetailPage";
import OneToOneManagement from "@/pages/OneToOneManagement";
import MentorMyTasks from "@/pages/MentorMyTasks";
import MenteeMyTasks from "@/pages/MenteeMyTasks";
import MenteeMyMentor from "@/pages/MenteeMyMentor";
import NotFound from "@/pages/not-found";

function DashboardLayout({ 
  children, 
  role, 
  userName, 
  collegeName 
}: { 
  children: React.ReactNode;
  role: "superadmin" | "admin" | "mentor" | "mentee";
  userName: string;
  collegeName?: string;
}) {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar 
          role={role} 
          userName={userName} 
          userEmail={`${userName.toLowerCase().replace(' ', '.')}@mentodesk.com`}
          collegeName={collegeName}
        />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b bg-background">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Welcome back, {userName.split(' ')[0]}</span>
              <NotificationPopover role={role} collegeName={collegeName} />
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-6">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function Router() {
  return (
    <Switch>
      {/* Super Admin Routes */}
      <Route path="/superadmin/login">
        <LoginPage role="superadmin" />
      </Route>
      <Route path="/superadmin">
        <DashboardLayout role="superadmin" userName="System Admin">
          <SuperAdminDashboard />
        </DashboardLayout>
      </Route>
      <Route path="/superadmin/colleges">
        <DashboardLayout role="superadmin" userName="System Admin">
          <CollegesManagement />
        </DashboardLayout>
      </Route>
      <Route path="/superadmin/reports">
        <DashboardLayout role="superadmin" userName="System Admin">
          <PerformanceReport role="superadmin" />
        </DashboardLayout>
      </Route>
      <Route path="/superadmin/settings">
        <DashboardLayout role="superadmin" userName="System Admin">
          <SettingsPage role="superadmin" />
        </DashboardLayout>
      </Route>

      {/* MIT College Admin Routes */}
      <Route path="/mit/admin/login">
        <LoginPage role="admin" collegeName="MIT" />
      </Route>
      <Route path="/mit/admin">
        <DashboardLayout role="admin" userName="Dr. John Smith" collegeName="MIT">
          <CollegeAdminDashboard />
        </DashboardLayout>
      </Route>
      <Route path="/mit/admin/batches">
        <DashboardLayout role="admin" userName="Dr. John Smith" collegeName="MIT">
          <BatchManagement />
        </DashboardLayout>
      </Route>
      <Route path="/mit/admin/mentors">
        <DashboardLayout role="admin" userName="Dr. John Smith" collegeName="MIT">
          <MentorsManagement />
        </DashboardLayout>
      </Route>
      <Route path="/mit/admin/mentees">
        <DashboardLayout role="admin" userName="Dr. John Smith" collegeName="MIT">
          <MenteesManagement />
        </DashboardLayout>
      </Route>
      <Route path="/mit/admin/programs">
        <DashboardLayout role="admin" userName="Dr. John Smith" collegeName="MIT">
          <ProgramsPage />
        </DashboardLayout>
      </Route>
      <Route path="/mit/admin/one-to-one">
        <DashboardLayout role="admin" userName="Dr. John Smith" collegeName="MIT">
          <OneToOneManagement />
        </DashboardLayout>
      </Route>
      <Route path="/mit/admin/reports">
        <DashboardLayout role="admin" userName="Dr. John Smith" collegeName="MIT">
          <AdminReports />
        </DashboardLayout>
      </Route>
      <Route path="/mit/admin/settings">
        <DashboardLayout role="admin" userName="Dr. John Smith" collegeName="MIT">
          <SettingsPage role="admin" collegeName="MIT" />
        </DashboardLayout>
      </Route>
      <Route path="/mit/admin/task/:id">
        <DashboardLayout role="admin" userName="Dr. John Smith" collegeName="MIT">
          <TaskDetailPage />
        </DashboardLayout>
      </Route>

      {/* MIT Mentor Routes */}
      <Route path="/mit/mentor/login">
        <LoginPage role="mentor" collegeName="MIT" />
      </Route>
      <Route path="/mit/mentor">
        <DashboardLayout role="mentor" userName="Prof. Sarah Johnson" collegeName="MIT">
          <MentorDashboard />
        </DashboardLayout>
      </Route>
      <Route path="/mit/mentor/my-tasks">
        <DashboardLayout role="mentor" userName="Prof. Sarah Johnson" collegeName="MIT">
          <MentorMyTasks />
        </DashboardLayout>
      </Route>
      <Route path="/mit/mentor/mentees">
        <DashboardLayout role="mentor" userName="Prof. Sarah Johnson" collegeName="MIT">
          <MentorMenteesPage />
        </DashboardLayout>
      </Route>
      <Route path="/mit/mentor/programs">
        <DashboardLayout role="mentor" userName="Prof. Sarah Johnson" collegeName="MIT">
          <ProgramsPage />
        </DashboardLayout>
      </Route>
      <Route path="/mit/mentor/program/:id">
        <DashboardLayout role="mentor" userName="Prof. Sarah Johnson" collegeName="MIT">
          <MentorProgramView />
        </DashboardLayout>
      </Route>
      <Route path="/mit/mentor/mentee/:id">
        {(params) => (
          <DashboardLayout role="mentor" userName="Prof. Sarah Johnson" collegeName="MIT">
            <MenteeProfile menteeId={params.id} isMentorView={true} />
          </DashboardLayout>
        )}
      </Route>
      <Route path="/mit/mentor/reports">
        <DashboardLayout role="mentor" userName="Prof. Sarah Johnson" collegeName="MIT">
          <PerformanceReport role="mentor" />
        </DashboardLayout>
      </Route>
      <Route path="/mit/mentor/settings">
        <DashboardLayout role="mentor" userName="Prof. Sarah Johnson" collegeName="MIT">
          <SettingsPage role="mentor" collegeName="MIT" />
        </DashboardLayout>
      </Route>
      <Route path="/mit/mentor/task/:id">
        <DashboardLayout role="mentor" userName="Prof. Sarah Johnson" collegeName="MIT">
          <TaskDetailPage />
        </DashboardLayout>
      </Route>

      {/* MIT Mentee Routes */}
      <Route path="/mit/mentee/login">
        <LoginPage role="mentee" collegeName="MIT" />
      </Route>
      <Route path="/mit/mentee">
        <DashboardLayout role="mentee" userName="Alice Williams" collegeName="MIT">
          <MenteeDashboard />
        </DashboardLayout>
      </Route>
      <Route path="/mit/mentee/my-tasks">
        <DashboardLayout role="mentee" userName="Alice Williams" collegeName="MIT">
          <MenteeMyTasks />
        </DashboardLayout>
      </Route>
      <Route path="/mit/mentee/my-mentor">
        <DashboardLayout role="mentee" userName="Alice Williams" collegeName="MIT">
          <MenteeMyMentor />
        </DashboardLayout>
      </Route>
      <Route path="/mit/mentee/programs">
        <DashboardLayout role="mentee" userName="Alice Williams" collegeName="MIT">
          <ProgramsPage />
        </DashboardLayout>
      </Route>
      <Route path="/mit/mentee/tasks">
        <DashboardLayout role="mentee" userName="Alice Williams" collegeName="MIT">
          <MenteeProfile menteeId="current" isMentorView={false} />
        </DashboardLayout>
      </Route>
      <Route path="/mit/mentee/reports">
        <DashboardLayout role="mentee" userName="Alice Williams" collegeName="MIT">
          <PerformanceReport role="mentee" />
        </DashboardLayout>
      </Route>
      <Route path="/mit/mentee/settings">
        <DashboardLayout role="mentee" userName="Alice Williams" collegeName="MIT">
          <SettingsPage role="mentee" collegeName="MIT" />
        </DashboardLayout>
      </Route>
      <Route path="/mit/mentee/task/:id">
        <DashboardLayout role="mentee" userName="Alice Williams" collegeName="MIT">
          <TaskDetailPage />
        </DashboardLayout>
      </Route>

      {/* Default landing - redirect to super admin login */}
      <Route path="/">
        <LoginPage role="superadmin" />
      </Route>

      {/* 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function TaskModalWrapper() {
  const { taskId, isOpen, closeTask } = useTaskModal();
  
  return (
    <TaskDetailModal
      taskId={taskId}
      isOpen={isOpen}
      onClose={closeTask}
    />
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <TaskModalProvider>
          <Toaster />
          <Router />
          <TaskModalWrapper />
        </TaskModalProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
