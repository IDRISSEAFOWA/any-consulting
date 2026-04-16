import React, { useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
  Divider,
  Avatar,
} from '@mui/material';
import {
  Close,
  Home,
  Business,
  Computer,
  Phone,
  Menu,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

interface NavigationDrawerProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (section: string) => void;
}

const NavigationDrawer: React.FC<NavigationDrawerProps> = ({ open, onClose, onNavigate }) => {
  const theme = useTheme();

  const menuItems = [
    { icon: <Home />, text: 'Accueil', section: 'home' },
    { icon: <Business />, text: 'Services', section: 'services' },
    { icon: <Computer />, text: 'Logiciels', section: 'software' },
    { icon: <Phone />, text: 'Contact', section: 'contact' },
  ];

  const handleNavigate = (section: string) => {
    onNavigate(section);
    onClose();
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: 320,
          background: 'linear-gradient(180deg, rgba(0, 107, 113) 0%, rgba(0, 77, 82) 100%)',
          border: 'none',
        },
      }}
    >
      <Box sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar
              sx={{
                width: 50,
                height: 50,
                background: 'linear-gradient(135deg, #bfd8da 0%, #b2e0e4 100%)',
                boxShadow: '0 4px 20px rgb(107, 172, 175)',
              }}
            >
              <Menu sx={{ color: 'white' }} />
            </Avatar>
            <Box display="flex" >
              {/* <Typography
                variant="h6">
                ANY
              </Typography>
                <Typography variant='subtitle1'>
                  CONSULTING
                </Typography> */}
              
            </Box>
          </Box>
          <IconButton onClick={onClose} sx={{ color: 'white' }}>
            <Close />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 3, borderColor: 'rgba(255, 255, 255, 0.1)' }} />

        {/* Navigation Items */}
        <List sx={{ flexGrow: 1 }}>
          {menuItems.map((item, index) => (
            <motion.div
              key={item.section}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
            >
              <ListItem disablePadding sx={{ mb: 1 }}>
                <ListItemButton
                  onClick={() => handleNavigate(item.section)}
                  sx={{
                    borderRadius: 2,
                    py: 2,
                    px: 2,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: '#006b71',
                      transform: 'translateX(5px)',
                    },
                  }}
                >
                  <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    primaryTypographyProps={{
                      sx: {
                        color: 'white',
                        fontWeight: 500,
                        fontSize: '1rem',
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            </motion.div>
          ))}
        </List>

        {/* Footer */}
        <Box sx={{ mt: 'auto', pt: 2 }}>
          <Divider sx={{ mb: 2, borderColor: 'rgba(255, 255, 255, 0.1)' }} />
          <Typography
            variant="caption"
            sx={{
              color: 'rgba(1, 92, 95, 0.97)',
              textAlign: 'center',
              display: 'block',
              fontSize: '0.75rem',
            }}
          >
            Soft & Hard Consulting
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: 'rgb(1, 94, 81)',
              textAlign: 'center',
              display: 'block',
              fontSize: '0.7rem',
            }}
          >
            © 2026 Tous droits réservés
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
};

export default NavigationDrawer;
