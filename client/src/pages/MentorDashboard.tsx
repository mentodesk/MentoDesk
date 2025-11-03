import { useState } from "react";
import { KPIHeader } from "@/components/dashboard/KPIHeader";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { TrendGraph } from "@/components/dashboard/TrendGraph";
import { TaskTable, Task } from "@/components/dashboard/TaskTable";
import { FeedbackWidget, FeedbackMessage } from "@/components/dashboard/FeedbackWidget";
import { Users, CheckCircle2, Clock, AlertCircle, Plus, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import { useTaskModal } from "@/hooks/use-task-modal";

export default function MentorDashboard() {
  const [, setLocation] = useLocation();
  const { openTask } = useTaskModal();

  //todo: remove mock functionality - Replace with actual API calls
  // Mentor Performance % = Average of All Assigned Mentees' Performance
  
  // Individual mentee data
  const mockMentees = [
    { id: "1", name: "Alice Smith", completed: 18, total: 20, performance: 90 },
    { id: "2", name: "Bob Johnson", completed: 16, total: 20, performance: 80 },
    { id: "3", name: "Carol White", completed: 14, total: 18, performance: 78 },
    { id: "4", name: "David Brown", completed: 17, total: 22, performance: 77 },
    { id: "5", name: "Emma Davis", completed: 15, total: 20, performance: 75 },
    { id: "6", name: "Frank Wilson", completed: 12, total: 18, performance: 67 },
    { id: "7", name: "Grace Lee", completed: 10, total: 16, performance: 63 },
    { id: "8", name: "Henry Chen", completed: 11, total: 20, performance: 55 },
  ];

  // Calculate mentor performance as average of all mentees' performance
  const averageMenteePerformance = mockMentees.length > 0
    ? Math.round(mockMentees.reduce((sum, m) => sum + m.performance, 0) / mockMentees.length)
    : 0;

  const totalMentees = mockMentees.length;
  const totalTasksAssigned = mockMentees.reduce((sum, m) => sum + m.total, 0);
  const totalCompleted = mockMentees.reduce((sum, m) => sum + m.completed, 0);
  const totalPending = totalTasksAssigned - totalCompleted;
  const blockedTasks = 3;

  // KPI Header Data
  const kpis = [
    {
      title: "Total Mentees",
      value: totalMentees,
      icon: Users,
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      title: "Mentor Performance",
      value: averageMenteePerformance,
      icon: TrendingUp,
      color: "text-primary",
      suffix: "%",
      trend: { value: 3, isPositive: true },
    },
    {
      title: "Completed Tasks",
      value: totalCompleted,
      icon: CheckCircle2,
      color: "text-green-600 dark:text-green-400",
      suffix: ` / ${totalTasksAssigned}`,
    },
    {
      title: "Blocked Tasks",
      value: blockedTasks,
      icon: AlertCircle,
      color: "text-destructive",
    },
  ];

  // Performance Chart Data
  const performanceChartData = [
    { name: "Completed", value: totalCompleted, color: "hsl(var(--primary))" },
    { name: "Pending", value: totalPending, color: "hsl(var(--muted-foreground))" },
    { name: "Blocked", value: blockedTasks, color: "hsl(var(--destructive))" },
  ];

  const completionPercentage = totalTasksAssigned > 0
    ? Math.round((totalCompleted / totalTasksAssigned) * 100)
    : 0;

  // Trend Graph Data
  const trendData = {
    weekly: [
      { period: "Week 1", completed: 8, assigned: 12 },
      { period: "Week 2", completed: 12, assigned: 16 },
      { period: "Week 3", completed: 15, assigned: 20 },
      { period: "Week 4", completed: 18, assigned: 22 },
    ],
  };

  // Task Table Data
  const mockTasks: Task[] = [
    {
      id: "1",
      title: "Complete React Advanced Patterns Module",
      description: "Study and implement compound components, render props, and HOCs",
      status: "in-progress",
      priority: "high",
      mentee: "Alice Smith",
      dueDate: new Date(2025, 0, 30),
    },
    {
      id: "2",
      title: "Submit Portfolio Project for Review",
      description: "Final review of personal portfolio website",
      status: "review",
      priority: "critical",
      mentee: "Bob Johnson",
      dueDate: new Date(2025, 0, 28),
    },
    {
      id: "3",
      title: "Fix API Integration Issues",
      description: "Resolve CORS and authentication problems in backend",
      status: "blocked",
      priority: "critical",
      mentee: "Carol White",
      dueDate: new Date(2025, 0, 27),
    },
    {
      id: "4",
      title: "Learn TypeScript Fundamentals",
      description: "Complete TypeScript basics course on platform",
      status: "todo",
      priority: "medium",
      mentee: "David Brown",
      dueDate: new Date(2025, 1, 5),
    },
    {
      id: "5",
      title: "Deploy Application to Production",
      description: "Set up CI/CD pipeline and deploy to cloud platform",
      status: "completed",
      priority: "high",
      mentee: "Emma Davis",
      dueDate: new Date(2025, 0, 25),
    },
  ];

  // Feedback Widget Data
  const mockMessages: FeedbackMessage[] = [
    {
      id: "1",
      sender: "Alice Smith",
      senderRole: "mentee",
      message: "I've completed the React patterns module. Could you review my implementation?",
      timestamp: new Date(2025, 0, 26, 14, 30),
      read: false,
    },
    {
      id: "2",
      sender: "Dr. Sarah Johnson",
      senderRole: "mentor",
      message: "Great work on the last assignment! Keep it up!",
      timestamp: new Date(2025, 0, 26, 10, 15),
      read: true,
    },
    {
      id: "3",
      sender: "Bob Johnson",
      senderRole: "mentee",
      message: "I'm stuck on the API integration. Can we schedule a call?",
      timestamp: new Date(2025, 0, 25, 16, 45),
      read: false,
    },
  ];

  const handleSendMessage = (message: string) => {
    //todo: implement send message functionality
    console.log("Sending message:", message);
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Mentor Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage assigned mentees and track their progress</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" onClick={() => setLocation('/mit/mentor/mentees')} data-testid="button-view-mentees">
            <Users className="h-4 w-4 mr-2" />
            View My Mentees
          </Button>
          <Button onClick={() => setLocation('/mit/mentor/programs')} data-testid="button-assign-task">
            <Plus className="h-4 w-4 mr-2" />
            Assign Task
          </Button>
        </div>
      </div>

      {/* KPI Header */}
      <KPIHeader kpis={kpis} />

      {/* Performance Chart and Trend Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerformanceChart
          title="Task Distribution"
          description={`${completionPercentage}% completion rate across all mentees`}
          type="donut"
          data={performanceChartData}
          completionPercentage={completionPercentage}
        />
        <TrendGraph
          title="Weekly Progress Trend"
          description="Task completion over the past 4 weeks"
          data={trendData}
          defaultPeriod="weekly"
        />
      </div>

      {/* Individual Mentee Performance Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Individual Mentee Performance</CardTitle>
          <CardDescription>Breakdown of each mentee's task completion rate</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockMentees.map((mentee) => (
              <div
                key={mentee.id}
                className="flex items-center gap-4 p-4 rounded-lg hover-elevate active-elevate-2 cursor-pointer"
                onClick={() => setLocation(`/mit/mentor/mentees/${mentee.id}`)}
                data-testid={`mentee-performance-${mentee.id}`}
              >
                <Avatar className="h-12 w-12">
                  <AvatarFallback>
                    {mentee.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="font-medium">{mentee.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {mentee.completed} / {mentee.total} tasks completed
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-2xl font-bold">{mentee.performance}%</p>
                    <p className="text-xs text-muted-foreground">Performance</p>
                  </div>
                  {mentee.performance >= 80 && <Badge variant="default" className="bg-green-600">Excellent</Badge>}
                  {mentee.performance >= 60 && mentee.performance < 80 && <Badge variant="default">Good</Badge>}
                  {mentee.performance < 60 && <Badge variant="destructive">Needs Attention</Badge>}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Task Management Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <CardTitle>Assigned Tasks</CardTitle>
              <CardDescription>Monitor and manage tasks across all mentees</CardDescription>
            </div>
            <Button onClick={() => alert("Create Task functionality will be implemented soon!")} data-testid="button-create-task">
              <Plus className="h-4 w-4 mr-2" />
              Create Task
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <TaskTable
            title=""
            tasks={mockTasks}
            onTaskClick={(taskId) => openTask(taskId)}
            showMenteeFilter={true}
          />
        </CardContent>
      </Card>

      {/* Feedback Widget */}
      <FeedbackWidget
        title="Mentee Communication"
        description="Direct communication with your mentees"
        currentUserRole="mentor"
        messages={mockMessages}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}
