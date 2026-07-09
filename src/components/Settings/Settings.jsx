import { useState } from "react";
import { User, Bell, Shield, Palette, Globe, Key } from "lucide-react";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
];

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Settings</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Manage your account preferences</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Tabs */}
        <div className="w-56 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg" : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`}>
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1">
          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6 space-y-6">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Profile Information</h3>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold">PM</div>
                <button className="px-4 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">Change Photo</button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-1">First Name</label>
                  <input type="text" defaultValue="Parth" className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-1">Last Name</label>
                  <input type="text" defaultValue="Makwana" className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-1">Email</label>
                  <input type="email" defaultValue="parth@example.com" className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-1">Phone</label>
                  <input type="tel" defaultValue="+91 98765 43210" className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-1">Bio</label>
                <textarea rows="3" defaultValue="Admin & Full-stack developer" className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
              </div>
              <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all">Save Changes</button>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === "notifications" && (
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6 space-y-6">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Notification Preferences</h3>
              {[
                { label: "Email Notifications", desc: "Receive email updates about your account", enabled: true },
                { label: "Push Notifications", desc: "Get push notifications on your device", enabled: true },
                { label: "Order Updates", desc: "Notifications about new orders and status changes", enabled: true },
                { label: "Marketing Emails", desc: "Receive promotional content and offers", enabled: false },
                { label: "Security Alerts", desc: "Important alerts about your account security", enabled: true },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-white">{item.label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                  <div className={`w-11 h-6 rounded-full cursor-pointer transition-colors ${item.enabled ? "bg-blue-500" : "bg-slate-300 dark:bg-slate-700"}`}>
                    <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform mt-0.5 ${item.enabled ? "translate-x-5.5 ml-[1px]" : "translate-x-0.5"}`}></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6 space-y-6">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Security Settings</h3>
              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-slate-200/50 dark:border-slate-700/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Key className="w-5 h-5 text-slate-500" />
                      <div>
                        <p className="text-sm font-medium text-slate-800 dark:text-white">Password</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Last changed 30 days ago</p>
                      </div>
                    </div>
                    <button className="text-blue-500 text-sm font-medium hover:text-blue-700">Change</button>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-slate-200/50 dark:border-slate-700/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-slate-500" />
                      <div>
                        <p className="text-sm font-medium text-slate-800 dark:text-white">Two-Factor Authentication</p>
                        <p className="text-xs text-emerald-500">Enabled</p>
                      </div>
                    </div>
                    <button className="text-blue-500 text-sm font-medium hover:text-blue-700">Configure</button>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-slate-200/50 dark:border-slate-700/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Globe className="w-5 h-5 text-slate-500" />
                      <div>
                        <p className="text-sm font-medium text-slate-800 dark:text-white">Active Sessions</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">3 devices logged in</p>
                      </div>
                    </div>
                    <button className="text-red-500 text-sm font-medium hover:text-red-700">Revoke All</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Appearance Tab */}
          {activeTab === "appearance" && (
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6 space-y-6">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Appearance</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Theme</p>
                  <div className="flex space-x-4">
                    {["Light", "Dark", "System"].map((theme) => (
                      <div key={theme} className="flex-1 p-4 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-blue-500 transition-colors text-center">
                        <Palette className="w-5 h-5 mx-auto text-slate-500 dark:text-slate-400 mb-2" />
                        <p className="text-sm text-slate-700 dark:text-slate-300">{theme}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Accent Color</p>
                  <div className="flex space-x-3">
                    {["bg-blue-500", "bg-purple-500", "bg-emerald-500", "bg-orange-500", "bg-pink-500", "bg-indigo-500"].map((color, i) => (
                      <div key={i} className={`w-8 h-8 rounded-full ${color} cursor-pointer hover:scale-110 transition-transform ${i === 0 ? "ring-2 ring-offset-2 ring-blue-500" : ""}`}></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
