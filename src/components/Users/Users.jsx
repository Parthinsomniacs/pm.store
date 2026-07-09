import { useState, useEffect } from "react";
import {
  Users as UsersIcon,
  Shield,
  Activity,
  Search,
  MoreHorizontal,
  Mail,
  Phone,
} from "lucide-react";

const tabs = [
  { id: "all-users", label: "All Users", icon: UsersIcon },
  { id: "roles", label: "Roles & Permissions", icon: Shield },
  { id: "activity", label: "User Activity", icon: Activity },
];

const usersData = [
  { id: 1, name: "John Smith", email: "john@example.com", role: "Admin", status: "active", lastActive: "2 min ago", avatar: "JS" },
  { id: 2, name: "Sarah Johnson", email: "sarah@example.com", role: "Editor", status: "active", lastActive: "5 min ago", avatar: "SJ" },
  { id: 3, name: "Mike Wilson", email: "mike@example.com", role: "Viewer", status: "inactive", lastActive: "2 days ago", avatar: "MW" },
  { id: 4, name: "Emily Davis", email: "emily@example.com", role: "Editor", status: "active", lastActive: "1 hour ago", avatar: "ED" },
  { id: 5, name: "Alex Brown", email: "alex@example.com", role: "Admin", status: "active", lastActive: "Just now", avatar: "AB" },
  { id: 6, name: "Lisa Chen", email: "lisa@example.com", role: "Viewer", status: "inactive", lastActive: "5 days ago", avatar: "LC" },
  { id: 7, name: "David Park", email: "david@example.com", role: "Editor", status: "active", lastActive: "30 min ago", avatar: "DP" },
  { id: 8, name: "Rachel Green", email: "rachel@example.com", role: "Viewer", status: "active", lastActive: "3 hours ago", avatar: "RG" },
];

const roles = [
  { id: 1, name: "Admin", users: 3, permissions: ["Full Access", "Manage Users", "Billing", "Settings"] },
  { id: 2, name: "Editor", users: 12, permissions: ["Create Content", "Edit Content", "Publish", "Analytics"] },
  { id: 3, name: "Viewer", users: 45, permissions: ["View Content", "View Analytics", "Comment"] },
  { id: 4, name: "Moderator", users: 5, permissions: ["Manage Comments", "Flag Content", "View Reports"] },
];

const activityLog = [
  { id: 1, user: "John Smith", action: "Updated profile settings", time: "2 minutes ago", type: "settings" },
  { id: 2, user: "Sarah Johnson", action: "Published new article", time: "15 minutes ago", type: "content" },
  { id: 3, user: "Mike Wilson", action: "Logged in from new device", time: "1 hour ago", type: "auth" },
  { id: 4, user: "Emily Davis", action: "Deleted a comment", time: "2 hours ago", type: "moderation" },
  { id: 5, user: "Alex Brown", action: "Added new user role", time: "3 hours ago", type: "admin" },
  { id: 6, user: "Lisa Chen", action: "Downloaded report", time: "5 hours ago", type: "content" },
  { id: 7, user: "David Park", action: "Changed password", time: "1 day ago", type: "auth" },
];

const UsersPage = ({ activeTab: propTab, onTabChange }) => {
  const [activeTab, setActiveTab] = useState(propTab || "all-users");

  useEffect(() => {
    if (propTab) setActiveTab(propTab);
  }, [propTab]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (onTabChange) onTabChange(tabId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Users</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Manage your team members and their permissions</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all">
          + Add User
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-xl p-1 border border-slate-200/50 dark:border-slate-700/50 w-fit">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button key={tab.id} onClick={() => handleTabChange(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg" : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`}>
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* All Users Tab */}
      {activeTab === "all-users" && (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
          <div className="p-4 border-b border-slate-200/50 dark:border-slate-700/50">
            <div className="relative w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search users..." className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-800 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200/50 dark:border-slate-700/50">
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">User</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Role</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Status</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Last Active</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {usersData.map((user) => (
                <tr key={user.id} className="border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">{user.avatar}</div>
                      <div>
                        <p className="text-sm font-medium text-slate-800 dark:text-white">{user.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4"><span className="text-sm text-slate-700 dark:text-slate-300">{user.role}</span></td>
                  <td className="p-4">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${user.status === "active" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"}`}>{user.status}</span>
                  </td>
                  <td className="p-4"><span className="text-sm text-slate-500 dark:text-slate-400">{user.lastActive}</span></td>
                  <td className="p-4"><button className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800"><MoreHorizontal className="w-4 h-4 text-slate-400" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Roles Tab */}
      {activeTab === "roles" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roles.map((role) => (
            <div key={role.id} className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                    <Shield className="w-4 h-4 text-purple-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white">{role.name}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{role.users} users</p>
                  </div>
                </div>
                <button className="text-blue-500 text-xs font-medium hover:text-blue-700">Edit</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {role.permissions.map((perm, i) => (
                  <span key={i} className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg">{perm}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Activity Tab */}
      {activeTab === "activity" && (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
          <div className="p-6 space-y-4">
            {activityLog.map((log) => (
              <div key={log.id} className="flex items-center space-x-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                  <Activity className="w-4 h-4 text-blue-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-800 dark:text-white"><span className="font-semibold">{log.user}</span> {log.action}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{log.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersPage;
