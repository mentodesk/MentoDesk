import { AnalyticsChart } from '../AnalyticsChart';

export default function AnalyticsChartExample() {
  const mockData = [
    { month: 'Jan', tasks: 45, completion: 38 },
    { month: 'Feb', tasks: 52, completion: 44 },
    { month: 'Mar', tasks: 61, completion: 55 },
    { month: 'Apr', tasks: 58, completion: 51 },
    { month: 'May', tasks: 67, completion: 62 },
    { month: 'Jun', tasks: 74, completion: 68 },
  ];

  return (
    <div className="p-6 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnalyticsChart
          title="Tasks Created (Monthly)"
          data={mockData}
          dataKey="tasks"
          xAxisKey="month"
          type="bar"
        />
        <AnalyticsChart
          title="Completion Rate Trend"
          data={mockData}
          dataKey="completion"
          xAxisKey="month"
          type="line"
        />
      </div>
    </div>
  );
}
