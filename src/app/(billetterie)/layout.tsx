import React from 'react';
import BilletterieLayout from '@/layouts/BilletterieLayout';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <BilletterieLayout>{children}</BilletterieLayout>;
}
