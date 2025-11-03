import { useState } from 'react';
import { CreateTaskModal } from '../CreateTaskModal';
import { Button } from '@/components/ui/button';

export default function CreateTaskModalExample() {
  const [open, setOpen] = useState(false);

  const mockAssignees = [
    { id: '1', name: 'Alice Smith' },
    { id: '2', name: 'Bob Johnson' },
    { id: '3', name: 'Carol White' },
  ];

  return (
    <div className="p-6 bg-background">
      <Button onClick={() => setOpen(true)}>Open Create Task Modal</Button>
      <CreateTaskModal
        open={open}
        onOpenChange={setOpen}
        onSubmit={(task) => console.log('Task submitted:', task)}
        assignees={mockAssignees}
      />
    </div>
  );
}
