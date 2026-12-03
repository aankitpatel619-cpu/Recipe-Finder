import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Box } from "@mui/material";
import Navbar from "./Navbar";
import Footer from "./Footer";

/**
 * Shared page shell: navbar on top, footer at the bottom.
 * Every route rendered inside it gets both automatically.
 */
const Layout = () => {
  const { pathname } = useLocation();

  // Start each new page at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Box
        component="a"
        href="#main-content"
        sx={{
          position: "absolute",
          left: 16,
          top: -64,
          zIndex: 2000,
          bgcolor: "primary.dark",
          color: "common.white",
          px: 2,
          py: 1,
          borderRadius: 2,
          "&:focus": { top: 12 },
        }}
      >
        Skip to content
      </Box>

      <Navbar />
      <Box component="main" id="main-content" sx={{ flex: 1 }}>
        <Outlet />
      </Box>
      <Footer />
    </Box>
  );
};

export default Layout;
