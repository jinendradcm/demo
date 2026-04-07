import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, LogIn, ArrowRight } from 'lucide-react';

const SessionExpiredModal = ({ isOpen, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-md overflow-hidden border border-slate-100 animate-in zoom-in-95 duration-300">
        {/* Top Banner with Icon */}
        <div className="bg-gradient-to-br from-rose-50 to-orange-50 p-8 flex flex-col items-center text-center border-b border-slate-50">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-elevated mb-4 animate-bounce-subtle">
            <AlertCircle className="h-8 w-8 text-rose-500" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">Session Expired</h2>
          <p className="text-slate-500 text-sm font-medium leading-relaxed">
            Your secure session has timed out. To protect your data, please log in again to continue.
          </p>
        </div>

        {/* Action Area */}
        <div className="p-8 bg-white space-y-4">
          <button
            onClick={onConfirm}
            className="w-full py-4 bg-slate-900 text-white rounded-2xl text-[11px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-900/10 flex items-center justify-center gap-2 group"
          >
            <LogIn size={16} />
            Return to Login
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter text-center">
            Security Protected • DCM Intelligence Engine
          </p>
        </div>
      </div>
    </div>
  );
};

export default SessionExpiredModal;
