import { useRef } from 'react';
import { Navigate } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import useGameStore from '../store/gameStore';
import { generateCardNumbers } from '../utils/binaryLogic';
import styles from './Library.module.css';

const Library = () => {
    const { isPremium } = useGameStore();
    const printRef = useRef(null);

    if (!isPremium) {
        return <Navigate to="/paywall" replace />;
    }

    const handleDownload = async () => {
        if (!printRef.current) return;

        try {
            const canvas = await html2canvas(printRef.current, { scale: 2 });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save('magic-cards.pdf');
        } catch (err) {
            console.error("PDF generation failed", err);
            alert("Failed to generate PDF. Please try again.");
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2>Card Library 🃏</h2>
                <button className={styles.downloadBtn} onClick={handleDownload}>
                    📥 Download PDF
                </button>
            </div>

            {/* Hidden printable area */}
            <div className={styles.previewArea}>
                <div ref={printRef} className={styles.printableSheet}>
                    <h1 style={{ textAlign: 'center', color: '#000' }}>Magic Binary Cards</h1>
                    <div className={styles.grid}>
                        {[0, 1, 2, 3, 4, 5].map((step) => (
                            <div key={step} className={styles.printCard}>
                                <div className={styles.cardHeader}>Card {Math.pow(2, step)}</div>
                                <div className={styles.numberGrid}>
                                    {generateCardNumbers(step).map(num => (
                                        <span key={num}>{num}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Library;
