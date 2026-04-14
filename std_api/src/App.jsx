import { useState, useEffect } from 'react';
import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('login');
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('http://localhost:3000/auth/check', {
          credentials: 'include'
        });
        const data = await response.json();
        if (data.isAuthenticated) {
          setUser(data.user);
          setPage('dashboard');
        }
      } catch (error) {
        console.error('Error checking auth:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) {
    return <div className="container"><p>Loading...</p></div>;
  }

  if (user) {
    return <Dashboard user={user} setUser={setUser} />;
  }

  return (
    <div className="container">
      {page === 'login' ? (
        <Login setUser={setUser} setPage={setPage} />
      ) : (
        <Register setUser={setUser} setPage={setPage} />
      )}
    </div>
  );
}

export default App;
