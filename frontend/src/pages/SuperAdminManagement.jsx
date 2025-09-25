import React, { useState, useEffect, useCallback } from "react";
import {
  Search,
  Filter,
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
  CheckCircle,
  AlertTriangle
} from "lucide-react";

const CreateUserCard = React.memo(({ onCreate, onCancel }) => {
  const [newUser, setNewUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "User",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = useCallback((field, value) => {
    setNewUser((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    onCreate(newUser);
    setNewUser({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      role: "User",
    });
  }, [newUser, onCreate]);

  return (
    <div className="bg-white rounded-xl p-4 w-full max-w-sm shadow-lg border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Create New User</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <input
            type="text"
            placeholder="First Name"
            value={newUser.firstName}
            onChange={(e) => handleChange('firstName', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
            required
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="Last Name"
            value={newUser.lastName}
            onChange={(e) => handleChange('lastName', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
            required
          />
        </div>
        <div>
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
            required
          />
        </div>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={newUser.password}
            onChange={(e) => handleChange('password', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm pr-10"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            {showPassword ? <EyeOff size={16} /> : <EyeIcon size={16} />}
          </button>
        </div>
        <div>
          <select
            value={newUser.role}
            onChange={(e) => handleChange('role', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
          >
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 text-sm transition-all duration-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-all duration-200"
          >
            Create User
          </button>
        </div>
      </form>
    </div>
  );
});

const ResetPasswordModal = React.memo(({ user, onClose, onReset }) => {
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState({
    old: false,
    new: false,
    confirm: false
  });

  const handleChange = useCallback((field, value) => {
    setPasswordForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      alert("Password must be at least 6 characters long!");
      return;
    }
    onReset(passwordForm);
    setPasswordForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
  }, [passwordForm, onReset]);

  return (
    <div className="bg-white rounded-xl p-4 w-full max-w-sm shadow-lg border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Reset Password for {user.firstName} {user.lastName}</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <input
            type={showPassword.old ? "text" : "password"}
            placeholder="Old Password"
            value={passwordForm.oldPassword}
            onChange={(e) => handleChange('oldPassword', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm pr-10"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => ({ ...prev, old: !prev.old }))}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            {showPassword.old ? <EyeOff size={16} /> : <EyeIcon size={16} />}
          </button>
        </div>
        
        <div className="relative">
          <input
            type={showPassword.new ? "text" : "password"}
            placeholder="New Password"
            value={passwordForm.newPassword}
            onChange={(e) => handleChange('newPassword', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm pr-10"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => ({ ...prev, new: !prev.new }))}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            {showPassword.new ? <EyeOff size={16} /> : <EyeIcon size={16} />}
          </button>
        </div>
        <div className="relative">
          <input
            type={showPassword.confirm ? "text" : "password"}
            placeholder="Confirm Password"
            value={passwordForm.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm pr-10"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => ({ ...prev, confirm: !prev.confirm }))}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            {showPassword.confirm ? <EyeOff size={16} /> : <EyeIcon size={16} />}
          </button>
        </div>
        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 text-sm transition-all duration-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-all duration-200"
          >
            Reset Password
          </button>
        </div>
      </form>
    </div>
  );
});

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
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
          disabled={currentPage === 1}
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
            disabled={page === '...'}
          >
            {page}
          </button>
        ))}
        
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

const SuperAdminManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(5);

  const [users, setUsers] = useState([
    {
      id: 1,
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      role: "Admin",
      status: "active",
      lastLogin: "2024-01-15 14:30",
      avatar: "JD",
    },
    {
      id: 2,
      firstName: "Jane",
      lastName: "Smith",
      email: "jane@example.com",
      role: "User",
      status: "active",
      lastLogin: "2024-01-14 09:15",
      avatar: "JS",
    },
    {
      id: 3,
      firstName: "Mike",
      lastName: "Johnson",
      email: "mike@example.com",
      role: "Admin",
      status: "active",
      lastLogin: "2024-01-10 16:45",
      avatar: "MJ",
    },
    {
      id: 4,
      firstName: "Sarah",
      lastName: "Wilson",
      email: "sarah@example.com",
      role: "User",
      status: "active",
      lastLogin: "2024-01-16 11:20",
      avatar: "SW",
    },
    {
      id: 5,
      firstName: "David",
      lastName: "Brown",
      email: "david@example.com",
      role: "User",
      status: "active",
      lastLogin: "2024-01-17 08:45",
      avatar: "DB",
    },
    {
      id: 6,
      firstName: "Emily",
      lastName: "Davis",
      email: "emily@example.com",
      role: "Admin",
      status: "active",
      lastLogin: "2024-01-18 15:20",
      avatar: "ED",
    },
    {
      id: 7,
      firstName: "Robert",
      lastName: "Miller",
      email: "robert@example.com",
      role: "User",
      status: "active",
      lastLogin: "2024-01-19 10:30",
      avatar: "RM",
    },
    {
      id: 8,
      firstName: "Lisa",
      lastName: "Anderson",
      email: "lisa@example.com",
      role: "Admin",
      status: "active",
      lastLogin: "2024-01-20 13:15",
      avatar: "LA",
    },
    {
      id: 9,
      firstName: "Michael",
      lastName: "Taylor",
      email: "michael@example.com",
      role: "User",
      status: "active",
      lastLogin: "2024-01-21 09:45",
      avatar: "MT",
    },
    {
      id: 10,
      firstName: "Jennifer",
      lastName: "Thomas",
      email: "jennifer@example.com",
      role: "User",
      status: "active",
      lastLogin: "2024-01-22 16:30",
      avatar: "JT",
    }
  ]);

  const [editUser, setEditUser] = useState(null);
  const [resetPasswordUser, setResetPasswordUser] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [deleteUser, setDeleteUser] = useState(null);

  // Filter users based on search and role filter
  const filteredUsers = users.filter(user => {
    const matchesSearch = `${user.firstName} ${user.lastName} ${user.email} `
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    
    const matchesRole = roleFilter === "All" || user.role === roleFilter;
    
    return matchesSearch && matchesRole;
  });

  // Pagination calculations
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, roleFilter]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateUser = async (newUserData) => {
    const userToAdd = {
      id: users.length + 1,
      ...newUserData,
      status: "active",
      lastLogin: new Date().toISOString().split('T')[0] + " " + new Date().toTimeString().split(' ')[0],
      avatar: `${newUserData.firstName[0]}${newUserData.lastName[0]}`
    };
    
    setUsers([...users, userToAdd]);
    setIsCreateModalOpen(false);
  };

  const handleUpdateUser = async (e, id) => {
    e.preventDefault();
    setUsers(
      users.map((u) =>
        u.id === id
          ? {
              ...u,
              firstName: editUser.firstName,
              lastName: editUser.lastName,
              role: editUser.role,
            }
          : u
      )
    );
    setEditUser(null);
  };

  const handleResetPassword = async (passwordForm) => {
    alert(`Password reset successfully for ${resetPasswordUser.firstName} ${resetPasswordUser.lastName}`);
    setResetPasswordUser(null);
  };

  const handleDeleteUser = async (id) => {
    setUsers(users.filter((u) => u.id !== id));
    setDeleteUser(null);
  };

  const UserCard = ({ user }) => (
    <tr className="hover:bg-gray-50 transition-colors duration-200">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">{user.avatar}</span>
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
          <span>{user.role}</span>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-2 text-gray-600">
          <Activity size={14} className="text-green-500" />
          <span>{user.lastLogin.split(' ')[0]}</span>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Active
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex gap-2">
          <button
            onClick={() => setEditUser(user)}
            className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all duration-200"
            title="Edit User"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => setResetPasswordUser(user)}
            className="p-2 bg-yellow-50 text-yellow-600 rounded-lg hover:bg-yellow-100 transition-all duration-200"
            title="Reset Password"
          >
            <Key size={16} />
          </button>
          <button
            onClick={() => setDeleteUser(user)}
            className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all duration-200"
            title="Delete User"
          >
            <Trash2 size={16} />
          </button>
          <button className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-all duration-200"
            title="View Logs"
          >
            <FileSearch size={16} />
          </button>
        </div>
      </td>
    </tr>
  );

  return (
    <div className="space-y-6">
      {/* Header Section */}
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
              className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all duration-200"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            <option value="All">All Roles</option>
            <option value="Admin">Admin</option>
            <option value="User">User</option>
          </select>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2.5 rounded-xl hover:from-blue-700 hover:to-indigo-700 hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2"
          >
            <Plus size={18} />
            Add User
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-xl hover:scale-105 transition-transform duration-300 transform-gpu">
          <div className="text-2xl font-bold">{users.length}</div>
          <div className="text-blue-100 text-sm">Total Users</div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-xl hover:scale-105 transition-transform duration-300 transform-gpu">
          <div className="text-2xl font-bold">{users.filter(u => u.status === 'active').length}</div>
          <div className="text-green-100 text-sm">Active Users</div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-xl hover:scale-105 transition-transform duration-300 transform-gpu">
          <div className="text-2xl font-bold">{users.filter(u => u.role === 'Admin').length}</div>
          <div className="text-purple-100 text-sm">Administrators</div>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 rounded-xl hover:scale-105 transition-transform duration-300 transform-gpu">
          <div className="text-2xl font-bold">{users.filter(u => u.role === 'User').length}</div>
          <div className="text-orange-100 text-sm">Regular Users</div>
        </div>
      </div>

      {/* User Table */}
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
              {currentUsers.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <Users className="mx-auto text-gray-300 mb-4" size={48} />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Create User Modal */}
      {isCreateModalOpen && (
        <div 
          key="create-user-modal"
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsCreateModalOpen(false);
            }
          }}
        >
          <CreateUserCard 
            onCreate={handleCreateUser}
            onCancel={() => setIsCreateModalOpen(false)}
          />
        </div>
      )}

      {/* Edit User Modal */}
      {editUser && (
        <div 
          key={`edit-user-${editUser.id}`}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setEditUser(null);
            }
          }}
        >
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Edit User</h3>
            <form onSubmit={(e) => handleUpdateUser(e, editUser.id)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input
                  type="text"
                  value={editUser.firstName}
                  onChange={(e) => setEditUser({ ...editUser, firstName: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input
                  type="text"
                  value={editUser.lastName}
                  onChange={(e) => setEditUser({ ...editUser, lastName: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <select
                  value={editUser.role}
                  onChange={(e) => setEditUser({ ...editUser, role: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="User">User</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditUser(null)}
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-xl hover:bg-blue-700 transition-all duration-200"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reset Password Modal */}
      {resetPasswordUser && (
        <div 
          key={`reset-password-${resetPasswordUser.id}`}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setResetPasswordUser(null);
            }
          }}
        >
          <ResetPasswordModal
            user={resetPasswordUser}
            onClose={() => setResetPasswordUser(null)}
            onReset={handleResetPassword}
          />
        </div>
      )}

      {/* Delete User Modal */}
      {deleteUser && (
        <div 
          key={`delete-user-${deleteUser.id}`}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setDeleteUser(null);
            }
          }}
        >
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Delete User</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete {deleteUser.firstName} {deleteUser.lastName}? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteUser(null)}
                className="flex-1 px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all duration-200"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteUser(deleteUser.id)}
                className="flex-1 bg-red-600 text-white px-4 py-3 rounded-xl hover:bg-red-700 transition-all duration-200"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuperAdminManagement;