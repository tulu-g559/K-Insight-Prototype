# **App Name**: K-Sight

## Core Features:

- Login/Signup: Enable users to log in and sign up using Firebase Authentication (Google, email/password).
- Role-Based Access: Implement role-based access control (Admin, Department User, Manager).
- Document Upload: Provide a UI for drag-and-drop or file upload (PDF, Word, Images, Scans); storing original documents in Firebase Storage and metadata in Firestore.
- AI Summarization & Actionables: Use Gemini 2.0 flash to summarize documents, extract actionable lines (tasks, deadlines, compliance), and classify document department tags.
- Action Logger: Each document card shows actions; log those actions to Firestore under doc_actions/{docID}.
- Dashboard Display: Display a dashboard with summaries, actionables, and document links based on user roles.
- Smart Search: Enable users to search by keyword to retrieve relevant summaries and documents. The LLM acts as a tool, augmenting the search with synonyms, semantic matches, etc.

## Style Guidelines:

- Primary color: Dark Blue (#3F51B5) for a professional and trustworthy feel.
- Background color: Very light grey (#F5F5F5) for a clean, corporate backdrop.
- Accent color: Orange (#FF9800) for calls to action and important notifications, giving prominence against the blue.
- Body and headline font: 'Inter' sans-serif font for a clean and modern enterprise style.
- Use Material Design icons for a consistent and recognizable visual language.
- Employ a sidebar navigation for main sections: Dashboard, Upload, Search, Tasks, Admin.
- Use subtle animations for transitions and feedback to improve user experience.