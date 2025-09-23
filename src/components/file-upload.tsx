'use client';

import {useState, DragEvent, useRef, ChangeEvent} from 'react';
import {Button} from './ui/button';
import {cn} from '@/lib/utils';
import {Progress} from './ui/progress';
import {UploadCloud, File as FileIcon, CheckCircle} from 'lucide-react';

interface UploadableFile {
  file: File;
  id: string;
  progress: number;
  status: 'pending' | 'uploading' | 'complete' | 'error';
}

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

  const startUpload = () => {
    setFiles(prevFiles =>
      prevFiles.map(f => (f.status === 'pending' ? {...f, status: 'uploading'} : f))
    );

    const uploadingFiles = files.filter(f => f.status === 'pending');
    uploadingFiles.forEach(uploadableFile => {
      const interval = setInterval(() => {
        setFiles(prevFiles =>
          prevFiles.map(f => {
            if (f.id === uploadableFile.id && f.progress < 100) {
              return {...f, progress: f.progress + 10};
            }
            return f;
          })
        );
      }, 200);

      setTimeout(() => {
        clearInterval(interval);
        setFiles(prevFiles =>
          prevFiles.map(f =>
            f.id === uploadableFile.id ? {...f, progress: 100, status: 'complete'} : f
          )
        );
      }, 2200);
    });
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
          <ul className="space-y-3">
            {files.map(uploadableFile => (
              <li key={uploadableFile.id} className="flex items-center gap-4">
                <FileIcon className="h-6 w-6 text-muted-foreground" />
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium">{uploadableFile.file.name}</p>
                  <Progress value={uploadableFile.progress} className="h-2" />
                </div>
                {uploadableFile.status === 'complete' ? (
                  <CheckCircle className="h-6 w-6 text-green-500" />
                ) : (
                  <p className="text-sm font-semibold w-16 text-right">
                    {uploadableFile.progress}%
                  </p>
                )}
              </li>
            ))}
          </ul>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setFiles([])}>Clear</Button>
            <Button onClick={startUpload} disabled={files.every(f => f.status !== 'pending')}>
              <UploadCloud className="mr-2 h-4 w-4" />
              Start Upload
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
