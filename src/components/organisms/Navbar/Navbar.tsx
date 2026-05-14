import { Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';

export const Navbar = () => {
  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid #e2e8f0' }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold', color: '#0f172a' }}>
          Data Hub
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button component={Link} to="/" color="primary" sx={{ fontWeight: 600 }}>
            Home
          </Button>
          <Button component={Link} to="/datasets" color="primary" sx={{ fontWeight: 600 }}>
            Datasets
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};