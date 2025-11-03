import { TaskBoard } from '../TaskBoard';

export default function TaskBoardExample() {
  const mockColumns = [
    {
      id: 'todo',
      title: 'To Do',
      tasks: [
        {
          id: '1',
          title: 'Design landing page',
          description: 'Create a modern landing page with hero section and features',
          priority: 'high' as const,
          deadline: 'Dec 28',
          assignee: { name: 'Alice Smith' },
          attachments: 2,
          comments: 3,
        },
        {
          id: '2',
          title: 'Research competitors',
          description: 'Analyze top 5 competitors in the market',
          priority: 'medium' as const,
          deadline: 'Dec 30',
          assignee: { name: 'Bob Johnson' },
        },
      ],
    },
    {
      id: 'inprogress',
      title: 'In Progress',
      tasks: [
        {
          id: '3',
          title: 'Implement authentication',
          description: 'Add user login and registration functionality',
          priority: 'high' as const,
          deadline: 'Dec 26',
          assignee: { name: 'Carol White' },
          attachments: 1,
        },
      ],
    },
    {
      id: 'review',
      title: 'Review',
      tasks: [
        {
          id: '4',
          title: 'Update database schema',
          description: 'Add new fields for user profiles',
          priority: 'low' as const,
          assignee: { name: 'David Brown' },
          comments: 5,
        },
      ],
    },
    {
      id: 'completed',
      title: 'Completed',
      tasks: [
        {
          id: '5',
          title: 'Setup CI/CD pipeline',
          description: 'Configure automated testing and deployment',
          priority: 'medium' as const,
          assignee: { name: 'Eve Davis' },
        },
      ],
    },
  ];

  return (
    <div className="p-6 bg-background">
      <TaskBoard
        columns={mockColumns}
        onTaskClick={(task) => console.log('Task clicked:', task.title)}
        onTaskMove={(taskId, columnId) => console.log('Task moved:', taskId, 'to', columnId)}
      />
    </div>
  );
}
