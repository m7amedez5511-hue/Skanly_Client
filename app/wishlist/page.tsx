"use client";
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import { useWishlist } from "../context/WishlistContext";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, removeAllFromWishlist } = useWishlist();

  return (
    <Box
      sx={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f0f2f5",
        fontFamily: "Cairo, sans-serif",
        direction: "rtl",
        py: 6,
      }}
    >
      <Typography
        variant="h3"
        sx={{
          fontWeight: "bold",
          color: "#primary.main",
          mb: 4,
          textAlign: "center",
        }}
      >
        قائمة الأمنيات
      </Typography>
      {wishlist.length === 0 ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            color: "#888",
          }}
        >
          <FavoriteIcon sx={{ fontSize: 60, color: "primary.main", mb: 2 }} />
          <Typography variant="h6" sx={{ mb: 2, color: "#888" }}>
            لا توجد عناصر في قائمة الأمنيات بعد.
          </Typography>
          <Button
            href="/"
            variant="contained"
            sx={{
              backgroundColor: "#primary.main",
              color: "#fff",
              borderRadius: "8px",
              px: 4,
              py: 1.5,
              fontWeight: "bold",
              fontSize: "1rem",
              boxShadow: "none",
              textTransform: "none",
              mt: 2,
              "&:hover": { backgroundColor: "#1d8bf8" },
            }}
          >
            تصفح العقارات
          </Button>
        </Box>
      ) : (
        <Box sx={{ width: "100%", maxWidth: 700, mt: 4 }}>
          <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
            <Tooltip title="إزالة الكل">
              <IconButton
                onClick={removeAllFromWishlist}
                color="error"
                aria-label="إزالة الكل"
                size="large"
              >
                <DeleteSweepIcon fontSize="inherit" />
              </IconButton>
            </Tooltip>
          </Box>
          {wishlist.map(
            (property: { id: number; title: string; desc: string }) => (
              <Box
                key={property.id}
                sx={{
                  background: "#fff",
                  borderRadius: 3,
                  boxShadow: 1,
                  p: 3,
                  mb: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  border: "1px solid #e5e7eb",
                }}
              >
                <Box>
                  <Typography
                    variant="h6"
                    sx={{ color: "#primary.main", fontWeight: "bold" }}
                  >
                    {property.title}
                  </Typography>
                  <Typography sx={{ color: "#666", mt: 1 }}>
                    {property.desc}
                  </Typography>
                </Box>
                <Tooltip title="إزالة">
                  <IconButton
                    onClick={() => removeFromWishlist(property.id)}
                    color="error"
                    aria-label="إزالة"
                  >
                    <DeleteOutlineIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            )
          )}
        </Box>
      )}
    </Box>
  );
}
