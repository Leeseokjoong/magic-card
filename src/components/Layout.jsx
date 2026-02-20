import { useNavigate, useLocation } from 'react-router-dom';
import useGameStore from '../store/gameStore';
import styles from './Layout.module.css';

const Layout = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { resetGame } = useGameStore();

    const handleHomeClick = () => {
        resetGame();
        navigate('/');
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.logo} onClick={handleHomeClick}>
                    🔮 Binary Magic
                </div>
                <nav className={styles.nav}>
                    {/* Add nav items if needed */}
                </nav>
            </header>
            <main className={styles.main}>
                {children}
            </main>
            <footer className={styles.footer}>
                <p>© 2026 Antigravity Magic Team</p>
            </footer>
        </div>
    );
};

export default Layout;
