import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plus, 
  Search, 
  ArrowLeft, 
  Users, 
  GraduationCap, 
  TrendingUp,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Clock,
  Award,
  Target,
  Activity,
  ChevronRight,
  Upload,
  UserPlus,
  FileSpreadsheet
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";

type ViewType = "batch-list" | "batch-detail" | "member-list" | "member-detail";
type MemberType = "mentor" | "mentee";

interface Batch {
  id: string;
  name: string;
  type: MemberType;
  description: string;
  mentorCount?: number;
  menteeCount?: number;
  completionRate?: number;
  startDate: string;
  endDate: string;
  status: "active" | "completed" | "upcoming";
}

interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  department?: string;
  college?: string;
  batchId: string;
  batchName: string;
  assignedMentees?: number;
  tasksCompleted?: number;
  tasksTotal?: number;
  completionRate?: number;
  performanceScore?: number;
  efficiencyScore?: number;
  onTimeRate?: number;
  velocity?: number;
  deadlineAdherence?: number;
  status: "active" | "inactive";
  joinedDate: string;
}

export default function BatchManagement() {
  const [view, setView] = useState<ViewType>("batch-list");
  const [activeTab, setActiveTab] = useState<MemberType>("mentee");
  const [selectedBatch, setSelectedBatch] = useState<Batch | null>(null);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [isCreateBatchOpen, setIsCreateBatchOpen] = useState(false);
  const [isAssignMembersOpen, setIsAssignMembersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

  //todo: remove mock functionality
  const mockMenteeBatches: Batch[] = [
    { id: '1', name: 'Batch 2024-A', type: 'mentee', description: 'First semester batch', menteeCount: 45, mentorCount: 8, completionRate: 78, startDate: 'Jan 2024', endDate: 'Jun 2024', status: 'active' },
    { id: '2', name: 'Batch 2024-B', type: 'mentee', description: 'Second semester batch', menteeCount: 38, mentorCount: 6, completionRate: 65, startDate: 'Feb 2024', endDate: 'Jul 2024', status: 'active' },
    { id: '3', name: 'Batch 2025-A', type: 'mentee', description: 'New intake batch', menteeCount: 52, mentorCount: 0, completionRate: 0, startDate: 'Mar 2024', endDate: 'Aug 2024', status: 'upcoming' },
  ];

  //todo: remove mock functionality
  const mockMentorBatches: Batch[] = [
    { id: 'm1', name: 'Senior Mentors', type: 'mentor', description: 'Experienced mentors group', mentorCount: 12, completionRate: 92, startDate: 'Jan 2024', endDate: 'Dec 2024', status: 'active' },
    { id: 'm2', name: 'New Mentors', type: 'mentor', description: 'Recently onboarded mentors', mentorCount: 8, completionRate: 67, startDate: 'Feb 2024', endDate: 'Dec 2024', status: 'active' },
  ];

  //todo: remove mock functionality
  const mockMentees: Member[] = [
    { id: '1', name: 'Alice Smith', email: 'alice@example.com', phone: '+1234567890', department: 'Computer Science', college: 'MIT College', batchId: '1', batchName: 'Batch 2024-A', tasksCompleted: 45, tasksTotal: 60, completionRate: 75, performanceScore: 82, efficiencyScore: 78, onTimeRate: 83, velocity: 0.95, deadlineAdherence: 85, status: 'active', joinedDate: 'Jan 2024' },
    { id: '2', name: 'Bob Johnson', email: 'bob@example.com', phone: '+1234567891', department: 'Computer Science', college: 'MIT College', batchId: '1', batchName: 'Batch 2024-A', tasksCompleted: 52, tasksTotal: 60, completionRate: 87, performanceScore: 88, efficiencyScore: 85, onTimeRate: 90, velocity: 1.1, deadlineAdherence: 92, status: 'active', joinedDate: 'Jan 2024' },
    { id: '3', name: 'Carol White', email: 'carol@example.com', phone: '+1234567892', department: 'Electronics', college: 'Stanford University', batchId: '2', batchName: 'Batch 2024-B', tasksCompleted: 38, tasksTotal: 55, completionRate: 69, performanceScore: 72, efficiencyScore: 68, onTimeRate: 71, velocity: 0.85, deadlineAdherence: 73, status: 'active', joinedDate: 'Feb 2024' },
    { id: '4', name: 'David Lee', email: 'david@example.com', phone: '+1234567893', department: 'Mechanical', college: 'Harvard College', batchId: '1', batchName: 'Batch 2024-A', tasksCompleted: 41, tasksTotal: 60, completionRate: 68, performanceScore: 65, efficiencyScore: 62, onTimeRate: 67, velocity: 0.75, deadlineAdherence: 69, status: 'active', joinedDate: 'Jan 2024' },
    { id: '5', name: 'Emma Davis', email: 'emma@example.com', phone: '+1234567894', department: 'Computer Science', college: 'MIT College', batchId: '2', batchName: 'Batch 2024-B', tasksCompleted: 48, tasksTotal: 55, completionRate: 87, performanceScore: 91, efficiencyScore: 89, onTimeRate: 93, deadlineAdherence: 95, velocity: 1.2, status: 'active', joinedDate: 'Feb 2024' },
  ];

  //todo: remove mock functionality
  const mockMentors: Member[] = [
    { id: 'm1', name: 'Dr. Sarah Johnson', email: 'sarah@example.com', phone: '+1234567893', department: 'Computer Science', college: 'MIT College', batchId: 'm1', batchName: 'Senior Mentors', assignedMentees: 15, completionRate: 92, performanceScore: 94, efficiencyScore: 91, onTimeRate: 95, velocity: 1.3, deadlineAdherence: 96, status: 'active', joinedDate: 'Jan 2023' },
    { id: 'm2', name: 'Prof. Michael Brown', email: 'michael@example.com', phone: '+1234567894', department: 'Electronics', college: 'Stanford University', batchId: 'm1', batchName: 'Senior Mentors', assignedMentees: 12, completionRate: 88, performanceScore: 87, efficiencyScore: 84, onTimeRate: 89, velocity: 1.1, deadlineAdherence: 90, status: 'active', joinedDate: 'Jan 2023' },
    { id: 'm3', name: 'Dr. Emily Davis', email: 'emily@example.com', phone: '+1234567895', department: 'Mechanical', college: 'Harvard College', batchId: 'm2', batchName: 'New Mentors', assignedMentees: 8, completionRate: 76, performanceScore: 78, efficiencyScore: 74, onTimeRate: 79, velocity: 0.9, deadlineAdherence: 80, status: 'active', joinedDate: 'Sep 2023' },
  ];

  //todo: remove mock functionality - All available members for assignment
  const mockAvailableMentees = [
    { id: 'new1', name: 'Frank Wilson', email: 'frank@example.com' },
    { id: 'new2', name: 'Grace Martinez', email: 'grace@example.com' },
  ];

  const mockAvailableMentors = [
    { id: 'newm1', name: 'Prof. James Anderson', email: 'james@example.com' },
    { id: 'newm2', name: 'Dr. Lisa Martinez', email: 'lisa@example.com' },
  ];

  const batches = activeTab === "mentee" ? mockMenteeBatches : mockMentorBatches;
  const members = activeTab === "mentee" ? mockMentees : mockMentors;
  const availableMembers = activeTab === "mentee" ? mockAvailableMentees : mockAvailableMentors;

  const filteredBatches = batches.filter(batch => {
    const matchesSearch = batch.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || batch.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredMembers = selectedBatch 
    ? members.filter(member => {
        const matchesBatch = member.batchId === selectedBatch.id;
        const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === "all" || member.status === statusFilter;
        return matchesBatch && matchesSearch && matchesStatus;
      })
    : [];

  const handleBatchClick = (batch: Batch) => {
    setSelectedBatch(batch);
    setView("batch-detail");
  };

  const handleViewMembers = () => {
    setView("member-list");
    setSearchQuery("");
    setStatusFilter("all");
  };

  const handleMemberClick = (member: Member) => {
    setSelectedMember(member);
    setView("member-detail");
  };

  const handleBack = () => {
    if (view === "member-detail") {
      setView("member-list");
      setSelectedMember(null);
    } else if (view === "member-list" || view === "batch-detail") {
      setView("batch-list");
      setSelectedBatch(null);
      setSearchQuery("");
      setStatusFilter("all");
    }
  };

  const toggleMemberSelection = (memberId: string) => {
    setSelectedMembers(prev =>
      prev.includes(memberId)
        ? prev.filter(id => id !== memberId)
        : [...prev, memberId]
    );
  };

  const selectAllMembers = () => {
    if (selectedMembers.length === availableMembers.length) {
      setSelectedMembers([]);
    } else {
      setSelectedMembers(availableMembers.map(m => m.id));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'default';
      case 'completed': return 'secondary';
      case 'upcoming': return 'outline';
      case 'inactive': return 'destructive';
      default: return 'secondary';
    }
  };

  const getPerformanceBadge = (score: number | undefined) => {
    if (!score) return { variant: 'secondary' as const, label: 'N/A' };
    if (score >= 80) return { variant: 'default' as const, label: 'Excellent' };
    if (score >= 60) return { variant: 'secondary' as const, label: 'Good' };
    return { variant: 'outline' as const, label: 'Needs Attention' };
  };

  // Batch List View
  if (view === "batch-list") {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Batch Management</h1>
            <p className="text-muted-foreground mt-1">Manage mentor and mentee batches - View members inside each batch</p>
          </div>
          <Button onClick={() => setIsCreateBatchOpen(true)} data-testid="button-create-batch">
            <Plus className="h-4 w-4 mr-2" />
            Create Batch
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as MemberType)}>
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="mentee" data-testid="tab-mentee-batches">
              Mentee Batches
            </TabsTrigger>
            <TabsTrigger value="mentor" data-testid="tab-mentor-batches">
              Mentor Batches
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-4">
            {/* Filters */}
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-base">Filters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4 flex-wrap">
                  <div className="flex-1 min-w-[200px]">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search batches..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                        data-testid="input-search-batch"
                      />
                    </div>
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[180px]" data-testid="select-status-filter">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="upcoming">Upcoming</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Batch Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBatches.map((batch) => (
                <Card
                  key={batch.id}
                  className="hover-elevate active-elevate-2 cursor-pointer"
                  onClick={() => handleBatchClick(batch)}
                  data-testid={`card-batch-${batch.id}`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg">{batch.name}</CardTitle>
                      <Badge variant={getStatusColor(batch.status)}>
                        {batch.status}
                      </Badge>
                    </div>
                    <CardDescription>{batch.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {activeTab === "mentee" ? (
                      <>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Mentees</span>
                          <span className="font-medium">{batch.menteeCount}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Assigned Mentors</span>
                          <span className="font-medium">{batch.mentorCount}</span>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Mentors</span>
                        <span className="font-medium">{batch.mentorCount}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Completion Rate</span>
                      <span className="font-medium">{batch.completionRate}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-primary rounded-full h-2 transition-all"
                        style={{ width: `${batch.completionRate}%` }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {batch.startDate} - {batch.endDate}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Create Batch Dialog */}
        <Dialog open={isCreateBatchOpen} onOpenChange={setIsCreateBatchOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New {activeTab === "mentee" ? "Mentee" : "Mentor"} Batch</DialogTitle>
              <DialogDescription>Set up a new batch for {activeTab === "mentee" ? "students" : "mentors"}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="batch-name">Batch Name</Label>
                <Input id="batch-name" placeholder="e.g., Batch 2025-A" data-testid="input-batch-name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="batch-description">Description</Label>
                <Textarea id="batch-description" placeholder="Describe the batch" data-testid="input-batch-description" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="start-date">Start Date</Label>
                  <Input id="start-date" type="date" data-testid="input-batch-start-date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end-date">End Date</Label>
                  <Input id="end-date" type="date" data-testid="input-batch-end-date" />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateBatchOpen(false)}>Cancel</Button>
              <Button onClick={() => setIsCreateBatchOpen(false)} data-testid="button-submit-batch">
                Create Batch
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Batch Detail View
  if (view === "batch-detail" && selectedBatch) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleBack} data-testid="button-back">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Batches
          </Button>
        </div>

        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold">{selectedBatch.name}</h1>
              <Badge variant={getStatusColor(selectedBatch.status)}>{selectedBatch.status}</Badge>
            </div>
            <p className="text-muted-foreground mt-1">{selectedBatch.description}</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" onClick={() => setIsAssignMembersOpen(true)} data-testid="button-add-members">
              <Plus className="h-4 w-4 mr-2" />
              Add {activeTab === "mentee" ? "Students" : "Mentors"}
            </Button>
            <Button onClick={handleViewMembers} data-testid="button-view-members">
              <Users className="h-4 w-4 mr-2" />
              View All
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {activeTab === "mentee" ? "Total Mentees" : "Total Mentors"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {activeTab === "mentee" ? selectedBatch.menteeCount : selectedBatch.mentorCount}
              </div>
            </CardContent>
          </Card>
          {activeTab === "mentee" && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Assigned Mentors</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{selectedBatch.mentorCount}</div>
              </CardContent>
            </Card>
          )}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Completion Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{selectedBatch.completionRate}%</div>
              <div className="w-full bg-secondary rounded-full h-2 mt-2">
                <div
                  className="bg-primary rounded-full h-2 transition-all"
                  style={{ width: `${selectedBatch.completionRate}%` }}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Batch Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 text-sm flex-wrap">
              <div>
                <span className="text-muted-foreground">Start Date:</span>
                <span className="ml-2 font-medium">{selectedBatch.startDate}</span>
              </div>
              <div>
                <span className="text-muted-foreground">End Date:</span>
                <span className="ml-2 font-medium">{selectedBatch.endDate}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Student Details Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <CardTitle>{activeTab === "mentee" ? "Student" : "Mentor"} Details</CardTitle>
                <CardDescription className="mt-1">
                  View essential information for all {activeTab === "mentee" ? "students" : "mentors"} in this batch
                </CardDescription>
              </div>
              <Badge variant="outline" className="gap-1">
                <Activity className="h-3 w-3" />
                {filteredMembers.length} Total
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="text-left p-3 font-medium text-sm">Name</th>
                      <th className="text-left p-3 font-medium text-sm">College</th>
                      <th className="text-left p-3 font-medium text-sm">Department</th>
                      {activeTab === "mentor" && (
                        <th className="text-center p-3 font-medium text-sm">Assigned Mentees</th>
                      )}
                      <th className="text-center p-3 font-medium text-sm">Total Tasks</th>
                      <th className="text-center p-3 font-medium text-sm">Completed Tasks</th>
                      <th className="text-center p-3 font-medium text-sm">
                        <div className="flex items-center justify-center gap-1">
                          <Award className="h-3 w-3" />
                          Performance
                        </div>
                      </th>
                      <th className="text-center p-3 font-medium text-sm">Status</th>
                      <th className="p-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMembers.map((member, index) => {
                      const perfBadge = getPerformanceBadge(member.performanceScore);
                      return (
                        <tr
                          key={member.id}
                          className="border-b hover-elevate active-elevate-2 cursor-pointer"
                          onClick={() => handleMemberClick(member)}
                          data-testid={`row-member-${member.id}`}
                        >
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-medium text-sm">
                                {index + 1}
                              </div>
                              <div>
                                <div className="font-medium">{member.name}</div>
                                <div className="text-sm text-muted-foreground">{member.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="p-3 text-sm">{member.college || 'N/A'}</td>
                          <td className="p-3 text-sm">{member.department || 'N/A'}</td>
                          {activeTab === "mentor" && (
                            <td className="p-3 text-center font-medium">{member.assignedMentees || 0}</td>
                          )}
                          <td className="p-3 text-center font-medium">{member.tasksTotal || 0}</td>
                          <td className="p-3 text-center font-medium">{member.tasksCompleted || 0}</td>
                          <td className="p-3 text-center">
                            <div className="flex flex-col items-center gap-1">
                              <span className="font-semibold text-lg">{member.performanceScore || 0}%</span>
                              <Badge variant={perfBadge.variant} className="text-xs">
                                {perfBadge.label}
                              </Badge>
                            </div>
                          </td>
                          <td className="p-3 text-center">
                            <Badge variant={getStatusColor(member.status)}>
                              {member.status}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Assign Members Dialog */}
        <Dialog open={isAssignMembersOpen} onOpenChange={setIsAssignMembersOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add {activeTab === "mentee" ? "Students" : "Mentors"} to {selectedBatch.name}</DialogTitle>
              <DialogDescription>
                Add {activeTab === "mentee" ? "students" : "mentors"} individually or upload in bulk using Excel
              </DialogDescription>
            </DialogHeader>
            <Tabs defaultValue="bulk-upload" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="bulk-upload" data-testid="tab-bulk-upload">
                  <FileSpreadsheet className="h-4 w-4 mr-2" />
                  Bulk Upload (Excel)
                </TabsTrigger>
                <TabsTrigger value="single-add" data-testid="tab-single-add">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add Single
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="bulk-upload" className="space-y-4 pt-4">
                <div className="border-2 border-dashed rounded-lg p-8 text-center space-y-4">
                  <div className="flex justify-center">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Upload className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold">Upload Excel File</h3>
                    <p className="text-sm text-muted-foreground">
                      Upload an Excel file (.xlsx, .xls) containing {activeTab === "mentee" ? "student" : "mentor"} information
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 items-center">
                    <Input
                      type="file"
                      accept=".xlsx,.xls"
                      className="max-w-xs"
                      data-testid="input-excel-file"
                    />
                    <Button variant="outline" size="sm" data-testid="button-download-template">
                      <FileSpreadsheet className="h-4 w-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Required Columns:</h4>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div>• <strong>Name</strong> - Full name of the {activeTab === "mentee" ? "student" : "mentor"}</div>
                    <div>• <strong>Email</strong> - Valid email address (will be used for login)</div>
                    <div>• <strong>Phone</strong> - Contact number</div>
                    <div>• <strong>Department</strong> - Department or specialization</div>
                    <div>• <strong>College</strong> - College or institution name</div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="single-add" className="space-y-4 pt-4">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="member-name">Full Name *</Label>
                      <Input id="member-name" placeholder="Enter name" data-testid="input-member-name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="member-email">Email *</Label>
                      <Input id="member-email" type="email" placeholder="email@example.com" data-testid="input-member-email" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="member-phone">Phone</Label>
                      <Input id="member-phone" placeholder="+1234567890" data-testid="input-member-phone" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="member-department">Department</Label>
                      <Input id="member-department" placeholder="e.g., Computer Science" data-testid="input-member-department" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="member-college">College/Institution</Label>
                    <Input id="member-college" placeholder="e.g., MIT College" data-testid="input-member-college" />
                  </div>
                </div>
                <div className="bg-muted/50 rounded-md p-3 text-sm">
                  <p className="text-muted-foreground">
                    Upon adding, the {activeTab === "mentee" ? "student" : "mentor"} will receive login credentials via email.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
            <DialogFooter>
              <Button variant="outline" onClick={() => {
                setIsAssignMembersOpen(false);
                setSelectedMembers([]);
              }}>
                Cancel
              </Button>
              <Button onClick={() => {
                console.log('Adding members to batch');
                setIsAssignMembersOpen(false);
                setSelectedMembers([]);
              }} data-testid="button-submit-members">
                Add to Batch
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Member List View
  if (view === "member-list" && selectedBatch) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleBack} data-testid="button-back">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Batch Details
          </Button>
        </div>

        <div>
          <h1 className="text-2xl font-semibold">{selectedBatch.name} - {activeTab === "mentee" ? "Mentees" : "Mentors"}</h1>
          <p className="text-muted-foreground mt-1">
            {filteredMembers.length} {activeTab === "mentee" ? "mentees" : "mentors"} in this batch
          </p>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 flex-wrap">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder={`Search ${activeTab === "mentee" ? "mentees" : "mentors"}...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                    data-testid="input-search-member"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]" data-testid="select-member-status">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Member Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((member) => (
            <Card
              key={member.id}
              className="hover-elevate active-elevate-2 cursor-pointer"
              onClick={() => handleMemberClick(member)}
              data-testid={`card-member-${member.id}`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <Badge variant={getStatusColor(member.status)}>
                    {member.status}
                  </Badge>
                </div>
                <CardDescription>{member.department}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span className="truncate">{member.email}</span>
                </div>
                {activeTab === "mentee" ? (
                  <>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Tasks Progress</span>
                      <span className="font-medium">{member.tasksCompleted}/{member.tasksTotal}</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-primary rounded-full h-2 transition-all"
                        style={{ width: `${member.completionRate}%` }}
                      />
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Assigned Mentees</span>
                    <span className="font-medium">{member.assignedMentees}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Member Detail View
  if (view === "member-detail" && selectedMember) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleBack} data-testid="button-back">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to {activeTab === "mentee" ? "Mentees" : "Mentors"}
          </Button>
        </div>

        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold">{selectedMember.name}</h1>
              <Badge variant={getStatusColor(selectedMember.status)}>{selectedMember.status}</Badge>
            </div>
            <p className="text-muted-foreground mt-1">{selectedMember.department}</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" data-testid="button-edit-member">
              Edit Profile
            </Button>
            <Button data-testid="button-send-notification">
              Send Notification
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <div className="font-medium">{selectedMember.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Phone</div>
                  <div className="font-medium">{selectedMember.phone}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Department</div>
                  <div className="font-medium">{selectedMember.department}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Batch Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="text-sm text-muted-foreground">Current Batch</div>
                <div className="font-medium text-lg">{selectedMember.batchName}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Joined Date</div>
                <div className="font-medium">{selectedMember.joinedDate}</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activeTab === "mentee" ? (
            <>
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-muted-foreground" />
                    <CardTitle className="text-sm font-medium text-muted-foreground">Tasks Completed</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{selectedMember.tasksCompleted}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Tasks</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{selectedMember.tasksTotal}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-muted-foreground" />
                    <CardTitle className="text-sm font-medium text-muted-foreground">Completion Rate</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{selectedMember.completionRate}%</div>
                  <div className="w-full bg-secondary rounded-full h-2 mt-2">
                    <div
                      className="bg-primary rounded-full h-2 transition-all"
                      style={{ width: `${selectedMember.completionRate}%` }}
                    />
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <CardTitle className="text-sm font-medium text-muted-foreground">Assigned Mentees</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{selectedMember.assignedMentees}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-muted-foreground" />
                    <CardTitle className="text-sm font-medium text-muted-foreground">Success Rate</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{selectedMember.completionRate}%</div>
                </CardContent>
              </Card>
            </>
          )}
        </div>

        {/* Performance & Efficiency Analysis */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold">Performance & Efficiency Analysis</h2>
            <p className="text-muted-foreground mt-1">Comprehensive metrics and trends</p>
          </div>

          {/* Performance Score Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    <CardTitle>Performance Score</CardTitle>
                  </div>
                  <Badge variant={getPerformanceBadge(selectedMember.performanceScore).variant}>
                    {getPerformanceBadge(selectedMember.performanceScore).label}
                  </Badge>
                </div>
                <CardDescription>Weighted composite of task completion metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold">{selectedMember.performanceScore || 0}</span>
                  <span className="text-muted-foreground">/100</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-3">
                  <div
                    className="bg-primary rounded-full h-3 transition-all"
                    style={{ width: `${selectedMember.performanceScore || 0}%` }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">Completion Rate</div>
                    <div className="text-lg font-semibold">{selectedMember.completionRate || 0}%</div>
                    <div className="text-xs text-muted-foreground">Weight: 40%</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">On-Time Rate</div>
                    <div className="text-lg font-semibold">{selectedMember.onTimeRate || 0}%</div>
                    <div className="text-xs text-muted-foreground">Weight: 30%</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">Velocity</div>
                    <div className="text-lg font-semibold">{selectedMember.velocity?.toFixed(2) || '0.00'}</div>
                    <div className="text-xs text-muted-foreground">Weight: 20%</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">Deadline Adherence</div>
                    <div className="text-lg font-semibold">{selectedMember.deadlineAdherence || 0}%</div>
                    <div className="text-xs text-muted-foreground">Weight: 10%</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    <CardTitle>Efficiency Score</CardTitle>
                  </div>
                  <Badge variant={getPerformanceBadge(selectedMember.efficiencyScore).variant}>
                    {getPerformanceBadge(selectedMember.efficiencyScore).label}
                  </Badge>
                </div>
                <CardDescription>Quality and time management effectiveness</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold">{selectedMember.efficiencyScore || 0}</span>
                  <span className="text-muted-foreground">/100</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-3">
                  <div
                    className="bg-primary rounded-full h-3 transition-all"
                    style={{ width: `${selectedMember.efficiencyScore || 0}%` }}
                  />
                </div>
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">On-Time Delivery</span>
                    <span className="font-semibold">{selectedMember.onTimeRate || 0}%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Resource Efficiency</span>
                    <span className="font-semibold">Estimated vs Actual hours</span>
                  </div>
                  <div className="text-xs text-muted-foreground pt-2">
                    Combines on-time performance with time management to measure overall work quality
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Metrics Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Metrics Breakdown</CardTitle>
              <CardDescription>Individual performance indicators with visual trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Completion Rate */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Completion Rate</span>
                    <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">{selectedMember.completionRate || 0}%</div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2"
                      style={{ width: `${selectedMember.completionRate || 0}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {selectedMember.tasksCompleted || 0} of {selectedMember.tasksTotal || 0} tasks completed
                  </p>
                </div>

                {/* On-Time Rate */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">On-Time Rate</span>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">{selectedMember.onTimeRate || 0}%</div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2"
                      style={{ width: `${selectedMember.onTimeRate || 0}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Tasks finished before or on deadline
                  </p>
                </div>

                {/* Velocity */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Velocity</span>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">{selectedMember.velocity?.toFixed(2) || '0.00'}</div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2"
                      style={{ width: `${Math.min(100, ((selectedMember.velocity || 0) / 1.0) * 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Tasks per day (Target: 1.0)
                  </p>
                </div>

                {/* Status */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Status</span>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="pt-2">
                    <Badge variant={getStatusColor(selectedMember.status)} className="text-base">
                      {selectedMember.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Member since {selectedMember.joinedDate}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Insights */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Insights</CardTitle>
              <CardDescription>AI-powered recommendations and analysis</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {selectedMember.performanceScore && selectedMember.performanceScore >= 80 && (
                  <div className="flex gap-3 p-3 rounded-md bg-primary/10 border border-primary/20">
                    <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium">Excellent Performance</div>
                      <p className="text-sm text-muted-foreground mt-1">
                        This {activeTab === "mentee" ? "mentee" : "mentor"} is performing exceptionally well with a score of {selectedMember.performanceScore}. 
                        Consider recognizing their achievements and using them as a success example.
                      </p>
                    </div>
                  </div>
                )}
                {selectedMember.performanceScore && selectedMember.performanceScore < 60 && (
                  <div className="flex gap-3 p-3 rounded-md bg-muted border">
                    <Target className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium">Needs Support</div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Performance score is below expectations. Consider providing additional support, mentoring, 
                        or reviewing task assignments to help improve performance.
                      </p>
                    </div>
                  </div>
                )}
                {selectedMember.velocity && selectedMember.velocity < 0.5 && (
                  <div className="flex gap-3 p-3 rounded-md bg-muted border">
                    <TrendingUp className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium">Low Velocity</div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Task completion velocity is below the target of 1.0 task/day. Consider reviewing workload distribution 
                        or identifying potential blockers affecting productivity.
                      </p>
                    </div>
                  </div>
                )}
                {selectedMember.onTimeRate && selectedMember.onTimeRate < 70 && (
                  <div className="flex gap-3 p-3 rounded-md bg-muted border">
                    <Clock className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium">Deadline Challenges</div>
                      <p className="text-sm text-muted-foreground mt-1">
                        On-time completion rate needs improvement. Review deadline setting practices and ensure 
                        tasks are appropriately scoped and assigned.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Performance Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Trend Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Trend</CardTitle>
                <CardDescription>30-day performance score history</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={[
                    { day: 'Week 1', score: Math.max(50, (selectedMember.performanceScore || 0) - 15) },
                    { day: 'Week 2', score: Math.max(55, (selectedMember.performanceScore || 0) - 10) },
                    { day: 'Week 3', score: Math.max(60, (selectedMember.performanceScore || 0) - 5) },
                    { day: 'Week 4', score: selectedMember.performanceScore || 0 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="day" className="text-xs" />
                    <YAxis domain={[0, 100]} className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--popover))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '6px'
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      dot={{ fill: 'hsl(var(--primary))' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Efficiency Trend Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Efficiency Trend</CardTitle>
                <CardDescription>30-day efficiency score history</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={[
                    { day: 'Week 1', score: Math.max(50, (selectedMember.efficiencyScore || 0) - 12) },
                    { day: 'Week 2', score: Math.max(55, (selectedMember.efficiencyScore || 0) - 8) },
                    { day: 'Week 3', score: Math.max(60, (selectedMember.efficiencyScore || 0) - 4) },
                    { day: 'Week 4', score: selectedMember.efficiencyScore || 0 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="day" className="text-xs" />
                    <YAxis domain={[0, 100]} className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--popover))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '6px'
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      dot={{ fill: 'hsl(var(--primary))' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Performance Component Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Components</CardTitle>
                <CardDescription>Weighted breakdown (CR 40%, OTR 30%, V 20%, DA 10%)</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={[
                    { component: 'Completion', value: selectedMember.completionRate || 0, weight: '40%' },
                    { component: 'On-Time', value: selectedMember.onTimeRate || 0, weight: '30%' },
                    { component: 'Velocity', value: Math.min(100, ((selectedMember.velocity || 0) / 1.0) * 100), weight: '20%' },
                    { component: 'Deadline', value: selectedMember.deadlineAdherence || 0, weight: '10%' },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="component" className="text-xs" />
                    <YAxis domain={[0, 100]} className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--popover))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '6px'
                      }}
                    />
                    <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Metrics Radar Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Metrics Overview</CardTitle>
                <CardDescription>Comprehensive performance radar</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <RadarChart data={[
                    { metric: 'Completion', value: selectedMember.completionRate || 0 },
                    { metric: 'On-Time', value: selectedMember.onTimeRate || 0 },
                    { metric: 'Velocity', value: Math.min(100, ((selectedMember.velocity || 0) / 1.0) * 100) },
                    { metric: 'Deadline Adherence', value: selectedMember.deadlineAdherence || 0 },
                    { metric: 'Performance', value: selectedMember.performanceScore || 0 },
                    { metric: 'Efficiency', value: selectedMember.efficiencyScore || 0 },
                  ]}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="metric" className="text-xs" />
                    <Radar
                      dataKey="value"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.3}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--popover))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '6px'
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
