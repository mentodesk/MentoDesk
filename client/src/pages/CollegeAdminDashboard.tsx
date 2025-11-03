import { useState } from "react";
import { KPIHeader } from "@/components/dashboard/KPIHeader";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { TrendGraph } from "@/components/dashboard/TrendGraph";
import { RankingTable } from "@/components/dashboard/RankingTable";
import { TaskTable, Task } from "@/components/dashboard/TaskTable";
import { Users, GraduationCap, CheckCircle2, AlertCircle, Clock, FileText, Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation } from "wouter";
import { useTaskModal } from "@/hooks/use-task-modal";

export default function CollegeAdminDashboard() {
  const [, setLocation] = useLocation();
  const { openTask } = useTaskModal();

  //todo: remove mock functionality - Replace with actual API calls
  // Mock data for mentors with their performance (which is average of their mentees)
  const mockMentors = [
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      email: "sarah.j@mit.edu",
      performance: 94, // Average of mentees: 94%
      menteeCount: 4,
      tasksCompleted: 156,
      totalTasks: 166,
    },
    {
      id: "2",
      name: "Prof. Michael Chen",
      email: "m.chen@mit.edu",
      performance: 91, // Average of mentees: 91%
      menteeCount: 4,
      tasksCompleted: 142,
      totalTasks: 156,
    },
    {
      id: "3",
      name: "Dr. Emily Rodriguez",
      email: "emily.r@mit.edu",
      performance: 89, // Average of mentees: 89%
      menteeCount: 4,
      tasksCompleted: 138,
      totalTasks: 155,
    },
    {
      id: "4",
      name: "Prof. David Kumar",
      email: "d.kumar@mit.edu",
      performance: 87, // Average of mentees: 87%
      menteeCount: 4,
      tasksCompleted: 128,
      totalTasks: 147,
    },
    {
      id: "5",
      name: "Dr. Lisa Wang",
      email: "l.wang@mit.edu",
      performance: 85, // Average of mentees: 85%
      menteeCount: 4,
      tasksCompleted: 124,
      totalTasks: 146,
    },
  ];

  // NEW CASCADING FORMULA: College Performance % = Average of All Mentors' Performance
  const collegePerformance = mockMentors.length > 0
    ? Math.round(mockMentors.reduce((sum, mentor) => sum + mentor.performance, 0) / mockMentors.length)
    : 0;
  // Example: (94 + 91 + 89 + 87 + 85) / 5 = 89.2% ≈ 89%

  const mockGlobalStats = {
    totalMentors: mockMentors.length,
    totalMentees: mockMentors.reduce((sum, m) => sum + m.menteeCount, 0),
    totalTasks: mockMentors.reduce((sum, m) => sum + m.totalTasks, 0),
    completedTasks: mockMentors.reduce((sum, m) => sum + m.tasksCompleted, 0),
    blockedTasks: 18,
    pendingTasks: 145,
  };

  // KPI Header Data
  const kpis = [
    {
      title: "Total Mentors",
      value: mockGlobalStats.totalMentors,
      icon: Users,
      color: "text-blue-600 dark:text-blue-400",
      trend: { value: 8, isPositive: true },
    },
    {
      title: "Total Mentees",
      value: mockGlobalStats.totalMentees,
      icon: GraduationCap,
      color: "text-purple-600 dark:text-purple-400",
      trend: { value: 12, isPositive: true },
    },
    {
      title: "Completed Tasks",
      value: mockGlobalStats.completedTasks,
      icon: CheckCircle2,
      color: "text-green-600 dark:text-green-400",
      suffix: ` / ${mockGlobalStats.totalTasks}`,
    },
    {
      title: "College Performance",
      value: collegePerformance,
      icon: FileText,
      color: "text-primary",
      suffix: "%",
      trend: { value: 5, isPositive: true },
    },
  ];

  // Performance Chart Data (Donut Chart)
  const performanceChartData = [
    { name: "Completed", value: mockGlobalStats.completedTasks, color: "hsl(var(--primary))" },
    { name: "Pending", value: mockGlobalStats.pendingTasks, color: "hsl(var(--muted-foreground))" },
    { name: "Blocked", value: mockGlobalStats.blockedTasks, color: "hsl(var(--destructive))" },
  ];

  // Trend Graph Data (Weekly/Monthly completion trends)
  const trendData = {
    weekly: [
      { period: "Week 1", completed: 112, assigned: 145 },
      { period: "Week 2", completed: 118, assigned: 152 },
      { period: "Week 3", completed: 125, assigned: 160 },
      { period: "Week 4", completed: 134, assigned: 168 },
    ],
    monthly: [
      { period: "Jan", completed: 410, assigned: 520 },
      { period: "Feb", completed: 428, assigned: 548 },
      { period: "Mar", completed: 445, assigned: 572 },
      { period: "Apr", completed: 462, assigned: 598 },
      { period: "May", completed: 478, assigned: 625 },
      { period: "Jun", completed: 489, assigned: 652 },
    ],
  };

  // Top Performing Mentors (sorted by performance)
  const topMentors = mockMentors
    .sort((a, b) => b.performance - a.performance)
    .slice(0, 5)
    .map((mentor, index) => ({
      ...mentor,
      rank: index + 1,
    }));

  // Top Performing Mentees
  const topMentees = [
    {
      id: "1",
      name: "Alex Thompson",
      email: "alex.t@student.mit.edu",
      performance: 96,
      tasksCompleted: 48,
      totalTasks: 50,
      rank: 1,
    },
    {
      id: "2",
      name: "Sophia Patel",
      email: "sophia.p@student.mit.edu",
      performance: 93,
      tasksCompleted: 42,
      totalTasks: 45,
      rank: 2,
    },
    {
      id: "3",
      name: "Marcus Johnson",
      email: "marcus.j@student.mit.edu",
      performance: 91,
      tasksCompleted: 41,
      totalTasks: 45,
      rank: 3,
    },
    {
      id: "4",
      name: "Emma Williams",
      email: "emma.w@student.mit.edu",
      performance: 88,
      tasksCompleted: 39,
      totalTasks: 44,
      rank: 4,
    },
    {
      id: "5",
      name: "Oliver Martinez",
      email: "oliver.m@student.mit.edu",
      performance: 86,
      tasksCompleted: 38,
      totalTasks: 44,
      rank: 5,
    },
  ];

  // Task Table Data
  const mockTasks: Task[] = [
    {
      id: "1",
      title: "Complete React Advanced Patterns Module",
      description: "Study and implement compound components, render props, and HOCs",
      status: "in-progress",
      priority: "high",
      assignee: "Alex Thompson",
      mentee: "Alex Thompson",
      mentor: "Dr. Sarah Johnson",
      dueDate: new Date(2025, 0, 30),
    },
    {
      id: "2",
      title: "Submit Portfolio Project for Review",
      description: "Final review of personal portfolio website",
      status: "review",
      priority: "critical",
      assignee: "Sophia Patel",
      mentee: "Sophia Patel",
      mentor: "Prof. Michael Chen",
      dueDate: new Date(2025, 0, 28),
    },
    {
      id: "3",
      title: "Fix API Integration Issues",
      description: "Resolve CORS and authentication problems in backend",
      status: "blocked",
      priority: "critical",
      assignee: "Marcus Johnson",
      mentee: "Marcus Johnson",
      mentor: "Dr. Emily Rodriguez",
      dueDate: new Date(2025, 0, 27),
    },
    {
      id: "4",
      title: "Learn TypeScript Fundamentals",
      description: "Complete TypeScript basics course and build small projects",
      status: "todo",
      priority: "medium",
      assignee: "Emma Williams",
      mentee: "Emma Williams",
      mentor: "Prof. David Kumar",
      dueDate: new Date(2025, 1, 5),
    },
    {
      id: "5",
      title: "Database Design Best Practices",
      description: "Study normalization and indexing strategies",
      status: "completed",
      priority: "medium",
      assignee: "Oliver Martinez",
      mentee: "Oliver Martinez",
      mentor: "Dr. Lisa Wang",
      dueDate: new Date(2025, 0, 20),
    },
    {
      id: "6",
      title: "Implement Authentication System",
      description: "Build JWT-based auth with refresh tokens",
      status: "in-progress",
      priority: "high",
      assignee: "Alex Thompson",
      mentee: "Alex Thompson",
      mentor: "Dr. Sarah Johnson",
      dueDate: new Date(2025, 1, 2),
    },
    {
      id: "7",
      title: "Create Unit Tests",
      description: "Write comprehensive test suite for main components",
      status: "todo",
      priority: "medium",
      assignee: "Sophia Patel",
      mentee: "Sophia Patel",
      mentor: "Prof. Michael Chen",
      dueDate: new Date(2025, 1, 8),
    },
    {
      id: "8",
      title: "Optimize Database Queries",
      description: "Reduce query time and improve performance",
      status: "review",
      priority: "high",
      assignee: "Marcus Johnson",
      mentee: "Marcus Johnson",
      mentor: "Dr. Emily Rodriguez",
      dueDate: new Date(2025, 0, 29),
    },
  ];

  const handleExportData = () => {
    //todo: implement export functionality
    console.log("Exporting admin data...");
    alert("Export functionality will be implemented soon!");
  };

  const handleCreateTask = () => {
    //todo: implement create task modal
    console.log("Opening create task modal...");
    alert("Create Task functionality will be implemented soon!");
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-semibold">College Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Performance: {collegePerformance}% (Average of {mockMentors.length} mentors)
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" onClick={handleExportData} data-testid="button-export-data">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button onClick={() => setLocation('/mit/admin/reports')} variant="outline" data-testid="button-reports">
            <FileText className="h-4 w-4 mr-2" />
            Reports
          </Button>
        </div>
      </div>

      {/* KPI Header */}
      <KPIHeader kpis={kpis} />

      {/* Performance Chart and Trend Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerformanceChart
          title="Task Distribution"
          description="Overview of all tasks across the college"
          type="donut"
          data={performanceChartData}
        />
        <TrendGraph
          title="Completion Trends"
          description="Task completion over time"
          data={trendData}
          defaultPeriod="monthly"
        />
      </div>

      {/* Ranking Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RankingTable
          title="Top Performing Mentors"
          description={`Average mentor performance: ${collegePerformance}%`}
          data={topMentors}
          type="mentor"
        />
        <RankingTable
          title="Top Performing Mentees"
          description="Students with highest task completion rates"
          data={topMentees}
          type="mentee"
        />
      </div>

      {/* Task Table with Create Task Button */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <CardTitle>All Tasks</CardTitle>
              <CardDescription>Manage and track all tasks across the college</CardDescription>
            </div>
            <Button onClick={handleCreateTask} data-testid="button-create-task">
              <Plus className="h-4 w-4 mr-2" />
              Create Task
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <TaskTable
            title=""
            tasks={mockTasks}
            onTaskClick={(taskId: string) => {
              const task = mockTasks.find(t => t.id === taskId);
              if (task) openTask(task.id);
            }}
            showMenteeFilter={true}
            showMentorFilter={true}
          />
        </CardContent>
      </Card>

      {/* System Health Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Blocked Tasks</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockGlobalStats.blockedTasks}</div>
            <p className="text-xs text-muted-foreground mt-1">Require immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
            <Clock className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockGlobalStats.pendingTasks}</div>
            <p className="text-xs text-muted-foreground mt-1">Not yet started</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{collegePerformance}%</div>
            <p className="text-xs text-muted-foreground mt-1">Avg of all mentors</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
