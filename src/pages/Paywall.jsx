import { useNavigate } from 'react-router-dom';
import useGameStore from '../store/gameStore';
import styles from './Paywall.module.css';

const Paywall = () => {
    const navigate = useNavigate();
    const { unlockPremium } = useGameStore();

    const handlePurchase = () => {
        // Simulate API call
        setTimeout(() => {
            unlockPremium();
            alert("✨ Premium Unlocked! You are now a Binary Magician! ✨");
            navigate('/secret');
        }, 1000);
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Become a Magician!</h2>
            <p className={styles.subtitle}>Unlock the secrets of binary magic.</p>

            <div className={styles.features}>
                <div className={styles.featureItem}>
                    <span className={styles.icon}>🎓</span>
                    <div className={styles.text}>
                        <h3>Learn the Secret</h3>
                        <p>Understand the binary math behind the trick.</p>
                    </div>
                </div>
                <div className={styles.featureItem}>
                    <span className={styles.icon}>🖨️</span>
                    <div className={styles.text}>
                        <h3>Printable Cards</h3>
                        <p>Download PDF templates to perform offline.</p>
                    </div>
                </div>
                <div className={styles.featureItem}>
                    <span className={styles.icon}>🎨</span>
                    <div className={styles.text}>
                        <h3>Custom Designs</h3>
                        <p>Access exclusive card themes.</p>
                    </div>
                </div>
            </div>

            <button className={styles.purchaseBtn} onClick={handlePurchase}>
                Unlock All for $4.99
            </button>

            <p className={styles.restore} onClick={() => navigate('/')}>
                Maybe later
            </p>
        </div>
    );
};

export default Paywall;
