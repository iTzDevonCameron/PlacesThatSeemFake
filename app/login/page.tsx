'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Box, Container, Card, Typography, TextField, Button, Tabs, Tab, Alert, CircularProgress, IconButton, InputAdornment, Stack } from '@mui/material';
import PublicIcon from '@mui/icons-material/Public';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { supabase } from '@/lib/supabase';

export default function Login() {
  const router = useRouter();

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleTabChange = (_: unknown, value: number) => {
    setIsLogin(value === 0);
    setError('');
    setMessage('');
    setShowPassword(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const { data, error } = isLogin
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

      if (error) throw error;

      if (data.session) {
        router.push('/');
      } else if (!isLogin) {
        setMessage('Check your email to confirm your account.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const passwordAdornment = (
    <InputAdornment position='end'>
      <IconButton onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'} edge='end'>
        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
      </IconButton>
    </InputAdornment>
  );

  return (
    <Container maxWidth='sm' sx={{ py: { xs: 5, md: 8 } }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Box sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 80, height: 80, borderRadius: '50%', bgcolor: 'background.paper', border: 1, borderColor: 'divider', mb: 3 }}>
          <PublicIcon color='primary' sx={{ fontSize: 44 }} />
        </Box>

        <Typography color='primary' sx={{ fontSize: 12, letterSpacing: 4, mb: 2 }}>
          THE GLOBAL ARCHIVE
        </Typography>

        <Typography variant='h1' sx={{ fontSize: { xs: 36, md: 48 }, fontWeight: 700, letterSpacing: -1.5, mb: 2 }}>
          {isLogin ? 'Welcome back.' : 'Begin your journey.'}
        </Typography>

        <Typography color='text.secondary' sx={{ lineHeight: 1.8, maxWidth: 400, mx: 'auto' }}>
          {isLogin
            ? 'Return to your personal collection of extraordinary places.'
            : 'Create an account and start collecting places that challenge reality.'}
        </Typography>
      </Box>

      <Card sx={{ bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 4, boxShadow: 'none', overflow: 'hidden' }}>
        <Tabs value={isLogin ? 0 : 1} onChange={handleTabChange} variant='fullWidth' sx={{ borderBottom: 1, borderColor: 'divider', '& .MuiTab-root': { py: 2.5, fontWeight: 600 } }}>
          <Tab label='Log in' disabled={loading} />
          <Tab label='Create account' disabled={loading} />
        </Tabs>

        <Box component='form' onSubmit={handleSubmit} sx={{ p: { xs: 3, md: 4 } }}>
          <Stack spacing={3}>
            {error && <Alert severity='error'>{error}</Alert>}

            {message && <Alert severity='success'>{message}</Alert>}

            <TextField
              label='Email address'
              type='email'
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete='email'
              required
              fullWidth
              disabled={loading}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position='start'>
                      <EmailOutlinedIcon color='primary' fontSize='small' />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'background.default' } }}
            />

            <TextField
              label='Password'
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              required
              fullWidth
              disabled={loading}
              helperText={!isLogin ? 'Use at least 6 characters.' : undefined}
              slotProps={{
                htmlInput: {
                  minLength: isLogin ? undefined : 6,
                },
                input: {
                  startAdornment: (
                    <InputAdornment position='start'>
                      <LockOutlinedIcon color='primary' fontSize='small' />
                    </InputAdornment>
                  ),
                  endAdornment: passwordAdornment,
                },
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'background.default' } }}
            />

            <Button type='submit' variant='contained' size='large' fullWidth disabled={loading} sx={{ py: 1.5, borderRadius: 2, fontWeight: 700 }}>
              {loading ? (
                <CircularProgress size={24} color='inherit' />
              ) : (
                isLogin ? 'Log in' : 'Create account'
              )}
            </Button>

            <Box sx={{ textAlign: 'center' }}>
              <Typography variant='body2' color='text.secondary'>
                {isLogin ? "Don't have an account?" : 'Already have an account?'}
              </Typography>

              <Button onClick={() => handleTabChange(null, isLogin ? 1 : 0)} disabled={loading} size='small'>
                {isLogin ? 'Create an account' : 'Log in instead'}
              </Button>
            </Box>
          </Stack>
        </Box>
      </Card>

      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Button component={Link} href='/' startIcon={<ArrowBackIcon />} color='inherit'>
          Back to exploring
        </Button>

        <Typography color='text.secondary' sx={{ fontSize: 12, mt: 3 }}>
          Places That Feel Fake — Reality is stranger than fiction.
        </Typography>
      </Box>
    </Container>
  );
}