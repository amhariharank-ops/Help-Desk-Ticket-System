import React, { useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Divider,
  Alert,
  CircularProgress,
  ButtonGroup,
} from '@mui/material';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import { useFormik } from 'formik';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { loginValidationSchema } from '../../validations';
import { useAppDispatch, useAppSelector } from '../../store';
import { loginRequest, clearAuthError } from '../../store/slices/authSlice';
import { useAuth } from '../../hooks/useAuth';

export const LoginPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { isLoading, error } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: loginValidationSchema,
    onSubmit: (values) => {
      dispatch(loginRequest(values));
    },
  });

  const handleFillDemo = (email: string, pass: string = 'Admin123!') => {
    formik.setFieldValue('email', email);
    formik.setFieldValue('password', pass);
  };

  return (
    <Box sx={{
      minHeight:"100vh",
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      bgcolor:"#f1f5f9",
      p:2}}
    >
      <Card sx={{ maxWidth: 460, width: '100%', p: 2, boxShadow: 3 }}>
        <CardContent>
          <Box sx={{display:"flex", flexDirection:"column", alignItems:"center", mb:3}}>
            <Box sx={{
              bgcolor:"primary.main",
              color:"white",
              p:1.5,
              borderRadius:"50%",
              display:"flex",
              alignItems:"center",
              justifyContent:"center",
              mb:1}}
            >
              <ConfirmationNumberIcon sx={{ fontSize: 32 }} />
            </Box>
            <Typography variant="h5" sx={{fontWeight:700}} color="text.primary">
              Sign In to HelpDesk
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Enter your corporate credentials to continue
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={formik.handleSubmit}>
            <TextField
              fullWidth
              id="email"
              name="email"
              label="Corporate Email Address"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              margin="normal"
              autoComplete="email"
            />

            <TextField
              fullWidth
              id="password"
              name="password"
              label="Password"
              type="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              margin="normal"
              autoComplete="current-password"
            />

            <Button
              color="primary"
              variant="contained"
              fullWidth
              type="submit"
              disabled={isLoading}
              size="large"
              sx={{ mt: 3, mb: 2, py: 1.2 }}
            >
              {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
            </Button>
          </form>

          <Box sx={{
           textAlign:"center", mt:1, mb:3}}>
            <Typography variant="body2" color="text.secondary">
              Don't have an employee account?{' '}
              <RouterLink to="/register" style={{ color: '#2563eb', fontWeight: 600 }}>
                Register here
              </RouterLink>
            </Typography>
          </Box>

          <Divider sx={{ my: 2 }}>
            <Typography variant="caption" color="text.secondary">
              QUICK DEMO LOGIN
            </Typography>
          </Divider>

          <Typography variant="caption"  color="text.secondary" sx={{ display:"block",textAlign:'center' , mb:1}}>
            Click below to auto-fill seeded demo accounts:
          </Typography>

          <ButtonGroup variant="outlined" size="small" fullWidth>
            <Button onClick={() => handleFillDemo('admin@helpdesk.com')}>
              Admin
            </Button>
            <Button onClick={() => handleFillDemo('engineer@helpdesk.com')}>
              Engineer
            </Button>
            <Button onClick={() => handleFillDemo('employee@helpdesk.com')}>
              Employee
            </Button>
          </ButtonGroup>
        </CardContent>
      </Card>
    </Box>
  );
};

export default LoginPage;
