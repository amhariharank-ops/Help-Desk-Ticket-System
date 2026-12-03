import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{
      display:"flex",
      flexDirection:"column",
      alignItems:"center",
      justifyContent:"center",
      minHeight:"60vh",
      textAlign:"center"}}
    >
      <Typography variant="h1" sx={{fontWeight:800}} color="primary.main">
        404
      </Typography>
      <Typography variant="h5" sx={{fontWeight:600}} gutterBottom>
        Page Not Found
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{maxWidth:400, mb:3}}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </Typography>
      <Button variant="contained" onClick={() => navigate('/dashboard')}>
        Back to Dashboard
      </Button>
    </Box>
  );
};

export default NotFoundPage;
