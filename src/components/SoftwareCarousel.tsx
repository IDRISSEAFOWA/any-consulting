import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  IconButton,
  Chip,
  Button,
  useTheme,
} from '@mui/material';
import {
  ArrowBack,
  ArrowForward,
  AccountBalance,
  PhoneAndroid,
  AttachMoney,
  CurrencyExchange,
  People,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const SoftwareCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const softwares = [
    {
      name: 'AnyBank',
      subtitle: 'Core Banking System',
      description: 'Solution bancaire complète pour la gestion des opérations financières, des comptes clients, et des transactions en temps réel.',
      features: ['Gestion des comptes', 'Transactions en temps réel', 'Rapports personnalisés', 'Sécurité renforcée'],
      icon: <AccountBalance />,
      color: '#006b71',
      gradient: 'linear-gradient(135deg, #006b71 0%, #004d52 100%)',
    },
    {
      name: 'AnyCollect',
      subtitle: 'Banque Mobile',
      description: 'Application mobile pour la gestion bancaire via smartphone avec toutes les fonctionnalités modernes de banking digital.',
      features: ['Paiements mobiles', 'Transfert d\'argent', 'Historique des transactions', 'Notifications push'],
      icon: <PhoneAndroid />,
      color: '#008d93',
      gradient: 'linear-gradient(135deg, #008d93 0%, #006b71 100%)',
    },
    {
      name: 'AnyMobile',
      subtitle: 'Cash In Cash Out',
      description: 'Solution de gestion des transactions cash pour les agents et points de vente avec suivi en temps réel.',
      features: ['Gestion des agents', 'Transactions cash', 'Rapports quotidiens', 'Balance automatique'],
      icon: <AttachMoney />,
      color: '#004d52',
      gradient: 'linear-gradient(135deg, #004d52 0%, #006b71 100%)',
    },
    {
      name: 'AnyXpressChange',
      subtitle: 'Gestion Bureau de Change',
      description: 'Système complet pour la gestion des opérations de change avec taux en temps réel et conformité réglementaire.',
      features: ['Taux en temps réel', 'Conformité AML', 'Gestion des devises', 'Rapports réglementaires'],
      icon: <CurrencyExchange />,
      color: '#008d93',
      gradient: 'linear-gradient(135deg, #008d93 0%, #004d52 100%)',
    },
    {
      name: 'AnyPaie&RH',
      subtitle: 'Gestion RH et Paie',
      description: 'Solution intégrée pour la gestion des ressources humaines et le traitement de la paie automatisé.',
      features: ['Gestion des employés', 'Calcul de la paie', 'Déclarations sociales', 'Tableaux de bord RH'],
      icon: <People />,
      color: '#006b71',
      gradient: 'linear-gradient(135deg, #006b71 0%, #008d93 100%)',
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % softwares.length);
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + softwares.length) % softwares.length);
  };

  const getVisibleCards = () => {
    const cards = [];
    for (let i = -1; i <= 1; i++) {
      const index = (currentIndex + i + softwares.length) % softwares.length;
      cards.push({ ...softwares[index], position: i });
    }
    return cards;
  };

  return (
    <Box
      id="software"
      sx={{
        py: { xs: 4, md: 6 },
        background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 50%, #f1f3f4 100%)',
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
          opacity: 0.05,
        }}
      >
        <motion.div
          style={{
            position: 'absolute',
            width: 800,
            height: 800,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #006b71 0%, #004d52 100%)',
            top: '-300px',
            left: '-300px',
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
      </Box>

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 5 } }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Chip
              label="💻 Nos Logiciels"
              sx={{
                mb: 3,
                background: 'rgba(0, 107, 113, 0.15)',
                color: '#006b71',
                fontWeight: 'bold',
                fontSize: '0.9rem',
                px: 3,
                py: 1,
                border: '1px solid #006b714D',
              }}
            />
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', md: '3rem' },
                fontWeight: 'bold',
                color: '#333333',
                mb: 3,
              }}
            >
              Solutions Logicielles
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: 'rgba(51, 51, 51, 0.7)',
                fontSize: { xs: '1rem', md: '1.15rem' },
                maxWidth: 600,
                mx: 'auto',
                lineHeight: 1.6,
              }}
            >
              Des applications métier développées pour optimiser vos processus
            </Typography>
          </motion.div>
        </Box>

        {/* Carousel Container */}
        <Box
          sx={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 4,
            py: { xs: 1.5, md: 3 },
          }}
        >
          {/* Navigation Buttons */}
          <IconButton
            onClick={handlePrevious}
            sx={{
              position: 'absolute',
              left: { xs: 10, md: 50 },
              zIndex: 2,
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid #006b7133',
              color: '#333333',
              width: 50,
              height: 50,
              '&:hover': {
                background: 'rgba(255, 255, 255, 0.2)',
                transform: 'scale(1.1)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            <ArrowBack />
          </IconButton>

          <IconButton
            onClick={handleNext}
            sx={{
              position: 'absolute',
              right: { xs: 10, md: 50 },
              zIndex: 2,
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid #006b7133',
              color: '#333333',
              width: 50,
              height: 50,
              '&:hover': {
                background: 'rgba(255, 255, 255, 0.2)',
                transform: 'scale(1.1)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            <ArrowForward />
          </IconButton>

          {/* Cards */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: { xs: 2, md: 4 }, width: '100%', maxWidth: 1200, mx: 'auto', position: 'relative' }}>
            {getVisibleCards().map((software, index) => {
              const isActive = software.position === 0;
              const isSide = Math.abs(software.position) === 1;
              
              return (
                <motion.div
                  key={`${software.name}-${software.position}`}
                  style={{
                    flexShrink: 0,
                  }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{
                    scale: isActive ? 1.05 : isSide ? 0.9 : 0.8,
                    opacity: isActive ? 1 : isSide ? 0.7 : 0.5,
                  }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <Card
                    sx={{
                      width: { xs: 240, sm: 260, md: 300 },
                      height: { xs: 340, sm: 360, md: 400 },
                      background: isActive 
                        ? 'rgba(255, 255, 255, 0.1)'
                        : 'rgba(255, 255, 255, 0.05)',
                      backdropFilter: 'blur(20px)',
                      border: isActive 
                        ? `2px solid ${software.color}`
                        : `1px solid ${software.color}40`,
                      borderRadius: 3,
                      cursor: isActive ? 'default' : 'pointer',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: 'rgba(255, 255, 255, 0.15)',
                        transform: 'translateY(-5px)',
                        boxShadow: `0 20px 40px ${software.color}30`,
                      },
                    }}
                    onClick={() => !isActive && setCurrentIndex((currentIndex + software.position + softwares.length) % softwares.length)}
                  >
                    <CardContent sx={{ p: 4, height: '100%', display: 'flex', flexDirection: 'column' }}>
                      {/* Icon */}
                      <Box sx={{ textAlign: 'center', mb: 3 }}>
                        <Avatar
                          sx={{
                            width: 80,
                            height: 80,
                            background: 'linear-gradient(135deg, #006b71 0%, #004d52 100%)',
                            boxShadow: '0 8px 25px #006b7140',
                            mx: 'auto',
                          }}
                        >
                          <Box sx={{ fontSize: '2rem', color: 'white' }}>
                            {software.icon}
                          </Box>
                        </Avatar>
                      </Box>

                      {/* Content */}
                      <Box sx={{ textAlign: 'center', flexGrow: 1 }}>
                        <Typography
                          variant="h5"
                          sx={{
                            color: '#333333',
                            fontWeight: 'bold',
                            mb: 1,
                            fontSize: '1.5rem',
                          }}
                        >
                          {software.name}
                        </Typography>
                        <Typography
                          variant="subtitle2"
                          sx={{
                            color: '#006b71CC',
                            mb: 2,
                            fontSize: '1rem',
                          }}
                        >
                          {software.subtitle}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'rgba(51, 51, 51, 0.8)',
                            lineHeight: 1.5,
                            mb: 3,
                            fontSize: '0.9rem',
                          }}
                        >
                          {software.description}
                        </Typography>

                        {/* Features */}
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                          {software.features.slice(0, 2).map((feature, featureIndex) => (
                            <Box
                              key={featureIndex}
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                color: 'rgba(51, 51, 51, 0.7)',
                                fontSize: '0.85rem',
                              }}
                            >
                              <Box
                                sx={{
                                  width: 4,
                                  height: 4,
                                  borderRadius: '50%',
                                  background: software.color,
                                }}
                              />
                              {feature}
                            </Box>
                          ))}
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </Box>
        </Box>

        {/* Indicators */}
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 5 }}>
          {softwares.map((_, index) => (
            <Box
              key={index}
              sx={{
                width: currentIndex === index ? 24 : 8,
                height: 8,
                borderRadius: 4,
                background: currentIndex === index 
                  ? 'linear-gradient(135deg, #006b71 0%, #004d52 100%)'
                  : 'rgba(0, 107, 113, 0.2)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </Box>

        {/* CTA */}
        <Box sx={{ textAlign: 'center', py: { xs: 3, md: 4 }, px: { xs: 2, md: 3 }, background: 'linear-gradient(135deg, rgba(0, 107, 113, 0.1) 0%, rgba(0, 77, 82, 0.06) 100%)', borderRadius: 3, border: '1px solid rgba(0, 107, 113, 0.2)' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h5"
              sx={{
                color: '#006b71',
                fontWeight: 'bold',
                mb: 1.5,
                fontSize: { xs: '1.1rem', md: '1.4rem' },
              }}
            >
              Intéressez-vous par nos solutions ?
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: 'rgba(31, 41, 55, 0.75)',
                fontSize: { xs: '0.9rem', md: '1rem' },
                mb: 2,
              }}
            >
              Contactez-nous pour une démonstration personnalisée
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={{
                background: 'linear-gradient(135deg, #006b71 0%, #004d52 100%)',
                color: 'white',
                fontWeight: 'bold',
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                borderRadius: 2,
                boxShadow: '0 8px 25px rgba(0, 107, 113, 0.3)',
                textTransform: 'none',
                '&:hover': {
                  background: 'linear-gradient(135deg, #008d93 0%, #006b71 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 35px rgba(0, 107, 113, 0.4)',
                },
                transition: 'all 0.3s ease',
              }}
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Nous contacter
            </Button>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
};

export default SoftwareCarousel;
