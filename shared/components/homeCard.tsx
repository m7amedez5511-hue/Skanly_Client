'use client';

import { FC } from 'react';
import {
    Card,
    CardMedia,
    CardContent,
    Typography,
    Box,
} from '@mui/material';
import { Bed, Bathtub } from '@mui/icons-material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import StraightenIcon from '@mui/icons-material/Straighten';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useWishlist } from '@/app/context/WishlistContext';

interface PropertyCardProps {
    property: {
        _id: string;
        title: string;
        price: number;
        location: {
            address: string;
            city: string;
            district?: string;
        };
        images: Array<{
            publicId: string;
            url: string;
            isMain?: boolean;
        }>;
        bedrooms: number;
        bathrooms: number;
        area: number;
        type: string;
        category: string;
    };
}

const PropertyCard: FC<PropertyCardProps> = ({ property }) => {
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

    const imageUrl = property.images && property.images.length > 0
        ? property.images.find(img => img.isMain)?.url || property.images[0].url
        : 'https://placehold.co/600x400/E0E0E0/FFFFFF?text=No+Image';

    const toggleWishlist = () => {
        if (isInWishlist(property._id)) {
            removeFromWishlist(property._id);
        } else {
            addToWishlist(property);
        }
    };

    return (
        <Card
            sx={{
                height: 320,
                minHeight: 320,
                maxHeight: 320,
                overflow: 'hidden',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow:
                        '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
                },
            }}
        >
            <Box sx={{ position: 'relative', width: '100%', flexShrink: 0 }}>
                <CardMedia
                    component="img"
                    image={imageUrl}
                    alt={property.title}
                    sx={{
                        height: 180,
                        width: '100%',
                        objectFit: 'cover',
                        borderRadius: '3px 3px 0 0',
                    }}
                />
                <button
                    aria-label="أضف إلى قائمة الأمنيات"
                    onClick={toggleWishlist}
                    className="focus:outline-none"
                    style={{
                        position: 'absolute',
                        top: 10,
                        right: 10,
                        background: 'rgba(255, 255, 255, 0.8)',
                        borderRadius: '50%',
                        padding: '5px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: 'none',
                        cursor: 'pointer',
                    }}
                >
                    {isInWishlist(property._id) ? (
                        <FavoriteIcon sx={{ color: '#de2b2b', fontSize: '1.7rem' }} />
                    ) : (
                        <FavoriteBorderIcon sx={{ color: '#888', fontSize: '1.7rem' }} />
                    )}
                </button>
            </Box>

            <CardContent
                sx={{
                    p: 2,
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    height: 140,
                    justifyContent: 'space-between',
                }}
            >
                <Box sx={{ mb: 1 }}>
                    <Typography
                        variant="h6"
                        component="h3"
                        sx={{
                            fontWeight: 600,
                            mb: 0.5,
                            fontSize: '1.1rem',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {property.title}
                    </Typography>
                    <Typography
                        variant="h5"
                        component="p"
                        sx={{
                            color: 'primary.main',
                            fontWeight: 600,
                            fontSize: '1.38rem',
                            mb: 0.5,
                        }}
                    >
                        {property.price} جنيه
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <LocationOnIcon sx={{ fontSize: 16, color: 'primary.main' }} />
                        <Typography
                            variant="body2"
                            sx={{
                                color: 'text.secondary',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {property.location.city}
                            {property.location.district && `, ${property.location.district}`}
                        </Typography>
                    </Box>
                </Box>

                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        pt: 1.5,
                        borderTop: '1px solid',
                        borderColor: 'grey.200',
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Bed sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {property.bedrooms}
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Bathtub sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {property.bathrooms}
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <StraightenIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {property.area} قدم²
                        </Typography>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
};

export default PropertyCard;
