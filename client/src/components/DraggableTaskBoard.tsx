import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
  DragOverEvent,
  useDroppable,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Calendar, Circle, Clock, CheckCircle2, GripVertical } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Task, InsertTask } from "@shared/schema";

interface DraggableTaskBoardProps {
  tasks: Task[];
  isLoading?: boolean;
  onCreateTask?: (task: InsertTask) => void;
  onUpdateTask?: (taskId: string, data: Partial<InsertTask>) => void;
  onTaskClick?: (task: Task) => void;
  queryKey: any[];
  collegeId: string;
  assignedToMentorId?: string;
  assignedToMenteeId?: string;
  showCreateButton?: boolean;
  createTaskDefaults?: Partial<InsertTask>;
}

const SortableTaskCard = ({ task, onClick }: { task: Task; onClick: (task: Task) => void }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 dark:text-red-400';
      case 'medium': return 'text-yellow-600 dark:text-yellow-400';
      case 'low': return 'text-green-600 dark:text-green-400';
      default: return '';
    }
  };

  const getTaskType = (task: Task) => {
    if (task.programId) return 'Program';
    if (task.oneToOnePairingId) return '1-to-1';
    return 'Personal';
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing">
      <Card 
        className="hover-elevate select-none" 
        onClick={() => onClick(task)}
        data-testid={`task-card-${task.id}`}
      >
        <CardContent className="pt-4">
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <div
                className="mt-0.5"
                data-testid={`task-drag-handle-${task.id}`}
              >
                <GripVertical className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-medium text-sm">{task.title}</h3>
                  <div className="flex gap-1 flex-shrink-0">
                    <Badge 
                      variant="outline" 
                      className={getPriorityColor(task.priority)}
                    >
                      {task.priority}
                    </Badge>
                  </div>
                </div>
                {task.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2">{task.description}</p>
                )}
                <div className="flex items-center justify-between">
                  {task.dueDate && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-4" />
                      {new Date(task.dueDate).toLocaleDateString()}
                    </div>
                  )}
                  <Badge variant="secondary" className="text-xs">
                    {getTaskType(task)}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const TaskColumn = ({ 
  id, 
  title, 
  icon: Icon, 
  tasks, 
  onTaskClick 
}: { 
  id: string; 
  title: string; 
  icon: any; 
  tasks: Task[]; 
  onTaskClick: (task: Task) => void;
}) => {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="h-5 w-5" />
        <h2 className="font-semibold">{title}</h2>
        <Badge variant="secondary">{tasks.length}</Badge>
      </div>
      <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <div 
          ref={setNodeRef}
          className="space-y-3 min-h-[200px]" 
          data-testid={`task-column-${id}`}
        >
          {tasks.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center text-sm text-muted-foreground">
                No tasks in this column
              </CardContent>
            </Card>
          ) : (
            tasks.map(task => (
              <SortableTaskCard key={task.id} task={task} onClick={onTaskClick} />
            ))
          )}
        </div>
      </SortableContext>
    </div>
  );
};

