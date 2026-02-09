import React from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { Download } from 'lucide-react';
import jsPDF from 'jspdf';

export default function TripHistorySimple() {
    const downloadInvoice = () => {
        console.log('Creating PDF...');
        try {
            const doc = new jsPDF();

            // Title
            doc.setFontSize(20);
            doc.text('D-DRIVE INVOICE', 105, 20, { align: 'center' });

            // Trip details
            doc.setFontSize(12);
            doc.text('Invoice #: TRP-001', 20, 40);
            doc.text('Date: February 9, 2026', 20, 50);
            doc.text('Time: 10:30 AM', 20, 60);

            doc.text('Passenger: John Doe', 20, 80);
            doc.text('Phone: +91 98765 43210', 20, 90);

            doc.text('Pickup: Connaught Place, New Delhi', 20, 110);
            doc.text('Drop-off: IGI Airport, Terminal 3', 20, 120);

            doc.text('Distance: 15.2 km', 20, 140);
            doc.text('Duration: 28 mins', 20, 150);

            doc.setFontSize(16);
            doc.text('Total Fare: ₹450', 20, 170);

            // Save
            doc.save('Invoice_Test.pdf');
            console.log('PDF saved!');
            alert('Invoice downloaded successfully!');
        } catch (error) {
            console.error('PDF Error:', error);
            alert(`Error: ${error}`);
        }
    };

    return (
        <div style={{ padding: '40px', backgroundColor: '#0f172a', minHeight: '100vh' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: 'white', marginBottom: '30px' }}>
                    Trip History - Simple Test
                </h1>

                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    padding: '24px',
                    marginBottom: '20px'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '4px' }}>
                                Trip #TRP-001
                            </h3>
                            <p style={{ fontSize: '14px', color: '#64748b' }}>
                                February 9, 2026 • 10:30 AM
                            </p>
                        </div>
                        <div style={{
                            backgroundColor: '#d1fae5',
                            color: '#065f46',
                            padding: '4px 12px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: 'bold'
                        }}>
                            COMPLETED
                        </div>
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '4px' }}>Pickup</p>
                        <p style={{ fontSize: '14px', fontWeight: '500' }}>Connaught Place, New Delhi</p>
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '4px' }}>Drop-off</p>
                        <p style={{ fontSize: '14px', fontWeight: '500' }}>IGI Airport, Terminal 3</p>
                    </div>

                    <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                        <div>
                            <p style={{ fontSize: '12px', color: '#64748b' }}>Distance</p>
                            <p style={{ fontSize: '14px', fontWeight: '500' }}>15.2 km</p>
                        </div>
                        <div>
                            <p style={{ fontSize: '12px', color: '#64748b' }}>Duration</p>
                            <p style={{ fontSize: '14px', fontWeight: '500' }}>28 mins</p>
                        </div>
                        <div>
                            <p style={{ fontSize: '12px', color: '#64748b' }}>Fare</p>
                            <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#10b981' }}>₹450</p>
                        </div>
                    </div>

                    <button
                        onClick={downloadInvoice}
                        style={{
                            padding: '10px 20px',
                            backgroundColor: '#10b981',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        <Download size={16} />
                        Download Invoice
                    </button>
                </div>

                <div style={{
                    backgroundColor: '#1e293b',
                    borderRadius: '12px',
                    padding: '20px',
                    color: 'white'
                }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '12px' }}>
                        Test Instructions:
                    </h3>
                    <ol style={{ paddingLeft: '20px', lineHeight: '1.8', fontSize: '14px' }}>
                        <li>Click the green "Download Invoice" button above</li>
                        <li>Check your browser console (F12) for logs</li>
                        <li>Check your Downloads folder for "Invoice_Test.pdf"</li>
                        <li>If this works, we know jsPDF is fine and can fix the main page</li>
                    </ol>
                </div>
            </div>
        </div>
    );
}

TripHistorySimple.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
