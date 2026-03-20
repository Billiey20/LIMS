import React from 'react';
import { LockReset, ArrowBack } from '@mui/icons-material';

export default function PasswordReset() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-8 space-y-6">
        <div className="text-center">
          <div className="mx-auto w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-500 mb-4">
            <LockReset fontSize="medium" />
          </div>
          <h1 className="text-xl font-bold font-display tracking-tight">Reset Password</h1>
          <p className="text-slate-500 text-sm mt-2">Enter your email address to receive secure reset instructions.</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Email Address</label>
            <input 
               type="email" 
               className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-3 px-4 text-sm focus:ring-2 focus:ring-primary outline-none transition-all" 
               placeholder="name@biopassion.internal"
               required
            />
          </div>

          <button className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3 rounded-lg shadow-sm transition-all mt-6">
            Send Reset Link
          </button>
        </form>

        <div className="text-center pt-4">
           <a href="/login" className="text-sm font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors flex items-center justify-center gap-1">
              <ArrowBack fontSize="small" /> Back to Login
           </a>
        </div>
      </div>
    </div>
  );
}
