import { useAuth } from "../context/AuthContext";
import { LogOut, Mail, User as UserIcon } from "lucide-react";

const Profile = () => {
  const { user } = useAuth();

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 md:p-8 flex items-start justify-center overflow-auto">
      <div className="w-full max-w-md mt-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Profile</h1>
        <p className="text-slate-500 mb-8">Your account information</p>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
          <div className="flex flex-col items-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-3xl font-bold text-white">
                {user?.name?.charAt(0)?.toUpperCase()}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-800">{user?.name}</h2>
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full mt-2">
              {user?.role === "Person1" ? "Wallet Owner" : "Wallet Partner"}
            </span>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
              <UserIcon className="w-5 h-5 text-slate-400" />
              <div>
                <p className="text-xs text-slate-400 font-medium">Name</p>
                <p className="text-sm text-slate-700 font-medium">{user?.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
              <Mail className="w-5 h-5 text-slate-400" />
              <div>
                <p className="text-xs text-slate-400 font-medium">Email</p>
                <p className="text-sm text-slate-700 font-medium">{user?.email}</p>
              </div>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 mt-8 bg-red-50 hover:bg-red-100 text-red-600 py-3 rounded-xl font-medium transition-colors duration-200"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
