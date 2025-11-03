import { useState } from "react";
import { KPIHeader } from "@/components/dashboard/KPIHeader";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { TrendGraph } from "@/components/dashboard/TrendGraph";
import { Building2, Users, GraduationCap, TrendingUp, Plus, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";

export default function SuperAdminDashboard() {
  const [, setLocation] = useLocation();

  //todo: remove mock functionality - Replace with API call to /api/reports/colleges
  // Each college's performance is calculated as: (Completed Tasks / Total Tasks) × 100
  const mockColleges = [
    { 
      id: '1', 
      name: 'MIT College', 
      admin: 'Dr. Smith', 
      mentors: 45, 
      mentees: 180, 
      tasksCreated: 635,
      tasksCompleted: 520, 
      completionRate: 82, // College performance: 520/635 × 100 = 82%
      status: 'excellent',
      trend: 'up'
    },
    { 
      id: '2', 
      name: 'Stanford Institute', 
      admin: 'Prof. Johnson', 
      mentors: 38, 
      mentees: 152, 
      tasksCreated: 570,
      tasksCompleted: 445, 
      completionRate: 78, // College performance: 445/570 × 100 = 78%
      status: 'good',
      trend: 'up'
    },
    { 
      id: '3', 
      name: 'Harvard Academy', 
      admin: 'Dr. Williams', 
      mentors: 52, 
      mentees: 208, 
      tasksCreated: 720,
      tasksCompleted: 612, 
      completionRate: 85, // College performance: 612/720 × 100 = 85%
      status: 'excellent',
      trend: 'up'
    },
    { 
      id: '4', 
      name: 'Oxford College', 
      admin: 'Prof. Brown', 
      mentors: 31, 
      mentees: 124, 
      tasksCreated: 458,
      tasksCompleted: 298, 
      completionRate: 65, // College performance: 298/458 × 100 = 65%
      status: 'needs-attention',
      trend: 'down'
    },
  ];

  // Super Admin Global Performance % = Average of All Colleges' Performance
  const globalPerformance = mockColleges.length > 0
    ? Math.round(mockColleges.reduce((sum, college) => sum + college.completionRate, 0) / mockColleges.length)
    : 0;
  // Example: (82 + 78 + 85 + 65) / 4 = 77.5% ≈ 78%

  // System-wide aggregates
  const totalColleges = mockColleges.length;
  const totalMentors = mockColleges.reduce((sum, c) => sum + c.mentors, 0);
  const totalMentees = mockColleges.reduce((sum, c) => sum + c.mentees, 0);
  const totalTasks = mockColleges.reduce((sum, c) => sum + c.tasksCreated, 0);
  const totalCompleted = mockColleges.reduce((sum, c) => sum + c.tasksCompleted, 0);

  // KPI Header Data
  const kpis = [
    {
      title: "Total Colleges",
      value: totalColleges,
      icon: Building2,
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      title: "Global Performance",
      value: globalPerformance,
      icon: TrendingUp,
      color: "text-primary",
      suffix: "%",
      trend: { value: 4, isPositive: true },
    },
    {
      title: "Total Mentors",
      value: totalMentors,
      icon: Users,
      color: "text-purple-600 dark:text-purple-400",
      trend: { value: 8, isPositive: true },
    },
    {
      title: "Total Mentees",
      value: totalMentees,
      icon: GraduationCap,
      color: "text-green-600 dark:text-green-400",
      trend: { value: 12, isPositive: true },
    },
  ];

  // Performance Chart Data - College-wise distribution
  const performanceChartData = mockColleges.map(college => ({
    name: college.name.split(' ')[0], // Short name
    value: college.completionRate,
    color: college.completionRate >= 80 
      ? "hsl(var(--primary))" 
      : college.completionRate >= 70 
        ? "#3b82f6" 
        : "#ef4444"
  }));

  // Trend Graph Data
  const trendData = {
    weekly: [
      { period: "Week 1", completed: 1520, assigned: 2012 },
      { period: "Week 2", completed: 1648, assigned: 2145 },
      { period: "Week 3", completed: 1756, assigned: 2258 },
      { period: "Week 4", completed: 1875, assigned: 2383 },
    ],
    monthly: [
      { period: "Jan", completed: 6200, assigned: 8500 },
      { period: "Feb", completed: 6580, assigned: 8920 },
      { period: "Mar", completed: 6845, assigned: 9240 },
      { period: "Apr", completed: 7120, assigned: 9580 },
      { period: "May", completed: 7450, assigned: 9850 },
      { period: "Jun", completed: 7875, assigned: 10383 },
    ],
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any; label: string }> = {
      'excellent': { variant: 'default', label: 'Excellent' },
      'good': { variant: 'secondary', label: 'Good' },
      'needs-attention': { variant: 'destructive', label: 'Needs Attention' },
    };
    const config = variants[status] || variants['good'];
    return <Badge variant={config.variant as any}>{config.label}</Badge>;
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? '↑' : '↓';
  };

  const handleExportData = () => {
    //todo: implement export functionality
    console.log("Exporting system-wide data...");
    alert("Export functionality will be implemented soon!");
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-semibold">System Dashboard</h1>
          <p className="text-muted-foreground mt-1">System-wide oversight with college-level performance tracking</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" onClick={handleExportData} data-testid="button-export-system-data">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button onClick={() => setLocation('/superadmin/colleges')} data-testid="button-add-college">
            <Plus className="h-4 w-4 mr-2" />
            Add College
          </Button>
        </div>
      </div>

      {/* KPI Header */}
      <KPIHeader kpis={kpis} />

      {/* Performance Chart and Trend Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerformanceChart
          title="College Performance Distribution"
          description={`Average: ${globalPerformance}% across ${totalColleges} colleges`}
          type="bar"
          data={performanceChartData}
        />
        <TrendGraph
          title="System-wide Completion Trends"
          description="Task completion across all colleges"
          data={trendData}
          defaultPeriod="weekly"
        />
      </div>

      {/* College Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle>College Performance Overview</CardTitle>
          <CardDescription>
            Global Performance: {globalPerformance}% (Average of all colleges' completion rates)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">College</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Admin</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Mentors</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Mentees</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Tasks</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Completed</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Performance</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground">Status</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {mockColleges.map((college) => (
                  <tr
                    key={college.id}
                    onClick={() => setLocation(`/superadmin/colleges`)}
                    className="hover-elevate active-elevate-2 cursor-pointer"
                    data-testid={`college-row-${college.id}`}
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium">{college.name}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-muted-foreground">{college.admin}</p>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <p className="font-mono">{college.mentors}</p>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <p className="font-mono">{college.mentees}</p>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <p className="font-mono">{college.tasksCreated}</p>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <p className="font-mono text-green-600 dark:text-green-400">{college.tasksCompleted}</p>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <p className="text-lg font-bold">{college.completionRate}%</p>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {getStatusBadge(college.status)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`text-lg ${college.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {getTrendIcon(college.trend)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-muted/30 border-t-2">
                <tr>
                  <td colSpan={2} className="px-4 py-3 font-semibold">System Totals</td>
                  <td className="px-4 py-3 text-right font-mono font-semibold">{totalMentors}</td>
                  <td className="px-4 py-3 text-right font-mono font-semibold">{totalMentees}</td>
                  <td className="px-4 py-3 text-right font-mono font-semibold">{totalTasks}</td>
                  <td className="px-4 py-3 text-right font-mono font-semibold text-green-600 dark:text-green-400">{totalCompleted}</td>
                  <td className="px-4 py-3 text-right">
                    <p className="text-xl font-bold text-primary">{globalPerformance}%</p>
                    <p className="text-xs text-muted-foreground">Avg</p>
                  </td>
                  <td colSpan={2}></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Performance Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Excellent Performers</CardTitle>
            <CardDescription>Colleges with ≥80% completion</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockColleges
                .filter(c => c.completionRate >= 80)
                .map(college => (
                  <div key={college.id} className="flex items-center justify-between p-2 rounded hover-elevate">
                    <span className="text-sm font-medium">{college.name}</span>
                    <span className="text-sm font-bold text-green-600 dark:text-green-400">{college.completionRate}%</span>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Good Performers</CardTitle>
            <CardDescription>Colleges with 70-79% completion</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockColleges
                .filter(c => c.completionRate >= 70 && c.completionRate < 80)
                .map(college => (
                  <div key={college.id} className="flex items-center justify-between p-2 rounded hover-elevate">
                    <span className="text-sm font-medium">{college.name}</span>
                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{college.completionRate}%</span>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Needs Attention</CardTitle>
            <CardDescription>Colleges with &lt;70% completion</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockColleges
                .filter(c => c.completionRate < 70)
                .map(college => (
                  <div key={college.id} className="flex items-center justify-between p-2 rounded hover-elevate">
                    <span className="text-sm font-medium">{college.name}</span>
                    <span className="text-sm font-bold text-red-600 dark:text-red-400">{college.completionRate}%</span>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
