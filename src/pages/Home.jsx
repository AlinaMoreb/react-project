import React, { useEffect, useState } from 'react';
import { Container, Typography, Grid, Button, Box, TextField } from '@mui/material';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import headImage from '../assets/02_head.jpg'; 
import dogImage from '../assets/image-2.svg'; 

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [saleProducts, setSaleProducts] = useState([]);
  const [clicked, setClicked] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const catRes = await api.get('/categories/all');
        setCategories(catRes.data.slice(0, 4));

        const prodRes = await api.get('/products/all');
        const discounted = prodRes.data.filter(p => p.discont_price && p.discont_price < p.price);
        setSaleProducts(discounted.slice(0, 4));
      } catch (err) {
        console.error('Ошибка при загрузке данных для главной страницы:', err);
      }
    }

    loadData();
  }, []);

  const handleDiscountClick = () => {
    setClicked(true);
    setTimeout(() => {
      setClicked(false);
      setSubmitted(true);
    }, 200);
  };

  return (
    <Container maxWidth="lg">

      {/* =================  Amazon Discounts on Pet Products ================= */}
      <Box
        sx={{
          height: 300,
          borderRadius: 2,
          mb: 4,
          color: 'white',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          p: 4,
          position: 'relative',
          backgroundImage: `url(${headImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
          Amazing Discounts on Pet Products!
        </Typography>
        <Button component={Link} to="/sales" variant="contained">
          See Sales
        </Button>
      </Box>

      {/* =================  Категории ================= */}
      <Typography variant="h5" sx={{ mb: 2 }}>Categories</Typography>
      <Grid container spacing={2}>
        {categories.map(cat => (
          <Grid item key={cat.id}>
            <CategoryCard category={cat} />
          </Grid>
        ))}
      </Grid>

      {/* =================  5% off on the first order ================= */}
      <Box
        sx={{
          bgcolor: '#0d47a1',
          color: 'white',
          p: 4,
          borderRadius: 2,
          mt: 4,
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
       
        <Box
          component="img"
          src={dogImage}
          alt="Pets"
          sx={{
            width: { xs: '100%', md: '50%' },
            height: 'auto',
            borderRadius: 2,
          }}
        />

     
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            width: { xs: '100%', md: '40%' },
          }}
        >
          <Typography
            variant="h5"
            sx={{
              textAlign: 'center',
              fontWeight: 'bold',
              mb: 2,
            }}
          >
            5% off on the first order
          </Typography>

          <TextField
            variant="outlined"
            placeholder="Name"
            InputProps={{ sx: { bgcolor: 'rgba(255,255,255,0.2)', color: 'white' } }}
          />
          <TextField
            variant="outlined"
            placeholder="Phone Number"
            InputProps={{ sx: { bgcolor: 'rgba(255,255,255,0.2)', color: 'white' } }}
          />
          <TextField
            variant="outlined"
            placeholder="Email"
            InputProps={{ sx: { bgcolor: 'rgba(255,255,255,0.2)', color: 'white' } }}
          />

         
          <Button
            variant="contained"
            onClick={handleDiscountClick}
            sx={{
              mt: 1,
              bgcolor: clicked ? 'black' : submitted ? 'white' : '#1976d2',
              color: clicked ? 'white' : submitted ? '#1976d2' : 'white',
              transition: '0.2s',
            }}
          >
            {submitted ? 'REQUEST SUBMITTED' : 'GET A DISCOUNT'}
          </Button>
        </Box>
      </Box>

      <Typography variant="h5" sx={{ mt: 4, mb: 2, fontWeight: 'bold' }}>Sale</Typography>
      <Grid container spacing={2}>
        {saleProducts.map(p => (
          <Grid item key={p.id}>
            <ProductCard product={p} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
