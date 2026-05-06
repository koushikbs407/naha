import { useState, useEffect } from "react";
import { getWalletDetails, depositMoney, requestWithdrawal, approveWithdrawal } from "../services/walletService";
import { useAuth } from "../context/AuthContext";
import { useAIAnalysis } from "../hooks/useAIAnalysis";
import { ArrowDownCircle, ArrowUpCircle, CheckCircle, XCircle, X, Sparkles } from "lucide-react";

const Wallet = () => {
  const { user } = useAuth();
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [transactions, setTransactions] = useState([]);

  const { data, isLoading } = useAIAnalysis(user?._id);

  useEffect(() => {
    const fetchWallet = async () => {
      try {
        const data = await getWalletDetails();
        setWallet(data);
        setTransactions(data?.transactions || []);
      } catch (error) {
        console.error("Error fetching wallet:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWallet();
  }, []);

  const openModal = (type) => {
    setModalType(type);
    setAmount("");
    setMessage("");
    setShowModal(true);
  };

  const handleSubmit = async () => {
    if (!amount || isNaN(amount) || amount <= 0) {
      setMessage("Please enter a valid amount");
      return;
    }

    try {
      if (modalType === "deposit") {
        await depositMoney(parseFloat(amount));
        setMessage("Deposit successful!");
        setWallet((prev) => ({ ...prev, balance: prev.balance + parseFloat(amount) }));
      } else if (modalType === "withdraw") {
        await requestWithdrawal(parseFloat(amount));
        setMessage("Withdrawal request sent!");
      }

      setTimeout(() => {
        setShowModal(false);
        setMessage("");
      }, 1000);
    } catch (error) {
      console.error("Transaction error:", error);
      setMessage("Transaction failed!");
    }
  };

  const handleApproval = async (transactionId, approved, amount) => {
    if (user?.role !== "Person1") return;

    try {
      await approveWithdrawal(transactionId, approved);

      setTransactions((prevTransactions) =>
        prevTransactions.map((tx) =>
          tx._id === transactionId ? { ...tx, status: approved ? "success" : "failed" } : tx
        )
      );

      if (approved) {
        setWallet((prevWallet) => ({
          ...prevWallet,
          balance: prevWallet.balance - amount,
        }));
      }
    } catch (error) {
      console.error("Error approving withdrawal:", error);
    }
  };

  const pendingCount = transactions.filter((tx) => tx.status === "pending").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 md:p-8 overflow-auto">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Wallet</h1>
        <p className="text-slate-500 mb-8">Manage your funds and transactions</p>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          </div>
        ) : wallet ? (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-6 shadow-lg">
              <p className="text-blue-100 text-sm font-medium">Welcome, {user?.name}</p>
              <p className="text-sm text-blue-200 mt-1">Available Balance</p>
              <p className="text-4xl font-bold mt-1">₹{wallet.balance?.toLocaleString()}</p>

              {user.role === "Person2" && (
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => openModal("deposit")}
                    className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-200"
                  >
                    <ArrowDownCircle className="w-4 h-4" />
                    Deposit
                  </button>
                  <button
                    onClick={() => openModal("withdraw")}
                    className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-200"
                  >
                    <ArrowUpCircle className="w-4 h-4" />
                    Withdraw
                  </button>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-700">AI Financial Strategy</h3>
              </div>
              {isLoading ? (
                <div className="space-y-2">
                  <div className="h-4 bg-slate-100 rounded animate-pulse"></div>
                  <div className="h-4 bg-slate-100 rounded animate-pulse w-3/4"></div>
                </div>
              ) : (
                <p className="text-slate-600 leading-relaxed">{data?.strategy || "No strategy available yet."}</p>
              )}
            </div>

            {user.role === "Person1" && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-700">Withdrawal Requests</h3>
                  {pendingCount > 0 && (
                    <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                      {pendingCount} pending
                    </span>
                  )}
                </div>
                {pendingCount === 0 ? (
                  <p className="text-slate-400 text-sm">No pending withdrawal requests.</p>
                ) : (
                  <ul className="space-y-3">
                    {transactions
                      .filter((tx) => tx.status === "pending")
                      .map((tx) => (
                        <li key={tx._id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                          <div>
                            <p className="font-semibold text-slate-700">₹{tx.amount?.toLocaleString()}</p>
                            <p className="text-xs text-slate-400">Withdrawal request</p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleApproval(tx._id, true, tx.amount)}
                              className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                            >
                              <CheckCircle className="w-4 h-4" />
                              Approve
                            </button>
                            <button
                              onClick={() => handleApproval(tx._id, false, tx.amount)}
                              className="flex items-center gap-1.5 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                            >
                              <XCircle className="w-4 h-4" />
                              Deny
                            </button>
                          </div>
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center">
            <p className="text-slate-500">No wallet found. Refresh the page if one was already created.</p>
          </div>
        )}

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md mx-4">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800">
                  {modalType === "deposit" ? "Deposit Money" : "Request Withdrawal"}
                </h3>
                <button
                  onClick={() => { setShowModal(false); setMessage(""); }}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <label className="block text-sm font-medium text-slate-600 mb-2">Amount</label>
              <input
                type="number"
                className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              {message && (
                <p className={`text-sm mt-2 ${message.includes("successful") || message.includes("sent") ? "text-green-600" : "text-red-500"}`}>
                  {message}
                </p>
              )}
              <div className="flex gap-3 mt-6">
                <button
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-colors duration-200"
                  onClick={handleSubmit}
                >
                  Submit
                </button>
                <button
                  className="px-6 bg-slate-100 hover:bg-slate-200 text-slate-600 py-3 rounded-xl font-medium transition-colors duration-200"
                  onClick={() => { setShowModal(false); setMessage(""); }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wallet;
