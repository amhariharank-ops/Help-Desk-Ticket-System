import React, { useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
} from '@mui/material';
import HowToRegIcon from '@mui/icons-material/HowToReg';
import { useFormik } from 'formik';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { registerValidationSchema } from '../../validations';
import { useAppDispatch, useAppSelector } from '../../store';
import { registerRequest, clearAuthError } from '../../store/slices/authSlice';
import { useAuth } from '../../hooks/useAuth';

export const RegisterPage: React.FC = () => {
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
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
    },
    validationSchema: registerValidationSchema,
    onSubmit: (values) => {
      dispatch(
        registerRequest({
          name: values.name,
          email: values.email,
          password: values.password,
          phone: values.phone,
        }),
      );
    },
  });

  return (
    <Box sx={{
      minHeight:"100vh",
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      bgcolor:"#f1f5f9",
      p:2}}
    >
      <Card sx={{ maxWidth: 480, width: '100%', p: 2, boxShadow: 3 }}>
        <CardContent>
          <Box sx={{display:"flex", flexDirection:"column", alignItems:"center", mb:3}}>
            <Box sx={{
              bgcolor:"secondary.main",
              color:"white",
              p:1.5,
              borderRadius:"50%",
              display:"flex",
              alignItems:"center",
              justifyContent:"center",
              mb:1}}
            >
              <HowToRegIcon sx={{ fontSize: 32 }} />
            </Box>
            <Typography variant="h5" sx={{fontWeight:700}} color="text.primary">
              Employee Registration
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Create an account to raise tickets and track issues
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
              id="name"
              name="name"
              label="Full Name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
              margin="normal"
            />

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
            />

            <TextField
              fullWidth
              id="phone"
              name="phone"
              label="Phone Number (Optional)"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              margin="normal"
            />

            <TextField
              fullWidth
              id="password"
              name="password"
              label="Password (min 6 characters)"
              type="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              margin="normal"
            />

            <TextField
              fullWidth
              id="confirmPassword"
              name="confirmPassword"
              label="Confirm Password"
              type="password"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.confirmPassword &&
                Boolean(formik.errors.confirmPassword)
              }
              helperText={
                formik.touched.confirmPassword && formik.errors.confirmPassword
              }
              margin="normal"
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
              {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Register Account'}
            </Button>
          </form>

          <Box sx={{textAlign:"center", mt:1}}>
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <RouterLink to="/login" style={{ color: '#2563eb', fontWeight: 600 }}>
                Sign in here
              </RouterLink>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default RegisterPage;
