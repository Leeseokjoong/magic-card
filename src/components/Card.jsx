import { useEffect, useState } from 'react';
import styles from './Card.module.css';

const Card = ({ numbers, step }) => {
    const [isFlipping, setIsFlipping] = useState(false);

    useEffect(() => {
        setIsFlipping(true);
        const timer = setTimeout(() => setIsFlipping(false), 600);
        return () => clearTimeout(timer);
    }, [step]);

    return (
        <div className={`${styles.cardContainer} ${isFlipping ? styles.flipping : ''}`}>
            <div className={styles.cardInner}>
                <div className={styles.cardFront}>
                    <div className={styles.grid}>
                        {numbers.map((num) => (
                            <div key={num} className={styles.numberItem}>
                                {num}
                            </div>
                        ))}
                    </div>
                    <div className={styles.stepIndicator}>Step {step + 1}</div>
                </div>
                <div className={styles.cardBack}>
                    <div className={styles.pattern}>🔮</div>
                </div>
            </div>
        </div>
    );
};

export default Card;
