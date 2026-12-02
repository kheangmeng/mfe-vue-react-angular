'use client';

import { useEffect, useState, type ReactNode } from 'react';
import {
  init,
  backButton,
  miniApp,
  themeParams,
  viewport,
} from '@telegram-apps/sdk-react';

export function TelegramProvider({ children }: { children: ReactNode }) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      init();

      // Mount and bind core TMA components
      if (backButton.mount.isAvailable()) {
        backButton.mount();
      }
      if (miniApp.mount.isAvailable()) {
        miniApp.mount();
        miniApp.ready();
      }
      if (themeParams.mount.isAvailable()) {
        themeParams.mount();
        themeParams.bindCssVars();
      }
      if (viewport.mount.isAvailable()) {
        viewport.mount().then(() => {
          viewport.expand();
          viewport.bindCssVars();
        });
      }

      setIsReady(true);
    } catch (error) {
      // Fallback for testing outside Telegram in a standard browser
      console.warn('Running outside Telegram environment:', error);
      setIsReady(true);
    }
  }, []);

  if (!isReady) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }

  return <>{children}</>;
}
