import type {User, Document, Task} from '@/types';

export const MOCK_USERS: User[] = [
  {
    uid: '1',
    name: 'Admin User',
    email: 'admin@ksight.com',
    role: 'Admin',
    avatarUrl: 'https://i.pravatar.cc/150?u=admin@ksight.com',
  },
  {
    uid: '2',
    name: 'Manager User',
    email: 'manager@ksight.com',
    role: 'Manager',
    avatarUrl: 'https://i.pravatar.cc/150?u=manager@ksight.com',
  },
  {
    uid: '3',
    name: 'Engineer User',
    email: 'engineer@ksight.com',
    role: 'Department User',
    avatarUrl: 'https://i.pravatar.cc/150?u=engineer@ksight.com',
  },
];

export const MOCK_DOCUMENTS: Document[] = [
  {
    id: 'doc_1',
    title: 'Q3 2024 Financial Report',
    uploader: {name: 'Priya Sharma', id: 'user_4'},
    department: 'Finance',
    uploadTimestamp: new Date('2024-07-20T10:00:00Z').getTime(),
    summary:
      'The quarterly financial report shows a 15% increase in revenue, driven by strong performance in the new product line. However, operational costs have also risen by 8%, impacting net profit margins. Key recommendations include cost optimization and exploring new market segments.',
    actionableItems: [
      'Conduct a detailed review of operational expenditures by Aug 15th.',
      'Prepare a market expansion proposal for the leadership team by Sept 1st.',
      'File compliance form 8-K before the end of the quarter.',
    ],
    urgency: 'High',
    originalFileUrl: '#',
  },
  {
    id: 'doc_2',
    title: 'New HR Onboarding Policy',
    uploader: {name: 'Anil Kumar', id: 'user_5'},
    department: 'HR',
    uploadTimestamp: new Date('2024-07-19T14:30:00Z').getTime(),
    summary:
      'This document outlines the revised onboarding process for all new hires, effective August 1st. It introduces a buddy system, a 90-day review cycle, and mandatory compliance training modules. The goal is to improve employee retention and accelerate productivity.',
    actionableItems: [
      'All hiring managers to undergo training on the new policy by July 28th.',
      'Update the internal HR portal with the new documentation.',
      'Communicate changes to all employees via company-wide email.',
    ],
    urgency: 'Medium',
    originalFileUrl: '#',
  },
  {
    id: 'doc_3',
    title: 'Project Phoenix Architecture',
    uploader: {name: 'Engineer User', id: '3'},
    department: 'Engineering',
    uploadTimestamp: new Date('2024-07-18T09:00:00Z').getTime(),
    summary:
      'The technical architecture document for Project Phoenix details the microservices-based approach using Kubernetes and a serverless backend. It covers the API design, database schema, and deployment strategy on Google Cloud Platform.',
    actionableItems: [
      'Finalize the API gateway configuration by end of sprint.',
      'Provision the staging environment on GCP.',
      'Conduct a security review of the authentication service.',
    ],
    urgency: 'Medium',
    originalFileUrl: '#',
  },
  {
    id: 'doc_4',
    title: 'Vendor Contract Renewal - Solutions Inc.',
    uploader: {name: 'Sunita Devi', id: 'user_6'},
    department: 'Legal',
    uploadTimestamp: new Date('2024-07-17T11:00:00Z').getTime(),
    summary:
      'This is the renewal agreement for services provided by Solutions Inc. The contract term is for two years with a 5% increase in annual fees. The SLA has been updated to include 24/7 critical support. Legal review is required before execution.',
    actionableItems: [
      'Legal department to review SLA changes and liability clauses.',
      'Finance to approve the 5% budget increase.',
      'Signature required from department head by July 30th.',
    ],
    urgency: 'High',
    originalFileUrl: '#',
  },
    {
    id: 'doc_5',
    title: 'Marketing Campaign Plan - Q4',
    uploader: {name: 'Rajesh Singh', id: 'user_7'},
    department: 'Marketing',
    uploadTimestamp: new Date('2024-07-16T16:45:00Z').getTime(),
    summary:
      'The Q4 marketing plan focuses on digital channels to promote the new "Connect" feature. The budget is allocated across social media advertising, influencer collaborations, and content marketing. The primary KPI is user acquisition.',
    actionableItems: [
      'Creative team to deliver all ad assets by September 15th.',
      'Finalize influencer agreements by August 20th.',
    ],
    urgency: 'Low',
    originalFileUrl: '#',
  },
];

export const MOCK_TASKS: Task[] = [
    {
        id: 'task_1',
        documentId: 'doc_1',
        documentTitle: 'Q3 2024 Financial Report',
        task: 'Conduct a detailed review of operational expenditures.',
        assignedTo: '2', // Manager User
        status: 'In Progress',
        dueDate: new Date('2024-08-15T23:59:59Z').getTime(),
    },
    {
        id: 'task_2',
        documentId: 'doc_3',
        documentTitle: 'Project Phoenix Architecture',
        task: 'Finalize the API gateway configuration.',
        assignedTo: '3', // Engineer User
        status: 'Pending',
        dueDate: new Date('2024-07-30T23:59:59Z').getTime(),
    },
     {
        id: 'task_3',
        documentId: 'doc_3',
        documentTitle: 'Project Phoenix Architecture',
        task: 'Conduct a security review of the authentication service.',
        assignedTo: '3', // Engineer User
        status: 'Completed',
    },
    {
        id: 'task_4',
        documentId: 'doc_4',
        documentTitle: 'Vendor Contract Renewal - Solutions Inc.',
        task: 'Finance to approve the 5% budget increase.',
        assignedTo: '2', // Manager User
        status: 'Pending',
        dueDate: new Date('2024-07-28T23:59:59Z').getTime(),
    }
];
