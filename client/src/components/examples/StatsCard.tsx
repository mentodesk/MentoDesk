import { StatsCard } from '../StatsCard';
import { Users, CheckCircle2, AlertCircle, TrendingUp } from 'lucide-react';

export default function StatsCardExample() {
  return (
    <div className="p-6 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Mentors"
          value="142"
          icon={Users}
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Tasks Completed"
          value="1,284"
          icon={CheckCircle2}
          trend={{ value: 8, isPositive: true }}
        />
        <StatsCard
          title="Blocked Tasks"
          value="23"
          icon={AlertCircle}
          onClick={() => console.log('Blocked tasks clicked')}
        />
        <StatsCard
          title="Program Completion"
          value="78%"
          icon={TrendingUp}
          subtitle="Above target"
        />
      </div>
    </div>
  );
}
