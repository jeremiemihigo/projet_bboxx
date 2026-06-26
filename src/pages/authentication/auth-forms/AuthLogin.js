// material-ui
import { EyeInvisibleOutlined, EyeOutlined } from '@ant-design/icons';
import {
  Button,
  Divider,
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Stack,
  Typography,
} from '@mui/material';
import axios from 'axios';
import { Formik } from 'formik';
import React from 'react';
import { useNavigate } from 'react-router';
import { domaine, lien } from 'static/Lien';
import * as Yup from 'yup';

const AuthLogin = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  const navigation = useNavigate();
  const openform = () => {
    navigation('/forget_password', { state: 'mois' });
  };
  return (
    <Formik
      initialValues={{ email: '', password: '', submit: null }}
      validationSchema={Yup.object().shape({
        email: Yup.string().max(255).required('Username is required'),
        password: Yup.string().max(255).required('Password is required'),
      })}
      onSubmit={async (values, { setErrors, setStatus, setSubmitting }) => {
        setSubmitting(true);

        try {
          // 🔐 LOGIN D'ABORD
          const result = await axios.post(lien + '/loginUserAdmin', {
            username: values.email,
            password: values.password,
          });
          if (result.status === 200 && result.data.token) {
            document.cookie = `access=${result.data.token}; path=/; domain=${domaine}; SameSite=None; Secure`;
            //document.cookie = `access=${result.data.token}; path=/; domain=${domaine}; SameSite=Lax`;
            localStorage.setItem('access', result.data.token);

            if (result.data.account_confirmed) {
              window.location.replace('/');
            } else {
              window.location.replace('/confirmation_email');
            }
          } else {
            setStatus({ success: false });
            setErrors({
              submit: result.data,
            });
          }
        } catch (err) {
          setStatus({ success: false });
          setErrors({
            submit: err.response?.data?.message || err.message,
          });
        } finally {
          setSubmitting(false);
        }
      }}
    >
      {({
        errors,
        handleBlur,
        handleChange,
        handleSubmit,
        isSubmitting,
        touched,
        values,
      }) => (
        <form noValidate onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Stack spacing={1}>
                <InputLabel htmlFor="email-login">Username</InputLabel>
                <OutlinedInput
                  id="email-login"
                  type="email"
                  value={values.email}
                  name="email"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  placeholder="Enter Username"
                  fullWidth
                  error={Boolean(touched.email && errors.email)}
                />
                {touched.email && errors.email && (
                  <FormHelperText error>{errors.email}</FormHelperText>
                )}
              </Stack>
            </Grid>

            <Grid item xs={12}>
              <Stack spacing={1}>
                <InputLabel htmlFor="password-login">Password</InputLabel>
                <OutlinedInput
                  fullWidth
                  error={Boolean(touched.password && errors.password)}
                  id="password-login"
                  type={showPassword ? 'text' : 'password'}
                  value={values.password}
                  name="password"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        size="large"
                      >
                        {showPassword ? (
                          <EyeOutlined />
                        ) : (
                          <EyeInvisibleOutlined />
                        )}
                      </IconButton>
                    </InputAdornment>
                  }
                  placeholder="Enter password"
                />
                {touched.password && errors.password && (
                  <FormHelperText error>{errors.password}</FormHelperText>
                )}
              </Stack>
            </Grid>

            <Grid item xs={12}>
              <Button
                disableElevation
                disabled={isSubmitting}
                fullWidth
                size="large"
                type="submit"
                variant="contained"
                color="primary"
              >
                Login
              </Button>
              {errors.submit && (
                <Grid
                  item
                  xs={12}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: '10px',
                  }}
                >
                  <FormHelperText error>{errors.submit}</FormHelperText>
                  <Typography
                    onClick={() => openform()}
                    sx={{
                      color: '#002d72',
                      fontWeight: 'bolder',
                      cursor: 'pointer',
                    }}
                  >
                    Mot de passe oublié
                  </Typography>
                </Grid>
              )}
            </Grid>

            <Grid item xs={12}>
              <Divider>
                <Typography variant="caption">Login with Bboxx</Typography>
              </Divider>
            </Grid>
          </Grid>
        </form>
      )}
    </Formik>
  );
};

export default AuthLogin;
