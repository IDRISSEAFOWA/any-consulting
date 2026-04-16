import React from 'react';
import { createBrowserRouter, RouterProvider, useLocation } from 'react-router-dom';
import App from '../components/App';
import HomePageModern from '../pages/HomePageModern';


// Composant pour gérer le scroll en haut
const ScrollToTop: React.FC = () => {
  const location = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
};

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <>
        <ScrollToTop />
        <App />
      </>
    ),
    children: [
      {
        index: true,
        element: <HomePageModern />,
      },
     
    ],
  },
]);

const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
