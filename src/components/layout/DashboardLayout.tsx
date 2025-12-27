'use client';

import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/layout/Navbar';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return null;
  }

  return <Navbar>{children}</Navbar>;
}