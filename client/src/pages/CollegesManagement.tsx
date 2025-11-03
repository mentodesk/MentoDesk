import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Edit, Building2, ArrowLeft } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { College, CollegeAdmin, InsertCollege, InsertCollegeAdmin } from "@shared/schema";

interface CollegeWithDetails extends College {
  admins?: CollegeAdmin[];
}

export default function CollegesManagement() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isAddCollegeOpen, setIsAddCollegeOpen] = useState(false);
  const [isEditCollegeOpen, setIsEditCollegeOpen] = useState(false);
  const [selectedCollege, setSelectedCollege] = useState<CollegeWithDetails | null>(null);
  const [view, setView] = useState<'list' | 'details'>('list');

  const [formData, setFormData] = useState({
    logo: '',
    name: '',
    code: '',
    status: 'active' as 'active' | 'inactive',
    adminName: '',
    adminOrgId: '',
    adminUsername: '',
    adminPassword: '',
    adminEmail: '',
    adminPhone: ''
  });

  const { data: colleges = [], isLoading } = useQuery<College[]>({
    queryKey: ['/api/colleges']
  });

  const { data: selectedCollegeAdmins = [] } = useQuery<CollegeAdmin[]>({
    queryKey: ['/api/colleges', selectedCollege?.id, 'admins'],
    queryFn: () => fetch(`/api/colleges/${selectedCollege?.id}/admins`).then(r => r.json()),
    enabled: !!selectedCollege?.id && view === 'details'
  });

  const createCollegeMutation = useMutation({
    mutationFn: async (data: InsertCollege) => {
      const res = await apiRequest('POST', '/api/colleges', data);
      return await res.json() as College;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/colleges'] });
      toast({ title: "College created successfully" });
      setIsAddCollegeOpen(false);
      resetForm();
    },
    onError: () => {
      toast({ title: "Failed to create college", variant: "destructive" });
    }
  });

  const createAdminMutation = useMutation({
    mutationFn: async (data: InsertCollegeAdmin) => {
      const res = await apiRequest('POST', '/api/college-admins', data);
      return await res.json() as CollegeAdmin;
    },
    onSuccess: (admin) => {
      queryClient.invalidateQueries({ queryKey: ['/api/colleges'] });
      queryClient.invalidateQueries({ queryKey: ['/api/colleges', admin.collegeId, 'admins'] });
    }
  });

  const updateCollegeMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertCollege> }) => {
      const res = await apiRequest('PATCH', `/api/colleges/${id}`, data);
      return await res.json() as College;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/colleges'] });
      toast({ title: "College updated successfully" });
      setIsEditCollegeOpen(false);
      resetForm();
    },
    onError: () => {
      toast({ title: "Failed to update college", variant: "destructive" });
    }
  });

  const filteredColleges = colleges.filter(college => {
    const matchesSearch = college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         college.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || college.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddCollege = async () => {
    if (!formData.name || !formData.code) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }

    const collegeData: InsertCollege = {
      name: formData.name,
      code: formData.code,
      logo: formData.logo || null,
      status: formData.status
    };

    const college = await createCollegeMutation.mutateAsync(collegeData);

    if (formData.adminName && formData.adminUsername && formData.adminPassword && formData.adminEmail) {
      const adminData: InsertCollegeAdmin = {
        collegeId: college.id,
        organizationId: formData.adminOrgId || `${formData.code}-ADM-001`,
        name: formData.adminName,
        username: formData.adminUsername,
        password: formData.adminPassword,
        email: formData.adminEmail,
        phone: formData.adminPhone || null
      };
      await createAdminMutation.mutateAsync(adminData);
    }
  };

  const handleEditCollege = () => {
    if (!selectedCollege) return;

    updateCollegeMutation.mutate({
      id: selectedCollege.id,
      data: {
        name: formData.name,
        code: formData.code,
        logo: formData.logo || null,
        status: formData.status
      }
    });
  };

  const resetForm = () => {
    setFormData({
      logo: '',
      name: '',
      code: '',
      status: 'active',
      adminName: '',
      adminOrgId: '',
      adminUsername: '',
      adminPassword: '',
      adminEmail: '',
      adminPhone: ''
    });
  };

  const openEditDialog = (college: College) => {
    setSelectedCollege(college);
    setFormData({
      logo: college.logo || '',
      name: college.name,
      code: college.code,
      status: college.status as 'active' | 'inactive',
      adminName: '',
      adminOrgId: '',
      adminUsername: '',
      adminPassword: '',
      adminEmail: '',
      adminPhone: ''
    });
    setIsEditCollegeOpen(true);
  };

  const viewCollegeDetails = (college: College) => {
    setSelectedCollege(college);
    setView('details');
  };

  if (view === 'details' && selectedCollege) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <Button 
              variant="ghost" 
              onClick={() => setView('list')}
              data-testid="button-back-to-list"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Colleges
            </Button>
            <h1 className="text-2xl font-semibold mt-2">{selectedCollege.name}</h1>
            <p className="text-muted-foreground">College Code: {selectedCollege.code}</p>
          </div>
          <Button 
            onClick={() => openEditDialog(selectedCollege)}
            data-testid="button-edit-college-details"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit College
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant={selectedCollege.status === 'active' ? 'default' : 'secondary'}>
                {selectedCollege.status}
              </Badge>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Admins</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{selectedCollegeAdmins.length}</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>College Administrators</CardTitle>
            <CardDescription>List of administrators managing this college</CardDescription>
          </CardHeader>
          <CardContent>
            {selectedCollegeAdmins.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No administrators assigned yet
              </div>
            ) : (
              <div className="space-y-4">
                {selectedCollegeAdmins.map((admin) => (
                  <Card key={admin.id} className="hover-elevate">
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm text-muted-foreground">Organization ID</div>
                          <div className="font-medium">{admin.organizationId}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Name</div>
                          <div className="font-medium">{admin.name}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Username</div>
                          <div className="font-medium">{admin.username}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Email</div>
                          <div className="font-medium">{admin.email}</div>
                        </div>
                        {admin.phone && (
                          <div>
                            <div className="text-sm text-muted-foreground">Phone</div>
                            <div className="font-medium">{admin.phone}</div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Colleges Management</h1>
          <p className="text-muted-foreground mt-1">Manage colleges and their administrators</p>
        </div>
        <Button onClick={() => setIsAddCollegeOpen(true)} data-testid="button-add-college">
          <Plus className="h-4 w-4 mr-2" />
          Add College
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base">Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 flex-wrap">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search colleges..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                  data-testid="input-search-college"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]" data-testid="select-status-filter">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading colleges...</div>
          ) : filteredColleges.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No colleges found</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Logo</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Name</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Code</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredColleges.map((college) => (
                    <tr 
                      key={college.id} 
                      className="border-b hover-elevate cursor-pointer"
                      onClick={() => viewCollegeDetails(college)}
                      data-testid={`row-college-${college.id}`}
                    >
                      <td className="p-4">
                        <div className="h-10 w-10 rounded bg-muted flex items-center justify-center">
                          <Building2 className="h-5 w-5 text-muted-foreground" />
                        </div>
                      </td>
                      <td className="p-4 font-medium">{college.name}</td>
                      <td className="p-4">{college.code}</td>
                      <td className="p-4">
                        <Badge variant={college.status === 'active' ? 'default' : 'secondary'}>
                          {college.status}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            openEditDialog(college);
                          }}
                          data-testid={`button-edit-${college.id}`}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isAddCollegeOpen} onOpenChange={setIsAddCollegeOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New College</DialogTitle>
            <DialogDescription>
              Enter college details and optionally assign an administrator
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="college-name">College Name *</Label>
              <Input
                id="college-name"
                placeholder="e.g., MIT College of Engineering"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                data-testid="input-college-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="college-code">College Code *</Label>
              <Input
                id="college-code"
                placeholder="e.g., MIT"
                value={formData.code}
                onChange={(e) => setFormData({...formData, code: e.target.value})}
                data-testid="input-college-code"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select 
                value={formData.status} 
                onValueChange={(value) => setFormData({...formData, status: value as 'active' | 'inactive'})}
              >
                <SelectTrigger data-testid="select-college-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="pt-4 border-t">
              <h3 className="font-semibold mb-4">Admin Details (Optional)</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-org-id">Organization ID</Label>
                  <Input
                    id="admin-org-id"
                    placeholder="e.g., MIT-ADM-001"
                    value={formData.adminOrgId}
                    onChange={(e) => setFormData({...formData, adminOrgId: e.target.value})}
                    data-testid="input-admin-org-id"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-name">Admin Name</Label>
                  <Input
                    id="admin-name"
                    placeholder="e.g., John Smith"
                    value={formData.adminName}
                    onChange={(e) => setFormData({...formData, adminName: e.target.value})}
                    data-testid="input-admin-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-username">Username</Label>
                  <Input
                    id="admin-username"
                    placeholder="e.g., john.smith"
                    value={formData.adminUsername}
                    onChange={(e) => setFormData({...formData, adminUsername: e.target.value})}
                    data-testid="input-admin-username"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-password">Password</Label>
                  <Input
                    id="admin-password"
                    type="password"
                    placeholder="Enter password"
                    value={formData.adminPassword}
                    onChange={(e) => setFormData({...formData, adminPassword: e.target.value})}
                    data-testid="input-admin-password"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Email</Label>
                  <Input
                    id="admin-email"
                    type="email"
                    placeholder="e.g., john@mit.edu"
                    value={formData.adminEmail}
                    onChange={(e) => setFormData({...formData, adminEmail: e.target.value})}
                    data-testid="input-admin-email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-phone">Phone</Label>
                  <Input
                    id="admin-phone"
                    placeholder="e.g., +1234567890"
                    value={formData.adminPhone}
                    onChange={(e) => setFormData({...formData, adminPhone: e.target.value})}
                    data-testid="input-admin-phone"
                  />
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsAddCollegeOpen(false);
                resetForm();
              }}
              data-testid="button-cancel-add"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleAddCollege}
              disabled={createCollegeMutation.isPending}
              data-testid="button-confirm-add"
            >
              {createCollegeMutation.isPending ? "Adding..." : "Add College"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isEditCollegeOpen} onOpenChange={setIsEditCollegeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit College</DialogTitle>
            <DialogDescription>
              Update college information
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-college-name">College Name</Label>
              <Input
                id="edit-college-name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                data-testid="input-edit-college-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-college-code">College Code</Label>
              <Input
                id="edit-college-code"
                value={formData.code}
                onChange={(e) => setFormData({...formData, code: e.target.value})}
                data-testid="input-edit-college-code"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-status">Status</Label>
              <Select 
                value={formData.status} 
                onValueChange={(value) => setFormData({...formData, status: value as 'active' | 'inactive'})}
              >
                <SelectTrigger data-testid="select-edit-college-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsEditCollegeOpen(false);
                resetForm();
              }}
              data-testid="button-cancel-edit"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleEditCollege}
              disabled={updateCollegeMutation.isPending}
              data-testid="button-confirm-edit"
            >
              {updateCollegeMutation.isPending ? "Updating..." : "Update College"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
