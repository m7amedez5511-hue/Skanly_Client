"use client"; 

import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import Grid from '@mui/material/Grid';
import FilterSidebar from '@/shared/components/FilterSidebar';
import PropertyCard from '@/shared/components/PropertyCard';
import Head from 'next/head';


const mockProperties = [
  {
    id: 1,
    images: ['/images/H 1.jpg'],
    description: 'شقة مشمسة بوسط المدينة',
    location: 'منطقة وسط المدينة',
    price: '700,000 جنيهاً',
    beds: 2,
    baths: 2,
    sqft: '900',
    rating: 4.5,
    propertyType: 'شقة',
    downPayment: '70,000',
    statusTag: 'للبيع',
  },
  {
    id: 2,
    images: ['/images/H 2.jpeg'],
    description: 'فيلا فاخرة على البحيرة',
    location: 'بحيرة كريستال',
    price: '700,000 جنيهاً',
    beds: 4,
    baths: 3,
    sqft: '2,500',
    rating: 4.9,
    propertyType: 'فيلا',
    downPayment: '100,000',
    statusTag: 'للبيع',
  },
  {
    id: 3,
    images: ['/images/H 3.jpg'],
    description: 'تاون هاوس عائلي مريح',
    location: 'حي هادئ',
    price: '700,000 جنيهاً',
    beds: 3,
    baths: 2,
    sqft: '1,200',
    rating: 4.2,
    propertyType: 'تاون هاوس',
    downPayment: '60,000',
    statusTag: 'للإيجار',
  },
  {
    id: 4,
    images: ['/images/H 4.jpg'],
    description: 'لوفت حضري أنيق في منطقة الفنون',
    location: 'منطقة الفنون',
    price: '700,000 جنيهاً',
    beds: 1,
    baths: 1,
    sqft: '750',
    rating: 4.7,
    propertyType: 'لوفت',
    downPayment: '80,000',
    statusTag: 'للبيع',
  },
  {
    id: 5,
    images: ['/images/H 5.jpeg'],
    description: 'ملاذ ريفي هادئ وسط الطبيعة الخلابة',
    location: 'غابة وادي بانثر',
    price: '700,000 جنيهاً',
    beds: 3,
    baths: 2,
    sqft: '1,800',
    rating: 4.0,
    propertyType: 'ريفي',
    downPayment: '90,000',
    statusTag: 'للإيجار',
  },
  {
    id: 6,
    images: ['/images/H 6.jpeg'],
    description: 'شقة بنتهاوس فاخرة على المحيط بإطلالة بانورامية',
    location: 'خليج الفردوس',
    price: '700,000 جنيهاً',
    beds: 2,
    baths: 2,
    sqft: '1,500',
    rating: 4.8,
    propertyType: 'بنتهاوس',
    downPayment: '120,000',
    statusTag: 'للبيع',
  },
  {
    id: 7,
    images: ['/images/property7.jpg'],
    description: 'منزل عائلي حديث بتصميم عصري',
    location: 'ضاحية سوبيربان',
    price: '700,000 جنيهاً',
    beds: 4,
    baths: 3,
    sqft: '2,000',
    rating: 4.3,
    propertyType: 'منزل',
    downPayment: '110,000',
    statusTag: 'للبيع',
  },
  {
    id: 8,
    images: ['/images/property8.jpg'],
    description: 'بنتهاوس سكاي لاين فخم في قلب المدينة',
    location: 'قلب المدينة',
    price: '700,000 جنيهاً',
    beds: 3,
    baths: 3,
    sqft: '2,800',
    rating: 4.9,
    propertyType: 'بنتهاوس',
    downPayment: '150,000',
    statusTag: 'للبيع',
  },
  {
    id: 9,
    images: ['/images/property9.jpg'],
    description: 'وحدة استوديو فعالة ومثالية للطلاب',
    location: 'حي الطلاب',
    price: '700,000 جنيهاً',
    beds: 1,
    baths: 1,
    sqft: '500',
    rating: 3.9,
    propertyType: 'استوديو',
    downPayment: '50,000',
    statusTag: 'للإيجار',
  },
  {
    id: 10,
    images: ['/images/property10.jpg'],
    description: 'شقة تاريخية ساحرة بتفاصيل فريدة',
    location: 'المدينة القديمة',
    price: '700,000 جنيهاً',
    beds: 2,
    baths: 1,
    sqft: '850',
    rating: 4.6,
    propertyType: 'شقة',
    downPayment: '75,000',
    statusTag: 'للبيع',
  },
  {
    id: 11,
    images: ['/images/property11.jpg'],
    description: 'منزل ضواحي هادئ بعيداً عن صخب المدينة',
    location: 'ضواحي هادئة',
    price: '700,000 جنيهاً',
    beds: 3,
    baths: 2,
    sqft: '1,400',
    rating: 4.1,
    propertyType: 'منزل',
    downPayment: '85,000',
    statusTag: 'للإيجار',
  },
  {
    id: 12,
    images: ['/images/property12.jpg'],
    description: 'كابينة منعزلة على البحيرة لقضاء عطلة مميزة',
    location: 'شمال الغابة',
    price: '700,000 جنيهاً',
    beds: 2,
    baths: 1,
    sqft: '700',
    rating: 4.4,
    propertyType: 'كابينة',
    downPayment: '65,000',
    statusTag: 'للإيجار',
  },
];

const SearchPage: React.FC = () => {
  return (
    <>
      <Head>
        <title>البحث عن العقارات</title>
        <meta name="description" content="ابحث عن عقارك المثالي في مصر" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Box sx={{ display: 'flex', minHeight: '100vh', direction: 'rtl' }}>
        <FilterSidebar />
        <Box sx={{ flexGrow: 1, p: 3 }}>
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', textAlign: 'right' }}>
            تم العثور على {mockProperties.length} عقاراً
          </Typography>

          <Grid container spacing={3} justifyContent="center"> 
            {mockProperties.map((property) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={property.id} sx={{ display: 'flex', justifyContent: 'center' }}>
                <PropertyCard {...property} />
              </Grid>
            ))}
          </Grid>

          <Box sx={{ mt: 5, p: 3, border: '1px solid #e0e0e0', borderRadius: '8px', minHeight: '300px', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' }}>
            <Typography variant="h6" color="text.secondary">
              قسم الخريطة (placeholder)
              <br />
              {/* الخريطة */}
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default SearchPage;