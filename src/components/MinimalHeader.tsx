import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Container,
  Button,
} from '@mui/material';
import {
  Menu as MenuIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import NavigationDrawer from './NavigationDrawer';
import Logo from '../assets/Logo-rem.png';

interface MinimalHeaderProps {
  onNavigate: (section: string) => void;
}

const MinimalHeader: React.FC<MinimalHeaderProps> = ({ onNavigate }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  // const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 249, 250, 0.98) 100%)',
          backdropFilter: 'blur(15px)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          height: 64,
          zIndex: 1300,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ height: 64, py: 0 }}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              style={{ display: 'flex', alignItems: 'center', gap: 12 }}
            >
              <Box
                sx={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
                onClick={() => onNavigate('home')}
              >
                {/* <Box
                  sx={{
                 
                  
                    background: 'linear-gradient(135deg, #006b71 0%, #004d52 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 6px 20px rgba(0, 107, 113, 0.35)',
                    overflow: 'hidden',
                    transition: 'all 0.4s ease',
                  }}
                >
                  */}
                  <img
                    src={Logo}
                    alt="ANY Consulting"
                    style={{
                      width: '100%',
                      height: 80,
                      objectFit: 'cover',
                    }}
                  />
           
                {/* <Box display={'flex'} flexDirection={'column'}>
                  <Typography
                    variant="h6"
                    sx={{
                      color: '#006b71',
                      fontWeight: 'bold',
                      fontSize: '1.2rem',
                      lineHeight: 1,
                      letterSpacing: '-0.5px',
                    }}
                  >
                    ANY
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color:  'rgba(0, 107, 113, 0.85)',
                      fontSize: '0.65rem',
                      textTransform: 'uppercase',
                      letterSpacing: 2,
                      fontWeight: 600,
                    }}
                  >
                    Consulting
                  </Typography> 
                </Box>*/}
              </Box>
            </motion.div>

            <Box sx={{ flexGrow: 1 }} />

            {/* Desktop Navigation */}
            <Box sx={{ display: { xs: 'none', sm: 'flex' } }}>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              >
                {[
                  { label: 'Accueil', section: 'home' },
                  { label: 'Services', section: 'services' },
                  { label: 'Logiciels', section: 'software' },
                  { label: 'Contact', section: 'contact' },
                ].map((item) => (
                  <Button
                    key={item.label}
                    onClick={() => onNavigate(item.section)}
                    sx={{
                      color: '#333333',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      textTransform: 'none',
                      px: 2.5,
                      py: 1,
                      borderRadius: 2,
                      position: 'relative',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: 'rgba(0, 107, 113, 0.12)',
                        transform: 'translateY(-2px)',
                      },
                      '&:after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 0,
                        left: '50%',
                        transform: 'translateX(-50%) scaleX(0)',
                        width: '100%',
                        height: 2.5,
                        background: 'linear-gradient(90deg, #006b71 0%, #008d93 100%)',
                        transition: 'transform 0.3s ease',
                        borderRadius: 1,
                      },
                      '&:hover:after': {
                        transform: 'translateX(-50%) scaleX(1)',
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
                <Button
                  onClick={() => onNavigate('contact')}
                  sx={{
                    background: 'linear-gradient(135deg, #006b71 0%, #004d52 100%)',
                    color: 'white',
                    fontSize: '0.85rem',
                    fontWeight: 'bold',
                    textTransform: 'none',
                    px: 3,
                    py: 1,
                    borderRadius: 2.5,
                    ml: 2.5,
                    boxShadow: '0 6px 25px rgba(0, 107, 113, 0.4)',
                    border: 'none',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #008d93 0%, #006b71 100%)',
                      transform: 'translateY(-3px)',
                      boxShadow: '0 10px 35px rgba(0, 107, 113, 0.5)',
                    },
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  Demander un devis
                </Button>
              </motion.div>
            </Box>

            {/* Mobile Menu Button */}
            <Box sx={{ display: { xs: 'flex', sm: 'none' } }}>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <IconButton
                  onClick={handleDrawerToggle}
                  sx={{
                    color: '#006b71',
                    background: 'rgba(0, 107, 113, 0.12)',
                    backdropFilter: 'blur(15px)',
                    border: '1px solid rgba(0, 107, 113, 0.25)',
                    width: 42,
                    height: 42,
                    borderRadius: '10px',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      background: 'rgba(0, 107, 113, 0.18)',
                      transform: 'scale(1.08)',
                      boxShadow: '0 4px 15px rgba(0, 107, 113, 0.2)',
                    },
                  }}
                >
                  <MenuIcon sx={{ fontSize: '1.4rem' }} />
                </IconButton>
              </motion.div>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <NavigationDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onNavigate={onNavigate}
      />
    </>
  );
};

export default MinimalHeader;
