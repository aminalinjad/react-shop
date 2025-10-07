import React, {useState} from "react";
import {toast} from "react-toastify";
import {useNavigate} from "react-router-dom";

interface LoginProvider {
    children: React.ReactNode
}

interface LoginContext {
    isLogin: boolean;
    handleLogin: (login: boolean) => void;
}

export const LoginContext = React.createContext({} as LoginContext);


export function LoginProvider({children}: LoginProvider) {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(false)
    const handleLogin = (login: boolean) => {
        if (login) {
            toast.success("Login successful")
            navigate("/dashboard")
            setIsLogin(true)
        } else {
            setIsLogin(false)
            toast.success("Logout successful")
        }

    }
    return (
        <LoginContext.Provider value={{isLogin, handleLogin}}>
            {children}
        </LoginContext.Provider>
    )
}



