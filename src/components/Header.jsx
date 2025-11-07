import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Badge } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Header() {
  const items = useSelector(state => state.cart.items);
  const totalCount = items.reduce((sum, i) => sum + i.qty, 0); 

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Typography variant="h6" component={Link} to="/" sx={{ textDecoration: 'none', color: 'inherit' }}>
            Pet Shop
          </Typography>
          <Typography component={Link} to="/categories" sx={{ textDecoration: 'none', color: 'inherit', ml: 2 }}>Categories</Typography>
          <Typography component={Link} to="/products" sx={{ textDecoration: 'none', color: 'inherit', ml: 2 }}>All products</Typography>
          <Typography component={Link} to="/sales" sx={{ textDecoration: 'none', color: 'inherit', ml: 2 }}>Sales</Typography>
        </div>
        <IconButton color="inherit" component={Link} to="/cart">
          <Badge badgeContent={totalCount} color="secondary">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}




