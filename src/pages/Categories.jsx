import React, { useEffect, useState } from 'react';
import { Container, Grid, Typography } from '@mui/material';
import api from '../api/axios';
import CategoryCard from '../components/CategoryCard';

export default function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function loadCategories() {
      try {
        const res = await api.get('/categories/all');
        setCategories(res.data); 
      } catch (err) {
        console.error('Ошибка при загрузке категорий:', err);
      }
    }
    loadCategories();
  }, []);

  return (
    <Container sx={{ mt: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        All Categories
      </Typography>
      <Grid container spacing={2}>
        {categories.map(category => (
          <Grid item key={category.id}>
            <CategoryCard category={category} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}


