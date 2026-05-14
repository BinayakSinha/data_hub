import { Outlet } from 'react-router-dom';
import { Navbar } from '../../organisms/Navbar/Navbar';
import { Container } from '@mui/material';

export const MainLayout = () => {
  return (
    <>
      {/* Navbar is completely decoupled from the routing logic */}
      <Navbar />
      
      {/* <Outlet /> is where the React Router injects the actual Page (Home, DatasetList, etc.) */}
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Outlet />
      </Container>
    </>
  );
};