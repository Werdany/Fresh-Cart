import { jwtDecode } from "jwt-decode";
import { createContext, useEffect, useState } from "react";

export const tokenContext = createContext();

export default function AuthContext({ children }) {
  const [token, setUseToken] = useState(null);
  const [userData, setUserData] = useState(null);

  function getUserData() {
    const res = jwtDecode(token);
    setUserData(res);
    console.log("user ID ", res.id);
  }
  useEffect(() => {
    if (token) {
      getUserData();
    }
  }, [token]);

  useEffect(function () {
    if (localStorage.getItem("tkn") !== null) {
      setUseToken(localStorage.getItem("tkn"));
    }
  }, []);
  return (
    <tokenContext.Provider
      value={{
        setUseToken,
        token,
        userData,
      }}
    >
      {children}
    </tokenContext.Provider>
  );
}
