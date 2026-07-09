import { useState, useEffect } from "react";
import {
  BarChart3,
  TrendingUp,
  Eye,
  FileText,
  Lightbulb,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  Globe,
  Clock,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";

const trafficData = [
  { month: "Jan", visitors: 4000, pageViews: 8400 },
  { month: "Feb", visitors: 3000, pageViews: 6398 },
  { month: "Mar", visitors: 5000, pageViews: 9800 },
  { month: "Apr", visitors: 4780, pageViews: 8908 },
  { month: "May", visitors: 5890, pageViews: 10800 },
  { month: "Jun", visitors: 6390, pageViews: 11800 },
  { month: "Jul", visitors: 7490, pageViews: 13200 },
  { month: "Aug", visitors: 6900, pageViews: 12100 },
  { month: "Sep", visitors: 8100, pageViews: 14500 },
  { month: "Oct", visitors: 7600, pageViews: 13800 },
  { month: "Nov", visitors: 8900, pageViews: 15200 },
  { month: "Dec", visitors: 9800, pageViews: 16800 },
];

const conversionData = [
  { month: "Jan", conversion: 2.4, bounce: 45 },
  { month: "Feb", conversion: 2.8, bounce: 42 },
  { month: "Mar", conversion: 3.1, bounce: 38 },
  { month: "Apr", conversion: 2.9, bounce: 40 },
  { month: "May", conversion: 3.5, bounce: 35 },
  { month: "Jun", conversion: 3.8, bounce: 32 },
  { month: "Jul", conversion: 4.0, bounce: 30 },
  { month: "Aug", conversion: 3.7, bounce: 33 },
  { month: "Sep", conversion: 4.2, bounce: 28 },
  { month: "Oct", conversion: 4.5, bounce: 26 },
  { month: "Nov", conversion: 4.8, bounce: 24 },
  { month: "Dec", conversion: 5.1, bounce: 22 },
];

const overviewStats = [
  {
    title: "Total Visitors",
    value: "84,230",
    change: "+14.2%",
    trend: "up",
    icon: Eye,
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    textColor: "text-blue-600 dark:text-blue-400",
  },
  {
    title: "Page Views",
    value: "2.4M",
    change: "+8.7%",
    trend: "up",
    icon: Globe,
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
    textColor: "text-purple-600 dark:text-purple-400",
  },
  {
    title: "Avg. Session",
    value: "4m 32s",
    change: "+5.3%",
    trend: "up",
    icon: Clock,
    bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
    textColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Bounce Rate",
    value: "24.8%",
    change: "-3.2%",
    trend: "down",
    icon: TrendingUp,
    bgColor: "bg-orange-50 dark:bg-orange-900/20",
    textColor: "text-orange-600 dark:text-orange-400",
  },
];

const insights = [
  {
    id: 1,
    title: "Peak traffic hours identified",
    description: "Most users visit between 9 AM - 11 AM on weekdays",
    type: "info",
  },
  {
    id: 2,
    title: "Conversion rate improving",
    description: "Up 12% from last month due to new checkout flow",
    type: "success",
  },
  {
    id: 3,
    title: "Mobile traffic growing",
    description: "62% of visitors now come from mobile devices",
    type: "info",
  },
  {
    id: 4,
    title: "High bounce on pricing page",
    description: "Consider A/B testing different pricing layouts",
    type: "warning",
  },
];

const tabs = [
  { id: "overview", label: "Overview", icon: Eye },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "insights", label: "Insights", icon: Lightbulb },
];

const Analytics = ({ activeTab: propTab, onTabChange }) => {
  const [activeTab, setActiveTab] = useState(propTab || "overview");

  useEffect(() => {
    if (propTab) setActiveTab(propTab);
  }, [propTab]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (onTabChange) onTabChange(tabId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
            Analytics
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Track your website performance and user behavior
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-slate-400" />
          <span className="text-sm text-slate-500 dark:text-slate-400">
            Last 30 days
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-xl p-1 border border-slate-200/50 dark:border-slate-700/50 w-fit">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {overviewStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold text-slate-800 dark:text-white">
                        {stat.value}
                      </p>
                      <div className="flex items-center space-x-1 mt-2">
                        {stat.trend === "up" ? (
                          <ArrowUpRight className="w-3 h-3 text-emerald-500" />
                        ) : (
                          <ArrowDownRight className="w-3 h-3 text-red-500" />
                        )}
                        <span
                          className={`text-xs font-semibold ${stat.trend === "up" ? "text-emerald-500" : "text-red-500"}`}
                        >
                          {stat.change}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`p-3 rounded-xl ${stat.bgColor} group-hover:scale-110 transition-all`}
                    >
                      <Icon className={`w-5 h-5 ${stat.textColor}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Traffic Chart */}
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">
              Traffic Overview
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              Visitors and page views over time
            </p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="visitors"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.1}
                  />
                  <Area
                    type="monotone"
                    dataKey="pageViews"
                    stroke="#8b5cf6"
                    fill="#8b5cf6"
                    fillOpacity={0.1}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Reports Tab */}
      {activeTab === "reports" && (
        <div className="space-y-6">
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">
              Conversion & Bounce Rate
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              Monthly conversion and bounce rate trends
            </p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={conversionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="conversion"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ fill: "#10b981" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="bounce"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    dot={{ fill: "#f59e0b" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Pages */}
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
              Top Pages
            </h3>
            <div className="space-y-3">
              {[
                { page: "/home", views: "12,453", change: "+5.2%" },
                { page: "/products", views: "8,721", change: "+12.1%" },
                { page: "/pricing", views: "6,340", change: "-2.8%" },
                { page: "/about", views: "4,128", change: "+3.4%" },
                { page: "/contact", views: "2,890", change: "+8.9%" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-slate-400">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium text-slate-800 dark:text-white">
                      {item.page}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-slate-600 dark:text-slate-300">
                      {item.views} views
                    </span>
                    <span
                      className={`text-xs font-semibold ${item.change.startsWith("+") ? "text-emerald-500" : "text-red-500"}`}
                    >
                      {item.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Insights Tab */}
      {activeTab === "insights" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {insights.map((insight) => (
              <div
                key={insight.id}
                className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 hover:shadow-lg transition-all"
              >
                <div className="flex items-start space-x-3">
                  <div
                    className={`p-2 rounded-lg ${
                      insight.type === "success"
                        ? "bg-emerald-100 dark:bg-emerald-900/30"
                        : insight.type === "warning"
                          ? "bg-orange-100 dark:bg-orange-900/30"
                          : "bg-blue-100 dark:bg-blue-900/30"
                    }`}
                  >
                    <Lightbulb
                      className={`w-4 h-4 ${
                        insight.type === "success"
                          ? "text-emerald-500"
                          : insight.type === "warning"
                            ? "text-orange-500"
                            : "text-blue-500"
                      }`}
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-white">
                      {insight.title}
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {insight.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Users by Device */}
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
              Users by Device
            </h3>
            <div className="space-y-4">
              {[
                { device: "Mobile", percentage: 62, color: "from-blue-500 to-indigo-600" },
                { device: "Desktop", percentage: 28, color: "from-purple-500 to-pink-600" },
                { device: "Tablet", percentage: 10, color: "from-orange-500 to-red-600" },
              ].map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {item.device}
                    </span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-white">
                      {item.percentage}%
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;
