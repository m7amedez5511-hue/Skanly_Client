"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Box, Typography, Paper, CircularProgress, Chip, Divider } from "@mui/material";
import MortgageCalculator from "@/shared/components/MortgageCalculator";

interface Property {
  _id: string;
  title?: string;
  description?: string;
  images?: { url: string }[];
  location?: { city?: string; district?: string };
  price?: string | number;
  bedrooms?: number;
  bathrooms?: number;
  area?: number;
  owner?: { firstName?: string; lastName?: string; email?: string };
  category?: string;
  downPayment?: number;
  installmentPeriodInYears?: number;
}

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`/api/properties/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("لم يتم العثور على العقار");
        return res.json();
      })
      .then((data) => {
        setProperty(data.data as Property);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>;
  if (error) return <Typography color="error" sx={{ textAlign: 'center', mt: 8 }}>{error}</Typography>;
  if (!property) return <Typography sx={{ textAlign: 'center', mt: 8 }}>لم يتم العثور على العقار</Typography>;

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', p: { xs: 2, md: 4 }, mt: 4 }}>
      <Paper sx={{ p: { xs: 2, md: 4 }, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h4" sx={{ mb: 2, color: 'primary.main', fontWeight: 'bold' }}>{property.title || 'تفاصيل العقار'}</Typography>
        {property.images && property.images.length > 0 && (
          <img
            src={property.images[0].url}
            alt={property.title}
            style={{ width: "100%", maxHeight: 400, objectFit: "cover", borderRadius: 12, marginBottom: 24 }}
          />
        )}
        <Typography variant="body1" sx={{ mb: 2 }}>{property.description}</Typography>
        <Divider sx={{ my: 2 }} />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
          <Chip label={`الموقع: ${property.location?.city || ''} - ${property.location?.district || ''}`} color="info" />
          <Chip label={`السعر: ${property.price || 'غير محدد'}`} color="success" />
          {property.bedrooms && <Chip label={`غرف النوم: ${property.bedrooms}`} />}
          {property.bathrooms && <Chip label={`الحمامات: ${property.bathrooms}`} />}
          {property.area && <Chip label={`المساحة: ${property.area} م²`} />}
        </Box>
        <Divider sx={{ my: 2 }} />
        <Typography variant="subtitle1" sx={{ color: 'text.secondary', mb: 1 }}>معلومات المالك:</Typography>
        {property.owner && (
          <Typography variant="body2" sx={{ mb: 1 }}>
            {property.owner.firstName} {property.owner.lastName} - {property.owner.email}
          </Typography>
        )}
        <Typography variant="caption" sx={{ color: 'gray' }}>
          رقم العقار: {property._id}
        </Typography>
      </Paper>

      {property.category === 'sale' && property.price && ( // هتهندل السعر القسط الشهري  لو كان للبيع 
        <MortgageCalculator 
          price={Number(property.price)} 
          downPayment={property.downPayment}
          termInYears={property.installmentPeriodInYears}
        />
      )}
    </Box>
  );
} 