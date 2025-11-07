import React from 'react';
import { Container, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <Container sx={{ textAlign: 'center', pt: 6 }}>
      <Typography variant="h2">404</Typography>
      <Typography variant="h6">Page Not Found</Typography>
      <Button component={Link} to="/" variant="contained" sx={{ mt: 2 }}>Go Home</Button>
    </Container>
  );
}
