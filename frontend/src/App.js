import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import ProfileDrawer from "./components/ProfileDrawer/ProfileDrawer";
import { Button } from "./components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
// import styles from "./styles.module.scss";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const helloWorldApi = async () => {
    try {
      const response = await axios.get(`${API}/`);
      console.log(response.data.message);
    } catch (e) {
      console.error(e, `errored out requesting / api`);
    }
  };

  React.useEffect(() => {
    helloWorldApi();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <header className={styles.header}>
          <img 
            src="https://avatars.githubusercontent.com/in/1201222?s=120&u=2686cf91179bbafbc7a71bfbc43004cf9ae1acea&v=4" 
            alt="Logo"
            className={styles.logo}
          />
          <h1 className={styles.title}>
            Profile Drawer Demo
          </h1>
          <p className={styles.description}>
            Click the profile button below to open the multi-tabbed profile drawer
          </p>
          
          <Button 
            onClick={() => setIsDrawerOpen(true)}
            className={styles.openButton}
          >
            <FontAwesomeIcon icon={faUser} className={styles.buttonIcon} />
            Open Profile Drawer
          </Button>
        </header>

        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <h3 className={styles.featureTitle}>Multi-Tab Interface</h3>
            <p className={styles.featureDescription}>
              Switch between Account, Profile, and Casino tabs with smooth animations
            </p>
          </div>
          
          <div className={styles.featureCard}>
            <h3 className={styles.featureTitle}>Loyalty System</h3>
            <p className={styles.featureDescription}>
              View loyalty tier progress with circular progress indicators
            </p>
          </div>
          
          <div className={styles.featureCard}>
            <h3 className={styles.featureTitle}>Quick Actions</h3>
            <p className={styles.featureDescription}>
              Access common actions like deposits, withdrawals, and betting history
            </p>
          </div>
          
          <div className={styles.featureCard}>
            <h3 className={styles.featureTitle}>Notifications</h3>
            <p className={styles.featureDescription}>
              Stay updated with the notification center and badge indicators
            </p>
          </div>
          
          <div className={styles.featureCard}>
            <h3 className={styles.featureTitle}>SCSS Styling</h3>
            <p className={styles.featureDescription}>
              Clean, modern design implemented with SCSS modules for maintainability
            </p>
          </div>
          
          <div className={styles.featureCard}>
            <h3 className={styles.featureTitle}>Responsive Design</h3>
            <p className={styles.featureDescription}>
              Fully responsive drawer that adapts to mobile and desktop screens
            </p>
          </div>
        </div>

        <footer className={styles.footer}>
          <p>Built with React, TypeScript, SCSS, and FontAwesome</p>
        </footer>
      </div>

      <ProfileDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
      />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;