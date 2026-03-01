// Saknly Property Listing Page using React and MUI
"use client";
import React from "react";
import {
  Box,
  Typography,
  Paper,
  Divider,
  Button,
} from "@mui/material";
import { FiUpload, FiCheckCircle, FiHome } from "react-icons/fi";

export default function PropertyListingIntro() {
  return (
    <Box
      sx={{
        direction: "rtl",
        background: "linear-gradient(to bottom right, #ebf8ff, #f3e8ff)",
        py: 6,
        minHeight: "100vh",
      }}
    >
      <Box maxWidth="lg" mx="auto" px={2}>
        {/* Header Section */}
        <Box textAlign="center" mb={8}>
          <Typography variant="h3" fontWeight="bold" color="text.primary" gutterBottom>
            أضف عقارك مع <Box component="span" color="primary.main">Saknly</Box>
          </Typography>
          <Typography variant="h5" color="text.secondary" gutterBottom>
            بكل سهولة.. بضغطة زر واحدة!
          </Typography>
          <Box
            sx={{
              width: 80,
              height: 6,
              backgroundColor: "primary.main",
              mx: "auto",
              borderRadius: 3,
            }}
          />
        </Box>

        {/* Features Section */}
        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "repeat(3, 1fr)" }}
          gap={4}
          mb={8}
        >
          <FeatureCard
            icon={<FiUpload size={28} color="#2196f3" />}
            title="رفع سريع"
            description="أضف صور وبيانات عقارك في دقائق معدودة"
            borderColor="#2196f3"
          />
          <FeatureCard
            icon={<FiCheckCircle size={28} color="#4caf50" />}
            title="موافقة فورية"
            description="نظام موافقات سريع ومباشر"
            borderColor="#4caf50"
          />
          <FeatureCard
            icon={<FiHome size={28} color="#9c27b0" />}
            title="وصول فوري"
            description="يظهر عقارك للجميع فور الموافقة"
            borderColor="#9c27b0"
          />
        </Box>

        {/* Main Text Section */}
        <Paper elevation={3} sx={{ p: 4, mb: 6 }}>
          <Typography variant="body1" color="text.primary" mb={2}>
            في <Box component="span" color="primary.main" fontWeight="bold">Saknly</Box> تقدر تضيف كل اللي انت عاوزه... بكل سهولة ومع ضغطة زر!
          </Typography>
          <Paper
            variant="outlined"
            sx={{ backgroundColor: "#e3f2fd", p: 3, mt: 2 }}
          >
            <Typography variant="subtitle1" color="primary.dark" fontWeight="bold" mb={1}>
              نقاط مهمة:
            </Typography>
            <ul style={{ paddingRight: 20, marginTop: 10 }}>
              <li>رفع العقار لا يأخذ أكثر من 5 دقائق</li>
              <li>موافقة فورية خلال 24 ساعة</li>
              <li>واجهة سهلة الاستخدام باللغة العربية</li>
              <li>دعم فني متاح طوال الوقت</li>
            </ul>
          </Paper>
        </Paper>

        {/* CTA Section */}
        <Paper
          elevation={5}
          sx={{
            background: "linear-gradient(to right, #2196f3, #9c27b0)",
            color: "white",
            p: 5,
            textAlign: "center",
            borderRadius: 3,
          }}
        >
          <Typography variant="h5" fontWeight="bold" mb={2}>
            جربها الآن!
          </Typography>
          <Typography variant="body1" mb={3}>
            ابدأ رحلتك معنا اليوم واستمتع بأسهل تجربة لإدارة العقارات
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            sx={{ backgroundColor: "white", color: "#9c27b0", fontWeight: "bold" }}
          >
            ابدأ الآن ←
          </Button>
        </Paper>
      </Box>
    </Box>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  borderColor,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  borderColor: string;
}) {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        borderRight: `4px solid ${borderColor}`,
        borderRadius: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 1,
      }}
    >
      <Box>{icon}</Box>
      <Typography variant="h6" fontWeight="medium">
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>
    </Paper>
  );
}
