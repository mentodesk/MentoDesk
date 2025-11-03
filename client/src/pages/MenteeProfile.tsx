import { useState } from "react";
import { TaskBoard, Task } from "@/components/TaskBoard";
import { StatsCard } from "@/components/StatsCard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, AlertCircle, FileText, ArrowLeft, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CreateTaskModal } from "@/components/CreateTaskModal";
import { useLocation } from "wouter";

interface MenteeProfileProps {
  menteeId: string;
  isMentorView?: boolean;
}

export default function MenteeProfile({ menteeId, isMentorView = false }: MenteeProfileProps) {
  const [, setLocation] = useLocation();
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);

  //todo: remove mock functionality
  const mockMentee = {
    id: menteeId,
    name: 'Alice Smith',
    email: 'alice.smith@example.com',
    batch: 'Batch A',
    mentor: 'Dr. Sarah Johnson',
    joinedDate: 'Jan 2024',
  };

  const mockStats = {
    assigned: 12,
    completed: 7,
    inProgress: 3,
    blocked: 2,
  };

  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Complete React Tutorial',
      description: 'Follow the official React documentation and build a small app',
      priority: 'high',
      deadline: 'Dec 28',
      assignee: { name: mockMentee.name },
      attachments: 2,
    },
    {
      id: '2',
      title: 'Setup Development Environment',
      description: 'Install Node.js, VS Code, and Git',
      priority: 'high',
      deadline: 'Dec 26',
      assignee: { name: mockMentee.name },
    },
    {
      id: '3',
      title: 'Learn TypeScript Basics',
      description: 'Complete TypeScript fundamentals course',
      priority: 'medium',
      deadline: 'Dec 30',
      assignee: { name: mockMentee.name },
    },
  ];

  const mockColumns = [
    { id: 'todo', title: 'To Do', tasks: mockTasks },
    { id: 'inprogress', title: 'In Progress', tasks: [] },
    { id: 'blocked', title: 'Blocked', tasks: [] },
    { id: 'review', title: 'Review', tasks: [] },
    { id: 'completed', title: 'Completed', tasks: [] },
  ];

  return (
    <div className="space-y-6">
      {isMentorView && (
        <Button
          variant="outline"
          onClick={() => setLocation('/mit/mentor')}
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>
      )}
      {!isMentorView && (
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-semibold">My Task Board</h1>
            <p className="text-muted-foreground mt-1">Manage your assigned and personal tasks</p>
          </div>
          <Button onClick={() => setIsCreateTaskOpen(true)} data-testid="button-create-personal-task">
            <Plus className="h-4 w-4 mr-2" />
            Create Personal Task
          </Button>
        </div>
      )}

      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-6 flex-wrap">
            <Avatar className="h-20 w-20">
              <AvatarImage src="" alt={mockMentee.name} />
              <AvatarFallback className="text-xl">
                {mockMentee.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-semibold">{mockMentee.name}</h2>
              <p className="text-muted-foreground mt-1">{mockMentee.email}</p>
              <div className="flex gap-4 mt-4 flex-wrap">
                <div>
                  <p className="text-xs text-muted-foreground">Batch</p>
                  <Badge variant="secondary" className="mt-1">{mockMentee.batch}</Badge>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Mentor</p>
                  <p className="text-sm font-medium mt-1">{mockMentee.mentor}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Joined</p>
                  <p className="text-sm font-medium mt-1">{mockMentee.joinedDate}</p>
                </div>
              </div>
            </div>
            {isMentorView && (
              <Button onClick={() => setIsCreateTaskOpen(true)} data-testid="button-assign-task">
                Assign Task
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Assigned"
          value={mockStats.assigned}
          icon={FileText}
        />
        <StatsCard
          title="Completed"
          value={mockStats.completed}
          icon={CheckCircle2}
        />
        <StatsCard
          title="In Progress"
          value={mockStats.inProgress}
          icon={Clock}
        />
        <StatsCard
          title="Blocked"
          value={mockStats.blocked}
          icon={AlertCircle}
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Task Board</h3>
        <TaskBoard
          columns={mockColumns}
          onTaskClick={(task) => console.log('Task clicked:', task.title)}
          onTaskMove={(taskId, columnId) => console.log('Task moved:', taskId, 'to', columnId)}
        />
      </div>

      <CreateTaskModal
        open={isCreateTaskOpen}
        onOpenChange={setIsCreateTaskOpen}
        assignees={[{ id: mockMentee.id, name: mockMentee.name }]}
      />
    </div>
  );
}
