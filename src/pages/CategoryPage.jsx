import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Grid, Typography, Box, TextField, FormControlLabel, Checkbox, Select, MenuItem } from '@mui/material';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

export default function CategoryPage() {
  const { id } = useParams();
  const [categoryName, setCategoryName] = useState('');
  const [products, setProducts] = useState([]);

  // Фильтры
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');
  const [discountOnly, setDiscountOnly] = useState(false);
  const [sortOption, setSortOption] = useState('default');

  useEffect(() => {
    async function loadCategory() {
      try {
        const catRes = await api.get(`/categories/${id}`);
        console.log("Текущая категория:", catRes.data); // Для проверки в консоли

        // Правильный путь к title
        setCategoryName(catRes.data.category?.title || 'Category');

        const prodRes = await api.get('/products/all');
        const filtered = prodRes.data.filter(p => p.categoryId.toString() === id);
        setProducts(filtered);
      } catch (err) {
        console.error('Ошибка при загрузке категории:', err);
      }
    }

    loadCategory();
  }, [id]);

  // фильтры и сортировкa
  const filteredProducts = products
    .filter(p => {
      let ok = true;
      if (priceFrom) ok = ok && p.price >= Number(priceFrom);
      if (priceTo) ok = ok && p.price <= Number(priceTo);
      if (discountOnly) ok = ok && p.discont_price && p.discont_price < p.price;
      return ok;
    })
    .sort((a, b) => {
      switch (sortOption) {
        case 'newest': return b.id - a.id;
        case 'price-hl': return (b.discont_price || b.price) - (a.discont_price || a.price);
        case 'price-lh': return (a.discont_price || a.price) - (b.discont_price || b.price);
        default: return 0;
      }
    });

  return (
    <Container sx={{ mt: 4 }}>
     
      <Typography variant="h4" sx={{ mb: 3 }}>
        {categoryName}
      </Typography>

    
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
        {/* Price */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography sx={{ fontWeight: 600, fontSize: '0.875rem' }}>price</Typography>
          <TextField
            size="small"
            placeholder="from"
            value={priceFrom}
            onChange={(e) => setPriceFrom(e.target.value)}
            sx={{ width: 50, '& .MuiInputBase-input': { padding: '3px 6px', fontSize: '0.7rem' } }}
          />
          <TextField
            size="small"
            placeholder="to"
            value={priceTo}
            onChange={(e) => setPriceTo(e.target.value)}
            sx={{ width: 50, '& .MuiInputBase-input': { padding: '3px 6px', fontSize: '0.7rem' } }}
          />
        </Box>

        {/* Discount Items */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography sx={{ fontWeight: 600, fontSize: '0.875rem' }}>discount items</Typography>
          <FormControlLabel
            control={
              <Checkbox
                checked={discountOnly}
                onChange={(e) => setDiscountOnly(e.target.checked)}
                sx={{ padding: 0, '& .MuiSvgIcon-root': { fontSize: 18 } }}
              />
            }
            label=""
          />
        </Box>

        {/* Sorted */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography sx={{ fontWeight: 600, fontSize: '0.875rem' }}>sorted</Typography>
          <Select
            size="small"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            sx={{
              height: 30,
              '& .MuiSelect-select': { padding: '3px 6px', fontSize: '0.7rem', textTransform: 'lowercase' },
            }}
          >
            <MenuItem value="default">by default</MenuItem>
            <MenuItem value="newest">newest</MenuItem>
            <MenuItem value="price-hl">price high-low</MenuItem>
            <MenuItem value="price-lh">price low-high</MenuItem>
          </Select>
        </Box>
      </Box>

      {/* Список продуктов */}
      {filteredProducts.length === 0 ? (
        <Typography>Нет товаров по выбранным фильтрам</Typography>
      ) : (
        <Grid container spacing={2}>
          {filteredProducts.map(p => (
            <Grid item key={p.id}>
              <ProductCard product={p} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}







