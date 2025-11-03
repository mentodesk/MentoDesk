import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Flag, User, Search, Filter } from "lucide-react";
import { format } from "date-fns";

export interface Task {
  id: string;
  title: string;
  status: 'todo' | 'in-progress' | 'review' | 'completed' | 'blocked';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignee?: string;
  dueDate?: Date;
  mentee?: string;
  mentor?: string;
  description?: string;
}

interface TaskTableProps {
  title: string;
  description?: string;
  tasks: Task[];
  onTaskClick?: (taskId: string) => void;
  showMenteeFilter?: boolean;
  showMentorFilter?: boolean;
  showAssigneeFilter?: boolean;
}

export function TaskTable({ title, description, tasks, onTaskClick, showMenteeFilter = false, showMentorFilter = false, showAssigneeFilter = false }: TaskTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [menteeFilter, setMenteeFilter] = useState<string>("all");
  const [mentorFilter, setMentorFilter] = useState<string>("all");

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any; label: string }> = {
      'todo': { variant: 'secondary', label: 'To Do' },
      'in-progress': { variant: 'default', label: 'In Progress' },
      'review': { variant: 'outline', label: 'Review' },
      'completed': { variant: 'default', label: 'Completed' },
      'blocked': { variant: 'destructive', label: 'Blocked' },
    };
    const config = variants[status] || variants['todo'];
    return <Badge variant={config.variant as any}>{config.label}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const colors: Record<string, string> = {
      'low': 'text-blue-600 dark:text-blue-400',
      'medium': 'text-yellow-600 dark:text-yellow-400',
      'high': 'text-orange-600 dark:text-orange-400',
      'critical': 'text-red-600 dark:text-red-400',
    };
    return (
      <div className={`flex items-center gap-1 ${colors[priority] || colors['low']}`}>
        <Flag className="h-3 w-3" />
        <span className="text-xs font-medium capitalize">{priority}</span>
      </div>
    );
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    const matchesMentee = !showMenteeFilter || menteeFilter === 'all' || task.mentee === menteeFilter;
    const matchesMentor = !showMentorFilter || mentorFilter === 'all' || task.mentor === mentorFilter;
    
    return matchesSearch && matchesStatus && matchesPriority && matchesMentee && matchesMentor;
  });

  const uniqueMentees = showMenteeFilter ? Array.from(new Set(tasks.map(t => t.mentee).filter(Boolean))) : [];
  const uniqueMentors = showMentorFilter ? Array.from(new Set(tasks.map(t => t.mentor).filter(Boolean))) : [];

  return (
    <Card data-testid="task-table">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                data-testid="input-search-tasks"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[160px]" data-testid="select-status-filter">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="todo">To Do</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="review">Review</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="blocked">Blocked</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-full sm:w-[160px]" data-testid="select-priority-filter">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
            {showMenteeFilter && uniqueMentees.length > 0 && (
              <Select value={menteeFilter} onValueChange={setMenteeFilter}>
                <SelectTrigger className="w-full sm:w-[160px]" data-testid="select-mentee-filter">
                  <SelectValue placeholder="Mentee" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Mentees</SelectItem>
                  {uniqueMentees.map(mentee => (
                    <SelectItem key={mentee} value={mentee!}>{mentee}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            {showMentorFilter && uniqueMentors.length > 0 && (
              <Select value={mentorFilter} onValueChange={setMentorFilter}>
                <SelectTrigger className="w-full sm:w-[160px]" data-testid="select-mentor-filter">
                  <SelectValue placeholder="Mentor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Mentors</SelectItem>
                  {uniqueMentors.map(mentor => (
                    <SelectItem key={mentor} value={mentor!}>{mentor}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          <div className="border rounded-lg">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Task</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Priority</th>
                    {showMenteeFilter && <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Mentee</th>}
                    {showMentorFilter && <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Mentor</th>}
                    {showAssigneeFilter && <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Assignee</th>}
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Due Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredTasks.length > 0 ? (
                    filteredTasks.map((task) => (
                      <tr
                        key={task.id}
                        onClick={() => onTaskClick?.(task.id)}
                        className={`hover-elevate ${onTaskClick ? 'cursor-pointer' : ''}`}
                        data-testid={`task-row-${task.id}`}
                      >
                        <td className="px-4 py-3">
                          <div>
                            <p className="font-medium">{task.title}</p>
                            {task.description && (
                              <p className="text-xs text-muted-foreground truncate max-w-md">{task.description}</p>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          {getStatusBadge(task.status)}
                        </td>
                        <td className="px-4 py-3">
                          {getPriorityBadge(task.priority)}
                        </td>
                        {showMenteeFilter && (
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <User className="h-3 w-3 text-muted-foreground" />
                              <span className="text-sm">{task.mentee || '-'}</span>
                            </div>
                          </td>
                        )}
                        {showMentorFilter && (
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <User className="h-3 w-3 text-muted-foreground" />
                              <span className="text-sm">{task.mentor || '-'}</span>
                            </div>
                          </td>
                        )}
                        {showAssigneeFilter && (
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <User className="h-3 w-3 text-muted-foreground" />
                              <span className="text-sm">{task.assignee || '-'}</span>
                            </div>
                          </td>
                        )}
                        <td className="px-4 py-3">
                          {task.dueDate ? (
                            <div className="flex items-center gap-2">
                              <Calendar className="h-3 w-3 text-muted-foreground" />
                              <span className="text-sm">{format(task.dueDate, 'MMM d, yyyy')}</span>
                            </div>
                          ) : (
                            <span className="text-sm text-muted-foreground">-</span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={
                        5 + 
                        (showMenteeFilter ? 1 : 0) + 
                        (showMentorFilter ? 1 : 0) + 
                        (showAssigneeFilter ? 1 : 0)
                      } className="px-4 py-8 text-center text-muted-foreground">
                        No tasks found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <p>Showing {filteredTasks.length} of {tasks.length} tasks</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
