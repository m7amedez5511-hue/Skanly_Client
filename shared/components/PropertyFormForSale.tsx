"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Button,
  Typography,
  Chip,
  OutlinedInput,
  SelectChangeEvent,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { usePathname } from "next/navigation";
// import { date } from "yup"; // Not used in this context, can be removed if not used elsewhere

const extras = [
  "تكييف", "مصعد", "شرفة", "موقف سيارات", "مسموح بالحيوانات الأليفة",
  "مطبخ", "مفروشة جزئياً", "أمن", "نظام كهرباء ذكي"
];

const cities = ["شبين الكوم", "منوف", "تلا", "اشمون"];

const titles: Record<string, string> = {
  "/uploadProperty/propertyForSale": "إضافة شقة للبيع",
  "/uploadProperty/propertyForRent": "إضافة شقة للإيجار",
  "/uploadProperty/villasForSale": "إضافة فيلا للبيع",
  "/uploadProperty/villasForRent": "إضافة فيلا للإيجار",
  "/uploadProperty/commercialPropertyForSale": "إضافة عقار تجاري للبيع",
  "/uploadProperty/commercialPropertyForRent": "إضافة عقار تجاري للإيجار",
  "/uploadProperty": "إضافة وحدة جديدة",
};

export default function PropertyForm() {
  const pathname = usePathname();
  const pageTitle = titles[pathname] || "إضافة عقار";

  const [formData, setFormData] = useState({
    type: "",
    ownership: "",
    area: "",
    bedrooms: "",
    bathrooms: "",
    furnished: "لا",
    selectedExtras: [] as string[],
    title: "",
    description: "",
    location: "",
    paymentMethod: "",
    price: "",
    name: "",
    phone: "",
    contactMethod: [] as string[],
    insurance: "",
    downPayment: "",
    negotiable: false,
    floor: "",
    images: [] as File[],
    expDate: "",
    handCondtion:"",
  });

  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Centralized validation logic for a single field
  const validateField = (name: string, value: string | boolean | string[]) => {
    let errorMessage = '';

    if (typeof value === 'string') {
      switch (name) {
        case 'area':
        case 'bedrooms':
        case 'bathrooms':
        case 'floor':
        case 'price':
        case 'insurance':
        case 'downPayment':
          if (value === '') {
            errorMessage = `هذا الحقل مطلوب`; // You can customize this
          } else if (isNaN(Number(value))) {
            errorMessage = "يجب أن يكون رقمًا";
          }
          break;
        case 'phone':
          if (value === '') {
            errorMessage = "رقم الهاتف مطلوب";
          } else if (isNaN(Number(value))) {
            errorMessage = "رقم الهاتف يجب أن يكون رقمًا";
          }
          // You can add more specific phone number validation here (e.g., regex for format)
          break;
        // Add other string field validations here if needed (e.g., min/max length for title/description)
      }
    }
    // You can add validation for other types (boolean, arrays) here if necessary
    // For example, if contactMethod is required to have at least one selection:
    // if (name === 'contactMethod' && Array.isArray(value) && value.length === 0) {
    //   errorMessage = "يجب اختيار طريقة تواصل واحدة على الأقل";
    // }

    setErrors(prev => ({
      ...prev,
      [name]: errorMessage,
    }));
    return errorMessage === ''; // Return true if valid, false if error
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;

    setFormData(prev => ({
      ...prev,
      [name]: newValue,
    }));

    // Real-time validation for the changed field
    validateField(name, newValue);
  };

  const handleSelectChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // For select fields, you might still want to call validateField if they
    // have 'required' like behavior or other constraints.
    // For example, if 'type' is required:
    // validateField(name, value);
  };

  const handleExtrasChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      selectedExtras: typeof value === 'string' ? value.split(',') : value,
    }));
  };

  const handleContactMethodChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      contactMethod: typeof value === 'string' ? value.split(',') : value,
    }));
    // If contact method is required to have at least one selection:
    // validateField('contactMethod', typeof value === 'string' ? value.split(',') : value);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files);
      
      // Validation for max images
      const currentCount = formData.images.length + files.length;
      if (currentCount > 20) {
        alert("الحد الأقصى لعدد الصور هو 20");
        return;
      }
      
      const newImages = [...formData.images, ...files];
      setFormData(prev => ({
        ...prev,
        images: newImages,
      }));

      const urls = newImages.map(file => URL.createObjectURL(file));
      setPreviewUrls(urls);
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...formData.images];
    newImages.splice(index, 1);
    
    const newPreviewUrls = [...previewUrls];
    URL.revokeObjectURL(newPreviewUrls[index]);
    newPreviewUrls.splice(index, 1);
    
    setFormData(prev => ({
      ...prev,
      images: newImages,
    }));
    
    setPreviewUrls(newPreviewUrls);
  };

  // Function to validate all fields on submit
  const validateFormOnSubmit = () => {
    let overallIsValid = true;
    const fieldsToValidate = [
      'area', 'bedrooms', 'bathrooms', 'floor', 'price',
      'insurance', 'downPayment', 'phone'
    ]; // Add other fields if they need validation on submit regardless of real-time

    for (const fieldName of fieldsToValidate) {
      // Ensure we cast the value to the expected type for validateField
      const value = formData[fieldName as keyof typeof formData];
      const isValidField = validateField(fieldName, value as string); // Cast to string as all these are text inputs
      if (!isValidField) {
        overallIsValid = false;
      }
    }
    return overallIsValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate all fields again on submit to catch any missed or initial errors
    if (validateFormOnSubmit()) {
      console.log("Form data submitted:", formData);
      // Proceed with form submission (e.g., API call)
    } else {
      console.log("Form has errors. Please correct them.");
    }
  };

  // Cleanup for preview URLs
  useEffect(() => {
    return () => {
      previewUrls.forEach(url => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        background: "#fff",
        p: { xs: 2, md: 6 },
        borderRadius: "24px",
        boxShadow: "0 8px 32px 0 rgba(113, 154, 201, 0.18)",
        maxWidth: "800px",
        mx: "auto",
        mt: 5,
        border: "2px solid #719AC9",
        animation: "fadeInUp 0.8s cubic-bezier(.39,.575,.565,1) both",
        gap: 4,
        display: "flex",
        flexDirection: "column",
        "@keyframes fadeInUp": {
          "0%": { opacity: 0, transform: "translateY(40px)" },
          "100%": { opacity: 1, transform: "translateY(0)" }
        }
      }}
    >
      <Typography
        variant="h5"
        fontWeight="bold"
        gutterBottom
        sx={{
          color: "#719AC9",
          letterSpacing: "1px",
          textAlign: "center",
          mb: 2,
          textShadow: "0 2px 8px #dbeafe"
        }}
      >
        {pageTitle}
      </Typography>

      {/* النوع والملكية */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
        <FormControl fullWidth >
          <InputLabel sx={{ color: "#719AC9" }}>النوع</InputLabel>
          <Select
            name="type"
            value={formData.type}
            onChange={handleSelectChange}
            label="النوع"
            sx={{
              color: "#1e293b",
              '& .MuiSelect-icon': { color: "#719AC9" }
            }}
          >
            <MenuItem value="فيلا">فيلا</MenuItem>
            <MenuItem value="دوبلكس">دوبلكس</MenuItem>
            <MenuItem value="شاليه">شاليه</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth >
          <InputLabel sx={{ color: "#719AC9" }}>ملكية</InputLabel>
          <Select
            name="ownership"
            value={formData.ownership}
            onChange={handleSelectChange}
            label="ملكية"
            sx={{
              color: "#1e293b",
              '& .MuiSelect-icon': { color: "#719AC9" }
            }}
          >
            <MenuItem value="تمليك">تمليك</MenuItem>
            <MenuItem value="إيجار">إيجار</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* المساحة والغرف */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
        <TextField
          label="المساحة (م²)"
          name="area"
          value={formData.area}
          onChange={handleInputChange}
          fullWidth
          error={!!errors.area}
          helperText={errors.area}
        />

        <TextField
          label="غرف نوم"
          name="bedrooms"
          value={formData.bedrooms}
          onChange={handleInputChange}
          fullWidth
          error={!!errors.bedrooms}
          helperText={errors.bedrooms}
        />

        <TextField
          label="حمامات"
          name="bathrooms"
          value={formData.bathrooms}
          onChange={handleInputChange}
          fullWidth
          error={!!errors.bathrooms}
          helperText={errors.bathrooms}
        />
      </Box>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
        <FormControl fullWidth >
        <InputLabel sx={{ color: "#719AC9" }}>مفروش</InputLabel>
        <Select
          name="furnished"
          value={formData.furnished}
          onChange={handleSelectChange}
          label="مفروش"
          sx={{
            color: "#1e293b",
            '& .MuiSelect-icon': { color: "#719AC9" }
          }}
        >
          <MenuItem value="نعم">نعم</MenuItem>
          <MenuItem value="لا">لا</MenuItem>
        </Select>
      </FormControl>

      {/* حالة العقار */}
      <FormControl fullWidth >
        <InputLabel sx={{ color: "#719AC9" }}>حالة العقار</InputLabel>
        <Select
          name="handCondtion" // Corrected name for property status
          value={formData.handCondtion} // Use handCondtion from state
          onChange={handleSelectChange}
          label="حالة العقار"
          sx={{
            color: "#1e293b",
            '& .MuiSelect-icon': { color: "#719AC9" }
          }}
        >
          <MenuItem value="جاهز">جاهز</MenuItem>
          <MenuItem value="قيد الاٍنشاء">قيد الاٍنشاء</MenuItem>
        </Select>
      </FormControl>

      {/* الطابق */}
      <TextField
        label="الطابق"
        name="floor"
        value={formData.floor}
        onChange={handleInputChange}
        fullWidth
        error={!!errors.floor}
        helperText={errors.floor}
      />

        </Box>

      {/* تاريخ التسليم */}
      <TextField
        label="تاريخ التسليم"
        name="expDate"
        value={formData.expDate}
        onChange={handleInputChange}
        fullWidth
      />
      

      {/* الكماليات */}
      <FormControl fullWidth>
        <InputLabel sx={{ color: "#719AC9" }}>الكماليات</InputLabel>
        <Select
          multiple
          name="selectedExtras"
          value={formData.selectedExtras}
          onChange={handleExtrasChange}
          input={<OutlinedInput label="الكماليات" />}
          renderValue={(selected) => (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {(selected as string[]).map((value) => (
                <Chip
                  key={value}
                  label={value}
                />
              ))}
            </Box>
          )}
        >
          {extras.map((name) => (
            <MenuItem key={name} value={name}>
              {name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* اسم الإعلان */}
      <TextField
        label="اسم الإعلان"
        name="title"
        value={formData.title}
        onChange={handleInputChange}
        fullWidth
      />

      {/* الوصف */}
      <TextField
        label="الوصف"
        name="description"
        value={formData.description}
        onChange={handleInputChange}
        multiline
        rows={4}
        fullWidth
      />

      {/* الموقع */}
      <FormControl fullWidth >
        <InputLabel sx={{ color: "#719AC9" }}>الموقع</InputLabel>
        <Select
          name="location"
          value={formData.location}
          onChange={handleSelectChange}
          label="الموقع"
          sx={{
            color: "#1e293b",
            '& .MuiSelect-icon': { color: "#719AC9" }
          }}
        >
          {cities.map(city => (
            <MenuItem key={city} value={city}>{city}</MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* طريقة الدفع والسعر */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
        <FormControl fullWidth >
          <InputLabel sx={{ color: "#719AC9" }}>طريقة الدفع</InputLabel>
          <Select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleSelectChange}
            label="طريقة الدفع"
            sx={{
              color: "#1e293b",
              '& .MuiSelect-icon': { color: "#719AC9" }
            }}
          >
            <MenuItem value="كاش">كاش</MenuItem>
            <MenuItem value="تقسيط">تقسيط</MenuItem>
            <MenuItem value="كاش أو تقسيط">كاش أو تقسيط</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label="السعر"
          name="price"
          value={formData.price}
          onChange={handleInputChange}
          fullWidth
          error={!!errors.price}
          helperText={errors.price}
        />
      </Box>

      {/* التأمين والمقدم */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
        <TextField
          label="التأمين"
          name="insurance"
          value={formData.insurance}
          onChange={handleInputChange}
          fullWidth
          error={!!errors.insurance}
          helperText={errors.insurance}
        />

        <TextField
          label="المقدم"
          name="downPayment"
          value={formData.downPayment}
          onChange={handleInputChange}
          fullWidth
          error={!!errors.downPayment}
          helperText={errors.downPayment}
        />
      </Box>

      {/* قابل للتفاوض */}
      <Box>
        <FormControlLabel
          control={
            <Checkbox
              name="negotiable"
              checked={formData.negotiable}
              onChange={handleInputChange}
              sx={{
                color: "#719AC9",
                '&.Mui-checked': { color: "#719AC9" }
              }}
            />
          }
          label="قابل للتفاوض"
        />
      </Box>

      {/* طريقة التواصل */}
      <FormControl fullWidth>
        <InputLabel sx={{ color: "#719AC9" }}>طريقة التواصل</InputLabel>
        <Select
          multiple
          name="contactMethod"
          value={formData.contactMethod}
          onChange={handleContactMethodChange}
          input={<OutlinedInput label="طريقة التواصل" />}
          renderValue={(selected) => (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {(selected as string[]).map((value) => (
                <Chip
                  key={value}
                  label={value}
                />
              ))}
            </Box>
          )}
        >
          <MenuItem value="واتساب">واتساب</MenuItem>
          <MenuItem value="رقم الموبايل">رقم الموبايل</MenuItem>
        </Select>
      </FormControl>

      {/* الاسم ورقم الهاتف */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
        <TextField
          label="الاسم"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          fullWidth
        />

        <TextField
          label="رقم الهاتف المحمول"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          fullWidth
          error={!!errors.phone}
          helperText={errors.phone}
        />
      </Box>

      {/* تحميل الصور */}
      <FormControl fullWidth>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: 'none' }}
          ref={fileInputRef}
        />
        <Button
          variant="outlined"
          onClick={() => fileInputRef.current?.click()}
          fullWidth
          sx={{
            color: "#719AC9",
            borderColor: "#719AC9",
            '&:hover': {
              borderColor: "#5a7cab"
            }
          }}
        >
          تحميل الصور (5-20 صورة)
        </Button>
        
        {/* عرض الصور المختارة */}
        {previewUrls.length > 0 && (
          <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            {previewUrls.map((url, index) => (
              <Box 
                key={index} 
                sx={{ 
                  position: 'relative', 
                  width: 200, 
                  height: 150,
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  overflow: 'hidden'
                }}
              >
                <img
                  src={url}
                  alt={`معاينة ${index + 1}`}
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover' 
                  }}
                />
                <IconButton
                  onClick={() => removeImage(index)}
                  sx={{ 
                    position: 'absolute', 
                    top: 4, 
                    right: 4,
                    backgroundColor: 'rgba(255,255,255,0.7)',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.9)'
                    }
                  }}
                >
                  <DeleteIcon sx={{ color: 'red', fontSize: 20 }} />
                </IconButton>
              </Box>
            ))}
          </Box>
        )}
        
        <Typography variant="body2" sx={{ mt: 1, color: '#666' }}>
          {formData.images.length} / 20 صورة مختارة
        </Typography>
      </FormControl>

      <Button
        variant="contained"
        size="large"
        fullWidth
        type="submit"
        sx={{
          backgroundColor: "#719AC9",
          '&:hover': {
            backgroundColor: "#5a7cab"
          }
        }}
      >
        حفظ الوحدة
      </Button>
    </Box>
  );
}