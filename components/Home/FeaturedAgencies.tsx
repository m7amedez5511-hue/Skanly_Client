'use client';

import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Box, Typography, Button, useTheme } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { useRouter } from 'next/navigation';

type Agency = {
  _id: string;
  name: string;
  logo: {
    url: string;
  };
};

export default function FeaturedAgencies() {
  const theme = useTheme();
  const router = useRouter();
  const [agencies, setAgencies] = useState<Agency[]>([]);
  const [loading, setLoading] = useState(true);
  const hasFetched = useRef(false); // Track if we've already fetched

  const fetchFeaturedAgencies = async () => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) {
        console.error('Error: NEXT_PUBLIC_API_URL is not defined.');
        setLoading(false);
        return;
      }
      
      const res = await axios.get(`${apiUrl}/agencies/featured`); // Corrected URL path
      setAgencies(res.data.data); 
    } catch (error) {
      console.error('فشل في تحميل الوكالات:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Only fetch if we haven't fetched before
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchFeaturedAgencies();
    }
  }, []);

  const handleContactClick = () => {
    router.push('/contact');
  };

  if (loading) {
    return <Typography>جاري تحميل الوكالات...</Typography>;
  }

  if (agencies.length === 0) {
    return (
      <Box sx={{ bgcolor: '#f7f7f7', py: 5, px: { xs: 1, md: 4 }, borderRadius: 4, my: 6, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">
          لا توجد وكالات مميزة متاحة حاليًا.
        </Typography>
        <Button
          variant="contained"
          color="error"
          size="large"
          onClick={handleContactClick}
          sx={{ fontWeight: 'bold', fontSize: '1.1rem', borderRadius: 2, px: 5, py: 1.5, mt: 3 }}
        >
          تواصل معنا
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: '#f7f7f7', py: 5, px: { xs: 1, md: 4 }, borderRadius: 4, my: 6 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', mb: 2 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 0.5, color: 'text.primary' }}>
            اكتشف الوكالات المميزة
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            أفضل الوكالات العقارية الموثوقة في مصر والعالم العربي
          </Typography>
        </Box>
      </Box>

      {/* سلايدر الوكالات */}
      <Box sx={{ position: 'relative' }}>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
          pagination={{
            clickable: true,
            el: '.swiper-pagination',
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop={true}
          spaceBetween={24}
          slidesPerView={4}
          breakpoints={{
            0: { slidesPerView: 1.2, spaceBetween: 16 },
            600: { slidesPerView: 2.2, spaceBetween: 20 },
            900: { slidesPerView: 3.2, spaceBetween: 24 },
            1200: { slidesPerView: 4, spaceBetween: 24 },
          }}
          style={{
            paddingBottom: 50,
            paddingTop: 20,
          }}
        >
          {agencies.map((agency) => (
            <SwiperSlide key={agency._id}>
              <Box
                sx={{
                  bgcolor: '#fff',
                  borderRadius: 3,
                  boxShadow: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  minHeight: 200,
                  height: 200,
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    boxShadow: 4,
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                {/* Image Section - takes roughly half the card height */}
                <Box
                  sx={{
                    width: '100%',
                    height: '50%', // Image takes 50% of the card height
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    borderRadius: '3px 3px 0 0',
                    background: '#f0f0f0', // Light background for image area
                  }}
                >
                  <Box
                    component="img"
                    src={agency.logo.url}
                    alt={agency.name}
                    sx={{
                      width: '90%', // Reduced width slightly to ensure padding effect
                      height: '90%', // Reduced height slightly to ensure padding effect
                      objectFit: 'contain', // Changed back to 'contain' to show full logo
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.05)',
                      },
                    }}
                  />
                </Box>
                
                {/* Content Section - takes the remaining height */}
                <Box
                  sx={{
                    p: 2.5, // Increased padding for the content section for more internal space
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexGrow: 1,
                  }}
                >
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 700,
                      color: 'text.primary',
                      textAlign: 'center',
                      fontSize: '1.18rem',
                      px: 1,
                      width: '100%',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {agency.name}
                  </Typography>
                </Box>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* أزرار التنقل */}
        <Box className="swiper-button-prev" sx={navBtnStyle('left')} />
        <Box className="swiper-button-next" sx={navBtnStyle('right')} />
      </Box>

      {/* زر تواصل معنا */}
      <Box sx={{ mt: 4, textAlign: { xs: 'center', md: 'right' } }}>
        <Typography variant="body1" sx={{ mb: 1, fontWeight: 500 }}>
          هل تريد أن تصبح وكالتك من ضمن الوكالات المميزة؟
        </Typography>
        <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
          انضم الآن إلى شبكة سكنلي وكن جزءًا من أكبر تجمع للوسطاء العقاريين في مصر والعالم العربي.
        </Typography>
        <Button
          variant="contained"
          color="error"
          size="large"
          onClick={handleContactClick}
          sx={{ fontWeight: 'bold', fontSize: '1.1rem', borderRadius: 2, px: 5, py: 1.5 }}
        >
          تواصل معنا
        </Button>
      </Box>
    </Box>
  );
}

// ستايل زرار السهم
const navBtnStyle = (side: 'left' | 'right') => ({
  position: 'absolute',
  top: '50%',
  [side]: 10,
  transform: 'translateY(-50%)',
  zIndex: 10,
  width: 40,
  height: 40,
  borderRadius: '50%',
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 1)',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
  },
  '&::after': {
    fontSize: '16px',
    color: '#333',
  },
});
