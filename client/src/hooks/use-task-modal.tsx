import { createContext, useContext, useState, ReactNode } from 'react';

interface TaskModalContextType {
  taskId: string | null;
  isOpen: boolean;
  openTask: (taskId: string) => void;
  closeTask: () => void;
}

const TaskModalContext = createContext<TaskModalContextType | undefined>(undefined);

export function TaskModalProvider({ children }: { children: ReactNode }) {
  const [taskId, setTaskId] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openTask = (id: string) => {
    setTaskId(id);
    setIsOpen(true);
  };

  const closeTask = () => {
    setIsOpen(false);
    setTimeout(() => setTaskId(null), 300); // Delay to allow animation
  };

  return (
    <TaskModalContext.Provider value={{ taskId, isOpen, openTask, closeTask }}>
      {children}
    </TaskModalContext.Provider>
  );
}

export function useTaskModal() {
  const context = useContext(TaskModalContext);
  if (context === undefined) {
    throw new Error('useTaskModal must be used within a TaskModalProvider');
  }
  return context;
}
