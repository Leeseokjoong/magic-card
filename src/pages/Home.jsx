import { useNavigate } from 'react-router-dom';
import styles from './Home.module.css';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <div className={styles.iconWrapper}>
                    🃏
                </div>
                <h1 className={styles.title}>Binary Magic Master</h1>
                <p className={styles.subtitle}>
                    Think of a number between 1 and 60.<br />
                    I will read your mind.
                </p>

                <button
                    className={styles.startButton}
                    onClick={() => navigate('/game')}
                >
                    Start Magic
                </button>

                <div className={styles.footerLinks}>
                    <span onClick={() => navigate('/paywall')}>Become a Magician</span>
                </div>
            </div>
        </div>
    );
};

export default Home;
