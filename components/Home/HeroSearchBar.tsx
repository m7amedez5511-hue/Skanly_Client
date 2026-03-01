'use client';

import React from 'react';
import {
  Box,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Button,
  Popover,
  Typography,
  Tabs,
  Tab,
  List,
  ListItemButton,
  ListItemText,
} from '@mui/material';

const propertyTypes = ['شقة', 'فيلا', 'شاليه', 'بنتهاوس', 'دوبلكس'];
const offerTypes = ['بيع', 'إيجار'];
const locations = ['المنوفية', 'شبين الكوم', 'تلا', 'أشمون', 'منوف', 'السادات', 'بركة السبع', 'قويسنا', 'الشهداء', 'الباجور'];

const areaMinOptions = [50, 100, 150, 200, 250, 300];
const areaMaxOptions = [300, 350, 400, 450, 500, 600];

const priceMinOptions = [100000, 200000, 300000, 400000, 500000, 600000];
const priceMaxOptions = [600000, 700000, 800000, 900000, 1000000, 1200000];

export default function HeroSearchBar() {
  const [propertyType, setPropertyType] = React.useState(propertyTypes[0]);
  const [offerType, setOfferType] = React.useState(offerTypes[0]);
  const [location, setLocation] = React.useState(locations[0]);

  const [roomsAnchorEl, setRoomsAnchorEl] = React.useState<HTMLButtonElement | null>(null);
  const [selectedRooms, setSelectedRooms] = React.useState(1);
  const [selectedBaths, setSelectedBaths] = React.useState(1);

  const [areaAnchorEl, setAreaAnchorEl] = React.useState<HTMLButtonElement | null>(null);
  const [minArea, setMinArea] = React.useState('');
  const [maxArea, setMaxArea] = React.useState('');
  const [areaTab, setAreaTab] = React.useState(0);

  const [priceAnchorEl, setPriceAnchorEl] = React.useState<HTMLButtonElement | null>(null);
  const [minPrice, setMinPrice] = React.useState('');
  const [maxPrice, setMaxPrice] = React.useState('');
  const [priceTab, setPriceTab] = React.useState(0);

  // غرف وحمامات
  const handleRoomsClick = (event: React.MouseEvent<HTMLButtonElement>) => setRoomsAnchorEl(event.currentTarget);
  const handleRoomsClose = () => setRoomsAnchorEl(null);
  const handleRoomSelect = (count: number) => setSelectedRooms(count);
  const handleBathSelect = (count: number) => setSelectedBaths(count);
  const handleApplyRoomsBaths = () => {
    handleRoomsClose();
  };
  const handleResetRoomsBaths = () => {
    setSelectedRooms(1);
    setSelectedBaths(1);
  };
  const openRooms = Boolean(roomsAnchorEl);
  const idRooms = openRooms ? 'rooms-baths-popover' : undefined;

  // المساحة
  const handleAreaClick = (event: React.MouseEvent<HTMLButtonElement>) => setAreaAnchorEl(event.currentTarget);
  const handleAreaClose = () => setAreaAnchorEl(null);
  const handleAreaTabChange = (event: React.SyntheticEvent, newValue: number) => setAreaTab(newValue);
  const handleAreaSelect = (value: number) => {
    if (areaTab === 0) setMinArea(value.toString());
    else setMaxArea(value.toString());
  };
  const handleApplyArea = () => {
    handleAreaClose();
  };
  const handleResetArea = () => {
    setMinArea('');
    setMaxArea('');
  };
  const openArea = Boolean(areaAnchorEl);
  const idArea = openArea ? 'area-popover' : undefined;

  // السعر
  const handlePriceClick = (event: React.MouseEvent<HTMLButtonElement>) => setPriceAnchorEl(event.currentTarget);
  const handlePriceClose = () => setPriceAnchorEl(null);
  const handlePriceTabChange = (event: React.SyntheticEvent, newValue: number) => setPriceTab(newValue);
  const handlePriceSelect = (value: number) => {
    if (priceTab === 0) setMinPrice(value.toString());
    else setMaxPrice(value.toString());
  };
  const handleApplyPrice = () => {
    handlePriceClose();
  };
  const handleResetPrice = () => {
    setMinPrice('');
    setMaxPrice('');
  };
  const openPrice = Boolean(priceAnchorEl);
  const idPrice = openPrice ? 'price-popover' : undefined;

  // زر البحث
  const handleSearchClick = () => {
    console.log({
      offerType,
      location,
      propertyType,
      rooms: selectedRooms,
      baths: selectedBaths,
      minArea,
      maxArea,
      minPrice,
      maxPrice,
    });
  };

  return (
    <Box
      sx={{
        background: 'var(--card-bg)',
        borderRadius: 4,
        boxShadow: 3,
        px: { xs: 2, md: 4 },
        py: { xs: 2, md: 3 },
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gridAutoRows: 'minmax(auto, auto)',
        gap: 2,
        maxWidth: 1100,
        mx: 'auto',
        direction: 'rtl',
        alignItems: 'flex-start',
        mb: 4,
        transition: 'box-shadow 0.3s ease-in-out',
        '&:hover': {
          boxShadow: 6,
        },
      }}
    >
      {/* الصف الأول */}
      <FormControl size="small" sx={{ minWidth: 120, gridColumn: '1' }}>
        <InputLabel id="offer-type-label" shrink>
          عرض العقار
        </InputLabel>
        <Select
          labelId="offer-type-label"
          value={offerType}
          label="عرض العقار"
          onChange={(e) => setOfferType(e.target.value)}
          sx={{ borderRadius: 2, bgcolor: 'var(--card-bg)' }}
        >
          {offerTypes.map((type) => (
            <MenuItem key={type} value={type}>
              {type}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 120, gridColumn: '2 / span 2' }}>
        <InputLabel id="location-label" shrink>
          الموقع
        </InputLabel>
        <Select
          labelId="location-label"
          value={location}
          label="الموقع"
          onChange={(e) => setLocation(e.target.value)}
          sx={{ borderRadius: 2, bgcolor: 'var(--card-bg)' }}
        >
          {locations.map((loc) => (
            <MenuItem key={loc} value={loc}>
              {loc}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 120, gridColumn: '4' }}>
        <InputLabel id="property-type-label" shrink>
          نوع العقار
        </InputLabel>
        <Select
          labelId="property-type-label"
          value={propertyType}
          label="نوع العقار"
          onChange={(e) => setPropertyType(e.target.value)}
          sx={{ borderRadius: 2, bgcolor: 'var(--card-bg)' }}
        >
          {propertyTypes.map((type) => (
            <MenuItem key={type} value={type}>
              {type}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* الصف الثاني */}
      <FormControl size="small" sx={{ minWidth: 140, gridColumn: '1' }}>
        <InputLabel id="room-bath-button-label" shrink>
          غرف نوم / حمامات
        </InputLabel>
        <Button
          id="room-bath-button"
          aria-describedby={idRooms}
          variant="outlined"
          onClick={handleRoomsClick}
          sx={{
            height: 48,
            borderColor: 'var(--border-light)',
            color: 'var(--text-primary)',
            bgcolor: 'var(--card-bg)',
            borderRadius: 2,
            justifyContent: 'space-between',
            padding: '0 14px',
            '&:hover': { borderColor: 'var(--text-primary)' },
            textTransform: 'none',
          }}
        >
          <Box sx={{ overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
            {`${selectedRooms} غرفة / ${selectedBaths} حمام`}
          </Box>
          <span
            style={{
              transform: openRooms ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s',
              flexShrink: 0,
            }}
          >
            &#9660;
          </span>
        </Button>

        <Popover
          id={idRooms}
          open={openRooms}
          anchorEl={roomsAnchorEl}
          onClose={handleRoomsClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          sx={{
            '.MuiPaper-root': {
              borderRadius: 2,
              boxShadow: 3,
              mt: 3,
              direction: 'rtl',
            },
          }}
        >
          <Box sx={{ p: 2, minWidth: 250, maxWidth: 300 }}>
            <Typography variant="body1" sx={{ fontWeight: 'bold', mb: 1, textAlign: 'right' }}>
              غرف نوم
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2, justifyContent: 'flex-end' }}>
              {[1, 2, 3, 4, 5, 6].map((count) => (
                <Button
                  key={`room-${count}`}
                  variant={selectedRooms === count ? 'contained' : 'outlined'}
                  onClick={() => handleRoomSelect(count)}
                  sx={{
                    minWidth: 40,
                    height: 40,
                    borderRadius: '50%',
                    bgcolor: selectedRooms === count ? 'var(--primary-500)' : 'var(--card-bg)',
                    color: selectedRooms === count ? 'var(--text-white)' : 'var(--text-primary)',
                    borderColor: selectedRooms === count ? 'var(--primary-500)' : 'var(--border-light)',
                    '&:hover': {
                      bgcolor: selectedRooms === count ? 'var(--primary-700)' : 'var(--hover-overlay)',
                      borderColor: 'var(--primary-500)',
                    },
                  }}
                >
                  {count}
                </Button>
              ))}
              <Button
                variant={selectedRooms === 7 ? 'contained' : 'outlined'}
                onClick={() => handleRoomSelect(7)}
                sx={{
                  minWidth: 40,
                  height: 40,
                  borderRadius: '50%',
                  bgcolor: selectedRooms === 7 ? 'var(--primary-500)' : 'var(--card-bg)',
                  color: selectedRooms === 7 ? 'var(--text-white)' : 'var(--text-primary)',
                  borderColor: selectedRooms === 7 ? 'var(--primary-500)' : 'var(--border-light)',
                  '&:hover': {
                    bgcolor: selectedRooms === 7 ? 'var(--primary-700)' : 'var(--hover-overlay)',
                    borderColor: 'var(--primary-500)',
                  },
                }}
              >
                6+
              </Button>
            </Box>

            <Typography variant="body1" sx={{ fontWeight: 'bold', mb: 1, textAlign: 'right' }}>
              حمامات
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2, justifyContent: 'flex-end' }}>
              {[1, 2, 3, 4, 5].map((count) => (
                <Button
                  key={`bath-${count}`}
                  variant={selectedBaths === count ? 'contained' : 'outlined'}
                  onClick={() => handleBathSelect(count)}
                  sx={{
                    minWidth: 40,
                    height: 40,
                    borderRadius: '50%',
                    bgcolor: selectedBaths === count ? 'var(--primary-500)' : 'var(--card-bg)',
                    color: selectedBaths === count ? 'var(--text-white)' : 'var(--text-primary)',
                    borderColor: selectedBaths === count ? 'var(--primary-500)' : 'var(--border-light)',
                    '&:hover': {
                      bgcolor: selectedBaths === count ? 'var(--primary-700)' : 'var(--hover-overlay)',
                      borderColor: 'var(--primary-500)',
                    },
                  }}
                >
                  {count}
                </Button>
              ))}
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
              <Button
                variant="contained"
                onClick={handleApplyRoomsBaths}
                sx={{
                  bgcolor: 'var(--primary-500)',
                  color: 'var(--text-white)',
                  fontWeight: 'bold',
                  borderRadius: 1,
                  flexGrow: 1,
                  '&:hover': { bgcolor: 'var(--primary-700)' },
                }}
              >
                تطبيق
              </Button>
              <Button
                variant="outlined"
                onClick={handleResetRoomsBaths}
                sx={{
                  color: 'var(--primary-500)',
                  borderColor: 'var(--primary-500)',
                  fontWeight: 'bold',
                  borderRadius: 1,
                  flexGrow: 1,
                  '&:hover': { bgcolor: 'var(--primary-50)', borderColor: 'var(--primary-700)' },
                }}
              >
                إعادة ضبط
              </Button>
            </Box>
          </Box>
        </Popover>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 140, gridColumn: '2' }}>
        <InputLabel id="area-button-label" shrink>
          المساحة (م²)
        </InputLabel>
        <Button
          id="area-button"
          aria-describedby={idArea}
          variant="outlined"
          onClick={handleAreaClick}
          sx={{
            height: 48,
            borderColor: 'var(--border-light)',
            color: 'var(--text-primary)',
            bgcolor: 'var(--card-bg)',
            borderRadius: 2,
            justifyContent: 'space-between',
            padding: '0 14px',
            '&:hover': { borderColor: 'var(--text-primary)' },
            textTransform: 'none',
          }}
        >
          <Box sx={{ overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
            {minArea || maxArea ? `${minArea || '0'} - ${maxArea || 'أي'}` : 'كل المساحات'}
          </Box>
          <span
            style={{
              transform: openArea ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s',
              flexShrink: 0,
            }}
          >
            &#9660;
          </span>
        </Button>
        <Popover
          id={idArea}
          open={openArea}
          anchorEl={areaAnchorEl}
          onClose={handleAreaClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          sx={{
            '.MuiPaper-root': {
              borderRadius: 2,
              boxShadow: 3,
              mt: 3,
              direction: 'rtl',
              minWidth: 250,
              maxWidth: 300,
            },
          }}
        >
          <Box sx={{ p: 2 }}>
            <Tabs
              value={areaTab}
              onChange={handleAreaTabChange}
              indicatorColor="primary"
              textColor="primary"
              variant="fullWidth"
              sx={{ mb: 1 }}
            >
              <Tab label="الحد الأدنى" />
              <Tab label="الحد الأقصى" />
            </Tabs>
            <List sx={{ maxHeight: 200, overflowY: 'auto' }}>
              {(areaTab === 0 ? areaMinOptions : areaMaxOptions).map((val) => (
                <ListItemButton
                  key={val}
                  selected={(areaTab === 0 ? minArea : maxArea) === val.toString()}
                  onClick={() => handleAreaSelect(val)}
                  sx={{ justifyContent: 'flex-end' }}
                >
                  <ListItemText primary={`${val} م²`} sx={{ textAlign: 'right' }} />
                </ListItemButton>
              ))}
            </List>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, mt: 1 }}>
              <Button
                variant="contained"
                onClick={handleApplyArea}
                sx={{
                  bgcolor: 'var(--primary-500)',
                  color: 'var(--text-white)',
                  fontWeight: 'bold',
                  borderRadius: 1,
                  flexGrow: 1,
                  '&:hover': { bgcolor: 'var(--primary-700)' },
                }}
              >
                تطبيق
              </Button>
              <Button
                variant="outlined"
                onClick={handleResetArea}
                sx={{
                  color: 'var(--primary-500)',
                  borderColor: 'var(--primary-500)',
                  fontWeight: 'bold',
                  borderRadius: 1,
                  flexGrow: 1,
                  '&:hover': { bgcolor: 'var(--primary-50)', borderColor: 'var(--primary-700)' },
                }}
              >
                إعادة ضبط
              </Button>
            </Box>
          </Box>
        </Popover>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 140, gridColumn: '3' }}>
        <InputLabel id="price-button-label" shrink>
          السعر (جنيه)
        </InputLabel>
        <Button
          id="price-button"
          aria-describedby={idPrice}
          variant="outlined"
          onClick={handlePriceClick}
          sx={{
            height: 48,
            borderColor: 'var(--border-light)',
            color: 'var(--text-primary)',
            bgcolor: 'var(--card-bg)',
            borderRadius: 2,
            justifyContent: 'space-between',
            padding: '0 14px',
            '&:hover': { borderColor: 'var(--text-primary)' },
            textTransform: 'none',
          }}
        >
          <Box sx={{ overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
            {minPrice || maxPrice ? `${minPrice || '0'} - ${maxPrice || 'أي'}` : 'كل الأسعار'}
          </Box>
          <span
            style={{
              transform: openPrice ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s',
              flexShrink: 0,
            }}
          >
            &#9660;
          </span>
        </Button>
        <Popover
          id={idPrice}
          open={openPrice}
          anchorEl={priceAnchorEl}
          onClose={handlePriceClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          sx={{
            '.MuiPaper-root': {
              borderRadius: 2,
              boxShadow: 3,
              mt: 3,
              direction: 'rtl',
              minWidth: 250,
              maxWidth: 300,
            },
          }}
        >
          <Box sx={{ p: 2 }}>
            <Tabs
              value={priceTab}
              onChange={handlePriceTabChange}
              indicatorColor="primary"
              textColor="primary"
              variant="fullWidth"
              sx={{ mb: 1 }}
            >
              <Tab label="الحد الأدنى" />
              <Tab label="الحد الأقصى" />
            </Tabs>
            <List sx={{ maxHeight: 200, overflowY: 'auto' }}>
              {(priceTab === 0 ? priceMinOptions : priceMaxOptions).map((val) => (
                <ListItemButton
                  key={val}
                  selected={(priceTab === 0 ? minPrice : maxPrice) === val.toString()}
                  onClick={() => handlePriceSelect(val)}
                  sx={{ justifyContent: 'flex-end' }}
                >
                  <ListItemText primary={`${val.toLocaleString()} جنيه`} sx={{ textAlign: 'right' }} />
                </ListItemButton>
              ))}
            </List>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, mt: 1 }}>
              <Button
                variant="contained"
                onClick={handleApplyPrice}
                sx={{
                  bgcolor: 'var(--primary-500)',
                  color: 'var(--text-white)',
                  fontWeight: 'bold',
                  borderRadius: 1,
                  flexGrow: 1,
                  '&:hover': { bgcolor: 'var(--primary-700)' },
                }}
              >
                تطبيق
              </Button>
              <Button
                variant="outlined"
                onClick={handleResetPrice}
                sx={{
                  color: 'var(--primary-500)',
                  borderColor: 'var(--primary-500)',
                  fontWeight: 'bold',
                  borderRadius: 1,
                  flexGrow: 1,
                  '&:hover': { bgcolor: 'var(--primary-50)', borderColor: 'var(--primary-700)' },
                }}
              >
                إعادة ضبط
              </Button>
            </Box>
          </Box>
        </Popover>
      </FormControl>

      {/* زر البحث */}
      <Box sx={{ gridColumn: '4', display: 'flex', alignItems: 'center' }}>
        <Button
          variant="contained"
          size="large"
          sx={{
            height: 48,
            borderRadius: 2,
            bgcolor: 'var(--primary-500)',
            color: 'white',
            fontWeight: 'bold',
            width: '100%',
            '&:hover': {
              bgcolor: 'var(--primary-700)',
            },
          }}
          onClick={handleSearchClick}
        >
          بحث
        </Button>
      </Box>
    </Box>
  );
}
