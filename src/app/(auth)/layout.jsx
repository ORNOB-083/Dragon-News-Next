import React from "react";
import NavBar from "../../../public/components/shared/Navbar";

const AuthLayout = ({ children }) => {
    return (
        <div className="bg-amber-300 text-4xl text-center p-20">
            <NavBar></NavBar>
            {children}
        </div>
    )
}
export default AuthLayout;