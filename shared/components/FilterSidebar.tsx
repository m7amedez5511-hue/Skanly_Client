"use client";

import React from 'react';
import {
  Box,
  Typography,
  Slider,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  FormGroup,
  Button,
  Divider,
  TextField,
  InputAdornment,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

interface FilterSidebarProps {

}

const marks = [
  { value: 500000, label: '500K' },
  { value: 20000000, label: '20M' },
];

const unitAreaMarks = [
  { value: 50, label: '50' },
  { value: 400, label: '400' },
];

const FilterSidebar: React.FC<FilterSidebarProps> = () => {
  const [priceRange, setPriceRange] = React.useState<number[]>([500000, 20000000]);
  const [selectedAreas, setSelectedAreas] = React.useState<string[]>([]);
  const [selectedPropertyTypes, setSelectedPropertyTypes] = React.useState<string[]>([]);
  const [selectedBedrooms, setSelectedBedrooms] = React.useState<number | null>(null);
  const [selectedBathrooms, setSelectedBathrooms] = React.useState<number | null>(null);
  const [unitAreaRange, setUnitAreaRange] = React.useState<number[]>([50, 400]);
  const [selectedAmenities, setSelectedAmenities] = React.useState<string[]>([]);
  const [selectedFinishingType, setSelectedFinishingType] = React.useState<string | null>(null);

  const [downPayment, setDownPayment] = React.useState<string>('');
  const [monthlyInstallment, setMonthlyInstallment] = React.useState<string>('');
 
  const [selectedInstallmentYears, setSelectedInstallmentYears] = React.useState<number | null>(null);


  const handlePriceChange = (event: Event, newValue: number | number[]) => {
    setPriceRange(newValue as number[]);
  };

  const handleMinPriceChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value);
    setPriceRange([value, priceRange[1]]);
  };

  const handleMaxPriceChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value);
    setPriceRange([priceRange[0], value]);
  };

  const handleAreaChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.name;
    setSelectedAreas(prev =>
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  };

  const handlePropertyTypeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.name;
    setSelectedPropertyTypes(prev =>
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  };

  const handleBedroomChange = (beds: number) => {
    setSelectedBedrooms(prev => (prev === beds ? null : beds));
  };

  const handleBathroomChange = (baths: number) => {
    setSelectedBathrooms(prev => (prev === baths ? null : baths));
  };

  const handleUnitAreaChange = (event: Event, newValue: number | number[]) => {
    setUnitAreaRange(newValue as number[]);
  };

  const handleMinUnitAreaChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value);
    setUnitAreaRange([value, unitAreaRange[1]]);
  };

  const handleMaxUnitAreaChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value);
    setUnitAreaRange([unitAreaRange[0], value]);
  };

  const handleAmenityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.name;
    setSelectedAmenities(prev =>
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  };

  const handleFinishingTypeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedFinishingType(event.target.value);
  };


  const handleDownPaymentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDownPayment(event.target.value);
  };

  const handleMonthlyInstallmentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMonthlyInstallment(event.target.value);
  };


  const handleInstallmentYearsChange = (years: number) => {
    setSelectedInstallmentYears(prev => (prev === years ? null : years));
  };


  const handleClearAll = () => {
    setPriceRange([500000, 20000000]);
    setSelectedAreas([]);
    setSelectedPropertyTypes([]);
    setSelectedBedrooms(null);
    setSelectedBathrooms(null);
    setUnitAreaRange([50, 400]);
    setSelectedAmenities([]);
    setSelectedFinishingType(null);
    setDownPayment(''); 
    setMonthlyInstallment(''); 
    setSelectedInstallmentYears(null); 
  };

  const handleClearPaymentPlan = () => {
    setDownPayment('');
    setMonthlyInstallment('');
  };

  const handleClearInstallmentYears = () => {
    setSelectedInstallmentYears(null);
  };

 
  const handleClearAreas = () => {
    setSelectedAreas([]);
  };

  const handleClearBedrooms = () => {
    setSelectedBedrooms(null);
  };

  const handleClearBathrooms = () => {
    setSelectedBathrooms(null);
  };

  const handleClearPropertyTypes = () => {
    setSelectedPropertyTypes([]);
  };

  const handleClearAmenities = () => {
    setSelectedAmenities([]);
  };


  const areas = ['شبين الكوم', 'بركة السبع', 'مدينة السادات', 'الشهداء', 'قويسنا', 'منوف', 'سرس الليان', 'أشمون', ' الباجور', 'تلا'];
  const propertyTypes = ['شقة', 'فيلا', 'استوديو', 'دوبلكس', 'روف', 'محل تجاري', 'عيادة'];
  const bedroomOptions = [1, 2, 3, 4];
  const bathroomOptions = [1, 2, 3, 4];
  const amenities = ['صالة ألعاب رياضية', 'مسبح', 'مواقف سيارات', 'شرفة', 'حديقة', 'أمن 24/7', 'منطقة أطفال'];
  const finishingTypes = [
    { label: 'بدون تشطيب', value: 'no_finishing' },
    { label: 'نصف تشطيب', value: 'half_finishing' },
    { label: 'تشطيب كامل', value: 'full_finishing' },
    { label: 'مفروش', value: 'furnished' },

  ];
  const installmentYearsOptions = [1, 2, 3, 4, 5, 6]; 

  return (
    <Box
      sx={{
        width: 350,
        p: 3,
        borderLeft: '1px solid #e0e0e0',
        direction: 'rtl',
        backgroundColor: '#fff',
        flexShrink: 0,
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
          الفلاتر
        </Typography>
        <Button onClick={handleClearAll} sx={{ color: 'primary.main', textDecoration: 'underline' }}>
          مسح الكل
        </Button>
      </Box>


      <TextField
        fullWidth
        placeholder="البحث بالمدينة, العنوان ..."
        variant="outlined"
        size="small"
        sx={{ mb: 3, '.MuiOutlinedInput-root': { borderRadius: '8px' } }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ ml: 1 }} />
            </InputAdornment>
          ),
          style: { direction: 'rtl', textAlign: 'right' }
        }}
        inputProps={{ dir: 'rtl', style: { textAlign: 'right' } }}
      />

      <Divider sx={{ my: 3 }} />

      {/* Areas Filter */}
      <FormControl component="fieldset" sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <FormLabel component="legend" sx={{ textAlign: 'right', fontWeight: 'bold' }}>
            المناطق
          </FormLabel>
          <Button onClick={handleClearAreas} sx={{ color: 'primary.main', textDecoration: 'underline', fontSize: '0.8rem' }}>
            الغاء
          </Button>
        </Box>
        <FormGroup>
          {areas.map((area) => (
            <FormControlLabel
              key={area}
              control={
                <Checkbox
                  checked={selectedAreas.includes(area)}
                  onChange={handleAreaChange}
                  name={area}
                />
              }
              label={area}
              sx={{ '.MuiFormControlLabel-label': { mr: 1 } }}
            />
          ))}
        </FormGroup>
      </FormControl>

      <Divider sx={{ my: 3 }} />

      {/* Bedrooms Filter */}
      <FormControl component="fieldset" sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <FormLabel component="legend" sx={{ textAlign: 'right', fontWeight: 'bold' }}>
            غرف النوم
          </FormLabel>
          <Button onClick={handleClearBedrooms} sx={{ color: 'primary.main', textDecoration: 'underline', fontSize: '0.8rem' }}>
            الغاء
          </Button>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, mt: 1, flexDirection: 'row-reverse' }}>
          {bedroomOptions.map((beds) => (
            <Button
              key={beds}
              variant={selectedBedrooms === beds ? 'contained' : 'outlined'}
              onClick={() => handleBedroomChange(beds)}
              sx={{
                minWidth: '50px', p: '8px 12px', borderRadius: '8px', fontSize: '0.9rem',
                backgroundColor: selectedBedrooms === beds ? 'primary.main' : 'transparent',
                color: selectedBedrooms === beds ? 'white' : 'text.primary',
                borderColor: 'grey.400',
                '&:hover': { backgroundColor: selectedBedrooms === beds ? 'primary.dark' : 'grey.100' },
              }}
            >
              {beds === 4 ? '4+' : beds}
            </Button>
          ))}
        </Box>
      </FormControl>

      <Divider sx={{ my: 3 }} />

      {/* Bathrooms Filter */}
      <FormControl component="fieldset" sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <FormLabel component="legend" sx={{ textAlign: 'right', fontWeight: 'bold' }}>
            الحمامات
          </FormLabel>
          <Button onClick={handleClearBathrooms} sx={{ color: 'primary.main', textDecoration: 'underline', fontSize: '0.8rem' }}>
            الغاء
          </Button>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, mt: 1, flexDirection: 'row-reverse' }}>
          {bathroomOptions.map((baths) => (
            <Button
              key={baths}
              variant={selectedBathrooms === baths ? 'contained' : 'outlined'}
              onClick={() => handleBathroomChange(baths)}
              sx={{
                minWidth: '50px', p: '8px 12px', borderRadius: '8px', fontSize: '0.9rem',
                backgroundColor: selectedBathrooms === baths ? 'primary.main' : 'transparent',
                color: selectedBathrooms === baths ? 'white' : 'text.primary',
                borderColor: 'grey.400',
                '&:hover': { backgroundColor: selectedBathrooms === baths ? 'primary.dark' : 'grey.100' },
              }}
            >
              {baths === 4 ? '4+' : baths}
            </Button>
          ))}
        </Box>
      </FormControl>

      <Divider sx={{ my: 3 }} />

      {/* Property Type Filter */}
      <FormControl component="fieldset" sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <FormLabel component="legend" sx={{ textAlign: 'right', fontWeight: 'bold' }}>
            نوع العقار
          </FormLabel>
          <Button onClick={handleClearPropertyTypes} sx={{ color: 'primary.main', textDecoration: 'underline', fontSize: '0.8rem' }}>
            الغاء
          </Button>
        </Box>
        <FormGroup>
          {propertyTypes.map((type) => (
            <FormControlLabel
              key={type}
              control={
                <Checkbox
                  checked={selectedPropertyTypes.includes(type)}
                  onChange={handlePropertyTypeChange}
                  name={type}
                />
              }
              label={type}
              sx={{ '.MuiFormControlLabel-label': { mr: 1 } }}
            />
          ))}
        </FormGroup>
      </FormControl>

      <Divider sx={{ my: 3 }} />

      {/* Finishing Type Filter */}
      <FormControl component="fieldset" sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <FormLabel component="legend" sx={{ textAlign: 'right', fontWeight: 'bold' }}>
            نوع التشطيب
          </FormLabel>
          <Button onClick={() => setSelectedFinishingType(null)} sx={{ color: 'primary.main', textDecoration: 'underline', fontSize: '0.8rem' }}>
            الغاء
          </Button>
        </Box>
        <RadioGroup
          aria-label="نوع التشطيب"
          name="finishing-type"
          value={selectedFinishingType}
          onChange={handleFinishingTypeChange}
        >
          {finishingTypes.map((type) => (
            <FormControlLabel
              key={type.value}
              value={type.value}
              control={<Radio />}
              label={type.label}
              sx={{ '.MuiFormControlLabel-label': { mr: 1 } }}
            />
          ))}
        </RadioGroup>
      </FormControl>

      <Divider sx={{ my: 3 }} />

      {/* Price Range Filter with Min/Max Inputs */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography variant="subtitle1" gutterBottom sx={{ textAlign: 'right', fontWeight: 'bold' }}>
            نطاق السعر (جنيه مصري)
          </Typography>
          <Button onClick={() => setPriceRange([500000, 20000000])} sx={{ color: 'primary.main', textDecoration: 'underline', fontSize: '0.8rem' }}>
            الغاء
          </Button>
        </Box>
        <Slider
          getAriaLabel={() => 'نطاق السعر'}
          value={priceRange}
          onChange={handlePriceChange}
          valueLabelDisplay="off"
          min={500000}
          max={20000000}
          step={100000}
          marks={marks}
          sx={{ direction: 'ltr', '.MuiSlider-markLabel': { fontSize: '0.75rem', transform: 'translateX(0)', left: 'auto', right: '0' } }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
          <TextField
            variant="outlined"
            size="small"
            value={priceRange[0].toLocaleString()}
            onChange={handleMinPriceChange}
            sx={{ width: '48%', '.MuiOutlinedInput-root': { borderRadius: '8px' } }}
            inputProps={{ dir: 'rtl', style: { textAlign: 'right' } }}
          />
          <TextField
            variant="outlined"
            size="small"
            value={priceRange[1].toLocaleString()}
            onChange={handleMaxPriceChange}
            sx={{ width: '48%', '.MuiOutlinedInput-root': { borderRadius: '8px' } }}
            inputProps={{ dir: 'rtl', style: { textAlign: 'right' } }}
          />
        </Box>
      </Box>

      <Divider sx={{ my: 3 }} />

      {/* Payment Plan Input Fields */}
      <FormControl component="fieldset" fullWidth sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <FormLabel component="legend" sx={{ textAlign: 'right', fontWeight: 'bold' }}>
            خطة السداد
          </FormLabel>
          <Button onClick={handleClearPaymentPlan} sx={{ color: 'primary.main', textDecoration: 'underline', fontSize: '0.8rem' }}>
            الغاء
          </Button>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexDirection: 'row-reverse' }}>
          <TextField
            fullWidth
            type="number"
            value={downPayment}
            onChange={handleDownPaymentChange}
            placeholder="المقدم"
            variant="outlined"
            size="small"
            sx={{ '.MuiOutlinedInput-root': { borderRadius: '8px' } }}
            inputProps={{ dir: 'rtl', style: { textAlign: 'right' } }}
          />
          <TextField
            fullWidth
            type="number"
            value={monthlyInstallment}
            onChange={handleMonthlyInstallmentChange}
            placeholder="القسط الشهري"
            variant="outlined"
            size="small"
            sx={{ '.MuiOutlinedInput-root': { borderRadius: '8px' } }}
            inputProps={{ dir: 'rtl', style: { textAlign: 'right' } }}
          />
        </Box>
      </FormControl>

      <Divider sx={{ my: 3 }} />

      {/* Installment Years Buttons */}
      <FormControl component="fieldset" sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <FormLabel component="legend" sx={{ textAlign: 'right', fontWeight: 'bold' }}>
            سنوات التقسيط
          </FormLabel>
          <Button onClick={handleClearInstallmentYears} sx={{ color: 'primary.main', textDecoration: 'underline', fontSize: '0.8rem' }}>
            الغاء
          </Button>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, mt: 1, flexDirection: 'row-reverse', flexWrap: 'wrap' }}>
          {installmentYearsOptions.map((years) => (
            <Button
              key={years}
              variant={selectedInstallmentYears === years ? 'contained' : 'outlined'}
              onClick={() => handleInstallmentYearsChange(years)}
              sx={{
                minWidth: '50px', p: '8px 12px', borderRadius: '8px', fontSize: '0.9rem',
                backgroundColor: selectedInstallmentYears === years ? 'primary.main' : 'transparent',
                color: selectedInstallmentYears === years ? 'white' : 'text.primary',
                borderColor: 'grey.400',
                '&:hover': { backgroundColor: selectedInstallmentYears === years ? 'primary.dark' : 'grey.100' },
              }}
            >
              {years === 6 ? '6+' : years}
            </Button>
          ))}
        </Box>
      </FormControl>

      <Divider sx={{ my: 3 }} />

      {/* Unit Area Filter with Min/Max Inputs */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography variant="subtitle1" gutterBottom sx={{ textAlign: 'right', fontWeight: 'bold' }}>
            مساحة الوحدة
          </Typography>
          <Button onClick={() => setUnitAreaRange([50, 400])} sx={{ color: 'primary.main', textDecoration: 'underline', fontSize: '0.8rem' }}>
            الغاء
          </Button>
        </Box>
        <Slider
          getAriaLabel={() => 'مساحة الوحدة'}
          value={unitAreaRange}
          onChange={handleUnitAreaChange}
          valueLabelDisplay="off"
          min={50}
          max={400}
          step={10}
          marks={unitAreaMarks}
          sx={{ direction: 'ltr', '.MuiSlider-markLabel': { fontSize: '0.75rem', transform: 'translateX(0)', left: 'auto', right: '0' } }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
          <TextField
            variant="outlined"
            size="small"
            value={unitAreaRange[0]}
            onChange={handleMinUnitAreaChange}
            InputProps={{
              endAdornment: <InputAdornment position="end">م²</InputAdornment>,
              style: { direction: 'rtl', textAlign: 'right' }
            }}
            sx={{ width: '48%', '.MuiOutlinedInput-root': { borderRadius: '8px' } }}
            inputProps={{ dir: 'rtl', style: { textAlign: 'right' } }}
          />
          <TextField
            variant="outlined"
            size="small"
            value={unitAreaRange[1]}
            onChange={handleMaxUnitAreaChange}
            InputProps={{
              endAdornment: <InputAdornment position="end">م²</InputAdornment>,
              style: { direction: 'rtl', textAlign: 'right' }
            }}
            sx={{ width: '48%', '.MuiOutlinedInput-root': { borderRadius: '8px' } }}
            inputProps={{ dir: 'rtl', style: { textAlign: 'right' } }}
          />
        </Box>
      </Box>

      <Divider sx={{ my: 3 }} />

      {/* Amenities Filter */}
      <FormControl component="fieldset" sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <FormLabel component="legend" sx={{ textAlign: 'right', fontWeight: 'bold' }}>
            الرفاهيات
          </FormLabel>
          <Button onClick={handleClearAmenities} sx={{ color: 'primary.main', textDecoration: 'underline', fontSize: '0.8rem' }}>
            الغاء
          </Button>
        </Box>
        <FormGroup>
          {amenities.map((amenity) => (
            <FormControlLabel
              key={amenity}
              control={
                <Checkbox
                  checked={selectedAmenities.includes(amenity)}
                  onChange={handleAmenityChange}
                  name={amenity}
                />
              }
              label={amenity}
              sx={{ '.MuiFormControlLabel-label': { mr: 1 } }}
            />
          ))}
        </FormGroup>
      </FormControl>

      <Button variant="contained" color="primary" fullWidth sx={{ mb: 1, p: 1.5, borderRadius: '8px', fontWeight: 'bold' }}>
        تطبيق الفلاتر
      </Button>
    </Box>
  );
};

export default FilterSidebar;