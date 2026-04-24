import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
  Chip,
  Avatar,
} from '@mui/material';
import {
  Email,
  Phone,
  LocationOn,
  Send,
  Business,
  SupportAgent,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  const contactInfo = [
    {
      icon: <Email />,
      label: 'Email',
      value: 'contact@anyconsultings.com',
    },
    {
      icon: <Phone />,
      label: 'Téléphone',
      value: '+237 675 94 90 94',
    },
    {
      icon: <LocationOn />,
      label: 'Adresse',
      value: 'Douala - Cameroun - Ngoma pk16',
    },
  ];

  const services = [
    'Développement Logiciel',
    'Intégration Solution',
    'Service Informatique',
    'Vente Matériel',
    'Vente Téléphone',
    'Vente Matériel Vidéo Surveillance',
    'Vente Matériel Téléphonie IP',
    'Autre',
  ];

  return (
    <Box
      id="contact"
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
              label="📞 Contactez-nous"
              sx={{
                mb: 3,
                background: '#ffffff',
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
              Parlons de votre projet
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
              Notre équipe est prête à transformer vos idées en réalité
            </Typography>
          </motion.div>
        </Box>

        <Grid container spacing={6}>
          {/* Contact Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Paper
                component="form"
                onSubmit={handleSubmit}
                sx={{
                  p: { xs: 2.5, md: 4 },
                  background: 'rgb(255, 255, 255)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid #0a8b92a6',
                  borderRadius: 3,
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    color: '#333333',
                    fontWeight: 'bold',
                    mb: 4,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                  }}
                >
                  <Business sx={{ color: '#006b71' }} />
                  Envoyez-nous un message
                </Typography>

                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Nom complet"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#333333',
                          '& fieldset': {
                            borderColor: '#006b7133',
                          },
                          '&:hover fieldset': {
                            borderColor: '#006b7180',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#006b71',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: 'rgba(51, 51, 51, 0.7)',
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#006b71',
                        },
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#333333',
                          '& fieldset': {
                            borderColor: '#006b7133',
                          },
                          '&:hover fieldset': {
                            borderColor: '#006b7180',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#006b71',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: 'rgba(51, 51, 51, 0.7)',
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#006b71',
                        },
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Téléphone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#333333',
                          '& fieldset': {
                            borderColor: '#006b7133',
                          },
                          '&:hover fieldset': {
                            borderColor: '#006b7180',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#006b71',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: 'rgba(51, 51, 51, 0.7)',
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#006b71',
                        },
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Entreprise"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#333333',
                          '& fieldset': {
                            borderColor: '#006b7133',
                          },
                          '&:hover fieldset': {
                            borderColor: '#006b7180',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#006b71',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: 'rgba(51, 51, 51, 0.7)',
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#006b71',
                        },
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      select
                      label="Service intéressé"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      required
                      SelectProps={{
                        native: true,
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#333333',
                          '& fieldset': {
                            borderColor: '#006b7133',
                          },
                          '&:hover fieldset': {
                            borderColor: '#006b7180',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#006b71',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: 'rgba(51, 51, 51, 0.7)',
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#006b71',
                        },
                        '& .MuiSelect-select': {
                          color: '#333333',
                        },
                      }}
                    >
                      <option value="">Sélectionnez un service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="Message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      multiline
                      rows={5}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#333333',
                          '& fieldset': {
                            borderColor: '#006b7133',
                          },
                          '&:hover fieldset': {
                            borderColor: '#006b7180',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#006b71',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: 'rgba(51, 51, 51, 0.7)',
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#006b71',
                        },
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        endIcon={<Send />}
                        fullWidth
                        sx={{
                          background: 'linear-gradient(135deg, #006b71 0%, #004d52 100%)',
                          color: 'white',
                          fontWeight: 'bold',
                          px: 4,
                          py: 2,
                          fontSize: '1.1rem',
                          borderRadius: 2,
                          boxShadow: '0 8px 25px #006b7140',
                          textTransform: 'none',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #004d52 0%, #006b71 100%)',
                            transform: 'translateY(-3px)',
                            boxShadow: '0 12px 35px #006b7199',
                          },
                          transition: 'all 0.3s ease',
                        }}
                      >
                        Envoyer le message
                      </Button>
                    </motion.div>
                  </Grid>
                </Grid>
              </Paper>
            </motion.div>
          </Grid>

          {/* Contact Info */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ pl: { xs: 0, md: 4 } }}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Paper
                  sx={{
                    p: 4,
                    background: '#006b711A',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid #006b714D',
                    borderRadius: 3,
                    mb: 4,
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      color: '#333333',
                      fontWeight: 'bold',
                      mb: 3,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                    }}
                  >
                    <SupportAgent sx={{ color: '#006b71' }} />
                    Informations de contact
                  </Typography>

                  {contactInfo.map((info, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 3,
                        mb: 3,
                        p: 2,
                        borderRadius: 2,
                        background: 'rgba(255, 255, 255, 0.9)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          background: '#006b711A',
                          transform: 'translateX(5px)',
                        },
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 40,
                          height: 40,
                          background: '#006b7133',
                          color: '#006b71',
                          flexShrink: 0,
                        }}
                      >
                        {info.icon}
                      </Avatar>
                      <Box>
                        <Typography
                          variant="subtitle2"
                          sx={{
                            color: 'rgba(51, 51, 51, 0.7)',
                            fontSize: '0.9rem',
                            mb: 0.5
                          }}
                        >
                          {info.label}
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{
                            color: '#333333',
                            fontWeight: 500,
                            fontSize: '1rem',
                          }}
                        >
                          {info.value}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Paper>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <Paper
                  sx={{
                    p: 4,
                    background: 'linear-gradient(135deg, #8fc49c1a 0%, #004d521A 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid #006b714D',
                    borderRadius: 3,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      color: '#333333',
                      fontWeight: 'bold',
                      mb: 2,
                    }}
                  >
                    Horaires d'ouverture
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'rgba(85, 85, 85, 0.98)',
                      lineHeight: 1.6,
                    }}
                  >
                    Lundi - Vendredi: 8h00 - 18h00<br />
                    Samedi: 9h00 - 15h00<br />
                    Dimanche: Fermé
                  </Typography>
                </Paper>
              </motion.div>
            </Box>
          </Grid>
      </Grid>
      </Container>
    </Box>
  );
};

export default ContactForm;
