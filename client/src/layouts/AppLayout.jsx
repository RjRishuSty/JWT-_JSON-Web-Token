import React from "react";
import { Box } from "@mui/material";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
    return (
        <>
            <Navbar />
            {/* <Box component='main' sx={{ position: 'relative', minHeight: '80dvh', mt: 8, border: '3px solid red' }}>
                <Outlet />
            </Box>
            <Footer /> */}
        </>
    );
};

export default AppLayout;
