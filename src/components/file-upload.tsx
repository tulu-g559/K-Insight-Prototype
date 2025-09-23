'use client';

import {useState, DragEvent, useRef, ChangeEvent, useEffect} from 'react';
import {Button} from './ui/button';
import {cn} from '@/lib/utils';
import {Progress} from './ui/progress';
import {UploadCloud, File as FileIcon, CheckCircle, Send, Loader2} from 'lucide-react';
import {classifyDocumentDepartmentTags} from '@/ai/flows/classify-document-department-tags';
import {Badge} from './ui/badge';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from './ui/select';
import {Department} from '@/types';

interface UploadableFile {
  file: File;
  id: string;
  progress: number;
  status: 'pending' | 'uploading' | 'processing' | 'complete' | 'error';
  departmentTags: string[];
  selectedDepartment?: Department;
  sent?: boolean;
}

const DEPARTMENTS: Department[] = ["Engineering", "Procurement", "HR", "Finance", "Operations", "Admin", "Legal", "Marketing"];


export function FileUpload() {
  const [files, setFiles] = useState<UploadableFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (selectedFiles: FileList | null) => {
    if (selectedFiles) {
      const newFiles = Array.from(selectedFiles).map(file => ({
        file,
        id: `${file.name}-${file.lastModified}`,
        progress: 0,
        status: 'pending' as const,
        departmentTags: [],
      }));
      setFiles(prev => [...prev, ...newFiles]);
    }
  };
  
  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files);
  };
  
  const onFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    handleFileChange(e.target.files);
  };

  const readFileAsText = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsText(file);
    });
  };

  const startUpload = async () => {
    setFiles(prevFiles =>
      prevFiles.map(f => (f.status === 'pending' ? {...f, status: 'uploading'} : f))
    );

    const uploadingFiles = files.filter(f => f.status === 'pending');
    
    for (const uploadableFile of uploadingFiles) {
        // Simulate file upload progress
        const progressInterval = setInterval(() => {
            setFiles(prevFiles =>
            prevFiles.map(f => {
                if (f.id === uploadableFile.id && f.progress < 100) {
                const newProgress = f.progress + 20;
                return {...f, progress: newProgress > 100 ? 100 : newProgress};
                }
                return f;
            })
            );
        }, 200);

        await new Promise(resolve => setTimeout(resolve, 1000));
        clearInterval(progressInterval);
        
        setFiles(prevFiles =>
            prevFiles.map(f => (f.id === uploadableFile.id ? {...f, progress: 100, status: 'processing'} : f))
        );

        // Classify document
        try {
            const text = await readFileAsText(uploadableFile.file);
            const result = await classifyDocumentDepartmentTags({ text });
            setFiles(prevFiles =>
                prevFiles.map(f =>
                f.id === uploadableFile.id ? {...f, departmentTags: result.departments, status: 'complete'} : f
                )
            );
        } catch (error) {
            console.error("Failed to classify document:", error);
            setFiles(prevFiles =>
                prevFiles.map(f => (f.id === uploadableFile.id ? {...f, status: 'error'} : f))
            );
        }
    }
  };
  
  const handleDepartmentSelect = (fileId: string, department: Department) => {
    setFiles(prevFiles => prevFiles.map(f => f.id === fileId ? {...f, selectedDepartment: department} : f));
  };
  
  const handleSend = (fileId: string) => {
    // Here you would implement the logic to send the document.
    // For now, we'll just mark it as sent.
    console.log(`Sending file ${fileId} to selected department.`);
    setFiles(prevFiles => prevFiles.map(f => f.id === fileId ? {...f, sent: true} : f));
  };


  return (
    <div className="space-y-6">
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        className={cn(
          'flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 text-center transition-colors cursor-pointer',
          isDragging ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'
        )}
      >
        <UploadCloud className="h-12 w-12 text-muted-foreground" />
        <p className="mt-4 font-semibold">
          Drag & drop files here, or click to select files
        </p>
        <p className="text-sm text-muted-foreground">
          Supported formats: PDF, Word, Images, Scans
        </p>
        <input
          type="file"
          ref={fileInputRef}
          onChange={onFileSelect}
          multiple
          className="hidden"
        />
      </div>

      {files.length > 0 && (
        <div className="space-y-4 rounded-lg border p-4">
          <h3 className="font-semibold">Selected Files</h3>
          <ul className="space-y-4">
            {files.map(uploadableFile => (
              <li key={uploadableFile.id} className="flex items-center gap-4 p-2 rounded-md bg-card-foreground/5">
                <FileIcon className="h-6 w-6 text-muted-foreground" />
                <div className="flex-1 space-y-2">
                  <p className="text-sm font-medium">{uploadableFile.file.name}</p>
                   {(uploadableFile.status === 'uploading' || uploadableFile.status === 'processing' || uploadableFile.status === 'pending') && (
                     <Progress value={uploadableFile.progress} className="h-2" />
                   )}
                   {uploadableFile.status === 'complete' && (
                     <div className="space-y-2">
                       <div className="flex items-center gap-2">
                         <span className="text-sm font-medium">Detected Departments:</span>
                         {uploadableFile.departmentTags.map(tag => (
                           <Badge key={tag} variant="secondary">{tag}</Badge>
                         ))}
                       </div>
                       <div className="flex items-center gap-2">
                         <Select onValueChange={(value) => handleDepartmentSelect(uploadableFile.id, value as Department)}>
                           <SelectTrigger className="w-[180px]">
                             <SelectValue placeholder="Send to department" />
                           </SelectTrigger>
                           <SelectContent>
                             {DEPARTMENTS.map(dep => (
                               <SelectItem key={dep} value={dep}>{dep}</SelectItem>
                             ))}
                           </SelectContent>
                         </Select>
                         <Button size="sm" onClick={() => handleSend(uploadableFile.id)} disabled={!uploadableFile.selectedDepartment || uploadableFile.sent}>
                           {uploadableFile.sent ? <CheckCircle className="mr-2 h-4 w-4"/> : <Send className="mr-2 h-4 w-4" />}
                           {uploadableFile.sent ? 'Sent' : 'Send'}
                         </Button>
                       </div>
                     </div>
                   )}
                </div>
                 {uploadableFile.status === 'pending' && <p className="text-sm font-semibold w-24 text-right">Pending</p>}
                {uploadableFile.status === 'uploading' && <p className="text-sm font-semibold w-24 text-right">{uploadableFile.progress}%</p>}
                {uploadableFile.status === 'processing' && <div className="flex items-center gap-2 w-24 justify-end"><Loader2 className="h-4 w-4 animate-spin" /><span>AI</span></div>}
                {uploadableFile.status === 'complete' && <CheckCircle className="h-6 w-6 text-green-500" />}
                {uploadableFile.status === 'error' && <p className="text-sm font-semibold text-destructive w-24 text-right">Error</p>}
              </li>
            ))}
          </ul>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setFiles([])}>Clear</Button>
            <Button onClick={startUpload} disabled={files.every(f => f.status !== 'pending')}>
              <UploadCloud className="mr-2 h-4 w-4" />
              Start Upload & Process
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
