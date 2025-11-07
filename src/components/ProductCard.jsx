import React, { useState } from 'react';
import { Card, CardMedia, CardContent, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [clicked, setClicked] = useState(false);

  const discounted = product.discont_price && product.discont_price < product.price;
  const discountPercent = discounted
    ? Math.round(((product.price - product.discont_price) / product.price) * 100)
    : 0;

  const isAdded = cartItems.some(item => item.product.id === product.id);

  const handleAdd = () => {
    if (!isAdded) {
      dispatch(addToCart(product));
      setClicked(true);
      setTimeout(() => setClicked(false), 400);
    }
  };

  return (
    <Card
      sx={{
        maxWidth: 240,
        position: 'relative',
        overflow: 'hidden',
        transition: 'transform 0.3s, box-shadow 0.3s',
        '&:hover': {
          transform: 'scale(1.03)',
          boxShadow: 6,
          '& .add-btn': { opacity: 1, bottom: 0 },
        },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        {/* Ссылка на страницу продукта */}
        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <CardMedia
            component="img"
            height="160"
            image={product.image ? `http://localhost:3333${product.image}` : '/placeholder.png'}
            alt={product.title || product.name}
          />
          <CardContent sx={{ pb: 1 }}>
            <Typography variant="subtitle1" noWrap sx={{ fontWeight: 500, mb: 0.5 }}>
              {product.title || product.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {discounted ? (
                <>
                  <span style={{ textDecoration: 'line-through', marginRight: 6 }}>
                    ${product.price}
                  </span>
                  <strong>${product.discont_price}</strong>
                </>
              ) : (
                <>${product.price}</>
              )}
            </Typography>
          </CardContent>
        </Link>

        {discounted && (
          <Box
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              bgcolor: 'primary.main',
              color: '#fff',
              px: 1.2,
              py: 0.4,
              borderRadius: 1,
              fontWeight: 'bold',
              fontSize: '0.8rem',
            }}
          >
            -{discountPercent}%
          </Box>
        )}

        {/* Add to cart overlay */}
        <Button
          className="add-btn"
          onClick={handleAdd}
          sx={{
            position: 'absolute',
            bottom: '-100%',
            left: 0,
            width: '100%',
            bgcolor: isAdded ? 'black' : clicked ? 'black' : 'primary.main',
            color: isAdded ? 'white' : '#fff',
            borderRadius: 0,
            textTransform: 'none',
            fontWeight: 'bold',
            transition: 'all 0.3s',
            opacity: 0,
            '&:hover': {
              bgcolor: isAdded ? 'black' : '#1976d2',
            },
          }}
        >
          {isAdded ? 'Added' : 'Add to cart'}
        </Button>
      </Box>
    </Card>
  );
}






