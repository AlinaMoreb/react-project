import React from 'react';
import { Container, Grid, Typography, Box, Paper } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

export default function Footer() {
  return (
    <Box sx={{ mt: 6, mb: 6 }}>
      <Container maxWidth="lg">
        {/* Заголовок */}
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 4 }}>
          Contact
        </Typography>

        {/* Контакты */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={7} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Paper
              elevation={0}
              sx={{ flex: 1, p: 3, borderRadius: 3, bgcolor: '#f2f2f2', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
            >
              <Typography variant="body2" sx={{ color: '#888', mb: 1 }}>Phone</Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>+49 123 456 789</Typography>
            </Paper>
            <Paper
              elevation={0}
              sx={{ flex: 1, p: 3, borderRadius: 3, bgcolor: '#f2f2f2', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
            >
              <Typography variant="body2" sx={{ color: '#888', mb: 1 }}>Address</Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Balßstraße 9, 12345 Berlin, Germany</Typography>
            </Paper>
          </Grid>


          <Grid item xs={12} md={5} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Paper
              elevation={0}
              sx={{ flex: 1, p: 3, borderRadius: 3, bgcolor: '#f2f2f2', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
            >
              <Typography variant="body2" sx={{ color: '#888', mb: 1 }}>Socials</Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                  <InstagramIcon fontSize="large" />
                </a>
                <a href="https://wa.me/49123456789" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon fontSize="large" />
                </a>
              </Box>
            </Paper>
            <Paper
              elevation={0}
              sx={{ flex: 1, p: 3, borderRadius: 3, bgcolor: '#f2f2f2', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
            >
              <Typography variant="body2" sx={{ color: '#888', mb: 1 }}>Working Hours</Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>24 hours a day</Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Карта */}
        <Box sx={{ mt: 5, borderRadius: 3, overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <iframe
            title="Google Maps"
            src="https://www.google.com/maps?q=Balßstraße%209,%20Berlin,%20Germany&output=embed"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </Box>
      </Container>
    </Box>
  );
}



