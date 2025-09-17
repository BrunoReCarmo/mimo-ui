import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import ProfileDrawer from "./components/ProfileDrawer/ProfileDrawer.tsx";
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
    <div style={{minHeight: '100vh', background: '#f9fafb', padding: '2rem'}}>
      <div style={{maxWidth: '64rem', margin: '0 auto'}}>
        <header style={{textAlign: 'center', marginBottom: '3rem'}}>
          <img 
            src="https://avatars.githubusercontent.com/in/1201222?s=120&u=2686cf91179bbafbc7a71bfbc43004cf9ae1acea&v=4" 
            alt="Logo"
            style={{width: '6rem', height: '6rem', margin: '0 auto 1.5rem', borderRadius: '50%'}}
          />
          <h1 style={{fontSize: '2.25rem', fontWeight: '700', color: '#111827', marginBottom: '1rem'}}>
            Profile Drawer Demo
          </h1>
          <p style={{fontSize: '1.125rem', color: '#6b7280', marginBottom: '2rem'}}>
            Click the profile button below to open the multi-tabbed profile drawer
          </p>
          
          <Button 
            onClick={() => setIsDrawerOpen(true)}
            style={{background: '#111827', color: 'white', padding: '0.75rem 2rem', fontSize: '1.125rem', fontWeight: '600', borderRadius: '0.75rem'}}
          >
            <FontAwesomeIcon icon={faUser} style={{marginRight: '0.5rem'}} />
            Open Profile Drawer
          </Button>
        </header>

        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem'}}>
          <div style={{background: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', border: '1px solid #e5e7eb'}}>
            <h3 style={{fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.75rem'}}>Multi-Tab Interface</h3>
            <p style={{color: '#6b7280', lineHeight: '1.5'}}>
              Switch between Account, Profile, and Casino tabs with smooth animations
            </p>
          </div>
          
          <div style={{background: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', border: '1px solid #e5e7eb'}}>
            <h3 style={{fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.75rem'}}>TypeScript Components</h3>
            <p style={{color: '#6b7280', lineHeight: '1.5'}}>
              All components converted to TypeScript with proper type definitions
            </p>
          </div>
          
          <div style={{background: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', border: '1px solid #e5e7eb'}}>
            <h3 style={{fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.75rem'}}>FontAwesome Icons</h3>
            <p style={{color: '#6b7280', lineHeight: '1.5'}}>
              Modern FontAwesome icons replacing lucide-react throughout the app
            </p>
          </div>
          
          <div style={{background: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', border: '1px solid #e5e7eb'}}>
            <h3 style={{fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.75rem'}}>SCSS Modules</h3>
            <p style={{color: '#6b7280', lineHeight: '1.5'}}>
              Clean SCSS styling with styles.module.scss naming convention
            </p>
          </div>
          
          <div style={{background: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', border: '1px solid #e5e7eb'}}>
            <h3 style={{fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.75rem'}}>Modular Architecture</h3>
            <p style={{color: '#6b7280', lineHeight: '1.5'}}>
              Clean component separation with single responsibility principle
            </p>
          </div>
          
          <div style={{background: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', border: '1px solid #e5e7eb'}}>
            <h3 style={{fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.75rem'}}>Professional Quality</h3>
            <p style={{color: '#6b7280', lineHeight: '1.5'}}>
              Production-ready code with TypeScript types and clean architecture
            </p>
          </div>
        </div>

        <footer style={{textAlign: 'center', color: '#6b7280'}}>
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