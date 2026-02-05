import React, { useState } from 'react';
import FileUpload from '../components/ui/FileUpload';

export default function TestUploadPage() {
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="page-container">
      <main className="main-content">
        <div className="card">
          <h1 className="title">File Upload Component Test</h1>
          <p className="description">
            This is a demonstration of the reusable, branded File Upload component.
          </p>

          <div className="upload-section">
            <FileUpload
              onFileSelect={(selectedFile) => setFile(selectedFile)}
              currentFile={file}
              accept="image/*,application/pdf"
              maxSizeMB={5}
            />
          </div>

          {file && (
            <div className="result-section">
              <h3 className="result-title">File Selected Successfully</h3>
              <div className="file-card">
                <div className="file-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
                    <polyline points="13 2 13 9 20 9"></polyline>
                  </svg>
                </div>
                <div className="file-info">
                  <p className="file-name">{file.name}</p>
                  <div className="file-meta">
                    <span className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                    <span className="separator">•</span>
                    <span className="file-type">{file.type || 'Unknown type'}</span>
                  </div>
                </div>
                <div className="check-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <style jsx>{`
        .page-container {
          min-height: 100vh;
          background-color: #F4F4F4;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          padding: 20px;
        }

        .main-content {
          max-width: 600px;
          margin: 40px auto;
        }

        .card {
          background: #FFFFFF;
          border-radius: 24px;
          padding: 40px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
        }

        .title {
          font-size: 24px;
          font-weight: 700;
          color: #1A3A86;
          margin: 0 0 8px 0;
          text-align: center;
        }

        .description {
          color: #666666;
          margin-bottom: 32px;
          line-height: 1.5;
          text-align: center;
        }

        .upload-section {
          margin-bottom: 32px;
        }

        .result-section {
          animation: slideUp 0.3s ease-out;
        }

        .result-title {
          font-size: 16px;
          font-weight: 600;
          color: #20B59A;
          margin: 0 0 16px 0;
          text-align: center;
        }

        .file-card {
          display: flex;
          align-items: center;
          gap: 16px;
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 16px;
          padding: 16px;
          transition: all 0.2s;
        }

        .file-card:hover {
          border-color: #1A3A86;
          box-shadow: 0 4px 12px rgba(26, 58, 134, 0.05);
        }

        .file-icon {
          width: 48px;
          height: 48px;
          background: #E0E7FF;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #1A3A86;
        }

        .file-info {
          flex: 1;
        }

        .file-name {
          font-size: 15px;
          font-weight: 600;
          color: #333333;
          margin: 0 0 4px 0;
        }

        .file-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #666666;
        }

        .separator {
          color: #CBD5E1;
        }

        .check-icon {
          width: 32px;
          height: 32px;
          background: #D1FAE5;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #059669;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
