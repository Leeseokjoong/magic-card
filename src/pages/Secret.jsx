import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import useGameStore from '../store/gameStore';
import styles from './Secret.module.css';

const Secret = () => {
    const navigate = useNavigate();
    const { isPremium } = useGameStore();
    const [testNumber, setTestNumber] = useState(0);

    if (!isPremium) {
        return <Navigate to="/paywall" replace />;
    }

    const handleCalculate = (e) => {
        const num = parseInt(e.target.value) || 0;
        setTestNumber(num);
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>The Secret Revealed 🤫</h2>

            <div className={styles.content}>
                <p>The trick is based on the <strong>Binary Number System</strong> (Base-2).</p>
                <p>Each card represents a specific "place value" in binary:</p>

                <ul className={styles.list}>
                    <li>Card 1: 1 (2⁰)</li>
                    <li>Card 2: 2 (2¹)</li>
                    <li>Card 3: 4 (2²)</li>
                    <li>Card 4: 8 (2³)</li>
                    <li>Card 5: 16 (2⁴)</li>
                    <li>Card 6: 32 (2⁵)</li>
                </ul>

                <div className={styles.visualizer}>
                    <h3>Simulator</h3>
                    <p>Enter a number to see which cards it appears on:</p>
                    <input
                        type="number"
                        max="63"
                        min="1"
                        value={testNumber}
                        onChange={handleCalculate}
                        className={styles.input}
                    />

                    <div className={styles.binaryDisplay}>
                        Binary: {testNumber.toString(2).padStart(6, '0')}
                    </div>

                    <div className={styles.cardsRow}>
                        {[1, 2, 4, 8, 16, 32].map((val, idx) => (
                            <div
                                key={val}
                                className={`${styles.miniCard} ${(testNumber & val) === val ? styles.active : ''}`}
                            >
                                {val}
                            </div>
                        ))}
                    </div>
                    <p className={styles.caption}>
                        If the number appears on a card, it means that binary bit is "1".
                        <br />Just add up the first number of every "Yes" card!
                    </p>
                </div>
            </div>

            <button className={styles.backBtn} onClick={() => navigate('/library')}>
                Download Card Templates 👉
            </button>
        </div>
    );
};

export default Secret;
