import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import errorImage from '../assets/error.svg'; 

export default function Error404() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        bgcolor: '#f9f9f9',
        px: 2,
      }}
    >
      
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '120px', sm: '180px', md: '220px' },
            fontWeight: 'bold',
            color: '#1976d2',
            lineHeight: 1,
          }}
        >
          4
        </Typography>

        <Box
          component="img"
          src={errorImage}
          alt="Error illustration"
          sx={{
            width: { xs: '100px', sm: '150px', md: '180px' },
            height: { xs: '100px', sm: '150px', md: '180px' },
            objectFit: 'contain',
            mx: { xs: 1, sm: 2 },
          }}
        />

        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '120px', sm: '180px', md: '220px' },
            fontWeight: 'bold',
            color: '#1976d2',
            lineHeight: 1,
          }}
        >
          4
        </Typography>
      </Box>

      
      <Typography variant="h3" sx={{ fontWeight: 'bold', mt: 3, color: '#000' }}>
        Page not found
      </Typography>

      <Typography
        variant="body1"
        sx={{
          mt: 1,
          mb: 3,
          color: '#555',
          maxWidth: '500px',
        }}
      >
        We’re sorry, the page you requested could not be found.
Please go back to the homepage.
      </Typography>

      {/* === Кнопка Go Home === */}
      <Button
        component={Link}
        to="/"
        variant="contained"
        color="primary"
        sx={{
          px: 4,
          py: 1.2,
          borderRadius: 2,
          fontSize: '1rem',
        }}
      >
        Go Home
      </Button>
    </Box>
  );
}

