'use client';

import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
} from '@mui/material';
import Link from 'next/link';

const ListProperty = () => {
    return (
        <Box sx={{ py: { xs: 8, md: 12 } }}>
            <Container maxWidth="lg">
                <Grid container spacing={6} alignItems="center">
                    <Grid size={{ xs: 12, md: 5 }} >
                        <Box
                            sx={{
                                height: { xs: '30vh', md: '40vh' },
                                background: 'linear-gradient(rgba(59, 130, 246, 0.2), rgba(59, 130, 246, 0.2)), url("./images/skanly.jpeg")',
                                width: '100%',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: 3,
                                boxShadow: '0 12px 24px -4px rgb(0 0 0 / 0.1)',
                            }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }} >
                        <Typography
                            variant="h2"
                            component="h2"
                            sx={{
                                mb: 3,
                                fontSize: { xs: '1.9rem', md: '2.4rem' },
                                fontWeight: 600,
                                color: 'text.primary',
                            }}
                        >
                            اعرض عقارك على سكنلي
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{
                                mb: 4,
                                fontSize: '1.125rem',
                                lineHeight: 1.7,
                                color: 'text.secondary',
                            }}
                        >
                            أوصل لأكبر عدد من الناس وبِيع أسرع بمساعدة خبراءنا ومنصتنا المبتكر.
                        </Typography>
                        <Link href='/uploadProperty'>
                            <Button
                                variant="contained"
                                size="large"
                                sx={{
                                    px: 4,
                                    py: 2,
                                    fontSize: '1.1rem',
                                    fontWeight: 600,
                                    bgcolor: 'primary.main',
                                    '&:hover': {
                                        bgcolor: 'primary.dark',
                                        transform: 'translateY(-2px)',
                                    },
                                    transition: 'all 0.3s ease',
                                }}
                            >
                                أعرض عقارك دلوقتي !
                            </Button>
                        </Link>
                    </Grid>

                </Grid>
            </Container>
        </Box>
    );
};

export default ListProperty;