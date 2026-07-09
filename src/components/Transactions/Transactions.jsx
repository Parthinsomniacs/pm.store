import { CreditCard, ArrowUpRight, ArrowDownRight, Search, Filter } from "lucide-react";

const transactionsData = [
  { id: "TXN-001", type: "credit", description: "Payment from John Smith", amount: "+$2,399", date: "2024-01-15", method: "Credit Card", status: "completed" },
  { id: "TXN-002", type: "debit", description: "Refund to Emily Davis", amount: "-$599", date: "2024-01-15", method: "Bank Transfer", status: "completed" },
  { id: "TXN-003", type: "credit", description: "Payment from Alex Brown", amount: "+$3,246", date: "2024-01-14", method: "PayPal", status: "completed" },
  { id: "TXN-004", type: "credit", description: "Payment from Sarah Johnson", amount: "+$1,199", date: "2024-01-14", method: "Credit Card", status: "pending" },
  { id: "TXN-005", type: "debit", description: "Supplier payment - Tech Corp", amount: "-$8,500", date: "2024-01-13", method: "Bank Transfer", status: "completed" },
  { id: "TXN-006", type: "credit", description: "Payment from Mike Wilson", amount: "+$548", date: "2024-01-13", method: "Debit Card", status: "completed" },
  { id: "TXN-007", type: "debit", description: "Marketing expense", amount: "-$1,200", date: "2024-01-12", method: "Credit Card", status: "completed" },
  { id: "TXN-008", type: "credit", description: "Payment from Lisa Chen", amount: "+$1,498", date: "2024-01-12", method: "PayPal", status: "failed" },
];

const getStatusColor = (status) => {
  switch (status) {
    case "completed": return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";
    case "pending": return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
    case "failed": return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
    default: return "bg-slate-100 text-slate-700";
  }
};

const Transactions = () => {
  const totalIncome = "$8,890";
  const totalExpenses = "$10,299";
  const netBalance = "$124,563";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Transactions</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Track all financial transactions</p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20">
              <ArrowUpRight className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Total Income</p>
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{totalIncome}</p>
            </div>
          </div>
        </div>
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20">
              <ArrowDownRight className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Total Expenses</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">{totalExpenses}</p>
            </div>
          </div>
        </div>
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20">
              <CreditCard className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Net Balance</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{netBalance}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="relative w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search transactions..." className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-800 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <button className="flex items-center space-x-2 px-3 py-2 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-lg text-sm hover:bg-slate-50 dark:hover:bg-slate-800">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200/50 dark:border-slate-700/50">
              <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Transaction</th>
              <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Amount</th>
              <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Method</th>
              <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Date</th>
              <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactionsData.map((txn) => (
              <tr key={txn.id} className="border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${txn.type === "credit" ? "bg-emerald-100 dark:bg-emerald-900/30" : "bg-red-100 dark:bg-red-900/30"}`}>
                      {txn.type === "credit" ? <ArrowUpRight className="w-4 h-4 text-emerald-500" /> : <ArrowDownRight className="w-4 h-4 text-red-500" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800 dark:text-white">{txn.description}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{txn.id}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4"><span className={`text-sm font-semibold ${txn.type === "credit" ? "text-emerald-600" : "text-red-600"}`}>{txn.amount}</span></td>
                <td className="p-4"><span className="text-sm text-slate-600 dark:text-slate-300">{txn.method}</span></td>
                <td className="p-4"><span className="text-sm text-slate-500 dark:text-slate-400">{txn.date}</span></td>
                <td className="p-4"><span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(txn.status)}`}>{txn.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;
