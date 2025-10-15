import {
  Search,
  ChevronDown,
  Database,
  MapPin,
  Hash,
  List,
  Building2,
  Users,
  Bookmark,
  Home,
  Tag,
  Download,
  Settings,
  LogOut,
  FileText,
  BarChart2,
  Plus,
  Filter,
  MoreHorizontal,
  Mail,
  Phone,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Edit,
  Trash2,
  Eye,
  Calendar,
  User,
  Briefcase,
  Globe,
  PhoneCall,
  MailIcon,
  Map,
  Star,
  TrendingUp,
  Target,
  Zap,
  CheckCircle,
  XCircle,
  MoreVertical,
  Save,
  Folder,
  FolderOpen,
  File,
  PieChart,
  BarChart,
  LineChart,
  HelpCircle,
  Bell,
  Shield,
  CreditCard,
  UserPlus,
  DownloadCloud,
  Upload,
  EyeOff,
  Share2,
  Archive,
  RefreshCw,
  Play,
  Pause,
  StopCircle,
  Calendar as CalendarIcon,
  Clock,
  AlertCircle,
  CheckSquare,
  Square,
  Filter as FilterIcon,
  SortAsc,
  SortDesc,
  Grid,
  Table,
  Layout,
  MoreHorizontal as MoreHorizontalIcon,
  GraduationCap,
  Briefcase as BriefcaseIcon,
  Award,
  Languages,
  Code,
  Eye as EyeIcon,
  Download as DownloadIcon,
  FileCode,
  BookOpen,
  Shield as ShieldIcon,
  CreditCard as CreditCardIcon,
  Bell as BellIcon,
  Menu,
  X,
  Key,
  Lock,
  Smartphone,
  QrCode
} from 'lucide-react';
import { useState, useEffect } from "react";
//import OTPInput from './OtpInput';

