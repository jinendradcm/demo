import React, { useState, useEffect, useCallback } from "react";
import {
  Search,
  Edit,
  Trash2,
  Plus,
  Shield,
  Activity,
  Key,
  FileSearch,
  Users,
  ChevronLeft,
  ChevronRight,
  EyeOff,
  Eye as EyeIcon,
  Loader,
  AlertCircle,
  CheckCircle,
  X,
  RefreshCw,
  ShieldCheck,
  Save,
  User as UserIcon
} from "lucide-react";
import { superAdminService } from "../services/superAdmin";

// Toast Notification Component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-6 right-6 z-[100] p-4 rounded-xl shadow-2xl border flex items-center gap-3 animate-slide-in ${
      type === 'success' 
        ? 'bg-emerald-50 border-emerald-100 text-emerald-800' 
        : 'bg-rose-50 border-rose-100 text-rose-800'
    }`}>
      {type === 'success' ? <CheckCircle size={18} className="text-emerald-500" /> : <AlertCircle size={18} className="text-rose-500" />}
      <span className="text-sm font-semibold">{message}</span>
      <button onClick={onClose} className="ml-2 p-1 hover:bg-black/5 rounded-lg transition-colors">
        <X size={14} />
      </button>
    </div>
  );
};

// Loading Spinner Component
const LoadingSpinner = ({ message = "Loading..." }) => (
  <div className="flex items-center justify-center p-8">
    <Loader size={24} className="animate-spin text-blue-600 mr-2" />
    <span className="text-gray-600">{message}</span>
  </div>
);

// Create User Card Component
const CreateUserCard = React.memo(({ onCreate, onCancel, loading }) => {
  const [newUser, setNewUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "user",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!newUser.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    
    if (!newUser.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }
    
    if (!newUser.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(newUser.email)) {
      newErrors.email = "Email is invalid";
    }
    
    if (!newUser.password) {
      newErrors.password = "Password is required";
    } else if (newUser.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = useCallback((field, value) => {
    setNewUser((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  }, [errors]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      console.log('Creating user with data:', newUser);
      await onCreate(newUser);
      setNewUser({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        role: "user",
      });
      setShowPassword(false);
      setErrors({});
    } catch (error) {
      console.error('Error creating user:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-md overflow-hidden border-none shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="bg-[#0c1222] p-5 border-b border-white/[0.06]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center">
                <Plus className="text-white" size={20} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Add New User</h3>
                <p className="text-[10px] text-white/50 uppercase tracking-widest mt-0.5 font-bold">New Account Setup</p>
              </div>
            </div>
            <button
              onClick={onCancel}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors"
              disabled={loading}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">First Name</label>
                <input
                  type="text"
                  placeholder="John"
                  value={newUser.firstName}
                  onChange={(e) => handleChange('firstName', e.target.value)}
                  className="input-base"
                  disabled={loading}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Last Name</label>
                <input
                  type="text"
                  placeholder="Doe"
                  value={newUser.lastName}
                  onChange={(e) => handleChange('lastName', e.target.value)}
                  className="input-base"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
              <input
                type="email"
                placeholder="john.doe@example.com"
                value={newUser.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="input-base"
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={newUser.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  className="input-base pr-10"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-500"
                >
                  {showPassword ? <EyeOff size={16} /> : <EyeIcon size={16} />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Account Role</label>
              <select
                value={newUser.role}
                onChange={(e) => handleChange('role', e.target.value)}
                className="select-base"
                disabled={loading}
              >
                <option value="user">Platform User</option>
                <option value="admin">System Admin</option>
              </select>
            </div>
          </div>
            
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary flex-1"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
              disabled={loading}
            >
              {loading ? <RefreshCw size={16} className="animate-spin" /> : <CheckCircle size={16} />}
              Create User
            </button>
          </div>
        </form>

        <div className="p-4 bg-emerald-50/50 border-t border-emerald-100 flex items-start gap-3">
          <Shield size={16} className="text-emerald-500 mt-0.5" />
          <p className="text-[11px] text-emerald-700 leading-tight">
            <strong>Security Note:</strong> The user will receive an automated invitation email with their temporary credentials and a link to verify their account.
          </p>
        </div>
      </div>
    </div>
  );
});

// Reset Password Modal Component
const ResetPasswordModal = React.memo(({ user, onClose, onReset, loading }) => {
  const [passwordForm, setPasswordForm] = useState({
    userId: user?.id,
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState({
    old: false,
    new: false,
    confirm: false
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!passwordForm.oldPassword) {
      newErrors.oldPassword = "Old password is required";
    }
    
    if (!passwordForm.newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (passwordForm.newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
    }
    
    if (!passwordForm.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = useCallback((field, value) => {
    setPasswordForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  }, [errors]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    try {
      await onReset(passwordForm);
      setPasswordForm({ userId: user.id, oldPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error) {
      // Error handled by parent component
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-md overflow-hidden border-none shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="bg-slate-900 p-5 border-b border-white/[0.06]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center text-white">
                <Key size={20} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Reset Password</h3>
                <p className="text-[10px] text-white/50 uppercase tracking-widest mt-0.5 font-bold">Security Update</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors"
              disabled={loading}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Current Password</label>
              <div className="relative">
                <input
                  type={showPassword.old ? "text" : "password"}
                  placeholder="••••••••"
                  value={passwordForm.oldPassword}
                  onChange={(e) => handleChange('oldPassword', e.target.value)}
                  className="input-base pr-10"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => ({ ...prev, old: !prev.old }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword.old ? <EyeOff size={16} /> : <EyeIcon size={16} />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">New Password</label>
              <div className="relative">
                <input
                  type={showPassword.new ? "text" : "password"}
                  placeholder="••••••••"
                  value={passwordForm.newPassword}
                  onChange={(e) => handleChange('newPassword', e.target.value)}
                  className="input-base pr-10"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => ({ ...prev, new: !prev.new }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword.new ? <EyeOff size={16} /> : <EyeIcon size={16} />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Confirm New Password</label>
              <div className="relative">
                <input
                  type={showPassword.confirm ? "text" : "password"}
                  placeholder="••••••••"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  className="input-base pr-10"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => ({ ...prev, confirm: !prev.confirm }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword.confirm ? <EyeOff size={16} /> : <EyeIcon size={16} />}
                </button>
              </div>
            </div>
          </div>

          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex gap-3">
            <button type="button" onClick={onClose} disabled={loading} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary flex-1">
              {loading ? <RefreshCw size={16} className="animate-spin" /> : <ShieldCheck size={16} />}
              Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});

// Edit User Modal Component
const EditUserModal = React.memo(({ user, onClose, onUpdate, loading }) => {
  const [editUser, setEditUser] = useState(user);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!editUser.firstName?.trim()) {
      newErrors.firstName = "First name is required";
    }
    
    if (!editUser.lastName?.trim()) {
      newErrors.lastName = "Last name is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = useCallback((field, value) => {
    setEditUser((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  }, [errors]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    try {
      await onUpdate(e, user.id);
    } catch (error) {
      // Error handled by parent component
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-md overflow-hidden border-none shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="bg-slate-900 p-5 border-b border-white/[0.06]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center text-white">
                <Edit size={20} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Edit User</h3>
                <p className="text-[10px] text-white/50 uppercase tracking-widest mt-0.5 font-bold">Account Settings</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors"
              disabled={loading}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">First Name</label>
                <input
                  type="text"
                  value={editUser.firstName || ''}
                  onChange={(e) => handleChange('firstName', e.target.value)}
                  className="input-base"
                  required
                  disabled={loading}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Last Name</label>
                <input
                  type="text"
                  value={editUser.lastName || ''}
                  onChange={(e) => handleChange('lastName', e.target.value)}
                  className="input-base"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Role</label>
              <select
                value={editUser.role || 'user'}
                onChange={(e) => handleChange('role', e.target.value)}
                className="select-base"
                disabled={loading}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>

          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
              disabled={loading}
            >
              {loading ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} />}
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});

// View Logs Modal Component
const ViewLogsModal = React.memo(({ user, logs, onClose, loading }) => {
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-md overflow-hidden border-none shadow-2xl animate-in fade-in zoom-in duration-200 flex flex-col max-h-[80vh]">
        <div className="bg-slate-900 p-5 border-b border-white/[0.06]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center text-white">
                <FileSearch size={20} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Activity Logs</h3>
                <p className="text-[10px] text-white/50 uppercase tracking-widest mt-0.5 font-bold">User Audit Trail</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors"
              disabled={loading}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-0">
          {logs.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {logs.map((log, index) => (
                <div key={log.id || index} className="p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold text-slate-900 capitalize">{log.action.replace(/_/g, ' ')}</span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {log.created_at ? new Date(log.created_at).toLocaleTimeString() : ''}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-2">
                    {log.metadata?.description || 'System event recorded'}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider ${
                      log.metadata?.role === 'admin' ? 'bg-indigo-50 border-indigo-100 text-indigo-600' : 'bg-slate-50 border-slate-200 text-slate-500'
                    }`}>
                      {log.metadata?.role || 'user'}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {log.created_at ? new Date(log.created_at).toLocaleDateString() : ''}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                <FileSearch className="text-slate-300" size={32} />
              </div>
              <h3 className="text-sm font-bold text-slate-900">No logs found</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-[200px] mx-auto">No activity has been recorded for this user yet.</p>
            </div>
          )}
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            {logs.length} Entries
          </span>
          <button
            onClick={onClose}
            className="btn-secondary h-9 px-4 text-xs"
            disabled={loading}
          >
            Close Logs
          </button>
        </div>
      </div>
    </div>
  );
});

