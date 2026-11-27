import React, { ReactNode, useState } from "react";
import Cookies from "universal-cookie";
import { Member } from "../../lib/types/member";
import { GlobalContext } from '../hooks/useGlobals'

interface ContextProviderProps {
  children: ReactNode;
}

const ContextProvider: React.FC<ContextProviderProps> = ({ children }) => {
  const cookies = new Cookies();

  const [authMember, setAuthMember] = useState<Member | null>(() => {
    const accessToken = cookies.get("accessToken");
    const storedMember = localStorage.getItem("memberData");

    if (!accessToken || !storedMember) {
      localStorage.removeItem("memberData");
      return null;
    }

    try {
      return JSON.parse(storedMember) as Member;
    } catch {
      localStorage.removeItem("memberData");
      return null;
    }
  });



  const [orderBuilder, setOrderBuilder] = useState<Date>(new Date());

  return (
    <GlobalContext.Provider value={{ authMember, setAuthMember,orderBuilder,setOrderBuilder }}>
      {children}
    </GlobalContext.Provider>
  );
};

export default ContextProvider;