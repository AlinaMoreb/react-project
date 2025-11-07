import React, { useEffect, useState } from 'react';
import { Container, Grid, Typography } from '@mui/material';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

export default function AllProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get('/products/all')
      .then(res => setProducts(res.data))
      .catch(console.error);
  }, []);

  return (
    <Container>
      <Typography variant="h6" sx={{ mb: 2 }}>All Products</Typography>
      <Grid container spacing={2}>
        {products.map(p => (
          <Grid item key={p.id}>
            <ProductCard product={p} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}