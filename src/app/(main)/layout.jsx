import React from "react";
import Header from "../components/shared/Header";
import NavBar from "../components/shared/Navbar";

const MainLayout = ({ children }) => {
    return (
        <div className="bg-amber-300 text-4xl text-center p-20">
            <Header></Header>
            <NavBar></NavBar>
            {children}
        </div>
    )
}
export default MainLayout;