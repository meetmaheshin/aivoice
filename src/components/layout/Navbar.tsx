'use client';

import { Fragment } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useNotifications } from '@/contexts/NotificationContext';
import { Disclosure, Menu, Transition } from '@headlessui/react';
import {
  Bars3Icon,
  BellIcon,
  XMarkIcon,
  MoonIcon,
  SunIcon,
  ComputerDesktopIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

interface NavigationItem {
  name: string;
  href: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  roles?: string[];
}

const clientNavigation: NavigationItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: require('@heroicons/react/24/outline').HomeIcon },
  { name: 'Agents', href: '/agents', icon: require('@heroicons/react/24/outline').CpuChipIcon },
  { name: 'Calls', href: '/calls', icon: require('@heroicons/react/24/outline').PhoneIcon },
  { name: 'Workflows', href: '/workflows', icon: require('@heroicons/react/24/outline').Cog6ToothIcon },
  { name: 'Campaigns', href: '/campaigns', icon: require('@heroicons/react/24/outline').MegaphoneIcon },
  { name: 'Analytics', href: '/analytics', icon: require('@heroicons/react/24/outline').ChartBarIcon },
  { name: 'Team', href: '/team', icon: require('@heroicons/react/24/outline').UsersIcon, roles: ['client_admin'] },
  { name: 'Billing', href: '/billing', icon: require('@heroicons/react/24/outline').CreditCardIcon, roles: ['client_admin'] },
  { name: 'Integrations', href: '/integrations', icon: require('@heroicons/react/24/outline').PuzzlePieceIcon },
];

const adminNavigation: NavigationItem[] = [
  { name: 'Overview', href: '/admin', icon: require('@heroicons/react/24/outline').HomeIcon },
  { name: 'Tenants', href: '/admin/tenants', icon: require('@heroicons/react/24/outline').BuildingOfficeIcon },
  { name: 'Global Agents', href: '/admin/agents', icon: require('@heroicons/react/24/outline').CpuChipIcon },
  { name: 'System Health', href: '/admin/health', icon: require('@heroicons/react/24/outline').HeartIcon },
  { name: 'Analytics', href: '/admin/analytics', icon: require('@heroicons/react/24/outline').ChartBarIcon },
  { name: 'Audit Logs', href: '/admin/audit', icon: require('@heroicons/react/24/outline').DocumentTextIcon },
  { name: 'Settings', href: '/admin/settings', icon: require('@heroicons/react/24/outline').Cog6ToothIcon },
];

interface NavbarProps {
  children: React.ReactNode;
}

