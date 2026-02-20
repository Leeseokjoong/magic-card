import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useGameStore from '../store/gameStore';
import { generateCardNumbers } from '../utils/binaryLogic';
import Card from '../components/Card';
import styles from './Game.module.css';

const Game = () => {
    const navigate = useNavigate();
    const { currentStep, setAnswer, isGameFinished } = useGameStore();

    useEffect(() => {
        if (isGameFinished) {
            navigate('/result');
        }
    }, [isGameFinished, navigate]);

    const handleAnswer = (isYes) => {
        setAnswer(isYes);
    };

    const cardNumbers = generateCardNumbers(currentStep);

    return (
        <div className={styles.container}>
            <h2 className={styles.question}>
                Is your number in this card?
            </h2>

            <div className={styles.cardWrapper}>
                <Card numbers={cardNumbers} step={currentStep} />
            </div>

            <div className={styles.actions}>
                <button
                    className={`${styles.btn} ${styles.btnYes}`}
                    onClick={() => handleAnswer(true)}
                >
                    Yes, it is!
                </button>
                <button
                    className={`${styles.btn} ${styles.btnNo}`}
                    onClick={() => handleAnswer(false)}
                >
                    No, it's not.
                </button>
            </div>

            <div className={styles.progress}>
                Card {currentStep + 1} / 6
            </div>
        </div>
    );
};

export default Game;