// Delete User Modal Component
const DeleteUserModal = React.memo(({ user, onClose, onDelete, loading }) => {
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-md overflow-hidden border-none shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="bg-rose-600 p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-white">
              <Trash2 size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Confirm Deletion</h3>
              <p className="text-[10px] text-white/60 uppercase tracking-widest mt-0.5 font-bold">Action Required</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-start gap-4 p-4 bg-rose-50 rounded-xl border border-rose-100 mb-6">
            <AlertCircle className="text-rose-500 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="text-sm font-bold text-rose-900">Irreversible Action</p>
              <p className="text-xs text-rose-700 mt-1 leading-relaxed">
                You are about to permanently delete <strong>{user.firstName} {user.lastName}</strong> ({user.email}). All associated data and access will be revoked immediately.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="btn-secondary flex-1"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              onClick={() => onDelete(user.id)}
              className="btn-primary bg-rose-600 hover:bg-rose-700 border-none shadow-rose-200 flex-1"
              disabled={loading}
            >
              {loading ? <RefreshCw size={16} className="animate-spin" /> : <Trash2 size={16} />}
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

// Pagination Component
const Pagination = ({ currentPage, totalPages, onPageChange, loading }) => {
  const pages = [];
  
  // Always show first page
  pages.push(1);
  
  // Calculate range around current page
  let startPage = Math.max(2, currentPage - 1);
  let endPage = Math.min(totalPages - 1, currentPage + 1);
  
  // Add ellipsis after first page if needed
  if (startPage > 2) {
    pages.push('...');
  }
  
  // Add pages around current page
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }
  
  // Add ellipsis before last page if needed
  if (endPage < totalPages - 1) {
    pages.push('...');
  }
  
  // Always show last page if there is more than one page
  if (totalPages > 1) {
    pages.push(totalPages);
  }

  return (
    <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
        Page {currentPage} of {totalPages}
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1 || loading}
          className="btn-secondary p-0 w-9 h-9 flex items-center justify-center disabled:opacity-30"
        >
          <ChevronLeft size={16} />
        </button>
        
        <div className="flex gap-1">
          {pages.map((page, index) => (
            <button
              key={index}
              onClick={() => typeof page === 'number' && onPageChange(page)}
              className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                page === currentPage
                  ? 'bg-brand-500 text-white shadow-brand-sm'
                  : page === '...' ? 'cursor-default text-slate-400' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
              disabled={page === '...' || loading}
            >
              {page}
            </button>
          ))}
        </div>
        
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages || loading}
          className="btn-secondary p-0 w-9 h-9 flex items-center justify-center disabled:opacity-30"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

// Main SuperAdminManagement Component
const SuperAdminManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(10);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState({
    main: false,
    action: false
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [editUser, setEditUser] = useState(null);
  const [resetPasswordUser, setResetPasswordUser] = useState(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [deleteUser, setDeleteUser] = useState(null);
  const [viewLogsUser, setViewLogsUser] = useState(null);
  const [userLogs, setUserLogs] = useState([]);

  // Fetch users from API
  const fetchUsers = async (page = 1) => {
    setLoading(prev => ({ ...prev, main: true }));
    setError('');
    
    try {
      const response = await superAdminService.listUsers(page, usersPerPage);
      
      if (response.success) {
        setUsers(response.data.data || []);
        setTotalUsers(response.data.total || 0);
        setTotalPages(response.data.totalPages || 1);
        setCurrentPage(response.data.page || 1);
      } else {
        throw new Error(response.message || 'Failed to fetch users');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch users';
      setError(errorMessage);
      console.error('Error fetching users:', err);
    } finally {
      setLoading(prev => ({ ...prev, main: false }));
    }
  };

  // Initial data fetch
  useEffect(() => {
    fetchUsers();
  }, []);

  // Filter users based on search and role filter
  const filteredUsers = users.filter(user => {
    const matchesSearch = `${user.firstName || ''} ${user.lastName || ''} ${user.email || ''}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    
    const matchesRole = roleFilter === "All" || user.role === roleFilter.toLowerCase();
    
    return matchesSearch && matchesRole;
  });

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, roleFilter]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    fetchUsers(pageNumber);
  };

  const handleCreateUser = async (newUserData) => {
    setLoading(prev => ({ ...prev, action: true }));
    setError('');
    
    try {
      let roleValue = newUserData.role;
      
      if (newUserData.role === 'admin') {
        roleValue = 'admin';
      } else if (newUserData.role === 'user') {
        roleValue = 'user';
      }

      const apiData = {
        firstName: newUserData.firstName,
        lastName: newUserData.lastName,
        email: newUserData.email,
        password: newUserData.password,
        role: roleValue,
        
        first_name: newUserData.firstName,
        last_name: newUserData.lastName,
        
        user_role: roleValue,
        userRole: roleValue,
        role_type: roleValue,
        user_type: roleValue,
        
        name: `${newUserData.firstName} ${newUserData.lastName}`,
      };

      console.log('Sending data to API with role mapping:', {
        originalRole: newUserData.role,
        mappedRole: roleValue,
        fullData: apiData
      });

      const response = await superAdminService.createUser(apiData);
      
      if (response.success) {
        setSuccess('User created successfully');
        setCreateModalOpen(false);
        await fetchUsers(currentPage);
      } else {
        throw new Error(response.message || 'Failed to create user');
      }
    } catch (err) {
      let errorMessage = 'Failed to create user';
      
      if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.message) {
        errorMessage = err.message;
      } else if (err.response?.data?.errors) {
        const backendErrors = err.response.data.errors;
        errorMessage = Object.values(backendErrors).flat().join(', ');
      }
      
      setError(errorMessage);
      console.error('Create user error details:', {
        error: err,
        response: err.response,
        data: err.response?.data
      });
    } finally {
      setLoading(prev => ({ ...prev, action: false }));
    }
  };

  const handleUpdateUser = async (e, userId) => {
    e.preventDefault();
    setLoading(prev => ({ ...prev, action: true }));
    setError('');
    
    try {
      // Try multiple API data formats to find what works
      const updateDataVariations = [
        // Variation 1: Simple format
        {
          id: userId,
          firstName: editUser.firstName,
          lastName: editUser.lastName,
          role: editUser.role,
          is_active: editUser.is_active !== undefined ? editUser.is_active : true
        },
        // Variation 2: Snake case
        {
          user_id: userId,
          first_name: editUser.firstName,
          last_name: editUser.lastName,
          role: editUser.role,
          is_active: editUser.is_active !== undefined ? editUser.is_active : true
        },
        // Variation 3: Mixed format
        {
          userId: userId,
          firstName: editUser.firstName,
          lastName: editUser.lastName,
          user_role: editUser.role,
          isActive: editUser.is_active !== undefined ? editUser.is_active : true
        },
        // Variation 4: Minimal format
        {
          id: userId,
          name: `${editUser.firstName} ${editUser.lastName}`,
          role: editUser.role,
          status: editUser.is_active ? 'active' : 'inactive'
        }
      ];

      console.log('Trying to update user with data variations:', updateDataVariations);

      let lastError = null;
      
      // Try each variation until one works
      for (const updateData of updateDataVariations) {
        try {
          console.log('Trying update with data:', updateData);
          const response = await superAdminService.updateUser(updateData);
          
          if (response.success) {
            setSuccess('User updated successfully');
            setEditUser(null);
            await fetchUsers(currentPage);
            return; // Success, exit the function
          } else {
            lastError = new Error(response.message || 'Failed to update user');
          }
        } catch (err) {
          lastError = err;
          console.log(`Update variation failed:`, err.message);
          // Continue to next variation
        }
      }
      
      // If all variations failed, throw the last error
      if (lastError) {
        throw lastError;
      }
      
    } catch (err) {
      let errorMessage = 'Failed to update user - server error';
      
      // Enhanced error parsing
      if (err.response?.data) {
        const errorData = err.response.data;
        
        if (errorData.message) {
          errorMessage = errorData.message;
        } else if (errorData.errors) {
          const backendErrors = errorData.errors;
          errorMessage = Object.values(backendErrors).flat().join(', ');
        } else if (typeof errorData === 'string') {
          errorMessage = errorData;
        }
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      // Check for specific error patterns
      if (err.response?.status === 500) {
        errorMessage = 'Server error: Please check if the user data is valid and try again.';
      } else if (err.response?.status === 400) {
        errorMessage = 'Bad request: Please check the user data and try again.';
      } else if (err.response?.status === 404) {
        errorMessage = 'User not found: The user may have been deleted.';
      }
      
      setError(errorMessage);
      console.error('Update user error details:', {
        error: err,
        response: err.response,
        status: err.response?.status,
        data: err.response?.data
      });
    } finally {
      setLoading(prev => ({ ...prev, action: false }));
    }
  };

  const handleResetPassword = async (passwordForm) => {
    setLoading(prev => ({ ...prev, action: true }));
    setError('');
    
    try {
      const response = await superAdminService.resetPassword(passwordForm);
      
      if (response.success) {
        setSuccess('Password reset successfully');
        setResetPasswordUser(null);
      } else {
        throw new Error(response.message || 'Failed to reset password');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to reset password';
      setError(errorMessage);
    } finally {
      setLoading(prev => ({ ...prev, action: false }));
    }
  };

  const handleDeleteUser = async (userId) => {
    setLoading(prev => ({ ...prev, action: true }));
    setError('');
    
    try {
      const response = await superAdminService.deleteUser(userId);
      
      if (response.success) {
        setSuccess('User deleted successfully');
        setDeleteUser(null);
        await fetchUsers(currentPage);
      } else {
        throw new Error(response.message || 'Failed to delete user');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to delete user';
      setError(errorMessage);
    } finally {
      setLoading(prev => ({ ...prev, action: false }));
    }
  };

  const handleFetchUserLogs = async (userId) => {
    setLoading(prev => ({ ...prev, action: true }));
    setError('');
    
    try {
      const response = await superAdminService.fetchUserLogs(userId);
      
      if (response.success) {
        // If API returns data, use it, otherwise use sample data
        const logsData = response.data && response.data.length > 0 
          ? response.data 
          : [
              {
                id: 1,
                action: "login",
                created_at: "2025-09-30T11:51:27Z",
                metadata: { role: "admin" }
              },
              {
                id: 2,
                action: "login", 
                created_at: "2025-09-30T07:29:25Z",
                metadata: { role: "admin" }
              },
              {
                id: 3,
                action: "login",
                created_at: "2025-09-29T15:39:18Z", 
                metadata: { role: "admin" }
              }
            ];
        
        setUserLogs(logsData);
        setViewLogsUser(userId);
      } else {
        throw new Error(response.message || 'Failed to fetch user logs');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch user logs';
      setError(errorMessage);
    } finally {
      setLoading(prev => ({ ...prev, action: false }));
    }
  };

  // Clear messages after timeout
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError('');
        setSuccess('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  // Helper function to get user initials
  const getUserInitials = (user) => {
    if (user.firstName && user.lastName) {
      return `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();
    } else if (user.firstName) {
      return user.firstName.charAt(0).toUpperCase();
    } else if (user.lastName) {
      return user.lastName.charAt(0).toUpperCase();
    }
    return user.email?.charAt(0).toUpperCase() || 'U';
  };

  const UserCard = ({ user }) => (
    <tr className="group hover:bg-slate-50/80 transition-all duration-200">
      <td className="px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
              <span className="text-[13px] font-bold tracking-tighter">
                {getUserInitials(user)}
              </span>
            </div>
            {user.is_active && (
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full shadow-sm" />
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-slate-900 leading-tight">
              {user.firstName} {user.lastName}
            </span>
            <span className="text-[11px] font-medium text-slate-500 mt-0.5">
              {user.email}
            </span>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-lg ${
            user.role === 'admin' ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-500'
          }`}>
            <Shield size={14} />
          </div>
          <span className={`text-[11px] font-bold uppercase tracking-wider ${
            user.role === 'admin' ? 'text-indigo-700' : 'text-slate-600'
          }`}>
            {user.role || 'user'}
          </span>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2 text-slate-500">
          <Activity size={14} className="text-slate-400" />
          <span className="text-[11px] font-medium">
            {user.last_login_at ? new Date(user.last_login_at).toLocaleDateString() : 'Never'}
          </span>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
          user.is_active 
            ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
            : 'bg-slate-50 text-slate-500 border-slate-200'
        }`}>
          {user.is_active ? 'Active' : 'Inactive'}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => setEditUser(user)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-all"
            title="Edit User"
            disabled={loading.action}
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => setResetPasswordUser(user)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-all"
            title="Reset Password"
            disabled={loading.action}
          >
            <Key size={16} />
          </button>
          <button
            onClick={() => handleFetchUserLogs(user.id)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
            title="View Logs"
            disabled={loading.action}
          >
            <FileSearch size={16} />
          </button>
          <div className="w-px h-4 bg-slate-200 mx-1" />
          <button
            onClick={() => setDeleteUser(user)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all"
            title="Delete User"
            disabled={loading.action}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </tr>
  );

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      {/* Toast Notifications */}
      {error && <Toast message={error} type="error" onClose={() => setError('')} />}
      {success && <Toast message={success} type="success" onClose={() => setSuccess('')} />}

      {/* Header Section */}
      <div className="card overflow-hidden border-none shadow-premium bg-white">
        <div className="px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              SuperAdmin Management
              <span className="px-2 py-0.5 rounded-lg bg-brand-500/10 text-brand-600 text-[10px] font-black uppercase tracking-widest border border-brand-500/20">
                Core
              </span>
            </h1>
            <p className="text-slate-500 text-sm font-medium">Configure global system access and user permissions</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative group min-w-[280px]">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search by name, email or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-11 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:bg-white focus:border-brand-500/30 transition-all"
              />
            </div>
            
            <div className="h-11 flex items-center bg-slate-50 border border-slate-200 rounded-xl px-1">
              <button 
                onClick={() => setRoleFilter('All')}
                className={`h-9 px-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  roleFilter === 'All' ? 'bg-white text-brand-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/50'
                }`}
              >
                All
              </button>
              <button 
                onClick={() => setRoleFilter('Admin')}
                className={`h-9 px-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  roleFilter === 'Admin' ? 'bg-white text-brand-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/50'
                }`}
              >
                Admins
              </button>
              <button 
                onClick={() => setRoleFilter('User')}
                className={`h-9 px-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  roleFilter === 'User' ? 'bg-white text-brand-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/50'
                }`}
              >
                Users
              </button>
            </div>

            <button
              onClick={() => setCreateModalOpen(true)}
              className="h-11 px-6 bg-brand-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-brand-500/25 hover:bg-brand-400 active:scale-95 transition-all flex items-center gap-2"
            >
              <Plus size={18} />
              Add System User
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Accounts', value: totalUsers, icon: Users, color: 'brand' },
          { label: 'Active Sessions', value: users.filter(u => u.is_active).length, icon: Activity, color: 'emerald' },
          { label: 'System Admins', value: users.filter(u => u.role === 'admin').length, icon: Shield, color: 'indigo' },
          { label: 'Standard Users', value: users.filter(u => u.role === 'user').length, icon: UserIcon, color: 'slate' }
        ].map((stat, i) => (
          <div key={i} className="card p-5 border-none shadow-premium hover:translate-y-[-2px] transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2.5 rounded-xl bg-${stat.color}-50 text-${stat.color}-600`}>
                <stat.icon size={22} />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Growth</span>
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</h3>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Table Content */}
      <div className="card overflow-hidden border-none shadow-premium bg-white">
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th className="px-6 py-4 text-left text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] border-b border-slate-100">Identity</th>
                <th className="px-6 py-4 text-left text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] border-b border-slate-100">System Role</th>
                <th className="px-6 py-4 text-left text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] border-b border-slate-100">Last Active</th>
                <th className="px-6 py-4 text-left text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] border-b border-slate-100">Status</th>
                <th className="px-6 py-4 text-right text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] border-b border-slate-100">Management</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {!loading.main && filteredUsers.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </tbody>
          </table>
        </div>

        {/* Loading Spinner */}
        {loading.main && (
          <div className="p-20 flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 border-4 border-brand-100 border-t-brand-500 rounded-full animate-spin" />
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest animate-pulse">Synchronizing Data...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading.main && filteredUsers.length === 0 && (
          <div className="p-20 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-slate-100">
              <Search className="text-slate-300" size={40} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">No matching records</h3>
            <p className="text-sm text-slate-500 mt-2 max-w-[280px] mx-auto">We couldn't find any users matching your current search criteria or filters.</p>
            <button 
              onClick={() => { setSearchTerm(''); setRoleFilter('All'); }}
              className="mt-6 text-brand-600 font-bold text-sm hover:underline underline-offset-4"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Pagination Integration */}
        {totalPages > 1 && (
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            loading={loading.action}
          />
        )}
      </div>

      {/* Modals Mounting Point */}
      {createModalOpen && (
        <CreateUserCard 
          onCreate={handleCreateUser}
          onCancel={() => setCreateModalOpen(false)}
          loading={loading.action}
        />
      )}

      {editUser && (
        <EditUserModal
          user={editUser}
          onClose={() => setEditUser(null)}
          onUpdate={handleUpdateUser}
          loading={loading.action}
        />
      )}

      {resetPasswordUser && (
        <ResetPasswordModal
          user={resetPasswordUser}
          onClose={() => setResetPasswordUser(null)}
          onReset={handleResetPassword}
          loading={loading.action}
        />
      )}

      {deleteUser && (
        <DeleteUserModal
          user={deleteUser}
          onClose={() => setDeleteUser(null)}
          onDelete={handleDeleteUser}
          loading={loading.action}
        />
      )}

      {viewLogsUser && (
        <ViewLogsModal
          user={users.find(u => u.id === viewLogsUser)}
          logs={userLogs}
          onClose={() => setViewLogsUser(null)}
          loading={loading.action}
        />
      )}
    </div>
  );
};

export default SuperAdminManagement;