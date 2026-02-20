import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useGameStore from '../store/gameStore';
import { calculateResult } from '../utils/binaryLogic';
import styles from './Result.module.css';

const Result = () => {
    const navigate = useNavigate();
    const { answers, resetGame } = useGameStore();
    const [resultNumber, setResultNumber] = useState(null);
    const [showResult, setShowResult] = useState(false);

    useEffect(() => {
        if (answers.length === 0) {
            navigate('/');
            return;
        }
        setResultNumber(calculateResult(answers));
    }, [answers, navigate]);

    const handleReveal = () => {
        setShowResult(true);
    };

    const handleRestart = () => {
        resetGame();
        navigate('/');
    };

    return (
        <div className={styles.container}>
            {!showResult ? (
                <div className={styles.revealSection} onClick={handleReveal}>
                    <div className={styles.magicHat}>🎩</div>
                    <p className={styles.tapText}>Tap the hat to reveal your number!</p>
                </div>
            ) : (
                <div className={styles.resultSection}>
                    <p className={styles.preText}>The number you thought of is...</p>
                    <div className={styles.numberDisplay}>{resultNumber}</div>

                    <div className={styles.actions}>
                        <button className={styles.primaryBtn} onClick={() => navigate('/paywall')}>
                            How did you know? 😲
                        </button>
                        <button className={styles.secondaryBtn} onClick={handleRestart}>
                            Play Again
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Result;
