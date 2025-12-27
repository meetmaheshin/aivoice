'use client';

import { useState } from 'react';
import LoginForm from '@/components/auth/LoginForm';
import RegisterForm from '@/components/auth/RegisterForm';
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm';

type AuthMode = 'login' | 'register' | 'forgot-password';

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>('login');

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
  };

  switch (mode) {
    case 'register':
      return <RegisterForm onSwitchToLogin={() => switchMode('login')} />;
    case 'forgot-password':
      return <ForgotPasswordForm onSwitchToLogin={() => switchMode('login')} />;
    default:
      return (
        <LoginForm
          onSwitchToRegister={() => switchMode('register')}
          onForgotPassword={() => switchMode('forgot-password')}
        />
      );
  }
}