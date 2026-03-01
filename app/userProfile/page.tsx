"use client";

import React, { useContext, useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  Button,
  Chip,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import {
  Email,
  Visibility,
  Notifications,
  Bookmark,
  CheckCircle,
  Pending,
} from "@mui/icons-material";
import { AuthContext } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { useRouter } from "next/navigation";

export default function UserProfilePage() {
  const authContext = useContext(AuthContext);
  
  if (!authContext) {
    // or a loading spinner
    return <Typography>Loading...</Typography>;
  }

  const { user, logout } = authContext;
  const { wishlist, removeFromWishlist, removeAllFromWishlist } = useWishlist();
  const router = useRouter();

  const performanceStats = [
    { title: "Saved Properties", value: 12, icon: <Bookmark color="primary" /> },
    { title: "Inquiries Sent", value: 8, icon: <Email color="primary" /> },
    { title: "Recently Viewed", value: 25, icon: <Visibility color="primary" /> },
    { title: "Search Alerts", value: 5, icon: <Notifications color="primary" /> },
  ];

  const recentActivities = [
    { action: "Liked", property: "Modern Apartment", time: "2 hours ago", completed: false },
    { action: "Sent inquiry", property: "Family Home", time: "1 day ago", completed: false },
    { action: "Viewed", property: "Luxury Condo", time: "2 days ago", completed: true },
    { action: "Created alert", property: "2-bed in City Center", time: "3 days ago", completed: false },
    { action: "Saved", property: "Studio near Park", time: "4 days ago", completed: false },
  ];

  const inquiries = [
    { property: "Family Home", status: "Responding", date: "2024-07-28" },
    { property: "Luxury Condo", status: "Pending", date: "2024-07-26" },
    { property: "Studio near Park", status: "Responding", date: "2024-07-25" },
    { property: "Modern Apartment", status: "Pending", date: "2024-07-22" },
  ];

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <Box
      sx={{
        width: "100%",
        mx: "auto",
        my: "10px",
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#f0f2f5",
        fontFamily: "Cairo, sans-serif",
        direction: "rtl",
        py: 4,
        px: 2,
      }}
    >
      <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 2 }}>
        {/* Profile Section */}
        <Box sx={{ flex: 1, maxWidth: { md: "33%" } }}>
          <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent sx={{ display: "flex", flexDirection: "column", alignItems: "center", p: 3 }}>
              <Avatar
                src={user?.avatar?.url}
                alt={user?.firstName}
                sx={{ width: 120, height: 120, mb: 3, bgcolor: "primary.main", fontSize: 48 }}
              >
                {user?.firstName?.[0]}
              </Avatar>
              <Typography variant="h5" fontWeight="bold" sx={{ mb: 1 }}>
                {user?.firstName} {user?.lastName}
              </Typography>
              <Chip label={user?.userName} color="primary" sx={{ mb: 2 }} />
              <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
                {user?.email}
              </Typography>
              {user?.phone && (
                <Typography variant="body2" color="text.secondary">
                  {user.phone}
                </Typography>
              )}
              {/* Logout Button */}
              <Button
                variant="contained"
                color="error"
                sx={{ mt: 2, borderRadius: 2, width: "100%" }}
                onClick={handleLogout}
              >
                تسجيل الخروج
              </Button>
            </CardContent>
          </Card>
        </Box>

        {/* Dashboard Section */}
        <Box sx={{ flex: 2 }}>
          {/* Performance Stats */}
          <Card sx={{ mb: 3, borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                أدائك
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                {performanceStats.map((stat, index) => (
                  <Box
                    key={index}
                    sx={{
                      flex: "1 1 45%",
                      maxWidth: "22%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      p: 2,
                      backgroundColor: "#f8fafc",
                      borderRadius: 2,
                      minWidth: 120,
                    }}
                  >
                    {stat.icon}
                    <Typography variant="h5" fontWeight="bold" sx={{ mt: 1 }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.title}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card sx={{ mb: 3, borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                النشاط الحديث
              </Typography>
              {recentActivities.map((activity, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    mb: 2,
                    p: 1,
                    backgroundColor: activity.completed ? "#f0fdf4" : "#fff",
                    borderRadius: 1,
                  }}
                >
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: activity.completed ? "#dcfce7" : "#eff6ff",
                      borderRadius: "50%",
                      mr: 2,
                    }}
                  >
                    {activity.completed ? (
                      <CheckCircle color="success" fontSize="small" />
                    ) : (
                      <Pending color="primary" fontSize="small" />
                    )}
                  </Box>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="body1">
                      <strong>{activity.action}</strong> "{activity.property}"
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {activity.time}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>

          {/* Inquiries Table */}
          <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                الاستفسارات المرسلة
              </Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>العقار</TableCell>
                    <TableCell>الحالة</TableCell>
                    <TableCell>التاريخ</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {inquiries.map((inquiry, index) => (
                    <TableRow key={index}>
                      <TableCell>{inquiry.property}</TableCell>
                      <TableCell>
                        <Chip
                          label={inquiry.status}
                          color={inquiry.status === "Responding" ? "success" : "warning"}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{inquiry.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
