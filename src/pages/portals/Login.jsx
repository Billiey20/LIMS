import React from 'react';
import { Lock, Email, ArrowForward, VerifiedUser } from '@mui/icons-material';

export default function Login() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-8 space-y-8">
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-primary rounded-xl flex items-center justify-center text-white mb-4 shadow-lg shadow-primary/30">
            <VerifiedUser fontSize="large" />
          </div>
          <h1 className="text-2xl font-bold font-display tracking-tight">Staff Login</h1>
          <p className="text-slate-500 text-sm mt-2">Welcome back to Biopassion Diagnostics</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Email className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fontSize="small" />
              <input 
                type="email" 
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary outline-none transition-all" 
                placeholder="name@biopassion.internal"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
               <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Password</label>
               <a href="/password-reset" className="text-xs text-primary font-semibold hover:underline">Forgot?</a>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fontSize="small" />
              <input 
                type="password" 
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary outline-none transition-all" 
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3 rounded-lg shadow-md shadow-primary/20 transition-all flex justify-center items-center gap-2 mt-4">
            Sign In
            <ArrowForward fontSize="small" />
          </button>
        </form>

        <div className="text-center border-t border-slate-100 dark:border-slate-800 pt-6">
           <p className="text-xs text-slate-500">Need access? Contact IT Helpdesk.</p>
           <div className="flex justify-center gap-4 mt-4">
              <a href="/patient/login" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Patient Portal →</a>
           </div>
        </div>
      </div>
    </div>
  );
}