export default function Navbar({ children }: NavbarProps) {
  const { user, logout, isSuperAdmin } = useAuth();
  const { theme, toggleDarkMode, setTheme } = useTheme();
  const { notifications, unreadCount, markAsRead } = useNotifications();
  const pathname = usePathname();

  const navigation = isSuperAdmin ? adminNavigation : clientNavigation;

  const filteredNavigation = navigation.filter(item => {
    if (!item.roles) return true;
    return user && item.roles.includes(user.role);
  });

  const ThemeIcon = theme.mode === 'dark' ? SunIcon : theme.mode === 'light' ? MoonIcon : ComputerDesktopIcon;

  return (
    <div className="min-h-full">
      <Disclosure as="nav" className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        {({ open }) => (
          <>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex h-16 justify-between">
                <div className="flex">
                  <div className="flex flex-shrink-0 items-center">
                    <Link href="/dashboard" className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                      AIVoice
                    </Link>
                  </div>
                  <div className="hidden sm:-my-px sm:ml-6 sm:flex sm:space-x-8">
                    {filteredNavigation.map((item) => {
                      const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          className={clsx(
                            isActive
                              ? 'border-primary-500 text-gray-900 dark:text-white'
                              : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300',
                            'inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium transition-colors duration-200'
                          )}
                        >
                          <item.icon className="h-5 w-5 mr-2" />
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
                <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
                  {/* Theme Toggle */}
                  <Menu as="div" className="relative">
                    <Menu.Button className="relative rounded-full bg-white dark:bg-gray-800 p-1 text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
                      <span className="sr-only">Toggle theme</span>
                      <ThemeIcon className="h-6 w-6" aria-hidden="true" />
                    </Menu.Button>
                    <Transition
                      as={Fragment}
                      enter="transition ease-out duration-100"
                      enterFrom="transform opacity-0 scale-95"
                      enterTo="transform opacity-100 scale-100"
                      leave="transition ease-in duration-75"
                      leaveFrom="transform opacity-100 scale-100"
                      leaveTo="transform opacity-0 scale-95"
                    >
                      <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white dark:bg-gray-800 py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              onClick={() => setTheme({ mode: 'light' })}
                              className={clsx(
                                active ? 'bg-gray-100 dark:bg-gray-700' : '',
                                theme.mode === 'light' ? 'text-primary-600' : 'text-gray-700 dark:text-gray-300',
                                'flex w-full items-center px-4 py-2 text-sm'
                              )}
                            >
                              <SunIcon className="h-5 w-5 mr-2" />
                              Light
                            </button>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              onClick={() => setTheme({ mode: 'dark' })}
                              className={clsx(
                                active ? 'bg-gray-100 dark:bg-gray-700' : '',
                                theme.mode === 'dark' ? 'text-primary-600' : 'text-gray-700 dark:text-gray-300',
                                'flex w-full items-center px-4 py-2 text-sm'
                              )}
                            >
                              <MoonIcon className="h-5 w-5 mr-2" />
                              Dark
                            </button>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              onClick={() => setTheme({ mode: 'system' })}
                              className={clsx(
                                active ? 'bg-gray-100 dark:bg-gray-700' : '',
                                theme.mode === 'system' ? 'text-primary-600' : 'text-gray-700 dark:text-gray-300',
                                'flex w-full items-center px-4 py-2 text-sm'
                              )}
                            >
                              <ComputerDesktopIcon className="h-5 w-5 mr-2" />
                              System
                            </button>
                          )}
                        </Menu.Item>
                      </Menu.Items>
                    </Transition>
                  </Menu>

                  {/* Notifications */}
                  <Menu as="div" className="relative">
                    <Menu.Button className="relative rounded-full bg-white dark:bg-gray-800 p-1 text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
                      <span className="sr-only">View notifications</span>
                      <BellIcon className="h-6 w-6" aria-hidden="true" />
                      {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-error-500 text-xs text-white flex items-center justify-center">
                          {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                      )}
                    </Menu.Button>
                    <Transition
                      as={Fragment}
                      enter="transition ease-out duration-100"
                      enterFrom="transform opacity-0 scale-95"
                      enterTo="transform opacity-100 scale-100"
                      leave="transition ease-in duration-75"
                      leaveFrom="transform opacity-100 scale-100"
                      leaveTo="transform opacity-0 scale-95"
                    >
                      <Menu.Items className="absolute right-0 z-10 mt-2 w-80 origin-top-right rounded-md bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                        <div className="py-1">
                          <div className="px-4 py-2 text-sm font-medium text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700">
                            Notifications
                          </div>
                          {notifications.length === 0 ? (
                            <div className="px-4 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
                              No notifications
                            </div>
                          ) : (
                            <div className="max-h-96 overflow-y-auto">
                              {notifications.slice(0, 5).map((notification) => (
                                <Menu.Item key={notification.id}>
                                  {({ active }) => (
                                    <div
                                      className={clsx(
                                        active ? 'bg-gray-50 dark:bg-gray-700' : '',
                                        !notification.isRead ? 'bg-primary-50 dark:bg-primary-900' : '',
                                        'px-4 py-3 cursor-pointer'
                                      )}
                                      onClick={() => markAsRead(notification.id)}
                                    >
                                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                                        {notification.title}
                                      </div>
                                      <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        {notification.message}
                                      </div>
                                    </div>
                                  )}
                                </Menu.Item>
                              ))}
                            </div>
                          )}
                        </div>
                      </Menu.Items>
                    </Transition>
                  </Menu>

                  {/* Profile dropdown */}
                  <Menu as="div" className="relative">
                    <div>
                      <Menu.Button className="relative flex max-w-xs items-center rounded-full bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
                        <span className="sr-only">Open user menu</span>
                        {user?.avatar ? (
                          <img className="h-8 w-8 rounded-full" src={user.avatar} alt="" />
                        ) : (
                          <UserCircleIcon className="h-8 w-8 text-gray-400" />
                        )}
                      </Menu.Button>
                    </div>
                    <Transition
                      as={Fragment}
                      enter="transition ease-out duration-100"
                      enterFrom="transform opacity-0 scale-95"
                      enterTo="transform opacity-100 scale-100"
                      leave="transition ease-in duration-75"
                      leaveFrom="transform opacity-100 scale-100"
                      leaveTo="transform opacity-0 scale-95"
                    >
                      <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white dark:bg-gray-800 py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                        <div className="px-4 py-2 text-sm text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700">
                          <div className="font-medium">{user?.firstName} {user?.lastName}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">{user?.email}</div>
                        </div>
                        <Menu.Item>
                          {({ active }) => (
                            <Link
                              href="/profile"
                              className={clsx(
                                active ? 'bg-gray-100 dark:bg-gray-700' : '',
                                'flex px-4 py-2 text-sm text-gray-700 dark:text-gray-300'
                              )}
                            >
                              <UserCircleIcon className="h-5 w-5 mr-2" />
                              Your Profile
                            </Link>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <Link
                              href="/settings"
                              className={clsx(
                                active ? 'bg-gray-100 dark:bg-gray-700' : '',
                                'flex px-4 py-2 text-sm text-gray-700 dark:text-gray-300'
                              )}
                            >
                              <Cog6ToothIcon className="h-5 w-5 mr-2" />
                              Settings
                            </Link>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              onClick={logout}
                              className={clsx(
                                active ? 'bg-gray-100 dark:bg-gray-700' : '',
                                'flex w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300'
                              )}
                            >
                              <ArrowRightOnRectangleIcon className="h-5 w-5 mr-2" />
                              Sign out
                            </button>
                          )}
                        </Menu.Item>
                      </Menu.Items>
                    </Transition>
                  </Menu>
                </div>
                <div className="-mr-2 flex items-center sm:hidden">
                  {/* Mobile menu button */}
                  <Disclosure.Button className="relative inline-flex items-center justify-center rounded-md bg-white dark:bg-gray-800 p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
                    <span className="sr-only">Open main menu</span>
                    {open ? (
                      <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                    ) : (
                      <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                    )}
                  </Disclosure.Button>
                </div>
              </div>
            </div>

            <Disclosure.Panel className="sm:hidden">
              <div className="space-y-1 pb-3 pt-2">
                {filteredNavigation.map((item) => {
                  const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                  return (
                    <Disclosure.Button
                      key={item.name}
                      as={Link}
                      href={item.href}
                      className={clsx(
                        isActive
                          ? 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900 dark:text-primary-200'
                          : 'border-transparent text-gray-600 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-300',
                        'block border-l-4 py-2 pl-3 pr-4 text-base font-medium'
                      )}
                    >
                      <div className="flex items-center">
                        <item.icon className="h-5 w-5 mr-2" />
                        {item.name}
                      </div>
                    </Disclosure.Button>
                  );
                })}
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>

      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}