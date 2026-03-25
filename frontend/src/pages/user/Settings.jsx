import React, { useState, useRef, useEffect } from "react";
import {
  Shield,
  Lock,
  CheckCircle,
  Eye,
  EyeOff,
  Key,
  ArrowLeft,
  Copy,
  Cpu,
  Fingerprint,
  UserCog,
  Sparkles,
  Clock,
  ShieldCheck,
  KeyRound,
  Settings,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import { authService } from '../../services/auth';
import { useAuth } from "../../contexts/AuthContext";

const SettingsView = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("security");
  const [isSaving, setIsSaving] = useState(false);
  const [showTwoFactorModal, setShowTwoFactorModal] = useState(false);
  const [showOtpVerification, setShowOtpVerification] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successType, setSuccessType] = useState(""); // "password" or "2fa"
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [qrCodeData, setQrCodeData] = useState(null);
  const [error, setError] = useState("");

  const otpRefs = useRef([]);

  const colorScheme = {
    primary: "from-brand-500 to-brand-700",
    secondary: "from-indigo-500 to-blue-600",
  };

  const [settings, setSettings] = useState({
    security: {
      twoFactorEnabled: false,
      password: {
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      },
    },
  });

  const tabs = [
    {
      id: "security",
      name: "Security",
      icon: Shield,
      description: "2FA settings",
      color: "from-blue-500 to-indigo-600"
    },
    {
      id: "password",
      name: "Password",
      icon: Lock,
      description: "Reset password",
      color: "from-cyan-500 to-blue-600"
    },
  ];

  useEffect(() => {
    // Focus first OTP input when modal opens
    if (showOtpVerification && otpRefs.current[0]) {
      otpRefs.current[0].focus();
    }
  }, [showOtpVerification]);

  // Fetch initial 2FA status from user context
  useEffect(() => {
    check2FAStatus();
  }, [user]);

  const check2FAStatus = async () => {
    try {
      setSettings(prev => ({
        ...prev,
        security: {
          ...prev.security,
          twoFactorEnabled: user?.two_factor_enabled || false
        }
      }));
    } catch (error) {
      console.error("Error checking 2FA status:", error);
    }
  };

  const handlePasswordUpdate = async () => {
    if (
      settings.security.password.newPassword !==
      settings.security.password.confirmPassword
    ) {
      setError("New passwords don't match");
      return;
    }

    if (settings.security.password.newPassword.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    setIsSaving(true);
    setError("");

    try {
      await authService.changePassword(
        settings.security.password.currentPassword,
        settings.security.password.newPassword,
        settings.security.password.confirmPassword
      );

      // Show password success message
      setSuccessType("password");
      setShowSuccessMessage(true);

      // Reset password fields
      setSettings({
        ...settings,
        security: {
          ...settings.security,
          password: {
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
          },
        },
      });
    } catch (error) {
      setError(error.response?.data?.error || error.message || "Failed to update password");
    } finally {
      setIsSaving(false);
    }
  };

  const setupTwoFactorAuth = async () => {
    try {
      setError("");
      const response = await authService.setup2fa();
      setQrCodeData(response);
      setShowTwoFactorModal(true);
    } catch (error) {
      setError(error.response?.data?.error || error.message || "Failed to setup 2FA");
    }
  };

  const toggleTwoFactorAuth = async () => {
    if (!settings.security.twoFactorEnabled) {
      await setupTwoFactorAuth();
    } else {
      try {
        setError("");
        await authService.disable2fa();
        setSettings({
          ...settings,
          security: { ...settings.security, twoFactorEnabled: false },
        });
        setSuccessType("2fa_disable");
        setShowSuccessMessage(true);
      } catch (error) {
        setError(error.response?.data?.error || error.message || "Failed to disable 2FA");
      }
    }
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      setTimeout(() => {
        otpRefs.current[index + 1]?.focus();
      }, 10);
    }

    // Auto-submit when all fields are filled
    if (newOtp.every(digit => digit !== "") && index === 5) {
      setTimeout(() => {
        verifyOtp();
      }, 100);
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      setTimeout(() => {
        otpRefs.current[index - 1]?.focus();
      }, 10);
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").slice(0, 6);
    if (/^\d+$/.test(pasteData)) {
      const newOtp = pasteData.split("").slice(0, 6);
      setOtp([...newOtp, ...Array(6 - newOtp.length).fill("")]);

      // Focus the last input after paste
      setTimeout(() => {
        const lastFilledIndex = newOtp.length - 1;
        if (lastFilledIndex < 5) {
          otpRefs.current[lastFilledIndex + 1]?.focus();
        } else {
          verifyOtp();
        }
      }, 10);
    }
  };

  const verifyOtp = async () => {
    const otpString = otp.join("");
    if (otpString.length !== 6) {
      setError("Please enter a valid 6-digit code");
      return;
    }

    setIsSaving(true);
    setError("");

    try {
      await authService.verify2fa(user.id, otpString);

      setSettings({
        ...settings,
        security: { ...settings.security, twoFactorEnabled: true },
      });
      setShowOtpVerification(false);
      setShowTwoFactorModal(false);
      setOtp(["", "", "", "", "", ""]);

      // Show 2FA success message
      setSuccessType("2fa");
      setShowSuccessMessage(true);
    } catch (error) {
      setError(error.response?.data?.error || error.message || "Invalid verification code");
    } finally {
      setIsSaving(false);
    }
  };

  const copyToClipboard = (text) => {
    if (text) {
      navigator.clipboard.writeText(text);
    }
  };

  const SuccessMessage = () => {
    const is2FADisabled = successType === "2fa_disable";

    return (
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
        <div className="bg-white rounded-3xl w-full max-w-sm mx-auto overflow-hidden shadow-2xl animate-in zoom-in duration-300">
          <div className="p-8 text-center">
            <div className={`mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${
              is2FADisabled ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"
            }`}>
              {is2FADisabled ? <Shield size={32} /> : <ShieldCheck size={32} />}
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-2">
              {successType === "password" ? "Password Updated" :
               is2FADisabled ? "2FA Disabled" : "2FA Activated"}
            </h3>

            <p className="text-slate-500 text-sm mb-6">
              {successType === "password"
                ? "Your security credentials have been successfully updated."
                : is2FADisabled
                  ? "Two-factor authentication has been disabled for your account."
                  : "Your account is now protected with two-factor authentication."}
            </p>

            <button
              onClick={() => setShowSuccessMessage(false)}
              className="w-full py-3 px-6 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl transition-all duration-300 active:scale-95 shadow-lg shadow-slate-900/10 uppercase tracking-widest text-[11px] flex items-center justify-center gap-2"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    );
  };

  const TwoFactorModal = () => (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
      <div className={`bg-white rounded-2xl w-full mx-auto transform ${showOtpVerification ? 'max-w-xs' : 'max-w-xs'} p-4`}>
        {!showOtpVerification ? (
          <>
            <div className="text-center mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Fingerprint className="text-white" size={20} />
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">
                Setup 2FA
              </h3>
              <p className="text-gray-600 text-xs leading-relaxed">
                Scan QR code with authenticator
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-2 mb-3">
                <p className="text-red-700 text-xs">{error}</p>
              </div>
            )}

            <div className="text-center mb-3">
              <div className="bg-white p-2 rounded-xl border border-gray-200 inline-block">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center border border-dashed border-blue-200">
                  {qrCodeData ? (
                    <img
                      src={qrCodeData.qr}
                      alt="QR Code"
                      className="w-20 h-20"
                    />
                  ) : (
                    <div className="text-center">
                      <Cpu className="text-blue-400 mx-auto mb-1" size={16} />
                      <span className="text-blue-600 text-xs">QR Code</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {qrCodeData && qrCodeData.otpauth_url && (
              <div className="bg-blue-50 rounded-lg p-2 mb-3 border border-blue-200">
                <div className="flex items-start gap-1">
                  <div className="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <span className="text-white text-xs font-bold">i</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-blue-800 font-medium text-xs mb-1">
                      Manual setup
                    </p>
                    <div className="flex items-center gap-1">
                      <p className="text-blue-700 text-xs font-mono bg-blue-100 px-1 py-0.5 rounded truncate max-w-[120px]">
                        {qrCodeData.otpauth_url}
                      </p>
                      <button
                        onClick={() => copyToClipboard(qrCodeData.otpauth_url)}
                        className="text-blue-600 hover:text-blue-800 transition-colors bg-blue-100 p-0.5 rounded"
                      >
                        <Copy size={10} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowTwoFactorModal(false);
                  setError("");
                }}
                className="flex-1 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-all duration-200 text-xs"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowOtpVerification(true)}
                disabled={!qrCodeData}
                className="flex-1 py-2.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 active:scale-95 shadow-lg shadow-slate-900/10 text-[11px] uppercase tracking-widest"
              >
                Continue
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="mb-3">
              <button
                onClick={() => {
                  setShowOtpVerification(false);
                  setError("");
                }}
                className="inline-flex items-center gap-1 text-gray-500 hover:text-gray-700 mb-2 transition-colors text-xs"
              >
                <ArrowLeft size={10} />
                <span>Back</span>
              </button>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-2 mb-3">
                  <p className="text-red-700 text-xs">{error}</p>
                </div>
              )}

              <div className="text-center">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg">
                    <Sparkles className="text-white" size={16} />
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                </div>

                <h3 className="text-sm font-bold text-gray-900 mb-1">
                  Enter Verification Code
                </h3>
                <p className="text-gray-600 text-xs mb-3">
                  6-digit code from authenticator app
                </p>
              </div>

              {/* Compact OTP Input */}
              <div className="mb-3">
                <div className="flex justify-center gap-1 mb-2">
                  {otp.map((digit, index) => (
                    <div key={index} className="relative">
                      <input
                        ref={(el) => (otpRefs.current[index] = el)}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        onPaste={handleOtpPaste}
                        onFocus={(e) => e.target.select()}
                        className="w-8 h-8 text-center text-sm font-bold border-2 border-blue-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-200 outline-none transition-all bg-white shadow-sm"
                      />
                      {digit && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse"></div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex justify-center gap-1 mb-2">
                  {otp.map((digit, index) => (
                    <div
                      key={index}
                      className={`w-1 h-1 rounded-full transition-all duration-300 ${digit ? 'bg-blue-500 w-2' : 'bg-gray-300'
                        }`}
                    ></div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs mb-3">
                <div className="flex items-center gap-1 text-gray-500">
                  <Clock size={10} />
                  <span>02:00</span>
                </div>
                <button className="text-blue-600 hover:text-blue-700 font-medium transition-colors flex items-center gap-1">
                  <Sparkles size={10} />
                  Resend code
                </button>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowOtpVerification(false);
                  setError("");
                }}
                className="flex-1 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-all duration-200 text-xs"
              >
                Cancel
              </button>
              <button
                onClick={verifyOtp}
                disabled={isSaving || otp.join("").length !== 6}
                className="flex-1 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 text-xs flex items-center justify-center gap-1"
              >
                {isSaving ? (
                  <>
                    <div className="w-2 h-2 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Verifying
                  </>
                ) : (
                  <>
                    <CheckCircle size={12} />
                    Verify
                  </>
                )}
              </button>
            </div>

            <div className="mt-3 p-2 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start gap-1">
                <Shield size={10} className="text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-blue-700 text-xs">
                  Keep your authenticator app secure
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface-1 p-4 lg:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Error Message */}
        {error && !showTwoFactorModal && (
          <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-4 animate-in slide-in-from-top-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-rose-500/20">
                <AlertCircle size={18} className="text-white" />
              </div>
              <p className="text-rose-700 text-sm font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Page Header */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20 transition-transform duration-300 group-hover:scale-110">
                <UserCog className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">Account Settings</h1>
                <p className="text-slate-500 text-sm mt-0.5">Manage your security and preferences</p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 bg-slate-50 rounded-xl p-1 border border-slate-200">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${isActive
                        ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50'
                        : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100/50'
                      }`}
                  >
                    <Icon size={16} />
                    <span className="text-sm font-semibold">{tab.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="card overflow-hidden transition-all duration-500 border-slate-200/60">
          {/* Content Header */}
          <div className="border-b border-slate-100 px-6 py-5 bg-slate-50/50">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-white shadow-sm border border-slate-200 transition-transform duration-300 group-hover:scale-110`}>
                {activeTab === "security" ? (
                  <Shield size={20} className="text-brand-600" />
                ) : (
                  <Lock size={20} className="text-brand-600" />
                )}
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 tracking-tight">
                  {activeTab === "security" ? "Security Settings" : "Password Configuration"}
                </h2>
                <p className="text-sm text-slate-500">
                  {activeTab === "security" ? "Multi-factor authentication and session security" : "Update your account access credentials"}
                </p>
              </div>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-6">
            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="space-y-6">
                {/* 2FA Section */}
                <div className="bg-brand-50/50 rounded-2xl p-6 border border-brand-100/60 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Fingerprint size={80} className="text-brand-900" />
                  </div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-brand-100 transition-transform group-hover:scale-110">
                        <ShieldCheck className="text-brand-600" size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-base">Two-Factor Authentication</h4>
                        <p className="text-slate-500 text-sm mt-0.5 max-w-[280px]">Secure your account with an extra verification layer</p>
                      </div>
                    </div>
                    <button
                      onClick={toggleTwoFactorAuth}
                      className={`btn btn-md whitespace-nowrap shadow-sm min-w-[140px] ${settings.security.twoFactorEnabled
                          ? 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                          : 'btn-primary'
                        }`}
                    >
                      {settings.security.twoFactorEnabled ? (
                        <span className="flex items-center gap-2">
                          <Lock size={16} /> Disable Protection
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <CheckCircle size={16} /> Enable 2FA
                        </span>
                      )}
                    </button>
                  </div>

                  {settings.security.twoFactorEnabled && (
                    <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100 mt-6 animate-in fade-in slide-in-from-bottom-2">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
                          <CheckCircle className="text-white" size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-emerald-900 text-sm">Security Active</p>
                          <p className="text-emerald-700/80 text-xs">Authenticator app verification is enforced for all logins</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Password Tab */}
            {activeTab === "password" && (
              <div className="space-y-6">
                <div className="bg-slate-50/80 rounded-2xl p-6 border border-slate-200/80">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-200 transition-transform group-hover:scale-110">
                      <KeyRound className="text-brand-600" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-base">Security Credentials</h4>
                      <p className="text-slate-500 text-sm mt-0.5">Regularly updating your password enhances security</p>
                    </div>
                  </div>

                  <div className="space-y-5 max-w-md">
                    {["current", "new", "confirm"].map(
                      (key) => {
                        const field = key === "current" ? "currentPassword" : key === "new" ? "newPassword" : "confirmPassword";
                        const label = key === "current" ? "Current Password" : key === "new" ? "New Password" : "Confirm New Password";
                        return (
                          <div key={field}>
                            <label className="label-base">{label}</label>
                            <div className="relative group/input">
                              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within/input:text-brand-500 transition-colors">
                                <Lock size={16} />
                              </div>
                              <input
                                type={showPassword[key] ? "text" : "password"}
                                value={settings.security.password[field]}
                                onChange={(e) =>
                                  setSettings({
                                    ...settings,
                                    security: {
                                      ...settings.security,
                                      password: { ...settings.security.password, [field]: e.target.value },
                                    },
                                  })
                                }
                                className="input-base pl-10 pr-10 h-11"
                                placeholder={`••••••••`}
                              />
                              <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                                onClick={() =>
                                  setShowPassword({
                                    ...showPassword,
                                    [key]: !showPassword[key],
                                  })
                                }
                              >
                                {showPassword[key] ? <EyeOff size={16} /> : <Eye size={16} />}
                              </button>
                            </div>
                          </div>
                        );
                      }
                    )}

                    <div className="pt-4">
                      <button
                        onClick={handlePasswordUpdate}
                        disabled={isSaving}
                        className="btn btn-xl btn-primary w-full shadow-lg shadow-brand-500/20 active:scale-95 transition-transform"
                      >
                        {isSaving ? (
                          <span className="flex items-center gap-2">
                            <RefreshCw className="animate-spin" size={18} /> Updating Security...
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                             Update Credentials
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showTwoFactorModal && <TwoFactorModal />}
      {showSuccessMessage && <SuccessMessage />}
    </div>
  );
};

export default SettingsView;