const SettingsView = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [showTwoFactorModal, setShowTwoFactorModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [twoFactorAction, setTwoFactorAction] = useState(null);
  const [twoFactorSetup, setTwoFactorSetup] = useState({
    step: 1,
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=otpauth://totp/DataScope:john.smith@company.com?secret=JBSWY3DPEHPK3PXP&issuer=DataScope',
    secret: 'JBSWY3DPEHPK3PXP',
    otpCode: ''
  });

  const [settings, setSettings] = useState({
    profile: {
      name: 'John Smith',
      email: 'john.smith@company.com',
      phone: '+1-555-0100',
      company: 'TechCorp Inc',
      role: 'Premium User',
      department: 'Sales',
      jobTitle: 'Sales Director',
      location: 'San Francisco, CA',
      bio: 'Sales professional with 8+ years of experience in enterprise software solutions. Passionate about building meaningful business relationships.'
    },
    notifications: {
      email: true,
      push: true,
      weeklyReports: false,
      newMatches: true,
      exportComplete: true,
      systemUpdates: false,
      securityAlerts: true,
      productUpdates: true,
      newsletter: false
    },
    security: {
      twoFactorAuth: {
        enabled: false,
        qrCode: {
          enabled: false,
          setupComplete: false
        },
        email: {
          enabled: false
        }
      },
      password: {
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }
    }
  });

  const tabs = [
    { 
      id: 'profile', 
      name: 'Profile Settings', 
      icon: User, 
      color: 'blue'
    },
    { 
      id: 'notifications', 
      name: 'Notifications', 
      icon: Bell, 
      color: 'purple'
    },
    { 
      id: 'security', 
      name: 'Security & Privacy', 
      icon: Shield, 
      color: 'green'
    },
    { 
      id: 'reset-password', 
      name: 'Reset Password', 
      icon: Lock, 
      color: 'red'
    }
  ];

  const handleSaveSettings = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Settings saved:', settings);
    setIsSaving(false);
  };

  const handleResetSettings = () => {
    if (window.confirm('Are you sure you want to reset all settings to default?')) {
      console.log('Resetting settings...');
    }
  };

  const handlePasswordReset = async () => {
    if (settings.security.password.newPassword !== settings.security.password.confirmPassword) {
      alert('New passwords do not match!');
      return;
    }
    
    if (settings.security.password.newPassword.length < 8) {
      alert('Password must be at least 8 characters long!');
      return;
    }

    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Password reset:', settings.security.password);
    
    setSettings({
      ...settings,
      security: {
        ...settings.security,
        password: {
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        }
      }
    });
    
    setIsSaving(false);
    alert('Password updated successfully!');
  };

  const handleTwoFactorAction = (action) => {
    if (action === 'disable') {
      // Directly disable 2FA without showing modal
      setSettings({
        ...settings,
        security: {
          ...settings.security,
          twoFactorAuth: {
            enabled: false,
            qrCode: {
              enabled: false,
              setupComplete: false
            },
            email: {
              enabled: false
            }
          }
        }
      });
    } else {
      setTwoFactorAction(action);
      setShowTwoFactorModal(true);
    }
  };

  // Manual OTP verification function
  const handleSubmitOTP = async () => {
    if (twoFactorSetup.otpCode.length !== 6) {
      alert('Please enter a complete 6-digit OTP code');
      return;
    }

    setIsSaving(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const isValid = /^\d{6}$/.test(twoFactorSetup.otpCode);
      
      if (isValid) {
        setSettings({
          ...settings,
          security: {
            ...settings.security,
            twoFactorAuth: {
              ...settings.security.twoFactorAuth,
              qrCode: {
                enabled: true,
                setupComplete: true
              },
              enabled: true
            }
          }
        });
        setTwoFactorSetup({ 
          step: 1, 
          qrCodeUrl: '',
          secret: '',
          otpCode: '' 
        });
        setShowTwoFactorModal(false);
        setShowSuccessModal(true);
      } else {
        alert('Invalid OTP code. Please enter a valid 6-digit code.');
        // Reset OTP code on invalid input
        setTwoFactorSetup(prev => ({ ...prev, otpCode: '' }));
      }
    } catch (error) {
      alert('Verification failed. Please try again.');
      setTwoFactorSetup(prev => ({ ...prev, otpCode: '' }));
    } finally {
      setIsSaving(false);
    }
  };

  const handleTwoFactorSetup = async () => {
    if (twoFactorSetup.step === 1) {
      setTwoFactorSetup({ ...twoFactorSetup, step: 2 });
    }
  };

  const handleOtpCodeChange = (code) => {
    setTwoFactorSetup({ ...twoFactorSetup, otpCode: code });
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
  };

  const confirmTwoFactorAction = () => {
    if (twoFactorAction === 'enable') {
      setSettings({
        ...settings,
        security: {
          ...settings.security,
          twoFactorAuth: {
            ...settings.security.twoFactorAuth,
            enabled: true
          }
        }
      });
      setShowTwoFactorModal(false);
    } else if (twoFactorAction === 'qr') {
      setSettings({
        ...settings,
        security: {
          ...settings.security,
          twoFactorAuth: {
            ...settings.security.twoFactorAuth,
            qrCode: {
              enabled: true,
              setupComplete: false
            },
            email: {
              enabled: false
            }
          }
        }
      });
      setTwoFactorSetup({ 
        step: 1, 
        qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=otpauth://totp/DataScope:john.smith@company.com?secret=JBSWY3DPEHPK3PXP&issuer=DataScope',
        secret: 'JBSWY3DPEHPK3PXP',
        otpCode: '' 
      });
      setShowTwoFactorModal(false);
    } else if (twoFactorAction === 'email') {
      setSettings({
        ...settings,
        security: {
          ...settings.security,
          twoFactorAuth: {
            ...settings.security.twoFactorAuth,
            email: {
              enabled: true
            },
            qrCode: {
              enabled: false,
              setupComplete: false
            }
          }
        }
      });
      setShowTwoFactorModal(false);
    }
    setTwoFactorAction(null);
  };

  const TwoFactorModal = () => {
    if (!showTwoFactorModal) return null;

    const getModalContent = () => {
      if (twoFactorAction === 'enable') {
        return {
          title: 'Enable Two-Factor Authentication',
          description: 'Adding an extra layer of security to your account helps protect your data from unauthorized access.',
          confirmText: 'Enable 2FA',
          confirmColor: 'bg-green-600 hover:bg-green-700',
          onConfirm: confirmTwoFactorAction
        };
      } else if (twoFactorAction === 'qr') {
        return {
          title: 'Set Up Two-Factor Authentication',
          description: 'Scan the QR code with your authenticator app to set up two-factor authentication.',
          confirmText: 'Submit',
          confirmColor: 'bg-blue-600 hover:bg-blue-700',
          onConfirm: handleSubmitOTP,
          customContent: (
            <div className="space-y-4">
              {/* QR Code Section */}
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <div className="border border-gray-300 p-2 rounded-lg bg-white shadow-sm">
                    <img 
                      src={twoFactorSetup.qrCodeUrl} 
                      alt="QR Code" 
                      className="w-28 h-28"
                    />
                  </div>
                </div>
              </div>

              {/* Manual Code Entry Section */}
              <div className="space-y-2 text-center">
                <p className="text-xs text-gray-600 font-medium">Enter this code manually:</p>
                <div className="flex items-center justify-center">
                  <div className="bg-gray-50 px-3 py-2 rounded-lg font-mono text-sm text-center border border-gray-200">
                    {twoFactorSetup.secret}
                  </div>
                </div>
              </div>

              {/* OTP Input Section - Now fully integrated in the modal */}
              <div className="space-y-3 pt-2">
                <div className="text-center">
                  <h4 className="text-sm font-medium text-gray-900 mb-1">Enter OTP Code</h4>
                  <p className="text-xs text-gray-600">
                    Enter the 6-digit code from your authenticator app
                  </p>
                </div>
                
                <div className="flex justify-center px-2">
                  <OTPInput
                    value={twoFactorSetup.otpCode}
                    onChange={handleOtpCodeChange}
                    length={6}
                  />
                </div>
                
                {isSaving && (
                  <div className="flex flex-col items-center justify-center space-y-1">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-green-600 border-t-transparent"></div>
                    <p className="text-xs text-green-600">Verifying OTP code...</p>
                  </div>
                )}
              </div>
            </div>
          )
        };
      } else if (twoFactorAction === 'email') {
        return {
          title: 'Enable Email Authentication',
          description: `Verification codes will be sent to ${settings.profile.email} when signing in.`,
          confirmText: 'Enable Email 2FA',
          confirmColor: 'bg-purple-600 hover:bg-purple-700',
          onConfirm: confirmTwoFactorAction
        };
      }
    };

    const content = getModalContent();

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-xl max-w-xs w-full transform transition-all">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-base font-bold text-gray-900">{content.title}</h3>
            <p className="text-xs text-gray-600 mt-1">{content.description}</p>
          </div>
          
          <div className="p-4">
            {content.customContent}
          </div>

          <div className="flex gap-2 p-4 border-t border-gray-200">
            <button
              onClick={() => {
                setShowTwoFactorModal(false);
                setTwoFactorAction(null);
                setTwoFactorSetup({ 
                  step: 1, 
                  qrCodeUrl: '',
                  secret: '',
                  otpCode: '' 
                });
              }}
              className="flex-1 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium text-xs"
            >
              Cancel
            </button>
            
            <button
              onClick={content.onConfirm}
              disabled={isSaving || (twoFactorAction === 'qr' && twoFactorSetup.otpCode.length !== 6)}
              className={`flex-1 px-3 py-2 text-white rounded-lg transition font-medium text-xs ${content.confirmColor} disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isSaving ? (
                <>
                  <div className="animate-spin rounded-full h-3 w-3 border-2 border-white border-t-transparent mx-auto"></div>
                </>
              ) : (
                content.confirmText
              )}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const SuccessModal = () => {
    if (!showSuccessModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-xl max-w-xs w-full transform transition-all">
          <div className="p-4 text-center">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle size={20} className="text-green-600" />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-2">
              Two-Factor Authentication Successfully Set Up!
            </h3>
            <p className="text-xs text-gray-600 mb-4">
              Your account is now protected with QR code and OTP authentication.
            </p>
            <button
              onClick={handleCloseSuccessModal}
              className="w-full bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition font-medium text-xs"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    );
  };

  const ActiveIcon = tabs.find(tab => tab.id === activeTab)?.icon;

  // Check if any 2FA method is enabled
  const isTwoFactorEnabled = settings.security.twoFactorAuth.enabled;
  const isQrCodeEnabled = settings.security.twoFactorAuth.qrCode.enabled;
  const isEmailEnabled = settings.security.twoFactorAuth.email.enabled;

  // Check if any option is active (for disabling other options)
  const isAnyOptionActive = isQrCodeEnabled || isEmailEnabled;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Account Settings</h2>
          <p className="text-gray-600 mt-2">Manage your preferences and customize your experience</p>
        </div>
        <div className="flex gap-3 mt-4 lg:mt-0">
          <button
            onClick={handleResetSettings}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200 font-medium flex items-center gap-2 shadow-sm"
          >
            <RefreshCw size={18} />
            Reset
          </button>
          <button
            onClick={handleSaveSettings}
            disabled={isSaving}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/25"
          >
            {isSaving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                Saving...
              </>
            ) : (
              <>
                <Save size={18} />
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>

      {/* Top Navigation Tabs */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-1">
        <div className="flex flex-wrap gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-6 py-4 rounded-xl transition-all duration-200 font-medium ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/25'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon size={20} />
                <span className="font-semibold">{tab.name}</span>
                {isActive && (
                  <div className="w-2 h-2 bg-white rounded-full ml-1"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Tab Header */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            {ActiveIcon && (
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <ActiveIcon size={20} className="text-white" />
              </div>
            )}
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                {tabs.find(tab => tab.id === activeTab)?.name}
              </h3>
              <p className="text-gray-600 text-sm mt-1">
                {activeTab === 'profile' && 'Manage your personal information and profile details'}
                {activeTab === 'notifications' && 'Customize your notification preferences'}
                {activeTab === 'security' && 'Enhance your account security and privacy settings'}
                {activeTab === 'reset-password' && 'Update your password and security settings'}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'profile' && (
            <div className="space-y-8">
              {/* Profile Header */}
              <div className="flex items-center gap-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  JS
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-gray-900">{settings.profile.name}</h4>
                  <p className="text-gray-600">{settings.profile.jobTitle} • {settings.profile.department}</p>
                  <p className="text-sm text-gray-500 mt-1">{settings.profile.company} • {settings.profile.location}</p>
                </div>
                <button className="px-4 py-2 bg-white text-gray-700 rounded-lg border border-gray-300 hover:bg-gray-50 transition font-medium shadow-sm">
                  <Edit size={16} className="inline mr-2" />
                  Edit Profile
                </button>
              </div>

              {/* Bio Section */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">About</label>
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <p className="text-gray-700 leading-relaxed">{settings.profile.bio}</p>
                </div>
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={settings.profile.name}
                    onChange={(e) => setSettings({
                      ...settings,
                      profile: { ...settings.profile, name: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white shadow-sm"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={settings.profile.email}
                    onChange={(e) => setSettings({
                      ...settings,
                      profile: { ...settings.profile, email: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white shadow-sm"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={settings.profile.phone}
                    onChange={(e) => setSettings({
                      ...settings,
                      profile: { ...settings.profile, phone: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white shadow-sm"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Job Title</label>
                  <input
                    type="text"
                    value={settings.profile.jobTitle}
                    onChange={(e) => setSettings({
                      ...settings,
                      profile: { ...settings.profile, jobTitle: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white shadow-sm"
                    placeholder="Enter your job title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Company</label>
                  <input
                    type="text"
                    value={settings.profile.company}
                    onChange={(e) => setSettings({
                      ...settings,
                      profile: { ...settings.profile, company: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white shadow-sm"
                    placeholder="Enter your company"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Department</label>
                  <select
                    value={settings.profile.department}
                    onChange={(e) => setSettings({
                      ...settings,
                      profile: { ...settings.profile, department: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white shadow-sm"
                  >
                    <option>Sales</option>
                    <option>Marketing</option>
                    <option>Engineering</option>
                    <option>Product</option>
                    <option>Operations</option>
                    <option>HR</option>
                    <option>Finance</option>
                  </select>
                </div>
                <div className="lg:col-span-2">
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Location</label>
                  <input
                    type="text"
                    value={settings.profile.location}
                    onChange={(e) => setSettings({
                      ...settings,
                      profile: { ...settings.profile, location: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white shadow-sm"
                    placeholder="Enter your location"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Email Notifications */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
                      <Mail size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Email Notifications</h4>
                      <p className="text-sm text-gray-600">Manage your email preferences</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {Object.entries(settings.notifications)
                      .filter(([key]) => ['email', 'weeklyReports', 'newMatches', 'exportComplete', 'newsletter'].includes(key))
                      .map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between py-2">
                        <div>
                          <p className="font-medium text-gray-900 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                          </p>
                          <p className="text-sm text-gray-600">
                            Receive email alerts for {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                          </p>
                        </div>
                        <button
                          onClick={() => setSettings({
                            ...settings,
                            notifications: {
                              ...settings.notifications,
                              [key]: !value
                            }
                          })}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                            value ? 'bg-blue-600' : 'bg-gray-300'
                          } shadow-sm`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                              value ? 'translate-x-6' : 'translate-x-1'
                            } shadow-sm`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* System Notifications */}
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center shadow-sm">
                      <Bell size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">System Notifications</h4>
                      <p className="text-sm text-gray-600">App and security alerts</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {Object.entries(settings.notifications)
                      .filter(([key]) => ['push', 'systemUpdates', 'securityAlerts', 'productUpdates'].includes(key))
                      .map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between py-2">
                        <div>
                          <p className="font-medium text-gray-900 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                          </p>
                          <p className="text-sm text-gray-600">
                            Get notified about {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                          </p>
                        </div>
                        <button
                          onClick={() => setSettings({
                            ...settings,
                            notifications: {
                              ...settings.notifications,
                              [key]: !value
                            }
                          })}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                            value ? 'bg-purple-600' : 'bg-gray-300'
                          } shadow-sm`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                              value ? 'translate-x-6' : 'translate-x-1'
                            } shadow-sm`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Notification Summary */}
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-4">Notification Summary</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                    <div className="text-2xl font-bold text-blue-600">
                      {Object.values(settings.notifications).filter(Boolean).length}
                    </div>
                    <div className="text-sm text-gray-600">Active Notifications</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                    <div className="text-2xl font-bold text-green-600">
                      {Object.entries(settings.notifications).filter(([key]) => ['email', 'weeklyReports', 'newMatches'].includes(key) && settings.notifications[key]).length}
                    </div>
                    <div className="text-sm text-gray-600">Email Alerts</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                    <div className="text-2xl font-bold text-purple-600">
                      {Object.entries(settings.notifications).filter(([key]) => ['push', 'systemUpdates', 'securityAlerts'].includes(key) && settings.notifications[key]).length}
                    </div>
                    <div className="text-sm text-gray-600">System Alerts</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-8">
              {/* Two-Factor Authentication */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border border-green-200">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Shield size={24} className="text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">Two-Factor Authentication</h4>
                      <p className="text-gray-600">Add an extra layer of security to your account</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    {/* Top button - only shows Disable 2FA when enabled, otherwise blurred */}
                    {isTwoFactorEnabled ? (
                      <button
                        onClick={() => handleTwoFactorAction('disable')}
                        className="bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition-all duration-200 font-medium shadow-lg shadow-red-500/25"
                      >
                        Disable 2FA
                      </button>
                    ) : (
                      <button
                        disabled
                        className="bg-gray-400 text-white px-6 py-3 rounded-xl transition-all duration-200 font-medium shadow-lg opacity-50 cursor-not-allowed"
                      >
                        Disable 2FA
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  {/* QR Code & OTP Authentication */}
                  <div className={`bg-white rounded-xl p-6 border transition-all duration-300 ${
                    isQrCodeEnabled 
                      ? 'border-green-200 shadow-sm' 
                      : 'border-gray-200'
                  }`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <QrCode size={20} className="text-blue-600" />
                        <div>
                          <h5 className="font-semibold text-gray-900">QR Code & OTP</h5>
                          <p className="text-sm text-gray-600">Scan QR code and enter OTP for authentication</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleTwoFactorAction('qr')}
                        disabled={isAnyOptionActive}
                        className={`px-4 py-2 rounded-lg font-medium transition ${
                          isQrCodeEnabled
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : isAnyOptionActive
                            ? 'bg-gray-400 text-gray-700 cursor-not-allowed opacity-50'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        } shadow-sm`}
                      >
                        {isQrCodeEnabled ? 'Configure' : 'Enable'}
                      </button>
                    </div>

                    {isQrCodeEnabled && !settings.security.twoFactorAuth.qrCode.setupComplete && (
                      <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <p className="text-blue-800 text-sm">
                          QR Code authentication is enabled but not fully set up. Click "Configure" to complete setup.
                        </p>
                      </div>
                    )}

                    {settings.security.twoFactorAuth.qrCode.setupComplete && (
                      <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="flex items-center gap-2 text-green-700">
                          <CheckCircle size={16} />
                          <span className="font-medium">QR Code & OTP authentication is active</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Email Verification */}
                  <div className={`bg-white rounded-xl p-6 border transition-all duration-300 ${
                    isEmailEnabled 
                      ? 'border-green-200 shadow-sm' 
                      : 'border-gray-200'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Mail size={20} className="text-purple-600" />
                        <div>
                          <h5 className="font-semibold text-gray-900">Email Verification</h5>
                          <p className="text-sm text-gray-600">Receive verification codes via email</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleTwoFactorAction('email')}
                        disabled={isAnyOptionActive}
                        className={`px-4 py-2 rounded-lg font-medium transition ${
                          isEmailEnabled
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : isAnyOptionActive
                            ? 'bg-gray-400 text-gray-700 cursor-not-allowed opacity-50'
                            : 'bg-purple-600 text-white hover:bg-purple-700'
                        } shadow-sm`}
                      >
                        {isEmailEnabled ? 'Active' : 'Enable'}
                      </button>
                    </div>
                    
                    {isEmailEnabled && (
                      <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="flex items-center gap-2 text-green-700">
                          <CheckCircle size={16} />
                          <span className="font-medium">Email verification is active</span>
                        </div>
                        <p className="text-sm text-green-600 mt-1">
                          Verification codes will be sent to {settings.profile.email}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reset-password' && (
            <div className="space-y-8">
              {/* Password Reset */}
              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border border-red-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Lock size={24} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Change Password</h4>
                    <p className="text-gray-600">Update your account password for enhanced security</p>
                  </div>
                </div>

                <div className="space-y-4 max-w-2xl">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Current Password</label>
                    <input
                      type="password"
                      value={settings.security.password.currentPassword}
                      onChange={(e) => setSettings({
                        ...settings,
                        security: {
                          ...settings.security,
                          password: {
                            ...settings.security.password,
                            currentPassword: e.target.value
                          }
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition bg-white shadow-sm"
                      placeholder="Enter current password"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">New Password</label>
                    <input
                      type="password"
                      value={settings.security.password.newPassword}
                      onChange={(e) => setSettings({
                        ...settings,
                        security: {
                          ...settings.security,
                          password: {
                            ...settings.security.password,
                            newPassword: e.target.value
                          }
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition bg-white shadow-sm"
                      placeholder="Enter new password"
                    />
                    <p className="text-xs text-gray-500 mt-1">Password must be at least 8 characters long</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      value={settings.security.password.confirmPassword}
                      onChange={(e) => setSettings({
                        ...settings,
                        security: {
                          ...settings.security,
                          password: {
                            ...settings.security.password,
                            confirmPassword: e.target.value
                          }
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition bg-white shadow-sm"
                      placeholder="Confirm new password"
                    />
                  </div>
                  <button
                    onClick={handlePasswordReset}
                    disabled={isSaving}
                    className="bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition-all duration-200 font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-red-500/25"
                  >
                    {isSaving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        Updating...
                      </>
                    ) : (
                      <>
                        <Lock size={18} />
                        Update Password
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Password Requirements */}
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-4">Password Requirements</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full ${
                      settings.security.password.newPassword.length >= 8 ? 'bg-green-500' : 'bg-gray-300'
                    }`}></div>
                    <span className={settings.security.password.newPassword.length >= 8 ? 'text-green-600' : 'text-gray-600'}>
                      At least 8 characters
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full ${
                      /[A-Z]/.test(settings.security.password.newPassword) ? 'bg-green-500' : 'bg-gray-300'
                    }`}></div>
                    <span className={/[A-Z]/.test(settings.security.password.newPassword) ? 'text-green-600' : 'text-gray-600'}>
                      One uppercase letter
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full ${
                      /[a-z]/.test(settings.security.password.newPassword) ? 'bg-green-500' : 'bg-gray-300'
                    }`}></div>
                    <span className={/[a-z]/.test(settings.security.password.newPassword) ? 'text-green-600' : 'text-gray-600'}>
                      One lowercase letter
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full ${
                      /[0-9]/.test(settings.security.password.newPassword) ? 'bg-green-500' : 'bg-gray-300'
                    }`}></div>
                    <span className={/[0-9]/.test(settings.security.password.newPassword) ? 'text-green-600' : 'text-gray-600'}>
                      One number
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Two-Factor Authentication Modal */}
      <TwoFactorModal />

      {/* Success Modal */}
      <SuccessModal />
    </div>
  );
};

export default SettingsView;