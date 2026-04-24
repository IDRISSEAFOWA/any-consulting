import React from 'react';
import {
  Box,
  Typography,
  Container,
  IconButton,
} from '@mui/material';
import Logo from '../assets/Logo.png';
import {
  Email,
  Phone,
  LocationOn,
  Facebook,
  Twitter,
  LinkedIn,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const MinimalFooter: React.FC = () => {
  const socialLinks = [
    { icon: <Facebook />, label: 'Facebook' },
    { icon: <Twitter />, label: 'Twitter' },
    { icon: <LinkedIn />, label: 'LinkedIn' },
  ];

  return (
    <Box
      component="footer"
      sx={{
        background: 'linear-gradient(180deg, #ffffff 0%, #f8f9fa 50%, #f1f3f4 100%)',
        py: { xs: 5, md: 7 },
        borderTop: '2px solid rgba(0, 107, 113, 0.1)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <Box
        sx={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          opacity: 0.04,
        }}
      >
        <motion.div
          style={{
            position: 'absolute',
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #006b71 0%, #004d52 100%)',
            top: '-250px',
            right: '-150px',
          }}
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          style={{
            position: 'absolute',
            width: 300,
            height: 300,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #008d93 0%, #006b71 100%)',
            bottom: '-100px',
            left: '-100px',
          }}
          animate={{
            rotate: [360, 0],
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </Box>

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: { xs: 3, md: 6 },
            mb: { xs: 4, md: 6 },
          }}
        >
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Box>
              <Box
                sx={{
                
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #006b71 0%, #004d52 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 35px rgba(0, 107, 113, 0.5)',
                  overflow: 'hidden',
                  mb: 3,
                  border: '2px solid rgba(255, 255, 255, 0.4)',
                }}
              >
                <img
                  src={Logo}
                  alt="ANY Consulting"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </Box>
          
              <Typography
                variant="body2"
                sx={{
                  color: 'rgba(51, 51, 51, 0.65)',
                  lineHeight: 1.7,
                  fontSize: '1.2rem',
                }}
              >
                Votre partenaire technologique pour la transformation digitale. 
                Des solutions innovantes pour votre croissance.
              </Typography>
            </Box>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Box>
              <Typography
                variant="h6"
                sx={{
                  color: '#333333',
                  fontWeight: 'bold',
                  mb: 3,
                  fontSize: { xs: '1.1rem', md: '1.2rem' },
                }}
              >
                Services
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {[
                  'Développement Logiciel',
                  'Intégration Solution',
                  'Service Informatique',
                  'Vente Matériel',
                  'Vente Téléphone',
                  'Vente Matériel Vidéo Surveillance',
                  'Vente Matériel Téléphonie IP',
                ].map((service, index) => (
                  <Typography
                    key={index}
                    variant="body2"
                    sx={{
                      color: 'rgba(51, 51, 51, 0.7)',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                    color: '#006b71',
                    transform: 'translateX(8px)',
                  },
                  fontSize: '0.95rem',
                  fontWeight: 500,
                }}
              >
                {service}
              </Typography>
                ))}
              </Box>
            </Box>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Box>
              <Typography
                variant="h6"
                sx={{
                  color: '#333333',
                  fontWeight: 'bold',
                  mb: 3,
                  fontSize: { xs: '1.1rem', md: '1.2rem' },
                }}
              >
                Contact
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Email sx={{ color: '#006b71', fontSize: '1.3rem' }} />
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'rgba(51, 51, 51, 0.75)',
                      fontSize: '0.95rem',
                      fontWeight: 500,
                    }}
                  >
                    contact@anyconsultings.com
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Phone sx={{ color: '#006b71', fontSize: '1.3rem' }} />
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'rgba(51, 51, 51, 0.75)',
                      fontSize: '0.95rem',
                      fontWeight: 500,
                    }}
                  >
                    +237 675 94 90 94
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <LocationOn sx={{ color: '#006b71', fontSize: '1.3rem' }} />
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'rgba(51, 51, 51, 0.75)',
                      fontSize: '0.95rem',
                      fontWeight: 500,
                    }}
                  >
                    Douala - Cameroun - Ngoma pk16
                  </Typography>
                </Box>
              </Box>

              {/* Social Links */}
              <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                {socialLinks.map((social) => (
                  <motion.div
                    key={social.label}
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <IconButton
                      size="small"
                      sx={{
                        width: 40,
                        height: 40,
                        background: 'linear-gradient(135deg, rgba(0, 107, 113, 0.1) 0%, rgba(0, 107, 113, 0.05) 100%)',
                        color: '#006b71',
                        border: '1.5px solid rgba(0, 107, 113, 0.2)',
                        borderRadius: 2,
                        '&:hover': {
                          background: 'linear-gradient(135deg, #006b71 0%, #004d52 100%)',
                          color: 'white',
                          border: '1.5px solid #006b71',
                          boxShadow: '0 6px 20px rgba(0, 107, 113, 0.3)',
                        },
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    >
                      {social.icon}
                    </IconButton>
                  </motion.div>
                ))}
              </Box>
            </Box>
          </motion.div>
        </Box>

        {/* Bottom Bar */}
        <Box
          sx={{
            pt: { xs: 3, md: 4 },
            borderTop: '1px solid rgba(0, 107, 113, 0.12)',
            textAlign: 'center',
          }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(51, 51, 51, 0.55)',
                fontSize: '0.85rem',
                fontWeight: 500,
              }}
            >
              © 2026 ANY CONSULTING. Tous droits réservés. | Soft & Hard Consulting
            </Typography>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
};

export default MinimalFooter;
