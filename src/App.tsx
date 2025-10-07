import {Route, Routes} from "react-router-dom";
import Home from "./pages/Home/Home.tsx"
import Store from "./pages/Store/Store.tsx"
import ProductPage from "./pages/Product/ProductPage.tsx"
import MainLayout from "./layout/mainLayout.tsx";
import CartPage from "./pages/Cart/CartPage.tsx";
import {ShoppingCartProvider} from "./context/ShoppingCartContext.tsx";
import {ToastContainer} from "react-toastify";
import {LoginProvider} from "./context/LoginContext.tsx";
import PrivateRoute from "./components/PrivateRoute/privateRoute.tsx";
import Dashboard from "./pages/Dashboard/dashboard.tsx";
import LoginPage from "./pages/Auth/login.tsx";

function App() {


    return (
        <LoginProvider>
            <ShoppingCartProvider>
                <MainLayout>
                    <ToastContainer position="bottom-center"/>
                    <Routes>
                        <Route path="/" element={<Home/>}/>
                        <Route path="/store" element={<Store/>}/>
                        <Route path="/product/:id" element={<ProductPage/>}/>
                        <Route path="/cart" element={<CartPage/>}/>
                        <Route path="/login" element={<LoginPage/>}/>
                        <Route element={<PrivateRoute/>}>
                            <Route path="/dashboard" element={<Dashboard/>}/>
                        </Route>
                    </Routes>
                </MainLayout>
            </ShoppingCartProvider>
        </LoginProvider>

    )
}

export default App
