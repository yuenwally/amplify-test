import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Title',
  description: 'Description',
};

type RootLayoutProps = {
  children: ReactNode;
};

async function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return children;
}

export default RootLayout;
