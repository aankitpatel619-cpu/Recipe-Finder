import React, {  useState } from "react";
import { NavLink, Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Avatar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import { useAuth } from "../Context/AuthContext";
import BrandLogo from "./BrandLogo";
import { COLORS } from "../theme";

const NAV_LINKS = [
  { label: "Home", to: "/", icon: <HomeOutlinedIcon /> },
  { label: "About", to: "/about", icon: <InfoOutlinedIcon /> },
  { label: "Contact", to: "/contact", icon: <MailOutlinedIcon /> },
];

/** A top-level link with a green underline when its page is active */
const NavItem = ({ to, children }) => (
  <Box
    component={NavLink}
    to={to}
    end={to === "/"}
    sx={{
      position: "relative",
      py: 0.75,
      color: "text.primary",
      fontWeight: 500,
      fontSize: "1.05rem",
      textDecoration: "none",
      "&::after": {
        content: '""',
        position: "absolute",
        left: 0,
        right: 0,
        bottom: -2,
        height: 3,
        borderRadius: 3,
        bgcolor: "primary.main",
        transform: "scaleX(0)",
        transition: "transform .2s ease",
      },
      "&:hover": { color: "primary.main" },
      "&.active": { color: "primary.main", fontWeight: 600 },
      "&.active::after, &:hover::after": { transform: "scaleX(1)" },
    }}
  >
    {children}
  </Box>
);

const softButtonSx = {
  bgcolor: COLORS.mint,
  color: "primary.dark",
  "&:hover": { bgcolor: "#d6e8b9" },
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const displayName = user?.name || user?.username || user?.email || "User";
  const initial = displayName.charAt(0).toUpperCase();

  const closeMenu = () => setAnchorEl(null);
  const closeDrawer = () => setDrawerOpen(false);

  const handleLogout = () => {
    closeMenu();
    closeDrawer();
    logout();
  };

  const goTo = (path) => {
    closeMenu();
    closeDrawer();
    navigate(path);
  };

  return (
    <Box
      component="header"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        px: { xs: 1.5, md: 3 },
        pt: { xs: 1, md: 1.5 },
      }}
    >
      <Box
        component="nav"
        aria-label="Main navigation"
        sx={{
          maxWidth: 1280,
          mx: "auto",
          display: "flex",
          alignItems: "center",
          gap: { md: 5 },
          px: { xs: 2, md: 4 },
          py: { xs: 1, md: 1.25 },
          borderRadius: { xs: 4, md: 999 },
          bgcolor: "rgba(255,255,255,0.96)",
          backdropFilter: "blur(8px)",
          boxShadow: "0 8px 30px rgba(38,69,35,0.12)",
        }}
      >
        <BrandLogo size={40} />

        {/* Page links (desktop) */}
        <Stack
          direction="row"
          spacing={4}
          component="ul"
          sx={{
            display: { xs: "none", md: "flex" },
            listStyle: "none",
            m: 0,
            p: 0,
          }}
        >
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <NavItem to={l.to}>{l.label}</NavItem>
            </li>
          ))}
        </Stack>

        <Box sx={{ flexGrow: 1 }} />

        {/* Account area (desktop) */}
        <Stack
          direction="row"
          alignItems="center"
          spacing={1.5}
          sx={{ display: { xs: "none", md: "flex" } }}
        >
          {!user ? (
            <>
              <Button
                component={RouterLink}
                to="/login"
                sx={{ color: "primary.dark", px: 2 }}
              >
                Login
              </Button>
              <Button
                component={RouterLink}
                to="/register"
                variant="contained"
                sx={{ px: 3 }}
              >
                Register
              </Button>
            </>
          ) : (
            <>
              <Button
                onClick={(e) => setAnchorEl(e.currentTarget)}
                aria-controls={anchorEl ? "user-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={anchorEl ? "true" : undefined}
                endIcon={<KeyboardArrowDownIcon />}
                sx={{ color: "primary.dark", pl: 0.75, pr: 1.5, gap: 0.5 }}
              >
                <Avatar
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: "primary.main",
                    fontSize: "1rem",
                    fontWeight: 700,
                    mr: 0.75,
                  }}
                >
                  {initial}
                </Avatar>
                <Typography
                  component="span"
                  sx={{
                    fontWeight: 500,
                    maxWidth: 140,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {displayName}
                </Typography>
              </Button>

              <Divider orientation="vertical" flexItem sx={{ my: 0.75 }} />

              <Tooltip title="Favorites">
                <IconButton
                  component={RouterLink}
                  to="/favorites"
                  aria-label="Favorites"
                  sx={{
                    ...softButtonSx,
                    width: 50,
                    height: 50,
                    transform: "translateY(3px)",
                  }}
                >
                  <FavoriteBorderIcon fontSize="medium" />
                </IconButton>
              </Tooltip>

              <Button
                onClick={handleLogout}
                sx={{ ...softButtonSx, px: 2.5, py: 0.75 }}
              >
                Logout
              </Button>
            </>
          )}
        </Stack>

        {/* Hamburger (mobile) */}
        <IconButton
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
          sx={{ display: { xs: "inline-flex", md: "none" }, ...softButtonSx }}
        >
          <MenuIcon />
        </IconButton>
      </Box>

      {/* Desktop user dropdown */}
      <Menu
        id="user-menu"
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={closeMenu}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        slotProps={{ paper: { sx: { mt: 1, borderRadius: 3, minWidth: 200 } } }}
      >
        <Box sx={{ px: 2, py: 1 }}>
          <Typography sx={{ fontWeight: 600 }} noWrap>
            {displayName}
          </Typography>
          {user?.email && (
            <Typography variant="body2" color="text.secondary" noWrap>
              {user.email}
            </Typography>
          )}
        </Box>
        <Divider />
        <MenuItem onClick={() => goTo("/favorites")}>
          <ListItemIcon>
            <FavoriteBorderIcon fontSize="small" />
          </ListItemIcon>
          My favorites
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      {/* Mobile drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={closeDrawer}
        slotProps={{
          paper: { sx: { width: 290, borderRadius: "24px 0 0 24px", p: 2 } },
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 2 }}
        >
          <BrandLogo size={34} />
          <IconButton onClick={closeDrawer} aria-label="Close menu">
            <CloseIcon />
          </IconButton>
        </Stack>

        {user && (
          <Stack
            direction="row"
            alignItems="center"
            spacing={1.5}
            sx={{ p: 1.5, mb: 1, borderRadius: 3, bgcolor: COLORS.mintLight }}
          >
            <Avatar sx={{ bgcolor: "primary.main", fontWeight: 700 }}>
              {initial}
            </Avatar>
            <Typography sx={{ fontWeight: 600 }} noWrap>
              {displayName}
            </Typography>
          </Stack>
        )}

        <List component="nav" aria-label="Pages">
          {NAV_LINKS.map((l) => (
            <ListItemButton
              key={l.to}
              component={NavLink}
              to={l.to}
              end={l.to === "/"}
              onClick={closeDrawer}
              sx={{
                borderRadius: 3,
                color: "text.primary",
                "&.active": {
                  bgcolor: COLORS.mint,
                  color: "primary.dark",
                  fontWeight: 700,
                },
              }}
            >
              <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
                {l.icon}
              </ListItemIcon>
              <ListItemText
                primary={l.label}
                slotProps={{ primary: { fontWeight: "inherit" } }}
              />
            </ListItemButton>
          ))}
          {user && (
            <ListItemButton
              onClick={() => goTo("/favorites")}
              sx={{ borderRadius: 3 }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <FavoriteBorderIcon />
              </ListItemIcon>
              <ListItemText primary="My favorites" />
            </ListItemButton>
          )}
        </List>

        <Box sx={{ flexGrow: 1 }} />

        <Stack spacing={1.5} sx={{ pt: 2 }}>
          {user ? (
            <Button
              onClick={handleLogout}
              startIcon={<LogoutIcon />}
              sx={softButtonSx}
            >
              Logout
            </Button>
          ) : (
            <>
              <Button
                onClick={() => goTo("/login")}
                startIcon={<LoginIcon />}
                sx={softButtonSx}
              >
                Login
              </Button>
              <Button
                onClick={() => goTo("/register")}
                variant="contained"
                startIcon={<PersonAddIcon />}
              >
                Register
              </Button>
            </>
          )}
        </Stack>
      </Drawer>
    </Box>
  );
};

export default Navbar;
