
'use client';

import {
  Bell,
  Home,
  Languages,
  LineChart,
  Loader2,
  Package,
  Package2,
  Search,
  ShoppingCart,
  Users,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useGeo } from '@/context/geo-provider';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../ui/tooltip';
import { PushNotificationManager } from '@/components/notifications/PushNotificationManager';
import { usePathname, useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useAuth } from '@/firebase';

export function AppHeader() {
  const { status } = useGeo();
  const pathName = usePathname();
  const router = useRouter();
  const { user, loading } = useUser();
  const auth = useAuth();

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    router.push('/login');
  }

  const getStatusIcon = () => {
    switch (status) {
      case 'syncing':
        return {
          Icon: Loader2,
          className: 'animate-spin text-blue-500',
          tooltip: 'Syncing offline data...',
        };
      case 'offline':
        return {
          Icon: WifiOff,
          className: 'text-red-500',
          tooltip: 'Offline. Actions are being queued.',
        };
      case 'error':
        return {
          Icon: WifiOff,
          className: 'text-red-500',
          tooltip: 'Syncing error. Please check connection.',
        };
      default:
        return {
          Icon: Wifi,
          className: 'text-green-500',
          tooltip: 'Online and synced.',
        };
    }
  };

  const { Icon, className, tooltip } = getStatusIcon();

  const getInitials = (email: string | null | undefined) => {
    if (!email) return "U";
    return email.substring(0, 2).toUpperCase();
  }

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
      <SidebarTrigger className="h-6 w-6" />
      <div className="w-full flex-1">
        <h1 className="font-headline text-lg font-semibold">PharmaEasy (v.1)</h1>
      </div>

      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon">
              <Icon className={className} />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <PushNotificationManager />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" size="icon" className="rounded-full">
            <Avatar>
              {user && <AvatarImage
                src={user.photoURL || "https://picsum.photos/seed/user/100/100"}
                alt={user.displayName || "User"}
                data-ai-hint="person portrait"
              />}
              <AvatarFallback>{loading ? <Loader2 className="animate-spin" /> : getInitials(user?.email)}</AvatarFallback>
            </Avatar>
            <span className="sr-only">Toggle user menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {user ? (
            <>
              <DropdownMenuLabel>{user.email}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
            </>
          ) : (
             <>
              <DropdownMenuItem onClick={() => router.push('/login')}>Login</DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push('/signup')}>Sign Up</DropdownMenuItem>
            </>
          )}

        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
