import { useState } from "react";
import { DataTable, Avatar, AvatarFallback } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CreateTaskModal } from "@/components/CreateTaskModal";
import { Plus, Filter } from "lucide-react";
import { useLocation } from "wouter";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function MentorMenteesPage() {
  const [, setLocation] = useLocation();
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [batchFilter, setBatchFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  //todo: remove mock functionality - 1-to-1 mentorship with filtering for scalability
  const mockMentees = [
    { id: '1', name: 'Alice Smith', batch: 'Batch 2024-A', assigned: 12, todo: 3, inProgress: 4, blocked: 1, review: 2, completed: 2, status: 'active' },
    { id: '2', name: 'Bob Johnson', batch: 'Batch 2024-A', assigned: 8, todo: 2, inProgress: 2, blocked: 0, review: 1, completed: 3, status: 'active' },
    { id: '3', name: 'Carol White', batch: 'Batch 2024-B', assigned: 15, todo: 4, inProgress: 5, blocked: 2, review: 1, completed: 3, status: 'active' },
    { id: '4', name: 'David Brown', batch: 'Batch 2024-A', assigned: 10, todo: 1, inProgress: 3, blocked: 1, review: 2, completed: 3, status: 'active' },
    { id: '5', name: 'Emma Davis', batch: 'Batch 2024-B', assigned: 14, todo: 5, inProgress: 3, blocked: 1, review: 3, completed: 2, status: 'active' },
    { id: '6', name: 'Frank Wilson', batch: 'Batch 2023-A', assigned: 9, todo: 2, inProgress: 2, blocked: 0, review: 2, completed: 3, status: 'active' },
  ];

  const filteredMentees = mockMentees.filter(mentee => {
    const matchesSearch = mentee.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBatch = batchFilter === "all" || mentee.batch === batchFilter;
    const matchesStatus = statusFilter === "all" || mentee.status === statusFilter;
    return matchesSearch && matchesBatch && matchesStatus;
  });

  const batches = Array.from(new Set(mockMentees.map(m => m.batch)));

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
    { key: 'batch', label: 'Batch' },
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
        <div>
          <h1 className="text-2xl font-semibold">My Mentees (1-to-1)</h1>
          <p className="text-muted-foreground mt-1">Manage individual mentee task boards</p>
        </div>
        <Button onClick={() => setIsCreateTaskOpen(true)} data-testid="button-create-task">
          <Plus className="h-4 w-4 mr-2" />
          Assign Task
        </Button>
      </div>

      <div className="flex gap-4 flex-wrap">
        <div className="flex-1 min-w-[200px]">
          <Input
            placeholder="Search mentees by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-mentees"
          />
        </div>
        <Select value={batchFilter} onValueChange={setBatchFilter}>
          <SelectTrigger className="w-[180px]" data-testid="select-batch-filter">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by batch" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Batches</SelectItem>
            {batches.map(batch => (
              <SelectItem key={batch} value={batch}>{batch}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]" data-testid="select-status-filter">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable
        columns={columns}
        data={filteredMentees}
        onRowClick={(row) => setLocation(`/mit/mentor/mentee/${row.id}`)}
        actions={[
          { label: 'View Task Board', onClick: (row) => setLocation(`/mit/mentor/mentee/${row.id}`) },
          { label: 'Assign Task', onClick: (row) => { console.log('Assign task:', row.name); setIsCreateTaskOpen(true); } },
        ]}
      />

      <CreateTaskModal
        open={isCreateTaskOpen}
        onOpenChange={setIsCreateTaskOpen}
        assignees={filteredMentees.map(m => ({ id: m.id, name: m.name }))}
      />
    </div>
  );
}
