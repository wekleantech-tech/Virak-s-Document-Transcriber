import { useEffect, useState } from 'react';

// To make TypeScript happy since the script is loaded globally from index.html
declare global {
  interface Window {
    Telegram: {
      WebApp: any;
    };
  }
}

/**
 * A custom hook to safely access the Telegram.WebApp object and handle its lifecycle.
 */
export function useTelegram() {
  const [webApp, setWebApp] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.Telegram && window.Telegram.WebApp) {
      const app = window.Telegram.WebApp;
      app.ready();
      app.expand();
      setWebApp(app);

      const applyTheme = () => {
        document.documentElement.className = app.colorScheme || 'light';
      };
      
      applyTheme();
      app.onEvent('themeChanged', applyTheme);

      return () => {
          app.offEvent('themeChanged', applyTheme);
      }
    }
  }, []);

  return { webApp };
}
