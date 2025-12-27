'use client';

import React from 'react';
import { cn } from '@/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const variants = {
  default: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
  success: 'bg-success-100 text-success-800 dark:bg-success-800 dark:text-success-100',
  warning: 'bg-warning-100 text-warning-800 dark:bg-warning-800 dark:text-warning-100',
  error: 'bg-error-100 text-error-800 dark:bg-error-800 dark:text-error-100',
  info: 'bg-primary-100 text-primary-800 dark:bg-primary-800 dark:text-primary-100',
};

const sizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-0.5 text-sm',
  lg: 'px-3 py-1 text-base',
};

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
}