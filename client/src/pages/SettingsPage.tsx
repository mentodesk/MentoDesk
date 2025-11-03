import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, Mail, Phone, IdCard, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SettingsPageProps {
  role: "superadmin" | "admin" | "mentor" | "mentee";
  collegeName?: string;
}

export default function SettingsPage({ role, collegeName }: SettingsPageProps) {
  const { toast } = useToast();

  //todo: remove mock functionality - get user data from API
  const mockUserData = {
    superadmin: {
      organizationId: "ADMIN-001",
      name: "System Admin",
      email: "admin@mentodesk.com",
      phone: "+1 (555) 000-0001"
    },
    admin: {
      organizationId: "MIT-ADM-001",
      name: "Dr. John Smith",
      email: "john.smith@mit.edu",
      phone: "+1 (555) 123-4567"
    },
    mentor: {
      organizationId: "MIT-MENT-001",
      name: "Prof. Sarah Johnson",
      email: "sarah.johnson@mit.edu",
      phone: "+1 (555) 234-5678"
    },
    mentee: {
      organizationId: "MIT-STU-001",
      name: "Alice Williams",
      email: "alice.williams@mit.edu",
      phone: "+1 (555) 345-6789"
    }
  };

  const userData = mockUserData[role];

  const [formData, setFormData] = useState({
    name: userData.name,
    email: userData.email,
    phone: userData.phone,
    organizationId: userData.organizationId
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleUpdateProfile = () => {
    //todo: implement profile update API call
    console.log('Profile updated:', formData);
    toast({
      title: "Profile Updated",
      description: "Your profile information has been updated successfully.",
    });
  };

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast({
        title: "Error",
        description: "New passwords do not match.",
        variant: "destructive",
      });
      return;
    }
    if (passwordData.newPassword.length < 8) {
      toast({
        title: "Error",
        description: "Password must be at least 8 characters long.",
        variant: "destructive",
      });
      return;
    }
    //todo: implement password change API call
    console.log('Password changed');
    toast({
      title: "Password Changed",
      description: "Your password has been changed successfully.",
    });
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  const getRoleLabel = () => {
    switch (role) {
      case "superadmin": return "Super Administrator";
      case "admin": return "College Administrator";
      case "mentor": return "Mentor";
      case "mentee": return "Mentee";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account settings and preferences</p>
      </div>

      <div className="grid gap-6 max-w-3xl">
        {/* Profile Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Profile Overview</CardTitle>
            <CardDescription>Your account information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-6 flex-wrap">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="text-2xl">
                  {userData.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-3">
                <div>
                  <h3 className="text-lg font-semibold">{userData.name}</h3>
                  <p className="text-sm text-muted-foreground">{getRoleLabel()}</p>
                  {collegeName && <p className="text-sm text-muted-foreground">{collegeName}</p>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <IdCard className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">ID:</span>
                    <span className="font-medium">{userData.organizationId}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{userData.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{userData.phone}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Information */}
        <Card>
          <CardHeader>
            <CardTitle>Edit Profile</CardTitle>
            <CardDescription>Update your personal information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="organization-id">Organization ID</Label>
              <Input
                id="organization-id"
                value={formData.organizationId}
                disabled
                className="bg-muted"
                data-testid="input-organization-id"
              />
              <p className="text-xs text-muted-foreground">Organization ID cannot be changed</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                data-testid="input-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                data-testid="input-email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                data-testid="input-phone"
              />
            </div>
            <Button onClick={handleUpdateProfile} data-testid="button-update-profile">
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Password Change */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Change Password
            </CardTitle>
            <CardDescription>Update your password to keep your account secure</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="current-password">Current Password</Label>
              <Input
                id="current-password"
                type="password"
                placeholder="Enter current password"
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                data-testid="input-current-password"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">New Password</Label>
              <Input
                id="new-password"
                type="password"
                placeholder="Enter new password (min. 8 characters)"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                data-testid="input-new-password"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm New Password</Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="Confirm new password"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                data-testid="input-confirm-password"
              />
            </div>
            <Button onClick={handleChangePassword} data-testid="button-change-password">
              Change Password
            </Button>
          </CardContent>
        </Card>

        {/* Role-specific Settings */}
        {role === "admin" && collegeName && (
          <Card>
            <CardHeader>
              <CardTitle>College Administration</CardTitle>
              <CardDescription>Additional settings for {collegeName}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm space-y-2">
                <p className="text-muted-foreground">
                  As a College Administrator, you have access to manage mentors, mentees, programs, and 1-to-1 pairings for {collegeName}.
                </p>
                <div className="pt-2">
                  <p className="font-medium">Your Permissions:</p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground mt-1">
                    <li>Manage batches and cohorts</li>
                    <li>Add and manage mentors and mentees</li>
                    <li>Create and oversee programs</li>
                    <li>Set up 1-to-1 mentor-mentee pairings</li>
                    <li>View and generate reports</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {role === "mentor" && (
          <Card>
            <CardHeader>
              <CardTitle>Mentor Settings</CardTitle>
              <CardDescription>Manage your mentorship preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm space-y-2">
                <p className="text-muted-foreground">
                  As a Mentor, you can manage your personal tasks, view assigned mentees, participate in programs, and track mentee performance.
                </p>
                <div className="pt-2">
                  <p className="font-medium">Your Capabilities:</p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground mt-1">
                    <li>Manage your personal task board</li>
                    <li>View and guide your assigned mentees</li>
                    <li>Create and assign tasks in programs and 1-to-1 pairings</li>
                    <li>Track mentee progress and performance</li>
                    <li>Provide feedback and support</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {role === "mentee" && (
          <Card>
            <CardHeader>
              <CardTitle>Mentee Settings</CardTitle>
              <CardDescription>Manage your learning preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm space-y-2">
                <p className="text-muted-foreground">
                  As a Mentee, you can track your tasks, connect with your mentor, participate in programs, and monitor your progress.
                </p>
                <div className="pt-2">
                  <p className="font-medium">Your Features:</p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground mt-1">
                    <li>Manage your personal task board</li>
                    <li>View and communicate with your mentor</li>
                    <li>Access program materials and tasks</li>
                    <li>Track your performance metrics</li>
                    <li>View your progress reports</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
