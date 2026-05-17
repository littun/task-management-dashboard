export type Priority = 'Low' | 'Medium' | 'High';
export type Status = 'Pending' | 'Completed';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
  status: Status;
  order: number;
  createdAt: string;
}

export interface FilterOptions {
  searchQuery: string;
  status: 'All' | Status;
  priority: 'All' | Priority;
}
