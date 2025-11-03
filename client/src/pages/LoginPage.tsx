import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";
import { useLocation } from "wouter";

interface LoginPageProps {
  role: "superadmin" | "admin" | "mentor" | "mentee";
  collegeName?: string;
}

export default function LoginPage({ role, collegeName }: LoginPageProps) {
  const [, setLocation] = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const getRoleTitle = () => {
    switch (role) {
      case "superadmin": return "Super Admin Login";
      case "admin": return `${collegeName} Admin Login`;
      case "mentor": return "Mentor Login";
      case "mentee": return "Mentee Login";
    }
  };

  const handleLogin = () => {
    console.log('Login attempted:', { username, role });
    // Navigate to appropriate dashboard
    if (role === "superadmin") {
      setLocation("/superadmin");
    } else if (role === "admin") {
      setLocation(`/${collegeName?.toLowerCase()}/admin`);
    } else if (role === "mentor") {
      setLocation(`/${collegeName?.toLowerCase()}/mentor`);
    } else {
      setLocation(`/${collegeName?.toLowerCase()}/mentee`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto h-12 w-12 rounded-lg bg-primary flex items-center justify-center">
            <GraduationCap className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="text-2xl">MentoDesk</CardTitle>
            <CardDescription className="mt-2">{getRoleTitle()}</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                data-testid="input-username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-testid="input-password"
              />
            </div>
            <Button type="submit" className="w-full" data-testid="button-login">
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
