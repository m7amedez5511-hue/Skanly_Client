"use client";
import React from "react";
import { Box, Typography, Container, Paper, Button, Divider } from "@mui/material";
import HomeWorkIcon from '@mui/icons-material/HomeWork';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';

export default function AboutPage() {
  return (
    <Box sx={{ background: "#f4f6f8", minHeight: "100vh", py: { xs: 4, md: 8 } }}>
      <Container maxWidth="md">
        {/* Hero Section */}
        <Paper elevation={3} sx={{ p: { xs: 3, md: 6 }, borderRadius: 4, mb: 6, textAlign: "center", background: "#fff", position: 'relative', overflow: 'hidden' }}>
          <img
            src="/images/skanly.jpeg"
            alt="Saknly Hero"
            style={{
              width: '100%',
              maxHeight: 220,
              objectFit: 'cover',
              borderRadius: '1.5rem',
              marginBottom: 24,
              boxShadow: '0 4px 24px 0 rgba(14, 165, 233, 0.08)'
            }}
          />
          <Typography variant="h3" sx={{ fontWeight: "bold", color: "#0284c7", mb: 2, fontFamily: 'Cairo, Tajawal, sans-serif' }}>
            من نحن
          </Typography>
          <Typography variant="h6" sx={{ color: "#555", mb: 1, fontWeight: 400 }}>
            سكنلي هي منصتك الذكية للبحث عن العقارات بسهولة وأمان في جميع أنحاء الوطن العربي.
          </Typography>
          <Typography sx={{ color: "#888", fontSize: "1.1rem" }}>
            نؤمن بأن العثور على المنزل المثالي يجب أن يكون تجربة سهلة، سريعة، وموثوقة للجميع.
          </Typography>
        </Paper>

        {/* Story / Timeline Section */}
        <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, borderRadius: 3, background: "#e3f2fd", mb: 6 }}>
          <Typography variant="h5" sx={{ color: "#0284c7", fontWeight: "bold", mb: 2, textAlign: "center" }}>
            قصتنا
          </Typography>
          <Divider sx={{ mb: 3, borderColor: '#0284c7', opacity: 0.2 }} />
          <Box sx={{ maxWidth: 700, mx: 'auto', color: '#444', fontSize: '1.1rem', textAlign: 'center' }}>
            بدأت رحلتنا في عام 2023 بهدف تبسيط عملية البحث عن العقارات وربط البائعين بالمشترين بطريقة ذكية وفعالة. مع مرور الوقت، تطورت منصتنا لتشمل أحدث التقنيات وتلبي احتياجات المستخدمين في جميع أنحاء الوطن العربي. نحن نؤمن أن كل شخص يستحق أن يجد منزله المثالي بسهولة وثقة.
          </Box>
        </Paper>

        {/* Mission & Vision */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4, mb: 6 }}>
          <Paper elevation={1} sx={{ flex: 1, p: { xs: 2, md: 4 }, borderRadius: 3, height: '100%', boxShadow: '0 2px 12px 0 rgba(2,132,199,0.07)', mb: { xs: 2, md: 0 } }}>
            <Typography variant="h5" sx={{ color: "#0284c7", fontWeight: "bold", mb: 1, fontSize: { xs: '1.2rem', md: '1.5rem' } }}>
              رسالتنا
            </Typography>
            <Typography sx={{ color: "#444", fontSize: { xs: '1rem', md: '1.1rem' } }}>
              توفير منصة موثوقة وسهلة الاستخدام تساعد المستخدمين على إيجاد وبيع وشراء العقارات بكل شفافية وراحة.
            </Typography>
          </Paper>
          <Paper elevation={1} sx={{ flex: 1, p: { xs: 2, md: 4 }, borderRadius: 3, height: '100%', boxShadow: '0 2px 12px 0 rgba(2,132,199,0.07)' }}>
            <Typography variant="h5" sx={{ color: "#0284c7", fontWeight: "bold", mb: 1, fontSize: { xs: '1.2rem', md: '1.5rem' } }}>
              رؤيتنا
            </Typography>
            <Typography sx={{ color: "#444", fontSize: { xs: '1rem', md: '1.1rem' } }}>
              أن نكون الخيار الأول في مجال العقارات الرقمية، ونبني مجتمعًا متكاملاً من البائعين والمشترين والوكلاء.
            </Typography>
          </Paper>
        </Box>

        {/* Values Section with Icons */}
        <Paper elevation={0} sx={{ p: { xs: 2, md: 5 }, borderRadius: 3, background: "#e3f2fd" }}>
          <Typography variant="h5" sx={{ color: "#0284c7", fontWeight: "bold", mb: 4, textAlign: "center", fontSize: { xs: '1.2rem', md: '1.5rem' } }}>
            قيمنا
          </Typography>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: { xs: 3, md: 4 },
              alignItems: 'stretch',
              justifyContent: 'center',
              direction: 'rtl',
            }}
          >
            {/* الشفافية */}
            <Box
              sx={{
                flex: 1,
                textAlign: 'center',
                background: '#fff',
                borderRadius: 3,
                p: { xs: 3, md: 4 },
                boxShadow: '0 2px 12px 0 rgba(2,132,199,0.07)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-8px) scale(1.03)',
                  boxShadow: '0 8px 24px rgba(2,132,199,0.12)',
                  background: '#e0f7fa',
                },
                mb: { xs: 2, md: 0 },
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <VerifiedUserIcon sx={{ fontSize: 56, color: '#1976d2', mb: 1 }} />
              <Typography variant="h6" sx={{ color: "#1976d2", fontWeight: "bold", mb: 1, fontSize: { xs: '1.1rem', md: '1.3rem' } }}>
                الشفافية
              </Typography>
              <Typography sx={{ color: "#444", fontSize: { xs: '1rem', md: '1.08rem' } }}>
                نلتزم بتقديم معلومات دقيقة وواضحة لجميع المستخدمين.
              </Typography>
            </Box>
            {/* الابتكار */}
            <Box
              sx={{
                flex: 1,
                textAlign: 'center',
                background: '#fff',
                borderRadius: 3,
                p: { xs: 3, md: 4 },
                boxShadow: '0 2px 12px 0 rgba(2,132,199,0.07)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-8px) scale(1.03)',
                  boxShadow: '0 8px 24px rgba(2,132,199,0.12)',
                  background: '#e0f7fa',
                },
                mb: { xs: 2, md: 0 },
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <EmojiObjectsIcon sx={{ fontSize: 56, color: '#1976d2', mb: 1 }} />
              <Typography variant="h6" sx={{ color: "#1976d2", fontWeight: "bold", mb: 1, fontSize: { xs: '1.1rem', md: '1.3rem' } }}>
                الابتكار
              </Typography>
              <Typography sx={{ color: "#444", fontSize: { xs: '1rem', md: '1.08rem' } }}>
                نستخدم أحدث التقنيات لتسهيل تجربة البحث والبيع والشراء.
              </Typography>
            </Box>
            {/* الثقة */}
            <Box
              sx={{
                flex: 1,
                textAlign: 'center',
                background: '#fff',
                borderRadius: 3,
                p: { xs: 3, md: 4 },
                boxShadow: '0 2px 12px 0 rgba(2,132,199,0.07)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-8px) scale(1.03)',
                  boxShadow: '0 8px 24px rgba(2,132,199,0.12)',
                  background: '#e0f7fa',
                },
                mb: { xs: 2, md: 0 },
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <HomeWorkIcon sx={{ fontSize: 56, color: '#1976d2', mb: 1 }} />
              <Typography variant="h6" sx={{ color: "#1976d2", fontWeight: "bold", mb: 1, fontSize: { xs: '1.1rem', md: '1.3rem' } }}>
                الثقة
              </Typography>
              <Typography sx={{ color: "#444", fontSize: { xs: '1rem', md: '1.08rem' } }}>
                نبني علاقات طويلة الأمد مع عملائنا من خلال المصداقية والالتزام.
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Call to Action */}
        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Typography variant="h5" sx={{ color: '#0284c7', fontWeight: 'bold', mb: 2 }}>
            هل لديك سؤال أو ترغب في التواصل معنا؟
          </Typography>
          <Button
            href="/contact"
            variant="contained"
            sx={{
              backgroundColor: "#0284c7",
              color: "#fff",
              borderRadius: "10px",
              px: 5,
              py: 1.7,
              fontWeight: "bold",
              fontSize: "1.1rem",
              boxShadow: "0 2px 8px 0 rgba(14,165,233,0.08)",
              textTransform: "none",
              mt: 2,
              transition: "background 0.2s",
              '&:hover': { backgroundColor: '#38bdf8' },
            }}
          >
            تواصل معنا
          </Button>
        </Box>
      </Container>
    </Box>
  );
} 