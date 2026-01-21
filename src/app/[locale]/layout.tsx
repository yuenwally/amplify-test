import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { Toaster } from '@/components/ui/sonner';
import { StoreContextProvider } from '@/context/store';
import { isValidLocale, routing } from '@/i18n/routing';
import type { ReactNode } from 'react';

import '../globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type AppLayoutProps = {
  params: Promise<{ locale: string }>;
  children: ReactNode;
};

async function AppLayout({ children, params }: Readonly<AppLayoutProps>) {
  const { locale } = await params;

  // Validate that the incoming `locale` parameter is valid
  if (!isValidLocale(locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Providing all messages to the client
  const messages = await getMessages();

  return (
    <html lang={locale} className="scrollbar-hide">
      <body className="font-sans antialiased">
        <NextIntlClientProvider messages={messages}>
          <StoreContextProvider>
            <main className="min-h-svh flex flex-col">
              {/* Add navigation bar */}

              <div className="flex flex-1 h-full">
                {children}
              </div>

              {/* Add footer */}
            </main>
          </StoreContextProvider>
        </NextIntlClientProvider>

        <Toaster />
      </body>
    </html>
  );
}

export default AppLayout;
