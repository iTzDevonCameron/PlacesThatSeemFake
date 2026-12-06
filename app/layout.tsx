import type { Metadata } from 'next';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { ThemeContextProvider } from '@/context/themeContext';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { AuthContextProvider } from '@/context/authContext';
import { FavoritesContextProvider } from '@/context/favoritesContext';

export const metadata: Metadata = {
  title: 'Places That Feel Fake',
  description: 'Discover extraordinary places hiding in plain sight.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <ThemeContextProvider>
            <AuthContextProvider>
              <FavoritesContextProvider>
                <Navbar />
                {children}
              </FavoritesContextProvider>
            </AuthContextProvider>
          </ThemeContextProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}