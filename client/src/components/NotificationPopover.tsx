import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { Bell, CheckCircle2, AlertCircle, Calendar, MessageSquare, Users, FileText, Plus } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Notification {
  id: string;
  type: "task" | "comment" | "mention" | "deadline" | "system";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  priority?: "low" | "medium" | "high";
}

interface QuickAction {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  path: string;
}

export function NotificationPopover({ 
  role,
  collegeName 
}: { 
  role: "superadmin" | "admin" | "mentor" | "mentee";
  collegeName?: string;
}) {
  const [, setLocation] = useLocation();

  // Construct base path for role-specific routing
  const basePath = useMemo(() => {
    if (role === "superadmin") {
      return "/superadmin";
    } else if (collegeName) {
      return `/${collegeName.toLowerCase()}/${role}`;
    }
    return "";
  }, [role, collegeName]);

  // Generate role-specific notifications
  const notifications = useMemo(() => {
    return getMockNotifications(role, basePath);
  }, [role, basePath]);

  const [notificationState, setNotificationState] = useState<Notification[]>(notifications);

  const quickActions = useMemo(() => {
    return getQuickActions(role, basePath);
  }, [role, basePath]);

  const unreadCount = notificationState.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotificationState(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotificationState(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    if (notification.actionUrl) {
      setLocation(notification.actionUrl);
    }
  };

  const handleQuickAction = (path: string) => {
    setLocation(path);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "task":
        return <FileText className="h-4 w-4" />;
      case "comment":
        return <MessageSquare className="h-4 w-4" />;
      case "mention":
        return <Users className="h-4 w-4" />;
      case "deadline":
        return <Calendar className="h-4 w-4" />;
      case "system":
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case "high":
        return "text-destructive";
      case "medium":
        return "text-primary";
      case "low":
        return "text-muted-foreground";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative"
          data-testid="button-notifications"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
              data-testid="badge-notification-count"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent 
        className="w-[400px] p-0" 
        align="end"
        data-testid="popover-notifications"
      >
        <Tabs defaultValue="notifications" className="w-full">
          <div className="p-4 pb-2">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-base">Notifications & Actions</h3>
              {unreadCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={markAllAsRead}
                  data-testid="button-mark-all-read"
                >
                  Mark all as read
                </Button>
              )}
            </div>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="notifications" data-testid="tab-notifications">
                Notifications
                {unreadCount > 0 && (
                  <Badge variant="secondary" className="ml-2 h-5 px-1.5">
                    {unreadCount}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="actions" data-testid="tab-quick-actions">
                Quick Actions
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="notifications" className="m-0">
            <ScrollArea className="h-[400px]">
              {notificationState.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 className="h-12 w-12 text-muted-foreground mb-3" />
                  <p className="text-sm text-muted-foreground">No notifications</p>
                </div>
              ) : (
                <div className="divide-y">
                  {notificationState.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 hover-elevate cursor-pointer transition-colors ${
                        !notification.read ? 'bg-accent/30' : ''
                      }`}
                      onClick={() => handleNotificationClick(notification)}
                      data-testid={`notification-${notification.id}`}
                    >
                      <div className="flex gap-3">
                        <div className={`mt-1 ${getPriorityColor(notification.priority)}`}>
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-medium text-sm">{notification.title}</p>
                            {!notification.read && (
                              <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-1" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {notification.message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {notification.timestamp}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="actions" className="m-0">
            <ScrollArea className="h-[400px]">
              <div className="p-2">
                {quickActions.map((action, index) => (
                  <div key={action.id}>
                    <Button
                      variant="ghost"
                      className="w-full justify-start h-auto py-3 px-3"
                      onClick={() => handleQuickAction(action.path)}
                      data-testid={`action-${action.id}`}
                    >
                      <action.icon className="h-5 w-5 mr-3 flex-shrink-0" />
                      <div className="text-left flex-1">
                        <p className="font-medium text-sm">{action.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {action.description}
                        </p>
                      </div>
                    </Button>
                    {index < quickActions.length - 1 && <Separator className="my-1" />}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </PopoverContent>
    </Popover>
  );
}

function getMockNotifications(
  role: string, 
  basePath: string
): Notification[] {
  //todo: remove mock functionality - Replace with real notifications from backend
  
  if (role === "superadmin") {
    return [
      {
        id: "1",
        type: "system",
        title: "New College Registration",
        message: "Stanford University has submitted a registration request",
        timestamp: "1 hour ago",
        read: false,
        priority: "high",
        actionUrl: `${basePath}/colleges`,
      },
      {
        id: "2",
        type: "deadline",
        title: "System Maintenance",
        message: "Scheduled maintenance window tomorrow at 2 AM",
        timestamp: "3 hours ago",
        read: false,
        priority: "medium",
      },
      {
        id: "3",
        type: "system",
        title: "Performance Alert",
        message: "High load detected in MIT college system",
        timestamp: "1 day ago",
        read: true,
        priority: "low",
        actionUrl: `${basePath}`,
      },
    ];
  }

  if (role === "admin") {
    return [
      {
        id: "1",
        type: "task",
        title: "New Mentor Application",
        message: "Dr. Emily Chen has applied to be a mentor",
        timestamp: "2 hours ago",
        read: false,
        priority: "high",
        actionUrl: `${basePath}/mentors`,
      },
      {
        id: "2",
        type: "deadline",
        title: "Batch Deadline Approaching",
        message: "2024 Batch A program ends in 5 days",
        timestamp: "5 hours ago",
        read: false,
        priority: "medium",
        actionUrl: `${basePath}/batches`,
      },
      {
        id: "3",
        type: "mention",
        title: "Mentor Feedback Required",
        message: "Prof. Sarah Johnson needs approval for new program",
        timestamp: "1 day ago",
        read: true,
        priority: "low",
        actionUrl: `${basePath}/programs`,
      },
    ];
  }

  if (role === "mentor") {
    return [
      {
        id: "1",
        type: "comment",
        title: "Mentee Question",
        message: "Alice Williams asked a question on Task 4",
        timestamp: "1 hour ago",
        read: false,
        priority: "high",
        actionUrl: `${basePath}/task/4`,
      },
      {
        id: "2",
        type: "task",
        title: "Task Completed",
        message: "Bob Chen completed 'Database Schema Design'",
        timestamp: "3 hours ago",
        read: false,
        priority: "medium",
        actionUrl: `${basePath}/mentees`,
      },
      {
        id: "3",
        type: "deadline",
        title: "Review Pending",
        message: "3 tasks waiting for your review",
        timestamp: "1 day ago",
        read: true,
        priority: "high",
        actionUrl: `${basePath}/programs`,
      },
    ];
  }

  // mentee
  return [
    {
      id: "1",
      type: "task",
      title: "New Task Assigned",
      message: "You have been assigned to 'Implement User Authentication'",
      timestamp: "2 hours ago",
      read: false,
      priority: "high",
      actionUrl: `${basePath}/task/1`,
    },
    {
      id: "2",
      type: "comment",
      title: "Mentor Feedback",
      message: "Prof. Sarah Johnson commented on your task",
      timestamp: "5 hours ago",
      read: false,
      priority: "medium",
      actionUrl: `${basePath}/task/2`,
    },
    {
      id: "3",
      type: "deadline",
      title: "Upcoming Deadline",
      message: "Task 'Database Schema Design' is due tomorrow",
      timestamp: "1 day ago",
      read: false,
      priority: "high",
      actionUrl: `${basePath}/programs`,
    },
  ];
}

function getQuickActions(
  role: string, 
  basePath: string
): QuickAction[] {
  //todo: remove mock functionality - Replace with real quick actions based on role
  
  if (role === "superadmin") {
    return [
      {
        id: "add-college",
        label: "Add New College",
        icon: Plus,
        description: "Register a new college in the system",
        path: `${basePath}/colleges`,
      },
      {
        id: "view-reports",
        label: "View System Reports",
        icon: FileText,
        description: "Check system-wide performance metrics",
        path: `${basePath}/reports`,
      },
      {
        id: "settings",
        label: "System Settings",
        icon: AlertCircle,
        description: "Configure system-wide settings",
        path: `${basePath}/settings`,
      },
    ];
  }

  if (role === "admin") {
    return [
      {
        id: "add-mentor",
        label: "Add New Mentor",
        icon: Users,
        description: "Register a new mentor to your college",
        path: `${basePath}/mentors`,
      },
      {
        id: "create-program",
        label: "Create Program",
        icon: Plus,
        description: "Start a new mentorship program",
        path: `${basePath}/programs`,
      },
      {
        id: "view-batches",
        label: "Manage Batches",
        icon: Calendar,
        description: "View and manage student batches",
        path: `${basePath}/batches`,
      },
      {
        id: "view-reports",
        label: "View Reports",
        icon: FileText,
        description: "Check college performance metrics",
        path: `${basePath}/reports`,
      },
    ];
  }

  if (role === "mentor") {
    return [
      {
        id: "view-mentees",
        label: "View My Mentees",
        icon: Users,
        description: "See all mentees you're guiding",
        path: `${basePath}/mentees`,
      },
      {
        id: "view-programs",
        label: "View Programs",
        icon: FileText,
        description: "See your assigned programs",
        path: `${basePath}/programs`,
      },
      {
        id: "view-reports",
        label: "Performance Reports",
        icon: Calendar,
        description: "Check mentee progress reports",
        path: `${basePath}/reports`,
      },
    ];
  }

  // mentee
  return [
    {
      id: "view-progress",
      label: "View My Progress",
      icon: CheckCircle2,
      description: "Check your learning progress",
      path: `${basePath}`,
    },
    {
      id: "view-programs",
      label: "My Programs",
      icon: FileText,
      description: "See your enrolled programs",
      path: `${basePath}/programs`,
    },
    {
      id: "view-reports",
      label: "My Reports",
      icon: Calendar,
      description: "View your performance reports",
      path: `${basePath}/reports`,
    },
  ];
}
