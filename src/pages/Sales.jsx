import React, { useEffect, useState } from 'react';
import { Container, Grid, Typography } from '@mui/material';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

export default function Sales() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadDiscounts() {
      try {
        const res = await api.get('/products/all');
        const discounted = res.data.filter(p => p.discont_price); 
        setProducts(discounted);
      } catch (err) {
        console.error('Ошибка при загрузке товаров со скидкой:', err);
      }
    }
    loadDiscounts();
  }, []);

  return (
    <Container>
      <Typography variant="h5" sx={{ mb: 2 }}>Discounted Products</Typography>
      <Grid container spacing={2}>
        {products.length > 0 ? (
          products.map(p => (
            <Grid item key={p.id}>
              <ProductCard product={p} />
            </Grid>
          ))
        ) : (
          <Typography sx={{ mt: 2 }}>No discounted products found.</Typography>
        )}
      </Grid>
    </Container>
  );
}

