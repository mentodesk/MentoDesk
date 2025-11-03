import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { TaskBoard, Task } from "@/components/TaskBoard";
import { Plus, Users, Calendar, Mail, Phone, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { Progress } from "@/components/ui/progress";
import { useTaskModal } from "@/hooks/use-task-modal";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Program {
  id: string;
  name: string;
  description: string;
  mentors: number;
  mentees: number;
  startDate: string;
  endDate: string;
  progress: number;
}

interface Mentee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  batch: string;
  tasksCompleted: number;
  tasksTotal: number;
  completionRate: number;
  performanceScore: number;
  status: "active" | "inactive";
}

export default function ProgramsPage() {
  const [, setLocation] = useLocation();
  const { openTask } = useTaskModal();
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);
  const [isCreateProgramOpen, setIsCreateProgramOpen] = useState(false);
  const [selectionMode, setSelectionMode] = useState<"single" | "multiple">("multiple");
  const [selectedBatches, setSelectedBatches] = useState<string[]>([]);
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [programView, setProgramView] = useState<"mentees" | "tasks">("mentees");

  //todo: remove mock functionality
  const mockPrograms: Program[] = [
    {
      id: '1',
      name: 'Web Development Bootcamp',
      description: 'Full-stack web development training program',
      mentors: 8,
      mentees: 32,
      startDate: 'Jan 2024',
      endDate: 'Jun 2024',
      progress: 65,
    },
    {
      id: '2',
      name: 'Data Science Sprint',
      description: 'Machine learning and data analysis program',
      mentors: 5,
      mentees: 20,
      startDate: 'Feb 2024',
      endDate: 'May 2024',
      progress: 45,
    },
    {
      id: '3',
      name: 'Mobile App Development',
      description: 'iOS and Android app development',
      mentors: 6,
      mentees: 24,
      startDate: 'Mar 2024',
      endDate: 'Aug 2024',
      progress: 30,
    },
  ];

  //todo: remove mock functionality
  const mockMentees: Mentee[] = [
    { id: '1', name: 'Alice Smith', email: 'alice@example.com', phone: '+1234567890', department: 'Computer Science', batch: 'Batch 2024-A', tasksCompleted: 45, tasksTotal: 60, completionRate: 75, performanceScore: 82, status: 'active' },
    { id: '2', name: 'Bob Johnson', email: 'bob@example.com', phone: '+1234567891', department: 'Computer Science', batch: 'Batch 2024-A', tasksCompleted: 52, tasksTotal: 60, completionRate: 87, performanceScore: 88, status: 'active' },
    { id: '3', name: 'Carol White', email: 'carol@example.com', phone: '+1234567892', department: 'Electronics', batch: 'Batch 2024-B', tasksCompleted: 38, tasksTotal: 55, completionRate: 69, performanceScore: 72, status: 'active' },
    { id: '4', name: 'David Lee', email: 'david@example.com', phone: '+1234567893', department: 'Mechanical', batch: 'Batch 2024-A', tasksCompleted: 41, tasksTotal: 60, completionRate: 68, performanceScore: 65, status: 'active' },
    { id: '5', name: 'Emma Davis', email: 'emma@example.com', phone: '+1234567894', department: 'Computer Science', batch: 'Batch 2024-B', tasksCompleted: 48, tasksTotal: 55, completionRate: 87, performanceScore: 91, status: 'active' },
    { id: '6', name: 'Frank Wilson', email: 'frank@example.com', phone: '+1234567895', department: 'Electronics', batch: 'Batch 2024-A', tasksCompleted: 35, tasksTotal: 60, completionRate: 58, performanceScore: 61, status: 'active' },
  ];

  //todo: remove mock functionality
  const mockBatches = [
    { id: '1', name: 'Batch 2024-A', students: 45 },
    { id: '2', name: 'Batch 2024-B', students: 38 },
    { id: '3', name: 'Batch 2025-A', students: 52 },
  ];

  //todo: remove mock functionality  
  const mockStudents = [
    { id: '1', name: 'Alice Smith', batch: 'Batch 2024-A' },
    { id: '2', name: 'Bob Johnson', batch: 'Batch 2024-A' },
    { id: '3', name: 'Carol White', batch: 'Batch 2024-B' },
    { id: '4', name: 'David Brown', batch: 'Batch 2024-B' },
    { id: '5', name: 'Emma Davis', batch: 'Batch 2025-A' },
  ];

  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Setup development environment',
      description: 'Install Node.js, VS Code, and Git',
      priority: 'high',
      deadline: 'Dec 28',
      assignee: { name: 'Alice Smith' },
    },
    {
      id: '2',
      title: 'Complete React tutorial',
      description: 'Follow the official React documentation',
      priority: 'medium',
      deadline: 'Dec 30',
      assignee: { name: 'Bob Johnson' },
    },
    {
      id: '3',
      title: 'Build portfolio website',
      description: 'Create a personal portfolio using React',
      priority: 'high',
      deadline: 'Jan 5',
      assignee: { name: 'Carol White' },
    },
    {
      id: '4',
      title: 'Learn TypeScript basics',
      description: 'Complete TypeScript fundamentals course',
      priority: 'medium',
      deadline: 'Jan 10',
      assignee: { name: 'David Lee' },
    },
  ];

  const mockColumns = [
    { id: 'todo', title: 'To Do', tasks: [mockTasks[0], mockTasks[3]] },
    { id: 'inprogress', title: 'In Progress', tasks: [mockTasks[1]] },
    { id: 'blocked', title: 'Blocked', tasks: [] },
    { id: 'review', title: 'Review', tasks: [mockTasks[2]] },
    { id: 'completed', title: 'Completed', tasks: [] },
  ];

  const toggleBatchSelection = (batchId: string) => {
    if (selectionMode === "single") {
      setSelectedBatches([batchId]);
    } else {
      setSelectedBatches(prev =>
        prev.includes(batchId)
          ? prev.filter(id => id !== batchId)
          : [...prev, batchId]
      );
    }
  };

  const selectAllBatches = () => {
    if (selectedBatches.length === mockBatches.length) {
      setSelectedBatches([]);
    } else {
      setSelectedBatches(mockBatches.map(b => b.id));
    }
  };

  const toggleStudentSelection = (studentId: string) => {
    setSelectedStudents(prev =>
      prev.includes(studentId)
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  const selectAllStudents = () => {
    if (selectedStudents.length === mockStudents.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(mockStudents.map(s => s.id));
    }
  };

  const getPerformanceBadge = (score: number) => {
    if (score >= 80) return <Badge className="bg-green-500/10 text-green-700 dark:text-green-400" data-testid="badge-excellent">Excellent</Badge>;
    if (score >= 60) return <Badge className="bg-blue-500/10 text-blue-700 dark:text-blue-400" data-testid="badge-good">Good</Badge>;
    return <Badge className="bg-orange-500/10 text-orange-700 dark:text-orange-400" data-testid="badge-needs-attention">Needs Attention</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Programs</h1>
          <p className="text-muted-foreground mt-1">Manage your mentorship programs</p>
        </div>
        <Button onClick={() => setIsCreateProgramOpen(true)} data-testid="button-create-program">
          <Plus className="h-4 w-4 mr-2" />
          Create Program
        </Button>
      </div>

      {!selectedProgram ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockPrograms.map((program) => (
            <Card 
              key={program.id} 
              className="hover-elevate active-elevate-2 cursor-pointer"
              onClick={() => {
                setSelectedProgram(program.id);
                setProgramView("mentees");
              }}
              data-testid={`card-program-${program.id}`}
            >
              <CardHeader>
                <CardTitle className="text-lg">{program.name}</CardTitle>
                <p className="text-sm text-muted-foreground mt-2">{program.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{program.mentors} mentors, {program.mentees} mentees</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{program.startDate} - {program.endDate}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{program.progress}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div 
                      className="bg-primary rounded-full h-2 transition-all"
                      style={{ width: `${program.progress}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4 flex-wrap">
            <Button 
              variant="outline" 
              onClick={() => {
                setSelectedProgram(null);
                setProgramView("mentees");
              }} 
              data-testid="button-back"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Programs
            </Button>
            <div className="flex-1">
              <h2 className="text-xl font-semibold">
                {mockPrograms.find(p => p.id === selectedProgram)?.name}
              </h2>
              <p className="text-sm text-muted-foreground">
                {mockPrograms.find(p => p.id === selectedProgram)?.description}
              </p>
            </div>
          </div>

          <Tabs value={programView} onValueChange={(v) => setProgramView(v as "mentees" | "tasks")}>
            <TabsList>
              <TabsTrigger value="mentees" data-testid="tab-mentees">
                <Users className="h-4 w-4 mr-2" />
                Mentees
              </TabsTrigger>
              <TabsTrigger value="tasks" data-testid="tab-tasks">
                Task Board
              </TabsTrigger>
            </TabsList>

            <TabsContent value="mentees" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Program Mentees</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    List of all mentees enrolled in this program
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Mentee</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Department</TableHead>
                          <TableHead>Batch</TableHead>
                          <TableHead>Tasks</TableHead>
                          <TableHead>Completion</TableHead>
                          <TableHead>Performance</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockMentees.map((mentee) => (
                          <TableRow key={mentee.id} data-testid={`row-mentee-${mentee.id}`}>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                  <AvatarFallback>
                                    {mentee.name.split(' ').map(n => n[0]).join('')}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="font-medium" data-testid={`text-name-${mentee.id}`}>{mentee.name}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1 text-sm">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <Mail className="h-3 w-3" />
                                  <span data-testid={`text-email-${mentee.id}`}>{mentee.email}</span>
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <Phone className="h-3 w-3" />
                                  <span data-testid={`text-phone-${mentee.id}`}>{mentee.phone}</span>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell data-testid={`text-department-${mentee.id}`}>{mentee.department}</TableCell>
                            <TableCell data-testid={`text-batch-${mentee.id}`}>{mentee.batch}</TableCell>
                            <TableCell>
                              <span className="text-sm" data-testid={`text-tasks-${mentee.id}`}>
                                {mentee.tasksCompleted} / {mentee.tasksTotal}
                              </span>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="flex items-center justify-between text-sm">
                                  <span data-testid={`text-completion-${mentee.id}`}>{mentee.completionRate}%</span>
                                </div>
                                <Progress value={mentee.completionRate} className="h-1.5" />
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="text-sm font-medium" data-testid={`text-performance-${mentee.id}`}>
                                  {mentee.performanceScore}
                                </div>
                                {getPerformanceBadge(mentee.performanceScore)}
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge 
                                variant={mentee.status === 'active' ? 'default' : 'secondary'}
                                data-testid={`badge-status-${mentee.id}`}
                              >
                                {mentee.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tasks" className="space-y-4">
              <TaskBoard 
                columns={mockColumns}
                onTaskClick={(task) => openTask(task.id)}
              />
            </TabsContent>
          </Tabs>
        </div>
      )}

      {/* Create Program Dialog */}
      <Dialog open={isCreateProgramOpen} onOpenChange={setIsCreateProgramOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Program</DialogTitle>
            <DialogDescription>
              Set up a new mentorship program and select participants from batches or individual students
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="program-name">Program Name</Label>
              <Input id="program-name" placeholder="e.g., Web Development Bootcamp" data-testid="input-program-name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="program-description">Description</Label>
              <Textarea 
                id="program-description" 
                placeholder="Describe the program objectives and goals" 
                data-testid="input-program-description"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="start-date">Start Date</Label>
                <Input id="start-date" type="date" data-testid="input-start-date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="end-date">End Date</Label>
                <Input id="end-date" type="date" data-testid="input-end-date" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Select Participants</Label>
              <Tabs defaultValue="batches" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="batches" data-testid="tab-batches">By Batch</TabsTrigger>
                  <TabsTrigger value="students" data-testid="tab-students">Individual Students</TabsTrigger>
                </TabsList>

                <TabsContent value="batches" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Label>Selection Mode:</Label>
                      <Select value={selectionMode} onValueChange={(value: any) => setSelectionMode(value)}>
                        <SelectTrigger className="w-[150px]" data-testid="select-mode">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="single">Single Select</SelectItem>
                          <SelectItem value="multiple">Multi-Select</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {selectionMode === "multiple" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={selectAllBatches}
                        data-testid="button-select-all-batches"
                      >
                        {selectedBatches.length === mockBatches.length ? 'Deselect All' : 'Select All'}
                      </Button>
                    )}
                  </div>
                  <div className="space-y-3 max-h-[250px] overflow-y-auto">
                    {mockBatches.map((batch) => (
                      <div
                        key={batch.id}
                        className="flex items-center space-x-3 p-3 rounded-md hover-elevate"
                        data-testid={`batch-option-${batch.id}`}
                      >
                        <Checkbox
                          id={`batch-${batch.id}`}
                          checked={selectedBatches.includes(batch.id)}
                          onCheckedChange={() => toggleBatchSelection(batch.id)}
                        />
                        <label
                          htmlFor={`batch-${batch.id}`}
                          className="flex-1 text-sm font-medium cursor-pointer"
                        >
                          {batch.name}
                        </label>
                        <span className="text-xs text-muted-foreground">
                          {batch.students} students
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Selected: {selectedBatches.length} batch(es)
                  </div>
                </TabsContent>

                <TabsContent value="students" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Individual Students ({mockStudents.length})</Label>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={selectAllStudents}
                      data-testid="button-select-all-students"
                    >
                      {selectedStudents.length === mockStudents.length ? 'Deselect All' : 'Select All'}
                    </Button>
                  </div>
                  <div className="space-y-3 max-h-[250px] overflow-y-auto">
                    {mockStudents.map((student) => (
                      <div
                        key={student.id}
                        className="flex items-center space-x-3 p-3 rounded-md hover-elevate"
                        data-testid={`student-option-${student.id}`}
                      >
                        <Checkbox
                          id={`student-${student.id}`}
                          checked={selectedStudents.includes(student.id)}
                          onCheckedChange={() => toggleStudentSelection(student.id)}
                        />
                        <label
                          htmlFor={`student-${student.id}`}
                          className="flex-1 text-sm font-medium cursor-pointer"
                        >
                          {student.name}
                        </label>
                        <span className="text-xs text-muted-foreground">
                          {student.batch}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Selected: {selectedStudents.length} student(s)
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setIsCreateProgramOpen(false);
              setSelectedBatches([]);
              setSelectedStudents([]);
            }}>
              Cancel
            </Button>
            <Button onClick={() => {
              console.log('Program created with batches:', selectedBatches, 'students:', selectedStudents);
              setIsCreateProgramOpen(false);
              setSelectedBatches([]);
              setSelectedStudents([]);
            }} data-testid="button-submit-program">
              Create Program
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
