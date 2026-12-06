'use client';

import { useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AppBar, Toolbar, Typography, Box, Button, IconButton, Menu, MenuItem, Container, Divider } from '@mui/material';
import PublicIcon from '@mui/icons-material/Public';
import MenuIcon from '@mui/icons-material/Menu';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import { useThemeContext } from '@/context/themeContext';
import { useAuthContext } from '@/context/authContext';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Explore', href: '/explore' },
  { label: 'World Map', href: '/map' },
  { label: 'My Archive', href: '/archive' },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { mode, toggleColorMode } = useThemeContext();
  const { user, loading, signOut } = useAuthContext();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [accountAnchorEl, setAccountAnchorEl] = useState<HTMLElement | null>(null);

  const handleMenuOpen = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleAccountOpen = (event: MouseEvent<HTMLElement>) => {
    setAccountAnchorEl(event.currentTarget);
  };

  const handleAccountClose = () => {
    setAccountAnchorEl(null);
  };

  const handleLogout = async () => {
    handleMenuClose();
    handleAccountClose();

    try {
      await signOut();
      router.push('/');
      router.refresh();
    } catch (err) {
      console.error('Failed to log out:', err);
    }
  };

  return (
    <AppBar position='sticky' elevation={0} sx={{ bgcolor: 'background.paper', color: 'text.primary', borderBottom: 1, borderColor: 'divider', backgroundImage: 'none' }}>
      <Container maxWidth='lg'>
        <Toolbar disableGutters sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
          <Box component={Link} href='/' sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'primary.main', textDecoration: 'none' }}>
            <PublicIcon sx={{ fontSize: 28 }} />
            <Typography sx={{ fontWeight: 700, fontSize: { xs: 16, md: 20 } }}>
              Places That Feel Fake
            </Typography>
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 2 }}>
            {navLinks.map((link) => (
              <Button key={link.href} component={Link} href={link.href} color={pathname === link.href ? 'primary' : 'inherit'}>
                {link.label}
              </Button>
            ))}

            <IconButton onClick={toggleColorMode} color='inherit' aria-label='Toggle color mode'>
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>

            {!loading && (
              user ? (
                <IconButton onClick={handleAccountOpen} color='primary' aria-label='Account menu'>
                  <AccountCircleIcon sx={{ fontSize: 30 }} />
                </IconButton>
              ) : (
                <Button component={Link} href='/login' variant='outlined' color='primary'>
                  Log in
                </Button>
              )
            )}
          </Box>

          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1 }}>
            <IconButton onClick={toggleColorMode} color='inherit' aria-label='Toggle color mode'>
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>

            <IconButton onClick={handleMenuOpen} color='inherit' aria-label='Navigation menu'>
              <MenuIcon />
            </IconButton>
          </Box>

          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
            {navLinks.map((link) => (
              <MenuItem key={link.href} component={Link} href={link.href} onClick={handleMenuClose} selected={pathname === link.href}>
                {link.label}
              </MenuItem>
            ))}

            {!loading && (
              user ? (
                <Box>
                  <Divider />
                  <Typography color='text.secondary' sx={{ px: 2, py: 1, fontSize: 12 }}>
                    {user.email}
                  </Typography>
                  <MenuItem onClick={handleLogout} sx={{ gap: 1 }}>
                    <LogoutIcon fontSize='small' />
                    Log out
                  </MenuItem>
                </Box>
              ) : (
                <MenuItem component={Link} href='/login' onClick={handleMenuClose}>
                  Log in
                </MenuItem>
              )
            )}
          </Menu>

          <Menu anchorEl={accountAnchorEl} open={Boolean(accountAnchorEl)} onClose={handleAccountClose}>
            <Box sx={{ px: 2, py: 1 }}>
              <Typography sx={{ fontWeight: 600 }}>
                Signed in as
              </Typography>
              <Typography color='text.secondary' sx={{ fontSize: 13 }}>
                {user?.email}
              </Typography>
            </Box>

            <Divider />

            <MenuItem component={Link} href='/archive' onClick={handleAccountClose}>
              My Archive
            </MenuItem>

            <MenuItem onClick={handleLogout} sx={{ gap: 1 }}>
              <LogoutIcon fontSize='small' />
              Log out
            </MenuItem>
          </Menu>
        </Toolbar>
      </Container>
    </AppBar>
  );
}