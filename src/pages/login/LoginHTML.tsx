import { Mail, Lock, UserPlus, LogIn, ArrowLeft, AlertCircle } from 'lucide-react';
import { NavigateFunction } from 'react-router-dom';
import './Login.css';

interface LoginHTMLProps {
  loading: boolean;
  isRegister: boolean;
  email: string;
  password: string;
  error: string | null;
  setEmail: (val: string) => void;
  setPassword: (val: string) => void;
  setIsRegister: (val: boolean) => void;
  handleAuth: (e: React.FormEvent) => void;
  navigate: NavigateFunction;
}

export default function LoginHTML({
  loading, isRegister, email, password, error,
  setEmail, setPassword, setIsRegister, handleAuth, navigate
}: LoginHTMLProps) {
  return (
    <div className="login-screen-container">
      <button onClick={() => navigate('/')} className="back-home-link">
        <ArrowLeft size={18} /> BACK TO HOME
      </button>

      <div className="login-card">
        <div className="text-center">
          <h2 className="login-title">
            {isRegister ? 'New Trainer' : 'Sign In'}
          </h2>
          <div className="title-underline"></div>
        </div>

        <form onSubmit={handleAuth}>
          <div className="mb-4">
            <label className="login-label">Email Address</label>
            <div className="input-wrapper">
              <Mail className="input-icon" size={20} />
              <input 
                type="email" required className="login-input"
                placeholder="ash@pallet.town"
                value={email} onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="login-label">Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={20} />
              <input 
                type="password" required className="login-input"
                placeholder="••••••••"
                value={password} onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <div className="error-banner">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="login-submit-btn">
            {loading ? 'SYNCING...' : isRegister ? (
              <><UserPlus size={20} /> REGISTER</>
            ) : (
              <><LogIn size={20} /> ENTER</>
            )}
          </button>
        </form>

        <div className="text-center">
          <button 
            onClick={() => setIsRegister(!isRegister)} 
            className="switch-auth-btn"
          >
            {isRegister ? 'Already registered? Log in here' : "Don't you have an account? Create one"}
          </button>
        </div>
      </div>
    </div>
  );
}