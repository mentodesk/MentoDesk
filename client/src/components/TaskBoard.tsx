import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, Paperclip, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  deadline?: string;
  assignee?: {
    name: string;
    avatar?: string;
  };
  attachments?: number;
  comments?: number;
}

interface TaskBoardProps {
  columns: {
    id: string;
    title: string;
    tasks: Task[];
  }[];
  onTaskClick?: (task: Task) => void;
  onTaskMove?: (taskId: string, newColumnId: string) => void;
}

const priorityColors = {
  low: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  high: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
};

export function TaskBoard({ columns, onTaskClick, onTaskMove }: TaskBoardProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {columns.map((column) => (
        <div key={column.id} className="min-w-80 flex-shrink-0">
          <Card>
            <CardHeader className="p-4 border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold">{column.title}</CardTitle>
                <Badge variant="secondary" className="ml-2">{column.tasks.length}</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-3 space-y-3 min-h-32">
              {column.tasks.map((task) => (
                <Card
                  key={task.id}
                  className="hover-elevate active-elevate-2 cursor-pointer"
                  onClick={() => onTaskClick?.(task)}
                  data-testid={`task-${task.id}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-medium text-sm">{task.title}</h4>
                      <Badge className={cn("text-xs", priorityColors[task.priority])}>
                        {task.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                      {task.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        {task.deadline && (
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{task.deadline}</span>
                          </div>
                        )}
                        {task.attachments && task.attachments > 0 && (
                          <div className="flex items-center gap-1">
                            <Paperclip className="h-3 w-3" />
                            <span>{task.attachments}</span>
                          </div>
                        )}
                        {task.comments && task.comments > 0 && (
                          <div className="flex items-center gap-1">
                            <MessageSquare className="h-3 w-3" />
                            <span>{task.comments}</span>
                          </div>
                        )}
                      </div>
                      {task.assignee && (
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={task.assignee.avatar} alt={task.assignee.name} />
                          <AvatarFallback className="text-xs">
                            {task.assignee.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  );
}