export function DraggableTaskBoard({
  tasks,
  isLoading,
  onTaskClick,
  queryKey,
  collegeId,
  assignedToMentorId,
  assignedToMenteeId,
  showCreateButton = true,
  createTaskDefaults = {},
}: DraggableTaskBoardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const [isTaskDetailsOpen, setIsTaskDetailsOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [taskItems, setTaskItems] = useState<{ [key: string]: string[] }>({
    todo: tasks.filter(t => t.status === 'todo').map(t => t.id),
    'in-progress': tasks.filter(t => t.status === 'in_progress').map(t => t.id),
    completed: tasks.filter(t => t.status === 'completed').map(t => t.id),
  });

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    dueDate: '',
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const updateTaskMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertTask> }) => {
      const res = await apiRequest('PATCH', `/api/tasks/${id}`, data);
      return await res.json() as Task;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      queryClient.invalidateQueries({ queryKey: ['/api/colleges', collegeId, 'tasks'] });
      toast({ title: "Task updated successfully" });
    },
    onError: () => {
      toast({ title: "Failed to update task", variant: "destructive" });
    }
  });

  const createTaskMutation = useMutation({
    mutationFn: async (data: InsertTask) => {
      const res = await apiRequest('POST', '/api/tasks', data);
      return await res.json() as Task;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      queryClient.invalidateQueries({ queryKey: ['/api/colleges', collegeId, 'tasks'] });
      toast({ title: "Task created successfully" });
      setIsCreateTaskOpen(false);
      resetForm();
    },
    onError: () => {
      toast({ title: "Failed to create task", variant: "destructive" });
    }
  });

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find(t => t.id === event.active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const taskId = active.id as string;
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const overId = over.id as string;
    
    let newStatus: 'todo' | 'in_progress' | 'completed' | 'blocked' | undefined;
    
    // Check if dropped directly on a column
    if (overId === 'todo') {
      newStatus = 'todo';
    } else if (overId === 'in-progress') {
      newStatus = 'in_progress';
    } else if (overId === 'completed') {
      newStatus = 'completed';
    } else {
      // Dropped on another task - inherit that task's status
      const overTask = tasks.find(t => t.id === overId);
      if (overTask) {
        newStatus = overTask.status as 'todo' | 'in_progress' | 'completed' | 'blocked';
      }
    }

    if (newStatus && task.status !== newStatus) {
      const updates: Partial<InsertTask> = { status: newStatus };
      if (newStatus === 'completed' && !task.completedAt) {
        updates.completedAt = new Date();
      }
      console.log('Updating task status:', taskId, 'from', task.status, 'to', newStatus);
      updateTaskMutation.mutate({ id: taskId, data: updates });
    }
  };

  const handleCreateTask = () => {
    if (!formData.title) {
      toast({ title: "Please enter a task title", variant: "destructive" });
      return;
    }

    const taskData: InsertTask = {
      collegeId,
      title: formData.title,
      description: formData.description || null,
      priority: formData.priority,
      status: 'todo',
      dueDate: formData.dueDate ? new Date(formData.dueDate) : null,
      assignedToMentorId: assignedToMentorId || null,
      assignedToMenteeId: assignedToMenteeId || null,
      type: 'personal',
      ...createTaskDefaults,
    };

    createTaskMutation.mutate(taskData);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      dueDate: '',
    });
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsTaskDetailsOpen(true);
    onTaskClick?.(task);
  };

  const handleStatusChange = (taskId: string, newStatus: 'todo' | 'in_progress' | 'completed') => {
    const updates: Partial<InsertTask> = { status: newStatus };
    if (newStatus === 'completed') {
      updates.completedAt = new Date();
    }
    updateTaskMutation.mutate({ id: taskId, data: updates });
    setIsTaskDetailsOpen(false);
  };

  const todoTasks = tasks.filter(t => t.status === 'todo');
  const inProgressTasks = tasks.filter(t => t.status === 'in_progress');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 dark:text-red-400';
      case 'medium': return 'text-yellow-600 dark:text-yellow-400';
      case 'low': return 'text-green-600 dark:text-green-400';
      default: return '';
    }
  };

  const getTaskType = (task: Task) => {
    if (task.programId) return 'Program';
    if (task.oneToOnePairingId) return '1-to-1';
    return 'Personal';
  };

  if (isLoading) {
    return <div className="text-center py-8 text-muted-foreground">Loading tasks...</div>;
  }

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="space-y-6">
          {showCreateButton && (
            <div className="flex justify-end">
              <Button onClick={() => setIsCreateTaskOpen(true)} data-testid="button-create-task">
                <Plus className="h-4 w-4 mr-2" />
                Create Task
              </Button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TaskColumn
              id="todo"
              title="To Do"
              icon={Circle}
              tasks={todoTasks}
              onTaskClick={handleTaskClick}
            />
            <TaskColumn
              id="in-progress"
              title="In Progress"
              icon={Clock}
              tasks={inProgressTasks}
              onTaskClick={handleTaskClick}
            />
            <TaskColumn
              id="completed"
              title="Completed"
              icon={CheckCircle2}
              tasks={completedTasks}
              onTaskClick={handleTaskClick}
            />
          </div>
        </div>

        <DragOverlay>
          {activeTask ? (
            <Card className="cursor-grabbing rotate-3 shadow-lg">
              <CardContent className="pt-4">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-medium text-sm">{activeTask.title}</h3>
                    <Badge variant="outline" className={getPriorityColor(activeTask.priority)}>
                      {activeTask.priority}
                    </Badge>
                  </div>
                  {activeTask.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">{activeTask.description}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* Create Task Dialog */}
      <Dialog open={isCreateTaskOpen} onOpenChange={setIsCreateTaskOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Task</DialogTitle>
            <DialogDescription>
              Add a new task to your board
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                placeholder="Enter task title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                data-testid="input-task-title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Enter task description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                data-testid="textarea-task-description"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value) => setFormData({ ...formData, priority: value as 'low' | 'medium' | 'high' })}
                >
                  <SelectTrigger data-testid="select-task-priority">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="due-date">Due Date</Label>
                <Input
                  id="due-date"
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  data-testid="input-task-due-date"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsCreateTaskOpen(false);
                resetForm();
              }}
              data-testid="button-cancel-task"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateTask}
              disabled={createTaskMutation.isPending}
              data-testid="button-submit-task"
            >
              {createTaskMutation.isPending ? "Creating..." : "Create Task"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Task Details Dialog */}
      <Dialog open={isTaskDetailsOpen} onOpenChange={setIsTaskDetailsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Task Details</DialogTitle>
          </DialogHeader>
          {selectedTask && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">{selectedTask.title}</h3>
                {selectedTask.description && (
                  <p className="text-muted-foreground mt-2">{selectedTask.description}</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Type</Label>
                  <div className="mt-1">
                    <Badge variant="secondary">{getTaskType(selectedTask)}</Badge>
                  </div>
                </div>
                <div>
                  <Label>Priority</Label>
                  <div className="mt-1">
                    <Badge variant="outline" className={getPriorityColor(selectedTask.priority)}>
                      {selectedTask.priority}
                    </Badge>
                  </div>
                </div>
              </div>
              <div>
                <Label>Status</Label>
                <Select
                  value={selectedTask.status}
                  onValueChange={(value: 'todo' | 'in_progress' | 'completed') =>
                    handleStatusChange(selectedTask.id, value)
                  }
                  disabled={updateTaskMutation.isPending}
                >
                  <SelectTrigger className="mt-1" data-testid="select-task-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todo">To Do</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {selectedTask.dueDate && (
                <div>
                  <Label>Due Date</Label>
                  <p className="text-sm mt-1">{new Date(selectedTask.dueDate).toLocaleDateString()}</p>
                </div>
              )}
              <div>
                <Label>Created</Label>
                <p className="text-sm mt-1">
                  {selectedTask.createdAt ? new Date(selectedTask.createdAt).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setIsTaskDetailsOpen(false)} data-testid="button-close-task-details">
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
