import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  FolderKanban, 
  Settings,
  Building2,
  LogOut,
  ChevronDown,
  BarChart3,
  Layers,
  UserCog,
  CheckSquare,
  UserCheck
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link, useLocation } from "wouter";

interface AppSidebarProps {
  role: "superadmin" | "admin" | "mentor" | "mentee";
  userName: string;
  userEmail: string;
  collegeName?: string;
}

export function AppSidebar({ role, userName, userEmail, collegeName }: AppSidebarProps) {
  const [location] = useLocation();
  const { state } = useSidebar();

  const getMenuItems = () => {
    const baseUrl = collegeName ? `/${collegeName.toLowerCase()}` : '';
    
    switch (role) {
      case "superadmin":
        return [
          { title: "Dashboard", icon: LayoutDashboard, url: "/superadmin" },
          { title: "Colleges", icon: Building2, url: "/superadmin/colleges" },
          { title: "Reports", icon: BarChart3, url: "/superadmin/reports" },
          { title: "Settings", icon: Settings, url: "/superadmin/settings" },
        ];
      case "admin":
        return [
          { title: "Dashboard", icon: LayoutDashboard, url: `${baseUrl}/admin` },
          { title: "Batches", icon: Layers, url: `${baseUrl}/admin/batches` },
          { title: "Programs", icon: FolderKanban, url: `${baseUrl}/admin/programs` },
          { title: "1-to-1 Management", icon: UserCheck, url: `${baseUrl}/admin/one-to-one` },
          { title: "Reports", icon: BarChart3, url: `${baseUrl}/admin/reports` },
          { title: "Settings", icon: Settings, url: `${baseUrl}/admin/settings` },
        ];
      case "mentor":
        return [
          { title: "Dashboard", icon: LayoutDashboard, url: `${baseUrl}/mentor` },
          { title: "My Tasks", icon: CheckSquare, url: `${baseUrl}/mentor/my-tasks` },
          { title: "My Mentees", icon: Users, url: `${baseUrl}/mentor/mentees` },
          { title: "Programs", icon: FolderKanban, url: `${baseUrl}/mentor/programs` },
          { title: "Reports", icon: BarChart3, url: `${baseUrl}/mentor/reports` },
          { title: "Settings", icon: Settings, url: `${baseUrl}/mentor/settings` },
        ];
      case "mentee":
        return [
          { title: "Dashboard", icon: LayoutDashboard, url: `${baseUrl}/mentee` },
          { title: "My Tasks", icon: CheckSquare, url: `${baseUrl}/mentee/my-tasks` },
          { title: "My Mentor", icon: UserCheck, url: `${baseUrl}/mentee/my-mentor` },
          { title: "Programs", icon: FolderKanban, url: `${baseUrl}/mentee/programs` },
          { title: "Reports", icon: BarChart3, url: `${baseUrl}/mentee/reports` },
          { title: "Settings", icon: Settings, url: `${baseUrl}/mentee/settings` },
        ];
    }
  };

  const menuItems = getMenuItems();

  const getRoleLabel = () => {
    switch (role) {
      case "superadmin": return "Super Admin";
      case "admin": return "College Admin";
      case "mentor": return "Mentor";
      case "mentee": return "Mentee";
    }
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-md bg-primary flex items-center justify-center">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          {state === "expanded" && (
            <div>
              <h2 className="text-lg font-semibold">MentoDesk</h2>
              {collegeName && <p className="text-xs text-muted-foreground">{collegeName}</p>}
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url} data-testid={`nav-${item.title.toLowerCase()}`}>
                    <Link href={item.url}>
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-full justify-start gap-3 h-auto p-3" data-testid="button-user-menu">
              <Avatar className="h-9 w-9">
                <AvatarImage src="" alt={userName} />
                <AvatarFallback>{userName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              {state === "expanded" && (
                <div className="flex-1 text-left overflow-hidden">
                  <p className="text-sm font-medium truncate">{userName}</p>
                  <p className="text-xs text-muted-foreground truncate">{getRoleLabel()}</p>
                </div>
              )}
              {state === "expanded" && <ChevronDown className="h-4 w-4 ml-auto" />}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem data-testid="menu-logout">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
