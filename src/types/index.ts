export type UserRole = 'Admin' | 'Manager' | 'Department User';

export interface User {
  uid: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: UserRole;
  department?: Department;
}

export type Urgency = 'High' | 'Medium' | 'Low';
export type Department = 'HR' | 'Engineering' | 'Finance' | 'Legal' | 'Marketing' | 'Procurement' | 'Operations' | 'Admin';

export interface Document {
  id: string;
  title: string;
  uploader: {
    name: string;
    id: string;
  };
  department: Department;
  uploadTimestamp: number;
  summary: string;
  actionableItems: string[];
  urgency: Urgency;
  originalFileUrl: string;
}

export interface Task {
  id: string;
  documentId: string;
  documentTitle: string;
  task: string;
  assignedTo: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  dueDate?: number;
}
