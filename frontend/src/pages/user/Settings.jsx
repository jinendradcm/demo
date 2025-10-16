import React, { useState, useRef, useEffect } from "react";
import {
  Shield,
  Lock,
  Save,
  CheckCircle,
  QrCode,
  Eye,
  EyeOff,
  Key,
  ArrowLeft,
  Copy,
  Cpu,
  Fingerprint,
  Settings,
  UserCog,
  Sparkles,
  Clock,
} from "lucide-react";

const SettingsView = () => {
  const [activeTab, setActiveTab] = useState("security");
  const [isSaving, setIsSaving] = useState(false);
  const [showTwoFactorModal, setShowTwoFactorModal] = useState(false);
  const [showOtpVerification, setShowOtpVerification] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const otpRefs = useRef([]);

  const colorScheme = {
    primary: "bg-gradient-to-br from-blue-50 to-indigo-50",
    secondary: "bg-gradient-to-br from-blue-50 to-cyan-50",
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
      description: "Protect your account",
      color: "from-blue-500 to-indigo-600"
    },
    { 
      id: "password", 
      name: "Password", 
      icon: Lock,
      description: "Manage access",
      color: "from-cyan-500 to-blue-600"
    },
  ];

  // Dummy data
  const dummyData = {
    manualCode: "JBSWY3DPEHPK3PXP",
  };

  useEffect(() => {
    // Focus first OTP input when modal opens
    if (showOtpVerification && otpRefs.current[0]) {
      otpRefs.current[0].focus();
    }
  }, [showOtpVerification]);

  const handleSaveSettings = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  const handlePasswordUpdate = async () => {
    if (
      settings.security.password.newPassword !==
      settings.security.password.confirmPassword
    ) {
      return;
    }
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  const toggleTwoFactorAuth = async () => {
    if (!settings.security.twoFactorEnabled) {
      setShowTwoFactorModal(true);
    } else {
      setSettings({
        ...settings,
        security: { ...settings.security, twoFactorEnabled: false },
      });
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
      return;
    }

    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    
    setSettings({
      ...settings,
      security: { ...settings.security, twoFactorEnabled: true },
    });
    setShowOtpVerification(false);
    setShowTwoFactorModal(false);
    setOtp(["", "", "", "", "", ""]);
    setShowSuccessMessage(true);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const SuccessMessage = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-xs mx-auto p-6">
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <CheckCircle className="text-white" size={24} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            Success!
          </h3>
          <p className="text-gray-600 mb-4 text-xs">
            Two-factor authentication has been enabled successfully.
          </p>
          <button
            onClick={() => setShowSuccessMessage(false)}
            className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 text-sm"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );

  const TwoFactorModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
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

            <div className="text-center mb-3">
              <div className="bg-white p-2 rounded-xl border border-gray-200 inline-block">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center border border-dashed border-blue-200">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-white rounded flex items-center justify-center mx-auto border border-blue-200">
                      <div className="text-center">
                        <Cpu className="text-blue-400 mx-auto mb-1" size={16} />
                        <span className="text-blue-600 text-xs">QR Code</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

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
                    <p className="text-blue-700 text-xs font-mono bg-blue-100 px-1 py-0.5 rounded">
                      {dummyData.manualCode}
                    </p>
                    <button
                      onClick={() => copyToClipboard(dummyData.manualCode)}
                      className="text-blue-600 hover:text-blue-800 transition-colors bg-blue-100 p-0.5 rounded"
                    >
                      <Copy size={10} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowTwoFactorModal(false)}
                className="flex-1 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-all duration-200 text-xs"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowOtpVerification(true)}
                className="flex-1 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 text-xs"
              >
                Continue
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="mb-3">
              <button
                onClick={() => setShowOtpVerification(false)}
                className="inline-flex items-center gap-1 text-gray-500 hover:text-gray-700 mb-2 transition-colors text-xs"
              >
                <ArrowLeft size={10} />
                <span>Back</span>
              </button>
              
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
                      className={`w-1 h-1 rounded-full transition-all duration-300 ${
                        digit ? 'bg-blue-500 w-2' : 'bg-gray-300'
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
                onClick={() => setShowOtpVerification(false)}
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-4">
      <div className="max-w-lg mx-auto px-4 sm:px-6">
        {/* Compact Header */}
        <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl border border-blue-100/50 p-4 mb-6">
          <div className="flex items-center justify-between">
            {/* Left: Title Section */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <UserCog className="text-white" size={20} />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Account Settings
                </h1>
                <p className="text-gray-600 text-xs mt-0.5">
                  Manage security preferences
                </p>
              </div>
            </div>

            {/* Right: Tabs */}
            <div className="flex items-center gap-1 bg-blue-50/80 rounded-xl p-1 border border-blue-200/50">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all duration-300 group relative ${
                      isActive
                        ? `bg-gradient-to-r ${tab.color} text-white shadow-md`
                        : "text-gray-600 hover:text-blue-700 hover:bg-white/60"
                    }`}
                  >
                    <Icon 
                      size={14} 
                      className={isActive ? "text-white" : "text-blue-600"} 
                    />
                    <span className={`font-semibold text-xs ${
                      isActive ? "text-white" : "text-gray-700"
                    }`}>
                      {tab.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Compact Main Content */}
        <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl border border-blue-100/50 overflow-hidden">
          {/* Content Header */}
          <div className="border-b border-blue-100/50 px-6 py-4 bg-gradient-to-r from-blue-50/80 to-indigo-50/80">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-white shadow-sm border border-blue-200/50">
                {React.createElement(
                  tabs.find((tab) => tab.id === activeTab)?.icon,
                  {
                    size: 18,
                    className: "text-blue-600",
                  }
                )}
              </div>
              <div>
                <h2 className="text-base font-bold text-gray-900">
                  {tabs.find((tab) => tab.id === activeTab)?.name} Settings
                </h2>
                <p className="text-gray-600 text-xs mt-0.5">
                  Configure your {activeTab === "security" ? "security" : "password"} preferences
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
                <div
                  className={`${colorScheme.primary} rounded-2xl p-6 border border-blue-200/50 shadow-md`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Fingerprint className="text-white" size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-base">
                          Two-Factor Authentication
                        </h4>
                        <p className="text-gray-600 text-xs mt-0.5">
                          Extra layer of security
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={toggleTwoFactorAuth}
                      className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 text-xs whitespace-nowrap shadow-md ${
                        settings.security.twoFactorEnabled
                          ? "bg-blue-100 text-blue-700 border border-blue-200 hover:bg-blue-200"
                          : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700"
                      }`}
                    >
                      {settings.security.twoFactorEnabled
                        ? "Disable 2FA"
                        : "Enable 2FA"}
                    </button>
                  </div>

                  {settings.security.twoFactorEnabled && (
                    <div className="bg-white rounded-xl p-4 border border-blue-200 mt-4 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <CheckCircle className="text-green-600" size={16} />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">
                            Authenticator App Active
                          </p>
                          <p className="text-gray-600 text-xs">
                            Account protected with 2FA
                          </p>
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
                <div
                  className={`${colorScheme.secondary} rounded-2xl p-6 border border-blue-200/50 shadow-md`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Key className="text-white" size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base">
                        Update Password
                      </h4>
                      <p className="text-gray-600 text-xs mt-0.5">
                        Change password for security
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {["currentPassword", "newPassword", "confirmPassword"].map(
                      (field) => (
                        <div key={field} className="relative">
                          <label className="block font-semibold text-gray-700 mb-2 text-xs capitalize">
                            {field.replace("Password", " Password")}
                          </label>
                          <div className="relative">
                            <input
                              type={
                                showPassword[field.replace("Password", "")]
                                  ? "text"
                                  : "password"
                              }
                              value={settings.security.password[field]}
                              onChange={(e) =>
                                setSettings({
                                  ...settings,
                                  security: {
                                    ...settings.security,
                                    password: {
                                      ...settings.security.password,
                                      [field]: e.target.value,
                                    },
                                  },
                                })
                              }
                              className="w-full px-3 py-3 pr-10 border border-blue-200 rounded-lg focus:ring-1 focus:ring-blue-200 focus:border-blue-500 outline-none transition-all text-xs bg-white/50 shadow-sm hover:border-blue-300"
                              placeholder={`Enter ${field.replace("Password", "").toLowerCase()} password`}
                            />
                            <button
                              type="button"
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-600 transition-colors"
                              onClick={() =>
                                setShowPassword({
                                  ...showPassword,
                                  [field.replace("Password", "")]:
                                    !showPassword[
                                      field.replace("Password", "")
                                    ],
                                })
                              }
                            >
                              {showPassword[field.replace("Password", "")] ? (
                                <EyeOff size={16} />
                              ) : (
                                <Eye size={16} />
                              )}
                            </button>
                          </div>
                        </div>
                      )
                    )}

                    <button
                      onClick={handlePasswordUpdate}
                      disabled={isSaving}
                      className="w-full py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg font-semibold text-xs hover:from-cyan-700 hover:to-blue-700 disabled:opacity-50 transition-all duration-300 shadow-md"
                    >
                      {isSaving ? "Updating Password..." : "Update Password"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Save Button */}
          {activeTab !== "password" && (
            <div className="border-t border-blue-100/50 px-6 py-4 bg-gradient-to-r from-blue-50/80 to-indigo-50/80">
              <div className="flex justify-end">
                <button
                  onClick={handleSaveSettings}
                  disabled={isSaving}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold text-xs hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 disabled:opacity-50 shadow-md"
                >
                  {isSaving ? (
                    <span>Saving Changes...</span>
                  ) : (
                    <>
                      <Save size={14} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showTwoFactorModal && <TwoFactorModal />}
      {showSuccessMessage && <SuccessMessage />}
    </div>
  );
};

export default SettingsView;