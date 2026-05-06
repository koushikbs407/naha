import RoutesComponent from "./routes";
import "./index.css";
import Sidebar from "./components/Sidebar";
import { useAuth } from "./context/AuthContext";

const App = () => {
  const { user } = useAuth();

  return (
    <div className="h-screen flex overflow-hidden bg-slate-50">
      {user && <Sidebar />}
      <div className="flex-1 overflow-auto">
        <RoutesComponent />
      </div>
    </div>
  );
};

export default App;
