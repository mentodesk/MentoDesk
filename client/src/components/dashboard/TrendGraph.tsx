import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts";

interface TrendDataPoint {
  period: string;
  completed: number;
  assigned: number;
  completionRate?: number;
}

interface TrendGraphProps {
  title: string;
  description?: string;
  data: {
    daily?: TrendDataPoint[];
    weekly?: TrendDataPoint[];
    monthly?: TrendDataPoint[];
  };
  defaultPeriod?: 'daily' | 'weekly' | 'monthly';
}

export function TrendGraph({ title, description, data, defaultPeriod = 'weekly' }: TrendGraphProps) {
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>(defaultPeriod);

  const currentData = data[period] || [];
  const hasData = currentData.length > 0;

  return (
    <Card data-testid="trend-graph">
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <div>
            <CardTitle>{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
          </div>
          <Tabs value={period} onValueChange={(v) => setPeriod(v as any)}>
            <TabsList data-testid="trend-period-selector">
              {data.daily && <TabsTrigger value="daily" data-testid="trend-tab-daily">Daily</TabsTrigger>}
              {data.weekly && <TabsTrigger value="weekly" data-testid="trend-tab-weekly">Weekly</TabsTrigger>}
              {data.monthly && <TabsTrigger value="monthly" data-testid="trend-tab-monthly">Monthly</TabsTrigger>}
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        {hasData ? (
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={currentData}>
                <defs>
                  <linearGradient id="completedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="assignedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="period" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="completed"
                  name="Completed"
                  stroke="hsl(var(--primary))"
                  fill="url(#completedGradient)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="assigned"
                  name="Assigned"
                  stroke="hsl(var(--muted-foreground))"
                  fill="url(#assignedGradient)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-[300px] flex items-center justify-center text-muted-foreground">
            <p>No data available for {period} view</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
