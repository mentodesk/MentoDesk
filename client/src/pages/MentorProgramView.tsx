import { useState } from "react";
import { DataTable, Avatar, AvatarFallback } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { CreateTaskModal } from "@/components/CreateTaskModal";
import { Plus, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function MentorProgramView() {
  const [, setLocation] = useLocation();
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const [selectedMentees, setSelectedMentees] = useState<string[]>([]);

  //todo: remove mock functionality
  const mockMentees = [
    { id: '1', name: 'Alice Smith', assigned: 12, todo: 3, inProgress: 4, blocked: 1, review: 2, completed: 2 },
    { id: '2', name: 'Bob Johnson', assigned: 8, todo: 2, inProgress: 2, blocked: 0, review: 1, completed: 3 },
    { id: '3', name: 'Carol White', assigned: 15, todo: 4, inProgress: 5, blocked: 2, review: 1, completed: 3 },
    { id: '4', name: 'David Brown', assigned: 10, todo: 1, inProgress: 3, blocked: 1, review: 2, completed: 3 },
  ];

  const columns = [
    {
      key: 'name',
      label: 'Mentee',
      render: (name: string) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback>{name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <span className="font-medium">{name}</span>
        </div>
      ),
    },
    { key: 'assigned', label: 'Assigned' },
    { key: 'todo', label: 'To Do' },
    { key: 'inProgress', label: 'In Progress' },
    { key: 'blocked', label: 'Blocked' },
    { key: 'review', label: 'Review' },
    { key: 'completed', label: 'Completed' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={() => setLocation('/mit/mentor/programs')}
            data-testid="button-back"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">Web Development Bootcamp</h1>
            <p className="text-muted-foreground mt-1">1-to-1 mentee task management</p>
          </div>
        </div>
        <Button onClick={() => setIsCreateTaskOpen(true)} data-testid="button-create-task">
          <Plus className="h-4 w-4 mr-2" />
          Create Task
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={mockMentees}
        onRowClick={(row) => setLocation(`/mit/mentor/mentee/${row.id}`)}
        actions={[
          { label: 'View Task Board', onClick: (row) => setLocation(`/mit/mentor/mentee/${row.id}`) },
          { label: 'Assign Task', onClick: (row) => { setSelectedMentees([row.id]); setIsCreateTaskOpen(true); } },
        ]}
      />

      <CreateTaskModal
        open={isCreateTaskOpen}
        onOpenChange={setIsCreateTaskOpen}
        assignees={mockMentees.map(m => ({ id: m.id, name: m.name }))}
      />
    </div>
  );
}
