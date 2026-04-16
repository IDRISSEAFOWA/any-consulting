import React, { useEffect, useState } from 'react';
import { ThemeProvider, CssBaseline, styled } from '@mui/material';
import { KeyboardArrowUp } from '@mui/icons-material';

import modernTheme from '../theme/modernTheme';
import MinimalHeader from '../components/MinimalHeader';
import AsymmetricHero from '../components/AsymmetricHero';
import AccordionServices from '../components/AccordionServices';
import SoftwareCarousel from '../components/SoftwareCarousel';
import ContactForm from '../components/ContactForm';
import MinimalFooter from '../components/MinimalFooter';

const ScrollToTopButton = styled('button')({
  position: 'fixed',
  bottom: '30px',
  right: '30px',
  width: '56px',
  height: '56px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, rgba(0, 107, 113) 0%, rgba(0, 77, 82) 100%)',
  border: 'none',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 8px 25px rgba(0, 107, 113, 0.3)',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  opacity: 0,
  visibility: 'hidden',
  transform: 'translateY(20px)',
  zIndex: 1000,
  color: 'white',
  '&.visible': {
    opacity: 1,
    visibility: 'visible',
    transform: 'translateY(0)',
  },
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 12px 35px rgba(0, 107, 113, 0.4)',
  },
});

const HomePageModern: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ThemeProvider theme={modernTheme}>
      <CssBaseline />
      <div className="page-content">
        <MinimalHeader onNavigate={handleNavigate} />
        
        <div id="home">
          <AsymmetricHero />
        </div>
        
        <div id="services">
          <AccordionServices />
        </div>
        
        <div id="software">
          <SoftwareCarousel />
        </div>
        
        <div id="contact">
          <ContactForm />
        </div>
        
        <MinimalFooter />
        
        {/* Scroll to Top Button */}
        <ScrollToTopButton 
          className={showScrollTop ? 'visible' : ''}
          onClick={scrollToTop}
          aria-label="Remonter en haut"
        >
          <KeyboardArrowUp />
        </ScrollToTopButton>
      </div>
    </ThemeProvider>
  );
};

export default HomePageModern;
