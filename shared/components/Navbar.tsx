"use client";

import React, { useContext, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import useMediaQuery from "@mui/material/useMediaQuery";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import AddBusinessIcon from "@mui/icons-material/AddBusiness";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import Link from "next/link";
import { useTheme } from "@mui/material/styles";
import { AuthContext } from "@/app/context/AuthContext";
import Image from "next/image";
import { CircularProgress } from "@mui/material";

const NAV_LINKS = [
  { label: "الرئيسية", href: "/", icon: <HomeIcon sx={{ ml: 0.5 }} /> },
  { label: "العقارات", href: "/properties" },
  { label: "من نحن", href: "/about" },
  { label: "اتصل بنا", href: "/contact" },
  { label: "سياسة الخصوصية", href: "/privacy-policy" },
  { label: "قائمة الأمنيات", href: "/wishlist", icon: <FavoriteBorderIcon sx={{ ml: 0.5 }} /> },
];

const UPLOAD_LINKS = [
  { label: "شقة للإيجار", href: "/uploadProperty/propertyForRent" },
  { label: "شقة للبيع", href: "/uploadProperty/propertyForSale" },
  { label: "فيلا للإيجار", href: "/uploadProperty/villasForRent" },
  { label: "فيلا للبيع", href: "/uploadProperty/villasForSale" },
  { label: "تجاري للإيجار", href: "/uploadProperty/commercialPropertyForRent" },
  { label: "تجاري للبيع", href: "/uploadProperty/commercialPropertyForSale" },
];

export default function Navbar() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('AuthContext must be used within an AuthProvider');
  }
  const { user, logout } = context;

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [uploadAnchorEl, setUploadAnchorEl] = useState(null);

  // Profile menu
  const handleMenu = (event: any) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  // Upload menu
  const handleUploadMenu = (event: any) => setUploadAnchorEl(event.currentTarget);
  const handleUploadClose = () => setUploadAnchorEl(null);

  // Drawer
  const toggleDrawer = (open: boolean) => () => setDrawerOpen(open);

  // RTL: logo right, menu left
  return (
    <AppBar position="sticky" color="inherit" elevation={1} sx={{ direction: "rtl", zIndex: 1201 }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", minHeight: 64 }}>
        {/* Logo */}
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center" }} aria-label="سكنلي الرئيسية">
            <Image src="/logo.svg" alt="شعار سكنلي" width={40} height={40} style={{ marginLeft: 8 }} />
            <Typography variant="h6" sx={{ fontWeight: 800, color: "primary.main", ml: 1, fontFamily: 'Cairo, sans-serif' }}>
              سكنلي
            </Typography>
          </Link>
        </Box>
        {/* Desktop Menu */}
        {!isMobile && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            {NAV_LINKS.map((link) => (
              <Button
                key={link.href}
                component={Link}
                href={link.href}
                startIcon={link.icon}
                sx={{
                  color: "text.primary",
                  fontWeight: 600,
                  fontFamily: 'Cairo, sans-serif',
                  mx: 0.5,
                }}
              >
                {link.label}
              </Button>
            ))}
            {/* Upload Dropdown */}
            <Button
              startIcon={<AddBusinessIcon sx={{ ml: 0.5 }} />}
              sx={{ color: "primary.main", fontWeight: 700, fontFamily: 'Cairo, sans-serif' }}
              onClick={handleUploadMenu}
              aria-haspopup="true"
              aria-controls="upload-menu"
              aria-expanded={Boolean(uploadAnchorEl) ? 'true' : undefined}
            >
              أضف عقارك
            </Button>
            <Menu
              id="upload-menu"
              anchorEl={uploadAnchorEl}
              open={Boolean(uploadAnchorEl)}
              onClose={handleUploadClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
              dir="rtl"
            >
              {UPLOAD_LINKS.map((item) => (
                <MenuItem key={item.href} component={Link} href={item.href} onClick={handleUploadClose}>{item.label}</MenuItem>
              ))}
            </Menu>
          </Box>
        )}
        {/* Auth/Profile Section */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {user ? (
            <>
              <IconButton onClick={handleMenu} sx={{ ml: 1 }} aria-label="قائمة المستخدم" size="large">
                <Avatar src={user?.avatar?.url} alt={user?.userName || "المستخدم"} sx={{ bgcolor: "primary.main" }}>
                  {user?.userName?.[0] || <AccountCircleIcon />}
                </Avatar>
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                dir="rtl"
              >
                <MenuItem component={Link} href="/userProfile" onClick={handleClose} sx={{ fontFamily: 'Cairo, sans-serif' }}>
                  <AccountCircleIcon sx={{ ml: 1 }} /> الملف الشخصي
                </MenuItem>
                <MenuItem onClick={() => { handleClose(); logout(); }} sx={{ color: "error.main", fontFamily: 'Cairo, sans-serif' }}>
                  <LogoutIcon sx={{ ml: 1 }} /> تسجيل الخروج
                </MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button component={Link} href="/login" color="primary" variant="outlined" sx={{ fontWeight: 700, fontFamily: 'Cairo, sans-serif', ml: 1 }}>
                تسجيل الدخول
              </Button>
              <Button component={Link} href="/register" color="primary" variant="contained" sx={{ fontWeight: 700, fontFamily: 'Cairo, sans-serif' }}>
                إنشاء حساب
              </Button>
            </>
          )}
          {/* Mobile Hamburger */}
          {isMobile && (
            <IconButton
              edge="start"
              color="primary"
              aria-label="فتح القائمة"
              onClick={toggleDrawer(true)}
              sx={{ ml: 1 }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Box>
      </Toolbar>
      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        PaperProps={{ sx: { width: 270, direction: "rtl" } }}
      >
        <Box sx={{ p: 2, display: "flex", alignItems: "center" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center" }} aria-label="سكنلي الرئيسية">
            <Image src="/logo.svg" alt="شعار سكنلي" width={32} height={32} style={{ marginLeft: 8 }} />
            <Typography variant="h6" sx={{ fontWeight: 800, color: "primary.main", ml: 1, fontFamily: 'Cairo, sans-serif' }}>
              سكنلي
            </Typography>
          </Link>
        </Box>
        <Divider />
        <List>
          {NAV_LINKS.map((link) => (
            <ListItem key={link.href} component={Link} href={link.href} onClick={toggleDrawer(false)}>
              {link.icon}
              <ListItemText primary={link.label} sx={{ textAlign: "right", fontFamily: 'Cairo, sans-serif' }} />
            </ListItem>
          ))}
          <ListItem component="div" onClick={handleUploadMenu} aria-haspopup="true">
            <AddBusinessIcon sx={{ ml: 1 }} />
            <ListItemText primary="أضف عقارك" sx={{ textAlign: "right", fontFamily: 'Cairo, sans-serif' }} />
          </ListItem>
        </List>
        <Menu
          id="upload-menu-mobile"
          anchorEl={uploadAnchorEl}
          open={Boolean(uploadAnchorEl)}
          onClose={handleUploadClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          dir="rtl"
        >
          {UPLOAD_LINKS.map((item) => (
            <MenuItem key={item.href} component={Link} href={item.href} onClick={() => { handleUploadClose(); setDrawerOpen(false); }}>{item.label}</MenuItem>
          ))}
        </Menu>
        <Divider />
        <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1 }}>
          {user ? (
            <>
              <Button
                component={Link}
                href="/userProfile"
                startIcon={<AccountCircleIcon />}
                sx={{ justifyContent: "flex-start", fontFamily: 'Cairo, sans-serif' }}
                onClick={() => setDrawerOpen(false)}
              >
                الملف الشخصي
              </Button>
              <Button
                startIcon={<LogoutIcon />}
                color="error"
                sx={{ justifyContent: "flex-start", fontFamily: 'Cairo, sans-serif' }}
                onClick={() => { setDrawerOpen(false); logout(); }}
              >
                تسجيل الخروج
              </Button>
            </>
          ) : (
            <>
              <Button component={Link} href="/login" color="primary" variant="outlined" sx={{ fontWeight: 700, fontFamily: 'Cairo, sans-serif' }} onClick={() => setDrawerOpen(false)}>
                تسجيل الدخول
              </Button>
              <Button component={Link} href="/register" color="primary" variant="contained" sx={{ fontWeight: 700, fontFamily: 'Cairo, sans-serif' }} onClick={() => setDrawerOpen(false)}>
                إنشاء حساب
              </Button>
            </>
          )}
        </Box>
      </Drawer>
    </AppBar>
  );
}
