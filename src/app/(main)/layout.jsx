import React from "react";
import Header from "@/components/shared/Header";
import NavBar from "@/components/shared/Navbar.jsx";

const MainLayout = ({ children }) => {
    return (
        <div className="">
            <Header></Header>
            <NavBar></NavBar>
            {children}
        </div>
    )
}
export default MainLayout;