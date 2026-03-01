"use client";

import { Box, Typography, Button, Container } from '@mui/material';
import Link from 'next/link';
import HeroSearchBar from './HeroSearchBar';

const HeroSection = () => {
    return (
        <Box
            sx={{
                height: { xs: '60vh', md: '70vh' },
                background: 'url("https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                textAlign: 'center',
                direction: 'rtl'
            }}
        >
            <Container maxWidth="md" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 2, pt: { xs: 4, md: 8 }, pb: { xs: 2, md: 4 } }}>
                <Typography
                    variant="h2"
                    component="h1"
                    sx={{
                        fontWeight: 700,
                        fontSize: { xs: '2rem', md: '2.8rem' },
                        color: '#fff',
                        letterSpacing: '0.5px',
                        mb: 1.5,
                        textAlign: 'center',
                        textShadow: '0 2px 8px rgba(0,0,0,0.10)',
                        lineHeight: 1.2,
                    }}
                >
                    منزلك الجديد في انتظارك
                </Typography>
                <Typography
                    variant="subtitle1"
                    sx={{
                        color: 'rgba(255,255,255,0.92)',
                        fontWeight: 400,
                        fontSize: { xs: '1rem', md: '1.2rem' },
                        mb: 3,
                        textAlign: 'center',
                        textShadow: '0 1px 4px rgba(0,0,0,0.10)',
                    }}
                >
                    ابحث عن أفضل الفلل والمنازل بسهولة مع سكنلي
                </Typography>
                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 0 }}>
                  <HeroSearchBar />
                </Box>
            </Container>
        </Box>
    );
};

export default HeroSection;
