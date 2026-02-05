import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/client";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getUsers()
      .then((data) => {
        setUsers(data);
        // Default to the employee user
        const employee = data.find((u) => u.role === "employee") || data[0];
        if (employee) setCurrentUser(employee);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const switchUser = (userId) => {
    const user = users.find((u) => u.id === userId);
    if (user) setCurrentUser(user);
  };

  return (
    <UserContext.Provider value={{ users, currentUser, switchUser, loading }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
}
