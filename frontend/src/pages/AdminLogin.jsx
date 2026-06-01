import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Eye, EyeOff, ShieldAlert, Lock, User, ArrowRight } from 'lucide-react';
import API from '../services/api';
import Spinner from '../components/UI/Spinner';

const AdminLogin = ({ setCurrentPage }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // If already logged in, skip straight to the dashboard console
  useEffect(() => {
    const token = localStorage.getItem('shecan-admin-token');
    if (token) {
      setCurrentPage('admin-dashboard');
      window.location.hash = '#admin-dashboard';
    }
  }, [setCurrentPage]);

  // Reset form inputs when switching modes
  const handleToggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setUsername('');
    setPassword('');
    setShowPassword(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error('Please enter both username and password.');
      return;
    }

    if (!isLoginMode && password.length < 6) {
      toast.error('Security Password must be at least 6 characters long.');
      return;
    }

    setIsLoading(true);

    try {
      const endpoint = isLoginMode ? '/auth/login' : '/auth/signup';
      const response = await API.post(endpoint, { username, password });

      if (response.data.success) {
        // Save signed JWT session token
        localStorage.setItem('shecan-admin-token', response.data.token);
        
        toast.success(
          isLoginMode ? 'Access authorized.' : 'Administrator account created successfully!',
          { icon: '🔑', duration: 3000 }
        );

        // Redirect directly to analytical console
        setCurrentPage('admin-dashboard');
        window.location.hash = '#admin-dashboard';
      }
    } catch (error) {
      const serverMessage = error.response?.data?.message || 'Access Denied: Invalid parameters.';
      toast.error(serverMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px',
        boxSizing: 'border-box'
      }}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '420px',
          padding: '40px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)'
        }}
      >
        {/* LOGO */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              margin: '0 auto 16px auto'
            }}
          >
            <ShieldAlert size={20} />
          </div>
          <h2 style={{ fontSize: '22px', fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
            {isLoginMode ? 'Console Login' : 'Create Account'}
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '6px' }}>
            {isLoginMode 
              ? 'Provide administrator parameters to access volunteer grids.' 
              : 'Register a new administrator profile to manage active databases.'
            }
          </p>
        </div>

        {/* AUTH FORM */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Username */}
          <div className="form-group">
            <label className="form-label" htmlFor="username">Username</label>
            <div style={{ position: 'relative' }}>
              <User
                size={14}
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
              />
              <input
                id="username"
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={isLoading}
                className="input-glass"
                style={{ paddingLeft: '40px', width: '100%' }}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label" htmlFor="password">Security Password</label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={14}
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
              />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                className="input-glass"
                style={{ paddingLeft: '40px', paddingRight: '40px', width: '100%' }}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  padding: 0
                }}
              >
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {/* Mode Switch Helper Alert */}
          <div
            style={{
              padding: '12px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              fontSize: '11.5px',
              color: 'var(--text-secondary)',
              lineHeight: 1.4
            }}
          >
            {isLoginMode ? (
              <span><strong>Seeded Administrator:</strong> Use username <code>admin</code> and password <code>adminpassword123</code>.</span>
            ) : (
              <span><strong>Cloud Database:</strong> Created profiles are automatically pushed, hashed, and indexed inside your MongoDB Atlas cluster.</span>
            )}
          </div>

          {/* White primary submit trigger */}
          <button
            type="submit"
            className="btn-glass-primary"
            style={{ width: '100%', height: '52px', marginTop: '10px' }}
            disabled={isLoading}
          >
            {isLoading ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Spinner size="small" color="white" /> Processing...
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {isLoginMode ? 'Verify Access' : 'Create Account'} <ArrowRight size={15} />
              </div>
            )}
          </button>
        </form>

        {/* Toggle Mode footer trigger */}
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <button
            onClick={handleToggleMode}
            disabled={isLoading}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '12.5px',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = '#FFFFFF')}
            onMouseOut={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
          >
            {isLoginMode 
              ? "Don't have an administrator account? Sign Up" 
              : "Already have an account? Sign In"
            }
          </button>
        </div>

      </div>
    </div>
  );
};

export default AdminLogin;
