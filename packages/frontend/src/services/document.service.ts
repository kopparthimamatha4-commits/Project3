import { api } from './api';

export interface Document {
    _id: string;
    userId: string;
    type: 'license' | 'pcc' | 'vehicle_rc' | 'insurance' | 'other';
    documentNumber?: string;
    fileUrl: string;
    status: 'pending' | 'verified' | 'rejected';
    expiryDate?: Date;
    verifiedAt?: Date;
    rejectionReason?: string;
    uploadedAt: Date;
}

export interface DocumentUploadData {
    type: 'license' | 'pcc' | 'vehicle_rc' | 'insurance' | 'other';
    documentNumber?: string;
    expiryDate?: string;
    file: File;
}

export const documentService = {
    /**
     * Get all documents for current user
     */
    getDocuments: async (): Promise<{ success: boolean; documents: Document[] }> => {
        return await api.get('/driver/documents');
    },

    /**
     * Get single document by ID
     */
    getDocument: async (documentId: string): Promise<{ success: boolean; document: Document }> => {
        return await api.get(`/driver/documents/${documentId}`);
    },

    /**
     * Upload new document
     */
    uploadDocument: async (data: DocumentUploadData): Promise<{ success: boolean; document: Document }> => {
        const formData = new FormData();
        formData.append('file', data.file);
        formData.append('type', data.type);
        if (data.documentNumber) formData.append('documentNumber', data.documentNumber);
        if (data.expiryDate) formData.append('expiryDate', data.expiryDate);

        return await api.post('/driver/documents', formData);
    },

    /**
     * Update document details
     */
    updateDocument: async (documentId: string, data: { documentNumber?: string; expiryDate?: string }): Promise<{ success: boolean; document: Document }> => {
        return await api.put(`/driver/documents/${documentId}`, data);
    },

    /**
     * Delete document
     */
    deleteDocument: async (documentId: string): Promise<{ success: boolean; message: string }> => {
        return await api.delete(`/driver/documents/${documentId}`);
    },

    /**
     * Re-upload document (for rejected documents)
     */
    reuploadDocument: async (documentId: string, file: File): Promise<{ success: boolean; document: Document }> => {
        const formData = new FormData();
        formData.append('file', file);
        return await api.put(`/driver/documents/${documentId}/reupload`, formData);
    },

    /**
     * Get documents by type
     */
    getDocumentsByType: async (type: string): Promise<{ success: boolean; documents: Document[] }> => {
        return await api.get(`/driver/documents/type/${type}`);
    },

    /**
     * Check if all required documents are uploaded
     */
    checkDocumentStatus: async (): Promise<{
        success: boolean;
        hasAllDocuments: boolean;
        missing: string[];
        pending: string[];
        verified: string[];
    }> => {
        return await api.get('/driver/documents/status');
    }
};
