
import { createContext, useState, useContext } from "react";
import { set } from "react-hook-form";


export const AuthContext = createContext(null);
export default function AuthProvider({ children }) {
    const [user, setUser] = useState(
        localStorage.getItem("currentUserEmail") ? { email: localStorage.getItem("currentUserEmail") } : null
    );

    function signUp(email, password) {
        const user = JSON.parse(localStorage.getItem("user") || "[]");
        if (user.find(u => u.email === email)) {
            return { success: false, error: "Email already exists" };
        }
        const newUser = { email, password };
        user.push(newUser);
        setUser(user);
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("currentUser", email);
        setUser({ email });
        return { success: true };
    }

    function login( email, password) {
        const users = JSON.parse(localStorage.getItem("user") || "[]");
        const user = users.find(
            (u) => u.email === email && u.password === password);
        if (!user){
            return { success: false, error: "Invalid email or password" };
        }
        localStorage.setItem("currentUser", email);
        setUser({ email });
        return { success: true };
        
    }

    function logout(){
        localStorage.removeItem("currentUser");
        setUser(null);

    }
    return <AuthContext.Provider value={{ user, signUp, login, logout }}>
        {children}
    </AuthContext.Provider>
}

export const useAuth = () => {
    return useContext(AuthContext);
};