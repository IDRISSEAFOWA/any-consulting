import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Avatar,
  Chip,
} from '@mui/material';
import {
  ExpandMore,
  Code,
  IntegrationInstructions,
  SupportAgent,
  Computer,
  PhoneAndroid,
  CheckCircle,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const AccordionServices: React.FC = () => {
  const [expanded, setExpanded] = useState<string | false>(false);

  const services = [
    {
      id: 'panel1',
      icon: <Code />,
      title: 'Développement Logiciel',
      subtitle: 'Applications sur mesure',
      description: 'Nous créons des applications web et mobiles personnalisées adaptées à vos besoins spécifiques. Notre expertise couvre les technologies modernes : React, Node.js, Python, et bien plus encore.',
      features: [
        'Applications web progressives (PWA)',
        'Applications mobiles natives et hybrides',
        'API REST et GraphQL',
        'Architecture microservices',
        'Intégration CI/CD'
      ],
      color: '#006b71',
    },
    {
      id: 'panel2',
      icon: <IntegrationInstructions />,
      title: 'Intégration Solution Informatique',
      subtitle: 'Systèmes interconnectés',
      description: 'Intégration transparente de vos systèmes existants avec de nouvelles solutions pour optimiser vos processus métier et améliorer la productivité.',
      features: [
        'Migration cloud',
        'Intégration ERP/CRM',
        'Connecteurs personnalisés',
        'Automatisation des processus',
        'Synchronisation multi-plateformes'
      ],
      color: '#008d93',
    },
    {
      id: 'panel3',
      icon: <SupportAgent />,
      title: 'Prestation Service Informatique',
      subtitle: 'Support 24/7',
      description: 'Support technique complet et maintenance proactive pour garantir la continuité de vos activités et la sécurité de vos données.',
      features: [
        'Support technique 24/7',
        'Maintenance préventive',
        'Sauvegarde et récupération',
        'Sécurité et surveillance',
        'Formation des équipes'
      ],
      color: '#004d52',
    },
    {
      id: 'panel4',
      icon: <Computer />,
      title: 'Vente Matériel Informatique',
      subtitle: 'Équipements de qualité',
      description: 'Fourniture d\'équipements informatiques performants avec garantie et support technique pour les entreprises et particuliers.',
      features: [
        'Ordinateurs portables et de bureau',
        'Serveurs et infrastructure',
        'Périphériques et accessoires',
        'Configuration sur mesure',
        'Garantie étendue'
      ],
      color: '#008d93',
    },
    {
      id: 'panel5',
      icon: <PhoneAndroid />,
      title: 'Vente Téléphone et Accessoires',
      subtitle: 'Communication mobile',
      description: 'Large sélection de smartphones, tablettes et accessoires pour répondre à tous vos besoins de communication mobile.',
      features: [
        'Smartphones dernière génération',
        'Tablettes et hybrides',
        'Accessoires mobiles',
        'Forfaits téléphoniques',
        'Reprise et recyclage'
      ],
      color: '#006b71',
    },
    {
      id: 'panel6',
      icon: <Computer />,
      title: 'Vente Matériel et Accessoire Vidéo Surveillance',
      subtitle: 'Sécurité avancée',
      description: 'Solutions complètes de vidéosurveillance pour sécuriser vos locaux et protéger vos biens avec des équipements de haute qualité.',
      features: [
        'Caméras IP et analogiques',
        'Systèmes DVR/NVR',
        'Détection de mouvement',
        'Surveillance à distance',
        'Installation et maintenance'
      ],
      color: '#008d93',
    },
    {
      id: 'panel7',
      icon: <IntegrationInstructions />,
      title: 'Vente Matériel et Accessoire Téléphonie IP',
      subtitle: 'Communication professionnelle',
      description: 'Équipements de téléphonie IP pour une communication fluide et professionnelle au sein de votre entreprise.',
      features: [
        'Téléphones IP professionnels',
        'Centrales téléphoniques (PBX)',
        'Passerelles VoIP',
        'Casques et accessoires',
        'Configuration et support'
      ],
      color: '#004d52',
    },
  ];

  const handleChange = (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box
      id="services"
      sx={{
        py: { xs: 5, md: 8 },
        background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)',
        position: 'relative',
      }}
    >
      <Container maxWidth="xl">
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Chip
              label="🎯 Nos Expertises"
              sx={{
                mb: 3,
                background: 'rgb(235, 243, 243)',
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
              Services Complets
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
              Des solutions adaptées à chaque besoin spécifique
            </Typography>
          </motion.div>
        </Box>

        {/* Accordion Services */}
        <Box sx={{ maxWidth: 900, mx: 'auto' }}>
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
            >
              <Accordion
                expanded={expanded === service.id}
                onChange={handleChange(service.id)}
                sx={{
                  mb: 2,
                  background: '#006b710D',
                  border: '1px solid #006b714D',
                  borderRadius: 2,
                  '&:before': {
                    display: 'none',
                  },
                  '&.Mui-expanded': {
                    background: '#006b711A',
                    border: '1px solid #006b71',
                    boxShadow: '0 8px 30px #006b714D',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMore sx={{ color: service.color }} />}
                  sx={{
                    px: 3,
                    py: 2,
                    '& .MuiAccordionSummary-content': {
                      margin: 0,
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, width: '100%' }}>
                    <Avatar
                      sx={{
                        width: 50,
                        height: 50,
                        background: `linear-gradient(135deg, ${service.color} 0%, ${service.color}cc 100%)`,
                        boxShadow: `0 4px 15px ${service.color}40`,
                      }}
                    >
                      <Box sx={{ fontSize: '1.5rem', color: 'white' }}>
                        {service.icon}
                      </Box>
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          color: '#333333',
                          fontWeight: 'bold',
                          fontSize: '1.2rem',
                        }}
                      >
                        {service.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#006b71cc',
                          fontSize: '0.9rem',
                        }}
                      >
                        {service.subtitle}
                      </Typography>
                    </Box>
                  </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ px: 3, pb: 3 }}>
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'rgba(51, 51, 51, 0.8)',
                      lineHeight: 1.6,
                      mb: 3,
                      fontSize: '1rem',
                    }}
                  >
                    {service.description}
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    {service.features.map((feature, featureIndex) => (
                      <Box
                        key={featureIndex}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 2,
                          color: 'rgba(51, 51, 51, 0.9)',
                        }}
                      >
                        <CheckCircle
                          sx={{
                            fontSize: '1rem',
                            color: '#006b71',
                          }}
                        />
                        <Typography variant="body2" sx={{ fontSize: '0.95rem' }}>
                          {feature}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </AccordionDetails>
              </Accordion>
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default AccordionServices;
