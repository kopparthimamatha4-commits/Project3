import React from 'react';
import jsPDF from 'jspdf';
import { Download } from 'lucide-react';

export default function TestPDF() {
    const downloadSimplePDF = () => {
        console.log('Creating simple PDF...');
        try {
            const doc = new jsPDF();
            doc.text('Hello World!', 10, 10);
            doc.text('This is a test PDF from D-Drive', 10, 20);
            doc.save('test.pdf');
            console.log('PDF saved successfully!');
            alert('PDF downloaded! Check your downloads folder.');
        } catch (error) {
            console.error('PDF Error:', error);
            alert(`Error: ${error}`);
        }
    };

    return (
        <div style={{ padding: '40px', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
            <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '20px' }}>
                PDF Download Test
            </h1>

            <div style={{ marginBottom: '20px' }}>
                <button
                    onClick={downloadSimplePDF}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: '#10b981',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}
                >
                    <Download size={20} />
                    Download Simple PDF
                </button>
            </div>

            <div style={{
                padding: '20px',
                backgroundColor: 'white',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                marginTop: '20px'
            }}>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px' }}>
                    Instructions:
                </h2>
                <ol style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
                    <li>Click the green button above</li>
                    <li>Check your browser console (F12) for logs</li>
                    <li>Check your Downloads folder for test.pdf</li>
                    <li>If it works, the issue is with the trip history page specifically</li>
                    <li>If it doesn't work, jsPDF isn't loading correctly</li>
                </ol>
            </div>
        </div>
    );
}
