import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { superAdminService } from "../services/superAdmin";
import { useAuth } from "../contexts/AuthContext";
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
  BarChart3,
  Database,
  Settings,
  Home,
  LogOut
} from "lucide-react";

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

// Sidebar Component
const SuperAdminSidebar = ({ activeView, setActiveView, user, onLogout }) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "user-management", label: "User Management", icon: Users },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "system-logs", label: "System Logs", icon: Database },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="w-64 bg-white shadow-lg h-screen fixed left-0 top-0 overflow-y-auto">
      <div className="p-6 border-b">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <Shield className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">SuperAdmin</h1>
            <p className="text-sm text-gray-600">Control Panel</p>
          </div>
        </div>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex items-center gap-3 px-4 py-3 w-full rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 border border-blue-100 shadow-sm" 
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">
              {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || "SA"}
            </span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900 truncate">
              {user?.name || "Super Admin"}
            </p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-2 w-full rounded-lg text-red-600 hover:bg-red-50 transition-colors duration-200"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  );
};

// Create User Component
const CreateUserCard = ({ onCreate, onCancel, loading }) => {
  const [newUser, setNewUser] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    role: "user" 
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!newUser.name.trim()) {
      newErrors.name = "Name is required";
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

  const handleChange = (field, value) => {
    setNewUser(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    try {
      await onCreate(newUser);
      setNewUser({ name: "", email: "", password: "", role: "user" });
      setShowPassword(false);
    } catch (error) {
      // Error handled by parent component
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New User</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
          <input
            type="text"
            placeholder="Enter full name"
            value={newUser.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${
              errors.name ? 'border-red-300' : 'border-gray-200'
            }`}
            disabled={loading}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
          <input
            type="email"
            placeholder="Enter email"
            value={newUser.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${
              errors.email ? 'border-red-300' : 'border-gray-200'
            }`}
            disabled={loading}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={newUser.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 pr-10 ${
                errors.password ? 'border-red-300' : 'border-gray-200'
              }`}
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              disabled={loading}
            >
              {showPassword ? <EyeOff size={16} /> : <EyeIcon size={16} />}
            </button>
          </div>
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
          <select
            value={newUser.role}
            onChange={(e) => handleChange("role", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            disabled={loading}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        
        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-all duration-200 disabled:opacity-50"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50"
            disabled={loading}
          >
            {loading && <Loader size={16} className="animate-spin" />}
            Create User
          </button>
        </div>
      </form>
    </div>
  );
};

// Reset Password Modal Component
const ResetPasswordModal = ({ user, onClose, onReset, loading }) => {
  const [passwordForm, setPasswordForm] = useState({
    userId: user?.id,
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState({ old: false, new: false, confirm: false });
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

  const handleChange = (field, value) => {
    setPasswordForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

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

  if (!user) return null;

  return (
    <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Reset Password for {user.name}</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Old Password *</label>
          <div className="relative">
            <input
              type={showPassword.old ? "text" : "password"}
              placeholder="Enter old password"
              value={passwordForm.oldPassword}
              onChange={(e) => handleChange('oldPassword', e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 pr-10 ${
                errors.oldPassword ? 'border-red-300' : 'border-gray-200'
              }`}
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(prev => ({ ...prev, old: !prev.old }))}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              disabled={loading}
            >
              {showPassword.old ? <EyeOff size={16} /> : <EyeIcon size={16} />}
            </button>
          </div>
          {errors.oldPassword && <p className="text-red-500 text-xs mt-1">{errors.oldPassword}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">New Password *</label>
          <div className="relative">
            <input
              type={showPassword.new ? "text" : "password"}
              placeholder="Enter new password"
              value={passwordForm.newPassword}
              onChange={(e) => handleChange('newPassword', e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 pr-10 ${
                errors.newPassword ? 'border-red-300' : 'border-gray-200'
              }`}
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(prev => ({ ...prev, new: !prev.new }))}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              disabled={loading}
            >
              {showPassword.new ? <EyeOff size={16} /> : <EyeIcon size={16} />}
            </button>
          </div>
          {errors.newPassword && <p className="text-red-500 text-xs mt-1">{errors.newPassword}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password *</label>
          <div className="relative">
            <input
              type={showPassword.confirm ? "text" : "password"}
              placeholder="Confirm new password"
              value={passwordForm.confirmPassword}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 pr-10 ${
                errors.confirmPassword ? 'border-red-300' : 'border-gray-200'
              }`}
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(prev => ({ ...prev, confirm: !prev.confirm }))}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              disabled={loading}
            >
              {showPassword.confirm ? <EyeOff size={16} /> : <EyeIcon size={16} />}
            </button>
          </div>
          {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
        </div>

        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-all duration-200 disabled:opacity-50"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50"
            disabled={loading}
          >
            {loading && <Loader size={16} className="animate-spin" />}
            Reset Password
          </button>
        </div>
      </form>
    </div>
  );
};

// Pagination Component
const Pagination = ({ currentPage, totalPages, onPageChange, loading }) => {
  const getVisiblePages = () => {
    const pages = [];
    const showPages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(showPages / 2));
    let endPage = Math.min(totalPages, startPage + showPages - 1);
    
    if (endPage - startPage + 1 < showPages) {
      startPage = Math.max(1, endPage - showPages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-white">
      <div className="text-sm text-gray-700">
        Page {currentPage} of {totalPages}
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1 || loading}
          className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          <ChevronLeft size={16} />
        </button>
        
        {getVisiblePages().map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`min-w-[40px] h-10 rounded-lg border transition-all duration-200 ${
              page === currentPage
                ? 'bg-blue-600 text-white border-blue-600'
                : 'border-gray-200 hover:bg-gray-50'
            }`}
            disabled={loading}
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

// Main SuperAdmin Management Component
const SuperAdminManagement = () => {
  const { user: currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState({
    main: false,
    action: false
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
    limit: 10
  });

  const [activeView, setActiveView] = useState("user-management");
  const [editUser, setEditUser] = useState(null);
  const [resetPasswordUser, setResetPasswordUser] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [deleteUser, setDeleteUser] = useState(null);
  const [viewLogsUser, setViewLogsUser] = useState(null);
  const [userLogs, setUserLogs] = useState([]);

  // Check authentication on component mount and route changes
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'superadmin') {
      navigate('/login', { replace: true });
      return;
    }
    
    // Set active view based on URL or default to user-management
    const path = location.pathname;
    if (path.includes('superadmin')) {
      setActiveView('user-management');
    }
    
    fetchUsers();
  }, [currentUser, navigate, location]);

  // Fetch users with error handling
  const fetchUsers = async (page = 1) => {
    if (!currentUser) return;
    
    setLoading(prev => ({ ...prev, main: true }));
    setError('');
    
    try {
      const response = await superAdminService.listUsers(page, pagination.limit);
      
      if (response.success) {
        setUsers(response.data.data || []);
        setPagination({
          page: response.data.page || 1,
          totalPages: response.data.totalPages || 1,
          total: response.data.total || 0,
          limit: pagination.limit,
        });
      } else {
        throw new Error(response.message || 'Failed to fetch users');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch users';
      setError(errorMessage);
      console.error('Error fetching users:', err);
      
      // If unauthorized, redirect to login
      if (err.response?.status === 401) {
        logout();
        navigate('/login');
      }
    } finally {
      setLoading(prev => ({ ...prev, main: false }));
    }
  };

  // Filter users based on search and role
  const filteredUsers = users.filter(user => {
    const matchesSearch = `${user.name || ''} ${user.email || ''}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    
    const matchesRole = roleFilter === "All" || user.role === roleFilter.toLowerCase();
    
    return matchesSearch && matchesRole;
  });

  // Handle page change
  const handlePageChange = (pageNumber) => {
    fetchUsers(pageNumber);
  };

  // Handle create user
  const handleCreateUser = async (newUserData) => {
    setLoading(prev => ({ ...prev, action: true }));
    setError('');
    
    try {
      const response = await superAdminService.createUser(newUserData);
      
      if (response.success) {
        setSuccess('User created successfully');
        setIsCreateModalOpen(false);
        await fetchUsers(pagination.page);
      } else {
        throw new Error(response.message || 'Failed to create user');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to create user';
      setError(errorMessage);
    } finally {
      setLoading(prev => ({ ...prev, action: false }));
    }
  };

  // Handle update user
  const handleUpdateUser = async (e, userId) => {
    e.preventDefault();
    setLoading(prev => ({ ...prev, action: true }));
    setError('');
    
    try {
      const response = await superAdminService.updateUser({
        userId: userId,
        name: editUser.name,
        role: editUser.role
      });
      
      if (response.success) {
        setSuccess('User updated successfully');
        setEditUser(null);
        await fetchUsers(pagination.page);
      } else {
        throw new Error(response.message || 'Failed to update user');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to update user';
      setError(errorMessage);
    } finally {
      setLoading(prev => ({ ...prev, action: false }));
    }
  };

  // Handle reset password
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

  // Handle delete user
  const handleDeleteUser = async (userId) => {
    setLoading(prev => ({ ...prev, action: true }));
    setError('');
    
    try {
      const response = await superAdminService.deleteUser(userId);
      
      if (response.success) {
        setSuccess('User deleted successfully');
        setDeleteUser(null);
        await fetchUsers(pagination.page);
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

  // Handle fetch user logs
  const fetchUserLogs = async (userId) => {
    setLoading(prev => ({ ...prev, action: true }));
    setError('');
    
    try {
      const response = await superAdminService.fetchUserLogs(userId);
      
      if (response.success) {
        setUserLogs(response.data || []);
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

  // Handle logout
  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      navigate('/login');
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

  // Render different views based on activeView
  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Dashboard content */}
            </div>
          </div>
        );
      
      case 'analytics':
        return (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Analytics</h2>
            {/* Analytics content */}
          </div>
        );
      
      case 'system-logs':
        return (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">System Logs</h2>
            {/* System logs content */}
          </div>
        );
      
      case 'settings':
        return (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Settings</h2>
            {/* Settings content */}
          </div>
        );
      
      case 'user-management':
      default:
        return renderUserManagement();
    }
  };

  // User Card Component
  const UserCard = ({ user }) => (
    <tr className="hover:bg-gray-50 transition-colors duration-200">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">
              {(user.name || 'UU').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
            </span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{user.name || 'Unknown User'}</h4>
            <p className="text-sm text-gray-500">{user.email || 'No email'}</p>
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
          <span>{user.last_login_at ? new Date(user.last_login_at).toLocaleDateString() : 'Never'}</span>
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
            onClick={() => fetchUserLogs(user.id)}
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

  // User Management View
  const renderUserManagement = () => (
    <div className="space-y-6 p-8">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
          <p className="text-gray-600">Manage system users and permissions</p>
        </div>
        <div className="flex gap-3 w-full lg:w-auto">
          <div className="relative flex-1 lg:flex-none lg:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all duration-200 disabled:opacity-50"
              disabled={loading.action}
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 disabled:opacity-50"
            disabled={loading.action}
          >
            <option value="All">All Roles</option>
            <option value="Admin">Admin</option>
            <option value="User">User</option>
          </select>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2.5 rounded-xl hover:from-blue-700 hover:to-indigo-700 hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2 disabled:opacity-50"
            disabled={loading.action}
          >
            <Plus size={18} />
            Add User
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-xl">
          <div className="text-2xl font-bold">{pagination.total}</div>
          <div className="text-blue-100 text-sm">Total Users</div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-xl">
          <div className="text-2xl font-bold">{users.filter(u => u.is_active).length}</div>
          <div className="text-green-100 text-sm">Active Users</div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-xl">
          <div className="text-2xl font-bold">{users.filter(u => u.role === 'admin').length}</div>
          <div className="text-purple-100 text-sm">Administrators</div>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 rounded-xl">
          <div className="text-2xl font-bold">{users.filter(u => u.role === 'user').length}</div>
          <div className="text-orange-100 text-sm">Regular Users</div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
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
          <div className="text-center py-12">
            <Users className="mx-auto text-gray-300 mb-4" size={48} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <Pagination 
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
            loading={loading.action}
          />
        )}
      </div>
    </div>
  );

  const actionLoading = loading.action || loading.main;

  if (!currentUser || currentUser.role !== 'superadmin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Toast Notifications */}
      {error && <Toast message={error} type="error" onClose={() => setError('')} />}
      {success && <Toast message={success} type="success" onClose={() => setSuccess('')} />}

      {/* Sidebar */}
      <SuperAdminSidebar 
        activeView={activeView}
        setActiveView={setActiveView}
        user={currentUser}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <div className="flex-1 ml-64">
        {renderView()}
      </div>

      {/* Modals */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <CreateUserCard 
            onCreate={handleCreateUser}
            onCancel={() => setIsCreateModalOpen(false)}
            loading={loading.action}
          />
        </div>
      )}

      {editUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Edit User</h3>
            <form onSubmit={(e) => handleUpdateUser(e, editUser.id)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={editUser.name || ''}
                  onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                  required
                  disabled={loading.action}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <select
                  value={editUser.role || 'user'}
                  onChange={(e) => setEditUser({ ...editUser, role: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                  disabled={loading.action}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditUser(null)}
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all duration-200 disabled:opacity-50"
                  disabled={loading.action}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-xl hover:bg-blue-700 flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50"
                  disabled={loading.action}
                >
                  {loading.action && <Loader size={16} className="animate-spin" />}
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {resetPasswordUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <ResetPasswordModal
            user={resetPasswordUser}
            onClose={() => setResetPasswordUser(null)}
            onReset={handleResetPassword}
            loading={loading.action}
          />
        </div>
      )}

      {deleteUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Delete User</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete {deleteUser.name}? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteUser(null)}
                className="flex-1 px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all duration-200 disabled:opacity-50"
                disabled={loading.action}
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteUser(deleteUser.id)}
                className="flex-1 bg-red-600 text-white px-4 py-3 rounded-xl hover:bg-red-700 flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50"
                disabled={loading.action}
              >
                {loading.action && <Loader size={16} className="animate-spin" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {viewLogsUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-4xl max-h-96 overflow-y-auto">
            <h3 className="text-xl font-bold text-gray-900 mb-4">User Logs</h3>
            <div className="space-y-4">
              {userLogs.length > 0 ? (
                userLogs.map(log => (
                  <div key={log.id} className="border-b pb-4 last:border-b-0">
                    <p><strong>Action:</strong> {log.action || 'N/A'}</p>
                    <p><strong>Date:</strong> {log.created_at ? new Date(log.created_at).toLocaleString() : 'N/A'}</p>
                    <p><strong>Metadata:</strong> {JSON.stringify(log.metadata || {})}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No logs found for this user</p>
              )}
            </div>
            <button 
              onClick={() => setViewLogsUser(null)}
              className="mt-4 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 disabled:opacity-50"
              disabled={loading.action}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuperAdminManagement;