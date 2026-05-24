import {createContext, useState} from "react";
import {logoutService} from "../services/authService.js";

const AuthContext = createContext();

const AuthProvider = ({children}) => {

    const storedToken = localStorage.getItem("token")
    const storedUser = JSON.parse(localStorage.getItem("user") || null)

    const [authData, setAuthData] = useState(
        storedUser || {username:'', id:null, permissions:[]})
    ;
    const[token,setToken] = useState(storedToken || null)
    const [isAuthenticated,setIsAuthenticated] = useState(!!storedToken);

    const login = ({email, id, token:newToken,permissions}) =>{
        localStorage.setItem("token",newToken);
        localStorage.setItem("user", JSON.stringify({email,id,permissions}));
        setToken(newToken);
        setAuthData({email,id,permissions});
        setIsAuthenticated(true);

    }

    const logout = async() => {
        try {
            await logoutService();
        } finally {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setToken(null);
            setAuthData({ email: "", id: null, permissions: [] });
            setIsAuthenticated(false);
        }
    };

    const hasPermission = (permName) =>
        authData.permissions.some((p) => p.name === permName);

    return (
        <AuthContext.Provider
            value={{ user: authData, token, isAuthenticated, login, logout, hasPermission }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;
export {AuthContext};