import { DataTable, Badge, Avatar, AvatarFallback } from '../DataTable';

export default function DataTableExample() {
  const mockData = [
    { id: '1', name: 'Alice Smith', role: 'Mentor', tasks: 24, completed: 18, status: 'active' },
    { id: '2', name: 'Bob Johnson', role: 'Mentee', tasks: 12, completed: 8, status: 'active' },
    { id: '3', name: 'Carol White', role: 'Mentor', tasks: 31, completed: 25, status: 'active' },
    { id: '4', name: 'David Brown', role: 'Mentee', tasks: 8, completed: 3, status: 'blocked' },
  ];

  const columns = [
    {
      key: 'name',
      label: 'Name',
      render: (name: string) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback>{name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <span className="font-medium">{name}</span>
        </div>
      ),
    },
    { key: 'role', label: 'Role' },
    { key: 'tasks', label: 'Total Tasks' },
    { key: 'completed', label: 'Completed' },
    {
      key: 'status',
      label: 'Status',
      render: (status: string) => (
        <Badge variant={status === 'active' ? 'default' : 'destructive'}>
          {status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="p-6 bg-background">
      <DataTable
        columns={columns}
        data={mockData}
        onRowClick={(row) => console.log('Row clicked:', row.name)}
        actions={[
          { label: 'View Details', onClick: (row) => console.log('View:', row.name) },
          { label: 'Edit', onClick: (row) => console.log('Edit:', row.name) },
          { label: 'Delete', onClick: (row) => console.log('Delete:', row.name) },
        ]}
      />
    </div>
  );
}
