import { FileText, Download, Eye, Calendar, Filter } from "lucide-react";

const reportsData = [
  { id: 1, title: "Monthly Sales Report", type: "Sales", date: "Jan 15, 2024", size: "2.4 MB", status: "ready", downloads: 45 },
  { id: 2, title: "User Engagement Analysis", type: "Analytics", date: "Jan 14, 2024", size: "1.8 MB", status: "ready", downloads: 32 },
  { id: 3, title: "Q4 Financial Summary", type: "Finance", date: "Jan 12, 2024", size: "5.2 MB", status: "ready", downloads: 89 },
  { id: 4, title: "Inventory Status Report", type: "Inventory", date: "Jan 10, 2024", size: "3.1 MB", status: "ready", downloads: 21 },
  { id: 5, title: "Customer Satisfaction Survey", type: "Customer", date: "Jan 8, 2024", size: "1.2 MB", status: "generating", downloads: 0 },
  { id: 6, title: "Marketing Campaign Results", type: "Marketing", date: "Jan 5, 2024", size: "4.7 MB", status: "ready", downloads: 56 },
  { id: 7, title: "Employee Performance Review", type: "HR", date: "Jan 3, 2024", size: "2.9 MB", status: "ready", downloads: 15 },
  { id: 8, title: "Product Return Analysis", type: "Operations", date: "Jan 1, 2024", size: "1.5 MB", status: "ready", downloads: 28 },
];

const getTypeColor = (type) => {
  const colors = {
    Sales: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    Analytics: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    Finance: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    Inventory: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    Customer: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
    Marketing: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
    HR: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    Operations: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400",
  };
  return colors[type] || colors.Operations;
};

const Reports = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Reports</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">View and download generated reports</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all">+ Generate Report</button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-5 border border-slate-200/50 dark:border-slate-700/50">
          <p className="text-sm text-slate-500 dark:text-slate-400">Total Reports</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{reportsData.length}</p>
        </div>
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-5 border border-slate-200/50 dark:border-slate-700/50">
          <p className="text-sm text-slate-500 dark:text-slate-400">Total Downloads</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{reportsData.reduce((a, r) => a + r.downloads, 0)}</p>
        </div>
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-5 border border-slate-200/50 dark:border-slate-700/50">
          <p className="text-sm text-slate-500 dark:text-slate-400">Ready</p>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{reportsData.filter(r => r.status === "ready").length}</p>
        </div>
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-5 border border-slate-200/50 dark:border-slate-700/50">
          <p className="text-sm text-slate-500 dark:text-slate-400">Generating</p>
          <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mt-1">{reportsData.filter(r => r.status === "generating").length}</p>
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-500 dark:text-slate-400">All Types</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-500 dark:text-slate-400">This Month</span>
          </div>
        </div>
        <div className="divide-y divide-slate-200/50 dark:divide-slate-700/50">
          {reportsData.map((report) => (
            <div key={report.id} className="flex items-center justify-between p-4 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800">
                  <FileText className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800 dark:text-white">{report.title}</p>
                  <div className="flex items-center space-x-3 mt-1">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${getTypeColor(report.type)}`}>{report.type}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{report.date}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{report.size}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1 text-slate-400">
                  <Eye className="w-3 h-3" />
                  <span className="text-xs">{report.downloads}</span>
                </div>
                {report.status === "ready" ? (
                  <button className="flex items-center space-x-1 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-medium hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">
                    <Download className="w-3 h-3" />
                    <span>Download</span>
                  </button>
                ) : (
                  <span className="text-xs text-yellow-600 dark:text-yellow-400 font-medium px-3 py-1.5 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg">Generating...</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;
