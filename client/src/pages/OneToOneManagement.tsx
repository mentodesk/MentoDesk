import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, UserCog, Users2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { OneToOnePairing, Mentor, Mentee, InsertOneToOnePairing } from "@shared/schema";

export default function OneToOneManagement() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isAddPairingOpen, setIsAddPairingOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    mentorId: '',
    menteeId: '',
    status: 'active' as 'active' | 'inactive',
    startDate: new Date().toISOString().split('T')[0]
  });

  const COLLEGE_ID = 'college-1';

  const { data: pairings = [], isLoading: pairingsLoading } = useQuery<OneToOnePairing[]>({
    queryKey: ['/api/colleges', COLLEGE_ID, 'one-to-one-pairings']
  });

  const { data: mentors = [], isLoading: mentorsLoading } = useQuery<Mentor[]>({
    queryKey: ['/api/colleges', COLLEGE_ID, 'mentors']
  });

  const { data: mentees = [], isLoading: menteesLoading } = useQuery<Mentee[]>({
    queryKey: ['/api/colleges', COLLEGE_ID, 'mentees']
  });

  const createPairingMutation = useMutation({
    mutationFn: async (data: InsertOneToOnePairing) => {
      const res = await apiRequest('POST', '/api/one-to-one-pairings', data);
      return await res.json() as OneToOnePairing;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/colleges', COLLEGE_ID, 'one-to-one-pairings'] });
      toast({ title: "Pairing created successfully" });
      setIsAddPairingOpen(false);
      resetForm();
    },
    onError: () => {
      toast({ title: "Failed to create pairing", variant: "destructive" });
    }
  });

  const pairingsWithDetails = pairings.map(pairing => {
    const mentor = mentors.find(m => m.id === pairing.mentorId);
    const mentee = mentees.find(m => m.id === pairing.menteeId);
    return {
      ...pairing,
      mentorName: mentor?.name || 'Unknown',
      mentorOrgId: mentor?.organizationId || 'N/A',
      menteeName: mentee?.name || 'Unknown',
      menteeOrgId: mentee?.organizationId || 'N/A'
    };
  });

  const filteredPairings = pairingsWithDetails.filter(pairing => {
    const matchesSearch = 
      pairing.mentorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pairing.menteeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pairing.mentorOrgId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pairing.menteeOrgId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || pairing.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddPairing = () => {
    if (!formData.mentorId || !formData.menteeId) {
      toast({ title: "Please select both mentor and mentee", variant: "destructive" });
      return;
    }

    const pairingData: InsertOneToOnePairing = {
      collegeId: COLLEGE_ID,
      mentorId: formData.mentorId,
      menteeId: formData.menteeId,
      status: formData.status,
      startDate: new Date(formData.startDate)
    };

    createPairingMutation.mutate(pairingData);
  };

  const resetForm = () => {
    setFormData({
      mentorId: '',
      menteeId: '',
      status: 'active',
      startDate: new Date().toISOString().split('T')[0]
    });
  };

  const activePairingsCount = pairings.filter(p => p.status === 'active').length;

  const isLoading = pairingsLoading || mentorsLoading || menteesLoading;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-semibold">1-to-1 Mentorship Management</h1>
          <p className="text-muted-foreground mt-1">Manage direct mentor-mentee pairings</p>
        </div>
        <Button onClick={() => setIsAddPairingOpen(true)} data-testid="button-add-pairing">
          <Plus className="h-4 w-4 mr-2" />
          Create Pairing
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Pairings</CardTitle>
            <Users2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pairings.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Pairings</CardTitle>
            <UserCog className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activePairingsCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Available Mentors</CardTitle>
            <UserCog className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mentors.length}</div>
          </CardContent>
        </Card>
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
                  placeholder="Search by mentor or mentee..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                  data-testid="input-search-pairing"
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
            <div className="text-center py-8 text-muted-foreground">Loading pairings...</div>
          ) : filteredPairings.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No pairings found</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Mentor</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Mentor ID</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Mentee</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Mentee ID</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Start Date</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPairings.map((pairing) => (
                    <tr 
                      key={pairing.id} 
                      className="border-b hover-elevate"
                      data-testid={`row-pairing-${pairing.id}`}
                    >
                      <td className="p-4 font-medium">{pairing.mentorName}</td>
                      <td className="p-4 text-sm text-muted-foreground">{pairing.mentorOrgId}</td>
                      <td className="p-4 font-medium">{pairing.menteeName}</td>
                      <td className="p-4 text-sm text-muted-foreground">{pairing.menteeOrgId}</td>
                      <td className="p-4 text-sm">{new Date(pairing.startDate).toLocaleDateString()}</td>
                      <td className="p-4">
                        <Badge variant={pairing.status === 'active' ? 'default' : 'secondary'}>
                          {pairing.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isAddPairingOpen} onOpenChange={setIsAddPairingOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New 1-to-1 Pairing</DialogTitle>
            <DialogDescription>
              Assign a mentor to a mentee for direct mentorship
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="mentor">Select Mentor</Label>
              <Select 
                value={formData.mentorId} 
                onValueChange={(value) => setFormData({...formData, mentorId: value})}
              >
                <SelectTrigger data-testid="select-mentor">
                  <SelectValue placeholder="Choose a mentor" />
                </SelectTrigger>
                <SelectContent>
                  {mentors.map((mentor) => (
                    <SelectItem key={mentor.id} value={mentor.id}>
                      {mentor.name} ({mentor.organizationId})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="mentee">Select Mentee</Label>
              <Select 
                value={formData.menteeId} 
                onValueChange={(value) => setFormData({...formData, menteeId: value})}
              >
                <SelectTrigger data-testid="select-mentee">
                  <SelectValue placeholder="Choose a mentee" />
                </SelectTrigger>
                <SelectContent>
                  {mentees.map((mentee) => (
                    <SelectItem key={mentee.id} value={mentee.id}>
                      {mentee.name} ({mentee.organizationId})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="start-date">Start Date</Label>
              <Input
                id="start-date"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                data-testid="input-start-date"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pairing-status">Status</Label>
              <Select 
                value={formData.status} 
                onValueChange={(value) => setFormData({...formData, status: value as 'active' | 'inactive'})}
              >
                <SelectTrigger data-testid="select-pairing-status">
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
                setIsAddPairingOpen(false);
                resetForm();
              }}
              data-testid="button-cancel-pairing"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleAddPairing}
              disabled={createPairingMutation.isPending}
              data-testid="button-confirm-pairing"
            >
              {createPairingMutation.isPending ? "Creating..." : "Create Pairing"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
