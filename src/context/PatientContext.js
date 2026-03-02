import React, { createContext, useState } from "react";

export const PatientContext = createContext();

export const PatientProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    isLoggedIn: false
  });

  const login = (name, email) => {
    setUser({
      name: name,
      email: email,
      isLoggedIn: true
    });
  };

  const logout = () => {
    setUser({
      name: "",
      email: "",
      isLoggedIn: false
    });
  };

  return (
    <PatientContext.Provider value={{ user, login, logout }}>
      {children}
    </PatientContext.Provider>
  );
};