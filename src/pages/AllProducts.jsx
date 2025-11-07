import React, { useEffect, useState } from 'react';
import { Container, Grid, Typography, Select, MenuItem } from '@mui/material';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

export default function AllProducts() {
  const [products, setProducts] = useState([]);
  const [sort, setSort] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/products/all')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const sorted = [...products].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    return 0;
  });

  if (loading) return <Container>Loading...</Container>;
  if (!products.length) return <Container>No products found</Container>;

  return (
    <Container>
      <Typography variant="h6" sx={{ mb: 2 }}>All products</Typography>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
        <Select value={sort} onChange={(e) => setSort(e.target.value)} displayEmpty size="small">
          <MenuItem value="">Default</MenuItem>
          <MenuItem value="price-asc">Price: Low to High</MenuItem>
          <MenuItem value="price-desc">Price: High to Low</MenuItem>
        </Select>
      </div>
      <Grid container spacing={2}>
        {sorted.map(p => (
          <Grid item key={p.id}>
            <ProductCard product={p} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
