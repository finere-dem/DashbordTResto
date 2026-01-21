'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import {
  LayoutGrid,
  ShoppingCart,
  Package,
  BarChart3,
  Settings,
  LogOut,
  Store,
  FolderOpen,
} from 'lucide-react';
import { Button } from './ui/button';

const navigation = [
  { name: 'POS', href: '/pos', icon: ShoppingCart, roles: ['cashier', 'manager'] },
  { name: 'Orders', href: '/orders', icon: LayoutGrid, roles: ['cashier', 'manager'] },
  { name: 'Dashboard', href: '/dashboard', icon: BarChart3, roles: ['manager'] },
  { name: 'Products', href: '/products', icon: Package, roles: ['manager'] },
  { name: 'Categories', href: '/categories', icon: FolderOpen, roles: ['manager'] },
  { name: 'Settings', href: '/settings', icon: Settings, roles: ['manager'] },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const filteredNavigation = navigation.filter((item) =>
    item.roles.includes(user?.role || 'cashier')
  );

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-card">
      <div className="flex h-16 items-center gap-3 border-b px-6">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
          <Store className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold">POS System</h1>
          <p className="text-xs text-muted-foreground">{user?.role}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {filteredNavigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="border-t p-4">
        <div className="mb-4 rounded-xl bg-muted p-4">
          <p className="text-sm font-medium">{user?.name}</p>
          <p className="text-xs text-muted-foreground">{user?.email}</p>
        </div>
        <Button
          onClick={logout}
          variant="outline"
          className="w-full justify-start gap-3"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </Button>
      </div>
    </div>
  );
}
