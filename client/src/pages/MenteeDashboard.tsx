import { useState } from "react";
import { KPIHeader } from "@/components/dashboard/KPIHeader";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { TaskTable, Task } from "@/components/dashboard/TaskTable";
import { FeedbackWidget, FeedbackMessage } from "@/components/dashboard/FeedbackWidget";
import { FileText, CheckCircle2, Clock, AlertCircle, User, TrendingUp, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useLocation } from "wouter";
import { useTaskModal } from "@/hooks/use-task-modal";

export default function MenteeDashboard() {
  const [, setLocation] = useLocation();
  const { openTask } = useTaskModal();

  //todo: remove mock functionality - Replace with actual API calls
  // Mentee Performance % = (Completed Tasks / Total Tasks) × 100
  
  const mockStats = {
    totalTasks: 20,
    completedTasks: 15,
    pendingTasks: 3,
    blockedTasks: 2,
  };

  // Calculate mentee performance using the exact formula
  const menteePerformance = mockStats.totalTasks > 0
    ? Math.round((mockStats.completedTasks / mockStats.totalTasks) * 100)
    : 0;

  // Assigned Mentor
  const assignedMentor = {
    id: "1",
    name: "Dr. Sarah Johnson",
    email: "sarah.j@mit.edu",
    department: "Computer Science",
  };

  // KPI Header Data
  const kpis = [
    {
      title: "Total Tasks",
      value: mockStats.totalTasks,
      icon: FileText,
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      title: "My Performance",
      value: menteePerformance,
      icon: TrendingUp,
      color: "text-primary",
      suffix: "%",
      trend: { value: 5, isPositive: true },
    },
    {
      title: "Completed",
      value: mockStats.completedTasks,
      icon: CheckCircle2,
      color: "text-green-600 dark:text-green-400",
    },
    {
      title: "Blocked",
      value: mockStats.blockedTasks,
      icon: AlertCircle,
      color: "text-destructive",
    },
  ];

  // Performance Chart Data (Donut Chart)
  const performanceChartData = [
    { name: "Completed", value: mockStats.completedTasks, color: "hsl(var(--primary))" },
    { name: "Pending", value: mockStats.pendingTasks, color: "hsl(var(--muted-foreground))" },
    { name: "Blocked", value: mockStats.blockedTasks, color: "hsl(var(--destructive))" },
  ];

  // Task Table Data
  const mockTasks: Task[] = [
    {
      id: "1",
      title: "Complete React Advanced Patterns Module",
      description: "Study and implement compound components, render props, and HOCs",
      status: "in-progress",
      priority: "high",
      dueDate: new Date(2025, 0, 30),
    },
    {
      id: "2",
      title: "Submit Portfolio Project for Review",
      description: "Final review of personal portfolio website",
      status: "review",
      priority: "critical",
      dueDate: new Date(2025, 0, 28),
    },
    {
      id: "3",
      title: "Fix API Integration Issues",
      description: "Resolve CORS and authentication problems in backend",
      status: "blocked",
      priority: "critical",
      dueDate: new Date(2025, 0, 27),
    },
    {
      id: "4",
      title: "Learn TypeScript Fundamentals",
      description: "Complete TypeScript basics course on platform",
      status: "todo",
      priority: "medium",
      dueDate: new Date(2025, 1, 5),
    },
    {
      id: "5",
      title: "Deploy Application to Production",
      description: "Set up CI/CD pipeline and deploy to cloud platform",
      status: "completed",
      priority: "high",
      dueDate: new Date(2025, 0, 25),
    },
    {
      id: "6",
      title: "Write Unit Tests for Components",
      description: "Add comprehensive test coverage for React components",
      status: "completed",
      priority: "medium",
      dueDate: new Date(2025, 0, 22),
    },
    {
      id: "7",
      title: "Learn Git Fundamentals",
      description: "Complete Git basics course and practice branching",
      status: "completed",
      priority: "low",
      dueDate: new Date(2025, 0, 20),
    },
  ];

  // Feedback Widget Data
  const mockMessages: FeedbackMessage[] = [
    {
      id: "1",
      sender: "Dr. Sarah Johnson",
      senderRole: "mentor",
      message: "Great work on your React patterns implementation! Your code is clean and well-structured. Keep it up!",
      timestamp: new Date(2025, 0, 26, 15, 30),
      read: false,
    },
    {
      id: "2",
      sender: "Alice Smith",
      senderRole: "mentee",
      message: "Thank you! I have a question about the API integration task. Can we schedule a meeting?",
      timestamp: new Date(2025, 0, 26, 10, 15),
      read: true,
    },
    {
      id: "3",
      sender: "Dr. Sarah Johnson",
      senderRole: "mentor",
      message: "I've reviewed your portfolio submission. Please address the feedback comments and resubmit.",
      timestamp: new Date(2025, 0, 25, 14, 45),
      read: true,
    },
  ];

  const handleSendMessage = (message: string) => {
    //todo: implement send message functionality
    console.log("Sending message:", message);
  };

  const handleTaskStatusUpdate = (taskId: string, newStatus: string) => {
    //todo: implement task status update
    console.log(`Updating task ${taskId} to status: ${newStatus}`);
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-semibold">My Dashboard</h1>
          <p className="text-muted-foreground mt-1">Track your learning progress and stay on top of tasks</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" onClick={() => setLocation('/mit/mentee/programs')} data-testid="button-view-programs">
            View My Programs
          </Button>
        </div>
      </div>

      {/* KPI Header */}
      <KPIHeader kpis={kpis} />

      {/* Assigned Mentor Card */}
      <Card>
        <CardHeader>
          <CardTitle>My Mentor</CardTitle>
          <CardDescription>Your assigned mentor for guidance and support</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 p-4 rounded-lg hover-elevate active-elevate-2 cursor-pointer"
               onClick={() => alert("View mentor profile")}
               data-testid="mentor-info-card">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-lg">
                {assignedMentor.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-lg font-semibold">{assignedMentor.name}</p>
              <p className="text-sm text-muted-foreground">{assignedMentor.email}</p>
              <p className="text-sm text-muted-foreground">{assignedMentor.department}</p>
            </div>
            <Button variant="outline" data-testid="button-contact-mentor">
              <User className="h-4 w-4 mr-2" />
              Contact Mentor
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Performance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerformanceChart
          title="My Progress"
          description={`${menteePerformance}% of tasks completed`}
          type="donut"
          data={performanceChartData}
          completionPercentage={menteePerformance}
        />
        
        {/* Task Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Task Status Summary</CardTitle>
            <CardDescription>Overview of your current task status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-950/20">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
                <div>
                  <p className="font-medium">Completed</p>
                  <p className="text-xs text-muted-foreground">Tasks finished successfully</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">{mockStats.completedTasks}</p>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20">
              <div className="flex items-center gap-3">
                <Clock className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="font-medium">Pending</p>
                  <p className="text-xs text-muted-foreground">Tasks in progress</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{mockStats.pendingTasks}</p>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-red-50 dark:bg-red-950/20">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
                <div>
                  <p className="font-medium">Blocked</p>
                  <p className="text-xs text-muted-foreground">Tasks needing attention</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">{mockStats.blockedTasks}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Task Table with Filters */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <CardTitle>My Tasks</CardTitle>
              <CardDescription>Manage your assigned tasks - sortable by due date, priority, and status</CardDescription>
            </div>
            <Button onClick={() => alert("Request new task functionality will be implemented soon!")} data-testid="button-request-task">
              <Plus className="h-4 w-4 mr-2" />
              Request Task
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <TaskTable
            title=""
            tasks={mockTasks}
            onTaskClick={(taskId) => openTask(taskId)}
            showMenteeFilter={false}
            showAssigneeFilter={false}
          />
        </CardContent>
      </Card>

      {/* Feedback from Mentor */}
      <FeedbackWidget
        title="Mentor Feedback"
        description="Communication with your mentor"
        currentUserRole="mentee"
        messages={mockMessages}
        onSendMessage={handleSendMessage}
        recipientName={assignedMentor.name}
      />
    </div>
  );
}
