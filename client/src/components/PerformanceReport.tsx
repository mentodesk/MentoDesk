import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download } from "lucide-react";
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from "recharts";

interface PerformanceReportProps {
  role: "superadmin" | "admin" | "mentor" | "mentee";
}

export function PerformanceReport({ role }: PerformanceReportProps) {
  const [timeRange, setTimeRange] = useState<"overall" | "daily" | "weekly" | "monthly" | "yearly">("weekly");
  const [selectedWeek, setSelectedWeek] = useState<string>("week1");
  const [selectedDay, setSelectedDay] = useState<string>("today");
  const [selectedMonth, setSelectedMonth] = useState<string>("jan");
  const [selectedYear, setSelectedYear] = useState<string>("2024");
  const [viewType, setViewType] = useState<"overall" | "individual">("overall");

  //todo: remove mock functionality - Task distribution data for pie chart
  const taskDistribution = [
    { name: 'To Do', value: 45, color: 'hsl(var(--chart-1))' },
    { name: 'In Progress', value: 30, color: 'hsl(var(--chart-2))' },
    { name: 'Review', value: 15, color: 'hsl(var(--chart-3))' },
    { name: 'Completed', value: 85, color: 'hsl(var(--chart-4))' },
    { name: 'Blocked', value: 10, color: 'hsl(var(--chart-5))' },
  ];

  //todo: remove mock functionality - Overall data (day 1 to now - cumulative)
  const overallData = [
    { period: 'Q1 2024', completed: 890, assigned: 1090, efficiency: 82 },
    { period: 'Q2 2024', completed: 970, assigned: 1150, efficiency: 84 },
    { period: 'Q3 2024', completed: 1050, assigned: 1220, efficiency: 86 },
    { period: 'Q4 2024', completed: 1180, assigned: 1340, efficiency: 88 },
  ];

  //todo: remove mock functionality - Daily data with individual days
  const dailyData = {
    today: [
      { hour: '9 AM', completed: 2, assigned: 3, efficiency: 67 },
      { hour: '10 AM', completed: 3, assigned: 4, efficiency: 75 },
      { hour: '11 AM', completed: 4, assigned: 5, efficiency: 80 },
      { hour: '12 PM', completed: 3, assigned: 4, efficiency: 75 },
      { hour: '1 PM', completed: 2, assigned: 3, efficiency: 67 },
      { hour: '2 PM', completed: 5, assigned: 6, efficiency: 83 },
      { hour: '3 PM', completed: 4, assigned: 5, efficiency: 80 },
      { hour: '4 PM', completed: 3, assigned: 4, efficiency: 75 },
    ],
    yesterday: [
      { hour: '9 AM', completed: 3, assigned: 4, efficiency: 75 },
      { hour: '10 AM', completed: 4, assigned: 5, efficiency: 80 },
      { hour: '11 AM', completed: 5, assigned: 6, efficiency: 83 },
      { hour: '12 PM', completed: 4, assigned: 5, efficiency: 80 },
      { hour: '1 PM', completed: 3, assigned: 4, efficiency: 75 },
      { hour: '2 PM', completed: 6, assigned: 7, efficiency: 86 },
      { hour: '3 PM', completed: 5, assigned: 6, efficiency: 83 },
      { hour: '4 PM', completed: 4, assigned: 5, efficiency: 80 },
    ],
  };

  //todo: remove mock functionality - Weekly data with individual weeks
  const weeklyData = {
    week1: [
      { day: 'Mon', completed: 12, assigned: 15, efficiency: 80 },
      { day: 'Tue', completed: 15, assigned: 18, efficiency: 83 },
      { day: 'Wed', completed: 18, assigned: 20, efficiency: 90 },
      { day: 'Thu', completed: 14, assigned: 17, efficiency: 82 },
      { day: 'Fri', completed: 16, assigned: 19, efficiency: 84 },
    ],
    week2: [
      { day: 'Mon', completed: 14, assigned: 16, efficiency: 87 },
      { day: 'Tue', completed: 16, assigned: 19, efficiency: 84 },
      { day: 'Wed', completed: 20, assigned: 22, efficiency: 91 },
      { day: 'Thu', completed: 15, assigned: 18, efficiency: 83 },
      { day: 'Fri', completed: 18, assigned: 20, efficiency: 90 },
    ],
    week3: [
      { day: 'Mon', completed: 11, assigned: 15, efficiency: 73 },
      { day: 'Tue', completed: 13, assigned: 17, efficiency: 76 },
      { day: 'Wed', completed: 15, assigned: 19, efficiency: 79 },
      { day: 'Thu', completed: 12, assigned: 16, efficiency: 75 },
      { day: 'Fri', completed: 14, assigned: 18, efficiency: 78 },
    ],
    week4: [
      { day: 'Mon', completed: 16, assigned: 18, efficiency: 89 },
      { day: 'Tue', completed: 18, assigned: 20, efficiency: 90 },
      { day: 'Wed', completed: 20, assigned: 22, efficiency: 91 },
      { day: 'Thu', completed: 19, assigned: 21, efficiency: 90 },
      { day: 'Fri', completed: 21, assigned: 23, efficiency: 91 },
    ],
  };

  //todo: remove mock functionality - Monthly data with individual months
  const monthlyDataByMonth = {
    jan: [
      { week: 'Week 1', completed: 70, assigned: 88, efficiency: 80 },
      { week: 'Week 2', completed: 75, assigned: 92, efficiency: 82 },
      { week: 'Week 3', completed: 68, assigned: 85, efficiency: 80 },
      { week: 'Week 4', completed: 72, assigned: 90, efficiency: 80 },
    ],
    feb: [
      { week: 'Week 1', completed: 78, assigned: 93, efficiency: 84 },
      { week: 'Week 2', completed: 82, assigned: 98, efficiency: 84 },
      { week: 'Week 3', completed: 80, assigned: 95, efficiency: 84 },
      { week: 'Week 4', completed: 85, assigned: 101, efficiency: 84 },
    ],
    mar: [
      { week: 'Week 1', completed: 72, assigned: 89, efficiency: 81 },
      { week: 'Week 2', completed: 74, assigned: 91, efficiency: 81 },
      { week: 'Week 3', completed: 71, assigned: 88, efficiency: 81 },
      { week: 'Week 4', completed: 76, assigned: 94, efficiency: 81 },
    ],
    apr: [
      { week: 'Week 1', completed: 86, assigned: 99, efficiency: 87 },
      { week: 'Week 2', completed: 90, assigned: 103, efficiency: 87 },
      { week: 'Week 3', completed: 88, assigned: 101, efficiency: 87 },
      { week: 'Week 4', completed: 92, assigned: 106, efficiency: 87 },
    ],
  };

  const monthlyDataOverall = [
    { month: 'Jan', completed: 280, assigned: 350, efficiency: 80 },
    { month: 'Feb', completed: 320, assigned: 380, efficiency: 84 },
    { month: 'Mar', completed: 290, assigned: 360, efficiency: 81 },
    { month: 'Apr', completed: 350, assigned: 400, efficiency: 87 },
  ];

  //todo: remove mock functionality - Yearly data with individual years
  const yearlyDataByYear = {
    '2021': [
      { month: 'Jan', completed: 230, assigned: 285, efficiency: 81 },
      { month: 'Feb', completed: 240, assigned: 295, efficiency: 81 },
      { month: 'Mar', completed: 235, assigned: 290, efficiency: 81 },
      { month: 'Apr', completed: 245, assigned: 305, efficiency: 80 },
      { month: 'May', completed: 250, assigned: 310, efficiency: 81 },
      { month: 'Jun', completed: 240, assigned: 300, efficiency: 80 },
    ],
    '2022': [
      { month: 'Jan', completed: 280, assigned: 330, efficiency: 85 },
      { month: 'Feb', completed: 290, assigned: 340, efficiency: 85 },
      { month: 'Mar', completed: 285, assigned: 335, efficiency: 85 },
      { month: 'Apr', completed: 295, assigned: 345, efficiency: 86 },
      { month: 'May', completed: 300, assigned: 350, efficiency: 86 },
      { month: 'Jun', completed: 290, assigned: 340, efficiency: 85 },
    ],
    '2023': [
      { month: 'Jan', completed: 320, assigned: 370, efficiency: 86 },
      { month: 'Feb', completed: 330, assigned: 380, efficiency: 87 },
      { month: 'Mar', completed: 325, assigned: 375, efficiency: 87 },
      { month: 'Apr', completed: 335, assigned: 385, efficiency: 87 },
      { month: 'May', completed: 340, assigned: 390, efficiency: 87 },
      { month: 'Jun', completed: 330, assigned: 380, efficiency: 87 },
    ],
    '2024': [
      { month: 'Jan', completed: 350, assigned: 400, efficiency: 87 },
      { month: 'Feb', completed: 360, assigned: 412, efficiency: 87 },
      { month: 'Mar', completed: 355, assigned: 407, efficiency: 87 },
      { month: 'Apr', completed: 365, assigned: 418, efficiency: 87 },
      { month: 'May', completed: 370, assigned: 423, efficiency: 88 },
      { month: 'Jun', completed: 360, assigned: 412, efficiency: 87 },
    ],
  };

  const yearlyDataOverall = [
    { year: '2021', completed: 2800, assigned: 3500, efficiency: 80 },
    { year: '2022', completed: 3400, assigned: 4000, efficiency: 85 },
    { year: '2023', completed: 3900, assigned: 4500, efficiency: 87 },
    { year: '2024', completed: 4200, assigned: 4800, efficiency: 87 },
  ];

  const getData = () => {
    switch (timeRange) {
      case "overall":
        return overallData;
      case "daily":
        return dailyData[selectedDay as keyof typeof dailyData];
      case "weekly": 
        return weeklyData[selectedWeek as keyof typeof weeklyData];
      case "monthly": 
        return viewType === "overall" ? monthlyDataOverall : monthlyDataByMonth[selectedMonth as keyof typeof monthlyDataByMonth];
      case "yearly": 
        return viewType === "overall" ? yearlyDataOverall : yearlyDataByYear[selectedYear as keyof typeof yearlyDataByYear];
    }
  };

  const getXAxisKey = () => {
    switch (timeRange) {
      case "overall": return "period";
      case "daily": return "hour";
      case "weekly": return "day";
      case "monthly": return viewType === "overall" ? "month" : "week";
      case "yearly": return viewType === "overall" ? "year" : "month";
    }
  };

  const getTitle = () => {
    switch (role) {
      case "superadmin": return "System-wide Performance Report";
      case "admin": return "College Performance Report";
      case "mentor": return "Mentees Performance Report";
      case "mentee": return "My Performance Report";
    }
  };

  const data = getData();
  const xAxisKey = getXAxisKey();

  const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{getTitle()}</h1>
          <p className="text-muted-foreground mt-1">Comprehensive performance analytics with detailed insights</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Select value={timeRange} onValueChange={(value: any) => setTimeRange(value)}>
            <SelectTrigger className="w-[150px]" data-testid="select-timerange">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="overall">Overall (Day 1 to Now)</SelectItem>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>

          {timeRange === "daily" && (
            <Select value={selectedDay} onValueChange={setSelectedDay}>
              <SelectTrigger className="w-[150px]" data-testid="select-day">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="yesterday">Yesterday</SelectItem>
              </SelectContent>
            </Select>
          )}

          {timeRange === "weekly" && (
            <Select value={selectedWeek} onValueChange={setSelectedWeek}>
              <SelectTrigger className="w-[150px]" data-testid="select-week">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week1">Week 1</SelectItem>
                <SelectItem value="week2">Week 2</SelectItem>
                <SelectItem value="week3">Week 3</SelectItem>
                <SelectItem value="week4">Week 4</SelectItem>
              </SelectContent>
            </Select>
          )}

          {timeRange === "monthly" && (
            <>
              <Select value={viewType} onValueChange={(value: any) => setViewType(value)}>
                <SelectTrigger className="w-[150px]" data-testid="select-view-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="overall">All Months</SelectItem>
                  <SelectItem value="individual">Single Month</SelectItem>
                </SelectContent>
              </Select>
              {viewType === "individual" && (
                <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                  <SelectTrigger className="w-[150px]" data-testid="select-month">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="jan">January</SelectItem>
                    <SelectItem value="feb">February</SelectItem>
                    <SelectItem value="mar">March</SelectItem>
                    <SelectItem value="apr">April</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </>
          )}

          {timeRange === "yearly" && (
            <>
              <Select value={viewType} onValueChange={(value: any) => setViewType(value)}>
                <SelectTrigger className="w-[150px]" data-testid="select-view-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="overall">All Years</SelectItem>
                  <SelectItem value="individual">Single Year</SelectItem>
                </SelectContent>
              </Select>
              {viewType === "individual" && (
                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger className="w-[150px]" data-testid="select-year">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2021">2021</SelectItem>
                    <SelectItem value="2022">2022</SelectItem>
                    <SelectItem value="2023">2023</SelectItem>
                    <SelectItem value="2024">2024</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </>
          )}

          <Button variant="outline" data-testid="button-export-report">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {data.reduce((sum, item) => sum + item.completed, 0)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {timeRange === "overall" ? "All time" :
               timeRange === "daily" ? selectedDay.charAt(0).toUpperCase() + selectedDay.slice(1) :
               timeRange === "weekly" ? `Week ${selectedWeek.replace('week', '')}` : 
               timeRange === "monthly" ? (viewType === "overall" ? "Last 4 months" : selectedMonth.charAt(0).toUpperCase() + selectedMonth.slice(1)) :
               viewType === "overall" ? "Last 4 years" : selectedYear}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Assigned</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {data.reduce((sum, item) => sum + item.assigned, 0)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {timeRange === "overall" ? "All time" :
               timeRange === "daily" ? selectedDay.charAt(0).toUpperCase() + selectedDay.slice(1) :
               timeRange === "weekly" ? `Week ${selectedWeek.replace('week', '')}` : 
               timeRange === "monthly" ? (viewType === "overall" ? "Last 4 months" : selectedMonth.charAt(0).toUpperCase() + selectedMonth.slice(1)) :
               viewType === "overall" ? "Last 4 years" : selectedYear}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Avg Efficiency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(data.reduce((sum, item) => sum + item.efficiency, 0) / data.length)}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Overall performance rate
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pie Chart - Task Distribution for all roles */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Task Distribution</CardTitle>
            <CardDescription>Breakdown of all task types</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={taskDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="hsl(var(--primary))"
                  dataKey="value"
                >
                  {taskDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Bar Chart - Efficiency calculation */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Efficiency Analysis</CardTitle>
            <CardDescription>Completed vs Assigned tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey={xAxisKey} className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Legend />
                <Bar dataKey="completed" fill="hsl(var(--primary))" name="Completed" radius={[4, 4, 0, 0]} />
                <Bar dataKey="assigned" fill="hsl(var(--muted-foreground))" name="Assigned" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Line Chart - Trend analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Performance Trend</CardTitle>
            <CardDescription>Efficiency over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey={xAxisKey} className="text-xs" />
                <YAxis className="text-xs" domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="efficiency" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--primary))' }}
                  name="Efficiency %"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detailed Performance Breakdown</CardTitle>
          <CardDescription>
            {timeRange === "weekly" ? `Week ${selectedWeek.replace('week', '')} daily statistics` : 
             timeRange === "monthly" ? "Monthly performance statistics" : "Yearly performance statistics"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Period</th>
                  <th className="text-right p-2">Assigned</th>
                  <th className="text-right p-2">Completed</th>
                  <th className="text-right p-2">Efficiency</th>
                  <th className="text-right p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr key={index} className="border-b hover-elevate">
                    <td className="p-2 font-medium">{item[xAxisKey as keyof typeof item]}</td>
                    <td className="text-right p-2">{item.assigned}</td>
                    <td className="text-right p-2">{item.completed}</td>
                    <td className="text-right p-2">{item.efficiency}%</td>
                    <td className="text-right p-2">
                      <span className={`text-xs px-2 py-1 rounded-md ${
                        item.efficiency >= 85 ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                        item.efficiency >= 75 ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                        'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                      }`}>
                        {item.efficiency >= 85 ? 'Excellent' : item.efficiency >= 75 ? 'Good' : 'Needs Improvement'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
