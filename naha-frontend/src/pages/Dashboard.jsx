import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getWalletDetails, createWallet } from "../services/walletService";
import { useNavigate } from "react-router-dom";
import { useAIAnalysis } from "../hooks/useAIAnalysis";
import { Wallet, TrendingUp, Copy, Plus, X, Sparkles } from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [partnerId, setPartnerId] = useState("");
  const [copied, setCopied] = useState(false);

  const { data, isLoading } = useAIAnalysis(user?._id);

  useEffect(() => {
    const fetchWallet = async () => {
      setLoading(true);
      try {
        const walletData = await getWalletDetails();
        setWallet(walletData);
      } catch (err) {
        console.error("Error fetching wallet:", err);
        setWallet(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWallet();
  }, []);

  const handleCreateWallet = async () => {
    try {
      if (!partnerId) {
        setError("Please enter a Partner ID.");
        return;
      }

      await createWallet(partnerId);
      setShowModal(false);
      setPartnerId("");
      setError("");

      const walletData = await getWalletDetails();
      setWallet(walletData);
    } catch (err) {
      console.error("Error creating wallet:", err);
      setError("Failed to create wallet.");
    }
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(user?.partnerId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 md:p-8 overflow-auto">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Welcome back, <span className="text-blue-600">{user?.name}</span>
          </h1>
          <p className="text-slate-500 mt-1">Here&apos;s your financial overview</p>
        </div>

        {user?.role === "Person2" && (
          <div className="mb-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-5 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="text-blue-100 text-sm font-medium">Your Partner ID</p>
                <p className="text-2xl font-bold font-mono tracking-wider mt-1">{user?.partnerId}</p>
              </div>
              <button
                className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-lg transition-all duration-200"
                onClick={handleCopyId}
              >
                <Copy className="w-4 h-4" />
                {copied ? "Copied!" : "Copy ID"}
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Wallet className="w-5 h-5 text-green-600" />
              </div>
              <h2 className="text-lg font-semibold text-slate-700">Wallet</h2>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              </div>
            ) : wallet ? (
              <div>
                <p className="text-sm text-slate-500 mb-1">Current Balance</p>
                <p className="text-4xl font-bold text-green-600 mb-4">
                  ₹{wallet.balance?.toLocaleString()}
                </p>
                <button
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-colors duration-200"
                  onClick={() => navigate("/wallet")}
                >
                  <TrendingUp className="w-4 h-4" />
                  View Wallet
                </button>
              </div>
            ) : user.role === "Person1" ? (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Wallet className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-slate-500 mb-1">No wallet found</p>
                <p className="text-sm text-slate-400 mb-4">Create one to get started</p>
                {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
                <button
                  className="flex items-center justify-center gap-2 mx-auto bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200"
                  onClick={() => setShowModal(true)}
                >
                  <Plus className="w-4 h-4" />
                  Create Wallet
                </button>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Wallet className="w-6 h-6 text-amber-500" />
                </div>
                <p className="text-slate-500">Waiting for wallet creation...</p>
                <p className="text-sm text-slate-400 mt-1">Refresh if already created</p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-purple-600" />
              </div>
              <h2 className="text-lg font-semibold text-slate-700">AI Insights</h2>
            </div>

            {isLoading ? (
              <div className="space-y-3">
                <div className="h-4 bg-slate-100 rounded animate-pulse"></div>
                <div className="h-4 bg-slate-100 rounded animate-pulse w-3/4"></div>
                <div className="h-4 bg-slate-100 rounded animate-pulse w-1/2"></div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-4 rounded-xl border border-purple-100">
                <p className="text-slate-700 leading-relaxed">{data?.analysis || "No insights available yet."}</p>
              </div>
            )}
          </div>
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md mx-4">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800">Create Wallet</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <label className="block text-sm font-medium text-slate-600 mb-2">Partner ID</label>
              <input
                type="text"
                value={partnerId}
                onChange={(e) => setPartnerId(e.target.value)}
                placeholder="Enter your partner's ID"
                className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
              <div className="flex gap-3 mt-6">
                <button
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-colors duration-200"
                  onClick={handleCreateWallet}
                >
                  Create Wallet
                </button>
                <button
                  className="px-6 bg-slate-100 hover:bg-slate-200 text-slate-600 py-3 rounded-xl font-medium transition-colors duration-200"
                  onClick={() => setShowModal(false)}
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

export default Dashboard;
