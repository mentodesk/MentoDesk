import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, FileText, TrendingUp, Users, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function AdminReports() {
  const [period, setPeriod] = useState<"weekly" | "monthly">("weekly");
  const [selectedMentor, setSelectedMentor] = useState<string>("all");
  const [selectedMentee, setSelectedMentee] = useState<string>("all");

  //todo: remove mock functionality - Replace with API calls
  // Mock mentor reports using cascading formula: Mentor Performance = Average of Mentees
  const mockMentorReports = [
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      email: "sarah.j@mit.edu",
      performance: 89, // Average of all assigned mentees
      mentees: 4,
      tasksAssigned: 85,
      tasksCompleted: 76,
      weeklyTrend: [88, 87, 89, 89],
      monthlyTrend: [86, 87, 88, 89],
    },
    {
      id: "2",
      name: "Prof. Michael Chen",
      email: "m.chen@mit.edu",
      performance: 85,
      mentees: 4,
      tasksAssigned: 80,
      tasksCompleted: 68,
      weeklyTrend: [83, 84, 85, 85],
      monthlyTrend: [82, 83, 84, 85],
    },
    {
      id: "3",
      name: "Dr. Emily Rodriguez",
      email: "emily.r@mit.edu",
      performance: 82,
      mentees: 4,
      tasksAssigned: 78,
      tasksCompleted: 64,
      weeklyTrend: [80, 81, 82, 82],
      monthlyTrend: [79, 80, 81, 82],
    },
  ];

  // Mock student reports using base formula: Mentee Performance = (Completed / Total) × 100
  const mockStudentReports = [
    {
      id: "1",
      name: "Alice Smith",
      email: "alice.s@student.mit.edu",
      mentor: "Dr. Sarah Johnson",
      performance: 90, // 18/20 × 100
      tasksTotal: 20,
      tasksCompleted: 18,
      weeklyTrend: [88, 89, 90, 90],
      monthlyTrend: [85, 87, 89, 90],
    },
    {
      id: "2",
      name: "Bob Johnson",
      email: "bob.j@student.mit.edu",
      mentor: "Dr. Sarah Johnson",
      performance: 88,
      tasksTotal: 20,
      tasksCompleted: 18,
      weeklyTrend: [85, 87, 88, 88],
      monthlyTrend: [84, 85, 87, 88],
    },
    {
      id: "3",
      name: "Carol White",
      email: "carol.w@student.mit.edu",
      mentor: "Prof. Michael Chen",
      performance: 85,
      tasksTotal: 20,
      tasksCompleted: 17,
      weeklyTrend: [83, 84, 85, 85],
      monthlyTrend: [82, 83, 84, 85],
    },
  ];

  const getPerformanceBadge = (performance: number) => {
    if (performance >= 90) return <Badge variant="default" className="bg-green-600">Excellent</Badge>;
    if (performance >= 75) return <Badge variant="default">Good</Badge>;
    if (performance >= 60) return <Badge variant="secondary">Average</Badge>;
    return <Badge variant="destructive">Needs Attention</Badge>;
  };

  const getTrendIndicator = (trend: number[]) => {
    if (trend.length < 2) return null;
    const change = trend[trend.length - 1] - trend[trend.length - 2];
    const isPositive = change > 0;
    const color = isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400";
    return (
      <span className={`text-sm ${color}`}>
        {isPositive ? "↑" : "↓"} {Math.abs(change)}%
      </span>
    );
  };

  const handleExportReport = () => {
    //todo: implement export functionality
    alert("Export functionality will be implemented soon!");
  };

  // Filter reports
  const filteredMentorReports = selectedMentor === "all" 
    ? mockMentorReports 
    : mockMentorReports.filter(m => m.id === selectedMentor);

  const filteredStudentReports = selectedMentee === "all"
    ? mockStudentReports
    : mockStudentReports.filter(s => s.id === selectedMentee);

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Performance Reports</h1>
          <p className="text-muted-foreground mt-1">Weekly and monthly performance analytics for mentors and students</p>
        </div>
        <Button onClick={handleExportReport} variant="outline" data-testid="button-export-reports">
          <Download className="h-4 w-4 mr-2" />
          Export Reports
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Mentors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockMentorReports.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Avg Performance: {Math.round(mockMentorReports.reduce((sum, m) => sum + m.performance, 0) / mockMentorReports.length)}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStudentReports.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Avg Performance: {Math.round(mockStudentReports.reduce((sum, s) => sum + s.performance, 0) / mockStudentReports.length)}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Report Period</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <Select value={period} onValueChange={(value) => setPeriod(value as "weekly" | "monthly")}>
              <SelectTrigger data-testid="select-report-period">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      {/* Reports Tabs */}
      <Tabs defaultValue="mentor" className="space-y-4">
        <TabsList>
          <TabsTrigger value="mentor" data-testid="tab-mentor-reports">
            <Users className="h-4 w-4 mr-2" />
            Mentor Reports
          </TabsTrigger>
          <TabsTrigger value="student" data-testid="tab-student-reports">
            <GraduationCap className="h-4 w-4 mr-2" />
            Student Reports
          </TabsTrigger>
        </TabsList>

        {/* Mentor Reports Tab */}
        <TabsContent value="mentor" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <CardTitle>Mentor Performance Reports</CardTitle>
                  <CardDescription>
                    Performance calculated as average of all assigned mentees
                  </CardDescription>
                </div>
                <Select value={selectedMentor} onValueChange={setSelectedMentor}>
                  <SelectTrigger className="w-[200px]" data-testid="select-mentor-filter">
                    <SelectValue placeholder="Filter by mentor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Mentors</SelectItem>
                    {mockMentorReports.map(mentor => (
                      <SelectItem key={mentor.id} value={mentor.id}>{mentor.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Mentor</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Mentees</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Tasks Assigned</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Completed</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Performance</th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground">Trend</th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredMentorReports.map((mentor) => (
                      <tr key={mentor.id} className="hover-elevate" data-testid={`mentor-report-${mentor.id}`}>
                        <td className="px-4 py-3">
                          <div>
                            <p className="font-medium">{mentor.name}</p>
                            <p className="text-xs text-muted-foreground">{mentor.email}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right font-mono">{mentor.mentees}</td>
                        <td className="px-4 py-3 text-right font-mono">{mentor.tasksAssigned}</td>
                        <td className="px-4 py-3 text-right font-mono text-green-600 dark:text-green-400">
                          {mentor.tasksCompleted}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <p className="text-lg font-bold">{mentor.performance}%</p>
                        </td>
                        <td className="px-4 py-3 text-center">
                          {getTrendIndicator(period === "weekly" ? mentor.weeklyTrend : mentor.monthlyTrend)}
                        </td>
                        <td className="px-4 py-3 text-center">
                          {getPerformanceBadge(mentor.performance)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Student Reports Tab */}
        <TabsContent value="student" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <CardTitle>Student Performance Reports</CardTitle>
                  <CardDescription>
                    Performance calculated as (Completed Tasks / Total Tasks) × 100
                  </CardDescription>
                </div>
                <Select value={selectedMentee} onValueChange={setSelectedMentee}>
                  <SelectTrigger className="w-[200px]" data-testid="select-student-filter">
                    <SelectValue placeholder="Filter by student" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Students</SelectItem>
                    {mockStudentReports.map(student => (
                      <SelectItem key={student.id} value={student.id}>{student.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Student</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Mentor</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Total Tasks</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Completed</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Performance</th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground">Trend</th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredStudentReports.map((student) => (
                      <tr key={student.id} className="hover-elevate" data-testid={`student-report-${student.id}`}>
                        <td className="px-4 py-3">
                          <div>
                            <p className="font-medium">{student.name}</p>
                            <p className="text-xs text-muted-foreground">{student.email}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-sm">{student.mentor}</p>
                        </td>
                        <td className="px-4 py-3 text-right font-mono">{student.tasksTotal}</td>
                        <td className="px-4 py-3 text-right font-mono text-green-600 dark:text-green-400">
                          {student.tasksCompleted}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <p className="text-lg font-bold">{student.performance}%</p>
                        </td>
                        <td className="px-4 py-3 text-center">
                          {getTrendIndicator(period === "weekly" ? student.weeklyTrend : student.monthlyTrend)}
                        </td>
                        <td className="px-4 py-3 text-center">
                          {getPerformanceBadge(student.performance)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
