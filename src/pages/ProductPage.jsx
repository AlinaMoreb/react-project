import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Box, Button, CardMedia, IconButton } from '@mui/material';
import api from '../api/axios';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await api.get('/products/all');
        const found = res.data.find(p => p.id.toString() === id);
        setProduct(found || null);
      } catch (err) {
        console.error('Ошибка при загрузке продукта:', err);
      }
    }
    fetchProduct();
  }, [id]);

  if (!product) return <Typography>Загрузка...</Typography>;

  const discounted = product.discont_price && product.discont_price < product.price;
  const discountPercent = discounted
    ? Math.round(((product.price - product.discont_price) / product.price) * 100)
    : 0;
  const isAdded = cartItems.some(item => item.product.id === product.id);

  const handleAdd = () => {
    if (!isAdded) dispatch(addToCart(product));
  };

  const handleQuantityChange = (amount) => {
    if (quantity + amount > 0) setQuantity(quantity + amount);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ display: 'flex', gap: 4, alignItems: 'flex-start' }}>
       
        <CardMedia
          component="img"
          sx={{ width: 400, height: 400, objectFit: 'cover', borderRadius: 2 }}
          image={product.image ? `http://localhost:3333${product.image}` : '/placeholder.png'}
          alt={product.title}
        />

        <Box sx={{ flex: 1 }}>
          <Typography variant="h4" sx={{ mb: 2 }}>{product.title}</Typography>

          <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 2, mb: 2 }}>
           
            <Typography sx={{ fontWeight: 'bold', fontSize: '2.2rem' }}>
              ${discounted ? product.discont_price : product.price}
            </Typography>

            {discounted && (
              <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
               
                <Box sx={{
                  bgcolor: '#1976d2',
                  color: '#fff',
                  px: 0.6,
                  py: 0.3,
                  borderRadius: 1,
                  fontSize: '0.65rem',
                  position: 'absolute',
                  top: -8,
                  right: -4,
                  textAlign: 'center'
                }}>
                  -{discountPercent}%
                </Box>
                <Typography sx={{ textDecoration: 'line-through', color: 'gray', fontSize: '1.5rem', mt: 3 }}>
                  ${product.price}
                </Typography>
              </Box>
            )}
          </Box>

         
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
           
            <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: 1 }}>
              <IconButton size="small" onClick={() => handleQuantityChange(-1)}><RemoveIcon fontSize="small" /></IconButton>
              <Typography sx={{ px: 1.5, fontSize: '1rem' }}>{quantity}</Typography>
              <IconButton size="small" onClick={() => handleQuantityChange(1)}><AddIcon fontSize="small" /></IconButton>
            </Box>

            {/* Кнопка Add to Cart */}
            <Button
              variant="contained"
              sx={{ height: 32, minWidth: 130, fontSize: '0.75rem', whiteSpace: 'nowrap' }}
              onClick={handleAdd}
            >
              {isAdded ? 'Edit' : 'Add to Cart'}
            </Button>
          </Box>

          {/* Описание товара */}
          <Typography variant="body1">{product.description}</Typography>
        </Box>
      </Box>
    </Container>
  );
}




 

 


 

















