import {FileUpload} from '@/components/file-upload';

export default function UploadPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Upload Documents</h1>
        <p className="text-muted-foreground">
          Drag and drop files or click to select them for AI processing.
        </p>
      </header>
      <FileUpload />
    </div>
  );
}
