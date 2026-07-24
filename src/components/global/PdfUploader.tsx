'use client';
import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';

interface FileUploaderProps {
    onFileProcessed: (data: {
        filename: string;
        text: string;
        size: number;
        fileType: string;
    }) => void;
}

export default function FileUploader({ onFileProcessed }: FileUploaderProps) {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const onDrop = useCallback(async (acceptedFiles: File[]) => {
        if (acceptedFiles.length === 0) return;

        const file = acceptedFiles[0];
        setUploading(true);
        setError(null);

        try {
            const formData = new FormData();
            formData.append('file', file);

            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to upload file');
            }

            const data = await response.json();
            onFileProcessed(data); // 🔥 Call parent handler with result
        } catch (err) {
            console.error('Upload error:', err);
            setError(err instanceof Error ? err.message : 'Unknown error occurred');
        } finally {
            setUploading(false);
        }
    }, [onFileProcessed]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/pdf': ['.pdf'],
            'text/plain': ['.txt'],
        },
        maxFiles: 1,
    });

    return (
        <div className="container mx-auto p-4 w-full">
            <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer 
        ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}
            >
                <input {...getInputProps()} />
                {isDragActive ? (
                    <p className="text-blue-500">Drop your file here...</p>
                ) : (
                    <div>
                        <p className="mb-2">Drag & drop a file here, or click to select</p>
                        <p className="text-sm text-gray-500">
                            Supported formats: .pdf, .txt
                        </p>
                    </div>
                )}
            </div>

            {uploading && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <p className="text-blue-600">Processing file...</p>
                </div>
            )}

            {error && (
                <div className="mt-4 p-4 bg-red-50 rounded-lg">
                    <p className="text-red-600">{error}</p>
                </div>
            )}
        </div>
    );
}
