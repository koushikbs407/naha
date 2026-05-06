import { useState, useEffect } from "react";
import { getAllTransactions } from "../services/transactionService";
import { useAuth } from "../context/AuthContext";
import { useAIAnalysis } from "../hooks/useAIAnalysis";
import { Sparkles, Search, ArrowDownCircle, ArrowUpCircle } from "lucide-react";

const Transactions = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [transactionType, setTransactionType] = useState("all");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount] = useState("");
  const [loading, setLoading] = useState(true);

  const { data: aiInsights, isLoading: aiLoading } = useAIAnalysis(user?._id);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        const data = await getAllTransactions();

        let filteredTransactions = data.transactions || [];

        if (user?.role === "Person2") {
          if (transactionType !== "all") {
            filteredTransactions = filteredTransactions.filter(
              (tx) => tx.type === transactionType
            );
          }
        }

        setTransactions(filteredTransactions);
      } catch (error) {
        console.error("Error fetching transactions:", error);
        setTransactions([]);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchTransactions();
    }
  }, [startDate, endDate, transactionType, minAmount, maxAmount, searchTerm, user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 md:p-8 overflow-auto">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Transactions</h1>
        <p className="text-slate-500 mb-8">Track your financial activity</p>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-700">AI Spending Insights</h3>
          </div>
          {aiLoading ? (
            <div className="space-y-2">
              <div className="h-4 bg-slate-100 rounded animate-pulse"></div>
              <div className="h-4 bg-slate-100 rounded animate-pulse w-3/4"></div>
            </div>
          ) : aiInsights?.analysis ? (
            <p className="text-slate-600 leading-relaxed">{aiInsights.analysis}</p>
          ) : (
            <p className="text-slate-400 text-sm">No insights available at the moment.</p>
          )}
        </div>

        {user?.role === "Person2" && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              <div className="col-span-2 sm:col-span-3 md:col-span-2 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <input
                type="date"
                className="py-2.5 px-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
              <input
                type="date"
                className="py-2.5 px-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
              <select
                className="py-2.5 px-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                value={transactionType}
                onChange={(e) => setTransactionType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="deposit">Deposit</option>
                <option value="withdrawal">Withdrawal</option>
              </select>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  className="w-full py-2.5 px-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  value={minAmount}
                  onChange={(e) => setMinAmount(e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            </div>
          ) : transactions.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-slate-400">
                {user?.role === "Person1"
                  ? "No withdrawal transactions found."
                  : "No transactions found. Waiting for wallet activity."}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
              {transactions.map((tx, index) => (
                <div key={index} className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      tx.type?.toLowerCase() === "deposit" ? "bg-green-100" : "bg-red-100"
                    }`}>
                      {tx.type?.toLowerCase() === "deposit" ? (
                        <ArrowDownCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <ArrowUpCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-slate-700 text-sm">
                        {tx.type?.charAt(0).toUpperCase() + tx.type?.slice(1) || "Unknown"}
                      </p>
                      <p className="text-xs text-slate-400">
                        {tx.createdAt ? new Date(tx.createdAt).toLocaleDateString() : "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`font-semibold ${
                      tx.type?.toLowerCase() === "deposit" ? "text-green-600" : "text-red-500"
                    }`}>
                      {tx.type?.toLowerCase() === "deposit" ? "+" : "-"}₹{tx.amount || "0.00"}
                    </span>
                    {user?.role === "Person1" && (
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        tx.status === "success"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                      }`}>
                        {tx.status === "success" ? "Approved" : "Denied"}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;
