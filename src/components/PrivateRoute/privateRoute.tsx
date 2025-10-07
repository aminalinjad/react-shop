import {LoginContext} from "../../context/LoginContext.tsx";
import {useContext} from "react";
import {Navigate, Outlet} from "react-router-dom";


function PrivateRoute() {
    const {isLogin} = useContext(LoginContext)
        return (
            <>
                {
                    isLogin? <Outlet/>: <Navigate to="/"/>
                }
            </>
        )
    }

export default PrivateRoute