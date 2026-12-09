import { createContext } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  
let name = "upcode"
let stName = "suhail"
  return (
    <UserContext.Provider value={{name,stName}}>
     {children}
    </UserContext.Provider>
  );
}
export default UserContext;
