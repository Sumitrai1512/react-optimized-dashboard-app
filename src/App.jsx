import React, { useState, Suspense, useCallback } from "react";
import Dashboard from "./pages/Dashboard";
import './App.css'

const UserDetails = React.lazy(() => import("./pages/UserDetails"));

export default function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  const handleSelectUser = useCallback((user) => {
    setSelectedUser(user);
  }, []);

  return (
    <div className="app">
      <h1>User Dashboard</h1>
      <Dashboard onSelectUser={handleSelectUser} />
      
      <Suspense fallback={<p>Loading user details...</p>}>
        {selectedUser && <UserDetails user={selectedUser} />}
      </Suspense>
    </div>
  );
}
