import { useState } from "react";
import { DataTable, Badge, Avatar, AvatarFallback } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Upload, Filter } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function MenteesManagement() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isBulkUploadOpen, setIsBulkUploadOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [batchFilter, setBatchFilter] = useState<string>("all");
  const [mentorFilter, setMentorFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  //todo: remove mock functionality - Filtering for handling 5000+ mentees
  const mockMentees = [
    { id: '1', name: 'Alice Smith', username: 'asmith', batch: 'Batch 2024-A', mentor: 'Dr. Sarah Johnson', status: 'active' },
    { id: '2', name: 'Bob Johnson', username: 'bjohnson', batch: 'Batch 2024-A', mentor: 'Dr. Sarah Johnson', status: 'active' },
    { id: '3', name: 'Carol White', username: 'cwhite', batch: 'Batch 2024-B', mentor: 'Dr. Emily Davis', status: 'active' },
    { id: '4', name: 'David Brown', username: 'dbrown', batch: 'Batch 2024-A', mentor: 'Prof. Michael Brown', status: 'active' },
  ];

  const filteredMentees = mockMentees.filter(mentee => {
    const matchesSearch = mentee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         mentee.username.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBatch = batchFilter === "all" || mentee.batch === batchFilter;
    const matchesMentor = mentorFilter === "all" || mentee.mentor === mentorFilter;
    const matchesStatus = statusFilter === "all" || mentee.status === statusFilter;
    return matchesSearch && matchesBatch && matchesMentor && matchesStatus;
  });

  const batches = Array.from(new Set(mockMentees.map(m => m.batch)));
  const mentors = Array.from(new Set(mockMentees.map(m => m.mentor)));

  const columns = [
    {
      key: 'name',
      label: 'Name',
      render: (name: string) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback>{name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <span className="font-medium">{name}</span>
        </div>
      ),
    },
    { key: 'username', label: 'Username' },
    { key: 'batch', label: 'Batch' },
    { key: 'mentor', label: 'Assigned Mentor' },
    {
      key: 'status',
      label: 'Status',
      render: (status: string) => (
        <Badge variant={status === 'active' ? 'default' : 'secondary'}>
          {status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Mentees Management</h1>
          <p className="text-muted-foreground mt-1">Create and manage mentee accounts</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" onClick={() => setIsBulkUploadOpen(true)} data-testid="button-bulk-upload">
            <Upload className="h-4 w-4 mr-2" />
            Bulk Upload
          </Button>
          <Button onClick={() => setIsCreateOpen(true)} data-testid="button-create-mentee">
            <Plus className="h-4 w-4 mr-2" />
            Add Mentee
          </Button>
        </div>
      </div>

      <div className="flex gap-4 flex-wrap">
        <div className="flex-1 min-w-[200px]">
          <Input
            placeholder="Search by name or username..."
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
        <Select value={mentorFilter} onValueChange={setMentorFilter}>
          <SelectTrigger className="w-[180px]" data-testid="select-mentor-filter">
            <SelectValue placeholder="Filter by mentor" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Mentors</SelectItem>
            {mentors.map(mentor => (
              <SelectItem key={mentor} value={mentor}>{mentor}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[150px]" data-testid="select-status-filter">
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
        onRowClick={(row) => console.log('Mentee clicked:', row.name)}
        actions={[
          { label: 'Edit', onClick: (row) => console.log('Edit:', row.name) },
          { label: 'Assign Mentor', onClick: (row) => console.log('Assign mentor:', row.name) },
          { label: 'Reset Password', onClick: (row) => console.log('Reset password:', row.name) },
          { label: 'Deactivate', onClick: (row) => console.log('Deactivate:', row.name) },
        ]}
      />

      {/* Create Mentee Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Mentee</DialogTitle>
            <DialogDescription>Create a new mentee account</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Enter mentee name" data-testid="input-mentee-name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input id="username" placeholder="Enter username" data-testid="input-mentee-username" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="Enter password" data-testid="input-mentee-password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="batch">Batch</Label>
              <Select>
                <SelectTrigger id="batch" data-testid="select-batch">
                  <SelectValue placeholder="Select batch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="batch-a">Batch A</SelectItem>
                  <SelectItem value="batch-b">Batch B</SelectItem>
                  <SelectItem value="batch-c">Batch C</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="mentor">Assign Mentor</Label>
              <Select>
                <SelectTrigger id="mentor" data-testid="select-mentor">
                  <SelectValue placeholder="Select mentor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mentor-1">Dr. Sarah Johnson</SelectItem>
                  <SelectItem value="mentor-2">Prof. Michael Brown</SelectItem>
                  <SelectItem value="mentor-3">Dr. Emily Davis</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
            <Button onClick={() => { console.log('Mentee created'); setIsCreateOpen(false); }} data-testid="button-submit-mentee">
              Create Mentee
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Bulk Upload Dialog */}
      <Dialog open={isBulkUploadOpen} onOpenChange={setIsBulkUploadOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Bulk Upload Mentees</DialogTitle>
            <DialogDescription>Upload a CSV file with mentee details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="border-2 border-dashed rounded-lg p-8 text-center hover-elevate cursor-pointer">
              <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">
                Click to upload or drag and drop CSV file
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Format: name, username, password, batch, mentor
              </p>
            </div>
            <Button variant="outline" className="w-full" data-testid="button-download-template">
              Download Template
            </Button>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsBulkUploadOpen(false)}>Cancel</Button>
            <Button onClick={() => { console.log('Bulk upload'); setIsBulkUploadOpen(false); }} data-testid="button-upload">
              Upload
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
