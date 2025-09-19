import React, { useState } from "react";
import withAuth from "./hocs/withAuth";
import Dashboard from "./components/Dashboard";

const ProtectedDashboard = withAuth(Dashboard);

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  return (
    <div className="h-screen flex flex-col">
      
      <div className="flex gap-4 p-4 justify-end bg-gray-200 shadow">
        <button
          onClick={login}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Login
        </button>
        <button
          onClick={logout}
          className="px-4 py-2 bg-red-600 text-white rounded-lg"
        >
          Logout
        </button>
      </div>

      <div className="flex-1">
        <ProtectedDashboard isAuthenticated={isAuthenticated} />
      </div>
    </div>
  );
}

export default App;
