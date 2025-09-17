import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import ProfileDrawer from "./components/ProfileDrawer/ProfileDrawer";
import { Button } from "./components/ui/button";
import { User } from "lucide-react";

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
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <img 
            src="https://avatars.githubusercontent.com/in/1201222?s=120&u=2686cf91179bbafbc7a71bfbc43004cf9ae1acea&v=4" 
            alt="Logo"
            className="w-24 h-24 mx-auto mb-6 rounded-full"
          />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Profile Drawer Demo
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Click the profile button below to open the multi-tabbed profile drawer
          </p>
          
          <Button 
            onClick={() => setIsDrawerOpen(true)}
            className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
          >
            <User className="mr-2" size={24} />
            Open Profile Drawer
          </Button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Multi-Tab Interface</h3>
            <p className="text-gray-600">
              Switch between Account, Profile, Sports, and Casino tabs with smooth animations
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Loyalty System</h3>
            <p className="text-gray-600">
              View loyalty tier progress with circular progress indicators
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Quick Actions</h3>
            <p className="text-gray-600">
              Access common actions like deposits, withdrawals, and betting history
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Notifications</h3>
            <p className="text-gray-600">
              Stay updated with the notification center and badge indicators
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">SCSS Styling</h3>
            <p className="text-gray-600">
              Clean, modern design implemented with SCSS modules for maintainability
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Responsive Design</h3>
            <p className="text-gray-600">
              Fully responsive drawer that adapts to mobile and desktop screens
            </p>
          </div>
        </div>

        <footer className="text-center text-gray-500">
          <p>Built with React, SCSS, and shadcn/ui components</p>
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