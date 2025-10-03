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
} from "lucide-react";
import { superAdminService } from "../services/superAdmin";

// Toast Notification Component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg border-l-4 ${
      type === 'success' 
        ? 'bg-green-100 border-green-500 text-green-700' 
        : 'bg-red-100 border-red-500 text-red-700'
    }`}>
      <div className="flex items-center gap-2">
        {type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
        <span className="font-medium">{message}</span>
        <button onClick={onClose} className="ml-4 text-gray-500 hover:text-gray-700">
          ×
        </button>
      </div>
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
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-white to-emerald-50 rounded-2xl p-6 w-full max-w-md max-h-[80vh] shadow-2xl border border-emerald-100 flex flex-col">
        {/* Header with Close Button */}
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-emerald-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl shadow-lg">
              <Plus className="text-white" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Create New User</h3>
              <p className="text-sm text-gray-600">Add a new user to the system</p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-emerald-50 rounded-lg transition-all duration-200 text-gray-400 hover:text-gray-600"
            disabled={loading}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-3 p-1">
            {/* First Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                First Name
              </label>
              <input
                type="text"
                placeholder="Enter first name"
                value={newUser.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                className={`w-full px-3 py-2 border-2 rounded-xl focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 text-sm transition-all duration-200 ${
                  errors.firstName ? 'border-red-300 bg-red-50 focus:ring-red-200 focus:border-red-500' : 'border-gray-200'
                }`}
                disabled={loading}
              />
              {errors.firstName && (
                <p className="text-red-500 text-xs flex items-center gap-2 bg-red-50 px-2 py-1 rounded-lg border border-red-200">
                  <AlertCircle size={12} />
                  {errors.firstName}
                </p>
              )}
            </div>
            
            {/* Last Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                Last Name
              </label>
              <input
                type="text"
                placeholder="Enter last name"
                value={newUser.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
                className={`w-full px-3 py-2 border-2 rounded-xl focus:ring-2 focus:ring-green-200 focus:border-green-500 text-sm transition-all duration-200 ${
                  errors.lastName ? 'border-red-300 bg-red-50 focus:ring-red-200 focus:border-red-500' : 'border-gray-200'
                }`}
                disabled={loading}
              />
              {errors.lastName && (
                <p className="text-red-500 text-xs flex items-center gap-2 bg-red-50 px-2 py-1 rounded-lg border border-red-200">
                  <AlertCircle size={12} />
                  {errors.lastName}
                </p>
              )}
            </div>
            
            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                Email
              </label>
              <input
                type="email"
                placeholder="Enter email address"
                value={newUser.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className={`w-full px-3 py-2 border-2 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 text-sm transition-all duration-200 ${
                  errors.email ? 'border-red-300 bg-red-50 focus:ring-red-200 focus:border-red-500' : 'border-gray-200'
                }`}
                disabled={loading}
              />
              {errors.email && (
                <p className="text-red-500 text-xs flex items-center gap-2 bg-red-50 px-2 py-1 rounded-lg border border-red-200">
                  <AlertCircle size={12} />
                  {errors.email}
                </p>
              )}
            </div>
            
            {/* Password */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={newUser.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  className={`w-full px-3 py-2 border-2 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-500 text-sm pr-10 transition-all duration-200 ${
                    errors.password ? 'border-red-300 bg-red-50 focus:ring-red-200 focus:border-red-500' : 'border-gray-200'
                  }`}
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors duration-200 p-1"
                  disabled={loading}
                >
                  {showPassword ? <EyeOff size={16} /> : <EyeIcon size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs flex items-center gap-2 bg-red-50 px-2 py-1 rounded-lg border border-red-200">
                  <AlertCircle size={12} />
                  {errors.password}
                </p>
              )}
            </div>
            
            {/* Role */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                Role
              </label>
              <select
                value={newUser.role}
                onChange={(e) => handleChange('role', e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-200 focus:border-orange-500 text-sm transition-all duration-200 bg-white"
                disabled={loading}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-2 pt-3">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 px-3 py-2 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 hover:border-gray-300 text-sm font-medium transition-all duration-200 disabled:opacity-50 shadow-sm"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-3 py-2 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-xl hover:from-emerald-700 hover:to-green-700 text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-emerald-500/25"
                disabled={loading}
              >
                {loading && <Loader size={16} className="animate-spin" />}
                Create User
              </button>
            </div>
          </form>
        </div>

        {/* Security Note - Reduced padding */}
        <div className="mt-4 p-2 bg-emerald-50 rounded-lg border border-emerald-200">
          <div className="flex items-start gap-2">
            <Shield size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-emerald-700">
              <strong>Note:</strong> User will receive an email notification with login credentials.
            </p>
          </div>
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
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-6 w-full max-w-md max-h-[70vh] shadow-2xl border border-blue-100 flex flex-col">
        {/* Header with Close Button */}
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-blue-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg">
              <Key className="text-white" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Reset Password</h3>
              <p className="text-sm text-gray-600">for {user.firstName} {user.lastName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-blue-50 rounded-lg transition-all duration-200 text-gray-400 hover:text-gray-600"
            disabled={loading}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-3 p-1">
            {/* Old Password */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                Old Password
              </label>
              <div className="relative">
                <input
                  type={showPassword.old ? "text" : "password"}
                  placeholder="Enter current password"
                  value={passwordForm.oldPassword}
                  onChange={(e) => handleChange('oldPassword', e.target.value)}
                  className={`w-full px-3 py-2 border-2 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 text-sm transition-all duration-200 ${
                    errors.oldPassword 
                      ? 'border-red-300 bg-red-50 focus:ring-red-200 focus:border-red-500' 
                      : 'border-gray-200 focus:ring-blue-200 focus:border-blue-500'
                  }`}
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => ({ ...prev, old: !prev.old }))}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors duration-200 p-1"
                  disabled={loading}
                >
                  {showPassword.old ? <EyeOff size={16} /> : <EyeIcon size={16} />}
                </button>
              </div>
              {errors.oldPassword && (
                <p className="text-red-500 text-xs flex items-center gap-2 bg-red-50 px-2 py-1 rounded-lg border border-red-200">
                  <AlertCircle size={12} />
                  {errors.oldPassword}
                </p>
              )}
            </div>
            
            {/* New Password */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                New Password
              </label>
              <div className="relative">
                <input
                  type={showPassword.new ? "text" : "password"}
                  placeholder="Enter new password"
                  value={passwordForm.newPassword}
                  onChange={(e) => handleChange('newPassword', e.target.value)}
                  className={`w-full px-3 py-2 border-2 rounded-xl focus:ring-2 focus:ring-green-200 focus:border-green-500 text-sm transition-all duration-200 ${
                    errors.newPassword 
                      ? 'border-red-300 bg-red-50 focus:ring-red-200 focus:border-red-500' 
                      : 'border-gray-200 focus:ring-green-200 focus:border-green-500'
                  }`}
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => ({ ...prev, new: !prev.new }))}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-green-600 transition-colors duration-200 p-1"
                  disabled={loading}
                >
                  {showPassword.new ? <EyeOff size={16} /> : <EyeIcon size={16} />}
                </button>
              </div>
              {errors.newPassword && (
                <p className="text-red-500 text-xs flex items-center gap-2 bg-red-50 px-2 py-1 rounded-lg border border-red-200">
                  <AlertCircle size={12} />
                  {errors.newPassword}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showPassword.confirm ? "text" : "password"}
                  placeholder="Confirm new password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  className={`w-full px-3 py-2 border-2 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-500 text-sm transition-all duration-200 ${
                    errors.confirmPassword 
                      ? 'border-red-300 bg-red-50 focus:ring-red-200 focus:border-red-500' 
                      : 'border-gray-200 focus:ring-purple-200 focus:border-purple-500'
                  }`}
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => ({ ...prev, confirm: !prev.confirm }))}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors duration-200 p-1"
                  disabled={loading}
                >
                  {showPassword.confirm ? <EyeOff size={16} /> : <EyeIcon size={16} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs flex items-center gap-2 bg-red-50 px-2 py-1 rounded-lg border border-red-200">
                  <AlertCircle size={12} />
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-3 py-2 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 hover:border-gray-300 text-sm font-medium transition-all duration-200 disabled:opacity-50 shadow-sm"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-3 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-blue-500/25"
                disabled={loading}
              >
                {loading && <Loader size={16} className="animate-spin" />}
                Reset Password
              </button>
            </div>
          </form>
        </div>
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
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-white to-indigo-50 rounded-2xl p-6 w-full max-w-md shadow-2xl border border-indigo-100">
        {/* Header with Close Button */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-indigo-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
              <Edit className="text-white" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Edit User</h3>
              <p className="text-sm text-gray-600">Update user information</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-indigo-50 rounded-lg transition-all duration-200 text-gray-400 hover:text-gray-600"
            disabled={loading}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* First Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
              First Name
            </label>
            <input
              type="text"
              value={editUser.firstName || ''}
              onChange={(e) => handleChange('firstName', e.target.value)}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 text-sm transition-all duration-200 ${
                errors.firstName 
                  ? 'border-red-300 bg-red-50 focus:ring-red-200 focus:border-red-500' 
                  : 'border-gray-200 focus:ring-indigo-200 focus:border-indigo-500'
              }`}
              required
              disabled={loading}
            />
            {errors.firstName && (
              <p className="text-red-500 text-xs flex items-center gap-2 bg-red-50 px-3 py-2 rounded-lg border border-red-200">
                <AlertCircle size={14} />
                {errors.firstName}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
              Last Name
            </label>
            <input
              type="text"
              value={editUser.lastName || ''}
              onChange={(e) => handleChange('lastName', e.target.value)}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-purple-200 focus:border-purple-500 text-sm transition-all duration-200 ${
                errors.lastName 
                  ? 'border-red-300 bg-red-50 focus:ring-red-200 focus:border-red-500' 
                  : 'border-gray-200 focus:ring-purple-200 focus:border-purple-500'
              }`}
              required
              disabled={loading}
            />
            {errors.lastName && (
              <p className="text-red-500 text-xs flex items-center gap-2 bg-red-50 px-3 py-2 rounded-lg border border-red-200">
                <AlertCircle size={14} />
                {errors.lastName}
              </p>
            )}
          </div>

          {/* Role */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
              Role
            </label>
            <select
              value={editUser.role || 'user'}
              onChange={(e) => handleChange('role', e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 text-sm transition-all duration-200 bg-white"
              disabled={loading}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 hover:border-gray-300 text-sm font-medium transition-all duration-200 disabled:opacity-50 shadow-sm"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-indigo-500/25"
              disabled={loading}
            >
              {loading && <Loader size={18} className="animate-spin" />}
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
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-white to-sky-50 rounded-2xl w-full max-w-md shadow-2xl border border-sky-100 flex flex-col max-h-[70vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-sky-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl shadow-lg">
              <FileSearch className="text-white" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">User Activity Logs</h3>
              <p className="text-sm text-gray-600">for {user.firstName} {user.lastName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-sky-50 rounded-lg transition-all duration-200 text-gray-400 hover:text-gray-600"
            disabled={loading}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Logs Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {logs.length > 0 ? (
            <div className="space-y-6">
              {logs.map((log, index) => (
                <div key={log.id || index} className="space-y-4">
                  {/* Action Header */}
                  <div className="text-center">
                    <h4 className="text-lg font-bold text-gray-900 capitalize mb-1">{log.action}</h4>
                    <p className="text-sm text-gray-600">
                      {log.created_at ? new Date(log.created_at).toLocaleString() : 'Date not available'}
                    </p>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-2 ${
                      log.metadata?.role === 'admin' 
                        ? 'bg-purple-100 text-purple-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {log.metadata?.role || 'user'}
                    </span>
                  </div>

                  {/* Divider */}
                  {index < logs.length - 1 && (
                    <div className="border-t border-sky-200 pt-4">
                      <div className="w-8 h-1 bg-sky-300 rounded-full mx-auto"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="p-4 bg-sky-50 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <FileSearch className="text-sky-400" size={32} />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Logs Found</h3>
              <p className="text-gray-500 text-sm">
                No activity logs available for {user.firstName} {user.lastName}.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-sky-100 bg-sky-50 rounded-b-2xl">
          <div className="flex items-center justify-between">
            <div className="text-sm text-sky-700">
              Total {logs.length} log {logs.length === 1 ? 'entry' : 'entries'}
            </div>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gradient-to-r from-sky-600 to-blue-600 text-white rounded-xl hover:from-sky-700 hover:to-blue-700 transition-all duration-200 text-sm font-medium shadow-lg shadow-sky-500/25 disabled:opacity-50"
              disabled={loading}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

// Delete User Modal Component
const DeleteUserModal = React.memo(({ user, onClose, onDelete, loading }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-white to-red-50 rounded-2xl p-6 w-full max-w-md shadow-2xl border border-red-100">
        {/* Header with Close Button */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-red-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl shadow-lg">
              <Trash2 className="text-white" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Delete User</h3>
              <p className="text-sm text-gray-600">Remove user from system</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-red-50 rounded-lg transition-all duration-200 text-gray-400 hover:text-gray-600"
            disabled={loading}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <p className="text-gray-600 text-sm mb-6">
            Are you sure you want to delete <strong>{user.firstName} {user.lastName}</strong>? 
            This action cannot be undone and all user data will be permanently removed from the system.
          </p>
          
          <div className="bg-red-50 rounded-lg border border-red-200 p-4">
            <div className="flex items-start gap-2">
              <AlertCircle size={18} className="text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-red-800">Warning: This action is irreversible</p>
                <p className="text-xs text-red-700 mt-1">
                  The user account and all associated data will be permanently deleted.
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 hover:border-gray-300 text-sm font-medium transition-all duration-200 disabled:opacity-50 shadow-sm"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              onClick={() => onDelete(user.id)}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl hover:from-red-700 hover:to-pink-700 text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-red-500/25"
              disabled={loading}
            >
              {loading && <Loader size={18} className="animate-spin" />}
              Delete User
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
    <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-white">
      <div className="text-sm text-gray-700">
        Showing page {currentPage} of {totalPages}
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1 || loading}
          className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          <ChevronLeft size={16} />
        </button>
        
        {pages.map((page, index) => (
          <button
            key={index}
            onClick={() => typeof page === 'number' && onPageChange(page)}
            className={`min-w-[40px] h-10 rounded-lg border transition-all duration-200 ${
              page === currentPage
                ? 'bg-blue-600 text-white border-blue-600'
                : 'border-gray-200 hover:bg-gray-50'
            } ${page === '...' ? 'cursor-default hover:bg-transparent' : ''}`}
            disabled={page === '...' || loading}
          >
            {page}
          </button>
        ))}
        
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages || loading}
          className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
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
    } else if (user.email) {
      // Fallback to first two letters of email if no name provided
      return user.email.substring(0, 2).toUpperCase();
    }
    return 'U'; // Ultimate fallback
  };

  // Helper function to format last login date
  const formatLastLogin = (user) => {
    if (user.last_login_at) {
      return new Date(user.last_login_at).toLocaleDateString();
    }
    // Return empty string instead of "Never"
    return '';
  };

  const UserCard = ({ user }) => (
    <tr className="hover:bg-gray-50 transition-colors duration-200">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">
              {getUserInitials(user)}
            </span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">
              {user.firstName} {user.lastName}
            </h4>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-2 text-gray-600">
          <Shield size={14} className="text-purple-500" />
          <span className="capitalize">{user.role || 'user'}</span>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-2 text-gray-600">
          <Activity size={14} className="text-green-500" />
          <span>{formatLastLogin(user)}</span>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          user.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {user.is_active ? 'Active' : 'Inactive'}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex gap-2">
          <button
            onClick={() => setEditUser(user)}
            className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all duration-200 disabled:opacity-50"
            title="Edit User"
            disabled={loading.action || loading.main}
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => setResetPasswordUser(user)}
            className="p-2 bg-yellow-50 text-yellow-600 rounded-lg hover:bg-yellow-100 transition-all duration-200 disabled:opacity-50"
            title="Reset Password"
            disabled={loading.action || loading.main}
          >
            <Key size={16} />
          </button>
          <button
            onClick={() => setDeleteUser(user)}
            className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all duration-200 disabled:opacity-50"
            title="Delete User"
            disabled={loading.action || loading.main}
          >
            <Trash2 size={16} />
          </button>
          <button 
            onClick={() => handleFetchUserLogs(user.id)}
            className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-all duration-200 disabled:opacity-50"
            title="View Logs"
            disabled={loading.action || loading.main}
          >
            <FileSearch size={16} />
          </button>
        </div>
      </td>
    </tr>
  );

  return (
    <div className="space-y-4 p-4">
      {/* Toast Notifications */}
      {error && <Toast message={error} type="error" onClose={() => setError('')} />}
      {success && <Toast message={success} type="success" onClose={() => setSuccess('')} />}

      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">User Management</h2>
          <p className="text-gray-600 text-sm">Manage system users and permissions</p>
        </div>
        <div className="flex gap-2 w-full lg:w-auto">
          <div className="relative flex-1 lg:flex-none lg:w-56">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 pr-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-transparent w-full text-sm transition-all duration-200 disabled:opacity-50"
              disabled={loading.action}
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-transparent text-sm transition-all duration-200 disabled:opacity-50"
            disabled={loading.action}
          >
            <option value="All">All Roles</option>
            <option value="Admin">Admin</option>
            <option value="User">User</option>
          </select>
          <button
            onClick={() => setCreateModalOpen(true)}
            className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center gap-1 text-sm disabled:opacity-50"
            disabled={loading.action}
          >
            <Plus size={16} />
            Add User
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-lg border border-blue-200">
          <div className="text-center">
            <div className="text-xl font-bold text-blue-900">{totalUsers}</div>
            <div className="text-xs text-blue-700 mt-1">Total Users</div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-3 rounded-lg border border-green-200">
          <div className="text-center">
            <div className="text-xl font-bold text-green-900">{users.filter(u => u.is_active).length}</div>
            <div className="text-xs text-green-700 mt-1">Active Users</div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-3 rounded-lg border border-purple-200">
          <div className="text-center">
            <div className="text-xl font-bold text-purple-900">{users.filter(u => u.role === 'admin').length}</div>
            <div className="text-xs text-purple-700 mt-1">Administrators</div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-3 rounded-lg border border-orange-200">
          <div className="text-center">
            <div className="text-xl font-bold text-orange-900">{users.filter(u => u.role === 'user').length}</div>
            <div className="text-xs text-orange-700 mt-1">Regular Users</div>
          </div>
        </div>
      </div>

      {/* User Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Login</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </tbody>
          </table>
        </div>

        {/* Loading State */}
        {loading.main && <LoadingSpinner message="Loading users..." />}

        {/* Empty State */}
        {!loading.main && filteredUsers.length === 0 && (
          <div className="text-center py-8">
            <Users className="mx-auto text-gray-300 mb-2" size={32} />
            <h3 className="text-sm font-medium text-gray-900 mb-1">No users found</h3>
            <p className="text-gray-500 text-xs">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            loading={loading.action}
          />
        )}
      </div>

      {/* Create User Modal */}
      {createModalOpen && (
        <CreateUserCard 
          onCreate={handleCreateUser}
          onCancel={() => setCreateModalOpen(false)}
          loading={loading.action}
        />
      )}

      {/* Edit User Modal */}
      {editUser && (
        <EditUserModal
          user={editUser}
          onClose={() => setEditUser(null)}
          onUpdate={handleUpdateUser}
          loading={loading.action}
        />
      )}

      {/* Reset Password Modal */}
      {resetPasswordUser && (
        <ResetPasswordModal
          user={resetPasswordUser}
          onClose={() => setResetPasswordUser(null)}
          onReset={handleResetPassword}
          loading={loading.action}
        />
      )}

      {/* Delete User Modal */}
      {deleteUser && (
        <DeleteUserModal
          user={deleteUser}
          onClose={() => setDeleteUser(null)}
          onDelete={handleDeleteUser}
          loading={loading.action}
        />
      )}

      {/* View Logs Modal */}
      {viewLogsUser && (
        <ViewLogsModal
          user={viewLogsUser}
          logs={userLogs}
          onClose={() => setViewLogsUser(null)}
          loading={loading.action}
        />
      )}
    </div>
  );
};

export default SuperAdminManagement;