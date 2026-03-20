import React, { useState } from 'react';
import { Lock, Email, ArrowForward, VerifiedUser } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    const { error } = await login(email, password);
    if (error) {
       setErrorMsg(error.message);
       setLoading(false);
    } else {
       navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-8 space-y-8">
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-[#055b38] rounded-xl flex items-center justify-center text-white mb-4 shadow-lg shadow-[#055b38]/30">
            <VerifiedUser fontSize="large" />
          </div>
          <h1 className="text-2xl font-bold font-display tracking-tight text-slate-900 dark:text-white">Staff Login</h1>
          <p className="text-slate-500 text-sm mt-2">Welcome back to Biopassion Diagnostics</p>
        </div>

        {errorMsg && (
          <div className="bg-red-50 text-red-600 text-sm font-semibold p-3 rounded-lg border border-red-200">
             {errorMsg}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Email className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fontSize="small" />
              <input 
                type="email" 
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-[#055b38] outline-none transition-all" 
                placeholder="name@biopassion.internal"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
               <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Password</label>
               <a href="/password-reset" className="text-xs text-[#055b38] font-semibold hover:underline">Forgot?</a>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fontSize="small" />
              <input 
                type="password" 
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-[#055b38] outline-none transition-all" 
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button disabled={loading} className="w-full bg-[#055b38] hover:bg-[#044a2e] text-white font-bold py-3 rounded-lg shadow-md disabled:bg-[#055b38]/60 transition-all flex justify-center items-center gap-2 mt-4">
            {loading ? 'Authenticating...' : 'Sign In'}
            {!loading && <ArrowForward fontSize="small" />}
          </button>
        </form>

        <div className="text-center border-t border-slate-100 dark:border-slate-800 pt-6">
           <p className="text-xs text-slate-500">Need access? Contact IT Helpdesk.</p>
           <div className="flex justify-center gap-4 mt-4">
              <a href="/patient/login" className="text-sm font-semibold text-slate-600 hover:text-[#055b38] transition-colors">Patient Portal →</a>
           </div>
        </div>
      </div>
    </div>
  );
}
