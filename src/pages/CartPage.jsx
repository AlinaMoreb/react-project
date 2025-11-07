import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Container,
  Typography,
  Box,
  IconButton,
  Button,
  TextField,
  Paper,
} from '@mui/material';
import { Add, Remove, Close } from '@mui/icons-material';
import { addToCart, removeFromCart, changeQty } from '../store/slices/cartSlice';

export default function CartPage() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.qty * (item.product.discountPrice || item.product.price),
    0
  );

  const handleQtyChange = (id, qty) => {
    if (qty < 1) return;
    dispatch(changeQty({ id, qty }));
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 4 }}>
        Shopping Cart
      </Typography>

      {/* Flex контейнер для корзины и Order Details */}
      <Box sx={{ display: 'flex', gap: 3, alignItems: 'flex-start' }}>
        
        <Paper
          sx={{
            flex: 7,
            p: 3,
            display: 'flex',
            flexDirection: 'column',
            maxHeight: '80vh',
            overflowY: 'auto',
          }}
        >
          {cartItems.length === 0 ? (
            <Typography>No items in cart.</Typography>
          ) : (
            cartItems.map(({ product, qty }) => (
              <Paper
                key={product.id}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  p: 2,
                  mb: 2,
                  borderRadius: 2,
                }}
              >
                {/* Image */}
                <Box sx={{ width: 100, height: 100, flexShrink: 0 }}>
                  <img
                    src={`http://localhost:3333${product.image}`}
                    alt={product.title || product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 4 }}
                  />
                </Box>

                {/* Title and qty */}
                <Box sx={{ flex: 1, mx: 2 }}>
                  <Typography variant="h6">{product.title || product.name}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                    <IconButton onClick={() => handleQtyChange(product.id, qty - 1)}>
                      <Remove />
                    </IconButton>
                    <Typography>{qty}</Typography>
                    <IconButton onClick={() => handleQtyChange(product.id, qty + 1)}>
                      <Add />
                    </IconButton>
                  </Box>
                </Box>

                {/* Price and remove */}
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    ${((product.discountPrice || product.price) * qty).toFixed(2)}
                  </Typography>
                  {product.discountPrice && (
                    <Typography variant="body2" sx={{ textDecoration: 'line-through', color: '#888' }}>
                      ${(product.price * qty).toFixed(2)}
                    </Typography>
                  )}
                  <IconButton onClick={() => dispatch(removeFromCart(product.id))}>
                    <Close />
                  </IconButton>
                </Box>
              </Paper>
            ))
          )}
        </Paper>

       
        <Paper
          sx={{
            flex: 3,
            p: 3,
            bgcolor: '#f5f5f5',
            borderRadius: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            maxHeight: '80vh',
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            Order Details
          </Typography>
          <Typography>
            {totalItems} Item{totalItems > 1 ? 's' : ''} Total
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            ${totalPrice.toFixed(2)}
          </Typography>

          {/* Поля ввода */}
          <TextField fullWidth label="Name" variant="outlined" sx={{ bgcolor: '#fff' }} />
          <TextField fullWidth label="Phone" variant="outlined" sx={{ bgcolor: '#fff' }} />
          <TextField fullWidth label="E-mail" variant="outlined" sx={{ bgcolor: '#fff' }} />

          <Button fullWidth variant="contained" color="primary">
            Order
          </Button>
        </Paper>
      </Box>
    </Container>
  );
}







