import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Upload,
  Paperclip,
  Send,
  Edit2,
  Trash2,
  User,
  Tag,
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";

interface Comment {
  id: string;
  author: string;
  authorAvatar?: string;
  content: string;
  timestamp: string;
}

interface Attachment {
  id: string;
  name: string;
  size: string;
  uploadedBy: string;
  uploadedAt: string;
  url: string;
}

interface TaskHistory {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  details: string;
}

export default function TaskDetailPage() {
  const [location, setLocation] = useLocation();
  const taskId = location.split('/').pop() || "1";
  
  const currentRole = location.split('/')[2];

  //todo: remove mock functionality - Fetch task data based on taskId
  const getTaskData = (id: string) => ({
    id,
    title: `Task ${id}: Implement User Authentication System`,
    description: "Design and implement a comprehensive user authentication system with role-based access control, password recovery, and session management. This should include JWT token-based authentication and integration with existing user management.",
    status: "in-progress",
    priority: "high",
    assignee: "Sarah Johnson",
    assigneeAvatar: "",
    reporter: "Dr. John Smith",
    dueDate: "2024-11-15",
    estimatedHours: "16",
    actualHours: "8",
    tags: ["backend", "security", "authentication"],
    programName: "Full Stack Development",
    batchName: "2024 Batch A",
  });

  //todo: remove mock functionality - Mock data generators
  const getCommentsData = (id: string): Comment[] => [
    {
      id: "1",
      author: "Dr. John Smith",
      content: `Comments for task ${id}: Please ensure the password hashing uses bcrypt with at least 12 rounds.`,
      timestamp: "2024-10-24 10:30 AM",
    },
    {
      id: "2",
      author: "Sarah Johnson",
      content: "Working on the JWT implementation. Should be ready for review by tomorrow.",
      timestamp: "2024-10-25 2:15 PM",
    },
  ];

  const getAttachmentsData = (id: string): Attachment[] => [
    {
      id: "1",
      name: `task_${id}_diagram.png`,
      size: "234 KB",
      uploadedBy: "Sarah Johnson",
      uploadedAt: "2024-10-24",
      url: "#",
    },
  ];

  const getHistoryData = (id: string): TaskHistory[] => [
    {
      id: "1",
      action: "Status Changed",
      user: "Sarah Johnson",
      timestamp: "2024-10-26 11:00 AM",
      details: "Changed status from 'To Do' to 'In Progress'",
    },
    {
      id: "2",
      action: "Task Created",
      user: "Dr. John Smith",
      timestamp: "2024-10-23 9:00 AM",
      details: `Task ${id} created and assigned to Sarah Johnson`,
    },
  ];

  const [task, setTask] = useState(getTaskData(taskId));
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedTask, setEditedTask] = useState(task);
  const [newComment, setNewComment] = useState("");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [comments, setComments] = useState<Comment[]>(getCommentsData(taskId));
  const [attachments, setAttachments] = useState<Attachment[]>(getAttachmentsData(taskId));
  const [history, setHistory] = useState<TaskHistory[]>(getHistoryData(taskId));
  
  useEffect(() => {
    //todo: remove mock functionality - Replace with API call keyed by taskId
    const newTaskData = getTaskData(taskId);
    setTask(newTaskData);
    setEditedTask(newTaskData);
    setComments(getCommentsData(taskId));
    setAttachments(getAttachmentsData(taskId));
    setHistory(getHistoryData(taskId));
    setIsEditMode(false);
    setNewComment("");
  }, [taskId]);

  const handleSaveTask = () => {
    setTask(editedTask);
    setIsEditMode(false);
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: String(comments.length + 1),
        author: "Current User",
        content: newComment,
        timestamp: new Date().toLocaleString(),
      };
      setComments([...comments, comment]);
      setNewComment("");
    }
  };

  const handleDeleteComment = (commentId: string) => {
    setComments(comments.filter((c) => c.id !== commentId));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const newAttachment: Attachment = {
        id: String(attachments.length + 1),
        name: file.name,
        size: `${(file.size / 1024).toFixed(0)} KB`,
        uploadedBy: "Current User",
        uploadedAt: new Date().toLocaleDateString(),
        url: "#",
      };
      setAttachments([...attachments, newAttachment]);
    }
  };

  const handleDeleteTask = () => {
    setIsDeleteDialogOpen(false);
    const college = location.split('/')[1];
    const role = location.split('/')[2];
    setLocation(`/${college}/${role}/programs`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "to-do": return "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200";
      case "in-progress": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "review": return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
      case "completed": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "blocked": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default: return "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "medium": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "high": return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200";
      case "critical": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default: return "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => window.history.back()}
            data-testid="button-back"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">Task Details</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {task.programName} - {task.batchName}
            </p>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          {!isEditMode ? (
            <>
              <Button
                variant="outline"
                onClick={() => {
                  setEditedTask(task);
                  setIsEditMode(true);
                }}
                data-testid="button-edit-task"
              >
                <Edit2 className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" data-testid="button-delete-task">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Delete Task</DialogTitle>
                    <DialogDescription>
                      Are you sure you want to delete this task? This action cannot be undone.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => setIsDeleteDialogOpen(false)}
                      data-testid="button-cancel-delete"
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={handleDeleteTask}
                      data-testid="button-confirm-delete"
                    >
                      Delete
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                onClick={() => setIsEditMode(false)}
                data-testid="button-cancel-edit"
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSaveTask} data-testid="button-save-task">
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Task Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Title</label>
                {isEditMode ? (
                  <Input
                    value={editedTask.title}
                    onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
                    className="mt-2"
                    data-testid="input-task-title"
                  />
                ) : (
                  <h2 className="text-xl font-semibold mt-2">{task.title}</h2>
                )}
              </div>

              <div>
                <label className="text-sm font-medium">Description</label>
                {isEditMode ? (
                  <Textarea
                    value={editedTask.description}
                    onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
                    className="mt-2 min-h-[120px]"
                    data-testid="input-task-description"
                  />
                ) : (
                  <p className="text-sm text-muted-foreground mt-2">{task.description}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    Status
                  </label>
                  {isEditMode ? (
                    <Select
                      value={editedTask.status}
                      onValueChange={(value) => setEditedTask({ ...editedTask, status: value })}
                    >
                      <SelectTrigger className="mt-2" data-testid="select-status">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="to-do">To Do</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="review">Review</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="blocked">Blocked</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <Badge className={`mt-2 ${getStatusColor(task.status)}`}>
                      {task.status.replace('-', ' ').toUpperCase()}
                    </Badge>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Priority
                  </label>
                  {isEditMode ? (
                    <Select
                      value={editedTask.priority}
                      onValueChange={(value) => setEditedTask({ ...editedTask, priority: value })}
                    >
                      <SelectTrigger className="mt-2" data-testid="select-priority">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <Badge className={`mt-2 ${getPriorityColor(task.priority)}`}>
                      {task.priority.toUpperCase()}
                    </Badge>
                  )}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Tags</label>
                <div className="flex gap-2 flex-wrap mt-2">
                  {task.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Attachments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label htmlFor="file-upload">
                  <Button variant="outline" asChild data-testid="button-upload-attachment">
                    <span>
                      <Upload className="h-4 w-4 mr-2" />
                      Upload File
                    </span>
                  </Button>
                </label>
                <input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  onChange={handleFileUpload}
                  data-testid="input-file-upload"
                />
              </div>

              <div className="space-y-2">
                {attachments.map((attachment) => (
                  <div
                    key={attachment.id}
                    className="flex items-center justify-between p-3 border rounded-md hover-elevate"
                  >
                    <div className="flex items-center gap-3">
                      <Paperclip className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{attachment.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {attachment.size} • Uploaded by {attachment.uploadedBy} on {attachment.uploadedAt}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setAttachments(attachments.filter((a) => a.id !== attachment.id))}
                      data-testid={`button-delete-attachment-${attachment.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Comments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <Avatar>
                  <AvatarFallback>CU</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <Textarea
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="min-h-[80px]"
                    data-testid="input-new-comment"
                  />
                  <div className="flex justify-end mt-2">
                    <Button onClick={handleAddComment} data-testid="button-add-comment">
                      <Send className="h-4 w-4 mr-2" />
                      Comment
                    </Button>
                  </div>
                </div>
              </div>

              <div className="space-y-4 mt-6">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3">
                    <Avatar>
                      <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">{comment.author}</p>
                          <p className="text-xs text-muted-foreground">{comment.timestamp}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteComment(comment.id)}
                          data-testid={`button-delete-comment-${comment.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="text-sm mt-2">{comment.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Assignee
                </label>
                {isEditMode ? (
                  <Input
                    value={editedTask.assignee}
                    onChange={(e) => setEditedTask({ ...editedTask, assignee: e.target.value })}
                    className="mt-2"
                    data-testid="input-assignee"
                  />
                ) : (
                  <div className="flex items-center gap-2 mt-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs">
                        {task.assignee.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{task.assignee}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="text-sm font-medium flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Reporter
                </label>
                <p className="text-sm mt-2">{task.reporter}</p>
              </div>

              <div>
                <label className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Due Date
                </label>
                {isEditMode ? (
                  <Input
                    type="date"
                    value={editedTask.dueDate}
                    onChange={(e) => setEditedTask({ ...editedTask, dueDate: e.target.value })}
                    className="mt-2"
                    data-testid="input-due-date"
                  />
                ) : (
                  <p className="text-sm mt-2">{new Date(task.dueDate).toLocaleDateString()}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Time Tracking
                </label>
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Estimated:</span>
                    <span>{task.estimatedHours}h</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Actual:</span>
                    <span>{task.actualHours}h</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-muted-foreground">Remaining:</span>
                    <span>{Math.max(0, parseInt(task.estimatedHours) - parseInt(task.actualHours))}h</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Activity History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {history.map((item) => (
                  <div key={item.id} className="border-l-2 border-primary pl-4 pb-4 last:pb-0">
                    <p className="text-sm font-medium">{item.action}</p>
                    <p className="text-xs text-muted-foreground">{item.details}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {item.user} • {item.timestamp}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
