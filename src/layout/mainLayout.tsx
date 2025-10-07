import type {ReactNode} from "react";
import Header from "../components/Header/Header.tsx";

interface Layout {
    children: ReactNode;
}

function MainLayout({children}: Layout) {


    return (
        <>
            <Header/>
            <div>
                {children}
            </div>

        </>
    )
}

export default MainLayout