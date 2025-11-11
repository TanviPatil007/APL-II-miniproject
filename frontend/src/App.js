import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import About from './pages/About';
import Profile from './pages/Profile';
import PrivateRoute from './components/PrivateRoute'; // ← Import at the top
import Notes from './pages/notes'; // Import notes page


// 🟢 Import UserProvider
import { UserProvider } from './context/UserContext'; // adjust path if needed

function AppWrapper() {
  const location = useLocation();
  const hideLayout = location.pathname === '/login' || location.pathname === '/register';

  return (
    <>
      {!hideLayout && <Navbar />}
      <Routes>
        <Route path="/" element={
          <>
            <Home />
            <div id="about">
              <About />
            </div>
          </>
        } />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route path="/profile" element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        }
        />
        <Route path="/notes" element={
          <PrivateRoute>
            <Notes />
          </PrivateRoute>
        } />
      </Routes>
      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <UserProvider> {/* 🟢 Wrap with context */}
      <Router>
        <AppWrapper />
      </Router>
    </UserProvider>
  );
}

export default App;
