import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Calendar, TrendingUp, CheckCircle2, Target } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { OneToOnePairing, Mentor, Task } from "@shared/schema";

// For demo purposes - this should come from auth context
const COLLEGE_ID = 'college-1';
const MENTEE_ID = 'mentee-1';

export default function MenteeMyMentor() {
  // Fetch the mentee's 1-to-1 pairing
  const { data: pairings = [] } = useQuery<OneToOnePairing[]>({
    queryKey: ['/api/colleges', COLLEGE_ID, 'pairings', { menteeId: MENTEE_ID }],
    queryFn: async () => {
      const response = await fetch(`/api/colleges/${COLLEGE_ID}/1-to-1-pairings?menteeId=${MENTEE_ID}`);
      if (!response.ok) {
        throw new Error('Failed to fetch pairings');
      }
      return response.json();
    }
  });

  const activePairing = pairings.find(p => p.status === 'active');

  // Fetch mentor details if pairing exists
  const { data: mentor, isLoading: mentorLoading, isError: mentorError } = useQuery<Mentor>({
    queryKey: ['/api/mentors', activePairing?.mentorId],
    queryFn: async () => {
      const response = await fetch(`/api/mentors/${activePairing?.mentorId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch mentor details');
      }
      return response.json();
    },
    enabled: !!activePairing?.mentorId
  });

  // Fetch tasks for performance metrics
  const { data: tasks = [] } = useQuery<Task[]>({
    queryKey: ['/api/colleges', COLLEGE_ID, 'tasks', { assignedToMenteeId: MENTEE_ID }],
    queryFn: async () => {
      const response = await fetch(`/api/colleges/${COLLEGE_ID}/tasks?assignedToMenteeId=${MENTEE_ID}`);
      if (!response.ok) {
        throw new Error('Failed to fetch tasks');
      }
      return response.json();
    }
  });

  // Calculate performance metrics
  const tasksCompleted = tasks.filter(t => t.status === 'completed').length;
  const oneToOneTasks = tasks.filter(t => t.oneToOnePairingId);
  const oneToOneCompleted = oneToOneTasks.filter(t => t.status === 'completed').length;
  const programTasks = tasks.filter(t => t.programId);
  const programCompleted = programTasks.filter(t => t.status === 'completed').length;
  
  const overall = tasks.length > 0 ? Math.round((tasksCompleted / tasks.length) * 100) : 0;
  const oneToOnePerformance = oneToOneTasks.length > 0 ? Math.round((oneToOneCompleted / oneToOneTasks.length) * 100) : 0;
  const programPerformance = programTasks.length > 0 ? Math.round((programCompleted / programTasks.length) * 100) : 0;

  const getPerformanceBadge = (performance: number) => {
    if (performance >= 80) return { variant: 'default' as const, label: 'Excellent' };
    if (performance >= 70) return { variant: 'secondary' as const, label: 'Good' };
    return { variant: 'outline' as const, label: 'Needs Attention' };
  };

  const overallBadge = getPerformanceBadge(overall);

  const formatDate = (date: Date | string | null) => {
    if (!date) return 'N/A';
    const d = new Date(date);
    return d.toLocaleDateString();
  };

  if (!activePairing || mentorLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">My Mentor</h1>
          <p className="text-muted-foreground mt-1">Your 1-to-1 mentorship details and performance</p>
        </div>
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              {mentorLoading ? 'Loading mentor information...' : 'You are not currently assigned to a mentor'}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!mentor) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">My Mentor</h1>
          <p className="text-muted-foreground mt-1">Your 1-to-1 mentorship details and performance</p>
        </div>
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">Mentor information not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">My Mentor</h1>
        <p className="text-muted-foreground mt-1">Your 1-to-1 mentorship details and performance</p>
      </div>

      {/* Mentor Profile */}
      <Card>
        <CardHeader>
          <CardTitle>Mentor Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-6 flex-wrap">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="text-2xl">
                {mentor.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-4">
              <div>
                <h2 className="text-xl font-semibold" data-testid="text-mentor-name">{mentor.name}</h2>
                <p className="text-sm text-muted-foreground">{mentor.organizationId}</p>
                <Badge variant={mentor.status === 'active' ? 'default' : 'secondary'} className="mt-2">
                  {mentor.status}
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span data-testid="text-mentor-email">{mentor.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{mentor.phone || 'N/A'}</span>
                </div>
                {mentor.specialization && (
                  <div className="flex items-center gap-2 text-sm">
                    <Target className="h-4 w-4 text-muted-foreground" />
                    <span>{mentor.specialization}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Paired since {formatDate(activePairing.startDate)}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Overall Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-2xl font-bold" data-testid="stat-overall-performance">{overall}%</div>
              <Badge variant={overallBadge.variant}>{overallBadge.label}</Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Tasks Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-tasks-completed">
              {tasksCompleted} / {tasks.length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Program Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{programPerformance}%</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">1-to-1 Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{oneToOnePerformance}%</div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3 flex-wrap">
            <Button variant="outline" data-testid="button-schedule-meeting">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Meeting
            </Button>
            <Button variant="outline" data-testid="button-send-message">
              <Mail className="h-4 w-4 mr-2" />
              Send Message
            </Button>
            <Button variant="outline" data-testid="button-view-feedback">
              View Feedback
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
