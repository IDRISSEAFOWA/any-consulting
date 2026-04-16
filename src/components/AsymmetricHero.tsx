import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Avatar,
  Chip,
} from '@mui/material';
import {
  ArrowForward,
  Code,
  Speed,
  Security,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import LogoRem from '../assets/Logo-rem.png';

const AsymmetricHero: React.FC = () => {
  const features = [
    { icon: <Code />, text: 'Code sur mesure' },
    { icon: <Speed />, text: 'Performance' },
    { icon: <Security />, text: 'Sécurité' },
  ];

  return (
    <Box
      id="home"
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 50%, #ffffff 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        pt: 8,
      }}
    >
      {/* Background geometric elements */}
      <Box
        sx={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          opacity: 0.1,
        }}
      >
        <motion.div
          style={{
            position: 'absolute',
            width: 600,
            height: 600,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(0, 107, 113, 0.3) 0%, rgba(0, 77, 82, 0.3) 100%)',
            top: '-200px',
            right: '-200px',
          }}
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          style={{
            position: 'absolute',
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(248, 249, 250, 0.1) 100%)',
            bottom: '-150px',
            left: '-150px',
          }}
          animate={{
            rotate: [360, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </Box>

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' },
            gap: 5,
            alignItems: 'center',
            minHeight: 'calc(100vh - 140px)',
          }}
        >
          {/* Left Content */}
          <Box sx={{ maxWidth: { xs: '100%', md: '600px' } }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.5rem', lg: '4rem' },
                  fontWeight: '900',
                  color: '#006b71',
                }}
              >
                ANY
                <Typography
                  component="span"
                  sx={{
                    fontWeight: '900',
                    color: '#006b71',
                    // background: 'linear-gradient(135deg, #006b71 0%, #008d93 100%)',
                  }}
                >
                  CONSULTING
                </Typography>
              </Typography>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Typography
                variant="h6"
                sx={{
                  color: 'rgba(31, 41, 55, 0.7)',
                  fontSize: { xs: '0.95rem', sm: '1rem', md: '1.15rem' },
                  mb: { xs: 2.5, md: 3 },
                  fontWeight: '400',
                  lineHeight: 1.6,
                }}
              >
                Soft & Hard Consulting - Solutions informatiques complètes pour votre transformation digitale
              </Typography>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Box 
                sx={{ 
                  display: 'grid', 
                  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                  gap: { xs: 1.2, sm: 1.5, md: 2 },
                  mb: { xs: 3, md: 4 },
                }}
              >
                {features.map((feature, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: { xs: 1.5, md: 2 },
                    }}
                  >
                    <Avatar
                      sx={{
                        width: { xs: 32, md: 36 },
                        height: { xs: 32, md: 36 },
                        background: 'linear-gradient(135deg, rgba(0, 107, 113, 0.15) 0%, rgba(0, 107, 113, 0.08) 100%)',
                        border: '1px solid rgba(0, 107, 113, 0.25)',
                      }}
                    >
                      <Box sx={{ color: '#006b71', fontSize: { xs: '1rem', md: '1.2rem' } }}>
                        {feature.icon}
                      </Box>
                    </Avatar>
                    <Typography 
                      variant="body1" 
                      sx={{ 
                        fontWeight: 500,
                        fontSize: { xs: '0.85rem', md: '0.95rem' },
                        color: 'rgba(31, 41, 55, 0.85)',
                      }}
                    >
                      {feature.text}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForward />}
                sx={{
                  background: 'linear-gradient(135deg, #006b71 0%, #004d52 100%)',
                  color: 'white',
                  fontWeight: 'bold',
                  px: { xs: 2.5, md: 3.5 },
                  py: { xs: 1.25, md: 1.75 },
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  borderRadius: 2,
                  boxShadow: '0 10px 30px rgba(0, 107, 113, 0.25)',
                  textTransform: 'none',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #008d93 0%, #006b71 100%)',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 15px 40px rgba(0, 107, 113, 0.35)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Explorer nos solutions
              </Button>
            </motion.div>
          </Box>

          {/* Right Visual Element */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              style={{
                position: 'relative',
              }}
            >
              <Avatar
                sx={{
                  width: { xs: 250, md: 300, lg: 350 },
                  height: { xs: 250, md: 300, lg: 350 },
                  background: 'linear-gradient(135deg, rgba(0, 107, 113, 0.1) 0%, rgba(0, 77, 82, 0.1) 100%)',
                  border: '2px solid rgba(0, 107, 113, 0.3)',
                  boxShadow: '0 20px 60px rgba(0, 107, 113, 0.3)',
                  backdropFilter: 'blur(10px)',
                  padding: 2,
                }}
              >
                <img
                  src={LogoRem}
                  alt="ANY Consulting"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                  }}
                />
              </Avatar>

              {/* Floating elements */}
              {[
                { top: '10%', right: '10%', delay: 0 },
                { bottom: '15%', left: '5%', delay: 0.3 },
                { top: '50%', right: '5%', delay: 0.6 },
              ].map((pos, index) => (
                <motion.div
                  key={index}
                  style={{
                    position: 'absolute',
                    top: pos.top,
                    right: pos.right,
                    bottom: pos.bottom,
                    left: pos.left,
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    delay: pos.delay + 0.8,
                    duration: 0.5,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 50,
                      height: 50,
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    <Box sx={{ color: '#006b71', fontSize: '1.2rem' }}>
                      {index === 0 ? <Speed /> : index === 1 ? <Security /> : <Code />}
                    </Box>
                  </Avatar>
                </motion.div>
              ))}
            </motion.div>
          </Box>
        </Box>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: 30,
          left: '50%',
          transform: 'translateX(-50%)',
        }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Box
          sx={{
            width: 30,
            height: 50,
            border: '2px solid #006b7180',
            borderRadius: 15,
            display: 'flex',
            justifyContent: 'center',
            pt: 2,
          }}
        >
          <Box
            sx={{
              width: 4,
              height: 10,
              backgroundColor: '#006b71',
              borderRadius: 2,
            }}
          />
        </Box>
      </motion.div>
    </Box>
  );
};

export default AsymmetricHero;
