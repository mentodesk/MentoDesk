import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Clock,
  Calendar,
  User,
  Flag,
  Tag,
  Edit,
  Save,
  X,
  Trash2,
  Paperclip,
  Upload,
  Download,
  MessageSquare,
  History,
  ExternalLink,
} from "lucide-react";

interface Comment {
  id: string;
  author: string;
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

interface TaskDetailModalProps {
  taskId: string | null;
  isOpen: boolean;
  onClose: () => void;
  onDelete?: () => void;
}

export function TaskDetailModal({ taskId, isOpen, onClose, onDelete }: TaskDetailModalProps) {
  const [location] = useLocation();
  
  //todo: remove mock functionality - Mock data generators
  const getTaskData = (id: string) => ({
    id,
    title: `Task ${id}: Implement User Authentication System`,
    description: "Design and implement a comprehensive user authentication system with role-based access control, password recovery, and session management.",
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

  const [task, setTask] = useState(getTaskData(taskId || "1"));
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedTask, setEditedTask] = useState(task);
  const [newComment, setNewComment] = useState("");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [comments, setComments] = useState<Comment[]>(getCommentsData(taskId || "1"));
  const [attachments, setAttachments] = useState<Attachment[]>(getAttachmentsData(taskId || "1"));
  const [history, setHistory] = useState<TaskHistory[]>(getHistoryData(taskId || "1"));
  
  useEffect(() => {
    if (taskId) {
      //todo: remove mock functionality - Replace with API call keyed by taskId
      const newTaskData = getTaskData(taskId);
      setTask(newTaskData);
      setEditedTask(newTaskData);
      setComments(getCommentsData(taskId));
      setAttachments(getAttachmentsData(taskId));
      setHistory(getHistoryData(taskId));
      setIsEditMode(false);
      setNewComment("");
    }
  }, [taskId]);

  const handleSaveTask = () => {
    setTask(editedTask);
    setIsEditMode(false);
  };

  const handleCancelEdit = () => {
    setEditedTask(task);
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

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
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
    if (onDelete) {
      onDelete();
    }
    onClose();
  };

  const openInNewWindow = () => {
    // Determine the correct base path based on current route
    const pathParts = location.split('/').filter(Boolean);
    let basePath = '';
    
    if (pathParts[0] === 'superadmin') {
      basePath = '/superadmin/task';
    } else if (pathParts.length >= 2) {
      // College-based routes: /mit/admin, /mit/mentor, /mit/mentee
      const college = pathParts[0];
      const role = pathParts[1];
      basePath = `/${college}/${role}/task`;
    } else {
      // Fallback
      basePath = '/task';
    }
    
    const url = `${basePath}/${taskId}`;
    window.open(url, '_blank', 'width=1200,height=800');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "to-do": return "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200";
      case "in-progress": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "review": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "completed": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "blocked": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default: return "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low": return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
      case "medium": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "high": return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200";
      case "critical": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
            <DialogTitle className="text-2xl font-semibold">Task Details</DialogTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={openInNewWindow}
                data-testid="button-open-new-window"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Open in New Window
              </Button>
              {isEditMode ? (
                <>
                  <Button onClick={handleSaveTask} size="sm" data-testid="button-save-task">
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                  <Button onClick={handleCancelEdit} size="sm" variant="outline" data-testid="button-cancel-edit">
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                </>
              ) : (
                <>
                  <Button onClick={() => setIsEditMode(true)} size="sm" variant="outline" data-testid="button-edit-task">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    onClick={() => setIsDeleteDialogOpen(true)}
                    size="sm"
                    variant="destructive"
                    data-testid="button-delete-task"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </>
              )}
            </div>
          </DialogHeader>

          <div className="space-y-6">
            {/* Task Header */}
            <div className="space-y-4">
              {isEditMode ? (
                <Input
                  value={editedTask.title}
                  onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
                  className="text-xl font-semibold"
                  data-testid="input-task-title"
                />
              ) : (
                <h2 className="text-xl font-semibold">{task.title}</h2>
              )}

              <div className="flex flex-wrap gap-2">
                <Badge className={getStatusColor(isEditMode ? editedTask.status : task.status)}>
                  {isEditMode ? editedTask.status : task.status}
                </Badge>
                <Badge className={getPriorityColor(isEditMode ? editedTask.priority : task.priority)}>
                  <Flag className="h-3 w-3 mr-1" />
                  {isEditMode ? editedTask.priority : task.priority}
                </Badge>
                {(isEditMode ? editedTask.tags : task.tags).map((tag) => (
                  <Badge key={tag} variant="secondary">
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Task Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Task Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium flex items-center gap-2 mb-2">
                      Description
                    </label>
                    {isEditMode ? (
                      <Textarea
                        value={editedTask.description}
                        onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
                        rows={4}
                        data-testid="textarea-task-description"
                      />
                    ) : (
                      <p className="text-sm text-muted-foreground">{task.description}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium flex items-center gap-2 mb-2">
                        <Clock className="h-4 w-4" />
                        Est. Hours
                      </label>
                      {isEditMode ? (
                        <Input
                          type="number"
                          value={editedTask.estimatedHours}
                          onChange={(e) => setEditedTask({ ...editedTask, estimatedHours: e.target.value })}
                          data-testid="input-estimated-hours"
                        />
                      ) : (
                        <p className="text-sm">{task.estimatedHours}h</p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium flex items-center gap-2 mb-2">
                        <Clock className="h-4 w-4" />
                        Actual Hours
                      </label>
                      {isEditMode ? (
                        <Input
                          type="number"
                          value={editedTask.actualHours}
                          onChange={(e) => setEditedTask({ ...editedTask, actualHours: e.target.value })}
                          data-testid="input-actual-hours"
                        />
                      ) : (
                        <p className="text-sm">{task.actualHours}h</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium flex items-center gap-2 mb-2">
                      <Calendar className="h-4 w-4" />
                      Due Date
                    </label>
                    {isEditMode ? (
                      <Input
                        type="date"
                        value={editedTask.dueDate}
                        onChange={(e) => setEditedTask({ ...editedTask, dueDate: e.target.value })}
                        data-testid="input-due-date"
                      />
                    ) : (
                      <p className="text-sm">{task.dueDate}</p>
                    )}
                  </div>

                  {isEditMode && (
                    <div>
                      <label className="text-sm font-medium flex items-center gap-2 mb-2">
                        <Flag className="h-4 w-4" />
                        Status
                      </label>
                      <Select
                        value={editedTask.status}
                        onValueChange={(value) => setEditedTask({ ...editedTask, status: value })}
                      >
                        <SelectTrigger data-testid="select-status">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="to-do">To Do</SelectItem>
                          <SelectItem value="in-progress">In Progress</SelectItem>
                          <SelectItem value="review">In Review</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="blocked">Blocked</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Right Column */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Assignment Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium flex items-center gap-2 mb-2">
                      <User className="h-4 w-4" />
                      Assignee
                    </label>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{task.assignee.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{task.assignee}</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium flex items-center gap-2 mb-2">
                      <User className="h-4 w-4" />
                      Reporter
                    </label>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{task.reporter.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{task.reporter}</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Program</label>
                    <p className="text-sm">{task.programName}</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Batch</label>
                    <p className="text-sm">{task.batchName}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Tabs Section */}
            <Tabs defaultValue="comments" className="w-full">
              <TabsList>
                <TabsTrigger value="comments" data-testid="tab-comments">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Comments ({comments.length})
                </TabsTrigger>
                <TabsTrigger value="attachments" data-testid="tab-attachments">
                  <Paperclip className="h-4 w-4 mr-2" />
                  Attachments ({attachments.length})
                </TabsTrigger>
                <TabsTrigger value="history" data-testid="tab-history">
                  <History className="h-4 w-4 mr-2" />
                  History
                </TabsTrigger>
              </TabsList>

              <TabsContent value="comments" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Add Comment</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Textarea
                      placeholder="Write a comment..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      rows={3}
                      data-testid="textarea-new-comment"
                    />
                    <Button onClick={handleAddComment} size="sm" data-testid="button-add-comment">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Add Comment
                    </Button>
                  </CardContent>
                </Card>

                <div className="space-y-3">
                  {comments.map((comment) => (
                    <Card key={comment.id}>
                      <CardContent className="pt-4">
                        <div className="flex items-start gap-3">
                          <Avatar>
                            <AvatarFallback>{comment.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">{comment.author}</span>
                              <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                            </div>
                            <p className="text-sm">{comment.content}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="attachments" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Upload Attachment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <Input
                        type="file"
                        onChange={handleFileUpload}
                        className="flex-1"
                        data-testid="input-file-upload"
                      />
                      <Button size="sm" variant="outline">
                        <Upload className="h-4 w-4 mr-2" />
                        Upload
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-2">
                  {attachments.map((attachment) => (
                    <Card key={attachment.id} className="hover-elevate">
                      <CardContent className="pt-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 flex-1">
                            <Paperclip className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium text-sm">{attachment.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {attachment.size} • Uploaded by {attachment.uploadedBy} on {attachment.uploadedAt}
                              </p>
                            </div>
                          </div>
                          <Button size="sm" variant="ghost">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="history" className="space-y-2">
                {history.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="pt-4">
                      <div className="flex items-start gap-3">
                        <History className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-sm">{item.action}</span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">{item.timestamp}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{item.details}</p>
                          <p className="text-xs text-muted-foreground mt-1">By {item.user}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this task. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteTask} data-testid="button-confirm-delete">
              Delete Task
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
