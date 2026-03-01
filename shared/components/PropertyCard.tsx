"use client";

import React, { useState } from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  IconButton,
  Button,
  Snackbar,
  Alert,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import BedIcon from "@mui/icons-material/Bed";
import BathtubIcon from "@mui/icons-material/Bathtub";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";

interface PropertyCardProps {
  images: string[];
  price: string;
  propertyType: string;
  beds: number;
  baths: number;
  sqft: string;
  description: string;
  location: string;
  downPayment: string;
  statusTag: string;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  images,
  price,
  propertyType,
  beds,
  baths,
  sqft,
  description,
  location,
  downPayment,
  statusTag,
}) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite((prev) => !prev);
    if (!isFavorite) setOpenSnackbar(true); // Show notification
  };

  const handleCloseSnackbar = () => setOpenSnackbar(false);

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open("https://wa.me/201024500274", "_blank");
  };

  const handleEmailClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open("https://mail.google.com/mail/?view=cm&fs=1&to=elsharkawiiomar@gmail.com", "_blank");
  };

  const handleCallClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open("tel:+201024500274", "_self");
  };

  const goToNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const goToPreviousImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const displayImage =
    images && images.length > 0 ? images[currentImageIndex] : "/images/placeholder.jpg";

  return (
    <>
      <Card
        sx={{
          width: "100%",
          maxWidth: 600,
          mx: "auto",
          mb: 4,
          borderRadius: 3,
          boxShadow: 3,
          display: "flex",
          flexDirection: "column", // الصورة فوق النص
          overflow: "hidden",
          cursor: "pointer", // تغيير شكل المؤشر
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: 6,
          },
        }}
      >
        {/* Image Section */}
        <Box sx={{ position: "relative" }}>
          <CardMedia
            component="img"
            src={displayImage}
            alt={description}
            sx={{
              width: "100%",
              height: 250,
              objectFit: "cover",
            }}
          />

          {/* Status Tag */}
          <Typography
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              backgroundColor: "#007bff",
              color: "#fff",
              borderRadius: 1,
              px: 2,
              py: 0.5,
              fontSize: "0.9rem",
              fontWeight: "bold",
              zIndex: 2,
            }}
          >
            {statusTag}
          </Typography>

          {/* Favorite Button */}
          <IconButton
            onClick={handleFavoriteClick}
            sx={{
              position: "absolute",
              top: 16,
              left: 16,
              bgcolor: "rgba(255,255,255,0.8)",
              "&:hover": { bgcolor: "rgba(255,255,255,1)" },
              zIndex: 2,
            }}
          >
            {isFavorite ? (
              <FavoriteIcon sx={{ color: "red" }} />
            ) : (
              <FavoriteBorderIcon sx={{ color: "text.secondary" }} />
            )}
          </IconButton>

          {/* Slider Navigation */}
          {images.length > 1 && (
            <>
              <IconButton
                onClick={goToPreviousImage}
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: 8,
                  transform: "translateY(-50%)",
                  bgcolor: "rgba(255,255,255,0.7)",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.9)" },
                  zIndex: 2,
                }}
              >
                <ArrowBackIosNewIcon fontSize="small" />
              </IconButton>
              <IconButton
                onClick={goToNextImage}
                sx={{
                  position: "absolute",
                  top: "50%",
                  right: 8,
                  transform: "translateY(-50%)",
                  bgcolor: "rgba(255,255,255,0.7)",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.9)" },
                  zIndex: 2,
                }}
              >
                <ArrowForwardIosIcon fontSize="small" />
              </IconButton>
            </>
          )}
        </Box>

        {/* Details Section */}
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ mb: 2 }}>
            <Typography variant="h4" fontWeight="bold">
              {price} <Typography component="span" fontSize="1rem">ج.م</Typography>
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mt: 1 }}>
              <Typography fontWeight="bold">{propertyType}</Typography>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <BedIcon sx={{ fontSize: 20, mr: 0.5 }} />
                <Typography fontSize="0.9rem">{beds} غرف</Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <BathtubIcon sx={{ fontSize: 20, mr: 0.5 }} />
                <Typography fontSize="0.9rem">{baths} حمامات</Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <SquareFootIcon sx={{ fontSize: 20, mr: 0.5 }} />
                <Typography fontSize="0.9rem">المساحة: {sqft} متر</Typography>
              </Box>
            </Box>

            <Typography sx={{ mt: 2 }}>{description}</Typography>

            <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
              <LocationOnIcon sx={{ fontSize: 18, mr: 0.5 }} />
              <Typography fontSize="0.95rem">{location}</Typography>
            </Box>

            <Box
              sx={{
                mt: 2,
                p: 1,
                borderRadius: 1,
                backgroundColor: "#e6f7ff",
                display: "inline-flex",
              }}
            >
              <Typography fontWeight="bold">مقدم: {downPayment} ج.م</Typography>
            </Box>
          </Box>

          {/* Contact Buttons */}
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", justifyContent: "center" }}>
            <Button
              variant="contained"
              startIcon={<EmailIcon  />}
              onClick={handleEmailClick}
              sx={{
                backgroundColor: "#E6F2F9",
                color: "#007bff",
                fontWeight: "bold",
                gap:1,
                px: 3,
                py: 1,
                borderRadius: 2,
                "&:hover": { backgroundColor: "#cce5ff" },
                
              }}
            >
              الإيميل
            </Button>
            <Button
              variant="contained"
              startIcon={<CallIcon  />}
              onClick={handleCallClick}
              sx={{
                backgroundColor: "#E6FAE6",
                color: "#28a745",
                fontWeight: "bold",
                gap:1,
                px: 3,
                py: 1,
                borderRadius: 2,
                "&:hover": { backgroundColor: "#d4edda" },
                
              }}
            >
              الإتصال
            </Button>
            <Button
              variant="contained"
              startIcon={<CallIcon  />}
              onClick={handleWhatsAppClick}
              sx={{
                backgroundColor: "#E6FAE6",
                color: "#28a745",
                fontWeight: "bold",
                gap:1,
                px: 3,
                py: 1,
                borderRadius: 2,
                "&:hover": { backgroundColor: "#d4edda" },
                
              }}
            >
            واتساب
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Snackbar for wishlist */}
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "left" }}
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
      >
        <Alert onClose={handleCloseSnackbar} severity="success" variant="filled" sx={{ width: "100%" }}>
          تم إضافة العقار إلى المفضلة!
        </Alert>
      </Snackbar>
    </>
  );
};

export default PropertyCard;
