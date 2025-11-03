import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award } from "lucide-react";

interface RankedPerson {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  performance: number;
  tasksCompleted: number;
  totalTasks: number;
  rank: number;
}

interface RankingTableProps {
  title: string;
  description?: string;
  data: RankedPerson[];
  type: 'mentor' | 'mentee';
}

export function RankingTable({ title, description, data, type }: RankingTableProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-orange-600" />;
      default:
        return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  const getPerformanceBadge = (performance: number) => {
    if (performance >= 90) return <Badge variant="default" className="bg-green-600">Excellent</Badge>;
    if (performance >= 75) return <Badge variant="default">Good</Badge>;
    if (performance >= 60) return <Badge variant="secondary">Average</Badge>;
    return <Badge variant="destructive">Needs Attention</Badge>;
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Card data-testid={`ranking-table-${type}`}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.length > 0 ? (
            data.map((person) => (
              <div
                key={person.id}
                className="flex items-center gap-4 p-3 rounded-lg hover-elevate active-elevate-2"
                data-testid={`rank-item-${person.id}`}
              >
                <div className="flex items-center justify-center w-10">
                  {getRankIcon(person.rank)}
                </div>
                <Avatar className="h-10 w-10">
                  <AvatarImage src={person.avatar} alt={person.name} />
                  <AvatarFallback>{getInitials(person.name)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{person.name}</p>
                  {person.email && (
                    <p className="text-xs text-muted-foreground truncate">{person.email}</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">{person.performance}%</p>
                  <p className="text-xs text-muted-foreground">
                    {person.tasksCompleted}/{person.totalTasks} tasks
                  </p>
                </div>
                <div>
                  {getPerformanceBadge(person.performance)}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p>No {type}s to display</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
