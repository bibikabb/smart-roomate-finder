import { createContext, useContext, useState } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Sent requests: { roommateId, status: 'pending'|'accepted'|'rejected' }
  const [sentRequests, setSentRequests] = useState([]);

  // Received requests (simulated)
  const [receivedRequests, setReceivedRequests] = useState([
    { id: 101, name: "Bibek Rai",    avatar: "👨", avatarBg: "#D6FFE8", location: "Kathmandu", status: "pending" },
    { id: 102, name: "Sunita Lama",  avatar: "👩", avatarBg: "#FFE8D6", location: "Pokhara",   status: "pending" },
  ]);

  const showToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  };

  const closeToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const login = (user) => { setCurrentUser(user); };
  const logout = () => { setCurrentUser(null); };

  const sendRequest = (roommateId) => {
    if (sentRequests.find((r) => r.roommateId === roommateId)) return false;
    setSentRequests((prev) => [...prev, { roommateId, status: "pending" }]);
    return true;
  };

  const acceptRequest = (id) => {
    setReceivedRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "accepted" } : r))
    );
  };

  const rejectRequest = (id) => {
    setReceivedRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "rejected" } : r))
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentUser, login, logout,
        toasts, showToast, closeToast,
        sentRequests, sendRequest,
        receivedRequests, acceptRequest, rejectRequest,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
