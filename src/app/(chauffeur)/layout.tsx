import React from 'react';
import ChauffeurLayout from '@/layouts/ChauffeurLayout';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ChauffeurLayout>{children}</ChauffeurLayout>;
}
