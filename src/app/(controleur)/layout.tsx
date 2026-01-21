import React from 'react';
import ControleurLayout from '@/layouts/ControleurLayout';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ControleurLayout>{children}</ControleurLayout>;
}
