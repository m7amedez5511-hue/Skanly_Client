'use client';

import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Avatar,
} from '@mui/material';

const testimonials = [
    {
        id: 1,
        name: 'سارة محمد',
        role: 'مشتري عقار',
        image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
        text: 'سكنلي سهلت علينا نلاقي بيت أحلامنا بمنتهى السهولة! أدوات البحث كانت واضحة جدًا، والوسطاء كانوا متعاونين جدًا طول الوقت.',
    },
    {
        id: 2,
        name: 'جون داوود',
        role: 'مستثمر عقاري',
        image: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=400',
        text: 'بيعتي للعقار على سكنلي كانت سلسة وسريعة. التسويق بتاعهم وصل للمشترين الصح، وخدت عرض ممتاز في وقت قياسي.',
    },
    {
        id: 3,
        name: 'أميرة رضا',
        role: 'مؤجر',
        image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400',
        text: 'بجد بنصح أي حد عايز يأجر إنه يستخدم سكنلي. الإعلانات دقيقة، والتواصل مع أصحاب العقارات كان ممتاز.',
    },
];


const Testimonials = () => {
    return (
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'grey.50' }}>
            <Container maxWidth="lg">
                <Typography
                    variant="h2"
                    component="h2"
                    textAlign="center"
                    sx={{
                        mb: 8,
                        color: 'text.primary',
                        fontSize: { xs: '2rem', md: '2.5rem' },
                        fontWeight: 600,
                    }}
                >
                    ماذا يقول عملاؤنا
                </Typography>

                <Grid container spacing={4}>
                    {testimonials.map((testimonial) => (
                        <Grid size={{ xs: 12, md: 4 }} key={testimonial.id}>
                            <Card
                                sx={{
                                    height: '100%',
                                    p: 3,
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: '0 12px 24px -4px rgb(0 0 0 / 0.1)',
                                    },
                                }}
                            >
                                <CardContent sx={{ p: 0 }}>
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            mb: 3,
                                            fontStyle: 'italic',
                                            lineHeight: 1.7,
                                            color: 'text.secondary',
                                        }}
                                    >
                                        "{testimonial.text}"
                                    </Typography>

                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                        <Avatar
                                            src={testimonial.image}
                                            alt={testimonial.name}
                                            sx={{ width: 48, height: 48 }}
                                        />
                                        <Box>
                                            <Typography
                                                variant="subtitle1"
                                                sx={{ fontWeight: 600, color: 'text.primary',fontSize:"1.1rem" }}
                                            >
                                                {testimonial.name}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                sx={{ color: 'text.secondary',fontSize:"0.9rem" }}
                                            >
                                                {testimonial.role}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Testimonials;