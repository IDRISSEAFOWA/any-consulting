import React from 'react';
import {
  Box,
  Typography,
  Container,
} from '@mui/material';
import Logo from '../assets/Logo.png';

const FooterModern: React.FC = () => {
  

  return (
    <Box
      component="footer"
      sx={{
        background: 'linear-gradient(135deg, rgba(0, 107, 113) 0%, rgba(0, 77, 82) 100%)',
       
      }}
    >
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center' }}>
          {/* Logo */}
          <Box >
            <img
              src={Logo}
              alt="ANY Consulting"
              style={{
               
                objectFit: 'contain',
                filter: 'brightness(0) invert(1)',
              }}
            />
          </Box>
          
          {/* Company Info */}
          <Typography
            variant="h6"
            sx={{
              color: 'white',
              fontWeight: 'bold',
              mb: 2,
              fontSize: '1.5rem',
            }}
          >
            ANY CONSULTING
          </Typography>
          
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.8)',
              mb: 4,
              maxWidth: 600,
              mx: 'auto',
            }}
          >
            Soft & Hard Consulting - Solutions informatiques complètes pour votre transformation digitale
          </Typography>
          
          {/* Copyright */}
          <Typography 
            variant="body2" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.6)',
              fontSize: '0.875rem'
            }}
          >
            © 2026 ANY CONSULTING. Tous droits réservés.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default FooterModern;
